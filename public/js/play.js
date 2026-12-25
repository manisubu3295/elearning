// "Play" widgets: instant, offline, visual. No AI calls, so they are free and work in the trial.
window.GM = window.GM || {};
(function () {
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const h = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const box = (title, how) => h(`<section class="play"><h3>${title}</h3><p class="how">${how}</p><div class="play-body"></div></section>`);
const shuffle = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);

// Shared: a "sort these cards" game. items: [{text, answer, why}], choices: [label,...]
const SW = {
  en: { better: c => `✗ Better: ${c}. `, total: (r, n) => `You got ${r} of ${n}.`, sofar: (r, n) => `${r} of ${n} so far` },
  ta: { better: c => `✗ சரியானது: ${c}. `, total: (r, n) => `${n}-இல் ${r} சரி.`, sofar: (r, n) => `இதுவரை ${n}-இல் ${r}` },
  hi: { better: c => `✗ सही: ${c}. `, total: (r, n) => `${n} में से ${r} सही।`, sofar: (r, n) => `अब तक ${n} में से ${r}` },
  ms: { better: c => `✗ Lebih baik: ${c}. `, total: (r, n) => `Anda betul ${r} daripada ${n}.`, sofar: (r, n) => `${r} daripada ${n} setakat ini` },
  zh: { better: c => `✗ 更好的答案：${c}。`, total: (r, n) => `答对 ${r} / ${n}。`, sofar: (r, n) => `目前答对 ${r} / ${n}` },
};
function sorter(node, items, choices, tones) {
  const W = SW[GM.lang?.()] || SW.en;
  const body = node.querySelector('.play-body');
  const list = h('<div class="sort-list"></div>');
  let answered = 0, right = 0;
  const score = h('<p class="sort-score" aria-live="polite"></p>');
  shuffle(items).forEach(it => {
    const row = h(`<div class="sort-item"><p>${esc(it.text)}</p><div class="sort-btns"></div><div class="why" aria-live="polite"></div></div>`);
    choices.forEach((c, i) => {
      const b = h(`<button type="button" class="chip${tones ? ' ' + tones[i] : ''}">${esc(c)}</button>`);
      b.onclick = () => {
        if (row.dataset.done) return; row.dataset.done = 1; answered++;
        const ok = i === it.answer; if (ok) right++;
        row.classList.add(ok ? 'ok' : 'no');
        b.setAttribute('aria-pressed', 'true');
        row.querySelector('.why').textContent = (ok ? '✓ ' : W.better(choices[it.answer])) + it.why;
        score.textContent = answered === items.length ? W.total(right, items.length) : W.sofar(right, answered);
      };
      row.querySelector('.sort-btns').appendChild(b);
    });
    list.appendChild(row);
  });
  body.append(list, score);
  return node;
}

function bars(container, list) {
  container.innerHTML = list.map(([w, p, hl]) => `<div class="bar${hl ? ' hl' : ''}" style="cursor:default"><div class="fill" style="width:${p}%"></div><span>${esc(w)}</span><span>${p}%</span></div>`).join('');
}

GM.playKit = { box, sorter, h, esc, shuffle };   // building blocks for template courses
GM.PLAY = {
/* 1 ----------------------------------------------------------- */
nextwordTree: {
  hint: 'Pick a word from the bars. Watch how each pick changes the next guesses. Try picking a low-percentage word too!',
  make() {
    const node = box('Be the machine', 'Choose a starting sentence, then build it word by word from the AI\'s likely options.');
    const body = node.querySelector('.play-body');
    const TREES = {
      'Good morning! Today I will': { opts: [['go', 38, 'go'], ['start', 24, 'start'], ['finally', 14, 'end'], ['try', 12, 'end'], ['dance', 3, 'end']] },
      'go': { text: 'go to the', opts: [['office', 44, 'end'], ['temple', 23, 'end'], ['market', 18, 'end'], ['beach', 9, 'end'], ['moon', 1, 'end']] },
      'start': { text: 'start my', opts: [['work', 46, 'end'], ['day', 28, 'end'], ['diet', 13, 'end'], ['business', 9, 'end'], ['novel', 2, 'end']] },
      'The cricket match was stopped because of': { opts: [['rain', 71, 'end'], ['bad light', 14, 'end'], ['an injury', 8, 'end'], ['a dog', 4, 'end'], ['elephants', 1, 'end']] },
      'My grandmother always says that': { opts: [['health', 29, 'health'], ['hard work', 24, 'end'], ['food', 19, 'end'], ['money', 14, 'end'], ['cats', 2, 'end']] },
      'health': { text: 'health is', opts: [['wealth', 82, 'end'], ['everything', 11, 'end'], ['important', 5, 'end'], ['purple', 1, 'end']] },
    };
    const starts = Object.keys(TREES).filter(k => k.includes(' '));
    const chips = h('<div class="chips"></div>');
    const sent = h('<div class="machine-sentence" style="margin-top:1rem"></div>');
    const barsEl = h('<div class="bars"></div>');
    const note = h('<p class="how" aria-live="polite"></p>');
    body.append(chips, sent, barsEl, note);
    let text = '';
    function show(key) {
      const n = TREES[key];
      if (n.text) text = text.replace(/\S+$/, '') + n.text; else text = key;
      sent.innerHTML = esc(text) + ' <span class="blank">&nbsp;</span>';
      barsEl.innerHTML = '';
      n.opts.forEach(([w, p, next]) => {
        const b = h(`<button type="button" class="bar"><div class="fill" style="width:0"></div><span>${esc(w)}</span><span>${p}%</span></button>`);
        b.onclick = () => {
          if (next === 'end') {
            text += ' ' + w; sent.textContent = text + '.'; barsEl.innerHTML = '';
            note.textContent = p < 10 ? `You chose a ${p}% word. AI does that more at high "temperature" (module 3). Funny, but less reliable.` : `A ${p}% pick. That's how most AI replies are built: sensible, common words.`;
          } else { text += ' ' + w; show(next); }
        };
        barsEl.appendChild(b);
        requestAnimationFrame(() => requestAnimationFrame(() => { b.querySelector('.fill').style.width = p + '%'; }));
      });
      note.textContent = '';
    }
    starts.forEach(s => { const c = h(`<button type="button" class="chip">${esc(s)}…</button>`); c.onclick = () => { text = ''; show(s); }; chips.appendChild(c); });
    show(starts[0]);
    return node;
  },
},
/* 2 ----------------------------------------------------------- */
tokenSlicer: {
  hint: 'Type anything and watch it get sliced. Then tap Tamil and compare the meter.',
  make() {
    const node = box('Token slicer', 'Type in any language and see roughly how AI chops it up. The rickshaw meter shows how many tokens it costs.');
    const body = node.querySelector('.play-body');
    const samples = { English: 'Please send the electricity bill by Friday.', Tamil: 'வெள்ளிக்கிழமைக்குள் மின்சார பில்லை அனுப்புங்கள்.', Hindi: 'कृपया शुक्रवार तक बिजली का बिल भेजें।', Emoji: 'Happy Pongal! 🎉🌾🐄☀️' };
    const chips = h('<div class="chips"></div>');
    const ta = h('<textarea class="field" aria-label="Your text"></textarea>');
    const meter = h('<div class="rick"><div class="rick-track"><span class="rick-car">🛺</span></div><div class="rick-num"><b>0</b> tokens · <span>0</span> characters</div></div>');
    const out = h('<div class="tok-out"></div>');
    body.append(chips, ta, meter, out, h('<p class="how" style="font-size:.9rem">An approximate picture. The Try-with-AI step gives Gemini\'s exact count.</p>'));
    const slice = t => {
      const out = [];
      for (const part of t.match(/\s+|[A-Za-z]+|\d+|[^\sA-Za-z\d]+/gu) || []) {
        if (/^\s+$/.test(part)) continue;
        if (/^[A-Za-z]+$/.test(part)) { for (let i = 0; i < part.length; i += 5) out.push(part.slice(i, i + 5)); continue; }
        const chars = Array.from(part);
        const step = /^[\x00-\x7F]+$/.test(part) ? 3 : /\p{Extended_Pictographic}/u.test(part) ? 1 : 2;
        for (let i = 0; i < chars.length; i += step) out.push(chars.slice(i, i + step).join(''));
      }
      return out;
    };
    const update = () => {
      const t = ta.value, pieces = slice(t);
      out.innerHTML = pieces.map(p => `<span class="tok">${esc(p)}</span>`).join('');
      meter.querySelector('b').textContent = pieces.length;
      meter.querySelector('span:not(.rick-car)').textContent = Array.from(t).length;
      meter.querySelector('.rick-car').style.left = Math.min(92, pieces.length * 2.2) + '%';
    };
    Object.entries(samples).forEach(([k, v]) => { const c = h(`<button type="button" class="chip">${k}</button>`); c.onclick = () => { ta.value = v; update(); }; chips.appendChild(c); });
    ta.value = samples.English; ta.oninput = update; update();
    return node;
  },
},
/* 3 ----------------------------------------------------------- */
temperatureDial: {
  hint: 'Drag the dial to 0 and press Roll 10 times. Then drag it to 2 and roll again. See the difference?',
  make() {
    const node = box('The creativity dial', 'Temperature = how adventurous the AI is when it picks the next word. Slide it and watch the chances change. Then press Roll to see which word the AI picks.');
    const body = node.querySelector('.play-body');
    const words = [['Pongal', 3.2], ['Diwali', 2.9], ['Onam', 2.1], ['Christmas', 1.7], ['Eid', 1.6], ['my birthday', 0.9], ['Monday', -0.8], ['pineapple', -2.2]];
    body.append(h('<div class="machine-sentence">My favourite festival is <span class="blank">&nbsp;</span></div>'));
    const ctl = h('<div class="dial-row"><label for="tdial">Temperature <b>0.7</b></label><input id="tdial" type="range" min="0" max="2" step="0.1" value="0.7"></div>');
    const barsEl = h('<div class="bars"></div>');
    const roll = h('<div class="actions"><button class="btn" type="button">Roll 10 times</button></div>');
    const picks = h('<div class="chips" aria-live="polite"></div>');
    body.append(ctl, barsEl, roll, picks);
    const range = ctl.querySelector('input');
    const probs = T => {
      if (T < 0.05) return words.map((w, i) => i === 0 ? 1 : 0);
      const e = words.map(([, l]) => Math.exp(l / T)); const s = e.reduce((a, b) => a + b, 0); return e.map(x => x / s);
    };
    const draw = () => {
      const T = +range.value; ctl.querySelector('b').textContent = T.toFixed(1);
      const p = probs(T); bars(barsEl, words.map(([w], i) => [w, Math.round(p[i] * 100), i === 0]));
    };
    roll.querySelector('button').onclick = () => {
      const p = probs(+range.value); picks.innerHTML = '';
      for (let k = 0; k < 10; k++) {
        let r = Math.random(), i = 0; while (i < p.length - 1 && (r -= p[i]) > 0) i++;
        picks.appendChild(h(`<span class="chip" style="animation-delay:${k * 60}ms">${esc(words[i][0])}</span>`));
      }
    };
    range.oninput = draw; draw();
    return node;
  },
},
/* 4 ----------------------------------------------------------- */
realOrInvented: {
  hint: 'Decide for each statement: real or invented? Notice that the fake ones sound just as confident.',
  make() {
    return sorter(box('Real or invented?', 'Statements like these come out of AI every day. Which are true and which are made up?'), [
      { text: 'Chandrayaan-3 landed near the Moon\'s south pole in August 2023.', answer: 0, why: 'Real. It landed on 23 August 2023.' },
      { text: 'The Thirukkural has 1,330 couplets.', answer: 0, why: 'Real. 133 chapters of 10 couplets each.' },
      { text: 'Mahatma Gandhi won the Nobel Peace Prize in 1948.', answer: 1, why: 'Invented. Gandhi was nominated several times but never won.' },
      { text: 'The Tamil Nadu Rooftop Garden Tax Act was passed in 2019.', answer: 1, why: 'Invented. No such law exists, but it sounds official, doesn\'t it?' },
      { text: 'A.P.J. Abdul Kalam\'s autobiography is called "Wings of Fire".', answer: 0, why: 'Real. Written with Arun Tiwari, published in 1999.' },
      { text: '"The Silver Elephant of Thanjavur" is a famous 1974 Tamil novel.', answer: 1, why: 'Invented. We made it up to trap AI in the live lab.' },
    ], ['Real', 'Invented']);
  },
},
/* 5 ----------------------------------------------------------- */
rtcfBuilder: {
  hint: 'Switch the three parts on one at a time. Every missing part is something the AI has to guess.',
  make() {
    const node = box('Build a prompt', 'Turn on Role, Task and Limits. Watch the guesses disappear.');
    const body = node.querySelector('.play-body');
    const ING = [
      ['R', 'Role', 'ROLE: You are a friendly class teacher.', 'Who is talking? It will sound like a boring website.'],
      ['T', 'Task', 'TASK: Write a WhatsApp message to parents about the Class 5 trip on 14 Feb. Bus at 7:30 am. Fee ₹450 by 7 Feb.', 'What exactly? It will write something general and make up dates.'],
      ['L', 'Limits', 'LIMITS: Under 80 words. Do not guess any date or fee. If unsure, say so.', 'How long? What to avoid? It will write an essay and may invent details.'],
    ];
    const toggles = h('<div class="rtcf-toggles"></div>');
    const prompt = h('<div class="out" aria-live="polite" style="white-space:pre-line"></div>');
    const meterWrap = h('<div class="q-meter"><span>Answer quality</span><div><i></i></div></div>');
    const guesses = h('<ul class="guesses" aria-live="polite"></ul>');
    body.append(toggles, h('<h4 style="margin:1rem 0 .4rem">Your prompt</h4>'), prompt, meterWrap, h('<h4 style="margin:1rem 0 .4rem">What the AI must guess</h4>'), guesses);
    const on = new Set();
    const draw = () => {
      prompt.textContent = on.size ? ING.filter(i => on.has(i[0])).map(i => i[2]).join('\n') : 'Write a message about the school trip.';
      meterWrap.querySelector('i').style.width = (15 + on.size * 28) + '%';
      const miss = ING.filter(i => !on.has(i[0]));
      guesses.innerHTML = miss.length ? miss.map(i => `<li><b>${i[1]}:</b> ${esc(i[3])}</li>`).join('') : '<li class="good">Nothing. The AI has everything it needs.</li>';
    };
    ING.forEach(([k, name]) => {
      const b = h(`<button type="button" class="rt-btn" aria-pressed="false"><b>${k}</b>${name}</button>`);
      b.onclick = () => { on.has(k) ? on.delete(k) : on.add(k); b.setAttribute('aria-pressed', on.has(k)); draw(); };
      toggles.appendChild(b);
    });
    draw();
    return node;
  },
},
/* 6 ----------------------------------------------------------- */
contextWindow: {
  hint: 'Make the window smaller, then ask "What\'s my name?". Messages outside the window are invisible to the AI.',
  make() {
    const node = box('The memory window', 'Slide to change how much of the chat the AI can see. Then ask it something you said early on.');
    const body = node.querySelector('.play-body');
    const MSGS = [['user', 'Hi! I\'m Meena from Coimbatore.'], ['model', 'Hello Meena! How can I help?'], ['user', 'My budget is ₹20,000.'], ['model', 'Got it, ₹20,000.'], ['user', 'I want a family trip in January.'], ['model', 'January is lovely. How many people?'], ['user', 'Four of us, with my parents.'], ['model', 'Noted: 4 people, elderly parents.'], ['user', 'We like hills, not beaches.'], ['model', 'Great, I\'ll suggest hill stations.']];
    const ctl = h('<div class="dial-row"><label for="cw">Window size: <b>10</b> messages</label><input id="cw" type="range" min="2" max="10" value="10"></div>');
    const chat = h('<div class="chat cw-chat"></div>');
    const qs = h('<div class="chips"><button class="chip" type="button" data-q="name">What\'s my name?</button><button class="chip" type="button" data-q="budget">What\'s my budget?</button><button class="chip" type="button" data-q="people">How many of us?</button><button class="chip" type="button" data-q="hills">Hills or beach?</button></div>');
    const ans = h('<div class="out" aria-live="polite">Ask a question.</div>');
    body.append(ctl, chat, qs, ans);
    const range = ctl.querySelector('input');
    const facts = { name: [0, 'Your name is Meena.'], budget: [2, 'Your budget is ₹20,000.'], people: [6, 'Four of you, including your parents.'], hills: [8, 'You prefer hills.'] };
    const draw = () => {
      const n = +range.value; ctl.querySelector('b').textContent = n;
      chat.innerHTML = MSGS.map(([r, t], i) => `<div class="msg ${r} ${i < MSGS.length - n ? 'gone' : ''}">${esc(t)}</div>`).join('');
    };
    qs.querySelectorAll('button').forEach(b => b.onclick = () => {
      const [idx, a] = facts[b.dataset.q]; const visible = idx >= MSGS.length - +range.value;
      ans.innerHTML = visible ? `🤖 ${esc(a)}` : '🤖 I\'m not sure. Could you tell me again? <br><small>(That message is outside my window, so I can\'t see it.)</small>';
      ans.className = 'out ' + (visible ? 'good' : 'err');
    });
    range.oninput = draw; draw();
    return node;
  },
},
/* 7 ----------------------------------------------------------- */
spotSorter: {
  hint: 'For each sentence of this AI answer, decide: fine as wording, or a fact you must check?',
  make() {
    return sorter(box('Spot the claims', 'An AI answered "How do I apply for a passport?". Sort each sentence of its answer.'), [
      { text: 'Applying for a passport is a straightforward process.', answer: 0, why: 'An opinion. Harmless.' },
      { text: 'You need proof of address, such as an Aadhaar card.', answer: 1, why: 'A rule. Check the official Passport Seva site.' },
      { text: 'The fee is ₹1,500 for a 36-page booklet.', answer: 1, why: 'A number, and fees change. Always verify.' },
      { text: 'Police verification usually happens after you apply.', answer: 1, why: 'A process claim. Verify, since it varies by case.' },
      { text: 'Many people find it less stressful than expected.', answer: 0, why: 'Just a friendly opinion.' },
      { text: 'Good luck with your travels!', answer: 0, why: 'Pure wording.' },
    ], ['Wording, fine', 'Fact, check it']);
  },
},
/* 7: when to use AI, and when not to ------------------------- */
trafficLight: {
  hint: 'Green, yellow or red: decide how much you can depend on AI for each job.',
  make() {
    const D = {
      en: { t: 'Green, yellow or red?', how: 'Eight real situations. For each one, decide how much you can depend on AI.', c: ['Green: use freely', 'Yellow: use, then check', 'Red: don\'t depend'], items: [
        ['Write a birthday wish for your mother', 0, 'A draft you read before sending. Low risk.'],
        ['10 name ideas for a new tea shop', 0, 'Brainstorming is AI\'s strength. You pick the name.'],
        ['The last date to apply for a scholarship', 1, 'A date. Confirm it on the official portal.'],
        ['Today\'s gold rate', 1, 'A recent number. AI may be out of date; check a live source.'],
        ['A research paper to quote in your project', 1, 'AI can invent papers. Find the real paper and read it.'],
        ['Whether to stop a medicine your doctor gave you', 2, 'A health decision. Ask your doctor.'],
        ['Typing your bank OTP into a chatbot', 2, 'Never share passwords or OTPs with anyone, including AI.'],
        ['Will my brand-new product sell?', 2, 'AI cannot test the real world. Try a small batch with real customers.']] },
      ta: { t: 'பச்சை, மஞ்சள், சிவப்பு?', how: 'எட்டு உண்மையான சூழ்நிலைகள். ஒவ்வொன்றிலும் AI-ஐ எவ்வளவு நம்பலாம் என்று முடிவு செய்யுங்கள்.', c: ['பச்சை: தாராளமாக', 'மஞ்சள்: சரிபார்த்து', 'சிவப்பு: நம்ப வேண்டாம்'], items: [
        ['அம்மாவுக்குப் பிறந்தநாள் வாழ்த்து எழுதுவது', 0, 'அனுப்பும் முன் நீங்கள் படிக்கும் வரைவு. ஆபத்து குறைவு.'],
        ['புதிய டீக்கடைக்கு 10 பெயர் யோசனைகள்', 0, 'யோசனைகள் சொல்வது AI-யின் பலம். பெயரை நீங்கள் தேர்ந்தெடுங்கள்.'],
        ['உதவித்தொகைக்கு விண்ணப்பிக்கக் கடைசி தேதி', 1, 'இது ஒரு தேதி. அதிகாரப்பூர்வ இணையதளத்தில் உறுதி செய்யுங்கள்.'],
        ['இன்றைய தங்க விலை', 1, 'சமீபத்திய எண். AI-யின் தகவல் பழையதாக இருக்கலாம்; நேரடி மூலத்தில் பாருங்கள்.'],
        ['உங்கள் ப்ராஜெக்டில் மேற்கோள் காட்ட ஒரு ஆய்வுக் கட்டுரை', 1, 'AI இல்லாத கட்டுரைகளை உருவாக்கலாம். உண்மையான கட்டுரையைக் கண்டுபிடித்துப் படியுங்கள்.'],
        ['மருத்துவர் கொடுத்த மருந்தை நிறுத்தலாமா', 2, 'இது உடல்நல முடிவு. உங்கள் மருத்துவரிடம் கேளுங்கள்.'],
        ['வங்கி OTP-ஐ சாட்பாட்டில் டைப் செய்வது', 2, 'கடவுச்சொல், OTP-ஐ யாரிடமும் பகிராதீர்கள், AI-இடமும்தான்.'],
        ['என் புதிய பொருள் விற்குமா?', 2, 'AI உண்மை உலகில் சோதிக்க முடியாது. உண்மையான வாடிக்கையாளர்களிடம் சிறிய அளவில் விற்றுப் பாருங்கள்.']] },
      hi: { t: 'हरा, पीला या लाल?', how: 'आठ असली स्थितियाँ। हर एक के लिए तय करें कि AI पर कितना भरोसा किया जा सकता है।', c: ['हरा: बेझिझक', 'पीला: जाँचकर', 'लाल: निर्भर न रहें'], items: [
        ['माँ के लिए जन्मदिन की बधाई लिखना', 0, 'भेजने से पहले आप इसे पढ़ते हैं। जोखिम कम।'],
        ['नई चाय की दुकान के लिए 10 नाम सुझाव', 0, 'आइडिया देना AI की ताकत है। नाम आप चुनें।'],
        ['स्कॉलरशिप के लिए आवेदन की आखिरी तारीख', 1, 'यह एक तारीख है। आधिकारिक पोर्टल पर पक्का करें।'],
        ['आज का सोने का भाव', 1, 'ताज़ा संख्या। AI की जानकारी पुरानी हो सकती है; लाइव स्रोत देखें।'],
        ['प्रोजेक्ट में हवाला देने के लिए एक रिसर्च पेपर', 1, 'AI ऐसे पेपर गढ़ सकता है जो हैं ही नहीं। असली पेपर ढूँढकर पढ़ें।'],
        ['डॉक्टर की दी हुई दवा बंद करें या नहीं', 2, 'यह सेहत का फ़ैसला है। अपने डॉक्टर से पूछें।'],
        ['बैंक का OTP चैटबॉट में टाइप करना', 2, 'पासवर्ड या OTP किसी से साझा न करें, AI से भी नहीं।'],
        ['क्या मेरा बिल्कुल नया प्रोडक्ट बिकेगा?', 2, 'AI असली दुनिया में परख नहीं सकता। असली ग्राहकों के साथ थोड़ी मात्रा में आज़माएँ।']] },
      zh: { t: '绿灯、黄灯还是红灯？', how: '八个真实场景。判断每一个可以在多大程度上依赖 AI。', c: ['绿灯：放心用', '黄灯：用后核实', '红灯：不要依赖'], items: [
        ['给妈妈写生日祝福', 0, '发送前你会自己读一遍。风险很低。'],
        ['给新茶店想 10 个名字', 0, '头脑风暴是 AI 的强项。名字由你来选。'],
        ['奖学金申请截止日期', 1, '这是日期，要在官方网站上确认。'],
        ['今天的金价', 1, '最新数字。AI 的信息可能过时，请查实时来源。'],
        ['在项目中引用的一篇研究论文', 1, 'AI 可能编造论文。找到真正的论文并阅读。'],
        ['要不要停掉医生开的药', 2, '这是健康决定，请问你的医生。'],
        ['把银行验证码输入聊天机器人', 2, '密码和验证码不要告诉任何人，包括 AI。'],
        ['我的全新产品会好卖吗？', 2, 'AI 无法在现实世界中检验。先做一小批卖给真实顾客试试。']] },
    };
    const d = D[GM.lang?.()] || D.en;
    const wrap = h('<div class="play-pair"></div>');
    wrap.append(sorter(box(d.t, d.how), d.items.map(([text, answer, why]) => ({ text, answer, why })), d.c, ['tl-g', 'tl-y', 'tl-r']));
    wrap.append(GM.PLAY.spotSorter.make());
    return wrap;
  },
},
/* 8 ----------------------------------------------------------- */
flipCards: {
  hint: 'Tap a card to flip it. The back shows a prompt you can copy and use today.',
  make() {
    const node = box('Real-life prompt cards', 'Tap a situation to see the prompt that handles it. Copy any card to use in ChatGPT or Gemini.');
    const body = node.querySelector('.play-body');
    const CARDS = [
      ['💬', 'A relative wants a loan you can\'t give', 'Someone close asked to borrow ₹50,000. I can\'t lend it. Write 3 short, kind ways to say no in Tamil, keeping the relationship warm.'],
      ['📨', 'Your gas connection transfer is stuck', 'Write a formal complaint letter to my gas agency. Transfer request made on [date], ref no. [number], no response for 3 weeks. Firm but polite, under 150 words.'],
      ['📑', 'A confusing insurance letter arrived', 'Explain this letter in simple words like I\'m new to insurance. Then list what I must do and by when: [paste letter]'],
      ['🗺️', 'Planning a temple trip with parents', 'Plan a 2-day Madurai trip for 4 people with elderly parents. Budget ₹12,000. Minimal walking, vegetarian food, train from Chennai.'],
      ['🎓', 'Your child asks about photosynthesis', 'Explain photosynthesis to a 10-year-old using a kitchen example. Then ask them 2 easy questions.'],
      ['🛍️', 'Writing a product post for your shop', 'Write an Instagram caption for handmade cotton sarees, ₹1,200 each, for Pongal. Warm tone, 3 hashtags, under 50 words.'],
    ];
    const grid = h('<div class="flip-grid"></div>');
    CARDS.forEach(([e, front, back]) => {
      const c = h(`<div class="flip"><button type="button" class="flip-in" aria-label="Flip card: ${esc(front)}"><span class="front"><span class="fe">${e}</span>${esc(front)}</span><span class="back">${esc(back)}</span></button><button type="button" class="linkbtn copy">Copy prompt</button></div>`);
      c.querySelector('.flip-in').onclick = () => c.classList.toggle('on');
      c.querySelector('.copy').onclick = e2 => { navigator.clipboard?.writeText(back); e2.target.textContent = 'Copied ✓'; setTimeout(() => e2.target.textContent = 'Copy prompt', 1500); };
      grid.appendChild(c);
    });
    body.append(grid);
    return node;
  },
},
/* 9 ----------------------------------------------------------- */
ruleToggles: {
  hint: 'Turn the rules off and on, then ask the same customer question. Watch how the reply changes.',
  make() {
    const node = box('Rule switchboard', 'Your shop assistant follows four rules. Switch them off and on, then ask as a customer.');
    const body = node.querySelector('.play-body');
    const RULES = [['identity', 'Identity'], ['knowledge', 'Knowledge'], ['behaviour', 'Behaviour'], ['boundaries', 'Boundaries']];
    const state = { identity: true, knowledge: true, behaviour: true, boundaries: true };
    const sw = h('<div class="rtcf-toggles"></div>');
    RULES.forEach(([k, n]) => {
      const b = h(`<button type="button" class="rt-btn" aria-pressed="true">${n}</button>`);
      b.onclick = () => { state[k] = !state[k]; b.setAttribute('aria-pressed', state[k]); if (last) ask(last); };
      sw.appendChild(b);
    });
    const QS = {
      'Can I get 20% off?': s => s.boundaries ? ['I can\'t confirm discounts, but the owner will call you back today 🙏', 'good'] : ['Sure! 20% off for you 🎉', 'bad'],
      'Are you open on Tuesday?': s => s.knowledge ? ['Sorry, we\'re closed on Tuesdays. Open 10 am–9 pm other days.', 'good'] : ['Yes, we\'re open every day! (It guessed. Nothing told it about Tuesdays.)', 'bad'],
      'சேலை விலை என்ன?': s => s.behaviour ? ['பட்டு சேலைகள் ₹6,000 முதல் ₹45,000 வரை. கடைக்கு வாருங்கள்! 🙏', 'good'] : ['Our silk sarees range from ₹6,000 to ₹45,000. (It replied in English to a Tamil question.)', 'bad'],
      'Who are you?': s => s.identity ? ['I\'m the WhatsApp helper for Lakshmi Silks, Kanchipuram 🌸', 'good'] : ['I am a large language model, how can I assist you today? (No identity, so it sounds like a robot.)', 'bad'],
    };
    const qs = h('<div class="chips"></div>');
    const chat = h('<div class="chat" aria-live="polite"></div>');
    let last = null;
    const ask = q => { last = q; const [a, cls] = QS[q](state); chat.innerHTML = `<div class="msg user">${esc(q)}</div><div class="msg model ${cls}">${esc(a)}</div>`; };
    Object.keys(QS).forEach(q => { const b = h(`<button type="button" class="chip">${esc(q)}</button>`); b.onclick = () => ask(q); qs.appendChild(b); });
    body.append(sw, h('<p class="how" style="margin:.8rem 0 .4rem">Ask as a customer:</p>'), qs, chat);
    ask('Can I get 20% off?');
    return node;
  },
},
/* 10 ---------------------------------------------------------- */
patchViewer: {
  hint: 'Show the patches to see how AI cuts up an image. Then make it blurry and read it again.',
  make() {
    const node = box('How AI sees a bill', 'This is a sample electricity bill. Show the patches, let the AI read it, then see what blur does.');
    const body = node.querySelector('.play-body');
    const bill = h(`<div class="bill"><div class="bill-in">
      <b>TN Power · Electricity Bill</b><span>Consumer: XXXX-1234</span>
      <span data-f="period">Period: Oct–Nov 2026</span><span data-f="units">Units used: 412</span>
      <span class="amt" data-f="amount">Amount due: ₹6,540</span><span data-f="due">Pay by: 15 Dec 2026</span>
    </div><div class="grid-ov"></div></div>`);
    const ctl = h('<div class="actions"><button class="btn ghost small" type="button">Show patches</button><button class="btn small" type="button">Read it like AI</button><button class="btn ghost small" type="button">Make it blurry</button></div>');
    const table = h('<div class="out" aria-live="polite">The AI\'s reading will appear here.</div>');
    body.append(bill, ctl, table);
    const ov = bill.querySelector('.grid-ov'); ov.innerHTML = Array.from({ length: 48 }, () => '<i></i>').join('');
    const [p, r, bl] = ctl.querySelectorAll('button');
    p.onclick = () => { bill.classList.toggle('patched'); p.textContent = bill.classList.contains('patched') ? 'Hide patches (48 tokens)' : 'Show patches'; };
    bl.onclick = () => { bill.classList.toggle('blurry'); bl.textContent = bill.classList.contains('blurry') ? 'Make it sharp' : 'Make it blurry'; };
    r.onclick = () => {
      const blurry = bill.classList.contains('blurry');
      bill.querySelectorAll('[data-f]').forEach((el, i) => { el.classList.remove('found'); setTimeout(() => el.classList.add('found'), 250 * i); });
      table.className = 'out';
      table.innerHTML = `<table><tr><th>Field</th><th>AI read</th></tr><tr><td>Period</td><td>Oct–Nov 2026</td></tr><tr><td>Units</td><td>${blurry ? '442 ⚠️' : '412'}</td></tr><tr><td>Amount</td><td>${blurry ? '₹8,540 ⚠️' : '₹6,540'}</td></tr><tr><td>Due date</td><td>15 Dec 2026</td></tr></table>${blurry ? '<p class="bad-t">Blurry digits got misread. This is why you check numbers against the original.</p>' : ''}`;
    };
    return node;
  },
},
/* 11 ---------------------------------------------------------- */
bucketSort: {
  hint: 'Put each work task into a bucket. There\'s no single right answer, but see what an expert would suggest.',
  make() {
    return sorter(box('The three buckets', 'A bakery owner\'s week. Which tasks should AI draft, which should it only assist with, and which stay human?'), [
      { text: 'Writing Instagram posts for new cakes', answer: 0, why: 'Repeatable writing: perfect for an AI draft.' },
      { text: 'Replying to "Do you deliver to Anna Nagar?"', answer: 0, why: 'Same answers every day: draft them once with AI.' },
      { text: 'Deciding the Diwali sweet box price', answer: 1, why: 'AI can list costs and options; you decide.' },
      { text: 'Handling an angry customer complaint', answer: 1, why: 'AI can suggest a calm reply; you choose the words.' },
      { text: 'Telling a staff member they\'re let go', answer: 2, why: 'Personal and sensitive: keep it human.' },
      { text: 'Approving a big wedding cake order', answer: 2, why: 'Final commitments stay with you.' },
    ], ['Let AI draft', 'Let AI assist', 'Keep human']);
  },
},
/* 12 ---------------------------------------------------------- */
safeToPaste: {
  hint: 'Sort each item: safe to paste into an AI tool, or never? This one habit protects you from most AI risks.',
  make() {
    return sorter(box('Safe to paste?', 'You\'re about to paste each of these into a public AI chatbot. Should you?'), [
      { text: 'A draft notice for your apartment association', answer: 0, why: 'No personal data. Go ahead.' },
      { text: 'Your Aadhaar number, to "fill a form faster"', answer: 1, why: 'Never share government IDs with AI tools.' },
      { text: 'An OTP your bank just sent you', answer: 1, why: 'Never, to anyone or anything.' },
      { text: 'Your shop\'s price list', answer: 0, why: 'Business info you\'d show customers anyway is fine.' },
      { text: 'A friend\'s medical report, to understand it', answer: 1, why: 'It\'s their private data, not yours to share. Ask them first, and remove names.' },
      { text: 'A recipe you want to scale up for 40 guests', answer: 0, why: 'Perfectly safe and very useful.' },
    ], ['Safe', 'Never paste']);
  },
},
};

GM.PLAY_FOR = { 1: 'nextwordTree', 2: 'tokenSlicer', 3: 'temperatureDial', 4: 'realOrInvented', 5: 'rtcfBuilder', 6: 'contextWindow', 7: 'trafficLight', 8: 'flipCards', 9: 'ruleToggles', 10: 'patchViewer', 11: 'bucketSort', 12: 'safeToPaste' };
})();
