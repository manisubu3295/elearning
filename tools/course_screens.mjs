// Opens every screen of a course in every language it offers, on a computer and on a phone, and checks:
// audio description present, all visible text is read aloud, nothing wider than the screen, no page errors.
//   node tools/course_screens.mjs <course> [folder for screenshots] [languages, such as zh,ms]
import fs from 'fs'; import path from 'path'; import { ROOT, openCourse, screensOf, openScreen } from './course_browser.mjs';
const [cid, shots, only] = process.argv.slice(2), man = JSON.parse(fs.readFileSync(path.join(ROOT, 'content/courses', cid, 'course.json')));
if (shots) fs.mkdirSync(shots, { recursive: true });
const C = await openCourse(cid); let bad = 0, n = 0, spoken = 0, recorded = 0;
const fail = m => { bad++; console.log('FAIL', m); };
const CHECK = W => `await GM.listen.ready; const list=GM.listen.script(), said=list.map(s=>s.text).join(' '), squash=s=>s.replace(/\\s+/g,'');
 const all=squash(said), main=document.getElementById('main'), miss=[];
 const skip='.film,.listen,.friend,.watermark,nav,script,style,svg,pre,textarea,input,select,button,.btn,a,.credit,[data-quiet],[hidden],[aria-hidden="true"],.mod-meta,.cert-share,.foot-links,.renew-bar,.acct,.spinner,details:not([open]),summary,label .sr';
 const w=document.createTreeWalker(main,NodeFilter.SHOW_TEXT); while(w.nextNode()){const t=w.currentNode,e=t.parentElement; if(!/[\\p{L}]/u.test(t.textContent)||e.closest(skip)||!e.getClientRects().length)continue; if(!all.includes(squash(t.textContent)))miss.push(t.textContent.trim().slice(0,50));}
 return {n:list.length,desc:!!list[0]&&!list[0].el&&list[0].text.length>15,miss,lines:list.length,dev:GM.listen.missing(list).length,over:Math.max(document.documentElement.scrollWidth,innerWidth)-${W},bar:(b=>b.width>0&&b.left>=0&&b.bottom<=innerHeight+1)(document.querySelector('.listen').getBoundingClientRect())}`;
const one = async (lang, view, visitor) => {
  const tag = `${lang}-${view}${visitor ? '-visitor' : ''}`, p = await C.page({ lang, signedIn: !visitor, ...(view === 'phone' ? { width: 375, height: 760, mobile: true } : {}) });
  const look = async name => { const r = await p.ev(CHECK(view === 'phone' ? 375 : 1280)); n++; spoken += r.lines; recorded += r.lines - r.dev;
    if (!r.desc) fail(`${tag} ${name}: no audio description`); if (r.miss.length) fail(`${tag} ${name}: not read aloud: ${r.miss.slice(0, 4).join(' | ')}`);
    if (r.over > 1) fail(`${tag} ${name}: ${r.over}px too wide`); if (!r.bar) fail(`${tag} ${name}: Listen button not on screen`);
    if (shots) await p.shot(path.join(shots, `${tag}-${name}.jpg`)); };
  await p.go(`/learn/${cid}#m1-film`, `document.querySelector('.steps') && window.GM.listen`);
  for (const h of visitor ? [`${man.free[0]}-learn`, 'm2-film', 'm2-learn', 'd0', 'library', 'playbook', 'certificate'] : screensOf(man)) { try { await openScreen(p, h); await look(h); } catch (e) { fail(`${tag} ${h}: ${e.message}`); } }
  await p.go('/' + man.slug, `document.querySelector('#syllabus .lesson-card') && window.GM.listen`); await p.wait(400); await look('landing');
  const errs = [...new Set(p.errors)].filter(e => !/favicon|screens\.json|timings\.json/.test(e)); if (errs.length) fail(`${tag} page errors: ${errs.slice(0, 4).join(' | ')}`);
};
// two languages at a time, to be kind to the computer's memory
const langs = only ? only.split(',') : man.langs;
try { for (let i = 0; i < langs.length; i += 2) await Promise.all(langs.slice(i, i + 2).flatMap(l => [one(l, 'computer'), one(l, 'phone'), one(l, 'phone', true)])); } finally { await C.close(); }
console.log(`${n} screens checked, ${bad} problems. ${spoken} lines read aloud, ${recorded} in the recorded voice, the rest by the device.`);
process.exit(bad ? 1 : 0);
