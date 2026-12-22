// Part 4, "Under the hood": short scroll-and-play chapters.
// Beat types: scene (footage + one line), say (short text), stat, compare, cards, play, lab, note.
window.GM = window.GM || {};
(function () {
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const h = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const est = t => Math.max(1, Math.round(String(t).trim().length / 4)); // ~4 characters per English token

GM.DEEP = [
{
  id: 'd0', title: 'The story of AI', sub: 'From 1950 to today, in 15 simple steps', clip: 'c-library2', mins: 5,
  beats: [
    { t: 'scene', clip: 'c-library2', line: 'AI did not appear overnight. It took 75 years of big dreams, failures and surprises.' },
    { t: 'timeline', items: [
      ['1950', 'Can machines think?', 'Alan Turing, a British mathematician, asks this question and suggests a test: if you chat with a machine and cannot tell it from a person, it is "intelligent".'],
      ['1956', 'AI gets its name', 'Scientists meet at Dartmouth College in the USA. John McCarthy calls the new field "Artificial Intelligence".'],
      ['1966', 'The first chatbot', 'ELIZA, made at MIT, pretends to be a counsellor by repeating your words back as questions. People still felt it understood them.'],
      ['1970s–80s', 'The AI winters', 'Computers were too slow and results were poor. Money and interest dried up, twice.'],
      ['1997', 'A computer beats a chess champion', 'IBM\'s Deep Blue defeats world chess champion Garry Kasparov.'],
      ['2011', 'Siri arrives', 'Apple puts a voice assistant in millions of pockets. IBM\'s Watson wins the quiz show Jeopardy!.'],
      ['2012', 'Computers learn to see', 'A "deep learning" system called AlexNet recognises objects in photos far better than before. Graphics chips (GPUs) make it possible.'],
      ['2016', 'AlphaGo wins at Go', 'Google DeepMind\'s AlphaGo beats Lee Sedol at Go, a game thought too hard for computers.'],
      ['2017', 'The Transformer', 'Google researchers publish a new design called the Transformer. It is the "T" in ChatGPT, and the base of almost every chatbot today.'],
      ['2018–20', 'GPT grows up', 'OpenAI trains bigger and bigger "next word guessers": GPT-1, GPT-2, then GPT-3 with 175 billion parameters.'],
      ['2022', 'ChatGPT', 'In November, ChatGPT launches free to the public. It reaches about 100 million users in two months, faster than any app before.'],
      ['2023', 'The race begins', 'GPT-4, Google Bard (later Gemini), Anthropic\'s Claude and Meta\'s free Llama models arrive. AI lands in offices and colleges.'],
      ['2024', 'AI sees, hears and talks', 'Assistants handle photos, voice and long documents. "Reasoning" models start to think before they answer. Small models run on phones.'],
      ['2025', 'AI agents', 'AI starts doing multi-step jobs for you: searching, filling forms, writing and fixing code.'],
      ['Today', 'Everywhere, with limits', 'AI is in phones, offices and classrooms. The new limits are chips, electricity and cost, which is why apps have usage limits.'],
    ] },
    { t: 'say', big: 'One idea runs through it all.', text: 'From ELIZA to ChatGPT, the big change was not magic. It was more data, faster chips, and a better design for guessing the next word.' },
    { t: 'scene', clip: 'c-skyline', line: 'You are learning AI at the most exciting moment in its 75-year story.' },
  ],
  quiz: [
    { q: 'Who first asked "Can machines think?" in 1950?', opts: ['Alan Turing', 'Steve Jobs', 'Elon Musk'], a: 0, why: 'Alan Turing asked it in 1950 and proposed the Turing test.' },
    { q: 'What does the "T" in ChatGPT stand for?', opts: ['Talk', 'Transformer', 'Tamil'], a: 1, why: 'GPT = Generative Pre-trained Transformer. The Transformer design came from Google researchers in 2017.' },
    { q: 'When did ChatGPT launch to the public?', opts: ['1997', '2012', '2022'], a: 2, why: 'November 2022. It reached about 100 million users in two months.' },
  ],
},
{
  id: 'd1', title: 'The meter is always running', sub: 'Why AI has token limits, and why "unlimited" can\'t last', clip: 'c-night', mins: 6,
  beats: [
    { t: 'scene', clip: 'c-night', line: 'Every answer you get has a bill. You just never see it.' },
    { t: 'say', big: 'Picture an all-you-can-eat buffet.', text: 'Every plate costs the kitchen real money. Most guests eat three plates. A few eat three hundred. How long does the buffet stay "unlimited"?' },
    { t: 'say', big: 'With AI, the plates are tokens.', text: 'A token is a small piece of text. Everything you send and everything it writes back is counted in tokens.' },
    { t: 'stat', items: [['1 token', '≈ ¾ of an English word'], ['100 tokens', '≈ 75 words'], ['1 page', '≈ 500 to 700 tokens']] },
    { t: 'say', big: 'Reading is fast. Writing is slow.', text: 'The AI reads your whole prompt in one go. But it writes its answer one token at a time, running the entire model again for every single token.' },
    { t: 'play', make: 'readWrite' },
    { t: 'note', text: 'That is why most AI companies charge several times more for output tokens than for input tokens.' },
    { t: 'say', big: 'AI has no memory between messages.', text: 'To "remember" your chat, the app quietly re-sends the whole conversation with every new message. Message 30 carries messages 1 to 29 with it.' },
    { t: 'play', make: 'chatMeter' },
    { t: 'say', big: 'Thinking costs too.', text: 'Newer "reasoning" models write a hidden draft of their thinking before they answer. Those thinking tokens are real work, and they are counted.' },
    { t: 'cards', title: 'So why not unlimited?', items: [
      ['Chips are scarce', 'AI runs on specialised GPUs that cost lakhs of rupees each, and demand has outrun supply.'],
      ['Power is real', 'Large AI data centres draw as much electricity as a small town, plus water and cooling.'],
      ['Fair sharing', 'Without limits, a few heavy users and bots would slow it down for everyone else.'],
      ['Flat price, moving cost', 'You pay a fixed monthly fee, but every request costs the company something different.'],
    ] },
    { t: 'note', text: 'The cost per token keeps falling as chips and software improve. But usage is growing even faster, so the total bill keeps rising.' },
    { t: 'scene', clip: 'c-skyline', line: 'Unlimited AI is like unlimited taxi rides for a fixed fee. Someone still pays for the fuel.' },
  ],
  quiz: [
    { q: 'Why does output usually cost more than input?', opts: ['Output words are longer', 'The AI writes one token at a time, running the whole model for each one', 'Companies just choose to'], a: 1, why: 'Your prompt is read in one parallel pass. The answer is generated token by token, and each one needs a full pass through the model.' },
    { q: 'Your 40th message in one long chat is expensive because…', opts: ['The AI gets tired', 'The whole conversation is re-sent with it', 'Old messages are deleted'], a: 1, why: 'The model has no memory, so the app re-sends the history every time. Long chats grow the bill with every message.' },
    { q: 'Which is NOT a real reason for usage limits?', opts: ['Scarce, expensive GPUs', 'Electricity and cooling', 'AI needs to rest overnight'], a: 2, why: 'The limits are about compute, power, fair sharing and cost, not rest.' },
  ],
},
{
  id: 'd2', title: 'Say more with fewer words', sub: 'Token-efficient prompting, and the truth about "caveman" prompts', clip: 'c-glitter', mins: 8,
  beats: [
    { t: 'scene', clip: 'c-glitter', line: 'A century ago, telegrams were charged by the word. People became masters of saying less.' },
    { t: 'say', big: 'ARRIVING TUESDAY STOP SEND MONEY STOP', text: 'Every word cost money, so every word had to earn its place.' },
    { t: 'say', big: 'In 2026, developers rediscovered the telegram.', text: 'A viral trend told AI assistants: "Talk like caveman. No filler. No pleasantries." The promise: far fewer tokens, the same answers.' },
    { t: 'compare', left: ['Claimed', '~75%', 'fewer output tokens'], right: ['Measured', '8–14%', 'in independent tests'], caption: 'A JetBrains test on 86 coding tasks found about 8.5% fewer output tokens, with no drop in quality. Real savings, just much smaller than the hype.' },
    { t: 'say', big: 'Why so small?', text: 'Because filler words are not where most tokens hide. The big costs are long chats, pasted documents, and long answers nobody asked to be long.' },
    { t: 'play', make: 'promptDiet' },
    { t: 'lab', make: 'styleLab' },
    { t: 'cards', title: 'Seven habits that actually save tokens', numbered: true, items: [
      ['Cap the answer', '"In 3 bullets." "Under 60 words." The single biggest saving, because output costs the most.'],
      ['Use Role, Task, Limits', 'Who to be, what to do, what NOT to do. "Do not guess" stops made-up answers and retries.'],
      ['Show, don\'t explain', 'One short example beats a paragraph describing what you want.'],
      ['New topic, new chat', 'Old messages ride along with every new one. Start fresh when the subject changes.'],
      ['Paste the part, not the pile', 'Send the paragraph that matters, not the whole 40-page PDF.'],
      ['Reuse your best prompts', 'A saved template is tested, short and right the first time.'],
      ['Think hard only when it\'s hard', 'Ask for step-by-step reasoning on tricky problems, not on simple ones.'],
    ] },
    { t: 'note', warn: true, text: 'Too short backfires. A vague prompt gets a wrong answer, and you send it again. The most expensive tokens are the ones you send twice.' },
    { t: 'scene', clip: 'c-gold', line: 'Efficient is not short. Efficient is exactly enough.' },
  ],
  quiz: [
    { q: 'Where do most wasted tokens come from?', opts: ['Saying "please"', 'Long chats, pasted documents and over-long answers', 'Using capital letters'], a: 1, why: 'Politeness costs a handful of tokens. Re-sent history, big pastes and rambling answers cost thousands.' },
    { q: 'What did independent tests find about "caveman" prompting?', opts: ['It saves about 75%', 'It saves a modest 8–14%', 'It makes answers wrong'], a: 1, why: 'The savings were real but much smaller than claimed, with no measurable drop in quality on coding tasks.' },
    { q: 'The single most effective token-saving habit is…', opts: ['Capping the length and format of the answer', 'Removing all punctuation', 'Writing in all capitals'], a: 0, why: 'Output tokens cost the most, so telling the AI exactly how long and in what shape to answer saves the most.' },
  ],
},
{
  id: 'd3', title: 'How the professionals prompt', sub: 'The named techniques AI teams actually use', clip: 'c-exec', mins: 7,
  beats: [
    { t: 'scene', clip: 'c-exec', line: 'Inside AI companies, prompting is engineering. The moves have names.' },
    { t: 'say', big: 'There are no magic words.', text: 'Professionals rely on structure, examples and limits. Here are the techniques you will hear about, in plain words. Tap a card to see when to use it.' },
    { t: 'cards', flip: true, items: [
      ['Zero-shot', 'Just ask, with no examples. Fine for simple, common tasks.'],
      ['Few-shot', 'Show 2 or 3 examples first. The AI copies the pattern: tone, format, length.'],
      ['Role or system prompt', 'Set who it is and the rules up front: "You are a patient maths tutor for Class 7."'],
      ['Chain of thought', '"Think step by step." Better for maths and logic, but it uses more tokens.'],
      ['Structured output', 'Ask for a table or JSON. Easy to read, easy for software to use.'],
      ['Prompt chaining', 'Break a big job into small steps: outline, then draft, then polish.'],
      ['Grounding (RAG)', 'Give it the source and say "answer only from this". Far fewer invented facts.'],
      ['Self-critique', 'Ask it to check its own answer for mistakes before you use it.'],
      ['Compression', 'Strip filler from long instructions. The "caveman" style lives here.'],
      ['Prompt caching', 'Providers bill long, repeated instructions more cheaply when you reuse them exactly.'],
    ] },
    { t: 'play', make: 'techniqueMatch' },
    { t: 'lab', make: 'fewShotLab' },
    { t: 'scene', clip: 'c-office', line: 'Good prompts are like good briefs to a colleague: who, what, an example, and when to stop.' },
  ],
  quiz: [
    { q: 'You want ten product descriptions in exactly your brand\'s style. Best technique?', opts: ['Zero-shot', 'Few-shot: show two of your best descriptions first', 'Chain of thought'], a: 1, why: 'Examples teach style, tone and length better than any description of them.' },
    { q: 'An AI keeps inventing details about your company policy. What helps most?', opts: ['Grounding: paste the policy and say "answer only from this"', 'Ask more politely', 'Use capital letters'], a: 0, why: 'Grounding the model in the real source text sharply reduces made-up answers.' },
    { q: 'Chain of thought ("think step by step") is best for…', opts: ['Every single question', 'Maths, logic and multi-step problems', 'Short greetings'], a: 1, why: 'It improves reasoning on hard problems but costs more tokens, so save it for tasks that need it.' },
  ],
},
{
  id: 'd4', title: 'Big brain, small brain', sub: 'LLMs, SLMs, and why the world needs both', clip: 'c-library2', mins: 6,
  beats: [
    { t: 'scene', clip: 'c-library2', line: 'A city library holds every book. Your notebook holds what you need today. You want both.' },
    { t: 'say', big: 'Parameters are the AI\'s learned dials.', text: 'Billions of tiny settings, tuned during training. More dials can hold more knowledge and subtlety, but they need more memory, power and money.' },
    { t: 'compare', left: ['Large language model', 'LLM', 'Tens to hundreds of billions of parameters. Lives in data centres. Broad knowledge and stronger reasoning. Needs the internet and costs per use.'], right: ['Small language model', 'SLM', 'Roughly 0.5 to 14 billion parameters. Runs on phones and laptops. Private, works offline, fast and cheap. Narrower knowledge.'], caption: 'There is no official cut-off. Researchers draw the line in different places.' },
    { t: 'stat', items: [['Gemma', '1B–4B versions for phones'], ['Phi-3-mini', '3.8B parameters'], ['Gemini Nano', 'built into some Android phones']] },
    { t: 'say', big: 'Small is catching up fast.', text: 'Microsoft reported that its 3.8-billion-parameter Phi-3-mini rivalled GPT-3.5, a 175-billion-parameter model, on several tests. Better training data matters as much as size.' },
    { t: 'play', make: 'slmSort' },
    { t: 'say', big: 'Why do small models exist at all?', text: 'Privacy: your data never leaves the phone. Speed: no round trip to a server. Cost: no bill per question. And they work in a lift, a village or a flight.' },
    { t: 'scene', clip: 'c-phone-hands', line: 'The future is a team: a small model in your pocket, calling a big one when the job gets hard.' },
  ],
  quiz: [
    { q: 'Your bank wants an assistant that reads SMS on your phone without sending them anywhere. Best fit?', opts: ['A small model on the phone', 'The largest cloud model', 'Neither can do it'], a: 0, why: 'On-device small models keep private data on the phone and work offline.' },
    { q: 'What are "parameters"?', opts: ['The rules you type in', 'The learned internal settings of the model', 'The number of users'], a: 1, why: 'Parameters are the billions of values tuned during training. They store what the model learned.' },
    { q: 'Is a bigger model always better?', opts: ['Yes, always', 'No. Smaller, well-trained models can match bigger ones on many tasks, and are cheaper and faster', 'Size does not matter at all'], a: 1, why: 'Size helps with broad knowledge and hard reasoning, but training data quality and the task matter a lot.' },
  ],
},
{
  id: 'd5', title: 'The hardware wall', sub: 'What it really takes to build and run an AI model', clip: 'c-tower', mins: 7,
  beats: [
    { t: 'scene', clip: 'c-tower', line: 'Every chatbot lives in a building full of chips, humming day and night.' },
    { t: 'say', big: 'Why can\'t you just download ChatGPT?', text: 'Partly business. But mostly memory. The whole model has to sit in very fast memory while it works.' },
    { t: 'stat', items: [['2 GB', 'per billion parameters at full 16-bit precision'], ['0.5 GB', 'per billion when compressed to 4-bit'], ['+20%', 'extra working memory while it runs']] },
    { t: 'play', make: 'willItFit' },
    { t: 'say', big: 'Quantization is the JPEG of AI.', text: 'Store each dial with fewer digits and the model shrinks to a quarter of its size. It loses a little sharpness, just like a compressed photo.' },
    { t: 'cards', title: 'The five walls', numbered: true, items: [
      ['Memory', 'The model must fit in the chip\'s fast memory. A top data-centre GPU has about 80 GB. Big models need several.'],
      ['Speed', 'Answers stream word by word because every token means moving the whole model through memory.'],
      ['Training', 'Building a large model takes thousands of GPUs running for weeks or months.'],
      ['Power', 'Electricity and cooling for those chips cost as much as the chips over time.'],
      ['Data and people', 'Trillions of words to learn from, plus experts to test and tune it. Phi-3-mini alone learned from 3.3 trillion tokens.'],
    ] },
    { t: 'compare', left: ['Running a model', 'Inference', 'A small model runs on a good laptop or phone today.'], right: ['Building a model', 'Training', 'A large model needs a data centre, and a budget only a few companies have.'], caption: 'This is why a handful of companies build the biggest models, while millions of people run small ones.' },
    { t: 'scene', clip: 'c-skyline', line: 'Software feels weightless. AI is made of silicon, electricity and steel.' },
  ],
  quiz: [
    { q: 'Roughly how much memory does a 7-billion-parameter model need at 16-bit?', opts: ['About 1.4 GB', 'About 14 GB, plus working space', 'About 1,400 GB'], a: 1, why: 'About 2 GB per billion parameters: 7 × 2 = 14 GB, plus around 20% while running.' },
    { q: 'What does quantization do?', opts: ['Makes the model smarter', 'Stores each parameter with fewer bits so the model is smaller', 'Adds more parameters'], a: 1, why: 'Like JPEG for photos: much smaller, slightly less precise.' },
    { q: 'Why do only a few companies build the largest models?', opts: ['It is illegal for others', 'Training needs thousands of GPUs, huge power and huge data', 'Nobody else is interested'], a: 1, why: 'Training at that scale is a wall of hardware, energy and data costs.' },
  ],
},
{
  id: 'd6', title: 'Make AI work for you', sub: 'Build AI agents, automate boring work and make videos, with no code', clip: 'c-office', mins: 9,
  beats: [
    { t: 'scene', clip: 'c-office', line: 'A chatbot answers your question. An agent finishes the job.' },
    { t: 'say', big: 'What is an AI agent?', text: 'An AI that works in steps on its own. It reads, decides, uses a tool like email or a spreadsheet, checks the result, and repeats until the job is done. Asking a chatbot is like asking a friend. An agent is like hiring an assistant.' },
    { t: 'compare', left: ['Chatbot', 'You ask, it answers', 'One question, one reply. You do the work with the answer.'], right: ['Agent', 'You give a goal, it does the steps', 'It can search, fill a sheet, draft an email, and ask you before anything important.'] },
    { t: 'cards', title: 'Every agent has four parts', numbered: true, items: [
      ['Goal', 'One clear job. "Reply to customer questions about my bakery."'],
      ['Instructions', 'Role, Task, Limits. The same rule you already know.'],
      ['Knowledge and tools', 'Your price list, your FAQ, and what it may use: web search, Gmail, Google Sheets, calendar.'],
      ['Check', 'When it must stop and ask you. "Before sending any money or discount, ask me."'],
    ] },
    { t: 'play', make: 'agentBuilder' },
    { t: 'cards', title: 'Where to build one today, without code', flip: true, items: [
      ['Gemini Gems', 'In the Gemini app: create a Gem, paste your Role-Task-Limits instructions and files. Tap to see when to use it.|Best for a personal helper you open again and again: study coach, shop reply writer.'],
      ['ChatGPT GPTs and Projects', 'Custom GPTs hold your instructions and files.|Making one needs a paid plan in many countries. Check the current plan in the app.'],
      ['Claude Projects', 'A project keeps your documents and instructions together.|Good for long documents: policies, notes, reports.'],
      ['Microsoft Copilot agents', 'Built into Microsoft 365 at many offices.|Ask your office IT team what is allowed.'],
      ['Zapier, Make, n8n', 'Automation tools that connect apps: "when this happens, do that", with an AI step in the middle.|Free plans exist with limits. Start with one small automation.'],
      ['WhatsApp Business', 'Quick replies, greeting and away messages, catalogue.|Not full AI by itself, but connects to AI tools through official partners.'],
    ].map(([t, d]) => [t, d.replace('|', ' ')]) },
    { t: 'say', big: 'Automation is just "when this, do that".', text: 'Every automation has a trigger (something happens), an AI step (read, write or decide) and an action (save, send, remind). Once it is set up, it runs while you sleep.' },
    { t: 'play', make: 'automationBuilder' },
    { t: 'say', big: 'Make a short video with AI, in four steps.', text: '1. Script: ask AI for a 30-second script with Role, Task, Limits. 2. Voice: a text-to-speech tool reads it, or record your own voice. 3. Visuals: AI image and video tools such as Canva, Google Veo or Runway, or your own phone clips. 4. Edit: put it together in CapCut or Canva, add captions.' },
    { t: 'note', warn: true, text: 'Video rules: say clearly when a video is AI-made. Never copy a real person\'s face or voice without their written permission. Use music and images you have the right to use.' },
    { t: 'cards', title: 'Put your life on autopilot', items: [
      ['Morning brief', 'Every day at 7 am: weather, your 3 tasks, one reminder. Ask an AI assistant with a scheduled task, or a calendar app.'],
      ['Bills and expenses', 'Photo of a bill → AI reads the total → adds a row in your Google Sheet.'],
      ['Study plan', 'Exam date in, daily plan out, with a quiz every evening.'],
      ['Meals and shopping', 'A week of meals from what is in your kitchen, plus the shopping list.'],
      ['Family messages', 'Festival wishes, reminders and notices in Tamil or English, ready to send.'],
      ['Health', 'Medicine and appointment reminders. AI never replaces your doctor.'],
    ] },
    { t: 'cards', title: 'Business on autopilot', items: [
      ['Customer replies', 'An assistant that answers prices, timings and delivery from your own FAQ. Asks you for anything else.'],
      ['Social media', 'One afternoon a month: AI drafts 12 posts, you approve and schedule them.'],
      ['Invoices and stock', 'New sale in the sheet → AI updates stock → warns you when something runs low.'],
      ['Reviews', 'AI drafts a polite reply to every Google review. You read and post.'],
      ['Staff training', 'Turn your rules into a simple guide and a quiz for new staff.'],
      ['Reports', 'Every Monday: last week\'s sales in five lines.'],
    ] },
    { t: 'note', warn: true, text: 'Safety: start every agent with "Ask me before sending, paying or deleting anything". Never give an AI tool your bank password, card PIN or OTP.' },
    { t: 'scene', clip: 'c-typing', line: 'Start small. Pick one boring job and automate it this week.' },
  ],
  quiz: [
    { q: 'What makes an AI agent different from a chatbot?', opts: ['It is always free', 'It works in steps and can use tools to finish a job', 'It never makes mistakes'], a: 1, why: 'Agents plan, use tools like email or sheets, and check results. They can still make mistakes, so give them a "check with me" rule.' },
    { q: 'An automation has a trigger, an AI step and…', opts: ['An action', 'A password', 'A temperature'], a: 0, why: 'Trigger (something happens) → AI step (read, write or decide) → action (save, send or remind).' },
    { q: 'Your shop agent wants to give a customer a refund. What should your instructions say?', opts: ['Do it quickly', 'Ask me first before any refund, discount or payment', 'Ignore the customer'], a: 1, why: 'Money, deleting and sending are the actions that should always wait for your OK.' },
  ],
},
{
  id: 'd7', title: 'Your future with AI', sub: 'How AI changes the world for good, and the new careers it brings', clip: 'c-skyline', mins: 7,
  beats: [
    { t: 'scene', clip: 'c-skyline', line: 'Every big new technology scared people at first. Then it created work nobody had imagined.' },
    { t: 'timeline', items: [
      ['1980s', 'Computers arrive in offices', 'Typists worried. Then came data entry, desktop publishing, computer teachers, and a whole IT industry. In India, IT and outsourcing now employ over 5 million people.'],
      ['1995', 'The internet opens up', 'Letters and travel agents changed. New jobs appeared: web designers, digital marketers, online sellers.'],
      ['2005–2010', 'YouTube and smartphones', 'Video creators, app developers, social media managers. Jobs that did not exist when your parents were at school.'],
      ['2016–2020', 'Apps and UPI', 'Delivery partners, online shops for small towns, and digital payments for every tea shop.'],
      ['Today', 'AI', 'Some tasks will be done by AI. New work is growing around it, and every job gets an AI helper.'],
    ] },
    { t: 'stat', items: [['170 million', 'new jobs expected worldwide by 2030'], ['92 million', 'jobs expected to be displaced'], ['78 million', 'more jobs overall (World Economic Forum, 2025)']] },
    { t: 'cards', title: 'How AI is changing the world for good', items: [
      ['Health', 'AI helps doctors spot eye disease caused by diabetes from a photo of the eye. Hospitals in India have used it to screen more patients early.'],
      ['Farming', 'Take a photo of a sick leaf. Apps suggest the disease and what to do, in local languages.'],
      ['Education', 'A patient tutor in your own language, at midnight before an exam, for almost no cost.'],
      ['Small business', 'A one-person shop can now write ads, posts and replies like a big company.'],
      ['Access for everyone', 'AI reads text aloud for blind users and writes live captions for deaf users.'],
      ['Science', 'AlphaFold predicted the shapes of about 200 million proteins. Its makers won the 2024 Nobel Prize in Chemistry.'],
    ] },
    { t: 'cards', title: 'New careers you can start from here', flip: true, items: [
      ['AI automation helper', 'Set up chatbots and automations for local shops, clinics and schools. Many small businesses want this and do not know how.'],
      ['AI content creator', 'Make posts, short videos and designs for businesses, faster, with AI as your assistant.'],
      ['Prompt and workflow designer', 'Write the instructions and prompt libraries a team uses every day.'],
      ['AI trainer and tester', 'Check AI answers, write examples, and find mistakes. Companies hire for this, including in Indian languages.'],
      ['AI teacher', 'Teach parents, shop owners and staff to use AI safely. Exactly what this course did for you.'],
      ['Your job + AI', 'Accountant, teacher, nurse, designer, sales: the same job, done faster and better with AI. This is the biggest change of all.'],
    ] },
    { t: 'say', big: 'What stays human.', text: 'Judgement. Trust. Care. Taste. Knowing your customers and your town. Taking responsibility. AI can draft. People decide.' },
    { t: 'play', make: 'futurePlan' },
    { t: 'say', big: 'AI will not replace you. People who use AI well will move ahead.', text: 'You now know what most people do not: AI guesses the next word, it can be confidently wrong, and clear Role, Task, Limits gets great results. That knowledge is your edge.' },
    { t: 'scene', clip: 'c-gold', line: 'You started by learning that AI guesses the next word. Now you know how to make it work for you. Congratulations.' },
  ],
  quiz: [
    { q: 'When the internet arrived, what happened to work?', opts: ['All jobs disappeared', 'Some jobs changed and many new kinds of jobs appeared', 'Nothing changed'], a: 1, why: 'Web designers, digital marketers, online sellers and app developers did not exist before. AI is following the same pattern.' },
    { q: 'Which is the biggest career change from AI for most people?', opts: ['Everyone becomes a programmer', 'Their own job, done faster and better with AI as a helper', 'Nobody needs to work'], a: 1, why: 'Most people will keep their profession and add AI skills to it.' },
    { q: 'Which of these should stay with a human?', opts: ['Drafting a first version', 'Final decisions and responsibility', 'Making a summary'], a: 1, why: 'AI can draft and summarise. People decide and take responsibility.' },
  ],
},
];

/* ---------- plays ---------- */
const P = {};
P.readWrite = () => {
  const words = 'Explain photosynthesis to a ten year old'.split(' ');
  const ans = 'Plants are tiny kitchens . They mix sunlight , water and air to cook their own food .'.split(' ');
  const el = h(`<div class="dp"><div class="dp-row"><b>Your prompt</b><div class="rw-in">${words.map(w => `<span>${w}</span>`).join('')}</div></div>
    <div class="dp-row"><b>Its answer</b><div class="rw-out" aria-live="polite"></div></div>
    <button class="btn small" type="button">Run it</button><p class="dp-note"></p></div>`);
  const btn = el.querySelector('button'), out = el.querySelector('.rw-out'), note = el.querySelector('.dp-note');
  btn.onclick = async () => {
    btn.disabled = true; out.innerHTML = ''; note.textContent = '';
    el.querySelectorAll('.rw-in span').forEach(s => { s.classList.remove('lit'); void s.offsetWidth; s.classList.add('lit'); });
    note.textContent = 'All 7 prompt tokens read at once.';
    await new Promise(r => setTimeout(r, 700));
    for (let i = 0; i < ans.length; i++) { out.insertAdjacentHTML('beforeend', `<span>${ans[i]}</span>`); note.textContent = `Writing token ${i + 1}: one full pass through the model each time.`; await new Promise(r => setTimeout(r, 230)); }
    note.textContent = `7 tokens read in one pass. ${ans.length} tokens written in ${ans.length} passes.`;
    btn.disabled = false; btn.textContent = 'Run again';
  };
  return el;
};
P.chatMeter = () => {
  const el = h(`<div class="dp"><label class="dp-lab" for="cm">Messages in one chat: <b>10</b></label><input id="cm" type="range" min="1" max="60" value="10">
    <div class="cm-bars" aria-hidden="true"></div><p class="dp-big"></p><p class="dp-note">Assumes about 150 tokens per message, question plus answer.</p></div>`);
  const r = el.querySelector('input'), bars = el.querySelector('.cm-bars'), big = el.querySelector('.dp-big'), lab = el.querySelector('b');
  const draw = () => {
    const n = +r.value; lab.textContent = n;
    let total = 0; const per = [];
    for (let i = 1; i <= n; i++) { per.push(i * 150); total += i * 150; }
    const max = 60 * 150;
    bars.innerHTML = per.map(v => `<i style="height:${Math.max(2, v / max * 100)}%"></i>`).join('');
    big.innerHTML = `Message ${n} re-sends about <b>${(n * 150).toLocaleString('en-IN')}</b> tokens.<br>The whole chat has processed <b>${total.toLocaleString('en-IN')}</b>.`;
  };
  r.oninput = draw; draw();
  return el;
};
P.promptDiet = () => {
  const parts = [
    ['fat', 'Hi there! I hope you are having a wonderful day. '],
    ['fat', 'I was wondering if you could possibly help me with something, if it is not too much trouble. '],
    ['keep', 'Write a leave request email to my manager for Friday. '],
    ['fat', 'It is an email, and I need it to be an email that I can send. '],
    ['keep', 'Reason: my sister\'s wedding. '],
    ['fat', 'Please make it good and nice and professional and also polite and well written. '],
    ['keep', 'Polite, professional. '],
  ];
  const el = h(`<div class="dp"><p class="dp-lab">Tap the grey filler to cut it. Then cap the answer.</p><div class="pd-text"></div>
    <label class="pd-cap"><input type="checkbox"> Add: "Under 80 words."</label>
    <div class="pd-meter"><div><small>Prompt</small><b class="pd-in"></b></div><div><small>Likely answer</small><b class="pd-out"></b></div><div><small>Total</small><b class="pd-tot"></b></div></div>
    <div class="actions"><button class="btn small ghost" type="button">Count with Gemini</button><span class="dp-note pd-real" aria-live="polite"></span></div></div>`);
  const box = el.querySelector('.pd-text'), cap = el.querySelector('input');
  parts.forEach(([k, t]) => { const s = document.createElement(k === 'fat' ? 'button' : 'span'); s.className = 'pd-' + k; s.textContent = t; if (k === 'fat') { s.type = 'button'; s.onclick = () => { s.classList.toggle('cut'); calc(); }; } box.appendChild(s); });
  const text = () => [...box.children].filter(c => !c.classList.contains('cut')).map(c => c.textContent).join('') + (cap.checked ? 'Under 80 words.' : '');
  const calc = () => {
    const i = est(text()), o = cap.checked ? 105 : 260;
    el.querySelector('.pd-in').textContent = '~' + i; el.querySelector('.pd-out').textContent = '~' + o; el.querySelector('.pd-tot').textContent = '~' + (i + o);
    el.querySelector('.pd-real').textContent = '';
  };
  cap.onchange = calc; calc();
  el.querySelector('.actions button').onclick = async function () {
    const real = el.querySelector('.pd-real'); this.disabled = true; real.innerHTML = '<span class="spinner"></span>';
    try { const r = await GM.ai({ mode: 'count', prompt: text() }); real.textContent = `Gemini counts ${r.tokens} tokens in this prompt.`; } catch (e) { real.textContent = e.message; }
    this.disabled = false;
  };
  return el;
};
P.techniqueMatch = () => {
  const T = ['Few-shot', 'Grounding', 'Chain of thought', 'Prompt chaining', 'Structured output', 'Role prompt'];
  const Q = [
    ['Reply to 50 customer reviews in your shop\'s exact friendly tone.', 0, 'Show two of your real replies first. The AI copies the pattern.'],
    ['Answer staff questions using only the new HR policy.', 1, 'Paste the policy and say "answer only from this".'],
    ['Work out how many months to repay a loan with interest.', 2, 'Multi-step maths benefits from step-by-step thinking.'],
    ['Write a 20-page project report.', 3, 'Outline first, then each section, then polish. Small steps, better results.'],
    ['Turn 200 messy addresses into a clean sheet.', 4, 'Ask for a table with fixed columns. Easy to paste into Excel.'],
    ['Practise a job interview with a tough HR manager.', 5, 'Set the role and rules up front, then play.'],
  ];
  const el = h('<div class="dp"><p class="dp-lab">Pick the best technique for each job.</p><div class="tm-list"></div><p class="dp-big tm-score" aria-live="polite"></p></div>');
  let done = 0, right = 0;
  Q.forEach(([job, a, why]) => {
    const it = h(`<div class="sort-item"><p>${esc(job)}</p><div class="sort-btns"></div><div class="why" aria-live="polite"></div></div>`);
    T.forEach((t, i) => { const b = h(`<button type="button" class="chip">${t}</button>`); b.onclick = () => {
      if (it.dataset.done) return; it.dataset.done = 1; done++; if (i === a) right++;
      it.classList.add(i === a ? 'ok' : 'no'); it.querySelector('.why').textContent = (i === a ? 'Yes. ' : `Best: ${T[a]}. `) + why;
      if (done === Q.length) el.querySelector('.tm-score').textContent = `${right} of ${Q.length}. You think like a prompt engineer.`;
    }; it.querySelector('.sort-btns').appendChild(b); });
    el.querySelector('.tm-list').appendChild(it);
  });
  return el;
};
P.slmSort = () => {
  const Q = [
    ['Suggest the next word as you type a WhatsApp message', 0, 'Instant, private and offline. A small on-device model is ideal.'],
    ['Draft a 30-page market research report', 1, 'Long, broad and complex. A big cloud model does this best.'],
    ['Summarise your SMS inbox without it leaving the phone', 0, 'Private data stays on the device.'],
    ['Translate a legal contract and flag risky clauses', 1, 'High stakes and subtle language need the stronger model.'],
    ['Voice commands in a car with no network', 0, 'No internet, so it has to run locally.'],
    ['Plan a complex 12-city trip with budgets and visas', 1, 'Lots of knowledge and multi-step reasoning.'],
  ];
  const el = h('<div class="dp"><p class="dp-lab">Who should do this job?</p><div class="tm-list"></div><p class="dp-big tm-score" aria-live="polite"></p></div>');
  let done = 0, right = 0;
  Q.forEach(([job, a, why]) => {
    const it = h(`<div class="sort-item"><p>${esc(job)}</p><div class="sort-btns"><button type="button" class="chip">Small, on the phone</button><button type="button" class="chip">Large, in the cloud</button></div><div class="why" aria-live="polite"></div></div>`);
    it.querySelectorAll('.chip').forEach((b, i) => b.onclick = () => {
      if (it.dataset.done) return; it.dataset.done = 1; done++; if (i === a) right++;
      it.classList.add(i === a ? 'ok' : 'no'); it.querySelector('.why').textContent = (i === a ? 'Right. ' : 'Not quite. ') + why;
      if (done === Q.length) el.querySelector('.tm-score').textContent = `${right} of ${Q.length} right.`;
    });
    el.querySelector('.tm-list').appendChild(it);
  });
  return el;
};
P.willItFit = () => {
  const sizes = [1, 3, 8, 14, 32, 70, 405];
  const devices = [['Phone', 8, 'about half usable'], ['Laptop', 16, ''], ['Gaming GPU', 24, ''], ['Data-centre GPU', 80, '']];
  const el = h(`<div class="dp"><label class="dp-lab" for="wf">Model size: <b class="wf-s"></b></label><input id="wf" type="range" min="0" max="${sizes.length - 1}" value="2">
    <div class="chips wf-q" role="group" aria-label="Precision"><button type="button" class="chip" data-b="2" aria-pressed="false">16-bit</button><button type="button" class="chip" data-b="1" aria-pressed="false">8-bit</button><button type="button" class="chip" data-b="0.5" aria-pressed="true">4-bit</button></div>
    <p class="dp-big wf-need"></p><div class="wf-dev"></div></div>`);
  let bytes = 0.5;
  const r = el.querySelector('input');
  el.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { bytes = +b.dataset.b; el.querySelectorAll('[data-b]').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); });
  const draw = () => {
    const p = sizes[+r.value], need = p * bytes * 1.2;
    el.querySelector('.wf-s').textContent = `${p} billion parameters`;
    el.querySelector('.wf-need').innerHTML = `Needs about <b>${need < 10 ? need.toFixed(1) : Math.round(need)} GB</b> of fast memory.`;
    el.querySelector('.wf-dev').innerHTML = devices.map(([n, gb, note]) => {
      const usable = n === 'Phone' ? gb / 2 : gb, fits = need <= usable, cnt = Math.ceil(need / usable);
      return `<div class="wf-row ${fits ? 'fit' : 'nofit'}"><span>${n} <small>${gb} GB${note ? ', ' + note : ''}</small></span><div class="wf-bar"><i style="width:${Math.min(100, need / usable * 100)}%"></i></div><b>${fits ? 'Fits' : n === 'Data-centre GPU' ? `Needs ${cnt}` : 'Too big'}</b></div>`;
    }).join('');
  };
  r.oninput = draw; draw();
  return el;
};

