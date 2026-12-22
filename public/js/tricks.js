// Friend the magician: an original wand-and-top-hat character, plus short "magic tricks"
// that explain an idea. Every trick can be skipped.
window.GM = window.GM || {};
GM.MAGICIAN_SVG = `<svg class="magician" viewBox="0 0 120 140" aria-hidden="true">
  <defs><linearGradient id="mg-cape" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#1E5753"/><stop offset="1" stop-color="#10282A"/></linearGradient></defs>
  <path class="mg-cape" d="M30 78 Q60 62 90 78 L104 136 Q60 128 16 136 Z" fill="url(#mg-cape)" stroke="#C9A45C" stroke-width="2.5"/>
  <path d="M44 80 Q60 92 76 80 L72 118 Q60 122 48 118 Z" fill="#E9D7AE"/>
  <circle cx="60" cy="58" r="20" fill="#E6C4A0"/><path d="M52 80 l8 5 8 -5 v10 l-8 -5 -8 5z" fill="#B4372F"/>
  <path d="M47 62 Q60 72 73 62" stroke="#10282A" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  <circle cx="52" cy="54" r="2.4" fill="#10282A"/><circle cx="68" cy="54" r="2.4" fill="#10282A"/>
  <path d="M50 64 Q55 68 60 66 Q65 68 70 64" stroke="#3a2a1a" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  <ellipse cx="60" cy="39" rx="30" ry="6" fill="#10282A"/>
  <rect x="42" y="6" width="36" height="33" rx="3" fill="#10282A"/>
  <rect x="42" y="28" width="36" height="6" fill="#C9A45C"/>
  <g class="mg-wand"><rect x="88" y="62" width="4" height="40" rx="2" fill="#10282A" transform="rotate(-35 90 100)"/><rect x="88" y="62" width="4" height="7" rx="1" fill="#F4F6F5" transform="rotate(-35 90 100)"/>
  <path class="mg-star" d="M110 56 l3 7 7 1 -5 5 1 7 -6 -3 -6 3 1 -7 -5 -5 7 -1z" fill="#C9A45C"/></g>
</svg>`;

