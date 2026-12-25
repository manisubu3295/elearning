// Lesson film: real footage + narrated voiceover + lesson cards + captions, kept in sync.
// scenes: [{ type: 'title'|'card'|'quote', clip, line, html?, title?, kicker? }]
window.GM = window.GM || {};
(function () {
const fmt = s => { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
let timingsCache = null;
// Pick the best device voice: Tamil in Tamil mode; otherwise a natural UK/US English voice (not en-IN).
GM.pickVoice = () => {
  const vs = window.speechSynthesis?.getVoices() || [];
  if (!vs.length) return null;
  const L = GM.lang?.() || 'en';
  if (L !== 'en') return vs.find(v => v.lang.toLowerCase().startsWith(L)) || null;
  const en = vs.filter(v => /^en[-_](GB|US|AU|IE)/i.test(v.lang));
  return en.find(v => /natural|online/i.test(v.name)) || en.find(v => /google uk english female/i.test(v.name)) || en.find(v => /sonia|libby|aria|jenny|samantha|google us english/i.test(v.name)) || en[0] || vs.find(v => /^en/i.test(v.lang) && !/IN/i.test(v.lang)) || null;
};
window.speechSynthesis?.getVoices();
window.speechSynthesis?.addEventListener?.('voiceschanged', () => {});
// Recorded narration: Tamil files live in /media/voice/ta/. A film with no recording falls back to the device voice.
const voiceDir = () => { const L = GM.lang?.() || 'en'; if (GM.COURSE_KEY) return `/media/voice/${GM.COURSE_KEY}/${L}/`; return L === 'en' ? '/media/voice/' : `/media/voice/${L}/`; };
// The recording's length goes in the link, so a re-recorded file is never served from an old browser cache.
GM.voiceUrl = key => voiceDir() + key + '.m4a?d=' + (timingsCache?.[key]?.duration || 0);
GM.loadTimings = async () => {
  if (timingsCache) return timingsCache;
  try { timingsCache = await (await fetch(voiceDir() + 'timings.json', { cache: 'no-cache' })).json(); } catch { timingsCache = {}; }
  return timingsCache;
};

// Letters to read; a Chinese character takes about as long as three letters.
const secsOf = t => t.length + 2 * (t.match(/[\u3400-\u9fff]/g) || []).length;
GM.film = function (scenes, { audio, timing, label = 'Play the film', onEnd } = {}) {
  const node = document.createElement('div');
  node.className = 'film';
  node.tabIndex = 0;
  node.setAttribute('role', 'region');
  node.setAttribute('aria-label', 'Lesson film');
  node.innerHTML = `
    <div class="film-media"><video muted playsinline loop preload="metadata"></video><video muted playsinline loop preload="none"></video></div>
    <div class="film-shade"></div>
    <div class="film-layer"></div>
    <p class="film-cc" aria-live="polite"></p>
    <button class="film-start" type="button"><span><i class="play-ic"></i>${label}<small class="dur"></small></span></button>
    <div class="film-bar">
      <button type="button" data-a="play" aria-label="${(GM.t ? GM.t('pause') : 'Pause')}"><i class="pp-ic" aria-hidden="true"></i><span>${(GM.t ? GM.t('pause') : 'Pause')}</span></button>
      <span class="time">0:00</span>
      <div class="film-track" role="slider" tabindex="0" aria-label="Seek" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i></div>
      <button type="button" data-a="cc" aria-pressed="true">${(GM.t ? GM.t('cc') : 'CC')}</button>
      <button type="button" data-a="mute" aria-pressed="true">${(GM.t ? GM.t('sound') : 'Sound')}</button>
      <button type="button" data-a="fs">${(GM.t ? GM.t('fullscreen') : 'Full screen')}</button>
    </div>
    <audio preload="none"></audio>`;
  const vids = [...node.querySelectorAll('video')];
  const layer = node.querySelector('.film-layer'), cc = node.querySelector('.film-cc');
  const au = node.querySelector('audio'), track = node.querySelector('.film-track'), fill = track.querySelector('i');
  const playBtn = node.querySelector('[data-a=play]'), timeEl = node.querySelector('.time');
  const lens = scenes.map(s => secsOf(s.line)), total = lens.reduce((a, b) => a + b, 0);

  // Scene start times: from the narration analysis if present, otherwise estimated from text length.
  let duration = timing?.duration || total / 13;
  let starts = timing?.starts?.length === scenes.length ? timing.starts : (() => { let acc = 0; return lens.map(l => { const s = duration * acc / total; acc += l; return s; }); })();
  let hasAudio = !!(audio && timing);
  if (hasAudio) { au.src = audio; fetch(audio, { method: 'HEAD' }).then(r => { if (!r.ok) noAudio(); }).catch(noAudio); }
  function noAudio() { hasAudio = false; au.removeAttribute('src'); }
  // Without a narration file, the device's own voice reads each scene (works offline, also in Tamil).
  const synth = window.speechSynthesis;
  let muted = false, sid = 0, utterDone = true;
  const speakMode = () => !hasAudio && !!synth && !muted && !!GM.pickVoice();
  const sayLine = (i) => {
    if (!speakMode()) { utterDone = true; return; }
    synth.cancel(); const my = ++sid; utterDone = false;
    const u = new SpeechSynthesisUtterance(scenes[i].line.replace(/<[^>]+>/g, ' ').replace(/→/g, ', ').replace(/…/g, ', '));
    const v = GM.pickVoice(); u.voice = v; u.lang = v.lang; u.rate = (GM.lang?.() || 'en') === 'en' ? 0.95 : 0.9;
    const end = () => { if (my !== sid) return; utterDone = true; setTimeout(() => { if (my === sid && playing && cur === i) { clock = i + 1 < starts.length ? starts[i + 1] : duration; } }, 450); };
    u.onend = end; u.onerror = end;
    synth.speak(u);
  };
  node.querySelector('.dur').textContent = ' · ' + fmt(duration);
  starts.forEach(s => { const b = document.createElement('b'); b.style.left = (s / duration * 100) + '%'; track.appendChild(b); });

  let cur = -1, front = 0, playing = false, clock = 0, last = 0, raf = 0, started = false;
  const setClip = (clip) => {
    const src = `/media/video/${clip}.mp4`;
    const active = vids[front];
    if (active.dataset.src === src) return;
    const next = vids[1 - front];
    next.poster = `/media/video/${clip}.jpg`;
    if (next.dataset.src !== src) { next.dataset.src = src; next.src = src; next.preload = 'auto'; }
    next.currentTime = 0;
    if (playing) next.play().catch(() => {});
    next.classList.remove('on'); void next.offsetWidth; next.classList.add('on');
    active.classList.remove('on');
    setTimeout(() => active.pause(), 1500);
    front = 1 - front;
  };
  const show = (i) => {
    if (i === cur) return; cur = i;
    const s = scenes[i];
    setClip(s.clip);
    node.classList.toggle('has-card', s.type === 'card');
    if (s.type === 'title') layer.innerHTML = `<div class="film-title"><small>${s.kicker || ''}</small><h2>${s.title}</h2></div>`;
    else if (s.type === 'quote') layer.innerHTML = `<p class="film-quote">${s.text || s.line}</p>`;
    else layer.innerHTML = `<div class="film-card">${s.html}</div>`;
    layer.querySelectorAll('.seq').forEach(q => [...q.children].forEach((c, k) => c.style.setProperty('--i', k)));
    cc.innerHTML = `<span>${s.line}</span>`;
    if (playing) sayLine(i);
  };
  const sceneAt = t => { let i = 0; while (i < starts.length - 1 && t >= starts[i + 1]) i++; return i; };
  const now = () => hasAudio ? au.currentTime : clock;
  const tick = (ts) => {
    if (!hasAudio && playing) {
      clock += (ts - last) / 1000;
      // While the voice is still reading this scene, hold the clock before the next scene.
      if (!utterDone && cur >= 0) clock = Math.min(clock, (cur + 1 < starts.length ? starts[cur + 1] : duration) - 0.05);
    }
    last = ts;
    const t = now();
    fill.style.width = Math.min(100, t / duration * 100) + '%';
    track.setAttribute('aria-valuenow', Math.round(t / duration * 100));
    timeEl.textContent = fmt(t) + ' / ' + fmt(duration);
    show(sceneAt(t));
    if (!hasAudio && clock >= duration) finish();
    if (playing) raf = requestAnimationFrame(tick);
  };
  const play = () => {
    if (!document.body.contains(node)) return;
    document.dispatchEvent(new Event('gm:film-play'));   // the screen reader goes quiet
    started = true; playing = true; node.classList.add('playing', 'started');
    node.querySelector('.film-start').hidden = true;
    setBtn(true);
    if (hasAudio) au.play().catch(err => { if (err.name === 'NotAllowedError') { pause(); node.querySelector('.film-start').hidden = false; } else noAudio(); });
    vids[front].play().catch(() => {});
    if (cur >= 0) sayLine(cur);
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  };
  const pause = () => {
    const was = playing;
    playing = false; node.classList.remove('playing');
    setBtn(false);
    au.pause(); vids.forEach(v => v.pause()); cancelAnimationFrame(raf);
    if (synth && !hasAudio && was) { sid++; synth.cancel(); }
    // Paused part-way: show a large Resume button over the film, with the time it resumes from.
    const at = now();
    if (started && at > 0 && at < duration - .2) {
      const st = node.querySelector('.film-start'); st.hidden = false;
      st.querySelector('span').innerHTML = '<i class="play-ic"></i>' + (GM.t ? GM.t('filmResume') : 'Resume') + '<small class="dur"> · ' + fmt(at) + '</small>';
    }
  };
  function setBtn(on) {
    const t = on ? (GM.t ? GM.t('pause') : 'Pause') : (GM.t ? GM.t('playBtn') : 'Play');
    playBtn.querySelector('span').textContent = t; playBtn.ariaLabel = t; playBtn.classList.toggle('is-paused', !on);
  }
  const finish = () => {
    pause(); clock = duration;
    const st = node.querySelector('.film-start'); st.hidden = false;
    st.querySelector('span').innerHTML = '<i class="play-ic"></i>' + (GM.t ? GM.t('watchAgain') : 'Watch again');
    clock = 0; if (hasAudio) au.currentTime = 0;
    onEnd && onEnd();
  };
  const seek = (t) => { t = Math.max(0, Math.min(duration - .05, t)); if (hasAudio) au.currentTime = t; if (synth && !hasAudio) { sid++; synth.cancel(); } utterDone = true; clock = t; cur = -1; tick(performance.now()); };
  au.addEventListener('loadedmetadata', () => { if (isFinite(au.duration)) duration = au.duration; });
  au.addEventListener('ended', finish);
  au.addEventListener('error', () => { if (hasAudio && au.getAttribute('src')) { clock = au.currentTime || 0; noAudio(); } });
  node.querySelector('.film-start').onclick = () => { if (!started || now() === 0) seek(0); play(); };
  playBtn.onclick = () => playing ? pause() : play();
  // Tap or click the picture to pause; tap again (or the Resume button) to carry on.
  layer.addEventListener('click', e => { if (started && !e.target.closest('button,a,input')) { playing ? pause() : play(); } });
  node.querySelector('[data-a=cc]').onclick = e => { const on = node.classList.toggle('no-cc'); e.target.setAttribute('aria-pressed', !on); };
  node.querySelector('[data-a=mute]').onclick = e => {
    if (hasAudio) { au.muted = !au.muted; e.target.setAttribute('aria-pressed', !au.muted); return; }
    muted = !muted; e.target.setAttribute('aria-pressed', !muted);
    if (muted) { sid++; synth?.cancel(); utterDone = true; } else if (playing && cur >= 0) sayLine(cur);
  };
  node.querySelector('[data-a=fs]').onclick = () => document.fullscreenElement ? document.exitFullscreen() : node.requestFullscreen?.();
  track.onclick = e => { const r = track.getBoundingClientRect(); seek((e.clientX - r.left) / r.width * duration); if (!playing) tick(performance.now()); };
  const jump = d => { const i = Math.max(0, Math.min(scenes.length - 1, sceneAt(now()) + d)); seek(starts[i] + .01); };
  node.addEventListener('keydown', e => {
    if (e.target.tagName === 'BUTTON' && e.key === ' ') return;
    if (e.key === ' ' || e.key === 'k') { e.preventDefault(); playing ? pause() : play(); }
    if (e.key === 'ArrowRight') { e.preventDefault(); jump(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); jump(-1); }
  });
  // Stop when the film leaves the page.
  const mo = new MutationObserver(() => { if (!document.body.contains(node)) { pause(); mo.disconnect(); } });
  mo.observe(document.body, { childList: true, subtree: true });
  node.stop = pause;

  // Poster state: first scene visible, footage still.
  vids[0].poster = `/media/video/${scenes[0].clip}.jpg`;
  show(0);
  return node;
};

// Build the scene list for a module film.
GM.moduleScenes = (m) => {
  const e = GM.EXTRA[m.id], frames = GM.STORIES[m.id] || [], clips = e.clips;
  return [
    { type: 'title', clip: clips[0], kicker: GM.PACK ? `${GM.t('lesson')} ${GM.lessonNo('m' + m.id)}` : `Module ${m.id}`, title: m.title, line: e.intro },
    ...frames.map((f, i) => ({ type: 'card', clip: clips[(i + 1) % clips.length], html: f.html, line: f.cap })),
    { type: 'quote', clip: clips[0], line: e.outro },
  ];
};
})();
