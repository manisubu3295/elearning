// Public page of a template course: fills content/templates/landing.html from the course's own text.
(async () => {
  await GM.loadConfig();
  const W = GM.PACK.landing, C = GM.COURSE, $ = id => document.getElementById(id), total = GM.pathKeys().length;
  document.getElementById('brand').textContent = GM.PACK.title;
  document.querySelectorAll('[data-k]').forEach(el => { const v = W[el.dataset.k]; if (typeof v === 'string') el.textContent = v; });
  document.querySelectorAll('[data-list]').forEach(el => { el.innerHTML = W[el.dataset.list].map(([t, d]) => `<li><b>${esc(t)}</b><span>${esc(d)}</span></li>`).join(''); });
  const list = (id, items, tag = 'li') => { $(id).innerHTML = items.map(t => `<${tag}>${esc(t)}</${tag}>`).join(''); };
  list('who', W.who, 'span'); list('certF', W.certF); list('plus', [W.pAll(total), ...W.plus]); list('freeL', W.freeL);
  $('rule').innerHTML = W.rule.map(([t, q, eg], i) => `<div><b class="pk pk-${['role', 'task', 'limits'][i]}">${esc(t)}</b><p>${esc(q)}</p><small>${esc(eg)}</small></div>`).join('');
  $('faq').innerHTML = W.faq.map(([q, a]) => `<details class="faq"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('');
  $('syl-h').textContent = W.sylH(total);
  $('lang-slot').outerHTML = GM.langButton('lang-btn');
  $('acct-slot').replaceWith(GM.accountChip());
  if (GM.plan() === 'full') document.querySelectorAll('[data-plan]').forEach(b => { b.textContent = W.openCourse; });
  document.querySelectorAll('[data-plan]').forEach(b => { b.onclick = () => GM.startCheckout(); });
  GM.PATH.forEach(s => {
    const act = document.createElement('div'); act.className = 'act';
    act.innerHTML = `<h3>${esc(GM.stageName(s.stage))}</h3><div class="lessons"></div>`;
    s.items.map(GM.pathItem).filter(Boolean).forEach(it => {
      const clip = C.clips[it.key][0], a = document.createElement('a'); a.className = 'lesson-card'; a.href = `${GM.courseUrl}#${it.key}`;
      a.innerHTML = `${GM.FREE_KEYS.includes(it.key) ? `<span class="free">${esc(W.free)}</span>` : ''}<img src="/media/video/${clip}.jpg" alt="" loading="lazy"><span class="n">${it.num}</span><b>${it.title}</b><span>${esc(it.kind === 'm' ? it.ref.summary : it.ref.sub)}</span>`;
      act.querySelector('.lessons').appendChild(a);
    });
    $('syllabus').appendChild(act);
  });
  $('mg-slot').innerHTML = GM.MAGICIAN_SVG;
  GM.drawCertificate($('cert-sample'), { name: 'Your Name', id: `${C.code}-XXXXXXXXXX`, issuedAt: new Date().toISOString(), url: `${location.origin}/verify/${C.code}-XXXXXXXXXX`, issuer: 'Aadhirai Innovations', lessons: total, hours: C.hours }, { sample: true });
  const timings = await GM.loadTimings(), lines = W.trailerLines;
  $('trailer').onclick = () => {
    const back = document.createElement('div'); back.className = 'modal-back open';
    back.innerHTML = `<div class="modal wide" role="dialog" aria-modal="true" aria-label="Course trailer"><button class="btn small light close-x" type="button">${GM.t('close')}</button></div>`;
    const film = GM.film(lines.map((l, i) => ({ type: i === lines.length - 1 ? 'title' : 'quote', clip: C.trailerClips[i % C.trailerClips.length], line: l, title: esc(GM.PACK.title), kicker: 'Aadhirai Innovations' })),
      { audio: GM.voiceUrl('trailer'), timing: timings.trailer, label: GM.t('playFilm') });
    back.querySelector('.modal').appendChild(film);
    const close = () => { film.stop(); back.remove(); };
    back.querySelector('.close-x').onclick = close;
    back.addEventListener('click', e => { if (e.target === back) close(); });
    document.addEventListener('keydown', function k(e) { if (e.key === 'Escape') { close(); document.removeEventListener('keydown', k); } });
    document.body.appendChild(back); film.querySelector('.film-start').click(); film.focus();
  };
  dispatchEvent(new Event('gm:ready'));
})();
