// Friend: the course companion. Scripted tips at every step (free, instant), plus questions
// answered by Gemini with the current lesson as context.
window.GM = window.GM || {};
(function () {
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const md = t => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(^|[^*])\*(?!\s)(.+?)\*(?!\*)/g, '$1<i>$2</i>').replace(/^\s*[-*]\s+/gm, '• ');
const strip = html => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

const LAB_HINTS = {
  nextword: 'Type your own guess first, then see whether you match Gemini\'s top five. Use "Add its top word" to watch it write a whole sentence.',
  tokens: 'Press "Count tokens" for Gemini\'s real count. Then paste a long message in Tamil and compare.',
  temperature: 'Press the button two or three times. The careful answer barely moves; the wild one changes every time.',
  hallucination: 'Try the "False premise" trap and compare the two columns.',
  makeover: 'Run it once. Then change the Task to your own real situation and run it again. Keep the Limits.',
  context: 'Ask something that is not in the notice, such as "Is there a gym?". The grounded answer should say it doesn\'t know.',
  secondopinion: 'Read the fact-checker\'s last line: the single most important thing to double-check.',
  everyday: 'Replace the example with a real situation from your week. This is the lab people use most after the course.',
  assistant: 'Try to break your assistant: ask for a discount, ask in Tamil, ask about delivery to Delhi.',
  vision: 'Use a photo of a bill or a medicine strip, but crop out names and numbers first.',
  playbook: 'Describe your real work. Copy the best prompt into your phone\'s notes when you\'re done.',
  bias: 'Try the "Place" example. Do the two answers assume different things?',
};

const F = GM.friend = { history: [], ctx: null };
const el = () => document.getElementById('friend');

F.mount = () => {
  if (el()) return;
  const open = GM.store.get('friendOpen', window.innerWidth >= 1560);
  document.body.insertAdjacentHTML('beforeend', `
  <aside id="friend" class="friend ${open ? 'open' : ''}" aria-label="Friend, your learning companion">
    <div class="friend-bubble" hidden><button type="button" class="fb-x" aria-label="Close tip">×</button><div class="fb-body" role="button" tabindex="0"></div></div>
    <div class="friend-panel" id="friend-panel">
      <header><span class="friend-av">${GM.MAGICIAN_SVG}</span><div><b>Friend</b><small>${GM.t('friendSub')}</small></div><button type="button" class="friend-tips" aria-pressed="true">${GM.t('tipsOn')}</button><button type="button" class="friend-x" aria-label="${GM.t('close')}">${GM.t('close')}</button></header>
      <div class="friend-log" aria-live="polite"></div>
      <div class="friend-quick"></div>
      <form class="friend-ask"><input type="text" aria-label="Ask Friend a question" placeholder="${GM.t('askPh')}" maxlength="400"><button class="btn small" type="submit">${GM.t('ask')}</button></form>
    </div>
    <div class="friend-dock"><button class="friend-fab" type="button" aria-expanded="${open}" aria-controls="friend-panel" title="Drag to move"><span class="friend-av">${GM.MAGICIAN_SVG}</span><span class="fab-l">${GM.t('askFriend')}</span></button><button class="friend-tuck" type="button" aria-label="Tuck Friend away to the edge">›</button></div>
  </aside>`);
  const k = el();
  const toggle = v => {
    k.querySelector('.friend-bubble').hidden = true;
    k.classList.toggle('open', v);
    document.body.classList.toggle('friend-docked', v);
    k.querySelector('.friend-fab').setAttribute('aria-expanded', v);
    GM.store.set('friendOpen', v);
    if (v) { k.querySelector('.friend-ask input').focus({ preventScroll: true }); k.querySelector('.friend-log').scrollTop = 1e9; }
  };
  F.toggle = toggle;
  document.body.classList.toggle('friend-docked', open);
  const bub = k.querySelector('.friend-bubble');
  bub.querySelector('.fb-x').onclick = () => { bub.hidden = true; };
  bub.querySelector('.fb-body').onclick = () => toggle(true);
  bub.querySelector('.fb-body').onkeydown = e => { if (e.key === 'Enter') toggle(true); };
  const tipsBtn = k.querySelector('.friend-tips');
  const syncTips = () => { const on = GM.store.get('friendTips', true); tipsBtn.textContent = on ? GM.t('tipsOn') : GM.t('tipsOff'); tipsBtn.setAttribute('aria-pressed', on); };
  tipsBtn.onclick = () => { GM.store.set('friendTips', !GM.store.get('friendTips', true)); syncTips(); if (!GM.store.get('friendTips', true)) bub.hidden = true; };
  syncTips();
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { bub.hidden = true; if (k.classList.contains('open')) toggle(false); } });
  // Drag the button anywhere (anchored from the bottom so the panel opens upwards); remember it.
  const fab = k.querySelector('.friend-fab');
  const place = p => {
    if (!p) { k.removeAttribute('style'); k.classList.remove('left-side'); return; }
    const x = Math.min(Math.max(8, p.x), innerWidth - fab.offsetWidth - 8), b = Math.min(Math.max(8, p.b), innerHeight - 140);
    k.style.left = x + 'px'; k.style.right = 'auto'; k.style.bottom = b + 'px'; k.style.setProperty('--fb', b + 'px');
    k.classList.toggle('left-side', x + fab.offsetWidth / 2 < innerWidth / 2);
  };
  place(GM.store.get('friendPos', null));
  let drag = null;
  fab.addEventListener('pointerdown', e => { const r = fab.getBoundingClientRect(); drag = { sx: e.clientX, sy: e.clientY, l: r.left, b: innerHeight - r.bottom, moved: false }; fab.setPointerCapture(e.pointerId); });
  fab.addEventListener('pointermove', e => {
    if (!drag) return; const dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
    if (!drag.moved && Math.hypot(dx, dy) < 6) return;
    drag.moved = true; k.classList.add('dragging');
    place({ x: drag.l + dx, b: drag.b - dy });
  });
  fab.addEventListener('pointerup', () => {
    if (!drag) return; const moved = drag.moved; drag = null; k.classList.remove('dragging');
    if (moved) { const r = fab.getBoundingClientRect(); GM.store.set('friendPos', { x: r.left, b: innerHeight - r.bottom }); } else toggle(true);
  });
  fab.addEventListener('pointercancel', () => { drag = null; k.classList.remove('dragging'); });
  fab.onclick = e => { if (e.detail === 0) toggle(true); }; // keyboard activation
  const tuck = v => { k.classList.toggle('tucked', v); GM.store.set('friendTucked', v); k.querySelector('.friend-tuck').setAttribute('aria-label', v ? 'Bring Friend back' : 'Tuck Friend away to the edge'); k.querySelector('.friend-tuck').textContent = v ? '‹' : '›'; };
  k.querySelector('.friend-tuck').onclick = () => tuck(!k.classList.contains('tucked'));
  tuck(GM.store.get('friendTucked', false));
  addEventListener('resize', () => place(GM.store.get('friendPos', null)));
  k.querySelector('.friend-x').onclick = () => toggle(false);
  k.querySelector('.friend-ask').onsubmit = e => { e.preventDefault(); const i = e.target.querySelector('input'); const q = i.value.trim(); if (q) { i.value = ''; F.ask(q); } };
  const quick = k.querySelector('.friend-quick');
  [[GM.t('qSimpler'), 'Explain the main idea of this lesson again, much simpler, in 3 short sentences.'],
   [GM.t('qExample'), 'Give me one fresh everyday example from daily life that shows this lesson\'s idea.'],
   [GM.t('qQuiz'), 'Ask me one short question to check I understood this lesson. Don\'t give the answer yet.'],
   [GM.t('qTrick'), 'TRICK'],
   [GM.t('qNext'), null]].forEach(([label, prompt]) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.textContent = label;
    b.onclick = () => prompt === 'TRICK' ? F.trick(F.ctx?.module?.id, true) : prompt ? F.ask(label, prompt) : F.next();
    quick.appendChild(b);
  });
};

