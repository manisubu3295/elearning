// Loads the text for the chosen language, in place of this script tag. Put it after simple.js and
// deep.js (the packs change their content) and before learn-detail.js. English needs nothing.
(function () {
  const V = 27;
  const files = { ta: ['ta.js', 'ta-deep.js'], hi: ['l10n-hi.js', 'hi.js', 'hi-deep.js'], zh: ['l10n-zh.js', 'zh.js', 'zh-deep.js'] }[GM.lang?.()] || [];
  files.forEach(f => document.write(`<script src="/js/${f}?v=${V}"><\/script>`));
})();
