// The Guessing Machine by Aadhirai Innovations: course server (zero dependencies, Node 18+).
// Serves the site, keeps paid lessons on the server, signs learners in with an emailed code (OTP),
// takes payment through Razorpay, issues verifiable certificates, and proxies AI practice to Google Gemini.

const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const vm = require('vm');
const net = require('net');
const tls = require('tls');
const zlib = require('zlib');

// ---------- .env loader ----------
(function loadEnv() {
  const p = path.join(__dirname, '.env');
  if (!fs.existsSync(p)) return;
  for (const line of fs.readFileSync(p, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
})();
const env = (k, d = '') => process.env[k] ?? d;

const PORT = Number(env('PORT', 3000));
const SITE_URL = env('SITE_URL', `http://localhost:${PORT}`).replace(/\/$/, '');
const GEMINI_API_KEY = env('GEMINI_API_KEY');
const GEMINI_MODEL = env('GEMINI_MODEL', 'gemini-3.5-flash-lite');
const IS_PROD = env('NODE_ENV') === 'production';
// Testing only: unlock without paying, show login codes on screen. Never allowed in production.
const DEV_UNLOCK = !IS_PROD && env('DEV_UNLOCK', 'false') === 'true';
const TRUST_PROXY = env('TRUST_PROXY', 'false') === 'true'; // true when running behind Nginx, Caddy, Render, Railway…
const ADMIN_TOKEN = env('ADMIN_TOKEN');
const SIGNATORY = { name: env('CERT_SIGNATORY_NAME'), title: env('CERT_SIGNATORY_TITLE', 'Founder') };
// The regular price is LIST_PRICE_INR. PRICE_INR is the offer price, charged until OFFER_ENDS; after that
// the site switches to the regular price by itself. Set OFFER_ENDS to a past date to end the offer now.
const OFFER_PRICE_INR = Number(env('PRICE_INR', 99));
const LIST_PRICE_INR = Number(env('LIST_PRICE_INR', 1999));
const OFFER_ENDS = Date.parse(env('OFFER_ENDS', '2027-01-07T23:59:59+05:30'));
const offerOn = () => Date.now() <= OFFER_ENDS && OFFER_PRICE_INR < LIST_PRICE_INR;
const price = () => offerOn() ? OFFER_PRICE_INR : LIST_PRICE_INR;
// Pages and course words are written with the offer price. Once the offer is over, show the regular one.
const OFFER_TEXT = new RegExp(`(₹|"price": ?")${OFFER_PRICE_INR}(?![0-9]|[,.][0-9])`, 'g');
const reprice = s => offerOn() ? s : s.replace(OFFER_TEXT, (_, before) => before + LIST_PRICE_INR);
const ACCESS_DAYS = Number(env('ACCESS_DAYS', 365));   // each payment gives this many days of Plus
const RENEW_WINDOW_DAYS = 30;                            // renewing is allowed in the last 30 days
const RZP_ID = env('RAZORPAY_KEY_ID'), RZP_SECRET = env('RAZORPAY_KEY_SECRET'), RZP_HOOK = env('RAZORPAY_WEBHOOK_SECRET');
const SMTP = { host: env('SMTP_HOST'), port: Number(env('SMTP_PORT', 587)), user: env('SMTP_USER'), pass: env('SMTP_PASS'), from: env('MAIL_FROM', env('SMTP_USER')) };
const BREVO_KEY = env('BREVO_API_KEY'), RESEND_KEY = env('RESEND_API_KEY');
const MAIL_FROM = env('MAIL_FROM', SMTP.user);
const COOKIE_SECURE = env('COOKIE_SECURE', SITE_URL.startsWith('https') ? 'true' : 'false') === 'true';
const PUBLIC_DIR = path.join(__dirname, 'public');
const CONTENT_DIR = path.join(__dirname, 'content');
const DATA_DIR = path.resolve(__dirname, env('DATA_DIR', 'data'));
const COURSE = 'The Guessing Machine: How AI Works and How to Use It';
const ISSUER = 'Aadhirai Innovations';
fs.mkdirSync(DATA_DIR, { recursive: true });

// ---------- secrets ----------
const SECRET = (() => {
  if (env('SESSION_SECRET')) return env('SESSION_SECRET');
  const f = path.join(DATA_DIR, '.secret');
  if (!fs.existsSync(f)) fs.writeFileSync(f, crypto.randomBytes(32).toString('hex'), { mode: 0o600 });
  return fs.readFileSync(f, 'utf8').trim();
})();
const hmac = (data, key = SECRET) => crypto.createHmac('sha256', key).update(data).digest('hex');
const safeEq = (a, b) => { const x = Buffer.from(String(a)), y = Buffer.from(String(b)); return x.length === y.length && crypto.timingSafeEqual(x, y); };

// ---------- tiny JSON database (fine for thousands of learners; move to a real database beyond that) ----------
const DB_FILE = path.join(DATA_DIR, 'db.json');
const db = fs.existsSync(DB_FILE) ? JSON.parse(fs.readFileSync(DB_FILE, 'utf8')) : {};
db.users ||= {}; db.orders ||= {}; db.certs ||= {}; db.stats ||= {}; db.feedback ||= {};
let saveTimer = null;
function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => { const tmp = DB_FILE + '.tmp'; fs.writeFileSync(tmp, JSON.stringify(db, null, 1)); fs.renameSync(tmp, DB_FILE); }, 200);
}
function saveNow() { clearTimeout(saveTimer); const tmp = DB_FILE + '.tmp'; fs.writeFileSync(tmp, JSON.stringify(db, null, 1)); fs.renameSync(tmp, DB_FILE); }
// Daily backup of the database, keeping the last 14 days.
function backup() {
  try {
    if (!fs.existsSync(DB_FILE)) return;
    const dir = path.join(DATA_DIR, 'backups'); fs.mkdirSync(dir, { recursive: true });
    const f = path.join(dir, `db-${new Date().toISOString().slice(0, 10)}.json`);
    if (!fs.existsSync(f)) fs.copyFileSync(DB_FILE, f);
    fs.readdirSync(dir).filter(n => /^db-\d{4}-\d{2}-\d{2}\.json$/.test(n)).sort().slice(0, -14).forEach(n => fs.unlinkSync(path.join(dir, n)));
  } catch (e) { console.error('Backup failed:', e.message); }
}
backup(); setInterval(backup, 6 * 3600000).unref();
const user = email => (db.users[email] ||= { email, plan: 'trial', createdAt: new Date().toISOString(), progress: { done: [], deepDone: [] } });
const DAY = 86400000;
const addDays = (iso, d) => new Date(new Date(iso).getTime() + d * DAY).toISOString();
// Calendar months (22 Jan + 1 month = 22 Feb); a day that does not exist rolls back to the month's last day.
const addMonths = (iso, m) => { const d = new Date(iso), day = d.getUTCDate(); d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() + m); d.setUTCDate(Math.min(day, new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate())); return d.toISOString(); };
const FREE_MONTHS = [1, 3, 6, 12];   // lengths an admin can give as free access
const today = () => new Date().toISOString().slice(0, 10);
// Plus lasts ACCESS_DAYS from payment. Older accounts paid before expiry existed get a year from their payment date.
for (const u of Object.values(db.users)) if (u.plan === 'plus' && !u.expiresAt) u.expiresAt = addDays(u.paidAt || u.createdAt || new Date().toISOString(), ACCESS_DAYS);
// These work on any plan record: the learner (AI course) or one entry of learner.courses (see planOf).
const isPaid = u => u?.plan === 'plus' && !!u.expiresAt && Date.parse(u.expiresAt) > Date.now();
const daysLeft = u => u?.expiresAt ? Math.ceil((Date.parse(u.expiresAt) - Date.now()) / DAY) : 0;
const canRenew = u => !isPaid(u) || daysLeft(u) <= RENEW_WINDOW_DAYS;
// Daily counts for the dashboard. Sign-ins keep short hashes only, to count distinct people without storing a list of emails per day.
function stat(key, n = 1, who) {
  const d = (db.stats[today()] ||= { signups: 0, signins: 0, people: [], payments: 0, revenue: 0, completions: 0 });
  d[key] = (d[key] || 0) + n;
  if (who) { const h = hmac('who:' + who).slice(0, 10); if (!d.people.includes(h)) d.people.push(h); }
}

// ---------- course content (kept on the server; trial visitors get only the free parts) ----------
let content = null, contentStamp = '';
function loadContent() {
  const files = ['course-data.js', 'course-extra.js', 'lesson-overrides.js', 'prompts.js'].map(f => path.join(CONTENT_DIR, f));
  const deepFile = path.join(PUBLIC_DIR, 'js/deep.js');
  const stamp = [...files, deepFile].map(f => fs.statSync(f).mtimeMs).join('|');
  if (content && stamp === contentStamp) return content;
  const ctx = { console }; ctx.window = ctx; ctx.GM = {}; vm.createContext(ctx);
  for (const f of files) vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f });
  const G = ctx.GM;
  const deepSrc = fs.readFileSync(deepFile, 'utf8');
  const deepIds = [...deepSrc.matchAll(/^\s*id: '(d\d+)'/gm)].map(m => m[1]);
  const deepMins = [...deepSrc.matchAll(/^\s*id: 'd\d+'.*?mins: (\d+)/gm)].reduce((a, m) => a + +m[1], 0);
  const hours = Math.max(1, Math.round((G.MODULES.reduce((a, m) => a + (m.minutes || 0), 0) + deepMins) / 60));
  content = { STAGES: G.STAGES, MODULES: G.MODULES, EXTRA: G.EXTRA, ROLE_PACKS: G.ROLE_PACKS, deepIds, hours };
  contentStamp = stamp;
  return content;
}
// Free trial: lesson 1 (what AI is) and lesson 5 (Role, Task, Limits), the first real, practical win.
const FREE_MODULES = [1, 5];
function contentJS(name, paid) {
  const c = loadContent();
  const clone = o => JSON.parse(JSON.stringify(o));
  const head = 'window.GM = window.GM || {};\n';
  if (name === 'course-data.js') {
    const mods = clone(c.MODULES);
    mods.forEach(m => { m.quiz = []; if (!paid && !FREE_MODULES.includes(m.id)) { m.body = ''; m.locked = true; } });
    return head + `GM.STAGES = ${JSON.stringify(c.STAGES)};\nGM.MODULES = ${JSON.stringify(mods)};\n`;
  }
  if (name === 'course-extra.js') {
    const ex = clone(c.EXTRA);
    if (!paid) for (const [id, e] of Object.entries(ex)) if (!FREE_MODULES.includes(+id)) {
      e.kit = e.kit.map(k => ({ title: k.title, text: '' }));
      e.case = { year: '', title: '', body: '', lesson: '' };
      e.project = { title: e.project.title, brief: e.project.brief, fields: [], rubric: '' };
    }
    return head + `GM.EXTRA = ${JSON.stringify(ex)};\n`;
  }
  if (name === 'prompts.js') {
    const packs = clone(c.ROLE_PACKS);
    if (!paid) packs.forEach((p, i) => { if (i > 0) p.prompts = p.prompts.map(([t]) => [t, '']); });
    return head + `GM.ROLE_PACKS = ${JSON.stringify(packs)};\n`;
  }
}

