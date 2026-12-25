// Collects every line the audio reader says on every screen of a course, from the real pages, and writes
//   public/media/voice/<course>/<lang>/narration.json  the film lines
//   content/courses/<course>/lines.<lang>.json         the screen lines, grouped by lesson (not public)
// for tools/voices_course.py to record.      node tools/course_lines.mjs <course> <lang>
import fs from 'fs'; import path from 'path'; import { createRequire } from 'module';
import { ROOT, openCourse, screensOf, openScreen } from './course_browser.mjs';
const [cid, lang] = process.argv.slice(2), dir = path.join(ROOT, 'content/courses', cid), require = createRequire(import.meta.url);
const man = JSON.parse(fs.readFileSync(path.join(dir, 'course.json'))), T = require(path.join(dir, lang + '.js')), bank = JSON.parse(fs.readFileSync(path.join(dir, 'quiz-bank.json')));
const C = await openCourse(cid);
try {
  const p = await C.page({ lang });
  // A line used in more than one lesson goes to "common", which everyone may hear (lesson recordings are for Plus).
  const where = new Map(), add = (g, list) => { for (const x of list) { if ((x.lang || lang) !== lang) continue; const w = where.get(x.hash); if (!w) where.set(x.hash, { ...x, g }); else if (w.g !== g) w.g = 'common'; } };
  const grab = `await GM.listen.ready; return GM.listen.script().map(s=>({text:s.text,say:GM.listen.speakable(s.text),lang:s.lang,hash:GM.listen.hash(s.text)}))`;
  const own = async (g, texts) => add(g, await p.ev(`return ${JSON.stringify(texts.filter(Boolean))}.map(t=>({text:t,say:GM.listen.speakable(t),hash:GM.listen.hash(t)}))`));
  await p.go(`/learn/${cid}#m1-film`, `document.querySelector('.steps') && GM.listen`);
  await p.until('document.fonts.status==="loaded"');
  await own('common', await p.ev(`return GM.listen.words`));
  for (const h of screensOf(man)) {
    const key = h.split('-')[0]; await openScreen(p, h);
    if (h.endsWith('-learn')) await p.ev(`document.querySelectorAll('#main details').forEach(d=>d.open=true)`);
    if (h.endsWith('-check')) { add('common', (await p.ev(grab)).filter(x => !bank[key].some(q => q[lang].q === x.text.replace(/^\d\. /, '') || q[lang].opts.includes(x.text)) && !/^\d\. /.test(x.text))); continue; }
    add(/^[md]\d/.test(key) ? key : 'common', await p.ev(grab));
  }
  for (const x of T.lessons) {   // words that appear only after a tap
    const g = 'm' + x.id, y = x.play;
    await own(g, [...(y.items || []).flatMap(i => y.k === 'sort' ? [i[2]] : [i[0], i[1]]), ...(y.choices || []), ...(y.steps || []).flatMap(s => [s.say, ...s.opts.flatMap(o => [o[0], o[2]])]), ...(y.parts || []).flatMap(q => [q[0], q[2]]), ...(y.cards || []).flatMap(c => [c[1], c[2]]), y.done, y.end]);
    await own(g, bank[g].flatMap(q => [q[lang].q, ...q[lang].opts]));   // never the reasons: they give the answers away
  }
  await own('common', T.final.fields.flatMap(f => [`${f.tag} ${f.label}`]).concat([T.final.title, T.final.sub]));
  await p.go('/' + man.slug, `document.querySelector('#syllabus .lesson-card') && GM.listen`); await p.wait(500);
  add('common', await p.ev(grab));
  const groups = {}; for (const x of where.values()) (groups[x.g] ||= []).push(x);
  const films = Object.fromEntries(T.lessons.map(x => [x.id, [x.intro, ...x.frames.map(f => f.cap), x.outro]])); films.trailer = T.landing.trailerLines;
  const vdir = path.join(ROOT, 'public/media/voice', cid, lang); fs.mkdirSync(vdir, { recursive: true });
  fs.writeFileSync(path.join(vdir, 'narration.json'), JSON.stringify(films, null, 1));
  fs.writeFileSync(path.join(dir, `lines.${lang}.json`), JSON.stringify(Object.fromEntries(Object.entries(groups).map(([k, v]) => [k, v.map(({ hash, say }) => [hash, say])])), null, 1));
  console.log(lang, Object.keys(films).length, 'films;', Object.entries(groups).map(([k, v]) => `${k}:${v.length}/${v.reduce((a, x) => a + x.say.length, 0)}`).join(' '), 'errors:', p.errors.length, [...new Set(p.errors)].slice(0, 5).join(' | '));
} finally { await C.close(); }
