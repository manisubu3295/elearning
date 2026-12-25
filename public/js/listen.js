// Audio for every screen. A bar at the bottom left reads the open screen aloud: first what the screen
// is (audio description), then its text, with the line being read highlighted and shown as a caption.
// It uses the course's recorded voice where there is a recording of that exact text, and the device's
// own voice for the rest (AI answers, quiz questions). Part of the course template: loaded on every
// template course page. With "Read every screen" on, each new screen starts by itself.
window.GM = window.GM || {};
(function () {
const L = GM.lang();
const W = {
  en: { listen: 'Listen', stop: 'Stop', slow: 'Slower', normal: 'Normal speed', auto: 'Read every screen', on: 'On', off: 'Off', askH: 'Shall I read every screen to you?', askP: 'Each screen will be read aloud when it opens. You can change this at any time with the Listen button at the bottom.', yes: 'Yes, read to me', no: 'No, I will press Listen',
    tap: 'Tap anywhere to start the reading.', noVoice: 'This device has no voice for this language. The words are shown here instead.', option: n => `Answer ${n}`, bar: 'Audio for this screen', nothing: 'There is nothing to read on this screen.',
    dialog: 'A small window has opened.', signin: 'This is the sign in window. Type your email address, and we will send you a 6 digit code. We never call you to ask for this code.', trailer: 'This is the course trailer, a short film with a voice.', landing: t => `This page tells you about the course ${t}. You can watch the trailer, start two free lessons, or see the price.`, loading: 'Loading' },
  ta: { listen: 'கேளுங்கள்', stop: 'நிறுத்து', slow: 'மெதுவாக', normal: 'சாதாரண வேகம்', auto: 'ஒவ்வொரு திரையையும் வாசி', on: 'ஆன்', off: 'ஆஃப்', askH: 'ஒவ்வொரு திரையையும் வாசித்துக் காட்டட்டுமா?', askP: 'திரை திறந்ததும் அது வாசித்துக் காட்டப்படும். கீழே உள்ள கேளுங்கள் பொத்தானில் இதை எப்போது வேண்டுமானாலும் மாற்றலாம்.', yes: 'ஆம், வாசித்துக் காட்டு', no: 'வேண்டாம், நானே அழுத்துகிறேன்',
    tap: 'வாசிப்பைத் தொடங்க எங்கேயாவது தட்டுங்கள்.', noVoice: 'இந்தச் சாதனத்தில் தமிழ்க் குரல் இல்லை. வார்த்தைகள் இங்கே காட்டப்படும்.', option: n => `பதில் ${n}`, bar: 'இந்தத் திரைக்கான ஒலி', nothing: 'இந்தத் திரையில் வாசிக்க எதுவும் இல்லை.',
    dialog: 'ஒரு சிறு சாளரம் திறந்துள்ளது.', signin: 'இது உள்நுழைவுச் சாளரம். உங்கள் மின்னஞ்சல் முகவரியை எழுதுங்கள்; 6 இலக்கக் குறியீடு அனுப்புவோம். இந்தக் குறியீட்டைக் கேட்டு நாங்கள் ஒருபோதும் அழைக்க மாட்டோம்.', trailer: 'இது பாடநெறியின் டிரெய்லர், குரலுடன் ஒரு சிறு படம்.', landing: t => `இந்தப் பக்கம் ${t} பாடநெறியைப் பற்றிச் சொல்கிறது. டிரெய்லரைப் பார்க்கலாம், இரண்டு இலவசப் பாடங்களைத் தொடங்கலாம், அல்லது விலையைப் பார்க்கலாம்.`, loading: 'திறக்கிறது' },
  zh: { listen: '朗读', stop: '停止', slow: '慢一点', normal: '正常速度', auto: '朗读每个页面', on: '开', off: '关', askH: '要我把每个页面读给您听吗？', askP: '每个页面打开时都会朗读。您可以随时用下面的朗读按钮更改。', yes: '好，读给我听', no: '不用，我自己按朗读',
    tap: '点一下任意位置，开始朗读。', noVoice: '这部设备没有中文语音，文字会显示在这里。', option: n => `答案 ${n}`, bar: '本页语音', nothing: '这个页面没有可以朗读的内容。',
    dialog: '打开了一个小窗口。', signin: '这是登录窗口。输入您的邮箱，我们会发送一个 6 位数验证码。我们绝不会打电话向您要这个验证码。', trailer: '这是课程预告片，一段有声短片。', landing: t => `这个页面介绍课程“${t}”。您可以看预告片，开始两堂免费课，或查看价格。`, loading: '正在打开' },
  ms: { listen: 'Dengar', stop: 'Berhenti', slow: 'Lebih perlahan', normal: 'Kelajuan biasa', auto: 'Baca setiap skrin', on: 'Hidup', off: 'Mati', askH: 'Mahu saya bacakan setiap skrin?', askP: 'Setiap skrin akan dibacakan apabila ia dibuka. Anda boleh menukarnya bila-bila masa dengan butang Dengar di bawah.', yes: 'Ya, bacakan untuk saya', no: 'Tidak, saya akan tekan Dengar',
    tap: 'Tekan di mana-mana untuk memulakan bacaan.', noVoice: 'Peranti ini tiada suara bahasa Melayu. Perkataannya ditunjukkan di sini.', option: n => `Jawapan ${n}`, bar: 'Audio untuk skrin ini', nothing: 'Tiada apa-apa untuk dibaca pada skrin ini.',
    dialog: 'Satu tetingkap kecil telah dibuka.', signin: 'Ini tetingkap log masuk. Taip alamat e-mel anda, dan kami akan menghantar kod 6 digit. Kami tidak akan menelefon anda untuk meminta kod ini.', trailer: 'Ini treler kursus, filem pendek dengan suara.', landing: t => `Halaman ini menerangkan kursus ${t}. Anda boleh menonton treler, memulakan dua pelajaran percuma, atau melihat harganya.`, loading: 'Membuka' },
};
const T = W[L] || W.en;
const norm = s => String(s).replace(/\s+/g, ' ').trim();
// Short fingerprint of a text, shared with tools/course_lines.mjs: links a line to its recording.
const bare = s => norm(String(s).replace(/[✓✗⚠★☆\uFE0F]/g, ' '));
const hash = s => { s = bare(s); let a = 2166136261; for (const c of s) { a ^= c.codePointAt(0); a = Math.imul(a, 16777619); } return (a >>> 0).toString(36) + s.length.toString(36); };
// How a line should be spoken: phone numbers digit by digit, rupees in words, no emoji or symbols.
const speakable = (s, l = L) => norm(norm(s).replace(/₹\s?([\d,.]+)(\s*(?:crore|lakh|கோடி|லட்சம்))?/g, (_, n, u) => `${n}${u || ''} ${{ ta: 'ரூபாய்', zh: '卢比', ms: 'rupee' }[l] || 'rupees'}`)
  .replace(/\b1930\b/g, '1 9 3 0').replace(/cybercrime\.gov\.in/g, 'cybercrime dot gov dot in').replace(/\b([\w-]+)\.example\b/g, '$1 dot example').replace(/\.apk\b/g, ' dot A P K')
  .replace(/[\p{Extended_Pictographic}\uFE0F✓✗★☆⚠→·›‹]/gu, ' ').replace(/[\[\]"“”]/g, ' ').replace(/…/g, '. '));

/* ---------- what is on the screen ---------- */
const SKIP = '.film, .listen, .friend, .watermark, nav, script, style, svg, video, audio, pre, textarea, input, select, .next-row, .credit, .sort-btns, [data-quiet], [hidden], [aria-hidden="true"], .mod-meta, .cert-share, .foot-links, .renew-bar, .acct, .spinner';
const visible = e => e.getClientRects().length > 0 && getComputedStyle(e).visibility !== 'hidden';
function segments(root) {
  const out = [], push = (el, text, lang) => { text = norm(text); if (text && /[\p{L}\p{N}]/u.test(text)) out.push({ el, text, ...(lang ? { lang } : {}) }); };
  const inModal = !!root.closest('.modal-back, .lang-pick, .trick, .listen-ask');
  (function walk(e) {
    if (e.matches(SKIP) || !visible(e)) return;
    if (e.dataset.say) return push(e, e.dataset.say);
    if (e.matches('canvas')) return e.getAttribute('aria-label') ? push(e, e.getAttribute('aria-label')) : null;
    if (e.matches('details') && !e.open) { const s = e.querySelector('summary'); return s && push(s, s.textContent); }
    if (e.matches('.opt')) { const all = [...e.parentElement.querySelectorAll('.opt')]; push(e, T.option(all.indexOf(e) + 1)); return push(e, e.textContent); }
    if (e.matches('button, .btn') && !e.matches('[data-read]')) return inModal && !e.matches('.close-x') ? push(e, e.textContent, e.lang && e.lang !== L ? e.lang : '') : null;
    const kids = [...e.children].filter(c => !c.matches('br'));
    if (!kids.length || kids.every(c => getComputedStyle(c).display.startsWith('inline') && !c.matches(SKIP) && !c.matches('button, .btn, canvas') && !c.querySelector('p, div, li'))) return push(e, e.innerText || e.textContent, e.lang && e.lang !== L ? e.lang : '');
    for (const n of e.childNodes) { if (n.nodeType === 1) walk(n); else if (n.nodeType === 3 && norm(n.textContent)) push(e, n.textContent); }
  })(root);
  return out;
}
let cur = { name: '', info: {} };
const topmost = () => {
  const pick = s => [...document.querySelectorAll(s)].filter(visible).pop();
  return pick('.lang-pick') || pick('.listen-ask') || pick('.trick') || pick('.modal-back.open .modal') || document.getElementById('main') || document.querySelector('main');
};
// Everything to say for the open screen: the description first, then its text.
function script() {
  const root = topmost(); if (!root) return [];
  const intro = [], add = t => { if (t) intro.push({ el: null, text: norm(t) }); };
  const A = GM.PACK?.audio || {};
  if (root.matches('.modal.auth')) add(T.signin);
  else if (root.querySelector('.film') && root.matches('.modal')) add(T.trailer);
  else if (root.matches('.lang-pick')) return segments(root).map(s => ({ ...s, lang: s.lang || s.el.lang || '' }));
  else if (root.matches('.modal')) add(T.dialog);
  else if (root.id === 'main' && document.body.dataset.page === 'landing') { add(T.landing(GM.PACK.title)); const hero = document.querySelector('header.hero .hero-copy'); if (hero) return [...intro, ...segments(hero), ...segments(root)]; }
  else if (root.id === 'main') {
    const { name, info } = cur, a = A[name];
    add(typeof a === 'function' ? a(info.n, info.title) : a);
    if (info.see) add(info.see);
    if (info.locked) add(A.locked);
  }
  const list = segments(root);
  const next = root.id === 'main' && root.querySelector('.big-next'); if (next && visible(next)) list.push({ el: next, text: norm(next.textContent) });
  return [...intro, ...list];
}

/* ---------- speaking ---------- */
const synth = window.speechSynthesis;
let clips = {}, run = 0, busy = false, au = null, noted = false;
const dir = GM.COURSE_KEY ? `/media/voice/${GM.COURSE_KEY}/${L}/` : null;
const ready = dir ? fetch(dir + 'screens.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : {}).then(j => { clips = j.lines || {}; }).catch(() => {}) : Promise.resolve();
const rate = () => GM.store.get('listenRate', 1), auto = () => GM.store.get('listenAuto', false);
const voiceFor = l => { if (l === L) return GM.pickVoice?.(); return synth?.getVoices().find(v => v.lang.toLowerCase().startsWith(l)) || null; };
const playClip = ([file, from, len], my) => new Promise(res => {
  au ||= new Audio(); const src = dir + file; let t = null;
  const end = () => { clearInterval(t); au.onerror = null; res(true); };
  const go = () => {
    au.currentTime = from; au.playbackRate = rate(); au.preservesPitch = true;
    au.play().then(() => { t = setInterval(() => { if (my !== run) { clearInterval(t); res(true); } else if (au.currentTime >= from + len || au.ended) { au.pause(); end(); } }, 40); }).catch(() => res(false));
  };
  au.onerror = () => { clearInterval(t); res(false); };
  if (au.dataset.src !== src) { au.dataset.src = src; au.src = src; au.addEventListener('loadedmetadata', go, { once: true }); } else go();
});
const speak = (text, lang, my) => new Promise(async res => {
  const v = synth && voiceFor(lang);
  if (!v) {   // no voice: keep the captions moving at reading speed
    if (!noted) { noted = true; note(T.noVoice); }
    const until = Date.now() + Math.max(1500, text.length * 75); while (my === run && Date.now() < until) await new Promise(r => setTimeout(r, 120)); return res();
  }
  const parts = speakable(text, lang).match(/[^.!?।。！？；]+[.!?।。！？；]*\s*/g) || [text];
  for (const p of parts) {
    if (my !== run) return res(); if (!/[\p{L}\p{N}]/u.test(p)) continue;
    await new Promise(r => { const u = new SpeechSynthesisUtterance(p); u.voice = v; u.lang = v.lang; u.rate = (lang === 'en' ? 0.95 : 0.9) * rate(); let done = false; const f = () => { if (!done) { done = true; clearTimeout(guard); r(); } }; const guard = setTimeout(f, 4000 + p.length * 220); u.onend = f; u.onerror = f; synth.speak(u); });
  }
  res();
});
let lit = null;
const light = el => {
  lit?.classList.remove('now-reading'); lit = el; if (!el) return;
  el.classList.add('now-reading'); const r = el.getBoundingClientRect();
  if (r.top < 90 || r.bottom > innerHeight - 130) el.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
};
// Recordings of a lesson that is still locked are not served: the device's voice reads those screens.
const clipOf = t => { const c = clips[hash(t)], k = c?.[0].match(/^s-([md]\d+)/)?.[1]; return k && GM.plan() !== 'full' && !GM.COURSE.free.includes(k) ? null : c; };
// A line may be made of several recorded pieces ("✓ reason" + "closing words"): find the longest matches.
function pieces(text) {
  if (clipOf(text)) return [{ clip: clipOf(text) }];
  const parts = bare(text).match(/[^.!?।:]+(?:[.!?।:]+["”’)]*(?=\s|$)|[.:!?।]|$)+\s*/g) || [text], out = [];
  for (let i = 0; i < parts.length;) {
    let j = parts.length; while (j > i && !clipOf(parts.slice(i, j).join(''))) j--;
    if (j > i) { out.push({ clip: clipOf(parts.slice(i, j).join('')) }); i = j; }
    else { const last = out[out.length - 1]; if (last?.text) last.text += parts[i]; else out.push({ text: parts[i] }); i++; }
  }
  return out;
}
async function say(list) {
  stop(); const my = run; busy = true; draw();
  document.querySelectorAll('.film').forEach(f => f.stop?.());
  await ready;
  for (const s of list) {
    if (my !== run) return; if (s.el && !document.body.contains(s.el)) continue;
    light(s.el); caption(s.text);
    for (const p of pieces(s.text)) {
      if (my !== run) return;
      if (!(p.clip && await playClip(p.clip, my)) && my === run) await speak(p.text || s.text, s.lang || L, my);
    }
    if (my === run) await new Promise(r => setTimeout(r, 180));
  }
  if (my === run) stop();
}
function stop() { run++; busy = false; au?.pause(); if (synth?.speaking || synth?.pending) synth.cancel(); light(null); caption(''); draw(); }

/* ---------- the bar ---------- */
const bar = document.createElement('div'); bar.className = 'listen'; bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', T.bar);
bar.innerHTML = `<p class="listen-cc" hidden></p><div class="listen-row"><button type="button" class="listen-go"><i aria-hidden="true"></i><span></span></button><span class="listen-more"><button type="button" data-a="rate"></button><button type="button" data-a="auto" role="switch"></button></span></div>`;
const cc = bar.querySelector('.listen-cc'), go = bar.querySelector('.listen-go'), bRate = bar.querySelector('[data-a=rate]'), bAuto = bar.querySelector('[data-a=auto]');
const caption = t => { cc.textContent = t; cc.hidden = !t; };
const note = t => { const n = document.createElement('p'); n.className = 'listen-note'; n.textContent = t; bar.prepend(n); setTimeout(() => n.remove(), 7000); };
function draw() {
  bar.classList.toggle('on', busy); go.querySelector('span').textContent = busy ? T.stop : T.listen; go.setAttribute('aria-pressed', busy);
  bRate.textContent = rate() < 1 ? T.normal : T.slow; bAuto.textContent = `${T.auto}: ${auto() ? T.on : T.off}`; bAuto.setAttribute('aria-checked', auto());
}
const read = () => { const s = script(); say(s.length ? s : [{ el: null, text: T.nothing }]); };
go.onclick = () => busy ? stop() : read();
bRate.onclick = () => { GM.store.set('listenRate', rate() < 1 ? 1 : 0.8); if (au) au.playbackRate = rate(); draw(); };
bAuto.onclick = () => { GM.store.set('listenAuto', !auto()); draw(); if (auto() && !busy) read(); };

// First visit: one friendly question. The answer is remembered, for every course.
function ask() {
  if (GM.store.get('listenAuto', null) !== null || !GM.langChosen() || document.querySelector('.listen-ask')) return;
  const d = document.createElement('div'); d.className = 'listen-ask'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'la-h');
  d.innerHTML = `<div class="listen-ask-box"><i class="ear" aria-hidden="true"></i><h2 id="la-h">${T.askH}</h2><p>${T.askP}</p><div class="row"><button type="button" class="btn gold" data-v="1">${T.yes}</button><button type="button" class="btn ghost" data-v="0">${T.no}</button></div></div>`;
  d.onclick = e => { const b = e.target.closest('[data-v]'); if (!b) return; const yes = b.dataset.v === '1'; GM.store.set('listenAuto', yes); d.remove(); draw(); if (!yes) return stop(); const r = topmost(); if (r) seenKey = keyOf(r); read(); };
  document.body.appendChild(d); d.querySelector('button').focus();
}

// With reading on: a new screen, a window that opens, or new feedback is read by itself.
let seenKey = '', timer = null, armed = false;
const start = () => {
  if (!auto()) return;
  if (navigator.userActivation && !navigator.userActivation.hasBeenActive) {   // browsers stay silent until the first tap
    if (armed) return; armed = true; note(T.tap);
    const f = () => { removeEventListener('pointerup', f, true); removeEventListener('keyup', f, true); armed = false; setTimeout(() => { if (!busy && !document.querySelector('.film.playing')) start(); }, 350); };
    addEventListener('pointerup', f, true); addEventListener('keyup', f, true); return;
  }
  read();
};
const keyOf = r => (r.id || r.className) + '|' + (r.id === 'main' ? cur.name + JSON.stringify(cur.info) : r.querySelector('h2, h3, .trick-say')?.textContent) + (r.matches('.modal.auth') ? r.querySelector('[data-s=code]')?.hidden : '');
const changed = () => { clearTimeout(timer); timer = setTimeout(() => {
  const r = topmost(); if (!r) return;
  const key = keyOf(r);
  if (key === seenKey) return; const first = !seenKey; seenKey = key;
  if (busy) stop();
  if (!(first && document.body.dataset.page === 'landing' && !auto())) start();
}, 450); };
GM.listen = { screen: (name, info) => { cur = { name, info }; changed(); }, read, stop, script, hash, speakable, segments, words: Object.values(T).filter(v => typeof v === 'string'), missing: list => list.filter(s => pieces(s.text).some(p => !p.clip)).map(s => s.text), ready };
const LIVE = '.why, .qz-result, .out:not(.empty), .auth-msg, .cert-note', heard = new WeakMap();
let fresh = new Set(), ft = null;
new MutationObserver(ms => {
  for (const m of ms) {
    const t = m.target.nodeType === 1 ? m.target : m.target.parentElement; if (!t || bar.contains(t)) continue;
    if (m.type === 'attributes') { if (t.matches('.modal-back, .auth-step')) changed(); continue; }
    if ([...m.addedNodes, ...m.removedNodes].some(n => n.nodeType === 1 && n.matches('.modal-back, .trick, .lang-pick, .listen-ask'))) changed();
    if (t.closest('.trick-say')) changed();
    if (!auto()) continue;
    const cand = [t.closest(LIVE), ...[...m.addedNodes].filter(n => n.nodeType === 1).flatMap(n => [n.matches(LIVE) ? n : null, ...n.querySelectorAll(LIVE)])].filter(Boolean);
    for (const c of cand) if (!c.closest('.film, .friend') && !c.querySelector('.spinner')) fresh.add(c);
    if (cand.length) { clearTimeout(ft); ft = setTimeout(() => {
      const list = [...fresh].filter(e => document.body.contains(e) && norm(e.textContent) && heard.get(e) !== norm(e.textContent)); fresh = new Set();
      list.forEach(e => heard.set(e, norm(e.textContent)));
      const items = list.flatMap(e => segments(e).map(s => s)); if (items.length) say(items);
    }, 500); }
  }
}).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['class', 'hidden'] });
document.addEventListener('gm:film-play', () => { if (busy) stop(); });
document.addEventListener('gm:lang', ask);
addEventListener('pagehide', stop);
document.body.appendChild(bar); document.body.classList.add('has-listen'); draw(); ask();
if (document.body.dataset.page === 'landing') { cur = { name: 'landing', info: {} }; addEventListener('gm:ready', changed); }
})();