// ---------- template courses (content/courses/<id>): see docs/COURSE_TEMPLATE.md ----------
// The first course ("ai") keeps its own files and its record at the top level of the learner. Every later
// course is a folder with course.json, one text file per language and quiz-bank.json, and its record
// (plan, progress, project) lives in learner.courses[id].
const COURSES_DIR = path.join(CONTENT_DIR, 'courses'), TEMPLATE_DIR = path.join(CONTENT_DIR, 'templates');
const courseCache = new Map();
const COURSE_IDS = () => fs.existsSync(COURSES_DIR) ? fs.readdirSync(COURSES_DIR).filter(d => /^[a-z][a-z0-9-]{2,30}$/.test(d) && fs.existsSync(path.join(COURSES_DIR, d, 'course.json'))) : [];
let courseIds = COURSE_IDS();
function loadCourse(cid) {
  if (!courseIds.includes(cid)) return null;
  const dir = path.join(COURSES_DIR, cid), man = JSON.parse(fs.readFileSync(path.join(dir, 'course.json'), 'utf8'));
  const files = ['course.json', ...man.langs.map(l => l + '.js')].map(f => path.join(dir, f));
  const stamp = files.map(f => fs.statSync(f).mtimeMs).join('|'), hit = courseCache.get(cid);
  if (hit && hit.stamp === stamp) return hit;
  const text = {};
  for (const l of man.langs) {
    const ctx = { module: { exports: {} } }; vm.createContext(ctx);
    vm.runInContext(fs.readFileSync(path.join(dir, l + '.js'), 'utf8'), ctx, { filename: `${cid}/${l}.js` });
    text[l] = ctx.module.exports;
  }
  const en = text.en, keys = man.path.flatMap(s => s.items);
  const c = { stamp, man, text, lessonIds: en.lessons.map(x => x.id), deepIds: en.chapters.map(x => x.id), keys,
    hours: Math.max(1, Math.round(keys.reduce((a, k) => a + (man.minutes[k] || 0), 0) / 60)) };
  courseCache.set(cid, c); return c;
}
// Which course a request is about: the X-Course header, or the AI course when there is none.
const cidOf = req => { const c = String(req.headers['x-course'] || ''); return courseIds.includes(c) ? c : 'ai'; };
function courseInfo(cid) {
  if (cid !== 'ai') {
    const c = loadCourse(cid), full = `${c.text.en.title}: ${c.text.en.subtitle}`;
    return { cid, code: c.man.code, title: c.text.en.title, sub: c.text.en.subtitle, full, url: `/learn/${cid}`, landing: '/' + c.man.slug, free: c.man.free, lessonIds: c.lessonIds, deepIds: c.deepIds, hours: c.hours };
  }
  const k = loadContent();
  return { cid, code: 'GM', title: 'The Guessing Machine', sub: 'How AI Works and How to Use It', full: COURSE, url: '/course.html', landing: '/ai-course', free: ['m1', 'm5'], lessonIds: k.MODULES.map(m => m.id), deepIds: k.deepIds, hours: k.hours };
}
// The learner's own record for one course: progress, final project, quiz passes.
const acc = (u, cid) => !u || cid === 'ai' ? u : ((u.courses ||= {})[cid] ||= { plan: 'trial', progress: { done: [], deepDone: [] } });
// One payment opens every course (the owner's rule, 2 January 2027). A learner has access while any of their
// plan records is paid: new payments go on the learner, and a course bought on its own before that rule still
// counts. planOf picks the record that runs longest. "access", "with" and "bundle" in course.json set no price.
const recordsOf = u => [u, ...Object.values(u.courses || {})];
const until = r => Date.parse(r.expiresAt) || 0;
const planOf = u => u && recordsOf(u).reduce((best, r) => until(r) > until(best) ? r : best, u);
const SOLD_AS = 'all courses';
// Course words were written when courses were sold one by one or in groups. What they say about what a
// payment buys is replaced here, in one place.
const BUYS = {
  en: { getPlus: 'Get all courses for ₹99', oneTime: 'for all courses, 1 year', fCert: 'all courses, 1 year', priceH: 'One payment. All courses.', pAll: n => `All ${n} lessons of this course, and every other course`, rest: `Every lesson, game and quiz, in every course. ₹${OFFER_PRICE_INR} for a full year.`, locked: n => `This is a free preview of lesson ${n}. One payment of ₹99 opens all courses.`, q: `What do I get for ₹${OFFER_PRICE_INR}?`, a: 'Every course on this website for one year, for one person, including courses we add during your year.' },
  ta: { getPlus: '₹99-க்கு எல்லாப் பாடத்திட்டங்களும் பெறுங்கள்', oneTime: 'எல்லாப் பாடத்திட்டங்களும், 1 வருடம்', fCert: 'எல்லாப் பாடத்திட்டங்களும், 1 வருடம்', priceH: 'ஒரே கட்டணம். எல்லாப் பாடத்திட்டங்களும்.', pAll: n => `இந்தப் பாடத்திட்டத்தின் ${n} பாடங்களும், மற்ற எல்லாப் பாடத்திட்டங்களும்`, rest: `எல்லாப் பாடத்திட்டங்களிலும் எல்லாப் பாடங்கள், விளையாட்டுகள், வினாடி வினாக்கள். ஒரு வருடத்துக்கு ₹${OFFER_PRICE_INR}.`, locked: n => `இது பாடம் ${n}-இன் இலவச முன்னோட்டம். ₹99 ஒருமுறை கட்டினால் எல்லாப் பாடத்திட்டங்களும் திறக்கும்.`, q: `₹${OFFER_PRICE_INR}-க்கு என்ன கிடைக்கும்?`, a: 'இந்த இணையதளத்தின் எல்லாப் பாடத்திட்டங்களும் ஒரு வருடத்துக்கு, ஒருவருக்கு. அந்த வருடத்தில் நாங்கள் சேர்க்கும் புதியவையும் அடங்கும்.' },
  zh: { getPlus: '₹99 获取全部课程', oneTime: '全部课程，一年', fCert: '全部课程，一年', priceH: '一次付款，全部课程。', pAll: n => `本课程全部 ${n} 课，以及其他所有课程`, rest: `所有课程的全部课文、游戏和测验。一年仅需 ₹${OFFER_PRICE_INR}。`, locked: n => `这是第 ${n} 课的免费预览。支付一次 ₹99 即可开启全部课程。`, q: `₹${OFFER_PRICE_INR} 能得到什么？`, a: '本网站的全部课程，一人使用一年，包括这一年里新增的课程。' },
  ms: { getPlus: 'Dapatkan semua kursus dengan ₹99', oneTime: 'semua kursus, 1 tahun', fCert: 'semua kursus, 1 tahun', priceH: 'Satu bayaran. Semua kursus.', pAll: n => `Semua ${n} pelajaran kursus ini, dan semua kursus lain`, rest: `Semua pelajaran, permainan dan kuiz dalam semua kursus. ₹${OFFER_PRICE_INR} untuk setahun.`, locked: n => `Ini pratonton percuma pelajaran ${n}. Satu bayaran ₹99 membuka semua kursus.`, q: `Apa yang saya dapat dengan ₹${OFFER_PRICE_INR}?`, a: 'Semua kursus di laman web ini selama setahun, untuk seorang, termasuk kursus baharu yang ditambah dalam tahun itu.' },
};
// The FAQ entry to replace is found by its English question, and sits at the same place in every language.
const BUYS_Q = /^What do I get for ₹|^Are the other .* courses included|Is this included\?$/;
function allCourses(c, lang) {
  const T = c.text[lang], W = BUYS[lang];
  if (!W) return T;
  const at = c.text.en.landing.faq.findIndex(([q]) => BUYS_Q.test(q));
  const faq = at < 0 ? [...T.landing.faq, [W.q, W.a]] : T.landing.faq.map((x, i) => i === at ? [W.q, W.a] : x);
  return { ...T, ui: { ...T.ui, restInFullSub: W.rest }, friend: { ...T.friend, locked: W.locked }, landing: { ...T.landing, priceH: W.priceH, pAll: W.pAll, getPlus: W.getPlus, oneTime: W.oneTime, fCert: W.fCert, faq } };
}
// Every (learner, course) plan record, for the dashboard and reminders.
const planRecords = () => Object.values(db.users).flatMap(u => [{ u, cid: 'ai', a: u }, ...Object.entries(u.courses || {}).filter(([c]) => courseIds.includes(c)).map(([cid, a]) => ({ u, cid, a }))]);
// Text as a script: like JSON, but the few text helpers written as functions stay functions.
const asJS = v => typeof v === 'function' ? `(${v})` : Array.isArray(v) ? `[${v.map(asJS).join(',')}]`
  : v && typeof v === 'object' ? `{${Object.entries(v).filter(([, x]) => x !== undefined).map(([k, x]) => JSON.stringify(k) + ':' + asJS(x)).join(',')}}` : JSON.stringify(v ?? null);
function coursePackJS(cid, lang, paid) {
  const c = loadCourse(cid), en = c.text.en, L = c.text[lang] ? lang : 'en', T = allCourses(c, L), free = c.man.free;
  const lessons = T.lessons.map((x, i) => {
    const E = en.lessons[i], open = paid || free.includes('m' + x.id);
    const base = { id: x.id, title: x.title, line: x.line, intro: x.intro, frames: x.frames, outro: x.outro, see: x.see };
    const kit = E.kit.map((k, j) => ({ title: x.kitT?.[j] || k[0], p: open ? k.slice(1) : null }));
    if (!open) return { ...base, locked: true, kit, project: { title: x.project.title, brief: x.project.brief, fields: [], rubric: '' } };   // paid parts never leave the server
    return { ...base, points: x.points, story: x.story, idea: x.idea, more: x.more, case: x.case, play: x.play, lab: { ...x.lab, system: E.lab.system }, kit, project: { ...x.project, rubric: E.project.rubric } };
  });
  const pack = { title: T.title, subtitle: T.subtitle, enTitle: en.title, stages: T.stages, lessons,
    chapters: T.chapters.map(ch => paid || free.includes(ch.id) ? ch : { ...ch, beats: ch.beats.slice(0, 3) }),
    packs: en.packs.map(([name, list], i) => ({ role: T.packT?.[i] || name, prompts: list.map(k => ({ title: k[0], p: paid || i === 0 ? k.slice(1) : null })) })),
    trick: T.trick, final: { ...T.final, system: paid ? en.final.system : '' }, ui: T.ui, friend: T.friend, audio: T.audio, landing: T.landing };
  const meta = { ...c.man, hours: c.hours, title: en.title, sub: en.subtitle };
  return `window.GM = window.GM || {};\nGM.COURSE = ${JSON.stringify(meta)};\nGM.PACK = ${asJS(pack)};\n`;
}
// Pages of a template course: the course itself (/learn/<id>) and its public page (/<slug>).
const jsonIn = o => JSON.stringify(o).replace(/</g, '\\u003c');
function serveCoursePage(req, res, kind, cid) {
  const c = loadCourse(cid), en = c.text.en, W = allCourses(c, 'en').landing, I = courseInfo(cid), n = c.keys.length;
  let html = fs.readFileSync(path.join(TEMPLATE_DIR, kind + '.html'), 'utf8');
  const url = SITE_URL + I.landing, desc = cut(`${W.lede} ${n} short lessons with a certificate. ₹${price()} for 1 year.`, 300);
  const LN = { en: 'English', ta: 'தமிழ்', hi: 'हिन्दी', zh: '中文', ms: 'Bahasa Melayu' };
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Course', name: I.full, description: W.lede, url, inLanguage: c.man.langs, provider: { '@type': 'Organization', name: ISSUER, url: 'https://www.aadhiraiinnovations.com' },
      offers: { '@type': 'Offer', price: price(), priceCurrency: 'INR', category: 'Paid', areaServed: { '@type': 'Country', name: 'India' }, availability: 'https://schema.org/InStock', url: url + '#pricing' },
      hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'online', courseWorkload: `PT${c.hours}H` } },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Courses', item: SITE_URL + '/' }, { '@type': 'ListItem', position: 2, name: I.full, item: url }] },
    { '@type': 'FAQPage', mainEntity: W.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] };
  const vars = { title: en.title, full: I.full, desc, url, site: SITE_URL, landing: I.landing, learn: I.url, clip: c.man.heroClip, price: price(), lessons: n, langNames: c.man.langs.map(l => LN[l]).join(', '),
    h1: W.h1, lede: W.lede, nLang: c.man.langs.length };
  html = html.replace(/\{\{(\w+)\}\}/g, (_, k) => esc(vars[k] ?? '')).replace('/*BOOT*/', () => `window.GM={COURSE_ID:${jsonIn(cid)},COURSE_LANGS:${jsonIn(c.man.langs)},COURSE_URL:${jsonIn(I.url)}};`).replace('/*LD*/{}', () => jsonIn(ld));
  // The page draws itself with JavaScript. Search and AI crawlers that do not run it get the same words here.
  const plain = `<noscript><article><h1>${esc(W.h1)}</h1><p>${esc(W.lede)}</p><p>${esc(`${n} short lessons. Languages: ${vars.langNames}. ₹${price()} for 1 year, two lessons free. Online, for learners across India.`)}</p><h2>Lessons</h2><ol>${en.lessons.map(x => `<li>${esc(x.title)}. ${esc(x.line)}</li>`).join('')}</ol><h2>Questions</h2>${W.faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}<p><a href="/">All courses</a></p></article></noscript>`;
  html = html.replace('</head>', () => '<meta name="geo.region" content="IN-TN">\n</head>').replace('</body>', () => plain + '\n</body>');
  sendText(req, res, 200, 'text/html; charset=utf-8', html, { 'Cache-Control': 'no-cache' });
}
// The catalogue for the home page: every template course, with this learner's progress when signed in.
function catalogue(u, lang) {
  return courseIds.map(cid => {
    const c = loadCourse(cid), T = c.text[lang] || c.text.en, a = u?.courses?.[cid];
    const items = c.keys.map((k, i) => ({ key: k, n: i + 1, title: (k[0] === 'm' ? T.lessons.find(x => 'm' + x.id === k) : T.chapters.find(x => x.id === k)).title, clip: c.man.clips[k][0] }));
    return { id: cid, href: '/' + c.man.slug, learn: '/learn/' + cid, clip: c.man.heroClip, title: T.landing.homeTitle, short: T.title, line: T.landing.homeLine, hours: T.landing.hours, level: T.landing.level, langs: c.man.langs, free: c.man.free.length, category: c.man.category || 'ai', items,
      plus: isPaid(planOf(u)), progress: a?.progress || null };
  });
}