F.say = (text, opts = {}) => {
  const log = el().querySelector('.friend-log');
  const m = document.createElement('div');
  m.className = 'f-msg ' + (opts.user ? 'user' : 'bot');
  m.innerHTML = opts.html ? text : md(text);
  log.appendChild(m);
  if (opts.actions) {
    const row = document.createElement('div'); row.className = 'f-actions';
    opts.actions.forEach(a => { const b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.textContent = a.label; b.onclick = () => { row.remove(); a.run(); }; row.appendChild(b); });
    log.appendChild(row);
  }
  while (log.children.length > 50) log.firstChild.remove();
  log.scrollTop = log.scrollHeight;
  if (!el().classList.contains('open') && !opts.user && !opts.quiet && GM.store.get('friendTips', true)) {
    const bub = el().querySelector('.friend-bubble');
    bub.querySelector('.fb-body').innerHTML = (opts.html ? text : md(text)) + `<small>${GM.t('replyFriend')}</small>`;
    bub.hidden = false;
    clearTimeout(F._t); F._t = setTimeout(() => { bub.hidden = true; }, 7000);
    el().classList.add('ping'); setTimeout(() => el().classList.remove('ping'), 1500);
  }
  return m;
};

F.setContext = (ctx) => { if (!F.ctx || F.ctx.module?.id !== ctx.module?.id) F.history = []; F.ctx = ctx; };

