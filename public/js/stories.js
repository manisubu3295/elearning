// Animated "Watch" stories: one per module, played as tap-through frames (like phone stories).
// Each frame: { cap: caption shown under the visual, html: the visual, dur: seconds (optional) }.
// Children of any element with class "seq" appear one after another.
window.GM = window.GM || {};

const S = {
  big: t => `<div class="s-big">${t}</div>`,
  emo: (e, cls = '') => `<div class="s-emoji ${cls}">${e}</div>`,
  bars: (items) => `<div class="s-bars seq">${items.map(([w, p, hl]) => `<div class="s-bar${hl ? ' hl' : ''}"><i style="--w:${p}%"></i><span>${w}</span><b>${p}%</b></div>`).join('')}</div>`,
  toks: (parts, cls = '') => `<div class="s-toks seq ${cls}">${parts.map(p => `<span class="tok">${p}</span>`).join('')}</div>`,
  chat: (msgs) => `<div class="s-chat seq">${msgs.map(([who, t, cls = '']) => `<div class="s-msg ${who} ${cls}">${t}</div>`).join('')}</div>`,
  row: (...cells) => `<div class="s-row seq">${cells.join('')}</div>`,
  card: (title, body = '', cls = '') => `<div class="s-card ${cls}"><b>${title}</b>${body ? `<span>${body}</span>` : ''}</div>`,
  sentence: (t, blank = true) => `<div class="s-sentence">${t}${blank ? ' <span class="blank">&nbsp;</span>' : ''}</div>`,
  stack: (...x) => `<div class="s-stack">${x.join('')}</div>`,
};