// ---------- sessions ----------
const COOKIE = 'gm_s';
function makeSession(email) {
  const payload = Buffer.from(JSON.stringify({ e: email, x: Date.now() + 1000 * 60 * 60 * 24 * 60 })).toString('base64url');
  return payload + '.' + hmac(payload);
}
function readSession(req) {
  const m = (req.headers.cookie || '').match(/(?:^|;\s*)gm_s=([^;]+)/);
  if (!m) return null;
  const [payload, sig] = m[1].split('.');
  if (!payload || !sig || !safeEq(sig, hmac(payload))) return null;
  try { const s = JSON.parse(Buffer.from(payload, 'base64url').toString()); return s.x > Date.now() && db.users[s.e] ? db.users[s.e] : null; } catch { return null; }
}
const cookie = (v, maxAge) => `${COOKIE}=${v}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${COOKIE_SECURE ? '; Secure' : ''}`;

// ---------- helpers ----------
const CSP = [
  "default-src 'self'", "script-src 'self' 'unsafe-inline' https://checkout.razorpay.com https://*.razorpay.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com", "font-src 'self' https://fonts.gstatic.com data:",
  "img-src 'self' data: blob: https:", "media-src 'self' blob:", "connect-src 'self' https://*.razorpay.com",
  `frame-src ${IS_PROD ? '' : "'self' "}https://*.razorpay.com`, "form-action 'self' https://*.razorpay.com", "base-uri 'self'", "object-src 'none'", "frame-ancestors 'self'",
].join('; ');
const SEC_HEADERS = {
  'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin', 'X-Frame-Options': 'SAMEORIGIN',
  'Content-Security-Policy': CSP, 'Permissions-Policy': 'geolocation=(), microphone=(), interest-cohort=()',
  ...(COOKIE_SECURE ? { 'Strict-Transport-Security': 'max-age=31536000; includeSubDomains' } : {}),
};
function send(res, status, obj, headers = {}) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...SEC_HEADERS, ...headers });
  res.end(JSON.stringify(obj));
}
function readRaw(req, max = 6 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0; const chunks = [];
    req.on('data', c => { size += c.length; if (size > max) { reject(new Error('Request too large')); req.destroy(); } else chunks.push(c); });
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}
async function readBody(req, max) { const raw = await readRaw(req, max); try { return JSON.parse(raw.toString('utf8') || '{}'); } catch { throw new Error('Invalid JSON'); } }
// Behind a proxy, the last address in X-Forwarded-For is the one the proxy saw. Without a proxy, never trust the header.
// Testing unlock: never in production, only with DEV_UNLOCK=true, and only for visitors on this computer or
// the local network (checked on the real connection address, which a visitor cannot fake). Local visitors
// then never reach real payments, even when live Razorpay keys are in .env.
const isLocalIp = ip => { ip = String(ip).replace(/^::ffff:/, ''); return ip === '::1' || /^127\./.test(ip) || /^10\./.test(ip) || /^192\.168\./.test(ip) || /^172\.(1[6-9]|2\d|3[01])\./.test(ip) || /^f[cd][0-9a-f]{2}:/i.test(ip) || /^fe80:/i.test(ip); };
const devOk = req => DEV_UNLOCK && isLocalIp(req.socket.remoteAddress || '');
const ipOf = req => TRUST_PROXY && req.headers['x-forwarded-for'] ? req.headers['x-forwarded-for'].split(',').pop().trim() : (req.socket.remoteAddress || '');
// Send text with gzip when the browser accepts it (much faster on phones).
function sendText(req, res, status, type, body, headers = {}) {
  if (/^text\/(html|javascript|plain)/.test(type)) {
    body = reprice(String(body));
    // The offer strip and the struck-out regular price, on every page that sells or teaches a course.
    if (offerOn() && type.startsWith('text/html') && body.includes('/js/access.js')) body = body.replace('</body>', () => '<script src="/js/offer.js?v=3"></script>\n</body>');
  }
  const gz = /\bgzip\b/.test(req.headers['accept-encoding'] || '') && body.length > 1024;
  const out = gz ? zlib.gzipSync(body) : Buffer.from(body);
  res.writeHead(status, { 'Content-Type': type, 'Content-Length': out.length, ...(gz ? { 'Content-Encoding': 'gzip', Vary: 'Accept-Encoding' } : {}), ...SEC_HEADERS, ...headers });
  res.end(req.method === 'HEAD' ? undefined : out);
}
const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, Number.isFinite(+n) ? +n : lo));
const cut = (s, n) => String(s ?? '').slice(0, n);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,190}\.[a-z]{2,}$/i;

// Simple sliding-window rate limiter.
const hits = new Map();
function rate(key, max, windowMs) {
  const now = Date.now(), arr = (hits.get(key) || []).filter(t => now - t < windowMs);
  if (arr.length >= max) { hits.set(key, arr); return false; }
  arr.push(now); hits.set(key, arr); return true;
}
setInterval(() => { const now = Date.now(); for (const [k, a] of hits) if (!a.some(t => now - t < 86400000)) hits.delete(k); }, 3600000).unref();

// ---------- email (plain SMTP with STARTTLS or SSL; works with Gmail, Zoho, Hostinger, Brevo, Amazon SES…) ----------
function smtpSend({ to, subject, text, html }) {
  return new Promise((resolve, reject) => {
    const { host, port, user: u, pass, from } = SMTP;
    const fromAddr = (from.match(/<([^>]+)>/) || [, from])[1];
    let sock = port === 465 ? tls.connect({ host, port, servername: host }) : net.connect({ host, port });
    let buf = '', waiter = null, done = false;
    const fail = e => { if (done) return; done = true; try { sock.destroy(); } catch {} reject(e); };
    const check = () => {
      if (!waiter) return;
      const lines = buf.split('\r\n');
      for (let i = 0; i < lines.length - 1; i++) if (/^\d{3} /.test(lines[i])) {
        const code = +lines[i].slice(0, 3), textOut = lines.slice(0, i + 1).join('\n');
        buf = lines.slice(i + 1).join('\r\n'); const w = waiter; waiter = null; w({ code, text: textOut }); return;
      }
    };
    const attach = s => { s.setEncoding('utf8'); s.on('data', d => { buf += d; check(); }); s.on('error', fail); s.setTimeout(20000, () => fail(new Error('Email server timed out'))); };
    const read = () => new Promise(r => { waiter = r; check(); });
    const cmd = async (line, ok) => { if (line != null) sock.write(line + '\r\n'); const r = await read(); if (!ok.includes(r.code)) throw new Error(`Email server said ${r.code}: ${r.text.slice(0, 160)}`); return r; };
    const b64 = s => Buffer.from(s, 'utf8').toString('base64').replace(/.{76}/g, '$&\r\n');
    const boundary = 'gm' + crypto.randomBytes(8).toString('hex');
    const msg = [
      `From: ${from}`, `To: <${to}>`, `Subject: =?UTF-8?B?${Buffer.from(subject).toString('base64')}?=`, `Date: ${new Date().toUTCString()}`,
      `Message-ID: <${crypto.randomBytes(12).toString('hex')}@${fromAddr.split('@')[1] || 'localhost'}>`, 'MIME-Version: 1.0',
      `Content-Type: multipart/alternative; boundary="${boundary}"`, '',
      `--${boundary}`, 'Content-Type: text/plain; charset=utf-8', 'Content-Transfer-Encoding: base64', '', b64(text),
      `--${boundary}`, 'Content-Type: text/html; charset=utf-8', 'Content-Transfer-Encoding: base64', '', b64(html), `--${boundary}--`, '',
    ].join('\r\n');
    attach(sock);
    (async () => {
      await cmd(null, [220]);
      await cmd('EHLO aadhirai', [250]);
      if (port !== 465) {
        await cmd('STARTTLS', [220]);
        sock.removeAllListeners('data'); sock.removeAllListeners('error'); sock.setTimeout(0);
        sock = await new Promise((r, j) => { const t = tls.connect({ socket: sock, servername: host }, () => r(t)); t.once('error', j); });
        attach(sock);
        await cmd('EHLO aadhirai', [250]);
      }
      await cmd('AUTH LOGIN', [334]); await cmd(Buffer.from(u).toString('base64'), [334]); await cmd(Buffer.from(pass).toString('base64'), [235]);
      await cmd(`MAIL FROM:<${fromAddr}>`, [250]); await cmd(`RCPT TO:<${to}>`, [250, 251]); await cmd('DATA', [354]);
      await cmd(msg.replace(/\r\n\./g, '\r\n..') + '\r\n.', [250]);
      sock.write('QUIT\r\n'); done = true; sock.end(); resolve();
    })().catch(fail);
  });
}
const parseFrom = f => { const m = String(f).match(/^\s*"?([^"<]*?)"?\s*<([^>]+)>\s*$/); return m ? { name: m[1].trim() || ISSUER, email: m[2].trim() } : { name: ISSUER, email: String(f).trim() }; };
// Email through Brevo or Resend (simple HTTPS APIs, easiest to set up), or any SMTP server.
async function sendMail(msg) {
  const from = parseFrom(MAIL_FROM);
  if (BREVO_KEY) {
    const r = await fetch('https://api.brevo.com/v3/smtp/email', { method: 'POST', headers: { 'api-key': BREVO_KEY, 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ sender: from, to: [{ email: msg.to }], subject: msg.subject, htmlContent: msg.html, textContent: msg.text }) });
    if (!r.ok) throw new Error(`Brevo ${r.status}: ${(await r.text()).slice(0, 200)}`);
    return;
  }
  if (RESEND_KEY) {
    const r = await fetch('https://api.resend.com/emails', { method: 'POST', headers: { Authorization: 'Bearer ' + RESEND_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: `${from.name} <${from.email}>`, to: [msg.to], subject: msg.subject, html: msg.html, text: msg.text }) });
    if (!r.ok) throw new Error(`Resend ${r.status}: ${(await r.text()).slice(0, 200)}`);
    return;
  }
  return smtpSend(msg);
}
const mailProvider = () => BREVO_KEY ? 'Brevo' : RESEND_KEY ? 'Resend' : (SMTP.host && SMTP.user && SMTP.pass) ? 'SMTP ' + SMTP.host : '';
const mailReady = () => !!(mailProvider() && MAIL_FROM);
const mailShell = (title, inner, foot = COURSE) => `<!doctype html><html><body style="margin:0;background:#EEF2F1"><div style="font-family:Arial,Helvetica,sans-serif;max-width:520px;margin:0 auto;padding:28px 18px"><div style="background:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #dfe6e4"><div style="background:#10282A;color:#E9D7AE;padding:16px 24px;font-size:14px;letter-spacing:1px;font-weight:bold">${ISSUER.toUpperCase()}</div><div style="padding:24px;color:#10282A"><h1 style="font-size:22px;margin:0 0 16px">${title}</h1>${inner}</div></div><p style="font-size:12px;color:#667;margin:16px 6px;line-height:1.5">${esc(foot)}<br><a href="${SITE_URL}" style="color:#1E5753">${SITE_URL.replace(/^https?:\/\//, '')}</a></p></div></body></html>`;

