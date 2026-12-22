// Writes public/media/voice/<lang>/narration.json: the exact lines each lesson film (and the trailer)
// shows in that language, for voices_lang.py to record.   node tools/film_lines.cjs <ta|hi|zh>
const vm = require('vm'), fs = require('fs'), path = require('path');
const lang = process.argv[2], root = path.join(__dirname, '..'), js = path.join(root, 'public', 'js');
const store = { gm_lang: JSON.stringify(lang) };
const el = () => new Proxy(function () {}, { get: (t, k) => k === Symbol.toPrimitive ? () => '' : el(), apply: () => el(), set: () => true });
const ctx = { console, localStorage: { getItem: k => store[k] ?? null, setItem: (k, v) => { store[k] = v; } }, sessionStorage: { getItem: () => null, setItem() {} },
  document: el(), navigator: {}, location: { hash: '', pathname: '/course.html', origin: 'http://x' }, matchMedia: () => ({ matches: false }), setTimeout: () => 0, fetch: () => Promise.reject(new Error('offline')), addEventListener() {} };
ctx.window = ctx; vm.createContext(ctx);
const pack = { ta: ['ta.js', 'ta-deep.js'], hi: ['l10n-hi.js', 'hi.js', 'hi-deep.js'], zh: ['l10n-zh.js', 'zh.js', 'zh-deep.js'] }[lang];
for (const f of ['i18n.js', 'access.js', 'course-data.js', 'course-extra.js', 'stories.js', 'film.js', 'simple.js', 'deep.js', ...pack]) {
  const p = fs.existsSync(path.join(js, f)) ? path.join(js, f) : path.join(root, 'content', f);
  try { vm.runInContext(fs.readFileSync(p, 'utf8'), ctx, { filename: f }); } catch (e) { console.error(f, String(e).slice(0, 120)); }
}
const GM = ctx.GM, res = {};
GM.MODULES.forEach(m => { res[m.id] = GM.moduleScenes(m).map(s => s.line.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()); });
const tr = lang === 'ta' ? null : GM.L10N?.[lang]?.landing?.trailerLines;
if (tr) res.trailer = tr;
const dir = path.join(root, 'public', 'media', 'voice', lang); fs.mkdirSync(dir, { recursive: true });
const out = path.join(dir, 'narration.json');
if (lang === 'ta' && fs.existsSync(out)) res.trailer = JSON.parse(fs.readFileSync(out, 'utf8')).trailer;
fs.writeFileSync(out, JSON.stringify(res, null, 1), 'utf8');
console.log(lang, Object.keys(res).length, 'films;', res[1][0].slice(0, 80));
