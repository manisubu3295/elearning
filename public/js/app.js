// Course app: syllabus rail, six-step modules, Playbook, Prompt library.
(async function () {
  await GM.loadConfig();
  const timings = await GM.loadTimings();
  const main = document.getElementById('main');
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const md = t => esc(t).replace(/^#{1,4}\s*(.+)$/gm, '<b>$1</b>').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/^\s*[-*]\s+/gm, '• ');

  const STEPS = [
    { key: 'film', label: GM.t('watch') }, { key: 'learn', label: GM.t('learn') }, { key: 'play', label: GM.t('play') },
    { key: 'lab', label: GM.t('tryAI') }, { key: 'check', label: GM.t('quiz') },
  ];
  const ALIAS = { notes: 'learn', project: 'lab' };
  // Show a ROLE / TASK / LIMITS prompt with coloured labels.
  const promptHTML = t => esc(t).replace(/^(ROLE|TASK|LIMITS):/gm, (_, k) => `<b class="pk pk-${k.toLowerCase()}">${GM.t(k.toLowerCase())}</b>`);
  const done = () => GM.store.get('done', []);
  const markDone = id => { const d = new Set(done()); d.add(id); GM.store.set('done', [...d]); };
  const seen = id => GM.store.get('steps', {})[id] || [];
  const markSeen = (id, step) => { const s = GM.store.get('steps', {}); s[id] = [...new Set([...(s[id] || []), step])]; GM.store.set('steps', s); };
  const projects = () => GM.store.get('projects', {});
  const thumb = m => `/media/video/${GM.EXTRA[m.id].clips[0]}.jpg`;
  const copyBtn = (text) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'linkbtn'; b.textContent = GM.t('copy'); b.onclick = () => { navigator.clipboard?.writeText(text); b.textContent = GM.t('copied'); setTimeout(() => b.textContent = GM.t('copy'), 1500); }; return b; };

  /* ---------- chrome ---------- */
  document.querySelectorAll('[data-t]').forEach(el => { if (!el.closest('main')) el.textContent = GM.t(el.dataset.t); });
  const ls = document.getElementById('lang-slot'); if (ls) ls.outerHTML = GM.langButton('lang-btn');
  document.querySelector('.topbar nav').appendChild(GM.accountChip());
  // Light content protection: no printing, no right-click saving, a personal watermark. (No website can fully block screenshots.)
  if (GM.me?.email) { const wm = document.createElement('div'); wm.className = 'watermark'; wm.setAttribute('aria-hidden', 'true'); wm.textContent = (GM.me.email + '   ·   ').repeat(60); document.body.appendChild(wm); }
  main.addEventListener('contextmenu', e => { if (!e.target.closest('input, textarea, pre')) e.preventDefault(); });
  document.addEventListener('keyup', e => { if (e.key === 'PrintScreen') { navigator.clipboard?.writeText('').catch(() => {}); document.body.classList.add('shot-guard'); setTimeout(() => document.body.classList.remove('shot-guard'), 1500); } });
  document.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && ['p', 's'].includes(e.key.toLowerCase())) e.preventDefault(); });
  const rail = document.getElementById('rail');
  document.querySelector('.menu-btn').onclick = () => rail.classList.toggle('open');
  document.getElementById('unlock-top').onclick = e => { e.preventDefault(); GM.startCheckout(GM.PAID_PLAN); };

  function renderChrome(activeId, route) {
    const paid = GM.plan() !== 'trial';
    document.getElementById('unlock-top').hidden = paid;
    const d = done(), total = GM.MODULES.length + GM.DEEP.length, n = d.length + GM.store.get('deepDone', []).length;
    document.getElementById('prog-label').textContent = GM.t('lessonsDone', n, total);
    document.getElementById('prog-bar').style.width = (n / total * 100) + '%';
    document.querySelectorAll('.topbar nav a[data-route]').forEach(a => a.toggleAttribute('aria-current', a.dataset.route === route));
    rail.innerHTML = `${paid ? '' : `<button class="btn gold rail-unlock" type="button" id="rail-unlock">${GM.t('unlockAll')}</button>`}
      <div class="rail-links"><a href="#library">${GM.t('readyPrompts')}</a><a href="#playbook">${GM.t('notebook')}</a><a href="#certificate">${GM.t('certificate')}</a></div>`;
    rail.querySelector('#rail-unlock')?.addEventListener('click', () => GM.startCheckout(GM.PAID_PLAN));
    GM.STAGES.forEach(s => {
      rail.insertAdjacentHTML('beforeend', `<h5>${s.name}</h5>`);
      GM.MODULES.filter(m => m.stage === s.id).forEach(m => {
        const open = GM.canOpen(m.id);
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'mod-link' + (m.id === activeId ? ' active' : '') + (open ? '' : ' locked');
        b.innerHTML = `<img src="${thumb(m)}" alt="" loading="lazy"><span>${m.title}</span>${d.includes(m.id) ? '<span class="st" aria-label="complete">✓</span>' : open ? '<span></span>' : '<span class="lock" aria-label="locked"></span>'}`;
        if (m.id === activeId) b.setAttribute('aria-current', 'page');
        b.onclick = () => { location.hash = 'm' + m.id; rail.classList.remove('open'); };
        rail.appendChild(b);
      });
    });
    rail.insertAdjacentHTML('beforeend', `<h5>${GM.t('underHood')}</h5>`);
    const dd = GM.store.get('deepDone', []);
    GM.DEEP.forEach((c, i) => {
      const open = GM.plan() !== 'trial' || i <= 1;
      const b = document.createElement('button'); b.type = 'button';
      b.className = 'mod-link' + (activeId === c.id ? ' active' : '') + (open ? '' : ' locked');
      b.innerHTML = `<img src="/media/video/${c.clip}.jpg" alt="" loading="lazy"><span>${c.title}</span>${dd.includes(c.id) ? '<span class="st" aria-label="complete">✓</span>' : open ? '<span></span>' : '<span class="lock" aria-label="locked"></span>'}`;
      if (activeId === c.id) b.setAttribute('aria-current', 'page');
      b.onclick = () => { location.hash = c.id; rail.classList.remove('open'); };
      rail.appendChild(b);
    });
  }

  function renderDeepChapter(ch) {
    renderChrome(ch.id, 'course');
    const i = GM.DEEP.indexOf(ch), locked = GM.plan() === 'trial' && i > 1;
    main.innerHTML = '';
    main.appendChild(GM.renderDeep(ch, { locked, onDone: () => {
      const d = new Set(GM.store.get('deepDone', [])); d.add(ch.id); GM.store.set('deepDone', [...d]); renderChrome(ch.id, 'course');
      const nx = GM.DEEP[i + 1];
      if (nx) GM.friend.say(`${GM.t('chapterDone')} **${ch.title}**.`, { actions: [{ label: `${GM.t('next')}: ${nx.title}`, run: () => { location.hash = nx.id; } }] });
      else GM.friend.say(GM.t('allDoneMsg'), { actions: [{ label: GM.t('getCert'), run: () => { location.hash = 'certificate'; } }] });
    } }));
    const nx = GM.DEEP[i + 1];
    if (!locked) main.insertAdjacentHTML('beforeend', `<div class="next-row no-print"><a class="btn big-next" href="#${nx ? nx.id : 'certificate'}">${nx ? `${GM.t('next')}: ${nx.title}` : GM.t('getCert')}</a></div>`);
    GM.friend.setContext({ module: { id: ch.id, title: ch.title, summary: ch.sub, body: ch.beats.map(b => [b.big, b.text, b.line, (b.items || []).map(x => x.join(': ')).join('. ')].filter(Boolean).join(' ')).join(' ') }, stepLabel: 'Under the hood' });
    GM.friend.trick?.(ch.id);
  }

  /* ---------- module pieces ---------- */
  function renderQuiz(m) {
    const box = document.createElement('section'); box.className = 'quiz';
    box.innerHTML = `<h3>${GM.t('checkTitle')}</h3>`;
    let answered = 0, right = 0;
    m.quiz.forEach((q, qi) => {
      const qEl = document.createElement('div'); qEl.className = 'q';
      qEl.innerHTML = `<p>${qi + 1}. ${q.q}</p>`;
      const why = document.createElement('div'); why.className = 'why'; why.setAttribute('aria-live', 'polite');
      q.opts.forEach((o, oi) => {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'opt'; b.textContent = o;
        b.onclick = () => {
          if (qEl.dataset.done) return;
          qEl.dataset.done = 1; answered++;
          qEl.querySelectorAll('.opt')[q.a].classList.add('right');
          if (oi === q.a) right++; else b.classList.add('wrong');
          why.textContent = (oi === q.a ? GM.t('correct') : GM.t('notQuite')) + q.why;
          if (answered === m.quiz.length) finish();
        };
        qEl.appendChild(b);
      });
      qEl.appendChild(why); box.appendChild(qEl);
    });
    const result = document.createElement('p'); result.setAttribute('aria-live', 'polite'); box.appendChild(result);
    function finish() {
      markDone(m.id); renderChrome(m.id, 'course');
      result.innerHTML = `<b>${GM.t('scored', right, m.quiz.length)}</b> ${GM.t('lessonDone', m.id)}`;
      const nm = GM.MODULES.find(x => x.id === m.id + 1);
      GM.friend.say(right === m.quiz.length ? `Full marks. You've completed **${m.title}**.` : `${right} of ${m.quiz.length}, well done. Read the explanations on the ones you missed; they matter more than the score.`,
        nm ? { actions: [{ label: `Start module ${nm.id}`, run: () => { location.hash = 'm' + nm.id; } }] } : {});

    }
    return box;
  }

  function sampleCert() {
    const box = document.createElement('div');
    box.innerHTML = `<p class="dp-note cert-sample-note">${GM.t('certSampleNote')}</p>`;
    box.appendChild(GM.certificateView({ name: GM.t('yourName') === 'உங்கள் பெயர்' ? 'Your Name' : GM.t('yourName'), id: 'GM-XXXXXXXXXX', issuedAt: new Date().toISOString(), url: location.origin + '/verify/GM-XXXXXXXXXX', issuer: 'Aadhirai Innovations', lessons: GM.MODULES.length + GM.DEEP.length }, { sample: true }));
    return box;
  }

  // Feedback after finishing: stars, two quick choices, two short answers.
  function feedbackForm() {
    const sec = document.createElement('section'); sec.className = 'fb'; sec.id = 'feedback';
    const pick = (name, opts) => `<div class="fb-pick" role="radiogroup">${opts.map(([v, k]) => `<label><input type="radio" name="${name}" value="${v}"><span>${GM.t(k)}</span></label>`).join('')}</div>`;
    sec.innerHTML = `<h2>${GM.t('fbH')}</h2><p class="fb-sub">${GM.me.feedback ? GM.t('fbDone') : GM.t('fbSub')}</p>
      <form novalidate>
        <fieldset><legend>${GM.t('fbStars')}</legend><div class="fb-stars">${[5, 4, 3, 2, 1].map(n => `<label><input type="radio" name="rating" value="${n}"><span aria-hidden="true">★</span><i class="sr">${GM.t('starN', n)}</i></label>`).join('')}</div></fieldset>
        <fieldset><legend>${GM.t('fbEasy')}</legend>${pick('easy', [['yes', 'fbYes'], ['mostly', 'fbMostly'], ['no', 'fbNo']])}</fieldset>
        <fieldset><legend>${GM.t('fbRec')}</legend>${pick('recommend', [['yes', 'fbYes'], ['maybe', 'fbMaybe'], ['no', 'fbNo']])}</fieldset>
        <label class="fb-l" for="fb-best">${GM.t('fbBest')}</label><textarea id="fb-best" name="best" class="field" rows="2" maxlength="600" placeholder="${GM.t('fbBestPh')}"></textarea>
        <label class="fb-l" for="fb-imp">${GM.t('fbImprove')}</label><textarea id="fb-imp" name="improve" class="field" rows="2" maxlength="600" placeholder="${GM.t('fbImprovePh')}"></textarea>
        <label class="fb-check"><input type="checkbox" name="publicOk"> ${GM.t('fbPublic')}</label>
        <button class="btn gold" type="submit">${GM.me.feedback ? GM.t('fbUpdate') : GM.t('fbSend')}</button><p class="auth-msg" role="status"></p>
      </form>`;
    const f = sec.querySelector('form'), msg = f.querySelector('.auth-msg'), prev = GM.me.feedback;
    if (prev && typeof prev === 'object') {   // show their earlier answers so they can change them
      ['rating', 'easy', 'recommend'].forEach(k => { const i = f.querySelector(`input[name="${k}"][value="${prev[k]}"]`); if (i) i.checked = true; });
      f.best.value = prev.best || ''; f.improve.value = prev.improve || ''; f.publicOk.checked = !!prev.publicOk;
    }
    f.onsubmit = async e => {
      e.preventDefault(); const d = new FormData(f);
      if (!d.get('rating')) { msg.textContent = GM.t('fbNeedStars'); f.querySelector('.fb-stars input').focus(); return; }
      const btn = f.querySelector('.btn'); btn.disabled = true;
      try {
        await GM.api('/api/feedback', { rating: +d.get('rating'), easy: d.get('easy') || '', recommend: d.get('recommend') || '', best: d.get('best'), improve: d.get('improve'), publicOk: !!d.get('publicOk'), lang: GM.lang() });
        GM.me.feedback = { rating: +d.get('rating'), easy: d.get('easy') || '', recommend: d.get('recommend') || '', best: d.get('best'), improve: d.get('improve'), publicOk: !!d.get('publicOk') }; msg.textContent = GM.t('fbThanks'); btn.textContent = GM.t('fbUpdate');
      } catch (er) { msg.textContent = er.message; }
      btn.disabled = false;
    };
    return sec;
  }

  function renderCertificate() {
    renderChrome(null, 'certificate');
    GM.friend.setContext({ module: null, stepLabel: 'Certificate' });
    main.innerHTML = `<p class="mod-meta">${GM.t('certBy')}</p><h1 class="mod-title">${GM.t('certificate')}</h1><div id="cert-body"></div>`;
    const body = main.querySelector('#cert-body');
    if (GM.me?.cert) { body.appendChild(GM.certificateView(GM.me.cert)); body.appendChild(feedbackForm()); return; }
    const missing = GM.MODULES.filter(x => !done().includes(x.id)), dd = GM.store.get('deepDone', []), missingDeep = GM.DEEP.filter(c => !dd.includes(c.id));
    if (GM.plan() !== 'full') {
      body.innerHTML = `<p class="mod-sum">${GM.t('certPlus')}</p><div class="actions"><button class="btn gold" type="button" id="cert-buy">${GM.t('unlock99')}</button></div>`;
      body.appendChild(sampleCert());
      body.querySelector('#cert-buy').onclick = () => GM.startCheckout(); return;
    }
    if (missing.length || missingDeep.length) {
      const total = GM.MODULES.length + GM.DEEP.length, left = missing.length + missingDeep.length;
      body.innerHTML = `<p class="mod-sum">${GM.t('certLeft', total - left, total)}</p><ul class="cert-todo">${missing.map(x => `<li><a href="#m${x.id}-check"><span>${GM.t('lesson')} ${x.id}: ${esc(x.title)}</span><b>${GM.t('quiz')}</b></a></li>`).join('')}${missingDeep.map(c => `<li><a href="#${c.id}-quiz"><span>${esc(c.title)}</span><b>${GM.t('quiz')}</b></a></li>`).join('')}</ul>`;
      body.appendChild(sampleCert());
      return;
    }
    body.innerHTML = `<p class="mod-sum">${GM.t('certReady')}</p><form class="cert-form"><label for="cert-n">${GM.t('certNameLabel')}</label><input id="cert-n" class="field" type="text" maxlength="60" autocomplete="name" required><p class="dp-note">${GM.t('certNameNote')}</p><button class="btn gold" type="submit">${GM.t('getCert')}</button><p class="auth-msg" role="alert"></p></form>`;
    const f = body.querySelector('form'), inp = f.querySelector('input');
    inp.value = GM.store.get('certName', '');
    f.onsubmit = async e => {
      e.preventDefault(); const name = inp.value.trim(); if (!name) return;
      const ok = await new Promise(r => GM.modal({ title: GM.t('certConfirmT'), body: GM.t('certConfirm', name), actions: [{ label: GM.t('certYes'), primary: true, run: () => r(true) }, { label: GM.t('certEdit'), run: () => r(false) }] }));
      if (!ok) { inp.focus(); return; }
      f.querySelector('.btn').disabled = true;
      try {
        await GM.api('/api/progress', { done: done(), deepDone: GM.store.get('deepDone', []) });
        GM.me.cert = await GM.api('/api/certificate', { name }); GM.store.set('certName', name);
        renderCertificate(); GM.friend.say(GM.t('certCongrats'));
      } catch (er) { f.querySelector('.auth-msg').textContent = er.message; f.querySelector('.btn').disabled = false; }
    };
  }

  function renderLearn(m) {
    const sm = GM.SIMPLE[m.id], e = GM.EXTRA[m.id], kit = e.kit[0];
    const wrap = document.createElement('div'); wrap.className = 'learn';
    const L = GM.LEARN_LABELS || { eg: 'Example' };
    wrap.innerHTML = `<ol class="points${sm.detail ? ' rich' : ''}">${sm.points.map((p, i) => {
        const d = sm.detail?.[i];
        return d ? `<li><b class="pt-head">${esc(p)}</b><p class="pt-how">${esc(d[0])}</p><p class="pt-eg"><span>${esc(L.eg)}</span>${esc(d[1])}</p></li>` : `<li>${esc(p)}</li>`;
      }).join('')}</ol>
      <section class="story"><span class="story-tag">${esc(sm.story[0])}</span><div><h3>${esc(sm.story[1])}</h3><p>${esc(sm.story[2])}</p></div></section>
      <section class="try-prompt"><div class="tp-head"><h3>${GM.t('copyPrompt')}</h3><small>${GM.t('copyPromptSub')} ${GM.t('promptsEnglish')}</small></div><pre class="prompt">${promptHTML(kit.text)}</pre></section>
      <details class="more"><summary>${GM.t('readFull')}</summary><div class="more-in"></div></details>`;
    wrap.querySelector('.try-prompt').appendChild(copyBtn(kit.text));
    wrap.querySelector('.more-in').appendChild(renderNotes(m));
    if (sm.explain) wrap.querySelector('.points').after(renderExplain(sm.explain));
    return wrap;
  }

  // The "AI's desk" explainer: a desk that holds 6 messages; older ones fall off.
  function renderExplain(x) {
    const CAP = 6;
    const el = document.createElement('section'); el.className = 'cw';
    el.innerHTML = `<h3>${esc(x.title)}</h3><p class="cw-lead">${esc(x.lead)}</p><p>${esc(x.desk)}</p>
      <div class="cw-lab"><p class="cw-try">${esc(x.tryIt)}</p>
        <div class="cw-desk" aria-live="polite"><span class="cw-count"></span><ol class="cw-on"></ol></div>
        <ol class="cw-off" aria-label="${esc(x.fell)}"></ol><p class="cw-ask" hidden>${esc(x.ask)}</p>
        <div class="cw-btns"><button class="btn small" type="button" data-add>${esc(x.add)}</button><button class="btn small ghost" type="button" data-reset>${esc(x.reset)}</button></div></div>
      <h4>${esc(x.sizeTitle)}</h4><div class="cw-sizes">${x.sizes.map(([a, b, c], i) => `<div><i style="--w:${[22, 55, 100][i]}%"></i><b>${esc(a)}</b><strong>${esc(b)}</strong><span>${esc(c)}</span></div>`).join('')}</div>
      <p class="cw-note">${esc(x.sizeNote)}</p>
      <h4>${esc(x.tipsTitle)}</h4><ul class="cw-tips">${x.tips.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`;
    const on = el.querySelector('.cw-on'), off = el.querySelector('.cw-off'), cnt = el.querySelector('.cw-count'), ask = el.querySelector('.cw-ask'), add = el.querySelector('[data-add]');
    let n = 0;
    const draw = () => {
      const shown = x.msgs.slice(0, n);
      const fallen = shown.slice(0, Math.max(0, n - CAP)), kept = shown.slice(Math.max(0, n - CAP));
      on.innerHTML = kept.map((t, i) => `<li class="${i === kept.length - 1 && n ? 'new' : ''}">${esc(t)}</li>`).join('') + Array(CAP - kept.length).fill('<li class="empty"></li>').join('');
      off.innerHTML = fallen.map(t => `<li>${esc(t)} <small>${esc(x.fell)}</small></li>`).join('');
      cnt.textContent = x.onDesk(kept.length);
      ask.hidden = n < x.msgs.length;
      add.disabled = n >= x.msgs.length;
    };
    add.onclick = () => { n++; draw(); };
    el.querySelector('[data-reset]').onclick = () => { n = 0; draw(); };
    draw();
    return el;
  }

  function renderNotes(m) {
    const e = GM.EXTRA[m.id];
    const wrap = document.createElement('div');
    wrap.innerHTML = `<article class="lesson">${m.body.replace('[[LAB]]', '')}</article>
      <section class="casefile"><div class="yr">${e.case.year === 'Scenario' ? '' : esc(e.case.year)}</div><div><small>${e.case.year === 'Scenario' ? 'A scenario to learn from' : 'From the real world'}</small><h3>${esc(e.case.title)}</h3><p>${esc(e.case.body)}</p><p class="take">${esc(e.case.lesson)}</p></div></section>
      <section class="kit"><h3>Field kit</h3><p class="how">Copy these into ChatGPT, Gemini or any assistant. Replace the [brackets].</p><div class="kit-grid"></div></section>`;
    const grid = wrap.querySelector('.kit-grid');
    e.kit.forEach(k => {
      const it = document.createElement('div'); it.className = 'kit-item';
      it.innerHTML = `<b>${esc(k.title)}</b><pre class="prompt">${promptHTML(k.text)}</pre>`;
      it.appendChild(copyBtn(k.text)); grid.appendChild(it);
    });
    return wrap;
  }

  function renderProject(m) {
    const p = GM.EXTRA[m.id].project;
    const saved = projects()[m.id] || { values: {} };
    const box = document.createElement('section'); box.className = 'project';
    box.innerHTML = `<h3>${esc(p.title)}</h3><p class="brief">${esc(p.brief)}</p><form></form>
      <div class="actions"><button class="btn" type="button" data-a="review">Get Friend's feedback</button><span class="saved" aria-live="polite"></span></div>
      <div class="feedback" ${saved.feedback ? '' : 'hidden'}><div class="who"><span class="friend-av sm">${GM.MAGICIAN_SVG}</span>Friend's feedback</div><div class="body"></div></div>`;
    const form = box.querySelector('form');
    form.onsubmit = e => e.preventDefault();
    p.fields.forEach(f => {
      form.insertAdjacentHTML('beforeend', `<label for="pf-${f.id}">${esc(f.label)}</label>` + (f.long
        ? `<textarea id="pf-${f.id}" placeholder="${esc(f.ph)}"></textarea>` : `<input id="pf-${f.id}" type="text" placeholder="${esc(f.ph)}">`));
      form.querySelector('#pf-' + f.id).value = saved.values?.[f.id] || '';
    });
    const fb = box.querySelector('.feedback'), body = fb.querySelector('.body'), note = box.querySelector('.saved');
    if (saved.feedback) body.innerHTML = md(saved.feedback);
    const save = () => {
      const all = projects(); const cur = all[m.id] || {};
      cur.values = Object.fromEntries(p.fields.map(f => [f.id, form.querySelector('#pf-' + f.id).value]));
      cur.at = Date.now(); all[m.id] = cur; GM.store.set('projects', all);
      note.textContent = 'Saved to your Playbook';
    };
    form.addEventListener('input', () => { clearTimeout(form._t); form._t = setTimeout(save, 400); });
    box.querySelector('[data-a=review]').onclick = async function () {
      save();
      const vals = projects()[m.id].values;
      if (!Object.values(vals).some(v => v.trim())) { note.textContent = 'Write at least one answer first.'; return; }
      this.disabled = true; fb.hidden = false; body.innerHTML = '<span class="spinner"></span> Reading your work…';
      try {
        const r = await GM.ai({ lab: 'project', temperature: 0.4, maxTokens: 800,
          system: 'You are "Friend", a warm but honest mentor reviewing a learner\'s project in a premium AI course for non-technical people. Plain language, encouraging, specific. Format: "What works" (2 bullets), "Make it stronger" (2 to 3 bullets), then anything the rubric asks for. Under 250 words. Reply in the learner\'s language. Use **bold** for the section names.',
          prompt: `Project: ${p.title}\nBrief: ${p.brief}\nRubric: ${p.rubric}\n\nLearner's answers:\n${p.fields.map(f => `${f.label}: ${vals[f.id] || '(blank)'}`).join('\n')}` });
        body.innerHTML = (r.demo ? '<span class="demo-flag">Demo</span><br>' : '') + md(r.text);
        const all = projects(); all[m.id].feedback = r.text; GM.store.set('projects', all);
        note.textContent = 'Feedback saved to your Playbook';
      } catch (e) { body.textContent = e.message; }
      this.disabled = false;
    };
    return box;
  }

  /* ---------- module view ---------- */
  function renderModule(m, requested) {
    const open = GM.canOpen(m.id);
    requested = ALIAS[requested] || requested;
    const step = open ? requested : 'film';
    renderChrome(m.id, 'course');
    if (open) markSeen(m.id, step);
    const stage = GM.STAGES.find(s => s.id === m.stage);
    const idx = STEPS.findIndex(s => s.key === step);
    const nextStep = open ? STEPS[idx + 1] : null;
    const goStep = key => { location.hash = `m${m.id}-${key}`; };

    main.innerHTML = `
      <p class="mod-meta">${GM.t('lesson')} ${m.id} · ${stage.name}</p>
      <h1 class="mod-title">${m.title}</h1>
      <p class="mod-sum">${esc(GM.SIMPLE[m.id]?.line || m.summary)}</p>
      <nav class="steps" aria-label="Module parts"></nav>
      <div id="content"></div>`;
    const nav = main.querySelector('.steps');
    STEPS.forEach((s, k) => {
      const b = document.createElement('button'); b.type = 'button';
      b.className = 'step' + (s.key === step ? ' on' : '');
      b.disabled = !open && s.key !== 'film';
      b.innerHTML = `<span class="n">${k + 1}</span>${s.label}${seen(m.id).includes(s.key) && s.key !== step ? '<span class="ok" aria-label="visited">✓</span>' : ''}`;
      if (s.key === step) b.setAttribute('aria-current', 'step');
      b.onclick = () => goStep(s.key);
      nav.appendChild(b);
    });

    const content = main.querySelector('#content');
    if (step === 'film') {
      const film = GM.film(GM.moduleScenes(m), { audio: GM.voiceUrl(m.id), timing: timings[m.id], label: GM.t('playFilm'), onEnd: () => {
        if (open) GM.friend.say('That\'s the film. Ready to get hands-on?', { actions: [{ label: 'Go to Play', run: () => goStep('play') }] });
        else GM.friend.say(`That was the free preview of module ${m.id}.`, { actions: [{ label: 'Unlock the full course', run: () => GM.startCheckout(GM.PAID_PLAN) }] });
      } });
      content.appendChild(film);
      content.insertAdjacentHTML('beforeend', `<p class="credit">${GM.t('footage')}</p>`);
      if (!open) {
        content.insertAdjacentHTML('beforeend', `<div class="locked-view"><div><h3>${GM.t('wantFull')}</h3><p>${GM.t('wantFullSub')}</p></div><button class="btn gold" type="button" id="unlock">${GM.t('unlock99')}</button></div>`);
        content.querySelector('#unlock').onclick = () => GM.startCheckout(GM.PAID_PLAN);
      }
    } else if (step === 'play') content.appendChild(GM.PLAY[GM.PLAY_FOR[m.id]].make());
    else if (step === 'learn') content.appendChild(renderLearn(m));
    else if (step === 'lab') {
      content.appendChild(GM.LABS[m.lab]());
      const ex = document.createElement('details'); ex.className = 'more';
      ex.innerHTML = `<summary>${GM.t('makeYours')}</summary><div class="more-in"></div>`;
      ex.querySelector('.more-in').appendChild(renderProject(m));
      content.appendChild(ex);
    }
    else if (step === 'check') content.appendChild(renderQuiz(m));

    if (open) {
      const row = document.createElement('div'); row.className = 'next-row no-print';
      const nm = GM.MODULES.find(x => x.id === m.id + 1);
      if (nextStep) row.innerHTML = `<button class="btn big-next" type="button">${GM.t('next')}: ${nextStep.label}</button>`;
      else if (nm) row.innerHTML = `<a class="btn big-next" href="#m${nm.id}">${GM.t('nextLesson')}: ${nm.title}</a>`;
      else row.innerHTML = `<a class="btn big-next" href="#${GM.DEEP[0].id}">${GM.t('next')}: ${GM.DEEP[0].title}</a>`;
      row.querySelector('button')?.addEventListener('click', () => goStep(nextStep.key));
      if (row.innerHTML) content.appendChild(row);
    }

    const bigIdea = ((m.body.match(/class="bigidea">([\s\S]*?)<\/div>/) || [])[1] || '').replace(/<[^>]+>/g, '');
    GM.friend.setContext({ module: m, stepLabel: STEPS[idx].label, nextStep, goNextStep: () => nextStep && goStep(nextStep.key) });
    if (!GM.friend.welcome()) GM.friend.onStep(m, open ? step : 'locked', { bigIdea });
    if (step === 'film') setTimeout(() => GM.friend.trick(m.id), 600);
  }

  /* ---------- playbook ---------- */
  function renderPlaybook() {
    renderChrome(null, 'playbook');
    const ps = projects();
    const filled = id => ps[id] && Object.values(ps[id].values || {}).some(v => v.trim());
    const count = GM.MODULES.filter(m => filled(m.id)).length;
    main.innerHTML = `<div class="book">
      <div class="book-cover"><p class="mod-meta">Your own prompts and notes</p>
        <h1>My AI notebook</h1>
        <p class="mod-sum">${count} of 12 written. What you write in "Make it yours" appears here, saved on this device.</p>
        <div class="actions no-print"><input class="field" id="pb-name" placeholder="Your name for the cover" style="max-width:320px"><button class="btn" type="button" id="pb-print">Copy my notebook</button></div>
        <p id="pb-owner" style="font:500 1.4rem var(--display);margin:1rem 0 0"></p>
      </div><div id="entries"></div></div>`;
    const nm = main.querySelector('#pb-name'), owner = main.querySelector('#pb-owner');
    nm.value = GM.store.get('certName', '');
    const sync = () => { owner.textContent = nm.value.trim() ? `Prepared by ${nm.value.trim()}` : ''; GM.store.set('certName', nm.value.trim()); };
    nm.oninput = sync; sync();
    main.querySelector('#pb-print').onclick = e => { const t = GM.MODULES.filter(m => filled(m.id)).map(m => `${m.id}. ${GM.EXTRA[m.id].project.title}\n` + Object.values(ps[m.id].values).filter(Boolean).join('\n')).join('\n\n'); navigator.clipboard?.writeText(t); e.target.textContent = 'Copied'; };
    const list = main.querySelector('#entries');
    GM.MODULES.forEach(m => {
      const p = GM.EXTRA[m.id].project, s = ps[m.id];
      const div = document.createElement('section'); div.className = 'book-entry';
      div.innerHTML = `<div class="n">${m.id}</div><h3>${esc(p.title)}</h3><p class="how">${esc(m.title)}. ${esc(p.brief)}</p>` + (filled(m.id)
        ? `<dl>${p.fields.map(f => `<dt>${esc(f.label)}</dt><dd>${esc(s.values[f.id] || '—')}</dd>`).join('')}</dl>${s.feedback ? `<details open><summary><b>Friend's feedback</b></summary><div class="out" style="margin-top:.6rem">${md(s.feedback)}</div></details>` : ''}`
        : `<p class="empty-note">Not written yet. ${GM.canOpen(m.id) ? `<a href="#m${m.id}-lab" class="no-print">Write it now</a>` : 'Unlocks with the full course.'}</p>`);
      list.appendChild(div);
    });
    GM.friend.setContext({ module: null, stepLabel: 'Playbook' });
  }

  /* ---------- library ---------- */
  function renderLibrary(tab = 'roles') {
    renderChrome(null, 'library');
    const paid = GM.plan() !== 'trial';
    const total = GM.ROLE_PACKS.reduce((a, r) => a + r.prompts.length, 0) + GM.MODULES.reduce((a, m) => a + GM.EXTRA[m.id].kit.length, 0);
    main.innerHTML = `<p class="mod-meta">${GM.t('prompts', total)}</p>
      <h1 class="mod-title">${GM.t('readyPrompts')}</h1><p class="mod-sum">${GM.t('readyPromptsSub')} <b class="pk pk-role">${GM.t('role')}</b><b class="pk pk-task">${GM.t('task')}</b><b class="pk pk-limits">${GM.t('limits')}</b></p>
      <div class="tabs" role="tablist"><button class="chip" type="button" role="tab" data-t="roles" aria-pressed="${tab === 'roles'}">${GM.t('forWork')}</button><button class="chip" type="button" role="tab" data-t="modules" aria-pressed="${tab === 'modules'}">${GM.t('forLesson')}</button></div>
      <div id="lib"></div>`;
    main.querySelectorAll('[data-t]').forEach(b => b.onclick = () => renderLibrary(b.dataset.t));
    const lib = main.querySelector('#lib');
    const groups = tab === 'roles'
      ? GM.ROLE_PACKS.map((r, i) => ({ title: r.role, items: r.prompts.map(([t, x]) => ({ title: t, text: x })), locked: !paid && i > 0 }))
      : GM.MODULES.map(m => ({ title: `${m.id}. ${m.title}`, items: GM.EXTRA[m.id].kit, locked: !GM.canOpen(m.id) }));
    groups.forEach(g => {
      const sec = document.createElement('section'); sec.className = 'kit';
      sec.innerHTML = `<h3>${esc(g.title)}</h3>`;
      if (g.locked) { sec.insertAdjacentHTML('beforeend', `<p class="how">${g.items.length} prompts in the full course. <button class="linkbtn" type="button">Unlock for ₹99</button></p>`); sec.querySelector('button').onclick = () => GM.startCheckout(GM.PAID_PLAN); }
      else {
        const grid = document.createElement('div'); grid.className = 'kit-grid';
        g.items.forEach(k => { const it = document.createElement('div'); it.className = 'kit-item'; it.innerHTML = `<b>${esc(k.title)}</b><pre class="prompt">${promptHTML(k.text)}</pre>`; it.appendChild(copyBtn(k.text)); grid.appendChild(it); });
        sec.appendChild(grid);
      }
      lib.appendChild(sec);
    });
    GM.friend.setContext({ module: null, stepLabel: 'Prompt library' });
  }

  /* ---------- router ---------- */
  function route() {
    const h = location.hash.slice(1);
    document.body.classList.toggle('on-cert', h === 'certificate');
    if (h === 'playbook') renderPlaybook();
    else if (h === 'certificate') renderCertificate();
    else if (h === 'library') renderLibrary();
    else if (/^d\d+(-quiz)?$/.test(h) && GM.DEEP.find(c => c.id === h.replace('-quiz', ''))) {
      renderDeepChapter(GM.DEEP.find(c => c.id === h.replace('-quiz', '')));
      if (h.endsWith('-quiz')) requestAnimationFrame(() => document.getElementById(h)?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    }
    else {
      const mt = h.match(/^m(\d+)(?:-(\w+))?/) || [];
      const m = GM.MODULES.find(x => x.id === Number(mt[1])) || GM.MODULES[0];
      const k = ALIAS[mt[2]] || mt[2];
      renderModule(m, STEPS.some(s => s.key === k) ? k : 'film');
    }
    window.scrollTo(0, 0); main.focus({ preventScroll: true });
  }
  GM.friend.mount();
  window.addEventListener('hashchange', route);
  route();
})();