// ---------- sign in with an emailed code ----------
const otps = new Map(); // email -> { hash, exp, tries }
async function handleOtpRequest(req, res) {
  let p; try { p = await readBody(req, 4096); } catch (e) { return send(res, 400, { error: e.message }); }
  const email = String(p.email || '').trim().toLowerCase();
  if (!EMAIL_RE.test(email)) return send(res, 400, { error: 'Please enter a valid email address.' });
  if (!rate('otp-e:' + email, 1, 45000)) return send(res, 429, { error: 'Please wait 45 seconds before asking for a new code.' });
  if (!rate('otp-e5:' + email, 5, 3600000) || !rate('otp-ip:' + ipOf(req), 12, 3600000)) return send(res, 429, { error: 'Too many codes asked for. Please try again in an hour.' });
  const code = String(crypto.randomInt(0, 1000000)).padStart(6, '0');
  otps.set(email, { hash: hmac(email + ':' + code), exp: Date.now() + 10 * 60000, tries: 0 });
  if (!mailReady()) {
    if (devOk(req)) { console.log(`[login code] ${email}: ${code}`); return send(res, 200, { sent: true, devCode: code }); }
    return send(res, 503, { error: 'Email sign-in is not set up yet. Please try again later.' });
  }
  try {
    await sendMail({ to: email, subject: `${code} is your sign-in code · ${ISSUER}`,
      text: `Your sign-in code for ${COURSE} is ${code}. It works for 10 minutes.\nஉங்கள் உள்நுழைவுக் குறியீடு: ${code} (10 நிமிடங்கள் செல்லும்).\nIf you did not ask for it, ignore this email. Never share this code with anyone.`,
      html: mailShell('Your sign-in code', `<p style="font-size:36px;letter-spacing:10px;font-weight:bold;margin:0 0 14px;color:#1E5753">${code}</p><p style="margin:0 0 10px">Type this code on the course page. It works for 10 minutes.</p><p style="margin:0 0 10px">உங்கள் உள்நுழைவுக் குறியீடு. 10 நிமிடங்கள் செல்லும்.</p><p style="color:#667;font-size:13px">Never share this code with anyone. ${ISSUER} will never ask for it. If you did not ask for this code, you can ignore this email.</p>`) });
    return send(res, 200, { sent: true });
  } catch (e) {
    console.error('Email failed:', e.message);
    // Testing on this computer or the local network: show the code on screen instead.
    if (devOk(req)) { console.log(`[login code] ${email}: ${code}`); return send(res, 200, { sent: true, devCode: code }); }
    otps.delete(email);
    return send(res, 502, { error: 'We could not send the email. Please check the address and try again.' });
  }
}
async function handleOtpVerify(req, res) {
  let p; try { p = await readBody(req, 4096); } catch (e) { return send(res, 400, { error: e.message }); }
  const email = String(p.email || '').trim().toLowerCase(), code = String(p.code || '').replace(/\D/g, '');
  const o = otps.get(email);
  if (!o || o.exp < Date.now()) return send(res, 400, { error: 'This code has expired. Ask for a new one.' });
  if (++o.tries > 5) { otps.delete(email); return send(res, 429, { error: 'Too many wrong tries. Ask for a new code.' }); }
  if (!safeEq(o.hash, hmac(email + ':' + code))) return send(res, 400, { error: `That code is not right. ${6 - o.tries} tries left.` });
  otps.delete(email);
  const isNew = !db.users[email];
  const u = user(email); u.lastLogin = new Date().toISOString(); u.logins = (u.logins || 0) + 1;
  if (isNew) stat('signups'); stat('signins', 1, email); save();
  return send(res, 200, me(u, cidOf(req)), { 'Set-Cookie': cookie(makeSession(email), 60 * 60 * 24 * 60) });
}
const certOf = (email, cid = 'ai') => Object.values(db.certs).find(c => c.email === email && (c.course || 'ai') === cid) || null;
const publicCert = c => { if (!c) return null; const I = courseInfo(c.course && courseIds.includes(c.course) ? c.course : 'ai'); return { id: c.id, name: c.name, issuedAt: c.issuedAt, course: I.full, title: I.title, sub: I.sub, courseUrl: I.landing, issuer: ISSUER, url: `${SITE_URL}/verify/${c.id}`, lessons: I.lessonIds.length + I.deepIds.length, hours: I.hours, signatory: SIGNATORY.name ? SIGNATORY : null }; };
const fbKey = (email, cid) => cid === 'ai' ? email : email + '|' + cid;
const me = (u, cid = 'ai') => {
  if (!u) return { email: null, plan: 'trial' };
  const p = planOf(u), a = acc(u, cid), f = db.feedback[fbKey(u.email, cid)];
  return { email: u.email, plan: isPaid(p) ? 'plus' : 'trial', paidAt: p.paidAt || null, expiresAt: p.expiresAt || null, daysLeft: isPaid(p) ? daysLeft(p) : 0,
    expired: !isPaid(p) && !!p.expiresAt, canRenew: canRenew(p), price: price(), accessDays: ACCESS_DAYS, progress: a.progress, project: a.project || null, cert: publicCert(certOf(u.email, cid)),
    feedback: f ? { rating: f.rating, easy: f.easy, recommend: f.recommend, best: f.best, improve: f.improve, publicOk: f.publicOk } : null };
};

// ---------- progress ----------
async function handleProgress(req, res, u) {
  if (!u) return send(res, 401, { error: 'Sign in to save progress.' });
  if (!rate('prog:' + u.email, 120, 3600000)) return send(res, 429, { error: 'Too many saves. Try again later.' });
  let p; try { p = await readBody(req, 20000); } catch (e) { return send(res, 400, { error: e.message }); }
  // Lessons count as done only when their quiz was passed on this server. A pass made before
  // signing in (free lessons) arrives as a signed token; lesson lists sent by the browser are ignored.
  for (const t of (Array.isArray(p.passTokens) ? p.passTokens : []).slice(0, 20)) { const k = readPassToken(t); if (k) recordPass(acc(u, k.cid), k.key); }
  save(); return send(res, 200, { progress: acc(u, cidOf(req)).progress });
}