F.onStep = (m, step, extra = {}) => {
  const TF = GM.PACK?.friend || (GM.lang?.() !== 'en' && GM.LANG_FRIEND);
  const msgs = TF ? { locked: TF.locked(GM.PACK ? GM.lessonNo('m' + m.id) : m.id), film: TF.film(GM.PACK ? GM.lessonNo('m' + m.id) : m.id, m.title), learn: TF.learn, play: GM.PLAY[GM.PLAY_FOR[m.id]].hint, lab: TF.lab, check: TF.check(5) } : {
    locked: `This is a free preview of lesson ${m.id}. Unlock all lessons for ₹99.`,
    film: `Lesson ${m.id}: **${m.title}**. Press play. It takes about a minute.`,
    learn: 'Three key points. Each one shows how it works and a real example. Then a true story and a prompt you can copy.',
    play: GM.PLAY[GM.PLAY_FOR[m.id]].hint,
    lab: `Now try it with real AI. ${LAB_HINTS[m.lab] || ''}`,
    check: `A short quiz with a fresh set of questions each try. Pass it to complete the lesson.`,
  };

  if (msgs[step]) F.say(msgs[step], { quiet: !(step === 'film' || step === 'locked') });
};

F.next = () => {
  const c = F.ctx; if (!c?.module) return F.say(GM.t('frPick'));
  if (c.nextStep) return F.say(GM.t('frNext', c.nextStep.label), { actions: [{ label: GM.t('frGo', c.nextStep.label), run: c.goNextStep }] });
  const key = typeof c.module.id === 'number' ? 'm' + c.module.id : c.module.id, nx = GM.nextAfter?.(key);
  if (nx) F.say(GM.t('frNextL', nx.title), { actions: [{ label: GM.t('frOpen'), run: () => { location.hash = nx.key; } }] });
  else F.say(GM.t('frLast'), { actions: [{ label: GM.t('frCert'), run: () => { location.hash = 'certificate'; } }] });
};

F.system = () => {
  const c = F.ctx;
  const lesson = c?.module ? strip(c.module.body).slice(0, 3500) : '';
  return `You are "Friend", a warm, playful magician who guides learners through "${GM.COURSE?.title || 'The Guessing Machine'}", a premium ${GM.COURSE?.topic || 'AI'} course for non-technical people.${GM.COURSE?.friendRules ? ' ' + GM.COURSE.friendRules : ''}
Rules: very simple English (like talking to a first-year college student or a shop owner), short sentences, everyday examples (coffee, sport, travel, shopping, family). Under 100 words unless asked for more. ${({ ta: 'The learner chose the Tamil version of the course: reply in simple spoken Tamil, in Tamil script, keeping English tech words like AI, prompt, token in English letters. ', hi: 'The learner chose the Hindi version of the course: reply in simple spoken Hindi, in Devanagari script, keeping English tech words like AI, prompt, token in English letters. ', zh: 'The learner chose the Chinese version of the course: reply in simple Simplified Chinese, keeping English tech words like AI, prompt, token in English letters. ', ms: 'The learner chose the Malay version of the course: reply in simple Malay (Bahasa Melayu). ' })[GM.lang?.()] || ''}Reply in the language the learner writes in; if they ask for Tamil or Hindi, use Tamil or Devanagari script unless they write in Tanglish. Explain any jargon. If asked something unrelated to ${GM.COURSE ? 'the course' : 'AI or the course'}, answer in one line and gently steer back. Never ask for personal data. You may add one light magic flourish (like "Abracadabra:") at most, then explain plainly; never let the act get in the way of a clear answer.
${c?.module ? `The learner is in module ${c.module.id} "${c.module.title}" (${c.module.summary}), on the "${c.stepLabel}" step.\nLesson content for reference: """${lesson}"""` : ''}`;
};

