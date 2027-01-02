// Christmas and New Year offer: a strip at the top and the regular price struck out. The server adds this
// script only while the offer is on, and the price, the regular price and the end date all come from it.
(async () => {
  const cfg = await GM.loadConfig();
  if (!cfg.offerEnds || GM.plan() === 'full') return;
  const lang = GM.lang?.() || 'en';
  const date = new Date(cfg.offerEnds).toLocaleDateString(GM.locale?.() || 'en-IN', { day: 'numeric', month: 'long', timeZone: 'Asia/Kolkata' });
  const [name, until] = {
    en: ['Christmas and New Year offer', `Limited time: ends ${date}`],
    ta: ['கிறிஸ்துமஸ், புத்தாண்டு சலுகை', `சிறிது காலம் மட்டும்: ${date} வரை`],
    hi: ['क्रिसमस और नए साल का ऑफ़र', `सीमित समय: ${date} तक`],
    zh: ['圣诞和新年优惠', `限时优惠：截止 ${date}`],
    ms: ['Tawaran Krismas dan Tahun Baru', `Masa terhad: tamat ${date}`],
  }[lang] || ['Christmas and New Year offer', `Limited time: ends ${date}`];
  const all = { en: 'All courses, 1 year', ta: 'எல்லாப் பாடத்திட்டங்களும், 1 வருடம்', hi: 'सभी कोर्स, 1 साल', zh: '全部课程，一年', ms: 'Semua kursus, 1 tahun' }[lang] || 'All courses, 1 year';
  const was = `<s>₹${cfg.listPrice}</s>`;
  const css = document.createElement('style');
  css.textContent = '.offer-strip{margin:0;max-width:none;padding:.55rem 1rem;text-align:center;background:#8E2F2A;color:#fff;font:600 .95rem/1.5 var(--body,sans-serif)}'
    + '.offer-strip s{opacity:.75;margin-right:.35rem}.offer-strip b{font-size:1.15em;color:#FFE3A3}.offer-strip span{display:inline-block;margin:0 .4rem}'
    + '.price s{font-size:.45em;opacity:.65;margin-right:.35em}';
  document.head.appendChild(css);
  const strip = document.createElement('p');
  strip.className = 'offer-strip';
  strip.innerHTML = `<span>${name}</span><span>${all}: ${was} <b>₹${cfg.price}</b></span><span>${until}</span>`;
  document.body.prepend(strip);
  document.querySelector('.price-card.main .price')?.insertAdjacentHTML('afterbegin', was + ' ');
})();