// ---------- quizzes ----------
// Questions live only on the server (content/quiz-bank.json). Each attempt draws a random set
// with shuffled options, the browser never receives the answers, and grading happens here.
const QUIZ_PASS = Math.min(100, Math.max(50, +env('QUIZ_PASS_PERCENT', '75') || 75));
const QUIZ_SIZE = { m: 5, d: 4 }, QUIZ_WAIT_MS = 30000;
const QLANGS = ['en', 'ta', 'hi', 'zh', 'ms'];
// Chinese has no spaces between words: each character counts.
const wordCount = s => (s.match(/[\u3400-\u9fff]|[^\s\u3400-\u9fff]+/g) || []).length;
const quizBanks = new Map();
function loadQuizBank(cid = 'ai') {
  const f = cid === 'ai' ? path.join(CONTENT_DIR, 'quiz-bank.json') : path.join(COURSES_DIR, cid, 'quiz-bank.json'), st = String(fs.statSync(f).mtimeMs);
  let b = quizBanks.get(cid);
  if (!b || b.st !== st) quizBanks.set(cid, b = { st, data: JSON.parse(fs.readFileSync(f, 'utf8')) });
  return b.data;
}
const attempts = new Map();          // attemptId -> { who, key, items: [{ id, order }], lang, at }
const lastSet = new Map();           // who|key -> question ids of the previous attempt
const failedAt = new Map();          // who|key -> time of the last failed attempt
setInterval(() => { const old = Date.now() - 2 * 3600000; for (const [k, a] of attempts) if (a.at < old) attempts.delete(k); }, 600000).unref();
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = crypto.randomInt(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const quizNeed = n => Math.ceil(n * QUIZ_PASS / 100);
// A course may ask for more than the usual: "quiz": { "size": 10, "need": 9 } in its course.json.
const quizRule = cid => (cid !== 'ai' && loadCourse(cid).man.quiz) || {};
const passToken = (key, cid) => { const p = 'pass.' + (cid === 'ai' ? '' : cid + '.') + key + '.' + Date.now(); return p + '.' + hmac(p); };
function readPassToken(t) {
  const m = String(t || '').match(/^(pass\.(?:([a-z][a-z0-9-]{2,30})\.)?([md]\d{1,2})\.(\d{10,15}))\.([a-f0-9]{64})$/);
  if (!m || !safeEq(m[5], hmac(m[1]))) return null;
  const cid = m[2] || 'ai';
  return (cid === 'ai' || courseIds.includes(cid)) && courseInfo(cid).free.includes(m[3]) ? { cid, key: m[3] } : null;
}
function recordPass(u, key) {
  if (key[0] === 'm') { const id = +key.slice(1); if (!u.progress.done.includes(id)) u.progress.done = [...u.progress.done, id].sort((a, b) => a - b); }
  else if (!u.progress.deepDone.includes(key)) u.progress.deepDone = [...u.progress.deepDone, key];
  (u.quizPasses ||= {})[key] ||= new Date().toISOString();
}
const quizKeyOk = (key, cid) => /^(m\d{1,2}|d\d)$/.test(key) && !!loadQuizBank(cid)[key];
async function handleQuizStart(req, res, u) {
  let p; try { p = await readBody(req, 2048); } catch (e) { return send(res, 400, { error: e.message }); }
  const key = String(p.lesson || ''), lang = QLANGS.includes(p.lang) ? p.lang : 'en', cid = cidOf(req), a = acc(u, cid);
  if (!quizKeyOk(key, cid)) return send(res, 404, { error: 'No quiz for this lesson.' });
  if (!courseInfo(cid).free.includes(key) && !isPaid(planOf(u))) return send(res, 403, { error: 'This quiz comes with the full course.' });
  const who = u ? u.email : 'ip:' + ipOf(req), wk = who + '|' + (cid === 'ai' ? '' : cid + ':') + key;
  if (!rate('quiz:' + wk, 25, 3600000)) return send(res, 429, { error: 'Too many tries for this quiz. Take a break and come back in an hour.' });
  const wait = (failedAt.get(wk) || 0) + QUIZ_WAIT_MS - Date.now();
  if (wait > 0) return send(res, 429, { error: 'Review the lesson for a moment, then try a new set.', retryIn: Math.ceil(wait / 1000) });
  const pool = loadQuizBank(cid)[key], prev = new Set(lastSet.get(wk) || []);
  // Fresh questions first: anything shown in the previous attempt goes to the back of the queue.
  const picked = [...shuffle(pool.filter(q => !prev.has(q.id))), ...shuffle(pool.filter(q => prev.has(q.id)))].slice(0, Math.min(pool.length, quizRule(cid).size || QUIZ_SIZE[key[0]]));
  const items = picked.map(q => ({ id: q.id, order: shuffle(q.en.opts.map((_, i) => i)) }));
  lastSet.set(wk, items.map(x => x.id));
  const attemptId = crypto.randomBytes(12).toString('hex');
  attempts.set(attemptId, { who, key, cid, items, lang, at: Date.now() });
  const byId = Object.fromEntries(pool.map(q => [q.id, q]));
  const need = Math.min(items.length, quizRule(cid).need || quizNeed(items.length));
  return send(res, 200, { attemptId, need, passPercent: Math.round(need / items.length * 100), passed: !!a?.quizPasses?.[key] || (key[0] === 'm' ? !!a?.progress.done.includes(+key.slice(1)) : !!a?.progress.deepDone.includes(key)),
    questions: items.map(x => { const t = byId[x.id][lang] || byId[x.id].en; return { q: t.q, opts: x.order.map(i => t.opts[i]) }; }) });
}
async function handleQuizSubmit(req, res, u) {
  let p; try { p = await readBody(req, 4096); } catch (e) { return send(res, 400, { error: e.message }); }
  const a = attempts.get(String(p.attemptId || ''));
  const who = u ? u.email : 'ip:' + ipOf(req);
  if (!a || a.who !== who) return send(res, 410, { error: 'This quiz has expired. Start a new set.' });
  attempts.delete(String(p.attemptId));        // one submission per attempt
  const ans = Array.isArray(p.answers) ? p.answers : [];
  const byId = Object.fromEntries(loadQuizBank(a.cid)[a.key].map(q => [q.id, q]));
  const results = a.items.map((x, i) => {
    const q = byId[x.id], ok = Number.isInteger(ans[i]) && x.order[ans[i]] === q.a;
    return { ok, why: ok ? (q[a.lang] || q.en).why : null };     // a wrong answer never reveals the right one
  });
  const score = results.filter(r => r.ok).length, need = Math.min(a.items.length, quizRule(a.cid).need || quizNeed(a.items.length)), pass = score >= need, wk = who + '|' + (a.cid === 'ai' ? '' : a.cid + ':') + a.key;
  stat(pass ? 'quizPass' : 'quizFail');
  const out = { score, total: a.items.length, need, pass, results };
  if (pass) {
    failedAt.delete(wk);
    if (u) { const x = acc(u, a.cid); recordPass(x, a.key); save(); out.progress = x.progress; }
    else out.passToken = passToken(a.key, a.cid);
  } else { failedAt.set(wk, Date.now()); out.retryIn = QUIZ_WAIT_MS / 1000; }
  return send(res, 200, out);
}

// ---------- payments (Razorpay) ----------
const rzpReady = () => !!(RZP_ID && RZP_SECRET);
async function rzp(method, p, body) {
  const r = await fetch('https://api.razorpay.com/v1' + p, { method, headers: { 'Content-Type': 'application/json', Authorization: 'Basic ' + Buffer.from(RZP_ID + ':' + RZP_SECRET).toString('base64') }, body: body && JSON.stringify(body) });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(d?.error?.description || `Razorpay error ${r.status}`);
  return d;
}
function grantPlus(email, info, cid = 'ai') {
  const u = user(email), cur = planOf(u), I = courseInfo(cid), link = SITE_URL + I.url;
  u.payments ||= [];
  if (info.paymentId && recordsOf(u).some(r => r.payments?.some(x => x.paymentId === info.paymentId))) return cur;   // checkout and webhook both report the same payment
  const now = new Date().toISOString(), renewal = !!cur.expiresAt;
  const from = isPaid(cur) ? cur.expiresAt : now;
  const amount = ['checkout', 'webhook'].includes(info.via) ? info.amount ?? price() : 0;   // what was really paid
  Object.assign(u, { plan: 'plus', paidAt: now, expiresAt: info.months ? addMonths(from, info.months) : addDays(from, ACCESS_DAYS), payment: info, reminded: {} });
  u.payments.push({ at: now, course: cid, amount, paymentId: info.paymentId || '', orderId: info.orderId || '', via: info.via, until: u.expiresAt, note: info.note || '', ...(info.months ? { months: info.months } : {}) });
  if (amount) { stat('payments'); stat('revenue', amount); } save();
  const until = new Date(u.expiresAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
  if (mailReady() && amount) sendMail({ to: email, subject: renewal ? `Plus renewed until ${until}` : 'Welcome to Plus: your full course is open',
    text: `Payment received (₹${amount}) for ${SOLD_AS}. Plus is open until ${until}. Sign in with this email at ${link}. Payment ID: ${info.paymentId || '-'}`,
    html: mailShell(renewal ? 'Your Plus access is renewed' : 'Your full course is open', `<p>Thank you. We received your payment of <b>₹${amount}</b> for <b>${SOLD_AS}</b>.</p><p>Every lesson, AI practice, ready prompt and your certificate are open until <b>${until}</b>. Sign in with this email address:</p><p><a href="${link}" style="background:#1E5753;color:#fff;padding:12px 20px;border-radius:8px;text-decoration:none">Open the course</a></p><p style="color:#667;font-size:13px">Payment ID: ${esc(info.paymentId || '-')}<br>Order ID: ${esc(info.orderId || '-')}</p>`, I.full) }).catch(e => console.error('Receipt email failed:', e.message));
  return u;
}
async function handleCheckout(req, res, u) {
  if (!u) return send(res, 401, { error: 'Sign in first.', needLogin: true });
  const cid = cidOf(req), I = courseInfo(cid);
  if (!canRenew(planOf(u))) return send(res, 200, { status: 'paid' });
  if (!rzpReady() || devOk(req)) return send(res, 200, { status: 'not_configured', devUnlock: devOk(req), amount: price() });
  try {
    const o = await rzp('POST', '/orders', { amount: price() * 100, currency: 'INR', receipt: 'gm_' + crypto.randomBytes(6).toString('hex'), notes: { email: u.email, product: 'plus', course: cid } });
    db.orders[o.id] = { email: u.email, course: cid, amount: o.amount, status: 'created', at: new Date().toISOString() }; save();
    return send(res, 200, { status: 'created', orderId: o.id, keyId: RZP_ID, amount: o.amount, currency: o.currency, email: u.email, name: ISSUER, description: `All courses · Plus (${ACCESS_DAYS === 365 ? '1 year' : ACCESS_DAYS + ' days'})` });
  } catch (e) { console.error('Order failed:', e.message); return send(res, 502, { error: 'Payment could not start. Please try again in a minute.' }); }
}
async function handleCheckoutVerify(req, res, u) {
  if (!u) return send(res, 401, { error: 'Sign in first.' });
  let p; try { p = await readBody(req, 4096); } catch (e) { return send(res, 400, { error: e.message }); }
  const { razorpay_order_id: oid, razorpay_payment_id: pid, razorpay_signature: sig } = p;
  const order = db.orders[oid];
  if (!order || order.email !== u.email) return send(res, 400, { error: 'This payment does not belong to your account.' });
  if (!sig || !safeEq(sig, hmac(`${oid}|${pid}`, RZP_SECRET))) return send(res, 400, { error: 'Payment could not be verified. If money was taken, contact us with your payment ID.' });
  try {
    const pay = await rzp('GET', '/payments/' + encodeURIComponent(pid));
    if (pay.order_id !== oid || pay.amount !== order.amount || !['captured', 'authorized'].includes(pay.status)) return send(res, 400, { error: 'Payment is not complete yet.' });
  } catch (e) { console.error('Payment check failed:', e.message); }
  order.status = 'paid'; order.paymentId = pid; save();
  const cid = courseIds.includes(order.course) ? order.course : 'ai';
  grantPlus(u.email, { orderId: oid, paymentId: pid, via: 'checkout', amount: order.amount / 100 }, cid);
  return send(res, 200, me(db.users[u.email], cid));
}
async function handleWebhook(req, res) {
  const raw = await readRaw(req, 1024 * 1024).catch(() => null);
  if (!raw || !RZP_HOOK || !safeEq(req.headers['x-razorpay-signature'] || '', hmac(raw, RZP_HOOK))) return send(res, 400, { error: 'bad signature' });
  try {
    const ev = JSON.parse(raw.toString('utf8'));
    const pay = ev.payload?.payment?.entity;
    if ((ev.event === 'payment.captured' || ev.event === 'order.paid') && pay) {
      const order = db.orders[pay.order_id];
      const email = order?.email || pay.notes?.email;
      if (email && (!order || pay.amount === order.amount)) { if (order) { order.status = 'paid'; order.paymentId = pay.id; } const c = order?.course || pay.notes?.course; grantPlus(email, { orderId: pay.order_id, paymentId: pay.id, via: 'webhook', amount: pay.amount / 100 }, courseIds.includes(c) ? c : 'ai'); }
    }
  } catch (e) { console.error('Webhook error:', e.message); }
  return send(res, 200, { ok: true });
}

// ---------- certificates ----------
async function handleCertificate(req, res, u) {
  if (!u) return send(res, 401, { error: 'Sign in first.' });
  const cid = cidOf(req), a = acc(u, cid), I = courseInfo(cid);
  if (!isPaid(planOf(u))) return send(res, 403, { error: 'The certificate comes with the full course.' });
  const existing = certOf(u.email, cid);
  if (existing) return send(res, 200, publicCert(existing));
  let p; try { p = await readBody(req, 4096); } catch (e) { return send(res, 400, { error: e.message }); }
  const name = String(p.name || '').replace(/\s+/g, ' ').trim();
  if (name.length < 2 || name.length > 60 || /[<>{}]/.test(name)) return send(res, 400, { error: 'Please type your full name (2 to 60 letters).' });
  const missing = I.lessonIds.filter(id => !a.progress.done.includes(id));
  const missingDeep = I.deepIds.filter(id => !a.progress.deepDone.includes(id));
  if (missing.length || missingDeep.length) return send(res, 400, { error: 'Finish every lesson first.', missing, missingDeep });
  if (!a.project) return send(res, 400, { error: 'Submit your final project first.' });
  let id; do { id = I.code + '-' + crypto.randomBytes(5).toString('hex').toUpperCase(); } while (db.certs[id]);
  db.certs[id] = { id, email: u.email, ...(cid === 'ai' ? {} : { course: cid }), name, issuedAt: new Date().toISOString() }; stat('completions'); save();
  return send(res, 200, publicCert(db.certs[id]));
}
function serveVerify(req, res, id) {
  const c = db.certs[id];
  let html = fs.readFileSync(path.join(PUBLIC_DIR, 'verify.html'), 'utf8');
  const course = publicCert(c)?.course;
  const title = c ? `${c.name} completed ${course} · ${ISSUER}` : 'Certificate not found';
  const desc = c ? `${c.name} completed "${course}", issued by ${ISSUER}. Certificate ID ${c.id}.` : 'No certificate has this ID.';
  html = html.replace('<!--OG-->', `<title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:image" content="${SITE_URL}/media/og-certificate.jpg"><meta property="og:url" content="${SITE_URL}/verify/${esc(id)}"><meta name="twitter:card" content="summary_large_image">`)
    .replace('/*CERT*/null', JSON.stringify(publicCert(c)).replace(/</g, '\\u003c'));
  sendText(req, res, c ? 200 : 404, 'text/html; charset=utf-8', html, { 'Cache-Control': 'no-store' });
}

// ---------- Gemini ----------
const BASE = 'https://generativelanguage.googleapis.com/v1beta/models/';
async function gemini(method, body) {
  const r = await fetch(`${BASE}${encodeURIComponent(GEMINI_MODEL)}:${method}`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': GEMINI_API_KEY }, body: JSON.stringify(body) });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data?.error?.message || `Gemini error ${r.status}`);
  return data;
}
function buildRequest(p) {
  const contents = [];
  if (Array.isArray(p.history)) for (const t of p.history.slice(-20)) contents.push({ role: t.role === 'model' ? 'model' : 'user', parts: [{ text: cut(t.text, 4000) }] });
  const parts = [{ text: cut(p.prompt, 12000) }];
  if (p.image && p.image.data) {
    const mime = /^image\/(png|jpeg|webp|heic|heif)$/.test(p.image.mimeType) ? p.image.mimeType : 'image/jpeg';
    parts.unshift({ inline_data: { mime_type: mime, data: String(p.image.data) } });
  }
  contents.push({ role: 'user', parts });
  const generationConfig = { temperature: clamp(p.temperature ?? 0.7, 0, 2), maxOutputTokens: clamp(p.maxTokens ?? 700, 16, 1500) };
  if (p.json) generationConfig.responseMimeType = 'application/json';
  const r = { contents, generationConfig };
  if (p.system) r.systemInstruction = { parts: [{ text: cut(p.system, 4000) }] };
  return r;
}
function demoReply(p) {
  if (p.mode === 'count') { const t = String(p.prompt || ''), latin = (t.match(/[\x00-\x7F]/g) || []).length; return { tokens: Math.max(1, Math.round(latin / 4 + (t.length - latin) / 1.6)) }; }
  const canned = { nextword: JSON.stringify({ candidates: [{ word: 'tea', probability: 0.38 }, { word: 'coffee', probability: 0.24 }, { word: 'friends', probability: 0.14 }, { word: 'rain', probability: 0.09 }, { word: 'music', probability: 0.06 }] }) };
  return { text: canned[p.lab] || `This is a demo reply (no Gemini key set yet).\n\n“${cut(p.prompt, 160)}”` };
}
const TRIAL_DAILY = Number(env('TRIAL_DAILY_LIMIT', 15)), PAID_DAILY = Number(env('PAID_DAILY_LIMIT', 300));
async function handleAI(req, res, u) {
  let p; try { p = await readBody(req); } catch (e) { return send(res, 400, { error: e.message }); }
  const paid = isPaid(planOf(u));
  const key = paid ? 'ai-u:' + u.email : 'ai-ip:' + ipOf(req);
  if (!rate(key, paid ? PAID_DAILY : TRIAL_DAILY, 86400000)) return send(res, 429, { error: paid ? 'Daily AI practice limit reached. It resets in 24 hours.' : 'You have used today’s free AI tries. Get Plus to keep practising.' });
  if (!p.prompt || typeof p.prompt !== 'string') return send(res, 400, { error: 'Type something to send to the AI first.' });
  if (!GEMINI_API_KEY) return send(res, 200, { ...demoReply(p), demo: true });
  try {
    if (p.mode === 'count') { const d = await gemini('countTokens', { contents: [{ role: 'user', parts: [{ text: cut(p.prompt, 12000) }] }] }); return send(res, 200, { tokens: d.totalTokens }); }
    const data = await gemini('generateContent', buildRequest(p));
    const cand = data.candidates?.[0], text = (cand?.content?.parts || []).map(x => x.text || '').join('');
    if (!text) return send(res, 200, { text: '', blocked: true, reason: cand?.finishReason || data.promptFeedback?.blockReason || 'EMPTY' });
    return send(res, 200, { text, usage: data.usageMetadata, finishReason: cand?.finishReason });
  } catch (e) { console.error('Gemini failed:', e.message); return send(res, 502, { error: 'The AI did not answer this time. Please try again in a minute.' }); }
}

// ---------- static files ----------
const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.ico': 'image/x-icon', '.json': 'application/json', '.mp4': 'video/mp4', '.m4a': 'audio/mp4', '.woff2': 'font/woff2', '.webp': 'image/webp', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml' };
const PAGES = { '/': '/index.html', '/ai-course': '/ai-course.html', '/course': '/course.html', '/terms': '/legal/terms.html', '/privacy': '/legal/privacy.html', '/refund': '/legal/refund.html', '/contact': '/legal/contact.html', '/shipping': '/legal/shipping.html' };
function serveStatic(req, res) {
  let urlPath; try { urlPath = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch { res.writeHead(400); return res.end(); }
  urlPath = PAGES[urlPath] || urlPath;
  const file = path.normalize(path.join(PUBLIC_DIR, urlPath));
  if (!file.startsWith(PUBLIC_DIR + path.sep)) { res.writeHead(403); return res.end(); }
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) { res.writeHead(404, { 'Content-Type': 'text/plain' }); return res.end('Not found'); }
    const type = MIME[path.extname(file)] || 'application/octet-stream';
    const cache = /\.(mp4|jpg|png|webp|m4a|woff2)$/.test(file) ? 'public, max-age=604800' : /\.(js|css)$/.test(file) ? 'public, max-age=3600' : 'no-cache';
    const range = req.headers.range && /^bytes=(\d*)-(\d*)$/.exec(req.headers.range);
    if (range && /^(video|audio)\//.test(type)) { // video seeking on phones needs byte ranges
      const start = range[1] ? +range[1] : st.size - +range[2], end = range[1] && range[2] ? Math.min(+range[2], st.size - 1) : st.size - 1;
      if (start >= st.size || start > end) { res.writeHead(416, { 'Content-Range': `bytes */${st.size}` }); return res.end(); }
      res.writeHead(206, { 'Content-Type': type, 'Content-Range': `bytes ${start}-${end}/${st.size}`, 'Accept-Ranges': 'bytes', 'Content-Length': end - start + 1, 'Cache-Control': cache });
      return fs.createReadStream(file, { start, end }).pipe(res);
    }
    if (/^(text\/|application\/(json|xml)|image\/svg)/.test(type) && st.size < 2 * 1024 * 1024) {
      return fs.readFile(file, (e2, buf) => e2 ? (res.writeHead(500), res.end()) : sendText(req, res, 200, type, buf, { 'Cache-Control': cache }));
    }
    res.writeHead(200, { 'Content-Type': type, 'Content-Length': st.size, 'Cache-Control': cache, 'Accept-Ranges': 'bytes', ...SEC_HEADERS });
    if (req.method === 'HEAD') return res.end();
    fs.createReadStream(file).pipe(res);
  });
}

