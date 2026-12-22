// Course content. Each module: text (HTML), one live lab, a short quiz.
// "[[LAB]]" inside body marks where the lab is inserted.
window.GM = window.GM || {};

GM.STAGES = [
  { id: 1, name: 'Understand it' },
  { id: 2, name: 'Use it well' },
  { id: 3, name: 'Make it yours' },
];

GM.MODULES = [
/* ---------------------------------------------------------------- 1 */
{
  id: 1, stage: 1, minutes: 15, lab: 'nextword',
  title: 'The guessing machine',
  summary: 'What AI really does when it "answers" you.',
  body: `
<p>Imagine a friend who has read nearly every book, website, news article and recipe ever written, but who has never stepped outside, tasted food or met a person. Ask them anything and they'll give you a fluent, confident reply. Not because they <em>know</em>, but because they've seen how sentences like yours usually continue.</p>
<p>That friend is a <b>large language model</b>: the engine inside ChatGPT, Gemini, Claude and almost every AI assistant you'll meet.</p>

<div class="bigidea">An AI chatbot does one thing: it looks at all the words so far and guesses the most likely next word. Then it does it again. And again.</div>

<h2>How one reply gets made</h2>
<ol>
  <li>You type: <i>"Suggest a name for my bakery."</i></li>
  <li>The AI looks at your words and scores every possible next word. "Sure" might get 40%, "Here" 25%, "Of" 10%…</li>
  <li>It picks one, adds it to the text, and repeats. Hundreds of times, in a few seconds.</li>
</ol>
<p>There's no plan for the whole paragraph, no lookup in a database of facts and no understanding of what a bakery smells like. Just patterns, at an enormous scale.</p>

<div class="analogy"><b>Everyday version.</b> Your phone keyboard suggests the next word as you type a WhatsApp message. A chatbot is the same idea, trained on billions of pages instead of your messages, and allowed to keep going on its own.</div>

<h2>Why this matters to you</h2>
<ul>
  <li><b>It's brilliant at language</b>: writing, rewording, summarising, translating. Those are all pattern tasks.</li>
  <li><b>It can be fluently wrong</b>: a guess that sounds right isn't the same as a fact. (Module 4.)</li>
  <li><b>Your words steer every guess</b>: change your question and you change the odds of every word that follows. That's the whole secret of good prompting. (Module 5.)</li>
</ul>

[[LAB]]

<h2>Where "learning" comes in</h2>
<p>Before you ever use it, the model is <b>trained</b>: shown huge amounts of text with words hidden, asked to guess them, and nudged every time it's wrong. After trillions of these tiny corrections, its guesses become uncannily good. Then people rate its answers to teach it to be helpful and polite. That's the "training" you hear about in the news.</p>
<p>Once training ends, the model's knowledge is frozen. It doesn't learn from your chat unless the company builds that in separately.</p>`,
  quiz: [
    { q: 'When a chatbot writes a reply, what is it actually doing?', opts: ['Searching the internet for the answer', 'Predicting one likely next word at a time', 'Copying a stored answer from a database'], a: 1, why: 'Every reply is built word by word from predictions.' },
    { q: 'Why can AI give a confident answer that is wrong?', opts: ['It is lying on purpose', 'A likely-sounding sentence is not the same as a true one', 'Its internet connection was slow'], a: 1, why: 'It optimises for what sounds likely, not for what is verified.' },
    { q: 'What changes the AI\'s guesses the most?', opts: ['The words you give it', 'How fast you type', 'The time of day'], a: 0, why: 'Your prompt is the starting text every guess builds on.' },
  ],
},
/* ---------------------------------------------------------------- 2 */
{
  id: 2, stage: 1, minutes: 15, lab: 'tokens',
  title: 'How AI reads',
  summary: 'Tokens: the pieces AI breaks your words into.',
  body: `
<p>AI doesn't read letters or whole words. It reads <b>tokens</b>: chunks of text, usually a word or part of a word. "Unbelievable" might become <mark>un</mark><mark>believ</mark><mark>able</mark>. A space, a comma, an emoji can each be a token.</p>

<div class="bigidea">Everything about AI is measured in tokens: how much it can read at once, how fast it replies, and how much it costs the company running it.</div>

<h2>Why should a non-technical person care?</h2>
<ul>
  <li><b>Limits.</b> Free AI plans limit how much you can paste in. That limit is in tokens, not pages.</li>
  <li><b>Cost.</b> Businesses using AI pay per token. A longer prompt costs more.</li>
  <li><b>Languages are not equal.</b> Most AI was trained mostly on English, so English words are packed efficiently. Tamil, Hindi and many other non-English scripts often break into many more tokens for the same meaning. The same message can "cost" three or four times more, and the AI may handle it slightly less smoothly.</li>
</ul>

<div class="analogy"><b>Everyday version.</b> Think of tokens as auto-rickshaw meter units. The same distance in a city the driver knows well is cheap. In an unfamiliar area, the meter runs longer for the same trip.</div>

[[LAB]]

<h2>Rules of thumb</h2>
<table>
  <tr><th>Text</th><th>Roughly</th></tr>
  <tr><td>1 English word</td><td>1 to 1.5 tokens</td></tr>
  <tr><td>1 page of English (~500 words)</td><td>~650 tokens</td></tr>
  <tr><td>Same page in Tamil</td><td>often 2–4× more</td></tr>
</table>
<p>You don't need to count tokens day to day. Just remember: <b>shorter, clearer prompts are cheaper and often better</b>, and if a very long document gets a weak answer, the AI may be at the edge of what it can hold.</p>`,
  quiz: [
    { q: 'What is a token?', opts: ['A password for the AI', 'A chunk of text the AI reads, often part of a word', 'A payment coin'], a: 1, why: 'Tokens are the units AI reads and writes in.' },
    { q: 'Why can a Tamil message use more tokens than the same message in English?', opts: ['Tamil is a longer language', 'Most AI learned mainly from English, so other scripts split into more pieces', 'AI charges more for some languages on purpose'], a: 1, why: 'Token splitting is learned from training data, which is mostly English.' },
  ],
},
/* ---------------------------------------------------------------- 3 */
{
  id: 3, stage: 1, minutes: 12, lab: 'temperature',
  title: 'The creativity dial',
  summary: 'Temperature: why the same question gets different answers.',
  body: `
<p>Ask an AI the same question twice and you may get two different answers. That's not a bug. Remember the next-word bars from module 1? The AI doesn't always pick the top word. A setting called <b>temperature</b> decides how adventurous it is.</p>

<div class="bigidea">Low temperature: always pick the safest, most likely word. High temperature: sometimes pick less likely words. That means more creative, and more chaotic.</div>

<table>
  <tr><th>Temperature</th><th>Behaves like</th><th>Good for</th></tr>
  <tr><td>Low (0–0.3)</td><td>A careful accountant</td><td>Facts, maths, forms, summaries</td></tr>
  <tr><td>Medium (0.7)</td><td>A helpful colleague</td><td>Most everyday writing</td></tr>
  <tr><td>High (1.3+)</td><td>A poet after three coffees</td><td>Brainstorming names, stories, wild ideas</td></tr>
</table>

<div class="analogy"><b>Everyday version.</b> A biryani recipe followed exactly gives the same taste every time: low temperature. A cook who improvises gives you a new dish each time, sometimes amazing, sometimes strange: high temperature.</div>

[[LAB]]

<h2>Using this without a dial</h2>
<p>Apps like ChatGPT don't show you a temperature knob, but you can still steer it in words:</p>
<ul>
  <li>For facts: <i>"Be precise. Give only the most standard answer."</i></li>
  <li>For ideas: <i>"Give me 10 unusual, surprising options. Don't repeat common ones."</i></li>
  <li>If you don't like an answer, <b>regenerate it</b>. You're simply rolling the dice again.</li>
</ul>`,
  quiz: [
    { q: 'You want AI to fill out a form accurately. Which temperature?', opts: ['Low', 'High', 'It does not matter'], a: 0, why: 'Low temperature keeps it on the most likely, predictable path.' },
    { q: 'You asked twice and got two different answers. What happened?', opts: ['The AI is broken', 'It picked different words from its likely options', 'Someone changed the AI between your questions'], a: 1, why: 'At normal temperatures, the AI samples among likely words.' },
  ],
},
/* ---------------------------------------------------------------- 4 */
{
  id: 4, stage: 1, minutes: 15, lab: 'hallucination',
  title: 'Confident and wrong',
  summary: 'Hallucinations: why AI invents things, and how to catch it.',
  body: `
<p>In 2023 a lawyer in New York submitted court papers citing six legal cases that ChatGPT had suggested. None of them existed. The AI had generated realistic case names, dates and quotes, because that's what legal citations <em>look like</em>.</p>
<p>This is called a <b>hallucination</b>: a fluent, confident answer that isn't true.</p>

<div class="bigidea">AI is trained to sound right, not to be right. When it doesn't know, its default is to guess, and the guess looks just like a fact.</div>

<h2>When hallucinations are most likely</h2>
<ul>
  <li><b>Specific details</b>: exact numbers, dates, quotes, phone numbers, references, prices.</li>
  <li><b>Rare or local topics</b>: a small-town shop, a regional law, a recent event.</li>
  <li><b>Things that don't exist</b>: ask about a made-up book and it will often describe it happily.</li>
  <li><b>Questions with a false premise</b>: "Why did Gandhi win the Nobel Prize?" (he didn't).</li>
</ul>

<div class="warn"><b>Never trust AI alone for</b> medicine doses, legal deadlines, financial figures or anything you'd be embarrassed to get wrong. Use it to draft and explain, then check the facts that matter. (Module 7 gives you a full checking routine.)</div>

[[LAB]]

<h2>Three habits that cut hallucinations</h2>
<ol>
  <li><b>Give it permission to not know:</b> <i>"If you're not sure, say 'I don't know'."</i></li>
  <li><b>Give it the facts:</b> paste the source and say <i>"Answer only from this text."</i></li>
  <li><b>Ask for its confidence:</b> <i>"Which parts of this answer are you least sure about?"</i></li>
</ol>`,
  quiz: [
    { q: 'An AI gives you a book title, author and year. What should you assume?', opts: ['It is definitely real', 'It may be invented; check before using it', 'AI never makes up books'], a: 1, why: 'Specific references are a classic hallucination zone.' },
    { q: 'Which instruction helps reduce hallucinations?', opts: ['"Be as creative as possible"', '"If you are not sure, say you don\'t know"', '"Answer in one word"'], a: 1, why: 'Giving it an honest way out reduces confident guessing.' },
  ],
},
/* ---------------------------------------------------------------- 5 */
{
  id: 5, stage: 2, minutes: 18, lab: 'makeover',
  title: 'The RTCF prompt recipe',
  summary: 'Four ingredients that turn vague requests into great answers.',
  body: `
<p>Most disappointing AI answers come from short, vague questions. AI fills the gaps with the most <em>average</em> guess, so you get an average answer. The fix isn't magic words. It's giving it what a smart new assistant would need on day one.</p>

<div class="bigidea">Role, Task, Context, Format: four ingredients. Leave one out and the AI guesses it for you.</div>

<table>
  <tr><th>Ingredient</th><th>Question it answers</th><th>Example</th></tr>
  <tr><td><b>R</b>ole</td><td>Who should the AI be?</td><td>"You are an experienced school counsellor."</td></tr>
  <tr><td><b>T</b>ask</td><td>What exactly should it do?</td><td>"Write a note to parents about exam stress."</td></tr>
  <tr><td><b>C</b>ontext</td><td>What does it need to know?</td><td>"Class 10 students, board exams in March, parents are worried and many are first-generation learners."</td></tr>
  <tr><td><b>F</b>ormat</td><td>What should the answer look like?</td><td>"Under 150 words, simple English, 3 bullet tips, warm tone."</td></tr>
</table>

<div class="analogy"><b>Everyday version.</b> Telling a tailor "make me a shirt" gets you a standard shirt. Giving your size, the occasion, the fabric and the collar style gets you <em>your</em> shirt.</div>

[[LAB]]

<h2>Two power-ups</h2>
<ul>
  <li><b>Show an example.</b> "Here's a message I liked, write in this style: …" An example beats a paragraph of description.</li>
  <li><b>Let it ask you.</b> End with "Before you start, ask me any questions you need." It will find the gaps for you.</li>
</ul>`,
  quiz: [
    { q: 'What does the "C" in RTCF stand for?', opts: ['Creativity', 'Context', 'Confirm'], a: 1, why: 'Context is the background the AI needs to tailor the answer.' },
    { q: 'Your answer came back too long and formal. Which ingredient was probably missing?', opts: ['Role', 'Format', 'Task'], a: 1, why: 'Format covers length, tone and structure.' },
  ],
},
/* ---------------------------------------------------------------- 6 */
{
  id: 6, stage: 2, minutes: 15, lab: 'context',
  title: 'What AI remembers',
  summary: 'The context window, and how to make AI work on your own material.',
  body: `
<p>AI has no memory the way you do. Every time you send a message, the app quietly re-sends the <em>whole conversation so far</em> to the model. The model reads it all, top to bottom, and predicts what comes next.</p>
<p>The amount it can read at once is called the <b>context window</b>. Picture the AI working at a desk: everything on the desk (your messages, its replies, anything you paste) it can see. The desk has a fixed size, counted in tokens. When the chat grows bigger than the desk, the oldest papers fall off and the AI simply cannot see them.</p>
<p>Desks come in different sizes. A small model on a phone may hold about 8,000 tokens (around 12 pages). Many popular chat apps hold about 128,000 tokens (a thick book). Some top models hold a million or more. Even on a big desk, the AI pays less attention to things buried in the middle of a very long chat.</p>

<div class="bigidea">If it isn't in the conversation, the AI doesn't know it. If you put it in the conversation, the AI can use it, even if it's never seen it before.</div>

<h2>This is your superpower</h2>
<p>You can paste your own material (a policy document, a product list, meeting notes, a school circular) and ask the AI to work only from it. This is called <b>grounding</b>, and it's the single best way to get accurate, specific answers.</p>

<div class="analogy"><b>Everyday version.</b> A new employee who's smart but brand new knows nothing about your shop. Hand them the price list and they can answer customers correctly. Don't, and they'll guess.</div>

[[LAB]]

<h2>Good habits</h2>
<ul>
  <li><b>Start a new chat for a new topic.</b> Old, unrelated messages confuse the guesses.</li>
  <li><b>Restate key facts</b> in long chats: "Reminder: the budget is ₹20,000."</li>
  <li><b>Say "answer only from the text above"</b> when accuracy matters.</li>
  <li><b>Don't paste private data</b> (Aadhaar, bank details, passwords) into public AI tools. Module 12 covers this.</li>
</ul>`,
  quiz: [
    { q: 'Why does AI "forget" something you said much earlier in a very long chat?', opts: ['It got bored', 'It only reads what fits in its context window, and attends less to the middle', 'It deletes old messages to save money'], a: 1, why: 'The context window has limits, and long chats dilute attention.' },
    { q: 'What is a context window?', opts: ['The size of your phone screen', 'How much text the AI can see at one time, like the space on a desk', 'A window that opens AI apps'], a: 1, why: 'It is the AI\'s working space. When a chat is bigger than it, the oldest parts drop out of view.' },
    { q: 'What is the most reliable way to get accurate answers about your company\'s policy?', opts: ['Ask the AI what the policy is', 'Paste the policy and ask it to answer only from that text', 'Use high temperature'], a: 1, why: 'Grounding it in your own text removes the need to guess.' },
  ],
},
/* ---------------------------------------------------------------- 7 */
{
  id: 7, stage: 2, minutes: 15, lab: 'secondopinion',
  title: 'Check before you trust',
  summary: 'A five-minute routine for verifying anything AI tells you.',
  body: `
<p>You now know AI can hallucinate. The answer isn't to stop using it. It's to use it the way a good editor uses a junior writer: draft fast, check the parts that matter.</p>

<div class="bigidea">Trust AI for language. Verify AI for facts. The more a mistake would cost you, the more you check.</div>

<h2>The SPOT check</h2>
<table>
  <tr><th>Step</th><th>What you do</th></tr>
  <tr><td><b>S</b>eparate</td><td>Split the answer into opinions/wording (fine) and factual claims (check).</td></tr>
  <tr><td><b>P</b>rioritise</td><td>Which claims would hurt if wrong? Numbers, dates, names, rules, health.</td></tr>
  <tr><td><b>O</b>riginal source</td><td>Check those against an official site, document or expert, not another AI answer.</td></tr>
  <tr><td><b>T</b>est it</td><td>Ask the AI to argue against itself: "What might be wrong with this answer?"</td></tr>
</table>

<div class="analogy"><b>Everyday version.</b> A WhatsApp forward says a new bank rule starts tomorrow. You don't panic, and you don't ignore it. You check the bank's own website. Treat AI facts the same way.</div>

[[LAB]]

<h2>When to use AI, and when not to</h2>
<table>
  <tr><th>Light</th><th>Jobs</th><th>What you do</th></tr>
  <tr><td><b>Green</b></td><td>Drafts, summaries, translation, brainstorming, explaining a topic</td><td>Use freely, then read it once.</td></tr>
  <tr><td><b>Yellow</b></td><td>Facts, numbers, dates, research and sources, recent news, anything for customers</td><td>Use it, then check the original source.</td></tr>
  <tr><td><b>Red</b></td><td>Medical, legal or money decisions, emergencies, passwords and OTPs, decisions about people</td><td>Do not depend on AI. Ask a qualified person.</td></tr>
</table>

<h2>What AI cannot know</h2>
<p>AI answers from patterns in text it read before a certain date. It does not look up research papers unless the app searches the web, and it can invent papers that do not exist. Its weak spots are recent news, your local or private facts, and rare topics few people have written about.</p>
<p>It can combine known ideas into new ones, which makes it a good brainstorming partner. But it cannot test anything in the real world. A genuinely new idea, product or invention still has to be tried, measured and checked by people: a small trial, real customers, an expert.</p>
<div class="bigidea">AI is a great idea generator and a poor judge of new ideas. The real world is the judge.</div>

<h2>When AI has web search</h2>
<p>Some assistants can search the web and show sources. That helps, but still <b>click the source</b>: AI sometimes summarises a page incorrectly or cites a page that doesn't say what it claims.</p>`,
  quiz: [
    { q: 'An AI tells you a medicine dose. What is the right move?', opts: ['Follow it, AI is very accurate', 'Check with a doctor, pharmacist or official label', 'Ask a different AI and follow that'], a: 1, why: 'High-stakes facts need an original, authoritative source.' },
    { q: 'In the SPOT check, which claims do you check first?', opts: ['The ones that would hurt the most if wrong', 'The longest sentences', 'Only the first line'], a: 0, why: 'Prioritise by the cost of being wrong.' },
    { q: 'Which job is "red": do not depend on AI for it?', opts: ['Writing a leave letter', 'Deciding whether to stop a medicine', 'Getting 10 name ideas for a shop'], a: 1, why: 'Health decisions need a doctor. Drafts and ideas are green.' },
    { q: 'You have a brand-new invention idea. How can AI help?', opts: ['AI can prove it will work', 'AI can suggest and improve ideas, but real tests and customers decide', 'AI cannot talk about new ideas at all'], a: 1, why: 'AI mixes what it has read into new suggestions. Only the real world can show if a new idea works.' },
  ],
},
/* ---------------------------------------------------------------- 8 */
{
  id: 8, stage: 2, minutes: 15, lab: 'everyday',
  title: 'AI for everyday life',
  summary: 'Ready-made uses that save time every single day.',
  body: `
<p>Now that you know how AI thinks, here are the jobs it's genuinely excellent at for ordinary people, and the prompt shape that works for each.</p>

<table>
  <tr><th>Job</th><th>Prompt shape that works</th></tr>
  <tr><td>Reply to a tricky message</td><td>"Here's a message I received: … I want to say no politely but keep the relationship. Write 3 short options."</td></tr>
  <tr><td>Formal letters</td><td>"Write a letter to my bank manager requesting … My details: … Keep it formal and under 150 words."</td></tr>
  <tr><td>Translate with tone</td><td>"Translate this into simple spoken Tamil, the way you'd say it to an elderly relative: …"</td></tr>
  <tr><td>Understand a document</td><td>"Explain this in plain words like I'm new to the subject. Then list what I need to do and by when: …"</td></tr>
  <tr><td>Plan anything</td><td>"Plan a 3-day trip to Madurai for a family of 4 with elderly parents. Budget ₹15,000. Minimal walking."</td></tr>
  <tr><td>Learn something</td><td>"Teach me how GST works for a small shop. Ask me a question after each step to check I understood."</td></tr>
</table>

<div class="bigidea">The best everyday use of AI isn't asking it questions. It's handing it your real, messy situation and asking it to do the first draft.</div>

[[LAB]]

<div class="warn"><b>Before you hit send:</b> read every AI-written message yourself. You're responsible for it, and people can often tell when a message wasn't written by you. Add one personal line.</div>`,
  quiz: [
    { q: 'What makes an everyday AI request work well?', opts: ['Keeping it as short as possible', 'Giving your real situation and what you want the result to be', 'Using English only'], a: 1, why: 'Specific situations produce specific, useful drafts.' },
  ],
},
/* ---------------------------------------------------------------- 9 */
{
  id: 9, stage: 3, minutes: 18, lab: 'assistant',
  title: 'Build your own assistant',
  summary: 'System instructions: set the rules once, reuse forever.',
  body: `
<p>So far you've been writing the full recipe every time. There's a better way. Every AI app lets you set <b>standing instructions</b> that apply to every message: "Custom instructions" in ChatGPT, "Gems" in Gemini, "Projects" in Claude. Behind the scenes these are called <b>system instructions</b>.</p>

<div class="bigidea">A system instruction is a job description for the AI. Write it well once, and every conversation starts from your rules instead of from zero.</div>

<h2>A good assistant description has</h2>
<ol>
  <li><b>Identity:</b> who it is and who it serves. "You help customers of Lakshmi Silks, a saree shop in Kanchipuram."</li>
  <li><b>Knowledge:</b> the facts it should use. Timings, prices, policies.</li>
  <li><b>Behaviour:</b> tone, language, length. "Reply in the customer's language. Be warm. Keep it under 60 words."</li>
  <li><b>Boundaries:</b> what it must not do. "Never promise discounts. If unsure, say the owner will call back."</li>
</ol>

<div class="analogy"><b>Everyday version.</b> When you hire shop staff, you don't re-explain the shop every morning. You train them once. System instructions are that training.</div>

[[LAB]]

<p>Try to break your own assistant: ask it something outside its rules, ask for a discount, ask in another language. Every time it slips, tighten the instructions. That loop of test, spot the slip and fix the rule is exactly what professionals do.</p>`,
  quiz: [
    { q: 'What is a system instruction?', opts: ['A computer error message', 'Standing rules the AI follows in every message', 'A one-time question'], a: 1, why: 'It sets identity, knowledge, behaviour and limits up front.' },
    { q: 'Your shop assistant bot promised a customer a discount. What should you add?', opts: ['A boundary rule', 'A higher temperature', 'More emojis'], a: 0, why: 'Boundaries tell the AI what it must never do.' },
  ],
},
/* ---------------------------------------------------------------- 10 */
{
  id: 10, stage: 3, minutes: 15, lab: 'vision',
  title: 'AI that can see',
  summary: 'Multimodal AI: photos, screenshots, bills and handwriting.',
  body: `
<p>Modern AI isn't only about text. Models like Gemini are <b>multimodal</b>: they can take a photo as input and talk about it. Internally, the image is cut into small patches that become tokens, just like words, and the same guessing machine predicts a description.</p>

<div class="bigidea">Anything you can photograph, you can ask about: an electricity bill, a medicine strip, a handwritten note, a broken appliance, a confusing form.</div>

<h2>Strong uses</h2>
<ul>
  <li><b>Read and explain:</b> "What are the charges on this bill, and why is it higher than usual?"</li>
  <li><b>Extract:</b> "Turn this handwritten list into a typed table."</li>
  <li><b>Translate:</b> "What does this sign say, in English?"</li>
  <li><b>Diagnose (carefully):</b> "What might be wrong with this plant?"</li>
</ul>

<div class="warn"><b>Same rules apply.</b> AI can misread numbers in blurry photos and guess at things it can't see clearly. For money, health and legal documents, check the numbers it reads against the original. And blur or crop out personal details before uploading.</div>

[[LAB]]`,
  quiz: [
    { q: 'How does AI "see" a photo?', opts: ['It turns image patches into tokens and predicts a description', 'A human looks at it', 'It searches Google Images'], a: 0, why: 'Images are converted into tokens the same model can process.' },
    { q: 'AI read ₹8,540 from a blurry bill photo. What should you do?', opts: ['Trust it', 'Check the number against the original bill', 'Upload it again until it says a lower number'], a: 1, why: 'Vision models can misread digits, so verify the figures that matter.' },
  ],
},
/* ---------------------------------------------------------------- 11 */
{
  id: 11, stage: 3, minutes: 18, lab: 'playbook',
  title: 'AI at work',
  summary: 'Find the tasks in your job that AI can take off your plate.',
  body: `
<p>The people who gain most from AI aren't the most technical. They're the ones who notice which parts of their week are <b>repeatable language work</b>: writing, replying, summarising, explaining, organising.</p>

<div class="bigidea">Don't ask "what can AI do?" Ask "what do I write, read or explain every week?" That list is your AI to-do list.</div>

<h2>The three-bucket test</h2>
<table>
  <tr><th>Bucket</th><th>Examples</th><th>AI's role</th></tr>
  <tr><td>Let AI draft</td><td>Emails, posts, reports, product descriptions, lesson plans</td><td>First draft in seconds; you edit</td></tr>
  <tr><td>Let AI assist</td><td>Decisions, pricing, hiring, customer complaints</td><td>Lists options and risks; you decide</td></tr>
  <tr><td>Keep human</td><td>Relationships, final approvals, anything confidential</td><td>Stays out</td></tr>
</table>

[[LAB]]

<h2>Making it stick</h2>
<ol>
  <li>Pick <b>one</b> task from your playbook and use AI for it every day this week.</li>
  <li>Save the prompts that work in a note on your phone. That's your personal prompt library.</li>
  <li>After a week, measure: how many minutes did it save? Then add the next task.</li>
</ol>`,
  quiz: [
    { q: 'Which task is best for "Let AI draft"?', opts: ['Final approval of a loan', 'Writing a product description', 'Firing an employee'], a: 1, why: 'Repeatable writing work is the sweet spot for drafts.' },
  ],
},
/* ---------------------------------------------------------------- 12 */
{
  id: 12, stage: 3, minutes: 20, lab: 'bias',
  title: 'Safe, fair and certified',
  summary: 'Bias, privacy and responsible use, then your certificate.',
  body: `
<p>AI learned from human writing, and human writing carries human assumptions. If most text online describes doctors as "he" and nurses as "she", the guessing machine learns that pattern. This is <b>bias</b>, and it can quietly shape the answers you get.</p>

<div class="bigidea">AI reflects the world's text, including its unfairness. Your job is to notice, question and correct it, not to pass it on.</div>

<h2>Responsible use: the five rules</h2>
<ol>
  <li><b>Protect privacy.</b> Never paste Aadhaar, PAN, bank details, passwords, or other people's personal information into AI tools.</li>
  <li><b>Check for bias.</b> When AI describes or judges people, swap a name, gender or place and see if the answer changes.</li>
  <li><b>Be transparent.</b> If AI wrote something important for you, it's fair to say so.</li>
  <li><b>Stay responsible.</b> "The AI said so" is never an excuse. You own what you send.</li>
  <li><b>Watch for fakes.</b> AI makes realistic fake voices, photos and messages. Verify surprising requests for money through another channel.</li>
</ol>

[[LAB]]

<h2>What you've learned</h2>
<p>You started with a guessing machine and finished able to explain tokens, temperature and hallucinations, write RTCF prompts, ground AI in your own documents, verify its claims, build assistants, use it on images, and apply it safely at work. That's more practical AI understanding than most people have.</p>`,
  quiz: [
    { q: 'Why can AI answers be biased?', opts: ['Programmers add bias on purpose', 'It learned patterns from human text, which contains bias', 'AI has personal opinions'], a: 1, why: 'Bias comes from patterns in training data.' },
    { q: 'Which of these is safe to paste into a public AI tool?', opts: ['Your bank account number', 'A draft notice for your apartment association', 'A friend\'s medical report'], a: 1, why: 'Keep personal and others\' sensitive data out.' },
    { q: 'You got a voice message from a "relative" asking for urgent money. What do you do?', opts: ['Send it quickly', 'Call them back on their known number to confirm', 'Ask AI if it is real'], a: 1, why: 'Verify through a separate channel; voices can be faked.' },
  ],
  certificate: true,
},
];
