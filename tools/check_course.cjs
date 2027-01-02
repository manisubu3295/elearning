// Checks a course folder against the locked template (docs/COURSE_TEMPLATE.md).
//   npm run check-course scam-safety        all courses when no id is given
//   node tools/check_course.cjs --relock    after an agreed change to the shared template files
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const ROOT = path.join(__dirname, '..'), at = (...p) => path.join(ROOT, ...p), read = p => fs.readFileSync(p, 'utf8');
const LOCKED = ['content/templates/course.html', 'content/templates/landing.html', 'public/js/template.js', 'public/js/listen.js', 'public/js/landing.js', 'public/js/l10n-course.js', 'public/css/template.css'];
const LOCK = at('content/templates/lock.json'), print = f => crypto.createHash('sha256').update(read(at(f)).replace(/\r\n/g, '\n')).digest('hex').slice(0, 16);
const args = process.argv.slice(2);
if (args.includes('--relock')) { fs.writeFileSync(LOCK, JSON.stringify(Object.fromEntries(LOCKED.map(f => [f, print(f)])), null, 2) + '\n'); console.log('Template locked again.'); process.exit(0); }
let bad = 0; const ok = (c, m) => { if (!c) { bad++; console.log('  ✗', m); } };
const lock = JSON.parse(read(LOCK)); LOCKED.forEach(f => ok(lock[f] === print(f), `${f} was changed. Courses must not change the template. If the owner agreed to this change, run: node tools/check_course.cjs --relock`));
const shape = v => Array.isArray(v) ? v.map(shape) : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map(k => [k, shape(v[k])])) : typeof v;
const diff = (a, b, at = '') => { if (typeof a !== 'object' || typeof b !== 'object' || !a || !b) return a === b ? [] : [`${at}: ${JSON.stringify(a)?.slice(0, 40)} / ${JSON.stringify(b)?.slice(0, 40)}`]; return [...new Set([...Object.keys(a), ...Object.keys(b)])].flatMap(k => diff(a[k], b[k], at + '.' + k)); };
const PLAYS = ['sort', 'call', 'spot', 'order', 'flip'], LABS = ['ask', 'role'], SCREENS = ['film', 'learn', 'play', 'lab', 'check', 'locked', 'chapter', 'certificate', 'library', 'playbook'];
const strings = v => typeof v === 'string' ? [v] : v && typeof v === 'object' ? Object.values(v).flatMap(strings) : [];
const ids = args.filter(a => a[0] !== '-'), all = fs.readdirSync(at('content/courses')).filter(d => fs.existsSync(at('content/courses', d, 'course.json')));
for (const cid of ids.length ? ids : all) {
  console.log(cid); const dir = (...p) => at('content/courses', cid, ...p), man = JSON.parse(read(dir('course.json'))), before = bad;
  ok(man.id === cid && /^[a-z0-9-]+$/.test(cid), 'course.json id must be the folder name (a-z, 0-9, -)');
  ok(/^[A-Z]{2,4}$/.test(man.code) && man.code !== 'GM', 'code: 2 to 4 capital letters for the certificate number, not GM');
  all.filter(o => o !== cid).forEach(o => { const m = JSON.parse(read(at('content/courses', o, 'course.json'))); ok(m.code !== man.code && m.slug !== man.slug, `code and slug must differ from ${o}`); });
  ok(['own', 'shared'].includes(man.access), 'access: "own" (its own ₹99) or "shared" (comes with the course in "with", or with the AI course)');
  if (man.with) ok(man.access === 'shared' && all.includes(man.with) && JSON.parse(read(at('content/courses', man.with, 'course.json'))).access === 'own', 'with: a course that has its own ₹99, and access must be "shared"');
  ok(['ai', 'devops', 'java', 'business', 'college'].includes(man.category || 'ai'), 'category: ai, devops, java, business or college (the headings on the home page)');
  ok(man.langs[0] === 'en' && man.langs.includes('ta'), 'langs: English first, and Tamil');
  ok(read(at('public/sitemap.xml')).includes(`/${man.slug}<`), `public/sitemap.xml must list /${man.slug}`);
  const T = Object.fromEntries(man.langs.map(l => [l, require(dir(l + '.js'))])), en = T.en, items = man.path.flatMap(s => s.items);
  const lessons = en.lessons.map(x => 'm' + x.id), chapters = en.chapters.map(x => x.id);
  ok(JSON.stringify([...items].sort()) === JSON.stringify([...lessons, ...chapters].sort()), 'path must hold every lesson and chapter once');
  ok(man.free.length === 2 && man.free.every(k => lessons.includes(k)), 'exactly two free lessons');
  ok(en.stages.length === 3 && man.path.length === 3, 'three stages');
  for (const k of items) { ok(man.minutes[k] > 0, `minutes for ${k}`); ok(man.clips[k]?.length, `clips for ${k}`); }
  [...Object.values(man.clips).flat(), ...man.trailerClips, man.heroClip].forEach(c => ok(['mp4', 'jpg'].every(e => fs.existsSync(at('public/media/video', `${c}.${e}`))), `video ${c} (.mp4 and .jpg)`));
  let bank = {}; try { bank = JSON.parse(read(dir('quiz-bank.json'))); } catch { ok(false, 'quiz-bank.json is missing or broken'); }
  for (const x of en.lessons) {
    const t = `lesson ${x.id}: `;
    ok(x.frames?.length === 5, t + 'film has 5 scenes'); ok(x.intro && x.outro, t + 'film intro and outro'); ok(x.see?.length > 15, t + '"see": one line that says what the film shows (audio description)');
    ok(x.points?.length >= 3 && x.points.every(p => p.length === 3 && p.every(Boolean)), t + 'points: [heading, how, example]');
    ok(x.story?.length === 3 && x.idea && x.more?.length && x.case?.body, t + 'story, idea, more, case'); ok(PLAYS.includes(x.play?.k), t + 'play kind: ' + PLAYS.join(', ')); ok(LABS.includes(x.lab?.k) && x.lab.system, t + 'lab kind (ask, role) with a system prompt');
    ok(x.kit?.length && x.project?.fields?.length, t + 'ready prompts and notebook page');
    const q = bank['m' + x.id] || []; ok(q.length >= 8, t + '8 or more quiz questions'); if (man.quiz) ok(man.quiz.need <= man.quiz.size && q.length >= man.quiz.size + 5, t + 'quiz: need up to size, and at least size + 5 questions'); ok(new Set(q.map(y => y.id)).size === q.length, t + 'quiz ids are unique');
    q.forEach(y => { ok(y.a >= 0 && y.a < 3, `${t}${y.id} answer number`); man.langs.forEach(l => ok(y[l]?.q && y[l].opts?.length === 3 && new Set(y[l].opts).size === 3 && y[l].why, `${t}${y.id} in ${l}: question, 3 different answers, why`)); });
  }
  [...en.lessons.flatMap(x => x.kit), ...en.packs.flatMap(p => p[1])].forEach(p => ok(p.length === 4 && p.every(Boolean) && /^(a|an|the|my) /i.test(p[1]), `ready prompt "${p[0]}": [title, role, task, limits]`));
  ok(en.final?.fields?.length === 3 && en.final.system, 'final project: three parts and a system prompt');
  man.langs.forEach(l => { const a = T[l].audio || {}; SCREENS.forEach(s => ok(a[s], `${l}: audio description for the ${s} screen`)); ok(T[l].landing?.trailerLines?.length >= 3, `${l}: trailer lines`); });
  const skip = o => { const { packs, packT, ...r } = o; return { ...r, lessons: r.lessons.map(({ kit, kitT, lab, project, ...x }) => ({ ...x, lab: { ...lab, system: 0 }, project: { ...project, rubric: 0 } })), final: { ...r.final, system: 0 }, landing: { ...r.landing, metaTitle: 0, metaDesc: 0 } }; };
  const words = o => JSON.parse(JSON.stringify(o, (k, v) => typeof v === 'function' ? 'fn' : v));
  man.langs.slice(1).forEach(l => { diff(shape(words(skip(en))), shape(words(skip(T[l])))).slice(0, 8).forEach(d => ok(false, `en and ${l} differ at ${d}`));
    en.lessons.forEach((x, i) => { ok(T[l].lessons[i]?.kitT?.length === x.kit.length, `${l} lesson ${x.id}: kitT titles`); ok(diff(x.play.items?.map(y => y[1] === +y[1] ? y[1] : 0), T[l].lessons[i].play.items?.map(y => y[1] === +y[1] ? y[1] : 0)).length === 0, `${l} lesson ${x.id}: game answers match English`); }); });
  man.langs.forEach(l => { const long = strings(words(T[l])).filter(s => / — |—/.test(s)); ok(!long.length, `${l}: no long dashes: ${long[0]?.slice(0, 50)}`); });
  man.langs.forEach(l => { const v = at('public/media/voice', cid, l), g = f => { try { return JSON.parse(read(path.join(v, f))); } catch { return {}; } }, tm = g('timings.json'), sc = g('screens.json').lines || {};
    const films = [...en.lessons.map(x => String(x.id)), 'trailer'], none = films.filter(k => !tm[k] || !fs.existsSync(path.join(v, k + '.m4a')));
    let lines = 0, have = 0; try { Object.values(JSON.parse(read(dir(`lines.${l}.json`)))).flat().forEach(([h]) => { lines++; if (sc[h]) have++; }); } catch {}
    console.log(`  ${l} voice: ${films.length - none.length}/${films.length} films recorded; ${lines ? `${have}/${lines} screen lines recorded, the device voice reads the rest` : 'run tools/course_lines.mjs to count screen lines'}`); });
  if (bad === before) console.log(`  ✓ ${en.lessons.length} lessons, ${en.chapters.length} chapters, ${Object.values(bank).flat().length} questions, ${man.langs.join(' + ')}`);
}
console.log(bad ? `${bad} problems` : 'All good.'); process.exit(bad ? 1 : 0);