// ---------- feedback after finishing the course ----------
// "Under the hood" chapters have no quiz: a Plus learner who reaches the end marks it done.
async function handleChapterDone(req, res, u) {
  if (!u) return send(res, 401, { error: 'Sign in first.' });
  const cid = cidOf(req), a = acc(u, cid);
  if (!isPaid(planOf(u))) return send(res, 403, { error: 'This chapter comes with the full course.' });
  let p; try { p = await readBody(req, 1024); } catch (e) { return send(res, 400, { error: e.message }); }
  const id = String(p.id || '');
  if (!courseInfo(cid).deepIds.includes(id)) return send(res, 400, { error: 'Unknown chapter.' });
  if (!a.progress.deepDone.includes(id)) { a.progress.deepDone = [...a.progress.deepDone, id]; save(); }
  return send(res, 200, { progress: a.progress });
}
// Final project: the learner's own Role, Task and Limits prompt for real work, needed for the certificate.
async function handleFinalProject(req, res, u) {
  if (!u) return send(res, 401, { error: 'Sign in first.' });
  const cid = cidOf(req);
  if (!isPaid(planOf(u))) return send(res, 403, { error: 'The final project comes with the full course.' });
  if (!rate('fp:' + u.email, 30, 3600000)) return send(res, 429, { error: 'Please try again later.' });
  let p; try { p = await readBody(req, 16384); } catch (e) { return send(res, 400, { error: e.message }); }
  const clean = (v, n) => String(v || '').replace(/[<>]/g, '').replace(/[ \t]+/g, ' ').trim().slice(0, n);
  if (cid !== 'ai') {   // template courses: the parts and their shortest length come from the course file
    const out = {}, F = loadCourse(cid).text.en.final;
    const min = id => Math.min(...Object.values(loadCourse(cid).text).map(t => t.final.fields.find(x => x.id === id).min));
    for (const f of F.fields) { out[f.id] = clean(p[f.id], 800); if (wordCount(out[f.id]) < min(f.id)) return send(res, 400, { error: F.need }); }
    acc(u, cid).project = { ...out, result: clean(p.result, 4000), at: new Date().toISOString() }; save();
    return send(res, 200, me(u, cid));
  }
  const role = clean(p.role, 400), task = clean(p.task, 800), limits = clean(p.limits, 800), result = clean(p.result, 4000);
  const words = wordCount;
  if (words(role) < 3 || words(task) < 6 || words(limits) < 4) return send(res, 400, { error: 'Fill in all three parts: a role (3+ words), a task (6+ words) and limits (4+ words).' });
  u.project = { role, task, limits, result, at: new Date().toISOString() }; save();
  return send(res, 200, me(u));
}
async function handleFeedback(req, res, u) {
  if (!u) return send(res, 401, { error: 'Sign in first.' });
  const cid = cidOf(req), key = fbKey(u.email, cid), cert = certOf(u.email, cid);
  if (!cert) return send(res, 403, { error: 'Feedback opens after you finish the course.' });
  if (!rate('fb:' + u.email, 10, 3600000)) return send(res, 429, { error: 'Please try again later.' });
  let p; try { p = await readBody(req, 8192); } catch (e) { return send(res, 400, { error: e.message }); }
  const rating = Math.round(Number(p.rating));
  if (!(rating >= 1 && rating <= 5)) return send(res, 400, { error: 'Choose 1 to 5 stars.' });
  const easy = ['yes', 'mostly', 'no'].includes(p.easy) ? p.easy : '';
  const recommend = ['yes', 'maybe', 'no'].includes(p.recommend) ? p.recommend : '';
  const clean = (v, n) => String(v || '').replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, n);
  const prev = db.feedback[key];
  db.feedback[key] = { email: u.email, ...(cid === 'ai' ? {} : { course: cid }), name: cert.name || '', rating, easy, recommend, best: clean(p.best, 600), improve: clean(p.improve, 600),
    publicOk: !!p.publicOk, at: new Date().toISOString(), lang: ['ta', 'hi', 'zh', 'ms'].includes(p.lang) ? p.lang : 'en', ...(prev ? { firstAt: prev.firstAt || prev.at } : {}) };
  save(); return send(res, 200, { ok: true });
}