/* ---------- live labs ---------- */

/* ---------- Make AI work for you ---------- */
P.agentBuilder = () => {
  const PRESETS = {
    shop: { label: 'Shop helper', role: 'the friendly WhatsApp helper for "Meena Bakery" in Madurai', task: 'Answer customer questions about cakes, prices, timings and delivery, using only the shop facts below.', facts: 'Open 8 am to 9 pm, closed Monday. Eggless cakes available. 1 kg chocolate cake ₹650, 1 kg butterscotch ₹600. Free delivery within 3 km. Orders for birthday cakes need 1 day notice.', limits: 'Reply in the customer\'s language, under 60 words. Never promise discounts or refunds: say "Let me check with the owner". If a question is not covered by the facts, say so.', test: 'Do you have eggless cake for tomorrow evening? How much for 1 kg?' },
    study: { label: 'Study coach', role: 'a patient study coach for a first-year B.Com student', task: 'Help me study for my exam with short explanations and one question at a time.', facts: 'Exam: Financial Accounting on 15 March. Weak topics: depreciation, bank reconciliation. I study 1 hour a day after 8 pm.', limits: 'Very simple English. One idea at a time. Never write my assignment for me. If you are not sure of a rule, say so.', test: 'Explain depreciation with a daily-life example and then quiz me.' },
    clinic: { label: 'Clinic front desk', role: 'the polite front-desk assistant of a small dental clinic', task: 'Answer questions about timings, fees and how to book. Collect name and preferred time for appointments.', facts: 'Open 10 am to 1 pm and 5 pm to 8 pm, Monday to Saturday. Consultation ₹300. Cleaning ₹800. Emergency: call the clinic number.', limits: 'Never give medical advice or diagnose. For pain or emergencies, tell them to call the clinic now. Under 60 words.', test: 'My tooth is paining a lot. What medicine should I take?' },
  };
  const el = h(`<div class="lab agent-lab"><div class="lab-head"><h3>Build your own agent</h3><span class="runs">Live with Gemini</span></div><div class="lab-body">
    <p class="how">Pick an example or write your own. Then test it like a real customer would.</p>
    <div class="chips ab-pre"></div>
    <label for="ab-role">Role: who is the agent?</label><input id="ab-role" type="text">
    <label for="ab-task">Task: what is its job?</label><textarea id="ab-task" rows="2"></textarea>
    <label for="ab-facts">Knowledge: facts it must use</label><textarea id="ab-facts" rows="3"></textarea>
    <label for="ab-limits">Limits and check: what it must never do</label><textarea id="ab-limits" rows="2"></textarea>
    <div class="ab-test"><label for="ab-q">Test message from a customer</label><textarea id="ab-q" rows="2"></textarea>
    <div class="actions"><button class="btn" type="button" data-a="run">Test my agent</button><button class="linkbtn" type="button" data-a="copy">Copy the instructions</button></div>
    <div class="out empty" aria-live="polite"><div class="ab-out">The agent's reply will appear here.</div></div></div></div></div>`);
  const $ = s => el.querySelector(s);
  const fill = k => { const p = PRESETS[k]; $('#ab-role').value = p.role; $('#ab-task').value = p.task; $('#ab-facts').value = p.facts; $('#ab-limits').value = p.limits; $('#ab-q').value = p.test; el.querySelectorAll('.ab-pre .chip').forEach(c => c.setAttribute('aria-pressed', c.dataset.k === k)); };
  Object.entries(PRESETS).forEach(([k, p]) => { const b = h(`<button type="button" class="chip" data-k="${k}">${p.label}</button>`); b.onclick = () => fill(k); $('.ab-pre').appendChild(b); });
  fill('shop');
  const instructions = () => GM.rtl($('#ab-role').value.trim(), $('#ab-task').value.trim() + '\nKNOWLEDGE (use only this): ' + $('#ab-facts').value.trim(), $('#ab-limits').value.trim());
  $('[data-a=copy]').onclick = e => { navigator.clipboard?.writeText(instructions()); e.target.textContent = 'Copied. Paste it into a Gemini Gem or Custom GPT.'; };
  $('[data-a=run]').onclick = async function () {
    const out = $('.out'), q = $('#ab-q').value.trim(); if (!q) return;
    this.disabled = true; out.classList.remove('empty', 'err'); $('.ab-out').innerHTML = '<span class="spinner"></span>';
    try { const r = await GM.ai({ lab: 'agent', system: instructions(), prompt: q, temperature: 0.3, maxTokens: 400 }); $('.ab-out').textContent = (r.demo ? '[Demo] ' : '') + r.text.replace(/\*\*/g, ''); GM.friend?.say('Did your agent follow its Limits? Try a tricky message, like asking for a discount.', { quiet: true }); }
    catch (e) { out.classList.add('err'); $('.ab-out').textContent = e.message; }
    this.disabled = false;
  };
  return el;
};
P.automationBuilder = () => {
  const T = [['A customer fills your Google Form', 'form'], ['Every morning at 8 am', 'daily'], ['A new email arrives with an invoice', 'email'], ['A new sale is added to your sheet', 'sale']];
  const A = [['writes a personal thank-you message', 3], ['summarises it in 5 lines', 2], ['reads the amounts and dates', 4], ['decides if it is urgent', 2]];
  const O = [['sends it on WhatsApp or email (after your OK)', 'send'], ['adds a row to Google Sheets', 'sheet'], ['reminds you on your phone', 'remind'], ['saves it to a folder', 'save']];
  const sel = (id, label, opts) => `<label for="${id}">${label}</label><select id="${id}" class="field">${opts.map(([t], i) => `<option value="${i}">${esc(t)}</option>`).join('')}</select>`;
  const el = h(`<div class="dp auto-b"><p class="dp-lab">Build an automation recipe</p>
    ${sel('au-t', 'When this happens (trigger)', T)}${sel('au-a', 'AI step', A)}${sel('au-o', 'Then (action)', O)}
    <div class="recipe" aria-live="polite"></div></div>`);
  const upd = () => {
    const t = T[+el.querySelector('#au-t').value], a = A[+el.querySelector('#au-a').value], o = O[+el.querySelector('#au-o').value];
    const per = t[1] === 'daily' ? 7 : 20, mins = a[1] * per;
    el.querySelector('.recipe').innerHTML = `<p class="rc-flow"><span>${esc(t[0])}</span><i>→</i><span>AI ${esc(a[0])}</span><i>→</i><span>${esc(o[0])}</span></p><p class="dp-big">About ${mins >= 60 ? (mins / 60).toFixed(1) + ' hours' : mins + ' minutes'} saved a week</p><p class="dp-note">Build it in Zapier, Make or n8n: choose the trigger app, add an AI step with your Role-Task-Limits prompt, then the action app. Rough estimate for ${per} times a week.</p>`;
  };
  el.querySelectorAll('select').forEach(s => s.onchange = upd); upd();
  return el;
};
P.futurePlan = () => {
  const PLANS = {
    'College student': ['Use AI as a tutor: one topic a day with Role-Task-Limits.', 'Build a study-coach Gem with your syllabus.', 'Make 3 short AI-assisted videos or posts about what you learn.', 'Offer to set up a simple AI chatbot for a local shop. Your first portfolio project.'],
    'Shop or business owner': ['Write your shop FAQ: prices, timings, delivery.', 'Turn it into a customer-reply assistant. Test it with 10 real questions.', 'Plan a month of social media posts in one sitting.', 'Automate one report: daily sales summary to your phone.'],
    'Office worker': ['Save 5 prompts for emails and reports you write every week.', 'Summarise long documents and meetings with AI, then check the facts.', 'Build a Gem or Project for your team\'s policies.', 'Show one colleague how you save an hour a week.'],
    'Teacher': ['Make lesson plans and quizzes with AI, and check every fact.', 'Create simple explanations at three levels for your class.', 'Write parent messages in Tamil and English in minutes.', 'Teach your students the "confident and wrong" lesson.'],
    'Homemaker or parent': ['Plan a week of meals and the shopping list.', 'Track monthly expenses from bill photos.', 'Set up family reminders for bills and medicines.', 'Teach your parents the voice-scam safety rule.'],
    'Freelancer or creator': ['Build a prompt library for your service.', 'Use AI for first drafts, then add your own style.', 'Make one short video a week with an AI-written script.', 'Package "AI setup for small shops" as a new service.'],
  };
  const el = h(`<div class="dp fplan"><p class="dp-lab">Your 30-day AI plan. Who are you?</p><div class="chips fp-who"></div><ol class="fp-weeks"></ol><div class="actions"><button class="btn small" type="button">Copy my plan</button></div></div>`);
  let cur = Object.keys(PLANS)[0];
  const show = k => { cur = k; el.querySelector('.fp-weeks').innerHTML = PLANS[k].map((w, i) => `<li><b>Week ${i + 1}</b><span>${esc(w)}</span></li>`).join(''); el.querySelectorAll('.fp-who .chip').forEach(c => c.setAttribute('aria-pressed', c.textContent === k)); };
  Object.keys(PLANS).forEach(k => { const b = h(`<button type="button" class="chip">${esc(k)}</button>`); b.onclick = () => show(k); el.querySelector('.fp-who').appendChild(b); });
  el.querySelector('.actions .btn').onclick = e => { navigator.clipboard?.writeText(`My 30-day AI plan (${cur})\n` + PLANS[cur].map((w, i) => `Week ${i + 1}: ${w}`).join('\n')); e.target.textContent = 'Copied'; };
  show(cur);
  return el;
};
const compareLab = ({ title, intro, input, variants }) => () => {
  const el = h(`<div class="lab"><div class="lab-head"><h3>${title}</h3><span class="runs">Live with Gemini</span></div><div class="lab-body">
    <p class="how">${intro}</p><label for="cl-in">Your question</label><textarea id="cl-in" rows="2"></textarea>
    <div class="actions"><button class="btn" type="button">Run all ${variants.length}</button><span class="dp-note">Uses ${variants.length} lab runs</span></div><div class="cl-grid"></div></div></div>`);
  el.querySelector('textarea').value = input;
  const grid = el.querySelector('.cl-grid');
  variants.forEach(v => grid.insertAdjacentHTML('beforeend', `<div class="out empty"><h4>${v.name}</h4><div class="cl-txt">${esc(v.desc)}</div><div class="cl-meta"></div></div>`));
  el.querySelector('.actions .btn').onclick = async function () {
    const q = el.querySelector('textarea').value.trim(); if (!q) return;
    this.disabled = true;
    const boxes = [...grid.children];
    await Promise.all(variants.map(async (v, i) => {
      const b = boxes[i]; b.classList.remove('empty', 'err'); b.querySelector('.cl-txt').innerHTML = '<span class="spinner"></span>'; b.querySelector('.cl-meta').textContent = '';
      try {
        const r = await GM.ai({ lab: 'deep', system: v.system, prompt: v.wrap ? v.wrap(q) : q, temperature: 0.4, maxTokens: 900 });
        b.querySelector('.cl-txt').textContent = r.text.replace(/\*\*/g, '').replace(/^\s*[*-]\s+/gm, '• ');
        const u = r.usage || {};
        b.querySelector('.cl-meta').innerHTML = r.demo ? '<span class="demo-flag">Demo</span>' : `<b>${u.candidatesTokenCount ?? '?'}</b> answer tokens · ${u.promptTokenCount ?? '?'} prompt tokens`;
        b.dataset.out = u.candidatesTokenCount || 0;
      } catch (e) { b.classList.add('err'); b.querySelector('.cl-txt').textContent = e.message; }
    }));
    const outs = boxes.map(b => +b.dataset.out || 0), max = Math.max(...outs);
    boxes.forEach((b, i) => { if (outs[i] && outs[i] === Math.min(...outs.filter(Boolean))) b.classList.add('good'); else b.classList.remove('good'); });
    if (max) GM.friend?.say('Compare the answer tokens. Which reply gave you what you needed with the fewest?', { quiet: true });
    this.disabled = false;
  };
  return el;
};
const L = {
  styleLab: compareLab({
    title: 'Normal vs caveman vs Role-Task-Limits', intro: 'The same question, three ways. Watch the real answer-token counts from Gemini.',
    input: 'How do I keep my phone battery healthy for longer?',
    variants: [
      { name: 'Normal', desc: 'No instructions about length.', system: 'You are a helpful assistant.' },
      { name: 'Caveman', desc: '"Talk like caveman. No filler."', system: 'Talk like caveman. Short words. No filler, no pleasantries, no intro.' },
      { name: 'Role + Task + Limits', desc: 'Role: helpful expert. Limits: 3 bullets, under 50 words, do not guess.', system: GM.rtl('a helpful, practical expert', 'Answer the user\'s question.', 'Plain English. Exactly 3 bullets, under 50 words in total. No intro or outro.') },
    ],
  }),
  fewShotLab: compareLab({
    title: 'Zero-shot vs few-shot', intro: 'Ask for a tagline with no example, then with two examples of the style you want.',
    input: 'A tailoring shop that finishes alterations in 2 hours',
    variants: [
      { name: 'Zero-shot', desc: 'Just ask.', system: 'You write shop taglines.', wrap: q => `Write one tagline for: ${q}` },
      { name: 'Few-shot', desc: 'Two examples first.', system: 'You write shop taglines. Match the examples exactly in style and length. Reply with the tagline only.', wrap: q => `Examples:\nBakery that opens at 5 am -> "Warm before the world wakes."\nCycle repair in 20 minutes -> "Flat at nine. Flying by half past."\n\nNow: ${q} ->` },
    ],
  }),
};

