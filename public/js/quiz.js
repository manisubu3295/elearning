// Lesson quizzes. The server picks a random set of questions for every attempt, shuffles the
// options and grades the answers; this page never sees the correct answers. A wrong answer is
// marked wrong without showing the right one, and every retry brings a new set.
window.GM = window.GM || {};
(function () {
const W = {
  en: {
    intro: (n, need) => `${n} questions. Get ${need} right to pass. Each try brings a new set of questions.`,
    submit: 'Check my answers', answerAll: 'Answer every question first.', loading: 'Loading your questions…',
    pass: (s, t) => `Passed: ${s} of ${t} right. This lesson is complete.`,
    fail: (s, t, need) => `${s} of ${t} right. You need ${need} to pass. Look back at the lesson, then try a new set.`,
    right: 'Correct. ', wrong: 'Not quite. Look back at the lesson for this one.',
    again: 'Try a new set', wait: s => `New set in ${s} s`, passedBefore: 'You have already passed this quiz.',
    practise: 'Practise with a new set', error: 'The quiz could not load. Check your connection and try again.', retry: 'Try again',
  },
  ta: {
    intro: (n, need) => `${n} கேள்விகள். தேர்ச்சிக்கு ${need} சரியாக இருக்க வேண்டும். ஒவ்வொரு முயற்சியிலும் புதிய கேள்விகள் வரும்.`,
    submit: 'என் பதில்களைச் சரிபார்', answerAll: 'முதலில் எல்லாக் கேள்விகளுக்கும் பதில் அளியுங்கள்.', loading: 'உங்கள் கேள்விகள் வருகின்றன…',
    pass: (s, t) => `தேர்ச்சி: ${t}-ல் ${s} சரி. இந்தப் பாடம் முடிந்தது.`,
    fail: (s, t, need) => `${t}-ல் ${s} சரி. தேர்ச்சிக்கு ${need} வேண்டும். பாடத்தை மீண்டும் பார்த்துவிட்டு, புதிய கேள்விகளை முயற்சியுங்கள்.`,
    right: 'சரி! ', wrong: 'இல்லை. இதற்குப் பாடத்தை மீண்டும் பாருங்கள்.',
    again: 'புதிய கேள்விகள்', wait: s => `${s} வினாடிகளில் புதிய கேள்விகள்`, passedBefore: 'இந்தச் சோதனையில் நீங்கள் ஏற்கெனவே தேர்ச்சி பெற்றுவிட்டீர்கள்.',
    practise: 'புதிய கேள்விகளுடன் பயிற்சி', error: 'சோதனையைத் திறக்க முடியவில்லை. இணைய இணைப்பைச் சரிபார்த்து மீண்டும் முயற்சியுங்கள்.', retry: 'மீண்டும் முயற்சி',
  },
  hi: {
    intro: (n, need) => `${n} सवाल। पास होने के लिए ${need} सही चाहिए। हर बार नए सवाल आते हैं।`,
    submit: 'मेरे जवाब जाँचें', answerAll: 'पहले हर सवाल का जवाब दें।', loading: 'आपके सवाल आ रहे हैं…',
    pass: (s, t) => `पास: ${t} में से ${s} सही। यह पाठ पूरा हुआ।`,
    fail: (s, t, need) => `${t} में से ${s} सही। पास होने के लिए ${need} चाहिए। पाठ दोबारा देखें, फिर नए सवालों के साथ कोशिश करें।`,
    right: 'सही। ', wrong: 'सही नहीं। इसके लिए पाठ दोबारा देखें।',
    again: 'नए सवाल', wait: s => `${s} सेकंड में नए सवाल`, passedBefore: 'आप यह क्विज़ पहले ही पास कर चुके हैं।',
    practise: 'नए सवालों से अभ्यास करें', error: 'क्विज़ नहीं खुल सका। इंटरनेट कनेक्शन जाँचें और फिर कोशिश करें।', retry: 'फिर कोशिश करें',
  },
  zh: {
    intro: (n, need) => `共 ${n} 道题，答对 ${need} 道即可通过。每次尝试都会换一组新题。`,
    submit: '提交答案', answerAll: '请先回答所有问题。', loading: '正在加载题目…',
    pass: (s, t) => `通过：${t} 道题答对 ${s} 道。本课已完成。`,
    fail: (s, t, need) => `${t} 道题答对 ${s} 道，需要答对 ${need} 道才能通过。请回顾本课内容，再试一组新题。`,
    right: '正确。', wrong: '不对。请回顾本课相关内容。',
    again: '换一组新题', wait: s => `${s} 秒后可换新题`, passedBefore: '你已经通过了这个测验。',
    practise: '用新题练习', error: '测验加载失败。请检查网络后重试。', retry: '重试',
  },
};
W.ms = {
  intro: (n, need) => `${n} soalan. Jawab ${need} dengan betul untuk lulus. Setiap percubaan membawa set soalan baharu.`,
  submit: 'Semak jawapan saya', answerAll: 'Jawab semua soalan dahulu.', loading: 'Memuatkan soalan anda…',
  pass: (s, t) => `Lulus: ${s} daripada ${t} betul. Pelajaran ini selesai.`,
  fail: (s, t, need) => `${s} daripada ${t} betul. Anda perlukan ${need} untuk lulus. Lihat semula pelajaran, kemudian cuba set baharu.`,
  right: 'Betul. ', wrong: 'Belum tepat. Lihat semula pelajaran untuk soalan ini.',
  again: 'Cuba set baharu', wait: s => `Set baharu dalam ${s} saat`, passedBefore: 'Anda sudah lulus kuiz ini.',
  practise: 'Berlatih dengan set baharu', error: 'Kuiz tidak dapat dimuatkan. Semak sambungan anda dan cuba lagi.', retry: 'Cuba lagi',
};
const T = (k, ...a) => { const d = W[GM.lang?.()] || W.en; const v = d[k] ?? W.en[k]; return typeof v === 'function' ? v(...a) : v; };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const el = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; };

// Free lessons can be passed before signing in; the server's signed pass is kept here and
// handed over at sign-in (see access.js).
GM.passTokens = () => GM.store.get('passTokens', []);

GM.quiz = (host, lesson, { onPass } = {}) => {
  host.classList.add('quiz-live');
  const box = el('<div class="qz"></div>'); host.appendChild(box);
  let timer = null;
  const start = async () => {
    clearInterval(timer);
    box.innerHTML = `<p class="qz-note">${T('loading')}</p>`;
    let a;
    try { a = await GM.api('/api/quiz/start', { lesson, lang: GM.lang?.() || 'en' }); }
    catch (e) { if (e.data?.retryIn) return waitThen(e.data.retryIn, e.message); return showError(e.message); }
    render(a);
  };
  const showError = msg => {
    box.innerHTML = `<p class="qz-note err">${esc(msg || T('error'))}</p><button type="button" class="btn ghost">${T('retry')}</button>`;
    box.querySelector('button').onclick = start;
  };
  const waitThen = (secs, msg) => {
    box.innerHTML = `<p class="qz-note">${esc(msg || '')}</p>`;
    box.appendChild(retryButton(secs));
  };
  const retryButton = secs => {
    const b = el(`<button type="button" class="btn gold qz-again" disabled>${T('wait', secs)}</button>`);
    let left = secs;
    clearInterval(timer);
    timer = setInterval(() => { left--; if (left <= 0) { clearInterval(timer); b.disabled = false; b.textContent = T('again'); } else b.textContent = T('wait', left); }, 1000);
    b.onclick = start;
    return b;
  };
  const render = a => {
    const picks = new Array(a.questions.length).fill(null);
    box.innerHTML = `${a.passed ? `<p class="qz-passed">✓ ${T('passedBefore')}</p>` : ''}<p class="qz-note">${T('intro', a.questions.length, a.need)}</p>`;
    const qEls = a.questions.map((q, qi) => {
      const qEl = el(`<fieldset class="q"><legend>${qi + 1}. ${esc(q.q)}</legend></fieldset>`);
      q.opts.forEach((o, oi) => {
        const b = el(`<button type="button" class="opt" aria-pressed="false">${esc(o)}</button>`);
        b.onclick = () => {
          if (box.dataset.locked) return;
          picks[qi] = oi;
          qEl.querySelectorAll('.opt').forEach((x, xi) => { x.classList.toggle('picked', xi === oi); x.setAttribute('aria-pressed', String(xi === oi)); });
          send.disabled = picks.includes(null);
        };
        qEl.appendChild(b);
      });
      qEl.appendChild(el('<div class="why" aria-live="polite"></div>'));
      box.appendChild(qEl); return qEl;
    });
    const foot = el(`<div class="qz-foot"><button type="button" class="btn gold" disabled>${T('submit')}</button><p class="qz-note small">${T('answerAll')}</p></div>`);
    const send = foot.querySelector('button'); box.appendChild(foot);
    send.onclick = async () => {
      if (picks.includes(null)) return;
      send.disabled = true; box.dataset.locked = 1;
      let r;
      try { r = await GM.api('/api/quiz/submit', { attemptId: a.attemptId, answers: picks }); }
      catch (e) { delete box.dataset.locked; return showError(e.message); }
      r.results.forEach((x, i) => {
        const qEl = qEls[i], why = qEl.querySelector('.why'), picked = qEl.querySelectorAll('.opt')[picks[i]];
        picked.classList.add(x.ok ? 'right' : 'wrong');
        qEl.classList.add(x.ok ? 'is-right' : 'is-wrong');
        why.textContent = x.ok ? T('right') + (x.why || '') : T('wrong');
      });
      foot.innerHTML = `<p class="qz-result ${r.pass ? 'pass' : 'fail'}" role="status"><b>${r.pass ? T('pass', r.score, r.total) : T('fail', r.score, r.total, r.need)}</b></p>`;
      if (r.pass) {
        if (r.passToken) GM.store.set('passTokens', [...new Set([...GM.passTokens(), r.passToken])]);
        if (r.progress) GM.applyServerProgress?.(r.progress);
        const more = el(`<button type="button" class="btn ghost">${T('practise')}</button>`); more.onclick = start; foot.appendChild(more);
        onPass && onPass(r);
      } else foot.appendChild(retryButton(r.retryIn || 30));
      foot.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };
  };
  start();
  return box;
};
})();
