// The course template. Turns one content pack (GM.COURSE + GM.PACK, sent by the server for a course
// folder) into the same lessons, games, AI practice, chapters and certificate the player already knows.
// Content rules and every field are described in docs/COURSE_TEMPLATE.md.
(function () {
const C = GM.COURSE, P = GM.PACK; if (!C || !P) return;
const { box, sorter, shuffle } = GM.playKit;
const L = GM.lang();
const WORDS = { ta: {
  caller: 'அழைப்பவர்', callEnd: 'அழைப்பு முடிந்தது', next: 'அடுத்து', again: 'மீண்டும் விளையாடு', tryOther: 'இன்னொரு பதிலை முயற்சியுங்கள்.', found: (a, b) => `${b}-இல் ${a} கண்டுபிடித்தீர்கள்`,
  step: n => `படி ${n}`, notYet: 'இது இப்போது இல்லை. முதலில் எது வர வேண்டும் என்று யோசியுங்கள்.', reveal: 'உண்மையைப் பார்க்கத் தட்டுங்கள்', live: 'உண்மையான AI-யுடன் பயிற்சி', left: n => `${n} இலவச முயற்சிகள் மீதி`,
  empty: 'பதில் இங்கே வரும்.', type: 'முதலில் ஏதாவது எழுதுங்கள்.', send: 'அனுப்பு', how: 'நான் எப்படிச் செய்தேன்?', restart: 'மீண்டும் தொடங்கு', you: 'நீங்கள்', actor: 'பயிற்சி நடிகர் (AI)', coach: 'பயிற்சியாளரின் கருத்து', thinking: 'யோசிக்கிறது…', eg: 'உதாரணம்', tryEg: 'ஒரு உதாரணத்தைத் தட்டுங்கள்',
}, zh: {
  caller: '来电者', callEnd: '通话结束', next: '下一步', again: '再玩一次', tryOther: '试试另一个回答。', found: (a, b) => `找到 ${a} / ${b}`,
  step: n => `第 ${n} 步`, notYet: '还不是这一步。想一想：什么要最先做？', reveal: '点一下，看真相', live: '和真正的 AI 练习', left: n => `还可免费试 ${n} 次`,
  empty: '回答会显示在这里。', type: '请先输入内容。', send: '发送', how: '我做得怎么样？', restart: '重新开始', you: '您', actor: '练习演员（AI）', coach: '教练的建议', thinking: '正在思考…', eg: '例子', tryEg: '点一个例子试试',
}, ms: {
  caller: 'Pemanggil', callEnd: 'Panggilan tamat', next: 'Seterusnya', again: 'Main lagi', tryOther: 'Cuba jawapan yang satu lagi.', found: (a, b) => `${a} daripada ${b} ditemui`,
  step: n => `Langkah ${n}`, notYet: 'Bukan yang ini lagi. Fikir: apa yang mesti didahulukan?', reveal: 'Tekan untuk lihat kebenaran', live: 'Berlatih dengan AI sebenar', left: n => `${n} percubaan percuma lagi`,
  empty: 'Jawapan akan muncul di sini.', type: 'Taip sesuatu dahulu.', send: 'Hantar', how: 'Bagaimana prestasi saya?', restart: 'Mula semula', you: 'Anda', actor: 'Pelakon latihan (AI)', coach: 'Nota jurulatih', thinking: 'Sedang berfikir…', eg: 'Contoh', tryEg: 'Tekan satu contoh untuk mencuba',
}, en: {
  caller: 'The caller', callEnd: 'Call ended', next: 'Next', again: 'Play again', tryOther: 'Try the other answer.', found: (a, b) => `${a} of ${b} found`,
  step: n => `Step ${n}`, notYet: 'Not this one yet. Think: what must come first?', reveal: 'Tap to see the truth', live: 'Practice with real AI', left: n => `${n} free tries left`,
  empty: 'The answer will appear here.', type: 'Type something first.', send: 'Send', how: 'How did I do?', restart: 'Start again', you: 'You', actor: 'Practice actor (AI)', coach: "The coach's note", thinking: 'Thinking…', eg: 'Example', tryEg: 'Tap an example to try it',
} };
const W = WORDS[L] || WORDS.en;
const rtl = p => p ? GM.rtl(...p) : '';

/* ---------- pictures in the films ---------- */
const VIS = {
  emo: t => S.emo(t), big: t => S.big(esc(t)),
  chat: list => S.chat(list.map(([who, t, cls]) => [who, esc(t), cls])),
  cards: list => S.row(...list.map(([t, d, cls]) => S.card(esc(t), esc(d || ''), cls || ''))),
};
const visual = v => S.stack(...v.map(([kind, val]) => VIS[kind](val)));

/* ---------- games ---------- */
const GAMES = {
  sort: p => sorter(box(esc(p.title), esc(p.how)), p.items.map(([text, answer, why]) => ({ text, answer, why })), p.choices, p.tones?.some(Boolean) ? p.tones : null),
  // A pretend phone call: each line has a safe answer and a risky one.
  call(p) {
    const node = box(esc(p.title), esc(p.how)), body = node.querySelector('.play-body');
    const start = () => {
      let i = 0;
      body.innerHTML = '<div class="call"><div class="call-top"><span class="call-ic" aria-hidden="true"></span><b></b></div><div class="call-log" aria-live="polite"></div><div class="call-opts"></div></div>';
      body.querySelector('.call-top b').textContent = W.caller;
      const log = body.querySelector('.call-log'), opts = body.querySelector('.call-opts');
      const line = (cls, t) => { const d = h(`<p class="${cls}"></p>`); d.textContent = t; log.appendChild(d); return d; };
      const ask = () => {
        const s = p.steps[i]; line('c-them', s.say); opts.innerHTML = '';
        shuffle(s.opts).forEach(([t, ok, fb]) => {
          const b = h('<button type="button" class="opt"></button>'); b.textContent = t;
          b.onclick = () => {
            if (opts.dataset.lock) return;
            b.classList.add(ok ? 'right' : 'wrong'); b.disabled = true;
            if (!ok) { line('c-note no why', fb + ' ' + W.tryOther); return; }
            opts.innerHTML = ''; line('c-me', t); line('c-note ok why', fb);
            i++;
            const go = h(`<button type="button" class="btn">${i < p.steps.length ? W.next : W.callEnd}</button>`);
            go.onclick = () => { if (i < p.steps.length) ask(); else finish(); };
            opts.appendChild(go); go.focus({ preventScroll: true });
          };
          opts.appendChild(b);
        });
      };
      const finish = () => {
        body.querySelector('.call').classList.add('over'); body.querySelector('.call-top b').textContent = W.callEnd;
        line('c-end why', p.end); opts.innerHTML = '';
        const a = h(`<button type="button" class="btn ghost">${W.again}</button>`); a.onclick = start; opts.appendChild(a);
      };
      ask();
    };
    start(); return node;
  },
  // Find the warning signs inside one message.
  spot(p) {
    const node = box(esc(p.title), esc(p.how)), body = node.querySelector('.play-body');
    const total = p.parts.filter(x => x[1]).length; let n = 0;
    const msg = h(`<div class="spot"><small>${esc(p.from)}</small><div class="spot-in"></div></div>`), note = h('<p class="spot-note why" aria-live="polite"></p>'), score = h(`<p class="sort-score">${W.found(0, total)}</p>`);
    p.parts.forEach(([t, bad, why]) => {
      const b = h('<button type="button" class="spot-part" data-read></button>'); b.textContent = t;
      b.onclick = () => {
        if (!b.dataset.done) { b.dataset.done = 1; b.classList.add(bad ? 'bad' : 'fine'); b.setAttribute('aria-pressed', 'true'); if (bad) n++; score.textContent = W.found(n, total); }
        note.textContent = (bad ? '⚠ ' : '✓ ') + why + (n === total && bad ? ' ' + p.done : '');
      };
      msg.querySelector('.spot-in').appendChild(b);
    });
    body.append(msg, note, score); return node;
  },
  // Tap the steps in the right order.
  order(p) {
    const node = box(esc(p.title), esc(p.how)), body = node.querySelector('.play-body');
    const start = () => {
      let i = 0; body.innerHTML = '';
      const done = h('<ol class="order-done"></ol>'), pool = h('<div class="order-pool"></div>'), note = h('<p class="spot-note why" aria-live="polite"></p>');
      shuffle(p.items.map((x, k) => [x, k])).forEach(([[t, why], k]) => {
        const b = h('<button type="button" class="opt"></button>'); b.textContent = t;
        b.onclick = () => {
          if (k !== i) { b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); note.textContent = W.notYet; return; }
          i++; b.remove(); const li = h('<li><b></b><span></span></li>'); li.firstChild.textContent = t; li.lastChild.textContent = why; done.appendChild(li);
          note.textContent = i === p.items.length ? '✓ ' + why + ' ' + p.done : '✓ ' + why;
          if (i === p.items.length) { const a = h(`<button type="button" class="btn ghost">${W.again}</button>`); a.onclick = start; pool.replaceWith(a); }
        };
        pool.appendChild(b);
      });
      body.append(done, pool, note);
    };
    start(); return node;
  },
  // Cards with a sweet promise in front and the truth behind.
  flip(p) {
    const node = box(esc(p.title), esc(p.how)), body = node.querySelector('.play-body'), grid = h('<div class="turn-grid"></div>');
    p.cards.forEach(([emo, front, back]) => {
      const c = h(`<button type="button" class="turn" data-read aria-expanded="false"><i aria-hidden="true">${emo}</i><b>${esc(front)}</b><span class="turn-hint" data-quiet>${W.reveal}</span><span class="turn-back why" aria-live="polite"></span></button>`);
      c.onclick = () => { const on = c.getAttribute('aria-expanded') !== 'true'; c.setAttribute('aria-expanded', on); c.querySelector('.turn-back').textContent = on ? back : ''; };
      grid.appendChild(c);
    });
    body.appendChild(grid); return node;
  },
};

/* ---------- practice with AI ---------- */
function labShell(p) {
  const node = h(`<section class="lab" aria-label="${esc(p.title)}"><div class="lab-head"><h3>${esc(p.title)}</h3><span class="runs" data-quiet></span></div><div class="lab-body"><p class="how">${esc(p.how)}</p></div></section>`);
  const runs = node.querySelector('.runs'), left = () => { const n = GM.trialRunsLeft(); runs.textContent = n === Infinity ? W.live : W.left(n); };
  left(); document.addEventListener('gm:run', left);
  return { node, body: node.querySelector('.lab-body') };
}
const inLang = { ta: ' Reply in simple spoken Tamil, in Tamil script.', zh: ' Reply in simple Simplified Chinese.', ms: ' Reply in simple Malay (Bahasa Melayu).' }[L] || ' Reply in the language the learner writes in.';
const LAB = {
  ask(p) {
    const { node, body } = labShell(p), id = 'lab-in';
    const chips = h(`<div class="lab-eg"><p class="how">${W.tryEg}</p><div class="chips"></div></div>`);
    const input = h(`<textarea id="${id}" maxlength="1500"></textarea>`), out = h(`<div class="out empty" aria-live="polite">${W.empty}</div>`);
    p.examples.forEach(([l, t]) => { const b = h('<button type="button" class="chip"></button>'); b.textContent = l; b.onclick = () => { input.value = t; input.focus({ preventScroll: true }); }; chips.querySelector('.chips').appendChild(b); });
    const act = h(`<div class="actions"><button class="btn" type="button">${esc(p.btn)}</button></div>`);
    act.firstChild.onclick = function () { return guard(this, async () => {
      const q = input.value.trim(); if (!q) return setOut(out, { error: W.type });
      out.className = 'out'; out.innerHTML = `<span data-quiet><span class="spinner" aria-hidden="true"></span> ${W.thinking}</span>`;
      try { setOut(out, await GM.ai({ lab: 'course', temperature: 0.3, maxTokens: 600, system: p.system + inLang, prompt: q })); } catch (e) { setOut(out, { error: e.message }); }
    }); };
    body.append(chips, h(`<label for="${id}">${esc(p.label)}</label>`), input, act, out);
    return node;
  },
  // Role play: the AI acts, the learner practises the safe answer, then a coach gives feedback.
  role(p) {
    const { node, body } = labShell(p); let hist = [];
    const log = h('<div class="rp-log" aria-live="polite"></div>');
    const form = h(`<form class="rp-form"><input type="text" class="field" maxlength="400" aria-label="${esc(p.ph)}" placeholder="${esc(p.ph)}"><button class="btn" type="submit">${W.send}</button></form>`);
    const more = h(`<div class="actions"><button class="btn ghost small" type="button" data-a="how">${W.how}</button><button class="linkbtn" type="button" data-a="re">${W.restart}</button></div>`);
    const inp = form.querySelector('input'), how = more.querySelector('[data-a=how]');
    const say = (who, t) => { const d = h(`<div class="rp ${who}"><small data-quiet>${W[who]}</small><p class="${who === 'you' ? '' : 'why'}"></p></div>`); d.lastChild.innerHTML = md(t); log.appendChild(d); log.scrollTop = log.scrollHeight; return d; };
    const start = () => { hist = [{ role: 'model', text: p.open }]; log.innerHTML = ''; say('actor', p.open).lastChild.classList.remove('why'); };
    const wait = who => { const d = h(`<div class="rp ${who}"><span class="spinner" aria-hidden="true"></span></div>`); log.appendChild(d); log.scrollTop = log.scrollHeight; return d; };
    form.onsubmit = e => { e.preventDefault(); const q = inp.value.trim(); if (!q) return; inp.value = ''; say('you', q); guard(form.querySelector('button'), async () => {
      const w = wait('actor');
      try { const r = await GM.ai({ lab: 'course', temperature: 0.7, maxTokens: 160, system: p.system + inLang, history: hist, prompt: q }); w.remove(); say('actor', r.text); hist.push({ role: 'user', text: q }, { role: 'model', text: r.text }); }
      catch (er) { w.remove(); say('coach', er.message); }
      inp.focus({ preventScroll: true });
    }); };
    how.onclick = () => guard(how, async () => {
      if (hist.length < 2) return say('coach', W.type);
      const w = wait('coach');
      try {
        const r = await GM.ai({ lab: 'course', temperature: 0.3, maxTokens: 260, system: `You are a kind safety coach for a learner who may be over 60 or new to work. The rule taught is: Stop, Check, Tell. Read a practice role play and give feedback to the learner: one thing done well, then one thing to say or do next time. Under 70 words, simple words. Never blame.${inLang}`,
          prompt: 'The practice talk:\n' + hist.map(x => (x.role === 'user' ? 'Learner: ' : 'Actor playing a scammer: ') + x.text).join('\n') });
        w.remove(); say('coach', r.text);
      } catch (er) { w.remove(); say('coach', er.message); }
    });
    more.querySelector('[data-a=re]').onclick = start;
    start(); body.append(log, form, more); return node;
  },
};

/* ---------- hand the content to the player ---------- */
GM.STAGES = P.stages.map((name, i) => ({ id: i + 1, name }));
GM.PATH = C.path; GM.FREE_KEYS = C.free;
GM.stageName = n => P.stages[n - 1];
GM.PLANS.trial.modules = C.free.filter(k => k[0] === 'm').map(k => +k.slice(1));
GM.PLANS.full.modules = P.lessons.map(x => x.id);
GM.LEARN_LABELS = { eg: W.eg };
GM.WHATSAPP = 'https://wa.me/918508716957?text=' + encodeURIComponent(`Hi, I need help with the course "${C.title}".`);
GM.MODULES = []; GM.EXTRA = {}; GM.STORIES = {}; GM.SIMPLE = {}; GM.PLAY = {}; GM.PLAY_FOR = {}; GM.LABS = {};
P.lessons.forEach(x => {
  const id = x.id, open = !x.locked;
  GM.MODULES.push({ id, title: esc(x.title), summary: x.line, see: x.see, minutes: C.minutes['m' + id], lab: 'L' + id, body: open ? `<div class="bigidea">${esc(x.idea)}</div>${x.more.map(t => `<p>${esc(t)}</p>`).join('')}` : '' });
  GM.EXTRA[id] = { clips: C.clips['m' + id], intro: x.intro, outro: x.outro, case: x.case || { year: '', title: '', body: '', lesson: '' }, kit: x.kit.map(k => ({ title: k.title, text: rtl(k.p) })),
    project: { ...x.project, fields: x.project.fields.map(([fid, label, ph, long]) => ({ id: fid, label, ph, long })) } };
  GM.STORIES[id] = x.frames.map(f => ({ cap: f.cap, html: visual(f.v) }));
  GM.SIMPLE[id] = { line: x.line, points: open ? x.points.map(p => p[0]) : [], detail: open ? x.points.map(p => [p[1], p[2]]) : [], story: x.story || ['', '', ''] };
  GM.PLAY_FOR[id] = 'P' + id;
  GM.PLAY['P' + id] = { hint: x.play?.how || '', make: () => GAMES[x.play.k](x.play) };
  GM.LABS['L' + id] = () => LAB[x.lab.k](x.lab);
});
GM.DEEP = P.chapters.map(ch => ({ ...ch, clip: C.clips[ch.id][0], mins: C.minutes[ch.id] }));
GM.ROLE_PACKS = P.packs.map(p => ({ role: p.role, prompts: p.prompts.map(k => [k.title, rtl(k.p)]) }));
GM.TRICKS = { generic: P.trick };   // shown only when asked for: no surprise pop-ups for new phone users

// Final project: its parts come from the course file; Friend reviews the plan before it is submitted.
GM.finalProject = rerender => {
  const F = P.final, sec = document.createElement('section'); sec.className = 'fp';
  const saved = GM.store.get('finalDraft', {});
  sec.innerHTML = `<h2>${esc(F.title)}</h2><p class="fp-sub">${esc(F.sub)}</p><form novalidate>
    ${F.fields.map((f, i) => `<label class="fp-l" for="fp-${f.id}"><b class="pk pk-${['role', 'task', 'limits'][i % 3]}">${esc(f.tag)}</b> ${esc(f.label)}</label><textarea id="fp-${f.id}" class="field" rows="3" maxlength="800" placeholder="${esc(f.ph)}"></textarea>`).join('')}
    <div class="actions"><button class="btn" type="button" data-a="try">${esc(F.tryBtn)}</button><button class="btn gold" type="submit">${esc(F.submit)}</button></div>
    <p class="auth-msg" role="status"></p><div class="fp-out" hidden><h3>${esc(F.result)}</h3><div class="out"></div></div></form>`;
  const f = sec.querySelector('form'), msg = f.querySelector('.auth-msg'), out = f.querySelector('.fp-out'), outBody = out.querySelector('.out');
  const el = x => f.querySelector('#fp-' + x.id), vals = () => Object.fromEntries(F.fields.map(x => [x.id, el(x).value.trim()]));
  F.fields.forEach(x => { el(x).value = saved[x.id] || ''; });
  let result = saved.result || ''; if (result) { out.hidden = false; outBody.innerHTML = md(result); }
  const keep = () => GM.store.set('finalDraft', { ...vals(), result });
  f.addEventListener('input', keep);
  const ready = () => { const v = vals(), ok = F.fields.every(x => GM.wordCount(v[x.id]) >= x.min); msg.textContent = ok ? '' : F.need; return ok; };
  f.querySelector('[data-a=try]').onclick = async function () {
    if (!ready()) return; this.disabled = true; out.hidden = false; outBody.innerHTML = '<span class="spinner"></span>';
    const v = vals();
    try { const r = await GM.ai({ lab: 'final', temperature: 0.4, maxTokens: 500, system: F.system + inLang, prompt: F.fields.map(x => `${x.label}\n${v[x.id]}`).join('\n\n') }); result = r.text; outBody.innerHTML = md(r.text); keep(); }
    catch (e) { outBody.textContent = e.message; }
    this.disabled = false;
  };
  f.onsubmit = async e => {
    e.preventDefault(); if (!ready()) return; const btn = f.querySelector('[type=submit]'); btn.disabled = true;
    try { const r = await GM.api('/api/final-project', { ...vals(), result }); GM.me.project = r.project; rerender(); GM.friend.say(GM.t('fpThanks')); }
    catch (er) { msg.textContent = er.message; btn.disabled = false; }
  };
  return sec;
};
})();