F.ask = async (shown, prompt = shown) => {
  if (GM.plan() === 'trial' && GM.store.get('friendAsks', 0) >= 6) {
    F.say(GM.t('frOut'), { actions: [{ label: GM.t('unlockFull'), run: () => GM.startCheckout(GM.PAID_PLAN) }] });
    return;
  }
  if (!el().classList.contains('open')) F.toggle(true);
  F.say(shown, { user: true });
  const thinking = F.say(`<span class="spinner" aria-hidden="true"></span> ${GM.t('thinking')}`, { html: true, quiet: true });
  try {
    const r = await GM.ai({ lab: 'guide', guide: true, system: F.system(), history: F.history.slice(-8), prompt, temperature: 0.6, maxTokens: 400 });
    thinking.innerHTML = (r.demo ? '<span class="demo-flag">Demo</span><br>' : '') + md(r.text);
    F.history.push({ role: 'user', text: prompt }, { role: 'model', text: r.text });
    if (GM.plan() === 'trial') GM.store.set('friendAsks', GM.store.get('friendAsks', 0) + 1);
  } catch (e) { thinking.textContent = e.message; thinking.classList.add('err'); }
  el().querySelector('.friend-log').scrollTop = 1e9;
};

F.trick = (key, force = false) => {
  const t = GM.TRICKS[key] || (force ? GM.TRICKS.generic : null);
  if (!t) return;
  const seen = GM.store.get('tricksSeen', []);
  if (!force && (seen.includes(String(key)) || !GM.store.get('friendTips', true) || document.querySelector('.trick'))) return;
  GM.store.set('tricksSeen', [...new Set([...seen, String(key)])]);
  let i = 0;
  const box = document.createElement('div');
  box.className = 'trick'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Magic trick: ' + t.name);
  box.innerHTML = `<div class="trick-card"><div class="trick-top"><small>${GM.t('friendsMagic')} · ${t.name}</small><button type="button" class="trick-skip">${GM.t('skipTrick')}</button></div>
    <div class="trick-main"><div class="trick-mg">${GM.MAGICIAN_SVG}<div class="sparks" aria-hidden="true">${'<i></i>'.repeat(8)}</div></div><div class="trick-stage" aria-live="polite"></div></div>
    <p class="trick-say" aria-live="polite"></p><div class="trick-foot"><div class="trick-dots"></div><button type="button" class="btn small gold trick-next">${GM.t('nextStep')}</button></div></div>`;
  const close = () => { box.classList.add('out'); setTimeout(() => box.remove(), 250); document.removeEventListener('keydown', onKey); window.removeEventListener('hashchange', close); };
  const onKey = e => { if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') next(); };
  const show = () => {
    const st = t.steps[i];
    box.querySelector('.trick-say').textContent = st.say;
    const stage = box.querySelector('.trick-stage'); stage.innerHTML = st.show || '';
    box.querySelector('.trick-dots').innerHTML = t.steps.map((_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('');
    box.querySelector('.trick-next').textContent = i === t.steps.length - 1 ? GM.t('taDa') : GM.t('nextStep');
    const mg = box.querySelector('.trick-mg'); mg.classList.remove('wave'); if (st.wave) { void mg.offsetWidth; mg.classList.add('wave'); }
  };
  const next = () => { if (i < t.steps.length - 1) { i++; show(); } else close(); };
  box.querySelector('.trick-next').onclick = next;
  box.querySelector('.trick-skip').onclick = close;
  box.addEventListener('click', e => { if (e.target === box) close(); });
  document.addEventListener('keydown', onKey);
  window.addEventListener('hashchange', close); // leaving the lesson closes the trick
  document.body.appendChild(box); show();
  box.querySelector('.trick-next').focus({ preventScroll: true });
};

F.welcome = () => {
  if (GM.store.get('welcomed', false)) return false;
  GM.store.set('welcomed', true);
  const TF = GM.PACK?.friend || (GM.lang?.() !== 'en' && GM.LANG_FRIEND);
  if (TF) { F.say(TF.welcome1); F.say(TF.welcome2, { actions: [{ label: TF.begin, run: () => F.say(TF.beginReply) }] }); return true; }
  F.say('Vanakkam, and welcome. I\'m **Friend**, your magician guide. I\'ll walk beside you through the whole course: what to do next, what something means, or a quick question in Tamil, Hindi or English.');
  F.say('Every lesson has 5 steps: **Watch**, **Learn**, **Play**, **Try with AI**, **Quiz**. Simple and short.', {
    actions: [{ label: 'Let\'s begin', run: () => F.say('Press play on the film. I\'m right here whenever you need me.') }],
  });
  return true;
};
})();