// ---------- renewal reminders: 30 days and 7 days before, and on the day access ends ----------
const fmtDate = iso => new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
function renewalMail(email, u, kind, cid) {
  const I = courseInfo(cid), until = fmtDate(u.expiresAt), link = `${SITE_URL}${I.url}#renew`;
  const btn = `<p><a href="${link}" style="background:#1E5753;color:#fff;padding:12px 20px;border-radius:8px;text-decoration:none">Renew for ₹${price()}</a></p>`;
  const m = {
    d30: { s: `Your Plus access ends on ${until}`, h: 'One month of Plus left', b: `<p>Your Plus access to ${SOLD_AS} ends on <b>${until}</b>.</p><p>Renew now for <b>₹${price()}</b> and get one more year, added on top of the days you still have.</p>${btn}` },
    d7: { s: `7 days left: Plus ends on ${until}`, h: 'One week of Plus left', b: `<p>Your Plus access to ${SOLD_AS} ends on <b>${until}</b>. Renew for <b>₹${price()}</b> to keep every lesson, AI practice and the ready prompts. The extra year is added on top of the days you still have.</p>${btn}` },
    end: { s: 'Your Plus access has ended', h: 'Your Plus access has ended', b: `<p>Your Plus access to ${SOLD_AS} ended on <b>${until}</b>. Your progress and certificate are safe.</p><p>Renew for <b>₹${price()}</b> to open every lesson again for one more year.</p>${btn}` },
  }[kind];
  return sendMail({ to: email, subject: m.s, text: `${m.h}. Renew at ${link}`, html: mailShell(m.h, m.b + '<p style="color:#667;font-size:13px">வணக்கம். உங்கள் Plus அணுகலைப் புதுப்பிக்க மேலே உள்ள பொத்தானைத் தட்டுங்கள்.</p>', I.full) });
}
async function sendReminders() {
  if (!mailReady()) return;
  for (const { u: who, cid, a: u } of planRecords()) {
    if (u !== planOf(who)) continue;   // an older purchase that a later one covers
    if (u.plan !== 'plus' || !u.expiresAt) continue;
    const left = daysLeft(u); u.reminded ||= {};
    const kind = left <= 0 ? (left > -30 ? 'end' : null) : left <= 7 ? 'd7' : left <= 30 ? 'd30' : null;
    if (!kind || u.reminded[kind] === u.expiresAt) continue;
    if (kind === 'd30' && left <= 7) continue;
    try { await renewalMail(who.email, u, kind, cid); u.reminded[kind] = u.expiresAt; save(); console.log(`[reminder] ${kind} sent to ${who.email} (${cid})`); }
    catch (e) { console.error(`Reminder to ${who.email} failed:`, e.message); }
  }
}
if (!process.argv.includes('--test-email')) { setTimeout(sendReminders, 60000).unref(); setInterval(sendReminders, 6 * 3600000).unref(); }

