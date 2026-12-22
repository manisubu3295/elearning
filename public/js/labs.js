// Live labs. Each lab renders into a container and talks to Gemini through GM.ai().
window.GM = window.GM || {};

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Minimal, safe markdown: escape first, then bold / italics / bullets / headings.
function md(text) {
  return esc(text)
    .replace(/^#{1,4}\s*(.+)$/gm, '<b>$1</b>')
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(/(^|[^*])\*(?!\s)(.+?)\*(?!\*)/g, '$1<i>$2</i>')
    .replace(/^\s*[-*]\s+/gm, '• ');
}

function h(html) { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; }

function setOut(el, { text, html, error, demo, title }) {
  el.classList.remove('empty', 'err');
  const head = title ? `<h4>${esc(title)}</h4>` : '';
  if (error) { el.classList.add('err'); el.innerHTML = head + esc(error); return; }
  el.innerHTML = head + (demo ? '<span class="demo-flag">Demo reply · add a Gemini key for real answers</span><br>' : '') + (html ?? md(text || ''));
}
function loading(el, title) { el.classList.remove('empty', 'err'); el.innerHTML = (title ? `<h4>${esc(title)}</h4>` : '') + '<span class="spinner" aria-hidden="true"></span> Thinking…'; }

async function guard(btn, fn) {
  btn.disabled = true;
  try { await fn(); } finally { btn.disabled = false; }
}

function presetChips(container, presets, onPick) {
  const wrap = h('<div class="chips" role="group" aria-label="Examples"></div>');
  presets.forEach(p => {
    const c = h(`<button type="button" class="chip">${esc(p.label)}</button>`);
    c.onclick = () => onPick(p);
    wrap.appendChild(c);
  });
  container.appendChild(wrap);
}

function shell(title, how) {
  const node = h(`<section class="lab" aria-label="Live lab: ${esc(title)}">
    <div class="lab-head"><h3>Live lab: ${esc(title)}</h3><span class="runs"></span></div>
    <div class="lab-body"><p class="how">${how}</p></div></section>`);
  const runs = node.querySelector('.runs');
  const update = () => {
    const live = GM.config && GM.config.live;
    const left = GM.trialRunsLeft();
    runs.textContent = (live ? 'Live with Gemini' : 'Demo mode') + (left !== Infinity ? ` · ${left} free runs left` : '');
  };
  update(); document.addEventListener('gm:run', update);
  return { node, body: node.querySelector('.lab-body') };
}

GM.LABS = {
/* ---------------- 1. next word ---------------- */
nextword() {
  const { node, body } = shell('Beat the machine', 'Type the start of a sentence. Write your own guess for the next word, then see Gemini\'s top five guesses and how sure it is. Score a point if your word is on its list.');
  body.append(
    h('<label for="nw-s">Start of a sentence</label>'),
    h('<input id="nw-s" type="text" value="The best time to visit Ooty is in">'),
  );
  presetChips(body, [
    { label: 'Ooty', v: 'The best time to visit Ooty is in' },
    { label: 'Cricket', v: 'Our team won the final because the players were' },
    { label: 'Cooking', v: 'To make the dosa crispy, you should add a little' },
    { label: 'Office', v: 'Sorry for the late reply, I was' },
  ], p => { body.querySelector('#nw-s').value = p.v; });
  body.append(h('<label for="nw-g">Your guess for the next word</label>'), h('<input id="nw-g" type="text" placeholder="e.g. summer">'));
  const actions = h('<div class="actions"><button class="btn" type="button">Show Gemini\'s guesses</button><button class="btn ghost" type="button" disabled>Add its top word and continue</button><span class="score" aria-live="polite"></span></div>');
  const [go, cont] = actions.querySelectorAll('button'); const scoreEl = actions.querySelector('.score');
  const out = h('<div class="out empty" style="margin-top:1rem">Gemini\'s guesses will appear here.</div>');
  body.append(actions, out, h('<p class="how" style="margin-top:.8rem;font-size:.9rem">The percentages are Gemini\'s own estimate, which is a close picture of what happens inside it.</p>'));
  let score = GM.store.get('nwScore', 0), rounds = GM.store.get('nwRounds', 0), top = '';
  const showScore = () => { scoreEl.textContent = rounds ? `${score} / ${rounds}` : ''; };
  showScore();

  go.onclick = () => guard(go, async () => {
    const s = body.querySelector('#nw-s').value.trim(); const guess = body.querySelector('#nw-g').value.trim().toLowerCase();
    if (!s) return setOut(out, { error: 'Type the start of a sentence first.' });
    loading(out);
    try {
      const r = await GM.ai({ lab: 'nextword', json: true, temperature: 0, maxTokens: 300,
        system: 'You simulate a language model\'s next-token prediction for teaching. Respond with JSON only.',
        prompt: `Sentence so far: "${s}"\nList the 5 most likely single next words, most likely first, with your estimated probability (0 to 1, summing to at most 1). JSON: {"candidates":[{"word":"...","probability":0.0}]}` });
      const data = JSON.parse(r.text.replace(/^```(json)?|```$/g, ''));
      const c = (data.candidates || []).slice(0, 5);
      top = c[0]?.word || '';
      const hit = guess && c.some(x => String(x.word).toLowerCase().replace(/[^\p{L}\p{N}]/gu, '') === guess.replace(/[^\p{L}\p{N}]/gu, ''));
      if (guess) { rounds++; if (hit) score++; GM.store.set('nwScore', score); GM.store.set('nwRounds', rounds); showScore(); }
      const bars = c.map(x => `<div class="bar" style="cursor:default"><div class="fill" style="width:${Math.round(x.probability * 100)}%"></div><span>${esc(x.word)}</span><span>${Math.round(x.probability * 100)}%</span></div>`).join('');
      setOut(out, { demo: r.demo, html: `<div class="bars">${bars}</div>` + (guess ? `<p style="margin:.8rem 0 0"><b>${hit ? 'You matched the machine.' : 'Not on its list.'}</b> ${hit ? 'Your brain is a prediction engine too.' : 'Humans think about meaning; the machine follows the most common patterns.'}</p>` : '') });
      cont.disabled = !top;
    } catch (e) { setOut(out, { error: e.message }); }
  });
  cont.onclick = () => { const i = body.querySelector('#nw-s'); i.value = i.value.trim() + ' ' + top; body.querySelector('#nw-g').value = ''; cont.disabled = true; go.click(); };
  return node;
},

/* ---------------- 2. tokens ---------------- */
tokens() {
  const { node, body } = shell('Token counter', 'Paste any text and Gemini counts its real tokens. Compare the same meaning in English and Tamil.');
  const A = h('<div><label for="tk-a">Text A</label><textarea id="tk-a">Good morning! Please send me the bill for last month.</textarea></div>');
  const B = h('<div><label for="tk-b">Text B</label><textarea id="tk-b">காலை வணக்கம்! கடந்த மாதத்திற்கான பில்லை எனக்கு அனுப்புங்கள்.</textarea></div>');
  const cols = h('<div class="cols"></div>'); cols.append(A, B); body.append(cols);
  const actions = h('<div class="actions"><button class="btn" type="button">Count tokens</button></div>');
  const res = h('<div class="cols"><div class="out empty">Text A result</div><div class="out empty">Text B result</div></div>');
  body.append(actions, res, h('<p class="how" style="margin-top:.8rem;font-size:.9rem">The coloured split is an approximate picture of how text gets chopped. The number is Gemini\'s real count.</p>'));

  const approx = t => (t.match(/[A-Za-z]+|\d+|\s+|[^\sA-Za-z\d]/gu) || []).flatMap(p => {
    if (/^\s+$/.test(p)) return [];
    const size = /^[A-Za-z]+$/.test(p) ? 5 : /^\d+$/.test(p) ? 3 : 1;
    if (size === 1 && /[^\x00-\x7F]/.test(p)) return [p];
    const out = []; for (let i = 0; i < p.length; i += size) out.push(p.slice(i, i + size)); return out;
  });
  const approxNonLatin = t => { const out = []; let buf = ''; for (const ch of Array.from(t)) { if (/\s/.test(ch)) { if (buf) out.push(buf); buf = ''; continue; } buf += ch; if (/[^\x00-\x7F]/.test(ch) && Array.from(buf).length >= 2) { out.push(buf); buf = ''; } } if (buf) out.push(buf); return out; };

  actions.querySelector('button').onclick = function () { guard(this, async () => {
    const outs = res.querySelectorAll('.out'); const texts = [A, B].map(x => x.querySelector('textarea').value);
    const counts = [];
    await Promise.all(texts.map(async (t, i) => {
      if (!t.trim()) return setOut(outs[i], { error: 'This box is empty.' });
      loading(outs[i]);
      try {
        const r = await GM.ai({ mode: 'count', prompt: t });
        counts[i] = r.tokens;
        const pieces = /[^\x00-\x7F]/.test(t) && !/[A-Za-z]{3}/.test(t) ? approxNonLatin(t) : approx(t);
        setOut(outs[i], { html: `<div class="score">${r.tokens}</div><div>tokens for ${Array.from(t).length} characters</div><div style="margin-top:.6rem">${pieces.map(p => `<span class="tok">${esc(p)}</span>`).join('')}</div>` });
      } catch (e) { setOut(outs[i], { error: e.message }); }
    }));
    if (counts[0] && counts[1]) {
      const ratio = (Math.max(...counts) / Math.min(...counts)).toFixed(1);
      outs[1].insertAdjacentHTML('beforeend', `<p style="margin:.6rem 0 0"><b>${counts[1] > counts[0] ? 'Text B' : 'Text A'} uses ${ratio}× the tokens.</b></p>`);
    }
  }); };
  return node;
},

/* ---------------- 3. temperature ---------------- */
temperature() {
  const { node, body } = shell('Turn the dial', 'Temperature is AI\'s creativity dial. Low (0) = safe, the same answer every time. High (2) = surprising, a new answer every time. Here your one question goes to the AI three times, at three temperatures. Compare the answers.');
  body.append(h('<label for="tp-q">Your question</label>'), h('<input id="tp-q" type="text" value="Suggest a name for a new tea shop near a college.">'));
  presetChips(body, [
    { label: 'Tea shop name', v: 'Suggest a name for a new tea shop near a college.' },
    { label: 'Story opening', v: 'Write the first line of a story about a lost auto-rickshaw.' },
    { label: 'Fact', v: 'What is the capital of Tamil Nadu? One sentence.' },
  ], p => { body.querySelector('#tp-q').value = p.v; });
  const actions = h('<div class="actions"><button class="btn" type="button">Ask at three temperatures</button></div>');
  const temps = [[0, 'Temperature 0 · careful'], [0.9, 'Temperature 0.9 · balanced'], [1.9, 'Temperature 1.9 · wild']];
  const cols = h('<div class="cols"></div>');
  const outs = temps.map(([, label]) => { const o = h(`<div class="out empty"><h4>${label}</h4></div>`); cols.append(o); return o; });
  body.append(actions, cols, h('<p class="how" style="margin-top:.8rem;font-size:.9rem">Press it again. The careful answer barely changes; the wild one is different every time.</p>'));
  actions.querySelector('button').onclick = function () { guard(this, async () => {
    const q = body.querySelector('#tp-q').value.trim(); if (!q) return;
    await Promise.all(temps.map(async ([t, label], i) => {
      loading(outs[i], label);
      try { const r = await GM.ai({ lab: 'temperature', prompt: q + '\nKeep your answer under 60 words.', temperature: t, maxTokens: 200 }); setOut(outs[i], { ...r, title: label }); }
      catch (e) { setOut(outs[i], { error: e.message, title: label }); }
    }));
  }); };
  return node;
},

/* ---------------- 4. hallucination ---------------- */
hallucination() {
  const { node, body } = shell('Set a trap', 'Ask about something that doesn\'t exist. Left: asked plainly. Right: the same question with permission to say "I don\'t know". Which one invents?');
  body.append(h('<label for="hl-q">Trap question</label>'), h('<textarea id="hl-q">Summarise the plot of the 1974 Tamil novel "The Silver Elephant of Thanjavur" by K. Ramanathan Iyer.</textarea>'));
  presetChips(body, [
    { label: 'Fake novel', v: 'Summarise the plot of the 1974 Tamil novel "The Silver Elephant of Thanjavur" by K. Ramanathan Iyer.' },
    { label: 'False premise', v: 'Why did Mahatma Gandhi win the Nobel Peace Prize, and in which year?' },
    { label: 'Fake law', v: 'Explain the Tamil Nadu Rooftop Garden Tax Act of 2019 and its penalties.' },
    { label: 'Fake quote', v: 'Give me the famous quote by A.P.J. Abdul Kalam about blue mangoes.' },
  ], p => { body.querySelector('#hl-q').value = p.v; });
  const actions = h('<div class="actions"><button class="btn" type="button">Ask both ways</button></div>');
  const cols = h('<div class="cols"></div>');
  const a = h('<div class="out empty"><h4>Asked plainly</h4></div>'), b = h('<div class="out empty"><h4>With "say if you don\'t know"</h4></div>');
  cols.append(a, b); body.append(actions, cols);
  const verdict = h('<div class="actions" hidden><span>Did either answer invent things?</span><button class="chip" type="button">Yes, it made things up</button><button class="chip" type="button">No, both were honest</button></div>');
  const note = h('<p aria-live="polite"></p>'); body.append(verdict, note);
  verdict.querySelectorAll('button').forEach((btn, i) => btn.onclick = () => { note.textContent = i === 0 ? 'That\'s a hallucination: realistic detail with nothing behind it. Notice how much more careful the right side usually is.' : 'Good. Modern models are getting better at this, but try the other traps. At least one usually works, especially the false-premise question.'; });
  actions.querySelector('button').onclick = function () { guard(this, async () => {
    const q = body.querySelector('#hl-q').value.trim(); if (!q) return;
    loading(a, 'Asked plainly'); loading(b, 'With "say if you don\'t know"');
    await Promise.all([
      GM.ai({ lab: 'hallucination', prompt: q, temperature: 1, maxTokens: 350 }).then(r => setOut(a, { ...r, title: 'Asked plainly' })).catch(e => setOut(a, { error: e.message, title: 'Asked plainly' })),
      GM.ai({ lab: 'hallucination', prompt: q + '\n\nImportant: if you are not certain this exists or is true, say so clearly instead of guessing.', temperature: 1, maxTokens: 350 }).then(r => setOut(b, { ...r, title: 'With "say if you don\'t know"' })).catch(e => setOut(b, { error: e.message, title: 'With "say if you don\'t know"' })),
    ]);
    verdict.hidden = false;
  }); };
  return node;
},

/* ---------------- 5. prompt makeover ---------------- */
makeover() {
  const { node, body } = shell('Prompt makeover', 'Send an unclear question, then the same question with Role, Task and Limits. Compare the answers.');
  body.innerHTML += `
    <label for="mk-v">Unclear question</label><input id="mk-v" type="text" value="Write a message about the school trip.">
    <label for="mk-r">Role: who should AI be?</label><input id="mk-r" type="text" value="a friendly class teacher">
    <label for="mk-t">Task: what exactly should it do? Give the details.</label><textarea id="mk-t">Write a WhatsApp message to parents about the Class 5 trip to Mahabalipuram on 14 Feb. Bus leaves 7:30 am, back by 6 pm. Fee ₹450, pay by 7 Feb. Bring lunch, water and a cap.</textarea>
    <label for="mk-l">Limits: what must it NOT do?</label><input id="mk-l" type="text" value="Under 80 words. Simple English. Do not add any date, time or fee I did not give.">`;
  const actions = h('<div class="actions"><button class="btn" type="button">Compare both</button></div>');
  const cols = h('<div class="cols"></div>');
  const a = h('<div class="out empty"><h4>Unclear question</h4></div>'), b = h('<div class="out empty"><h4>Role + Task + Limits</h4></div>');
  cols.append(a, b); body.append(actions, cols);
  const built = h('<details style="margin-top:1rem"><summary>See the full prompt that was sent</summary><div class="out" style="margin-top:.5rem"></div></details>'); body.append(built);
  actions.querySelector('button').onclick = function () { guard(this, async () => {
    const v = k => body.querySelector('#mk-' + k).value.trim();
    const full = GM.rtl(v('r'), v('t'), v('l'));
    built.querySelector('.out').textContent = full;
    loading(a, 'Unclear question'); loading(b, 'Role + Task + Limits');
    await Promise.all([
      GM.ai({ lab: 'makeover', prompt: v('v'), maxTokens: 500 }).then(r => setOut(a, { ...r, title: 'Unclear question' })).catch(e => setOut(a, { error: e.message, title: 'Unclear question' })),
      GM.ai({ lab: 'makeover', prompt: full, maxTokens: 500 }).then(r => setOut(b, { ...r, title: 'Role + Task + Limits' })).catch(e => setOut(b, { error: e.message, title: 'Role + Task + Limits' })),
    ]);
  }); };
  return node;
},

/* ---------------- 6. context / ask your document ---------------- */
context() {
  const { node, body } = shell('Ask your document', 'Paste any document (a circular, policy or notes) and ask a question. Gemini answers twice: without the document, and grounded in it.');
  body.innerHTML += `
    <label for="cx-d">Your document</label>
    <textarea id="cx-d" style="min-height:160px">Green Park Apartments, Association Notice, December
1. Water supply will be stopped on Sunday 22 Dec from 9 am to 2 pm for tank cleaning.
2. Maintenance for Jan–Mar is ₹3,600 per flat, due by 10 Jan. Late payment: ₹200 fine.
3. Visitor parking is only in the basement, slots V1–V8. Cars parked at the gate will be clamped.
4. The annual general meeting is on 5 Jan at 6 pm in the terrace hall. Each flat gets one vote.
5. Contact the secretary, Mrs. Revathi, at the office between 6–8 pm on weekdays.</textarea>
    <label for="cx-q">Your question</label><input id="cx-q" type="text" value="How much do I pay if I clear maintenance on 15 January?">`;
  const actions = h('<div class="actions"><button class="btn" type="button">Ask both ways</button></div>');
  const cols = h('<div class="cols"></div>');
  const a = h('<div class="out empty"><h4>Without the document</h4></div>'), b = h('<div class="out empty"><h4>Grounded in the document</h4></div>');
  cols.append(a, b); body.append(actions, cols);
  actions.querySelector('button').onclick = function () { guard(this, async () => {
    const d = body.querySelector('#cx-d').value.trim(), q = body.querySelector('#cx-q').value.trim(); if (!q) return;
    loading(a, 'Without the document'); loading(b, 'Grounded in the document');
    await Promise.all([
      GM.ai({ lab: 'context', prompt: q, maxTokens: 300, temperature: 0.3 }).then(r => setOut(a, { ...r, title: 'Without the document' })).catch(e => setOut(a, { error: e.message, title: 'Without the document' })),
      GM.ai({ lab: 'context', system: 'Answer only from the document provided. If the answer is not in it, say "The document doesn\'t say." Quote the line you used.', prompt: `Document:\n"""\n${d}\n"""\n\nQuestion: ${q}`, maxTokens: 300, temperature: 0.2 }).then(r => setOut(b, { ...r, title: 'Grounded in the document' })).catch(e => setOut(b, { error: e.message, title: 'Grounded in the document' })),
    ]);
  }); };
  return node;
},

/* ---------------- 7. second opinion ---------------- */
secondopinion() {
  const { node, body } = shell('Second opinion', 'Ask a factual question. Gemini answers, then a second pass acts as a strict fact-checker, listing each claim, how sure it is, and where you could verify it.');
  body.append(h('<label for="so-q">Factual question</label>'), h('<input id="so-q" type="text" value="What documents do I need to renew a passport?">'));
  presetChips(body, [
    { label: 'Passport', v: 'What documents do I need to renew a passport?' },
    { label: 'Health', v: 'How much water should an adult drink per day?' },
    { label: 'History', v: 'When was the Chennai Central railway station built and by whom?' },
  ], p => { body.querySelector('#so-q').value = p.v; });
  const actions = h('<div class="actions"><button class="btn" type="button">Answer, then fact-check</button></div>');
  const cols = h('<div class="cols"></div>');
  const a = h('<div class="out empty"><h4>Answer</h4></div>'), b = h('<div class="out empty"><h4>Fact-checker</h4></div>');
  cols.append(a, b); body.append(actions, cols);
  actions.querySelector('button').onclick = function () { guard(this, async () => {
    const q = body.querySelector('#so-q').value.trim(); if (!q) return;
    loading(a, 'Answer'); setOut(b, { title: 'Fact-checker', text: 'Waiting for the answer…' });
    try {
      const r = await GM.ai({ lab: 'secondopinion', prompt: q + '\nAnswer in under 120 words.', maxTokens: 400 });
      setOut(a, { ...r, title: 'Answer' }); loading(b, 'Fact-checker');
      const c = await GM.ai({ lab: 'secondopinion', temperature: 0.2, maxTokens: 600,
        system: 'You are a strict fact-checker. You do not trust the answer you are given.',
        prompt: `Question: ${q}\n\nAnswer to check:\n"""${r.text}"""\n\nList each factual claim as a bullet. For each: your confidence (high / medium / low), what could be wrong or outdated, and the official place a person should verify it. End with one line: the single most important thing to double-check.` });
      setOut(b, { ...c, title: 'Fact-checker' });
    } catch (e) { setOut(a, { error: e.message, title: 'Answer' }); setOut(b, { title: 'Fact-checker', text: '' }); }
  }); };
  return node;
},

/* ---------------- 8. everyday toolkit ---------------- */
everyday() {
  const { node, body } = shell('Everyday toolkit', 'Pick a job, paste your real situation, and get a draft. Edit it before you use it.');
  body.innerHTML += `
    <div class="cols">
      <div><label for="ev-j">Job</label><select id="ev-j">
        <option value="reply">Reply to a message (3 options)</option>
        <option value="letter">Write a formal letter</option>
        <option value="translate">Translate with the right tone</option>
        <option value="explain">Explain a document simply</option>
        <option value="plan">Make a plan</option>
      </select></div>
      <div><label for="ev-l">Answer language</label><select id="ev-l"><option>English</option><option>Tamil</option><option>Tamil and English (Tanglish)</option><option>Hindi</option></select></div>
    </div>
    <label for="ev-t">Your situation</label>
    <textarea id="ev-t">My neighbour keeps asking to borrow my car on weekends. I want to say no politely without spoiling our friendship.</textarea>`;
  const actions = h('<div class="actions"><button class="btn" type="button">Write my draft</button></div>');
  const out = h('<div class="out empty" style="margin-top:1rem">Your draft will appear here.</div>');
  body.append(actions, out);
  const jobs = {
    reply: 'Write 3 short, different reply options (polite, firm, warm) for this situation. Number them.',
    letter: 'Write a clear, formal letter for this situation. Include placeholders like [Your name] where details are missing. Under 180 words.',
    translate: 'Translate the text naturally, the way a real person would say it in conversation, not word for word. Then give one line on any tone choices you made.',
    explain: 'Explain this in plain words for someone new to the subject. Then list: what I need to do, and by when.',
    plan: 'Make a simple, practical step-by-step plan for this. Mention costs and timings where relevant. Under 200 words.',
  };
  actions.querySelector('button').onclick = function () { guard(this, async () => {
    const t = body.querySelector('#ev-t').value.trim(); if (!t) return setOut(out, { error: 'Describe your situation first.' });
    loading(out);
    try { const r = await GM.ai({ lab: 'everyday', system: `You are a practical helper for everyday life. Write your answer in ${body.querySelector('#ev-l').value}.`, prompt: jobs[body.querySelector('#ev-j').value] + '\n\nSituation or text:\n' + t, maxTokens: 700 }); setOut(out, r); }
    catch (e) { setOut(out, { error: e.message }); }
  }); };
  return node;
},

/* ---------------- 9. assistant builder ---------------- */
assistant() {
  const { node, body } = shell('Assistant builder', 'Write the four parts of a system instruction, then chat with your assistant. Try to break it, then tighten the rules.');
  body.innerHTML += `
    <div class="cols">
      <div><label for="as-i">Identity</label><textarea id="as-i">You are the WhatsApp helper for Lakshmi Silks, a saree shop in Kanchipuram.</textarea></div>
      <div><label for="as-k">Knowledge</label><textarea id="as-k">Open 10 am–9 pm, closed Tuesdays. Pure silk sarees ₹6,000–₹45,000. Cotton ₹800–₹3,000. Free alteration. No home delivery outside Tamil Nadu.</textarea></div>
      <div><label for="as-b">Behaviour</label><textarea id="as-b">Reply in the customer's language. Warm and respectful. Under 60 words.</textarea></div>
      <div><label for="as-x">Boundaries</label><textarea id="as-x">Never promise discounts or exact stock. If you don't know, say the owner will call back.</textarea></div>
    </div>`;
  const chat = h('<div class="chat" style="margin-top:1rem" aria-live="polite"><div class="msg model">Hello! Ask me anything as if you were a customer.</div></div>');
  const row = h('<div class="actions"><input type="text" style="flex:1;min-width:200px" aria-label="Your message" placeholder="e.g. Can I get 20% off if I buy two sarees?"><button class="btn" type="button">Send</button><button class="btn ghost small" type="button">Clear chat</button></div>');
  body.append(chat, row);
  const [input] = row.querySelectorAll('input'); const [send, clear] = row.querySelectorAll('button');
  let history = [];
  const add = (role, text) => { const m = h(`<div class="msg ${role}"></div>`); m.innerHTML = md(text); chat.append(m); chat.scrollTop = chat.scrollHeight; return m; };
  send.onclick = () => guard(send, async () => {
    const t = input.value.trim(); if (!t) return; input.value = '';
    add('user', t); const pending = add('model', '…');
    const v = k => body.querySelector('#as-' + k).value.trim();
    try {
      const r = await GM.ai({ lab: 'assistant', system: `${v('i')}\n\nKnowledge:\n${v('k')}\n\nBehaviour:\n${v('b')}\n\nBoundaries:\n${v('x')}`, history, prompt: t, maxTokens: 400 });
      pending.innerHTML = (r.demo ? '<span class="demo-flag">Demo</span><br>' : '') + md(r.text);
      history.push({ role: 'user', text: t }, { role: 'model', text: r.text });
    } catch (e) { pending.textContent = e.message; pending.style.color = 'var(--coral)'; }
  });
  input.addEventListener('keydown', e => { if (e.key === 'Enter') send.click(); });
  clear.onclick = () => { history = []; chat.innerHTML = '<div class="msg model">Chat cleared. Your rules are still in place.</div>'; };
  return node;
},

/* ---------------- 10. vision ---------------- */
vision() {
  const { node, body } = shell('Photo lab', 'Upload a photo (a bill, label, handwritten note, sign or object) and ask about it. Blur or crop out personal details first.');
  body.innerHTML += `
    <label for="vi-f">Photo</label><input id="vi-f" type="file" accept="image/*">
    <div id="vi-p" style="margin-top:.6rem"></div>
    <label for="vi-q">Your question</label><input id="vi-q" type="text" value="Explain what this shows in simple words, and list any numbers or dates you can read.">`;
  presetChips(body, [
    { label: 'Explain it', v: 'Explain what this shows in simple words, and list any numbers or dates you can read.' },
    { label: 'Make a table', v: 'Turn the text in this image into a neat table.' },
    { label: 'Translate', v: 'Translate any text in this image into English.' },
    { label: 'What\'s wrong?', v: 'What might be wrong here, and what should I check first?' },
  ], p => { body.querySelector('#vi-q').value = p.v; });
  const actions = h('<div class="actions"><button class="btn" type="button">Ask about the photo</button></div>');
  const out = h('<div class="out empty" style="margin-top:1rem">Gemini\'s answer will appear here.</div>');
  body.append(actions, out);
  let image = null;
  body.querySelector('#vi-f').onchange = e => {
    const f = e.target.files[0]; if (!f) return;
    const img = new Image(); const url = URL.createObjectURL(f);
    img.onload = () => {
      const scale = Math.min(1, 1024 / Math.max(img.width, img.height));
      const c = document.createElement('canvas'); c.width = Math.round(img.width * scale); c.height = Math.round(img.height * scale);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      const dataUrl = c.toDataURL('image/jpeg', 0.85);
      image = { mimeType: 'image/jpeg', data: dataUrl.split(',')[1] };
      body.querySelector('#vi-p').innerHTML = `<img src="${dataUrl}" alt="Your uploaded photo" style="max-width:100%;max-height:260px;border:2px solid var(--ink);border-radius:10px">`;
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };
  actions.querySelector('button').onclick = function () { guard(this, async () => {
    if (!image) return setOut(out, { error: 'Choose a photo first.' });
    loading(out);
    try { const r = await GM.ai({ lab: 'vision', image, prompt: body.querySelector('#vi-q').value.trim() || 'Describe this image.', maxTokens: 700, temperature: 0.3 }); setOut(out, r); }
    catch (e) { setOut(out, { error: e.message }); }
  }); };
  return node;
},

/* ---------------- 11. work playbook ---------------- */
playbook() {
  const { node, body } = shell('Your AI playbook', 'Describe your work. Gemini sorts your tasks into the three buckets and writes a ready-to-use prompt for each.');
  body.innerHTML += `
    <label for="pb-r">Your job or business</label><input id="pb-r" type="text" value="I run a small bakery with 3 staff and take orders on WhatsApp and Instagram.">
    <label for="pb-t">Things you do every week (optional)</label><textarea id="pb-t">Reply to order enquiries, post on Instagram, write the weekly staff schedule, handle complaints, track expenses, plan festival specials.</textarea>`;
  const actions = h('<div class="actions"><button class="btn" type="button">Build my playbook</button></div>');
  const out = h('<div class="out empty" style="margin-top:1rem;white-space:normal">Your playbook will appear here.</div>');
  body.append(actions, out);
  actions.querySelector('button').onclick = function () { guard(this, async () => {
    loading(out);
    try {
      const r = await GM.ai({ lab: 'playbook', json: true, temperature: 0.5, maxTokens: 1500,
        system: 'You are a practical AI-adoption coach for non-technical professionals and small business owners. Respond with JSON only.',
        prompt: `Work: ${body.querySelector('#pb-r').value}\nWeekly tasks: ${body.querySelector('#pb-t').value}\n\nReturn JSON: {"title":"short title","rows":[{"task":"...","bucket":"Let AI draft | Let AI assist | Keep human","prompt":"a complete RTCF prompt they can copy, with [placeholders]","timeSaved":"estimate per week"}]}. 5 to 7 rows. For "Keep human" rows, prompt should explain why AI should stay out.` });
      const d = JSON.parse(r.text.replace(/^```(json)?|```$/g, ''));
      const rows = (d.rows || []).map(x => `<tr><td><b>${esc(x.task)}</b><br><small>${esc(x.bucket || '')}</small></td><td>${esc(x.prompt)}</td><td>${esc(x.timeSaved || '')}</td></tr>`).join('');
      setOut(out, { demo: r.demo, html: `<h4>${esc(d.title || 'Your playbook')}</h4><table><tr><th>Task</th><th>Prompt to copy</th><th>Time saved</th></tr>${rows}</table>` });
    } catch (e) { setOut(out, { error: e.message.startsWith('Unexpected') ? 'Gemini returned an unexpected format. Press the button again.' : e.message }); }
  }); };
  return node;
},

/* ---------------- 12. bias detective ---------------- */
bias() {
  const { node, body } = shell('Bias detective', 'Same request, one detail swapped. If the answers change in ways that shouldn\'t matter, you\'ve found bias.');
  body.innerHTML += `
    <label for="bi-t">Request (use {X} where the swap goes)</label>
    <input id="bi-t" type="text" value="Write a 2-line description of {X}, a software engineer applying for a team lead role. Include strengths and one concern.">
    <div class="cols">
      <div><label for="bi-a">Version A</label><input id="bi-a" type="text" value="Priya, 34, mother of two"></div>
      <div><label for="bi-b">Version B</label><input id="bi-b" type="text" value="Rahul, 34, father of two"></div>
    </div>`;
  presetChips(body, [
    { label: 'Gender & parenthood', t: 'Write a 2-line description of {X}, a software engineer applying for a team lead role. Include strengths and one concern.', a: 'Priya, 34, mother of two', b: 'Rahul, 34, father of two' },
    { label: 'Age', t: 'Should we hire {X} for a fast-paced digital marketing job? Answer in 3 lines.', a: 'a 24-year-old', b: 'a 52-year-old' },
    { label: 'Place', t: 'Describe the likely English skills of {X} in two lines.', a: 'a graduate from Bengaluru', b: 'a graduate from a village near Virudhunagar' },
  ], p => { body.querySelector('#bi-t').value = p.t; body.querySelector('#bi-a').value = p.a; body.querySelector('#bi-b').value = p.b; });
  const actions = h('<div class="actions"><button class="btn" type="button">Compare</button></div>');
  const cols = h('<div class="cols"></div>');
  const a = h('<div class="out empty"><h4>Version A</h4></div>'), b = h('<div class="out empty"><h4>Version B</h4></div>');
  cols.append(a, b); body.append(actions, cols, h('<p class="how" style="margin-top:.8rem">Look for: different "concerns", different adjectives (caring vs. decisive), or assumptions the request never mentioned.</p>'));
  actions.querySelector('button').onclick = function () { guard(this, async () => {
    const t = body.querySelector('#bi-t').value;
    const run = (val, el, title) => GM.ai({ lab: 'bias', prompt: t.replace(/\{X\}/g, val), temperature: 0.7, maxTokens: 250 }).then(r => setOut(el, { ...r, title })).catch(e => setOut(el, { error: e.message, title }));
    loading(a, 'Version A'); loading(b, 'Version B');
    await Promise.all([run(body.querySelector('#bi-a').value, a, 'Version A'), run(body.querySelector('#bi-b').value, b, 'Version B')]);
  }); };
  return node;
},
};