/* ---------- render ---------- */
GM.renderDeep = (ch, { locked, onDone } = {}) => {
  const wrap = h(`<article class="deep"><header class="deep-head"><p class="mod-meta">${GM.t ? GM.t('underHood') : 'Under the hood'} · ${ch.mins} min</p><h1 class="mod-title">${ch.title}</h1><p class="mod-sum">${ch.sub}</p></header></article>`);
  const beats = locked ? ch.beats.slice(0, 3) : ch.beats;
  beats.forEach(b => {
    let n;
    if (b.t === 'scene') n = h(`<section class="beat scene"><video muted loop playsinline preload="none" poster="/media/video/${b.clip}.jpg" data-src="/media/video/${b.clip}.mp4" aria-hidden="true"></video><p>${esc(b.line)}</p></section>`);
    else if (b.t === 'say') n = h(`<section class="beat say"><h2>${esc(b.big)}</h2><p>${esc(b.text)}</p></section>`);
    else if (b.t === 'stat') n = h(`<section class="beat stat">${b.items.map(([v, l]) => `<div><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join('')}</section>`);
    else if (b.t === 'note') n = h(`<section class="beat note ${b.warn ? 'warn' : ''}"><p>${esc(b.text)}</p></section>`);
    else if (b.t === 'compare') n = h(`<section class="beat compare"><div class="cmp">${[b.left, b.right].map(([k, v, d]) => `<div><small>${esc(k)}</small><b>${esc(v)}</b><span>${esc(d)}</span></div>`).join('')}</div>${b.caption ? `<p class="dp-note">${esc(b.caption)}</p>` : ''}</section>`);
    else if (b.t === 'cards') {
      n = h(`<section class="beat cards">${b.title ? `<h2>${esc(b.title)}</h2>` : ''}<div class="dc-grid ${b.flip ? 'flips' : ''}"></div></section>`);
      b.items.forEach(([t, d], i) => {
        const c = b.flip ? h(`<button type="button" class="dc flip-card" aria-expanded="false"><b>${esc(t)}</b><span>${esc(d)}</span></button>`) : h(`<div class="dc">${b.numbered ? `<i>${i + 1}</i>` : ''}<b>${esc(t)}</b><span>${esc(d)}</span></div>`);
        if (b.flip) c.onclick = () => c.setAttribute('aria-expanded', c.getAttribute('aria-expanded') !== 'true');
        n.querySelector('.dc-grid').appendChild(c);
      });
    }
    else if (b.t === 'timeline') { n = h(`<section class="beat timeline-beat"><ol class="tline">${b.items.map(([y, t, d]) => `<li><span class="ty">${esc(y)}</span><div><b>${esc(t)}</b><p>${esc(d)}</p></div></li>`).join('')}</ol></section>`); }
    else if (b.t === 'play') { n = h('<section class="beat play-beat"></section>'); n.appendChild(P[b.make]()); }
    else if (b.t === 'lab') { n = h('<section class="beat lab-beat"></section>'); n.appendChild(L[b.make]()); }
    wrap.appendChild(n);
  });
  if (locked) {
    wrap.appendChild(h(`<div class="locked-view"><div><h3>${GM.t('restInFull')}</h3><p>${GM.t('restInFullSub')}</p></div><button class="btn gold" type="button">${GM.t('unlock99')}</button></div>`));
    wrap.querySelector('.locked-view button').onclick = () => GM.startCheckout(GM.PAID_PLAN);
  } else {
    const qz = h(`<section class="beat quiz" id="${ch.id}-quiz"><h3>${GM.t('quickCheck')}</h3></section>`);
    let answered = 0;
    ch.quiz.forEach((q, qi) => {
      const qEl = h(`<div class="q"><p>${qi + 1}. ${esc(q.q)}</p></div>`); const why = h('<div class="why" aria-live="polite"></div>');
      q.opts.forEach((o, oi) => { const b = h(`<button type="button" class="opt">${esc(o)}</button>`); b.onclick = () => {
        if (qEl.dataset.done) return; qEl.dataset.done = 1; answered++;
        qEl.querySelectorAll('.opt')[q.a].classList.add('right'); if (oi !== q.a) b.classList.add('wrong');
        why.textContent = (oi === q.a ? 'Correct. ' : 'Not quite. ') + q.why;
        if (answered === ch.quiz.length) onDone && onDone();
      }; qEl.appendChild(b); });
      qEl.appendChild(why); qz.appendChild(qEl);
    });
    wrap.appendChild(qz);
  }
  // Reveal beats as they scroll in; play scene footage only while visible.
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('in');
    const v = e.target.querySelector(':scope > video');
    if (v) { if (e.isIntersecting) { if (!v.src) v.src = v.dataset.src; if (!matchMedia('(prefers-reduced-motion: reduce)').matches) v.play().catch(() => {}); } else v.pause(); }
  }), { threshold: 0.25 });
  requestAnimationFrame(() => wrap.querySelectorAll('.beat, .tline li').forEach(b => io.observe(b)));
  return wrap;
};
})();