// ---------- admin (support): find a learner, see payments, give or remove access ----------
function adminOk(req) { const h = req.headers.authorization || ''; return ADMIN_TOKEN.length >= 24 && safeEq(h, 'Bearer ' + ADMIN_TOKEN); }
async function handleAdmin(req, res, pathname) {
  if (!adminOk(req)) { await new Promise(r => setTimeout(r, 400)); return send(res, 401, { error: 'Admin token needed.' }); }
  if (!rate('admin:' + ipOf(req), 300, 3600000)) return send(res, 429, { error: 'Slow down.' });
  const users = Object.values(db.users);
  if (req.method === 'GET' && pathname === '/api/admin/summary') {
    const orders = Object.entries(db.orders).map(([id, o]) => ({ id, ...o }));
    const now = Date.now(), within = (iso, d) => iso && now - Date.parse(iso) <= d * DAY;
    const recs = planRecords();
    const pays = recs.flatMap(({ u: who, cid, a: u }) => (u.payments || [{ at: u.paidAt, amount: u.payment?.via === 'checkout' || u.payment?.via === 'webhook' ? OFFER_PRICE_INR : 0, paymentId: u.payment?.paymentId || '', via: u.payment?.via, until: u.expiresAt }]).filter(x => x.at).map(x => ({ email: who.email, course: cid, ...x })));
    const active = recs.filter(x => isPaid(x.a) && x.a === planOf(x.u)), everPaid = users.filter(u => recs.some(x => x.u === u && (x.a.plan === 'plus' || (x.a.payments || []).length)));
    const fb = Object.values(db.feedback);
    const days = [];
    for (let i = 29; i >= 0; i--) {
      const d = new Date(now - i * DAY).toISOString().slice(0, 10), x = db.stats[d] || {};
      days.push({ date: d, signups: x.signups || 0, signins: (x.people || []).length, payments: x.payments || 0, revenue: x.revenue || 0, completions: x.completions || 0 });
    }
    const started = users.filter(u => recs.some(x => x.u === u && (x.a.progress?.done || []).length > 0)).length;
    return send(res, 200, {
      users: users.length, paid: active.length, revenueINR: pays.reduce((a, x) => a + (x.amount || 0), 0), certificates: Object.keys(db.certs).length,
      kpi: {
        learners: users.length, newThisWeek: users.filter(u => within(u.createdAt, 7)).length,
        signedIn7: users.filter(u => within(u.lastLogin, 7)).length, signedIn30: users.filter(u => within(u.lastLogin, 30)).length,
        activePlus: active.length, expiringSoon: active.filter(x => daysLeft(x.a) <= RENEW_WINDOW_DAYS).length,
        expired: recs.filter(({ u, a }) => a.plan === 'plus' && a === planOf(u) && !isPaid(a)).length, revoked: recs.filter(({ a }) => a.revokedAt && a.plan === 'trial').length,
        payments: pays.filter(x => x.amount).length, revenue: pays.reduce((a, x) => a + (x.amount || 0), 0),
        revenue30: pays.filter(x => within(x.at, 30)).reduce((a, x) => a + (x.amount || 0), 0),
        renewals: recs.reduce((n, { a: u }) => n + Math.max(0, (u.payments || []).filter(x => x.amount).length - 1), 0),
        certificates: Object.keys(db.certs).length, feedback: fb.length,
        rating: fb.length ? Math.round(fb.reduce((a, f) => a + f.rating, 0) / fb.length * 10) / 10 : null,
        easyYes: fb.filter(f => f.easy === 'yes').length, recommendYes: fb.filter(f => f.recommend === 'yes').length,
        stars: [1, 2, 3, 4, 5].map(n => fb.filter(f => f.rating === n).length),
      },
      funnel: [
        { step: 'Signed up', n: users.length }, { step: 'Started lesson 1', n: started },
        { step: 'Paid', n: everPaid.length }, { step: 'Finished (certificate)', n: Object.keys(db.certs).length }, { step: 'Gave feedback', n: fb.length },
      ],
      days, price: price(), accessDays: ACCESS_DAYS,
      feedback: fb.sort((a, b) => b.at.localeCompare(a.at)).slice(0, 100),
      expiring: active.filter(x => daysLeft(x.a) <= RENEW_WINDOW_DAYS).sort((x, y) => x.a.expiresAt.localeCompare(y.a.expiresAt)).slice(0, 50).map(x => ({ email: x.u.email, course: x.cid, expiresAt: x.a.expiresAt, daysLeft: daysLeft(x.a) })),
      courses: ['ai', ...courseIds].map(c => ({ id: c, title: courseInfo(c).title, plus: active.filter(x => x.cid === c).length, certificates: Object.values(db.certs).filter(x => (x.course || 'ai') === c).length })),
      recentPaid: pays.sort((a, b) => (b.at || '').localeCompare(a.at || '')).slice(0, 25).map(x => ({ email: x.email, course: x.course, paidAt: x.at, amount: x.amount || 0, via: x.via, paymentId: x.paymentId || '', until: x.until || '' })),
      recentOrders: orders.sort((a, b) => (b.at || '').localeCompare(a.at || '')).slice(0, 25),
      config: { email: mailProvider() || 'not set', payments: rzpReady(), gemini: !!GEMINI_API_KEY, prod: IS_PROD, devUnlock: DEV_UNLOCK },
    });
  }
  if (req.method === 'GET' && pathname === '/api/admin/user') {
    const email = String(new URL(req.url, 'http://x').searchParams.get('email') || '').trim().toLowerCase();
    const u = db.users[email]; if (!u) return send(res, 404, { error: 'No learner with this email.' });
    return send(res, 200, { ...u, active: isPaid(planOf(u)), expiresAt: planOf(u).expiresAt || null, daysLeft: isPaid(planOf(u)) ? daysLeft(planOf(u)) : 0, feedback: db.feedback[email] || null, cert: publicCert(certOf(email)), others: courseIds.filter(c => u.courses?.[c]).map(c => ({ id: c, title: courseInfo(c).title, active: isPaid(planOf(u)), ...me(u, c) })), orders: Object.entries(db.orders).filter(([, o]) => o.email === email).map(([id, o]) => ({ id, ...o })) });
  }
  // Correct the name on an issued certificate, after the learner asks by email. The ID stays; old names are kept.
  if (req.method === 'POST' && pathname === '/api/admin/cert-name') {
    let p; try { p = await readBody(req, 4096); } catch (e) { return send(res, 400, { error: e.message }); }
    const key = String(p.cert || '').trim();
    const mine = Object.values(db.certs).filter(x => x.email === key.toLowerCase());
    if (mine.length > 1) return send(res, 400, { error: 'This learner has more than one certificate. Use the certificate ID: ' + mine.map(x => x.id).join(', ') });
    const c = db.certs[key.toUpperCase()] || mine[0];
    if (!c) return send(res, 404, { error: 'No certificate with this ID or email.' });
    const name = String(p.name || '').replace(/\s+/g, ' ').trim();
    if (name.length < 2 || name.length > 60 || /[<>{}]/.test(name)) return send(res, 400, { error: 'Type the full name (2 to 60 letters).' });
    if (name === c.name) return send(res, 400, { error: 'That is already the name on the certificate.' });
    (c.nameHistory ||= []).push({ name: c.name, until: new Date().toISOString(), note: cut(p.note, 200) });
    c.name = name; save();
    console.log(`[admin] certificate ${c.id} renamed (${cut(p.note, 80)})`);
    return send(res, 200, { ok: true, id: c.id, email: c.email, name: c.name, previous: c.nameHistory.map(h => h.name) });
  }
  if (req.method === 'POST' && pathname === '/api/admin/plan') {
    let p; try { p = await readBody(req, 4096); } catch (e) { return send(res, 400, { error: e.message }); }
    const email = String(p.email || '').trim().toLowerCase();
    if (!EMAIL_RE.test(email)) return send(res, 400, { error: 'Enter a valid email.' });
    const cid = p.course === undefined || p.course === 'ai' ? 'ai' : String(p.course);
    if (cid !== 'ai' && !courseIds.includes(cid)) return send(res, 400, { error: 'Unknown course.' });
    if (p.plan === 'plus') {
      const months = Number(p.months || 12);
      if (!FREE_MONTHS.includes(months)) return send(res, 400, { error: 'Choose 1, 3, 6 or 12 months.' });
      grantPlus(email, { via: 'admin', months, note: cut(p.note, 200) }, cid);
    }
    else if (p.plan === 'trial') { const u = db.users[email]; if (!u) return send(res, 404, { error: 'No learner with this email.' }); const at = new Date().toISOString(); for (const r of recordsOf(u)) if (r === u || r.plan === 'plus') Object.assign(r, { plan: 'trial', expiresAt: at, revokedAt: at, revokeNote: cut(p.note, 200) }); save(); }
    else return send(res, 400, { error: 'Plan must be plus or trial.' });
    console.log(`[admin] ${email} (${cid}) -> ${p.plan}${p.plan === 'plus' ? ` +${Number(p.months || 12)} months` : ''} (${cut(p.note, 80)})`);
    const v = planOf(db.users[email]); return send(res, 200, { ok: true, plan: isPaid(v) ? 'plus' : 'trial', expiresAt: v.expiresAt || null });
  }
  if (req.method === 'GET' && pathname === '/api/admin/export.csv') {
    const q = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const rows = [['email', 'joined', 'last_sign_in', 'sign_ins', 'plan', 'plus_until', 'paid_total_inr', 'lessons_done', 'certificate', 'rating', 'course']]
      .concat(planRecords().map(({ u, cid, a }) => [u.email, u.createdAt, u.lastLogin, u.logins || 0, isPaid(a) ? 'plus' : (a.expiresAt ? 'expired' : 'trial'), a.expiresAt || '',
        (a.payments || []).reduce((n, x) => n + (x.amount || 0), 0), (a.progress?.done || []).length + (a.progress?.deepDone || []).length, certOf(u.email, cid)?.id || '', db.feedback[fbKey(u.email, cid)]?.rating || '', cid]));
    res.writeHead(200, { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': `attachment; filename="learners-${today()}.csv"`, 'Cache-Control': 'no-store' });
    return res.end('\ufeff' + rows.map(r => r.map(q).join(',')).join('\r\n'));
  }
  return send(res, 404, { error: 'Unknown admin action.' });
}

const routes = {
  'POST /api/ai': handleAI, 'POST /api/auth/request': handleOtpRequest, 'POST /api/auth/verify': handleOtpVerify,
  'POST /api/progress': handleProgress, 'POST /api/checkout': handleCheckout, 'POST /api/checkout/verify': handleCheckoutVerify,
  'POST /api/razorpay/webhook': handleWebhook, 'POST /api/quiz/start': handleQuizStart, 'POST /api/quiz/submit': handleQuizSubmit, 'POST /api/certificate': handleCertificate, 'POST /api/chapter-done': handleChapterDone, 'POST /api/final-project': handleFinalProject, 'POST /api/feedback': handleFeedback,
};

// ---------- start-up checks ----------
function configReport() {
  const ok = [], warn = [];
  (GEMINI_API_KEY ? ok : warn).push(GEMINI_API_KEY ? `Gemini AI on (${GEMINI_MODEL})` : 'GEMINI_API_KEY missing: AI practice runs in demo mode.');
  (mailReady() ? ok : warn).push(mailReady() ? `Email on via ${mailProvider()} from ${MAIL_FROM}` : 'Email not set (BREVO_API_KEY, RESEND_API_KEY or SMTP_*, plus MAIL_FROM): learners cannot sign in.');
  (rzpReady() ? ok : warn).push(rzpReady() ? `Razorpay payments on (${RZP_ID.startsWith('rzp_live') ? 'LIVE' : 'TEST'} keys)` : 'Razorpay keys missing: payments off.');
  if (rzpReady() && !RZP_HOOK) warn.push('RAZORPAY_WEBHOOK_SECRET missing: payments still work, but the backup unlock (webhook) is off.');
  if (IS_PROD) {
    if (!SITE_URL.startsWith('https://')) warn.push('SITE_URL should be your https:// address in production.');
    if (!env('SESSION_SECRET')) warn.push('SESSION_SECRET not set: using a generated one in data/.secret (keep that file safe).');
    if (!TRUST_PROXY) warn.push('TRUST_PROXY=false: if you run behind Nginx or a host like Render, set TRUST_PROXY=true so limits use the real visitor address.');
    if (env('DEV_UNLOCK') === 'true') warn.push('DEV_UNLOCK=true is ignored in production.');
    try { const legal = fs.readdirSync(path.join(PUBLIC_DIR, 'legal')).filter(f => /\[[^\]]+\]/.test(fs.readFileSync(path.join(PUBLIC_DIR, 'legal', f), 'utf8'))); if (legal.length) warn.push('Policy pages still have [brackets] to fill: ' + legal.join(', ')); } catch {}
  }
  for (const c of courseIds) {
    try { loadCourse(c); loadQuizBank(c); ok.push(`Course "${c}" ready`); }
    catch (e) { warn.push(`Course "${c}" is switched off: ${e.message}`); courseIds = courseIds.filter(x => x !== c); }
  }
  if (!SIGNATORY.name) warn.push('CERT_SIGNATORY_NAME not set: certificates are signed "Authorised Signatory".');
  if (ADMIN_TOKEN && ADMIN_TOKEN.length < 24) warn.push('ADMIN_TOKEN is too short (24+ characters); the admin page stays locked.');
  return { ok, warn };
}

// `node server.js --test-email you@example.com` sends one test email and exits.
const testIdx = process.argv.indexOf('--test-email');
if (testIdx > -1) {
  const to = process.argv[testIdx + 1];
  if (!to || !EMAIL_RE.test(to)) { console.error('Usage: npm run test-email -- you@example.com'); process.exit(1); }
  if (!mailReady()) { console.error('Email is not set up. Fill BREVO_API_KEY or RESEND_API_KEY or SMTP_*, and MAIL_FROM, in .env.'); process.exit(1); }
  console.log(`Sending a test email to ${to} via ${mailProvider()}…`);
  sendMail({ to, subject: `123456 is your sign-in code · ${ISSUER} (test)`, text: 'This is a test of the sign-in email. Code: 123456', html: mailShell('Your sign-in code (test)', '<p style="font-size:36px;letter-spacing:10px;font-weight:bold;margin:0 0 14px;color:#1E5753">123456</p><p>This is a test email. If you can read it, sign-in emails work.</p>') })
    .then(() => { console.log('Sent. Check the inbox (and the spam folder).'); process.exit(0); })
    .catch(e => { console.error('Failed:', e.message); process.exit(1); });
} else {
  const server = http.createServer((req, res) => {
    try { handle(req, res); } catch (e) { console.error(e); if (!res.headersSent) send(res, 500, { error: 'Something went wrong. Please try again.' }); else res.end(); }
  });
  server.headersTimeout = 20000; server.requestTimeout = 60000; server.keepAliveTimeout = 65000;
  server.listen(PORT, () => {
    const { ok, warn } = configReport();
    console.log(`The Guessing Machine running at ${SITE_URL} (port ${PORT}, ${IS_PROD ? 'production' : 'development'})`);
    ok.forEach(m => console.log('  ✓ ' + m)); warn.forEach(m => console.log('  ! ' + m));
    if (DEV_UNLOCK) console.log('  ! DEV_UNLOCK=true: testing mode (free unlock, codes on screen). Never use this live.');
  });
  const stop = sig => { console.log(`${sig}: saving and shutting down…`); try { saveNow(); } catch (e) { console.error(e); } server.close(() => process.exit(0)); setTimeout(() => process.exit(0), 5000).unref(); };
  process.on('SIGTERM', () => stop('SIGTERM')); process.on('SIGINT', () => stop('SIGINT'));
}
process.on('unhandledRejection', e => console.error('Unhandled:', e));

// Block cross-site form posts: a POST must come from our own pages (webhooks are signed instead).
function sameOrigin(req) {
  const o = req.headers.origin; if (!o) return true;
  try { const h = new URL(o).host; return h === req.headers.host || h === new URL(SITE_URL).host; } catch { return false; }
}

function handle(req, res) {
  const pathname = req.url.split('?')[0];
  if (pathname === '/healthz') return send(res, 200, { ok: true, uptime: Math.round(process.uptime()) });
  if (req.method === 'POST' && pathname !== '/api/razorpay/webhook' && !sameOrigin(req)) return send(res, 403, { error: 'Request blocked.' });
  if (pathname.startsWith('/api/admin/')) return handleAdmin(req, res, pathname).catch(e => { console.error(e); send(res, 500, { error: 'Admin error.' }); });
  if (pathname === '/admin') return serveStatic(Object.assign(req, { url: '/admin.html' }), res);
  const u = readSession(req);
  const fn = routes[`${req.method} ${pathname}`];
  if (fn) return fn(req, res, u).catch(e => { console.error(e); send(res, 500, { error: 'Something went wrong. Please try again.' }); });
  if (req.method === 'POST' && pathname === '/api/auth/logout') return send(res, 200, { ok: true }, { 'Set-Cookie': cookie('', 0) });
  if (req.method === 'POST' && pathname === '/api/checkout/dev-unlock') {
    if (!devOk(req)) return send(res, 403, { error: 'Not available.' });
    if (!u) return send(res, 401, { error: 'Sign in first.' });
    const cid = cidOf(req); grantPlus(u.email, { via: 'dev-unlock' }, cid); return send(res, 200, me(db.users[u.email], cid));
  }
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405); return res.end(); }
  const q = new URL(req.url, 'http://x').searchParams;
  if (pathname === '/api/me') return send(res, 200, me(u, cidOf(req)));
  if (pathname === '/api/courses') return send(res, 200, { courses: catalogue(u, String(q.get('l') || 'en')) });
  if (pathname === '/api/config') return send(res, 200, { model: GEMINI_MODEL, live: !!GEMINI_API_KEY, devUnlock: devOk(req), payments: rzpReady() && !devOk(req), price: price(), listPrice: LIST_PRICE_INR, offerEnds: offerOn() ? new Date(OFFER_ENDS).toISOString() : null, accessDays: ACCESS_DAYS, email: mailReady(), signatory: SIGNATORY.name ? SIGNATORY : null });
  const cm = pathname.match(/^\/api\/certificate\/([A-Z]{2}-[0-9A-F]{10})$/);
  if (cm) return db.certs[cm[1]] ? send(res, 200, publicCert(db.certs[cm[1]])) : send(res, 404, { error: 'No certificate has this ID.' });
  const vmatch = pathname.match(/^\/verify\/([\w-]{1,20})$/);
  if (vmatch) return serveVerify(req, res, vmatch[1]);
  const js = pathname.match(/^\/js\/(course-data|course-extra|prompts)\.js$/);
  if (js) {
    try { return sendText(req, res, 200, MIME['.js'], contentJS(js[1] + '.js', isPaid(planOf(u))), { 'Cache-Control': 'private, no-store' }); }
    catch (e) { console.error(e); res.writeHead(500); return res.end(); }
  }
  if (pathname === '/js/course-pack.js') {
    const cid = String(q.get('c') || ''); if (!courseIds.includes(cid)) { res.writeHead(404); return res.end(); }
    return sendText(req, res, 200, MIME['.js'], coursePackJS(cid, String(q.get('l') || 'en'), isPaid(planOf(u))), { 'Cache-Control': 'private, no-store' });
  }
  const learn = pathname.match(/^\/learn\/([a-z0-9-]+)\/?$/);
  if (learn && courseIds.includes(learn[1])) return serveCoursePage(req, res, 'course', learn[1]);
  // Recorded reading of a lesson's screens (s-m2.m4a): part of the paid lesson, unless the lesson is free.
  const vo = pathname.match(/^\/media\/voice\/([a-z0-9-]+)\/\w+\/s-(\w+?)(?:-\d+)?\.m4a$/);
  if (vo && courseIds.includes(vo[1]) && /^[md]\d+$/.test(vo[2]) && !loadCourse(vo[1]).man.free.includes(vo[2]) && !isPaid(planOf(u))) return send(res, 403, { error: 'This lesson comes with the full course.' });
  const bySlug = courseIds.find(c => '/' + loadCourse(c).man.slug === pathname);
  if (bySlug) return serveCoursePage(req, res, 'landing', bySlug);
  return serveStatic(req, res);
}