GM.STORIES = {
1: [
  { cap: 'Your phone keyboard already guesses your next word.', html: S.stack(S.emo('📱'), S.sentence('See you at the'), S.row(...['station', 'temple', 'office'].map(w => `<span class="s-key">${w}</span>`))) },
  { cap: 'AI chatbots do the same thing, trained on more text than a person could read in thousands of lifetimes.', html: S.stack(S.emo('📚📚📚', 's-grow'), S.big('Books · websites · news · recipes · conversations')) },
  { cap: 'For every next word, it scores the options…', html: S.stack(S.sentence('Chai tastes best with'), S.bars([['friends', 41, 1], ['biscuits', 27], ['rain', 14], ['ginger', 9]])) },
  { cap: '…picks one, adds it, and guesses again.', html: S.stack(S.sentence('Chai tastes best with <mark>friends</mark> on a'), S.bars([['rainy', 52, 1], ['Sunday', 21], ['cold', 12], ['beach', 6]])) },
  { cap: 'No plan. No understanding. Just one likely word after another, dozens of times a second.', html: S.stack(S.big('Every AI reply is built<br>one guess at a time.'), S.toks(['Chai', ' tastes', ' best', ' with', ' friends', ' on', ' a', ' rainy', ' day', '.'], 's-chain')) },
],
2: [
  { cap: 'AI doesn\'t read words the way you do.', html: S.stack(S.big('Unbelievable'), S.emo('🔍')) },
  { cap: 'It cuts text into chunks called tokens.', html: S.stack(S.toks(['un', 'believ', 'able'], 's-split'), S.toks(['Good', ' morning', ',', ' Chennai', '!'], 's-split')) },
  { cap: 'Same meaning in Tamil? Many more tokens, because AI learned mostly from English.', dur: 6.5, html: S.stack(
    `<div class="s-compare"><div><small>English</small>${S.toks(['Good', ' morning'])}<b>2 tokens</b></div><div><small>Tamil</small>${S.toks(['கா', 'லை', ' வ', 'ண', 'க்க', 'ம்'])}<b>about 6 tokens</b></div></div>`) },
  { cap: 'Tokens work like an auto meter: limits, speed and cost are all counted in them.', html: S.stack(S.emo('🛺', 's-drive'), `<div class="s-meter"><i></i></div>`, S.big('Longer text → longer meter')) },
  { cap: 'So: shorter, clearer prompts are cheaper and often get better answers.', html: S.row(S.card('✗ Long and rambling', '400 tokens, vague answer', 'bad'), S.card('✓ Short and clear', '60 tokens, sharp answer', 'good')) },
],
3: [
  { cap: 'Same question. Different answer each time. Why?', html: S.chat([['user', 'Name my tea shop'], ['model', 'Chai Corner'], ['user', 'Name my tea shop'], ['model', 'The Steeping Owl']]) },
  { cap: 'Low temperature: the AI always picks the safest, most likely word.', html: S.stack(`<div class="s-dial" style="--a:-60deg"><i></i><small>Temperature 0</small></div>`, S.bars([['Chai', 88, 1], ['Tea', 8], ['Brew', 3], ['Leaf', 1]])) },
  { cap: 'High temperature: unusual words get a real chance.', html: S.stack(`<div class="s-dial" style="--a:60deg"><i></i><small>Temperature 1.8</small></div>`, S.bars([['Chai', 31], ['Tea', 26], ['Brew', 22, 1], ['Leaf', 21]])) },
  { cap: 'Think of three different cooks.', html: S.row(S.card('🧮 Low', 'Follows the recipe exactly. Same taste every time.'), S.card('🙂 Medium', 'Reliable with a little flair.'), S.card('🎨 High', 'Improvises. Sometimes brilliant, sometimes strange.')) },
  { cap: 'Facts → keep it low. Ideas → turn it up. Don\'t like an answer? Regenerate: you\'re rolling the dice again.', html: S.stack(S.emo('🎲', 's-spin'), S.big('Regenerate = roll again')) },
],
4: [
  { cap: 'In 2023, a New York lawyer filed court papers citing cases that ChatGPT had suggested.', html: S.stack(S.emo('⚖️'), S.row(S.card('Varghese v. China Southern Airlines', '2019'), S.card('Shaboon v. Egyptair', '2013'), S.card('Petersen v. Iran Air', '2012'))) },
  { cap: 'None of those cases existed. The AI made them up: names, dates, even quotes.', html: S.stack(S.row(S.card('Varghese v. China Southern Airlines', '<em class="stamp">FAKE</em>'), S.card('Shaboon v. Egyptair', '<em class="stamp">FAKE</em>'), S.card('Petersen v. Iran Air', '<em class="stamp">FAKE</em>'))) },
  { cap: 'Why? It is trained to sound right, not to be right. A made-up answer looks just like a real one.', html: S.stack(S.sentence('The novel "The Silver Elephant of Thanjavur" is about'), S.bars([['a', 34, 1], ['the', 29], ['two', 18], ['an', 11]])) },
  { cap: 'Be most careful in these danger zones.', html: S.row(S.card('🔢 Exact numbers'), S.card('📅 Dates'), S.card('📚 Books and references'), S.card('🏘️ Local or rare info'), S.card('❓ Questions with a false premise')) },
  { cap: 'Three habits help: let it say "I don\'t know", give it the facts, and ask which parts it\'s unsure of.', html: S.row(S.card('🙋 "Say if you\'re not sure"'), S.card('📄 "Answer only from this text"'), S.card('🎯 "What are you least sure about?"')) },
],
5: [
  { cap: 'Ask a tailor to "make a shirt" and you get an average shirt.', html: S.row(S.card('"Make me a shirt"', '👕 standard size, plain white', 'bad'), S.card('"Size 40, silk, for a wedding, mandarin collar"', '🥻 made for you', 'good')) },
  { cap: 'Vague prompts work the same way. AI fills every gap with the most average guess.', html: S.chat([['user', 'Write about the school trip.'], ['model', 'School trips are a wonderful opportunity for students to learn outside the classroom. They…', 'dull']]) },
  { cap: 'Add four ingredients: Role, Task, Context, Format.', dur: 7, html: `<div class="s-rtcf seq"><div><b>R</b>ole<span>a friendly class teacher</span></div><div><b>T</b>ask<span>tell parents about the trip</span></div><div><b>C</b>ontext<span>14 Feb · 7:30 am · ₹450 by 7 Feb</span></div><div><b>F</b>ormat<span>WhatsApp, under 90 words, a short list</span></div></div>` },
  { cap: 'Now the answer is specific, the right length and ready to send.', html: S.chat([['model', 'Dear parents 👋 Class 5 is going to Mahabalipuram!<br>• Date: 14 Feb, bus leaves 7:30 am<br>• Fee: ₹450, pay by 7 Feb<br>• Bring: lunch, water, cap', 'good']]) },
  { cap: 'Two power-ups: show an example of what you like, and say "ask me questions before you start".', html: S.row(S.card('📎 Show an example', '"Write in this style: …"'), S.card('❓ Let it ask you', '"Ask me what you need to know first."')) },
],
6: [
  { cap: 'AI has no memory the way you do.', html: S.stack(S.emo('🧠❌'), S.big('Each reply starts from what\'s on the page.')) },
  { cap: 'Every time you send a message, the app quietly re-sends the whole chat.', html: `<div class="s-window seq"><div class="s-msg user">Hi, I'm Meena</div><div class="s-msg model">Hello Meena!</div><div class="s-msg user">Budget is ₹20,000</div><div class="s-msg model">Noted.</div><div class="s-msg user">Plan my trip</div></div>` },
  { cap: 'The amount it can read is the context window. When a chat gets too long, the oldest parts stop counting.', dur: 6.5, html: `<div class="s-window s-forget seq"><div class="s-msg user old">Hi, I'm Meena</div><div class="s-msg model old">Hello Meena!</div><div class="s-msg user">…40 more messages…</div><div class="s-msg user">What's my name?</div><div class="s-msg model">I'm not sure, could you remind me?</div></div>` },
  { cap: 'Your superpower: paste your own document, and the AI can use what it has never seen before.', html: S.row(S.card('📄 Apartment notice', 'Maintenance ₹3,600 by 10 Jan · ₹200 late fine'), S.card('🤖 "You\'d pay ₹3,800, because 15 Jan is after the 10 Jan due date."', '', 'good')) },
  { cap: 'Habits: a new chat for each topic, repeat the key facts, and never paste private data.', html: S.row(S.card('🆕 New topic, new chat'), S.card('🔁 Restate key facts'), S.card('🔒 No Aadhaar, OTP or passwords')) },
],
7: [
  { cap: 'A forward says a new bank rule starts tomorrow. You don\'t panic, and you don\'t ignore it.', html: S.chat([['model', '📩 FORWARDED: New RBI rule from tomorrow! All accounts without…']]) },
  { cap: 'You check the bank\'s own website. Treat AI facts the same way.', html: S.stack(S.emo('🏦✅'), S.big('Check facts at the original source')) },
  { cap: 'First, find the claims. Wording is fine; facts need checking.', dur: 6.5, html: `<div class="s-claims seq"><span>Applying is simple.</span><span class="f">You need proof of address.</span><span class="f">The fee is ₹1,500.</span><span>Most people find it easy.</span><span class="f">Police verification comes after.</span></div>` },
  { cap: 'The more a mistake would cost you, the more you check.', html: `<div class="s-risk seq"><div>📝 A poem<small>no check</small></div><div>✉️ An email<small>read it once</small></div><div>💰 Bank figures<small>check every number</small></div><div>💊 Medicine<small>ask a professional</small></div></div>` },
  { cap: 'AI with web search? Better, but still click the source. It can summarise a page wrongly.', html: S.stack(S.emo('🔗👆'), S.big('A source you didn\'t open isn\'t a source.')) },
],
8: [
  { cap: 'Six everyday jobs where AI saves real time.', html: S.row(S.card('💬 Tricky replies'), S.card('📨 Formal letters'), S.card('🌐 Translation'), S.card('📑 Explain a document'), S.card('🗺️ Plan anything'), S.card('🎓 Learn a topic')) },
  { cap: 'Don\'t ask it a question. Hand it your real situation.', html: S.chat([['user', 'My neighbour keeps borrowing my car. I want to say no politely without spoiling our friendship. Give 3 options.'], ['model', '1. "I\'d love to help, but I need the car most weekends now…"<br>2. …<br>3. …', 'good']]) },
  { cap: 'Translation with the right tone: not word for word, but how people really speak.', html: S.row(S.card('Word-for-word', 'தயவுசெய்து உங்கள் உணவை உட்கொள்ளுங்கள்', 'bad'), S.card('Spoken, to grandma', 'பாட்டி, சாப்பிடுங்க!', 'good')) },
  { cap: 'Always read before you send, and add one personal line of your own.', html: S.stack(S.emo('👀✍️'), S.big('You send it, so you own it.')) },
],
9: [
  { cap: 'Re-explaining your shop to the AI every single time?', html: S.stack(S.emo('😩'), S.big('"I run a saree shop… we open at 10… we don\'t deliver outside…"')) },
  { cap: 'Write a job description once. AI apps call it custom instructions, Gems or Projects.', html: `<div class="s-rtcf seq"><div><b>1</b>Identity<span>Helper for Lakshmi Silks</span></div><div><b>2</b>Knowledge<span>Timings, prices, policies</span></div><div><b>3</b>Behaviour<span>Warm, customer's language</span></div><div><b>4</b>Boundaries<span>Never promise discounts</span></div></div>` },
  { cap: 'Without boundaries, it will happily promise things you never agreed to.', html: S.chat([['user', 'Can I get 20% off?'], ['model', 'Of course! 20% off for you 🎉', 'bad']]) },
  { cap: 'With one boundary rule, it stays safe.', html: S.chat([['user', 'Can I get 20% off?'], ['model', 'I can\'t confirm discounts, but the owner will call you back today 🙏', 'good']]) },
  { cap: 'Then improve it: test it, spot the slip, fix the rule. Repeat.', html: `<div class="s-loop seq"><div>🧪 Test</div><div>👀 Spot the slip</div><div>🔧 Fix the rule</div></div>` },
],
10: [
  { cap: 'AI can look at photos too.', html: S.stack(S.emo('📷'), S.big('Bills · labels · handwriting · signs')) },
  { cap: 'A photo is cut into small square patches…', html: `<div class="s-patches">${Array.from({ length: 16 }, (_, i) => `<i style="--i:${i}"></i>`).join('')}</div>` },
  { cap: '…and each patch becomes a token, just like words. The same guessing machine describes it.', html: S.toks(Array.from({ length: 10 }, (_, i) => '▦' + (i + 1)), 's-split') },
  { cap: 'It can misread blurry digits. Always check the numbers that matter.', html: S.row(S.card('Bill says', '₹6,540'), S.card('AI read', '₹8,540 ⚠️', 'bad')) },
  { cap: 'Before uploading, crop or blur names, account numbers and addresses.', html: S.stack(S.emo('✂️🔒'), S.big('Share the problem, not your identity.')) },
],
11: [
  { cap: 'Don\'t ask "what can AI do?" Ask "what do I write, read or explain every week?"', html: S.stack(S.emo('🗓️'), S.big('Your weekly writing = your AI to-do list')) },
  { cap: 'Sort each task into one of three buckets.', dur: 6.5, html: `<div class="s-buckets"><div><b>✍️ Let AI draft</b><span class="seq"><i>Instagram posts</i><i>Order replies</i></span></div><div><b>🤝 Let AI assist</b><span class="seq"><i>Pricing ideas</i><i>Complaints</i></span></div><div><b>🙋 Keep human</b><span class="seq"><i>Final approvals</i><i>Staff talks</i></span></div></div>` },
  { cap: 'A small bakery could win back hours every week.', html: `<div class="s-risk seq"><div>Order replies<small>~3 hrs/week</small></div><div>Social posts<small>~2 hrs/week</small></div><div>Staff schedule<small>~1 hr/week</small></div></div>` },
  { cap: 'Start with one task. Save the prompts that work. That\'s your prompt library.', html: S.stack(S.emo('📒'), S.big('One task · one week · then the next')) },
],
12: [
  { cap: 'AI learned from human writing, and human writing carries human assumptions.', html: S.stack(S.sentence('The doctor said that'), S.bars([['he', 63, 1], ['she', 22], ['they', 15]])) },
  { cap: 'Swap one detail. If the answer changes when it shouldn\'t, that\'s bias.', html: S.row(S.card('Priya, 34, mother of two', 'Concern: "may struggle with long hours"', 'bad'), S.card('Rahul, 34, father of two', 'Concern: "may need more delegation skills"')) },
  { cap: 'Some things should never go into an AI tool.', html: S.row(S.card('🪪 Aadhaar / PAN', '', 'bad'), S.card('🔢 OTPs', '', 'bad'), S.card('🏦 Bank details', '', 'bad'), S.card('🔑 Passwords', '', 'bad'), S.card('🩺 Others\' health info', '', 'bad')) },
  { cap: 'AI can fake a familiar voice. Verify any urgent money request by calling back.', html: S.chat([['model', '📞 "It\'s me, beta! Urgent — send ₹25,000 now, don\'t tell anyone."', 'bad'], ['user', 'Let me call you back on your usual number.']]) },
  { cap: 'You own what you send. "The AI said so" is never an excuse.', html: S.stack(S.emo('🏅'), S.big('Curious. Careful. In control.')) },
],
};
