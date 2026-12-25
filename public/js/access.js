// Account, plan, sign-in with an emailed code, Razorpay checkout and progress sync.
// The server decides the plan; nothing here can unlock paid lessons by itself.
window.GM = window.GM || {};

GM.PLANS = {
  trial: { name: 'Free trial', price: 0, rank: 0, modules: [1, 5], labRuns: 8 },
  full:  { name: 'Plus', price: 99, rank: 1, modules: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] },
};
GM.PAID_PLAN = 'full';

const SYNC_KEYS = ['done', 'deepDone'];
// Each course keeps its own progress on the device (gm_<course>_done). A few settings belong to the
// person, not the course, and are shared. The AI course has no prefix.
GM.COURSE_KEY = window.GM.COURSE_ID && GM.COURSE_ID !== 'ai' ? GM.COURSE_ID : '';
GM.courseUrl = GM.COURSE_URL || '/course.html';
const SHARED_KEYS = ['lang', 'friendOpen', 'friendTips', 'friendPos', 'friendTucked', 'certName', 'listenAuto', 'listenRate'];
GM.storeKey = k => 'gm_' + (GM.COURSE_KEY && !SHARED_KEYS.includes(k) ? GM.COURSE_KEY + '_' : '') + k;
GM.store = {
  get(k, d) { try { const v = localStorage.getItem(GM.storeKey(k)); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { localStorage.setItem(GM.storeKey(k), JSON.stringify(v)); },
};

GM.me = { email: null, plan: 'trial' };
GM.plan = () => GM.me?.plan === 'plus' ? 'full' : 'trial';
GM.planInfo = () => GM.PLANS[GM.plan()];
GM.canOpen = (moduleId) => GM.planInfo().modules.includes(moduleId);
GM.requiredPlanFor = () => GM.PAID_PLAN;
GM.trialRunsLeft = () => GM.plan() === 'trial' ? Math.max(0, GM.PLANS.trial.labRuns - GM.store.get('trialRuns', 0)) : Infinity;
GM.useTrialRun = () => { if (GM.plan() === 'trial') GM.store.set('trialRuns', GM.store.get('trialRuns', 0) + 1); };

const api = async (url, body) => {
  const course = GM.COURSE_KEY ? { 'X-Course': GM.COURSE_KEY } : {};
  const r = await fetch(url, body === undefined ? { credentials: 'same-origin', headers: course } : { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json', ...course }, body: JSON.stringify(body) });
  const data = await r.json().catch(() => ({ error: 'The server sent an unreadable reply.' }));
  if (!r.ok || data.error) { const e = new Error(data.error || 'Request failed'); e.data = data; e.status = r.status; throw e; }
  return data;
};
GM.api = api;

// Signed in: the server's record is the truth. A lesson counts only when its quiz was passed on
// the server, so this device simply mirrors that record. Free-lesson passes made before signing
// in are handed over as signed tokens.
GM.applyServerProgress = (p) => {
  if (!p) return;
  for (const k of SYNC_KEYS) GM.store.set(k, p[k] || []);
};
const mergeProgress = GM.applyServerProgress;
let syncT = null;
GM.syncProgress = () => {
  if (!GM.me?.email) return;
  const tokens = GM.store.get('passTokens', []);
  if (!tokens.length) return;
  clearTimeout(syncT);
  syncT = setTimeout(() => api('/api/progress', { passTokens: tokens }).then(r => { localStorage.removeItem(GM.storeKey('passTokens')); GM.applyServerProgress(r.progress); GM.onProgress?.(); }).catch(() => {}), 300);
};

GM.config = null;
GM.loadConfig = async () => {
  if (GM.config) return GM.config;
  const [cfg, me] = await Promise.all([api('/api/config').catch(() => ({ live: false })), api('/api/me').catch(() => ({ email: null, plan: 'trial' }))]);
  GM.config = cfg; GM.me = me; GM.CERT_SIGN = cfg.signatory || null;
  if (me.email) { mergeProgress(me.progress); GM.syncProgress(); }
  document.documentElement.classList.toggle('is-plus', GM.plan() === 'full');
  return cfg;
};

// Call the AI through our server.
GM.ai = async (payload) => {
  const counts = payload.mode !== 'count' && !payload.guide;
  if (GM.plan() === 'trial' && counts && GM.trialRunsLeft() <= 0) throw new Error(GM.t ? GM.t('trialOut') : 'You have used the free AI tries. Get Plus to keep practising.');
  const data = await api('/api/ai', payload);
  if (counts) { GM.useTrialRun(); document.dispatchEvent(new CustomEvent('gm:run')); }
  if (data.blocked) throw new Error('The AI declined to answer this one (' + data.reason + '). Try rewording it.');
  return data;
};

/* ---------- sign in with an emailed code ---------- */
const T = (k, en) => (GM.t && GM.t(k) !== k ? GM.t(k) : en);
GM.signIn = () => new Promise(resolve => {
  if (GM.me?.email) return resolve(true);
  const back = document.createElement('div'); back.className = 'modal-back open';
  back.innerHTML = `<div class="modal auth" role="dialog" aria-modal="true" aria-labelledby="auth-t">
    <button class="close-x linkbtn" type="button" aria-label="${T('close', 'Close')}">✕</button>
    <h3 id="auth-t">${T('signInTitle', 'Sign in with your email')}</h3>
    <p class="auth-sub">${T('signInSub', 'We will email you a 6-digit code. No password needed.')}</p>
    <form class="auth-step" data-s="email">
      <label for="auth-e">${T('emailLabel', 'Email address')}</label>
      <input id="auth-e" type="email" autocomplete="email" inputmode="email" required placeholder="you@example.com">
      <button class="btn" type="submit">${T('sendCode', 'Send code')}</button>
    </form>
    <form class="auth-step" data-s="code" hidden>
      <label for="auth-c">${T('codeLabel', 'Code from your email')}</label>
      <input id="auth-c" class="otp" type="text" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" maxlength="6" required placeholder="••••••">
      <button class="btn" type="submit">${T('verify', 'Sign in')}</button>
      <p class="auth-help"><button class="linkbtn" type="button" data-a="resend" disabled>${T('resend', 'Send a new code')}</button> · <button class="linkbtn" type="button" data-a="change">${T('changeEmail', 'Change email')}</button></p>
    </form>
    <p class="auth-msg" role="alert" aria-live="polite"></p>
    <p class="auth-fine">${T('signInFine', 'By signing in you agree to the')} <a href="/terms" target="_blank">${T('terms', 'Terms')}</a> · <a href="/privacy" target="_blank">${T('privacy', 'Privacy')}</a></p>
  </div>`;
  document.body.appendChild(back);
  const $ = s => back.querySelector(s), msg = $('.auth-msg');
  const fEmail = $('[data-s=email]'), fCode = $('[data-s=code]'), inE = $('#auth-e'), inC = $('#auth-c');
  let email = '', timer = null;
  const close = ok => { clearInterval(timer); back.remove(); resolve(ok); };
  $('.close-x').onclick = () => close(false);
  back.addEventListener('click', e => { if (e.target === back) close(false); });
  back.addEventListener('keydown', e => { if (e.key === 'Escape') close(false); });
  const busy = (f, on) => f.querySelector('.btn').disabled = on;
  const cooldown = () => {
    const b = $('[data-a=resend]'); let s = 45; b.disabled = true;
    clearInterval(timer); timer = setInterval(() => { s--; b.textContent = s > 0 ? `${T('resend', 'Send a new code')} (${s})` : T('resend', 'Send a new code'); if (s <= 0) { b.disabled = false; clearInterval(timer); } }, 1000);
  };
  const send = async () => {
    msg.textContent = ''; busy(fEmail, true);
    try {
      const r = await api('/api/auth/request', { email });
      fEmail.hidden = true; fCode.hidden = false; inC.value = ''; inC.focus(); cooldown();
      msg.className = 'auth-msg ok';
      msg.textContent = r.devCode ? `Testing mode (no email set up): your code is ${r.devCode}` : `${T('codeSent', 'Code sent to')} ${email}. ${T('checkSpam', 'Check your spam folder if you cannot see it.')}`;
    } catch (e) { msg.className = 'auth-msg'; msg.textContent = e.message; }
    busy(fEmail, false);
  };
  fEmail.onsubmit = e => { e.preventDefault(); email = inE.value.trim().toLowerCase(); send(); };
  $('[data-a=resend]').onclick = send;
  $('[data-a=change]').onclick = () => { fCode.hidden = true; fEmail.hidden = false; msg.textContent = ''; inE.focus(); };
  inC.oninput = () => { inC.value = inC.value.replace(/\D/g, '').slice(0, 6); if (inC.value.length === 6) fCode.requestSubmit(); };
  fCode.onsubmit = async e => {
    e.preventDefault(); if (fCode.dataset.busy) return; fCode.dataset.busy = 1; busy(fCode, true); msg.textContent = '';
    try { GM.me = await api('/api/auth/verify', { email, code: inC.value }); mergeProgress(GM.me.progress); GM.syncProgress(); close(true); }
    catch (er) { msg.className = 'auth-msg'; msg.textContent = er.message; inC.select(); }
    delete fCode.dataset.busy; busy(fCode, false);
  };
  setTimeout(() => inE.focus(), 30);
});
GM.signOut = async () => { await api('/api/auth/logout', {}).catch(() => {}); Object.keys(localStorage).filter(k => /^gm_(?:[a-z][a-z0-9-]*_)?(?:done|deepDone|steps|projects|certName|passTokens)$/.test(k)).forEach(k => localStorage.removeItem(k)); location.reload(); };

/* ---------- checkout ---------- */
const loadRazorpay = () => new Promise((res, rej) => {
  if (window.Razorpay) return res();
  const s = document.createElement('script'); s.src = 'https://checkout.razorpay.com/v1/checkout.js'; s.onload = res; s.onerror = () => rej(new Error('Could not load the payment window. Check your internet and try again.'));
  document.head.appendChild(s);
});
GM.fmtDate = iso => new Date(iso).toLocaleDateString(GM.locale?.() || 'en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
// Date Plus would run until after paying now: a year on top of any days still left.
GM.renewUntil = () => { const base = GM.plan() === 'full' && GM.me?.expiresAt ? new Date(GM.me.expiresAt) : new Date(); base.setDate(base.getDate() + (GM.me?.accessDays || GM.config?.accessDays || 365)); return base.toISOString(); };
GM.startCheckout = async () => {
  await GM.loadConfig();
  if (GM.plan() === 'full' && !GM.me?.canRenew) { location.href = GM.courseUrl; return; }
  if (!GM.me?.email && !(await GM.signIn())) return;
  if (GM.plan() === 'full' && !GM.me?.canRenew) { location.reload(); return; }
  if (GM.me?.expiresAt && !GM._renewOk) {   // a renewal: say what they get before the payment window opens
    const p = GM.me.price || GM.config?.price || 99;
    return GM.modal({ title: T('renewTitle', 'Renew Plus'), body: GM.t('renewBody', p, GM.fmtDate(GM.renewUntil())),
      actions: [{ label: GM.t('payNow', p), primary: true, run: () => { GM._renewOk = true; GM.startCheckout().finally(() => { GM._renewOk = false; }); } }, { label: T('notYet', 'Not now') }] });
  }
  let r;
  try { r = await api('/api/checkout', {}); } catch (e) { return GM.modal({ title: T('payProblem', 'Payment could not start'), body: e.message, actions: [{ label: T('close', 'Close') }] }); }
  if (r.status === 'paid') return location.reload();
  if (r.status === 'not_configured') {
    return GM.modal({
      title: `Plus · ₹${r.amount}`,
      body: r.devUnlock ? 'Online payment is not connected yet (no Razorpay keys). Testing mode: you can unlock Plus on this account without paying.' : 'Online payment is not open yet. Please check back soon.',
      actions: r.devUnlock ? [{ label: 'Unlock Plus for testing', primary: true, run: async () => { GM.me = await api('/api/checkout/dev-unlock', {}); GM.celebratePlus(); } }, { label: T('close', 'Close') }] : [{ label: T('close', 'Close') }],
    });
  }
  try { await loadRazorpay(); } catch (e) { return GM.modal({ title: T('payProblem', 'Payment could not start'), body: e.message, actions: [{ label: T('close', 'Close') }] }); }
  const rz = new window.Razorpay({
    key: r.keyId, order_id: r.orderId, amount: r.amount, currency: r.currency, name: r.name, description: r.description,
    prefill: { email: r.email }, theme: { color: '#1E5753' }, readonly: { email: true },
    handler: async resp => {
      GM.modal({ title: T('confirming', 'Confirming your payment…'), body: T('dontClose', 'Please do not close this page.'), actions: [] });
      try { GM.me = await api('/api/checkout/verify', resp); GM.celebratePlus(); }
      catch (e) { GM.modal({ title: T('payProblem', 'We could not confirm the payment'), body: e.message + ` (Payment ID: ${resp.razorpay_payment_id})`, actions: [{ label: T('close', 'Close') }] }); }
    },
    modal: { ondismiss: () => {} },
  });
  rz.on('payment.failed', e => GM.modal({ title: T('payFailed', 'Payment failed'), body: (e.error?.description || 'The payment did not go through.') + ' ' + T('noMoney', 'No money was taken. You can try again.'), actions: [{ label: T('tryAgain', 'Try again'), primary: true, run: () => GM.startCheckout() }, { label: T('close', 'Close') }] }));
  rz.open();
};
GM.celebratePlus = () => GM.modal({
  title: T('plusTitle', 'Welcome to Plus'),
  body: GM.me?.expiresAt ? GM.t('plusBodyUntil', GM.fmtDate(GM.me.expiresAt)) : T('plusBody', 'Every lesson, AI practice, ready prompt and your certificate are now open. Your progress is saved to your email.'),
  actions: [{ label: T('startLearning', 'Start learning'), primary: true, run: () => { if (location.pathname === GM.courseUrl || location.pathname.startsWith('/course')) location.reload(); else location.href = GM.courseUrl; } }],
});
GM.grantPlan = () => {};
GM.renewBar = () => {
  const m = GM.me; if (!m?.email || !m.expiresAt || !m.canRenew || sessionStorage.getItem('gm_renewbar_off' + GM.COURSE_KEY) === m.expiresAt) return;
  const bar = document.createElement('div'); bar.className = 'renew-bar' + (m.expired ? ' ended' : ''); bar.setAttribute('role', 'status');
  bar.innerHTML = `<p>${m.expired ? GM.t('expiredBar', GM.fmtDate(m.expiresAt)) : GM.t('renewSoonBar', m.daysLeft, GM.fmtDate(m.expiresAt))}</p>
    <button class="btn small gold" type="button">${GM.t('renewBtn', m.price || 99)}</button><button class="renew-x" type="button" aria-label="${T('close', 'Close')}">×</button>`;
  bar.querySelector('.btn').onclick = () => GM.startCheckout();
  bar.querySelector('.renew-x').onclick = () => { sessionStorage.setItem('gm_renewbar_off' + GM.COURSE_KEY, m.expiresAt); bar.remove(); };
  document.body.prepend(bar);
};
window.addEventListener('load', async () => {
  await GM.loadConfig?.(); GM.renewBar();
  if (location.hash === '#renew') { history.replaceState(null, '', location.pathname); GM.startCheckout(); }
});

GM.modal = ({ title, body, actions }) => {
  let back = document.getElementById('gm-modal');
  if (!back) {
    back = document.createElement('div');
    back.id = 'gm-modal'; back.className = 'modal-back';
    back.innerHTML = '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="gm-modal-t"><h3 id="gm-modal-t"></h3><p></p><div class="row"></div></div>';
    back.addEventListener('click', e => { if (e.target === back && back.querySelector('.row button')) back.classList.remove('open'); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && back.querySelector('.row button')) back.classList.remove('open'); });
    document.body.appendChild(back);
  }
  back.querySelector('h3').textContent = title;
  back.querySelector('p').textContent = body;
  const row = back.querySelector('.row'); row.innerHTML = '';
  for (const a of actions) {
    const b = document.createElement('button');
    b.className = 'btn' + (a.primary ? '' : ' ghost'); b.textContent = a.label;
    b.onclick = () => { back.classList.remove('open'); a.run && a.run(); };
    row.appendChild(b);
  }
  back.classList.add('open');
  row.querySelector('button')?.focus();
};

/* ---------- account chip for the top bar ---------- */
GM.accountChip = () => {
  const el = document.createElement('div'); el.className = 'acct';
  if (GM.me?.email) {
    el.innerHTML = `${GM.plan() === 'full' ? '<span class="plus-badge">Plus</span>' : ''}<button class="acct-btn" type="button" aria-haspopup="true" aria-expanded="false" title="${GM.me.email}">${GM.me.email[0].toUpperCase()}</button>
      <div class="acct-menu" hidden><p>${GM.me.email}</p>${GM.me.expiresAt ? `<p class="acct-plan">${GM.plan() === 'full' ? GM.t('plusUntil', GM.fmtDate(GM.me.expiresAt)) : GM.t('plusEnded', GM.fmtDate(GM.me.expiresAt))}</p>` : ''}
      ${GM.me.expiresAt && GM.me.canRenew ? `<button class="btn small gold" type="button" data-a="renew">${GM.t('renewBtn', GM.me.price || 99)}</button>` : ''}<button class="linkbtn" type="button" data-a="out">${T('signOut', 'Sign out')}</button></div>`;
    const btn = el.querySelector('.acct-btn'), menu = el.querySelector('.acct-menu');
    btn.onclick = () => { menu.hidden = !menu.hidden; btn.setAttribute('aria-expanded', !menu.hidden); };
    el.querySelector('[data-a=out]').onclick = GM.signOut;
    el.querySelector('[data-a=renew]')?.addEventListener('click', () => { menu.hidden = true; GM.startCheckout(); });
    document.addEventListener('click', e => { if (!el.contains(e.target)) { menu.hidden = true; btn.setAttribute('aria-expanded', false); } });
  } else {
    el.innerHTML = `<button class="linkbtn signin-btn" type="button">${T('signIn', 'Sign in')}</button>`;
    el.querySelector('button').onclick = async () => { if (await GM.signIn()) location.reload(); };
  }
  return el;
};
