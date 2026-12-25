// Certificate: standard landscape A4 layout drawn on a canvas (PNG download), with a QR code to its
// public check page (/verify/<id>), and share buttons for LinkedIn, WhatsApp, Instagram and more.
window.GM = window.GM || {};
(function () {
const C = { ink: '#10282A', peacock: '#1E5753', peacockDeep: '#143D3A', zari: '#C9A45C', zariSoft: '#E9D7AE', paper: '#FDFBF6', muted: '#5B6B6A', kumkum: '#B4372F' };
const fmtDate = iso => new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
// Course name: from the certificate itself, else the open course, else the AI course.
const courseTitle = c => c?.title || GM.COURSE?.title || 'The Guessing Machine', courseSub = c => c?.sub || GM.COURSE?.sub || 'How AI Works and How to Use It';
// Aadhirai Innovations logo mark (white line art), drawn in the header medallion.
const LOGO = new Image(); LOGO.src = '/media/logo-mark-white.png?v=1';
const NAME_FONT = (px) => `italic 600 ${px}px Fraunces, 'Noto Sans Tamil', Georgia, serif`;

GM.courseHours = () => {
  const mins = (GM.MODULES || []).reduce((s, m) => s + (m.minutes || 0), 0) + (GM.DEEP || []).reduce((s, c) => s + (c.mins || 0), 0);
  return Math.max(1, Math.round(mins / 60));
};

GM.drawCertificate = async (canvas, cert, { sample = false } = {}) => {
  const W = 3000, H = 2121; canvas.width = W; canvas.height = H;
  const x = canvas.getContext('2d');
  try { await Promise.all(['600 120px Fraunces', 'italic 600 120px Fraunces', 'italic 500 60px Fraunces', '500 40px Figtree', '600 40px Figtree', '700 40px Figtree', '400 120px "Great Vibes"'].map(f => document.fonts.load(f))); } catch {}
  const spacing = s => { if ('letterSpacing' in x) x.letterSpacing = s + 'px'; };
  const text = (t, px, py, font, color = C.ink, align = 'center', ls = 0) => { x.font = font; x.fillStyle = color; x.textAlign = align; spacing(ls); x.fillText(t, px, py); spacing(0); };
  const fit = (t, maxW, start, min, fontFn) => { let s = start; x.font = fontFn(s); while (x.measureText(t).width > maxW && s > min) { s -= 4; x.font = fontFn(s); } return fontFn(s); };
  const rule = (cx, y, w, color = C.zari, h = 4) => { x.fillStyle = color; x.fillRect(cx - w / 2, y, w, h); };

  // Paper, outer band, double gold rule, corner ornaments
  x.fillStyle = C.paper; x.fillRect(0, 0, W, H);
  const g = x.createRadialGradient(W / 2, H / 2, 200, W / 2, H / 2, W * .7); g.addColorStop(0, 'rgba(233,215,174,0)'); g.addColorStop(1, 'rgba(233,215,174,.28)');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.fillStyle = C.peacock; const b = 54; x.fillRect(0, 0, W, b); x.fillRect(0, H - b, W, b); x.fillRect(0, 0, b, H); x.fillRect(W - b, 0, b, H);
  x.strokeStyle = C.zari; x.lineWidth = 8; x.strokeRect(100, 100, W - 200, H - 200);
  x.lineWidth = 3; x.strokeRect(124, 124, W - 248, H - 248);
  const corner = (cx, cy, sx, sy) => {
    x.save(); x.translate(cx, cy); x.scale(sx, sy); x.strokeStyle = C.zari; x.lineWidth = 5;
    x.beginPath(); x.moveTo(0, 150); x.lineTo(0, 0); x.lineTo(150, 0); x.stroke();
    x.beginPath(); x.moveTo(28, 110); x.lineTo(28, 28); x.lineTo(110, 28); x.stroke();
    x.fillStyle = C.zari; x.save(); x.translate(58, 58); x.rotate(Math.PI / 4); x.fillRect(-14, -14, 28, 28); x.restore(); x.restore();
  };
  corner(150, 150, 1, 1); corner(W - 150, 150, -1, 1); corner(150, H - 150, 1, -1); corner(W - 150, H - 150, -1, -1);

  // Faint watermark medallion
  x.save(); x.globalAlpha = .045; x.fillStyle = C.peacock; x.beginPath(); x.arc(W / 2, 1060, 560, 0, Math.PI * 2); x.fill();
  x.globalAlpha = .06; x.strokeStyle = C.zari; x.lineWidth = 14; x.beginPath(); x.arc(W / 2, 1060, 480, 0, Math.PI * 2); x.stroke(); x.restore();

  // Issuer header with monogram
  const mx = W / 2, my = 290;
  x.beginPath(); x.arc(mx, my, 70, 0, Math.PI * 2); x.fillStyle = C.peacock; x.fill();
  let logoOk = false; try { await LOGO.decode(); logoOk = LOGO.naturalWidth > 0; } catch {}
  if (logoOk) x.drawImage(LOGO, mx - 64, my - 64, 128, 128);
  else { x.beginPath(); x.arc(mx, my, 60, 0, Math.PI * 2); x.strokeStyle = C.zari; x.lineWidth = 4; x.stroke(); text('A', mx, my + 30, '600 86px Fraunces, Georgia, serif', C.zariSoft); }
  text('AADHIRAI INNOVATIONS', W / 2, 440, '700 46px Figtree, sans-serif', C.peacock, 'center', 12);

  // Title
  text('CERTIFICATE', W / 2, 630, '600 190px Fraunces, Georgia, serif', C.ink, 'center', 22);
  x.font = '600 54px Figtree, sans-serif'; spacing(18); const ocW = x.measureText('OF COMPLETION').width; spacing(0);
  text('OF COMPLETION', W / 2, 730, '600 54px Figtree, sans-serif', C.zari, 'center', 18);
  rule(W / 2 - ocW / 2 - 150, 710, 220); rule(W / 2 + ocW / 2 + 150, 710, 220);

  // Body
  text('This is to certify that', W / 2, 870, 'italic 500 60px Fraunces, Georgia, serif', C.muted);
  text(cert.name, W / 2, 1050, fit(cert.name, W - 900, 170, 80, NAME_FONT), C.peacockDeep);
  rule(W / 2, 1095, 1500, C.zari, 5);
  text('has successfully completed the online course', W / 2, 1205, '500 56px Figtree, sans-serif', C.muted);
  text(courseTitle(cert), W / 2, 1335, fit(courseTitle(cert), W - 800, 112, 70, px => `600 ${px}px Fraunces, Georgia, serif`), C.ink);
  text(courseSub(cert), W / 2, 1420, fit(courseSub(cert), W - 800, 60, 40, px => `500 ${px}px Figtree, sans-serif`), C.ink);
  const lessons = cert.lessons || 20, hours = cert.hours || GM.courseHours?.() || 4;
  text(`${lessons} lessons  ·  about ${hours} hours  ·  hands-on practice with real AI  ·  all assessments passed`, W / 2, 1510, '500 44px Figtree, sans-serif', C.muted);

  // Footer left: QR code + certificate number + verify link
  const fy = 1650, qrSize = 290, qx = 250, qy = 1585;
  try { GM.drawQR(x, sample ? location.origin + '/' : cert.url, qx, qy, qrSize, C.ink, '#FFFFFF'); } catch {}
  x.strokeStyle = C.zariSoft; x.lineWidth = 3; x.strokeRect(qx, qy, qrSize, qrSize);
  const tx = qx + qrSize + 40;
  text('Certificate No.', tx, fy, '500 38px Figtree, sans-serif', C.muted, 'left');
  text(cert.id, tx, fy + 60, '700 52px Figtree, sans-serif', C.ink, 'left', 2);
  text('Scan or visit to verify:', tx, fy + 130, '500 34px Figtree, sans-serif', C.muted, 'left');
  text(sample ? location.host + '/verify/…' : cert.url.replace(/^https?:\/\//, ''), tx, fy + 178, fit(sample ? location.host + '/verify/…' : cert.url.replace(/^https?:\/\//, ''), 640, 34, 22, px => `600 ${px}px Figtree, sans-serif`), C.peacock, 'left');

  // Footer centre: seal with ribbons
  const sx = W / 2, sy = 1720;
  x.fillStyle = C.peacockDeep;
  [-1, 1].forEach(d => { x.beginPath(); x.moveTo(sx + d * 40, sy + 60); x.lineTo(sx + d * 100, sy + 205); x.lineTo(sx + d * 66, sy + 186); x.lineTo(sx + d * 44, sy + 222); x.lineTo(sx, sy + 90); x.closePath(); x.fill(); });
  x.beginPath(); for (let i = 0; i < 48; i++) { const r = i % 2 ? 150 : 166, a = i * Math.PI / 24; x.lineTo(sx + r * Math.cos(a), sy + r * Math.sin(a)); } x.closePath(); x.fillStyle = C.zari; x.fill();
  x.beginPath(); x.arc(sx, sy, 132, 0, Math.PI * 2); x.fillStyle = C.peacock; x.fill();
  x.beginPath(); x.arc(sx, sy, 116, 0, Math.PI * 2); x.strokeStyle = C.zariSoft; x.lineWidth = 4; x.stroke();
  x.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 24 : 58, a = -Math.PI / 2 + i * Math.PI / 5; x.lineTo(sx + r * Math.cos(a), sy - 18 + r * Math.sin(a)); } x.closePath(); x.fillStyle = C.zari; x.fill();
  text('VERIFIED', sx, sy + 78, '700 30px Figtree, sans-serif', C.zariSoft, 'center', 6);

  // Footer right: date of issue and signature
  const cx = W - 550;
  text(fmtDate(cert.issuedAt), cx, fy - 20, '600 52px Figtree, sans-serif', C.ink);
  rule(cx, fy + 5, 560, C.ink, 3);
  text('Date of issue', cx, fy + 58, '500 36px Figtree, sans-serif', C.muted);
  const sig = cert.signatory || GM.CERT_SIGN || {};
  const sigName = sig.name || 'Aadhirai Innovations';
  text(sigName, cx, fy + 182, fit(sigName, 560, 96, 50, px => `400 ${px}px "Great Vibes", "Segoe Script", cursive`), C.peacockDeep);
  rule(cx, fy + 205, 560, C.ink, 3);
  text(sig.name ? `${sig.name}, ${sig.title || 'Founder'}` : 'Authorised Signatory', cx, fy + 252, fit(sig.name ? `${sig.name}, ${sig.title || 'Founder'}` : 'Authorised Signatory', 600, 36, 24, px => `600 ${px}px Figtree, sans-serif`), C.ink);
  text('Aadhirai Innovations', cx, fy + 294, '500 32px Figtree, sans-serif', C.muted);

  if (sample) {
    x.save(); x.translate(W / 2, 1150); x.rotate(-Math.PI / 9); x.globalAlpha = .1;
    text('SAMPLE', 0, 140, '700 420px Figtree, sans-serif', C.kumkum, 'center', 40); x.restore();
  }
  return canvas;
};

const enc = encodeURIComponent;
GM.shareLinks = cert => {
  const d = new Date(cert.issuedAt);
  const full = `${courseTitle(cert)}: ${courseSub(cert)}`;
  const text = `I have completed "${full}", a course by ${cert.issuer || 'Aadhirai Innovations'}. Certificate ID ${cert.id}. Verify it here:`;
  return {
    linkedinAdd: `https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME&name=${enc(full)}&organizationName=${enc(cert.issuer || 'Aadhirai Innovations')}&issueYear=${d.getFullYear()}&issueMonth=${d.getMonth() + 1}&certUrl=${enc(cert.url)}&certId=${enc(cert.id)}`,
    linkedinPost: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(cert.url)}`,
    whatsapp: `https://wa.me/?text=${enc(text + ' ' + cert.url)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${enc(cert.url)}`,
    x: `https://twitter.com/intent/tweet?text=${enc(text)}&url=${enc(cert.url)}`,
    text,
  };
};

const ICON = {
  li: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="4" fill="currentColor"/><path d="M7 10v7M7 7v.01M11 17v-4a2 2 0 0 1 4 0v4M11 10v7" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none"/></svg>',
  wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5a9.5 9.5 0 0 0-8.2 14.3L2.5 21.5l4.8-1.3A9.5 9.5 0 1 0 12 2.5z" fill="currentColor"/><path d="M8.6 7.6c.3-.6.6-.6.9-.6h.6c.2 0 .4.1.5.4l.8 1.9c.1.2 0 .5-.1.7l-.5.6c-.1.2-.2.4 0 .6.6 1 1.4 1.8 2.4 2.4.2.1.4.1.6 0l.6-.7c.2-.2.4-.3.7-.2l1.9.9c.3.1.4.3.4.5 0 .6-.3 1.4-.9 1.7-.6.4-1.6.5-3.2-.1-1.9-.8-3.6-2.5-4.4-4.4-.7-1.5-.5-2.6-.2-3.2z" fill="#fff"/></svg>',
  ig: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill="currentColor"/><circle cx="12" cy="12" r="4.2" stroke="#fff" stroke-width="2" fill="none"/><circle cx="17.3" cy="6.7" r="1.2" fill="#fff"/></svg>',
  fb: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="currentColor"/><path d="M13.2 20v-6h2l.3-2.4h-2.3v-1.5c0-.7.2-1.1 1.2-1.1h1.2V6.9c-.2 0-1-.1-1.8-.1-1.8 0-3 1.1-3 3.1v1.7H9v2.4h1.8v6" fill="#fff"/></svg>',
  x: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="4" fill="currentColor"/><path d="M7 7l10 10M17 7L7 17" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>',
  link: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
  dl: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m0 0l-5-5m5 5l5-5M4 20h16" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};

// The certificate block: image, download, share.
// owner: your own certificate. owner false: the public check page. sample: not earned yet, shows what you will get.
GM.certificateView = (cert, { owner = true, sample = false } = {}) => {
  const wrap = document.createElement('section'); wrap.className = 'cert-view' + (sample ? ' is-sample' : '');
  const L = GM.shareLinks(cert);
  const t = (k, f) => { const v = GM.t ? GM.t(k) : null; return v && v !== k ? v : f; };
  const a = (href, cls, icon, label) => sample
    ? `<span class="sh ${cls}" aria-disabled="true">${ICON[icon]}<span>${label}</span></span>`
    : `<a href="${href}" target="_blank" rel="noopener" class="sh ${cls}">${ICON[icon]}<span>${label}</span></a>`;
  const mine = owner || sample;
  wrap.innerHTML = `<div class="cert-frame"><canvas aria-label="Certificate for ${String(cert.name).replace(/"/g, '')}" role="img"></canvas></div>
    <div class="cert-panel">
      ${sample ? `<p class="cert-lock">${t('certShareLocked', 'Finish every lesson to earn your certificate. Then you can download it and share it in one tap:')}</p>` : ''}
      ${mine ? `<div class="cert-actions">
        <button class="btn gold" type="button" data-a="png"${sample ? ' disabled' : ''}>${ICON.dl}<span>${t('certDownload', 'Download certificate')}</span></button>
        ${sample ? `<span class="btn li-add" aria-disabled="true">${ICON.li}<span>${t('certAddLinkedIn', 'Add to LinkedIn profile')}</span></span>` : `<a class="btn li-add" href="${L.linkedinAdd}" target="_blank" rel="noopener">${ICON.li}<span>${t('certAddLinkedIn', 'Add to LinkedIn profile')}</span></a>`}
      </div>` : ''}
      <p class="cert-share-h">${mine ? t('certShareH', 'Share your achievement') : t('certShareThis', 'Share this certificate')}</p>
      <div class="cert-share">
        ${a(L.linkedinPost, 'sh-li', 'li', 'LinkedIn')}
        ${a(L.whatsapp, 'sh-wa', 'wa', 'WhatsApp')}
        ${mine ? `<button type="button" class="sh sh-ig" data-a="ig"${sample ? ' disabled' : ''}>${ICON.ig}<span>Instagram</span></button>` : ''}
        ${a(L.facebook, 'sh-fb', 'fb', 'Facebook')}
        ${a(L.x, 'sh-x', 'x', 'X')}
        <button type="button" class="sh sh-copy" data-a="copy"${sample ? ' disabled' : ''}>${ICON.link}<span>${t('certCopyLink', 'Copy link')}</span></button>
      </div>
      ${sample ? '' : `<p class="cert-note" aria-live="polite">${t('certCheckAt', 'Anyone can check this certificate at')} <a href="${cert.url}" target="_blank" rel="noopener">${cert.url.replace(/^https?:\/\//, '')}</a></p>`}
    </div>`;
  const canvas = wrap.querySelector('canvas');
  GM.drawCertificate(canvas, cert, { sample });
  if (sample) return wrap;
  const note = wrap.querySelector('.cert-note');
  const fileName = `Aadhirai-${/^GM-/.test(cert.id) ? 'AI-' : ''}Certificate-${cert.id}.png`;
  const blob = () => new Promise(r => canvas.toBlob(r, 'image/png'));
  const download = async () => { const el = document.createElement('a'); el.href = URL.createObjectURL(await blob()); el.download = fileName; el.click(); setTimeout(() => URL.revokeObjectURL(el.href), 4000); };
  wrap.querySelector('[data-a=png]')?.addEventListener('click', download);
  wrap.querySelector('[data-a=copy]')?.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(cert.url); note.textContent = t('certCopied', 'Link copied. Paste it anywhere.'); }
    catch { note.textContent = cert.url; }
  });
  wrap.querySelector('[data-a=ig]')?.addEventListener('click', async () => {
    const f = new File([await blob()], fileName, { type: 'image/png' });
    if (navigator.canShare?.({ files: [f] })) { try { await navigator.share({ files: [f], text: L.text + ' ' + cert.url }); } catch {} return; }
    await download(); note.textContent = t('certIgHelp', 'Image saved. Open Instagram, tap +, and post it from your gallery. Put your verify link in your bio or story.');
  });
  return wrap;
};
})();