GM.TRICKS = {
  1: { name: 'The mind-reading trick', steps: [
    { say: 'Think of a word. Don\'t tell me. Just finish this sentence in your head…', show: '<p class="tk-big">"I\'d like a hot cup of ___"</p>' },
    { say: 'Abracadabra… I see it…', wave: true, show: '<p class="tk-big tk-reveal">tea</p><p class="tk-small">or maybe coffee?</p>' },
    { say: 'Not magic. I\'ve simply read that sentence millions of times, and "tea" usually comes next. That is exactly how every AI chatbot works: it guesses the next word.', show: '<div class="tk-bars"><span style="--w:62%">tea 62%</span><span style="--w:28%">coffee 28%</span><span style="--w:6%">milk 6%</span></div>' },
  ] },
  2: { name: 'Sawing a word in half', steps: [
    { say: 'Ladies and gentlemen, one word. Watch closely.', show: '<p class="tk-big">unbelievable</p>' },
    { say: 'With one swish of the wand…', wave: true, show: '<p class="tk-big tk-saw"><span>un</span><span>believ</span><span>able</span></p>' },
    { say: 'AI never sees whole words. It sees these pieces, called tokens. Long or uncommon words, and many non-English scripts, get cut into more pieces, so they cost more.', show: '<p class="tk-small">1 word → 3 tokens</p>' },
  ] },
  3: { name: 'The two hats', steps: [
    { say: 'Two hats. The left one is set to calm. The right one is set to wild.', show: '<div class="tk-hats"><span>Calm</span><span>Wild</span></div>' },
    { say: 'From the calm hat… the same rabbit, every time.', wave: true, show: '<div class="tk-hats"><span>rabbit<br>rabbit<br>rabbit</span><span>?</span></div>' },
    { say: 'From the wild hat… a rabbit, a dove, a teapot!', wave: true, show: '<div class="tk-hats"><span>rabbit<br>rabbit<br>rabbit</span><span>rabbit<br>dove<br>teapot</span></div>' },
    { say: 'That is the temperature setting. Low means safe, predictable picks. High means surprising picks: great for ideas, risky for facts.', show: '' },
  ] },
  4: { name: 'The vanishing source', steps: [
    { say: 'Ask me anything. I always have an answer. Here is a famous quote, with its source!', show: '<p class="tk-card">"Learning never exhausts the mind."<br><small>Book of Wisdom, page 212</small></p>' },
    { say: 'Now let\'s check the source…', wave: true, show: '<p class="tk-card tk-blank">Book of Wisdom, page 212<br><small>does not exist</small></p>' },
    { say: 'Gone! AI is trained to sound right, not to be right. When it doesn\'t know, it invents something that looks real. Always check names, numbers and sources.', show: '' },
  ] },
  5: { name: 'The four-card trick', steps: [
    { say: 'Four ordinary cards. Alone, each one is useless.', show: '<div class="tk-cards"><span>Role</span><span>Task</span><span>Context</span><span>Format</span></div>' },
    { say: 'But stack them together…', wave: true, show: '<div class="tk-cards tk-stack"><span>Role</span><span>Task</span><span>Context</span><span>Format</span></div>' },
    { say: '…and a vague request becomes a perfect answer. Who it should be, what to do, the facts it needs, and the shape you want back.', show: '<p class="tk-small">Role + Task + Context + Format</p>' },
  ] },
  6: { name: 'The disappearing box', steps: [
    { say: 'My magic box remembers everything you put inside. One, two, three, four…', show: '<div class="tk-box"><i>1</i><i>2</i><i>3</i><i>4</i></div>' },
    { say: 'But the box has a size. Add more…', wave: true, show: '<div class="tk-box"><i class="gone">1</i><i class="gone">2</i><i>3</i><i>4</i><i>5</i><i>6</i></div>' },
    { say: 'The oldest items vanish. That is the context window: in very long chats, AI quietly forgets the beginning. Repeat what matters, or start a fresh chat.', show: '' },
  ] },
  d1: { name: 'The coin meter', steps: [
    { say: 'Every word you send drops a coin into my meter. Every word I write drops three.', show: '<div class="tk-coins" aria-hidden="true"><i></i><i></i><i></i></div>' },
    { say: 'Now a long chat…', wave: true, show: '<div class="tk-coins tk-many" aria-hidden="true">' + '<i></i>'.repeat(24) + '</div>' },
    { say: 'Each new message carries the whole chat with it, so the coins pile up. That is why AI apps have limits: real chips and real electricity behind every word.', show: '' },
  ] },
  d2: { name: 'The shrinking sentence', steps: [
    { say: 'A long, polite request. Forty-one words.', show: '<p class="tk-card">"Hi! I hope you are well. I was wondering if you could possibly help me write a short, polite email to my manager asking for Friday off, if that\'s okay…"</p>' },
    { say: 'Shrink!', wave: true, show: '<p class="tk-card">"Write a polite email asking my manager for Friday off. Under 80 words."</p>' },
    { say: 'Same result, fewer tokens. And the real saving was the last part: limiting the length of the answer, because writing costs more than reading.', show: '' },
  ] },
  d4: { name: 'The shrinking brain', steps: [
    { say: 'Behold: a giant brain, far too big for your pocket.', show: '<div class="tk-brain big">LLM</div>' },
    { say: 'Shrink!', wave: true, show: '<div class="tk-brain small">SLM</div>' },
    { say: 'A small model fits on your phone: private, offline and fast. It knows less, so for hard jobs it can call the big one in the cloud.', show: '' },
  ] },
  d5: { name: 'The heavy hat', steps: [
    { say: 'This hat holds a 70-billion-parameter model. Let me lift it…', show: '<p class="tk-big">140 GB</p>' },
    { say: 'Too heavy! Let me compress it…', wave: true, show: '<p class="tk-big tk-reveal">~42 GB</p><p class="tk-small">4-bit quantization</p>' },
    { say: 'Still bigger than any laptop\'s memory. That is the hardware wall: memory, chips and power decide which AI can run where.', show: '' },
  ] },
  generic: { name: 'A little magic', steps: [
    { say: 'Every AI answer is a chain of guesses, one word at a time.', wave: true, show: '<p class="tk-big">guess → guess → guess</p>' },
    { say: 'Give it good ingredients (a clear task, real facts, an example) and the guesses get very good. That is the whole secret.', show: '' },
  ] },
};
