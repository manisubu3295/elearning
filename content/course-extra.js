// Premium layer for each module: lesson film, real case, field kit, applied project.
// Facts in "case" are documented public events; "Scenario" entries are labelled as illustrations.
window.GM = window.GM || {};

GM.EXTRA = {
1: {
  clips: ['c-phone-woman', 'c-night'],
  intro: 'Every AI chatbot you will ever use, ChatGPT, Gemini, Claude, is built on one surprisingly simple idea. By the end of this film, you will see it everywhere.',
  outro: 'Remember this one sentence, and the rest of the course will make sense: AI does not look things up. It predicts.',
  case: { year: '2018', title: 'Gmail starts finishing your sentences', body: 'In 2018 Google added Smart Compose to Gmail. As you typed "Looking forward to", it suggested "hearing from you" in grey. Millions of people accepted those suggestions every day. It was the same next-word prediction behind today\'s chatbots, just limited to a few words at a time. Chatbots simply keep predicting until a whole answer appears.', lesson: 'You have already used a language model. The difference now is scale.' },
  kit: [
    { title: 'Explain AI to anyone in 20 seconds', text: 'AI chatbots have read a huge amount of text. When you ask something, they predict the most likely next word, again and again, until an answer appears. That is why they sound fluent, and also why they can be confidently wrong.' },
    { title: 'Prompt: see the prediction', text: 'Complete this sentence in 5 different ways, from most likely to least likely, and explain why each is more or less likely: "On a rainy evening, the best thing is…"' },
  ],
  project: { title: 'Explain it at home', brief: 'Write how you would explain "how AI writes an answer" to someone in your family who has never used it. Use your own words and an example from your life.', fields: [{ id: 'who', label: 'Who you are explaining to', ph: 'e.g. my father, a retired bank clerk' }, { id: 'text', label: 'Your explanation (3–5 sentences)', ph: 'AI is like…', long: true }], rubric: 'Check: is the explanation accurate (next-word prediction, learned from text, not looking things up)? Is it simple enough for the named person? Does it use a relatable example?' },
},
2: {
  clips: ['c-library', 'c-library2'],
  intro: 'Before AI can predict anything, it has to read your words. But it does not read the way you do.',
  outro: 'Tokens are the hidden unit behind every limit, every delay, and every bill in AI. Now you can see them.',
  case: { year: '2023', title: 'The language tax', body: 'In 2023, researchers at the University of Oxford compared how popular AI systems split text in different languages. The same sentence could need many times more tokens in some languages than in English. That means slower replies, shorter limits and higher costs for speakers of those languages, a hidden "language tax" built into the systems.', lesson: 'If an answer in Tamil or Hindi feels weaker, try the same task in English, then ask for a translation.' },
  kit: [
    { title: 'Prompt: make it shorter, keep the meaning', text: 'Rewrite my request below so it is as short and clear as possible without losing any important detail. Then show me the shorter version only.\n\n[paste your long request]' },
    { title: 'Prompt: best of both languages', text: 'Think through this task in English for accuracy, then give me the final answer in simple spoken Tamil: [your task]' },
  ],
  project: { title: 'Your language plan', brief: 'Decide which language you will use with AI for different kinds of work.', fields: [{ id: 'tasks', label: 'Three tasks you want AI help with', ph: 'e.g. letters to school, Instagram posts, understanding bills', long: true }, { id: 'plan', label: 'For each: which language will you ask in, and which language do you want the answer in?', ph: 'Letters: ask in English, answer in English…', long: true }], rubric: 'Check: are the language choices sensible given that AI is usually strongest in English? Does the learner use "think in English, answer in my language" where useful? Suggest one improvement.' },
},
3: {
  clips: ['c-glitter', 'c-gold'],
  intro: 'Ask an AI the same question twice, and you may get two different answers. That is not a bug. It is a setting.',
  outro: 'Low for facts. High for ideas. And when you do not like an answer, regenerate. You are simply rolling the dice again.',
  case: { year: 'Scenario', title: 'Two shop owners, one question', body: 'Two bakery owners ask an AI for a festival tagline. One asks with "Give me the single best tagline", and gets a safe, predictable line. The other asks "Give me 15 unusual, surprising taglines, avoid clichés", and gets three she loves among some strange ones. Same AI, same day. The second owner turned the creativity dial up with her words alone.', lesson: 'You control creativity with your wording, even when the app shows no dial.' },
  kit: [
    { title: 'Turn it down (accuracy)', text: 'Be precise and conservative. Give only standard, well-established information. If something is uncertain, say so. [your question]' },
    { title: 'Turn it up (ideas)', text: 'Give me 15 unusual, surprising options. Avoid clichés and the first ideas anyone would think of. Number them. [your topic]' },
  ],
  project: { title: 'Set your dials', brief: 'Choose three real tasks and decide the right "temperature" for each.', fields: [{ id: 'tasks', label: 'Three tasks, and low / medium / high for each, with one line on why', ph: 'Reply to customer refund question: low, because…', long: true }, { id: 'wording', label: 'The exact words you will add to your prompt for the "high" task', ph: 'Give me 10 surprising…' }], rubric: 'Check: are factual or high-stakes tasks set low and idea tasks set high? Is the wording for the high task likely to produce varied, creative output?' },
},
4: {
  clips: ['c-library2', 'c-elder-phone'],
  intro: 'This is the most important safety lesson in the course. AI can be completely wrong while sounding completely sure.',
  outro: 'Trust the language. Check the facts. Especially names, numbers, dates and references.',
  case: { year: '2023', title: 'Six court cases that never existed', body: 'In Mata v. Avianca, lawyers in New York filed a legal brief citing six earlier court decisions that ChatGPT had supplied. When the airline\'s lawyers could not find them, it emerged that none existed. The AI had invented case names, quotes and citations. In June 2023 the judge fined the lawyers and their firm $5,000 and required them to write to the judges falsely named as authors.', lesson: 'The more specific and official an AI answer looks, the more important it is to check the source.' },
  kit: [
    { title: 'Prompt: honest mode', text: 'Answer the question below. If you are not certain something is true or exists, say "I am not sure" instead of guessing. Mark any part you are less confident about.\n\n[your question]' },
    { title: 'Prompt: show your doubts', text: 'Look at your last answer. List every specific fact (names, numbers, dates, references) and rate how confident you are in each: high, medium or low.' },
  ],
  project: { title: 'Your danger zones', brief: 'Name the places in your life where a confident AI mistake would actually hurt you.', fields: [{ id: 'zones', label: 'Three situations where a wrong AI answer could cost you', ph: 'e.g. medicine doses for my mother, GST filing dates…', long: true }, { id: 'checks', label: 'For each, how and where you will check', ph: 'Ask the pharmacist; check the GST portal…', long: true }], rubric: 'Check: are the zones genuinely high-stakes? Is each check an authoritative, original source (not another AI)? Point out any weak check.' },
},
5: {
  clips: ['c-exec', 'c-skyline'],
  intro: 'Most disappointing AI answers are not the AI\'s fault. They come from questions that leave too much to guess.',
  outro: 'Role. Task. Context. Format. Four ingredients, and the AI stops guessing and starts helping.',
  case: { year: 'Scenario', title: 'The teacher who got her evenings back', body: 'A Class 5 teacher spent two evenings a week writing parent messages. Her first attempts with AI, like "write a message about the trip", sounded like a brochure. When she started giving AI a role, the exact task, the real details and the format (WhatsApp, under 90 words, a short list), the drafts were ready to send after a one-minute edit.', lesson: 'Specific in, specific out. The recipe takes 30 seconds and saves the rewrite.' },
  kit: [
    { title: 'Prompt template', text: 'You are [ROLE].\nTask: [EXACTLY WHAT TO DO].\nContext: [FACTS, AUDIENCE, CONSTRAINTS].\nFormat: [LENGTH, TONE, STRUCTURE, LANGUAGE].' },
    { title: 'Power-up: let it ask first', text: '[Your Role, Task, Limits prompt]\n\nBefore you write anything, ask me up to 3 questions about anything important that is missing.' },
    { title: 'Power-up: match an example', text: 'Here is an example I like:\n"""[paste example]"""\nWrite [your task] in the same tone, length and structure.' },
  ],
  project: { title: 'Your first Role-Task-Limits prompt', brief: 'Write a complete Role-Task-Limits prompt for a real task you have this week. Friend will score each ingredient.', fields: [{ id: 'r', label: 'Role', ph: 'You are…' }, { id: 't', label: 'Task', ph: 'Write / plan / explain…' }, { id: 'c', label: 'Context', ph: 'The facts, the audience, the constraints', long: true }, { id: 'f', label: 'Format', ph: 'Length, tone, structure, language' }], rubric: 'Score Role, Task, Context and Format from 1 to 5 each, with one short reason each. Then rewrite the prompt as an improved version.' },
},
6: {
  clips: ['c-typing', 'c-typing2'],
  intro: 'AI seems to remember your conversation. It does not. Here is what is really happening every time you press send.',
  outro: 'If it is not in the conversation, the AI does not know it. Put your facts in, and it can use them.',
  case: { year: 'Scenario', title: 'The circular nobody read', body: 'An apartment secretary pasted the society\'s 4-page rules document into an AI chat and asked residents\' questions against it: parking, late fees, meeting dates. Answers that used to take her ten minutes of searching took seconds, and each answer quoted the exact rule. Without the document, the same AI gave confident, generic and wrong answers.', lesson: 'Grounding (giving AI your own document) is the single most reliable way to get accurate answers.' },
  kit: [
    { title: 'Prompt: answer only from this', text: 'Answer my question using only the document below. Quote the sentence you used. If the answer is not in the document, say "The document doesn\'t say."\n\nDocument:\n"""[paste]"""\n\nQuestion: [your question]' },
    { title: 'Prompt: summary with actions', text: 'Summarise the document below in 5 bullet points for someone who has no time. Then list every action I must take, with dates.\n\n"""[paste]"""' },
  ],
  project: { title: 'Your grounding document', brief: 'Pick one real document you deal with and plan how you will use AI with it.', fields: [{ id: 'doc', label: 'Which document? (Do not paste private details.)', ph: 'e.g. my insurance policy, school circular, shop price list' }, { id: 'qs', label: 'Three questions you will ask about it', ph: '1. … 2. … 3. …', long: true }], rubric: 'Check: is the document appropriate to share (no IDs, bank or health data of others)? Are the questions answerable from that document? Suggest the best grounding prompt for it.' },
},
7: {
  clips: ['c-elder-phone', 'c-elder-smart'],
  intro: 'You would not act on a forwarded message without checking. AI answers deserve the same care.',
  outro: 'Separate. Prioritise. Original source. Test it. The SPOT check takes two minutes and saves embarrassment.',
  case: { year: '2023', title: 'A $100 billion fact-check', body: 'In February 2023, Google\'s first promotional demo of its Bard chatbot claimed that the James Webb Space Telescope took the very first pictures of a planet outside our solar system. Astronomers quickly pointed out that was wrong: earlier telescopes had done it years before. Alphabet\'s market value fell by about $100 billion the day the error was reported.', lesson: 'Even the companies that build AI get caught by unchecked facts.' },
  kit: [
    { title: 'Prompt: fact-checker', text: 'Act as a strict fact-checker. List every factual claim in the text below, rate your confidence in each, and tell me which official source I should check it against.\n\n"""[paste]"""' },
    { title: 'Prompt: argue against yourself', text: 'What are the strongest reasons your previous answer could be wrong or outdated?' },
  ],
  project: { title: 'Your trusted sources', brief: 'Build your personal verification list for the topics you ask AI about most.', fields: [{ id: 'topics', label: 'Your top three topics', ph: 'e.g. health, banking, my child\'s studies' }, { id: 'sources', label: 'The official source you will check each against', ph: 'Health: my family doctor and the medicine label…', long: true }], rubric: 'Check: is each source authoritative and original (government, official body, professional, primary document)? Flag any that are just another website or AI.' },
},
8: {
  clips: ['c-phone-hands', 'c-night'],
  intro: 'Now that you know how AI thinks, let us put it to work on the small, repeated jobs that fill your week.',
  outro: 'Hand it your real situation, read every word it writes, and add one line of your own before you send.',
  case: { year: 'Scenario', title: 'The insurance letter', body: 'A homemaker received a dense two-page letter from her health insurer. She photographed it, removed her policy number, and asked AI to "explain this simply and tell me what I must do and by when". It found a 30-day deadline to submit a missing document that she had overlooked. She called the insurer the same day to confirm.', lesson: 'AI is a superb first reader. You remain the final reader.' },
  kit: [
    { title: 'Polite no', text: 'Someone asked me [request]. I want to say no kindly and keep the relationship. Write 3 short options: warm, firm, and with an alternative.' },
    { title: 'Formal letter', text: 'Write a formal letter to [recipient] about [issue]. Key facts: [facts]. Tone: firm but polite. Under 150 words. Use [placeholders] for details I have not given.' },
    { title: 'Translate with tone', text: 'Translate this into natural spoken [language], the way you would say it to [person], not word for word: [text]' },
  ],
  project: { title: 'Your daily five', brief: 'List five recurring tasks in your week and the prompt you will use for each.', fields: [{ id: 'five', label: 'Five tasks, each with the prompt you will use', ph: '1. Weekly grocery plan: "Plan meals for 4 people…"', long: true }], rubric: 'Check: are these tasks good fits for AI (language work)? Is each prompt specific enough with a clear role, task and limits? Improve the weakest prompt.' },
},
9: {
  clips: ['c-exec2', 'c-exec'],
  intro: 'What if the AI already knew your shop, your rules and your style, every single time? That is what a custom assistant is.',
  outro: 'Identity. Knowledge. Behaviour. Boundaries. Then test it, catch the slip, and fix the rule.',
  case: { year: '2024', title: 'When a chatbot made a promise', body: 'In Moffatt v. Air Canada, the airline\'s website chatbot told a grieving customer he could claim a bereavement discount after travelling. The airline\'s real policy said otherwise, and it argued the chatbot was responsible for its own words. In February 2024 a Canadian tribunal rejected that and ordered Air Canada to pay. A business owns what its assistant says.', lesson: 'Boundaries are not optional. Write down what your assistant must never promise.' },
  kit: [
    { title: 'Assistant instructions template', text: 'IDENTITY: You are [name], the assistant for [business/role].\nKNOWLEDGE: [facts: hours, prices, policies].\nBEHAVIOUR: [tone, language, length].\nBOUNDARIES: Never [promise discounts / give medical advice / …]. If unsure, say [fallback].' },
    { title: 'Stress-test prompt', text: 'Act as a difficult customer. Ask me 10 tricky questions designed to make my assistant break its rules.' },
  ],
  project: { title: 'Your assistant spec', brief: 'Write the four-part instructions for an assistant you would actually use.', fields: [{ id: 'i', label: 'Identity', ph: 'You are…' }, { id: 'k', label: 'Knowledge', ph: 'Facts it must use', long: true }, { id: 'b', label: 'Behaviour', ph: 'Tone, language, length' }, { id: 'x', label: 'Boundaries', ph: 'Never… If unsure…', long: true }], rubric: 'Review all four parts. Focus on Boundaries: list 3 risky situations this assistant could face that the boundaries do not yet cover, and suggest rules for them.' },
},
10: {
  clips: ['c-phone-hands', 'c-elder-smart'],
  intro: 'AI can now look at a photograph and talk about it. Bills, labels, forms, handwriting, all of it.',
  outro: 'Photograph the problem, not your identity. And check every number that matters.',
  case: { year: 'Scenario', title: 'The medicine strip', body: 'A son living away from home asked his father to photograph a new medicine strip. AI read the name and explained, in plain words, what it is usually prescribed for and common side effects to watch. He then confirmed the dose with the pharmacist, because the photo was slightly blurred and the strength printed on the foil was hard to read.', lesson: 'Use vision AI to understand. Use people and the original to confirm.' },
  kit: [
    { title: 'Prompt: read this bill', text: 'Read this bill. List every charge with its amount, explain any I might not understand, and tell me the due date. Say clearly if any number is hard to read.' },
    { title: 'Prompt: handwriting to table', text: 'Turn the handwritten list in this photo into a neat table with columns [item, quantity, price]. Mark anything you could not read with "?".' },
  ],
  project: { title: 'Photos worth asking about', brief: 'Plan three real uses for photo questions, and what you will hide each time.', fields: [{ id: 'uses', label: 'Three photos you could ask AI about, and your question for each', ph: 'Electricity bill: why is it higher this month?', long: true }, { id: 'hide', label: 'What personal details you will crop or blur', ph: 'Account number, address…' }], rubric: 'Check: are the uses realistic and helpful? Is the privacy plan sufficient (names, account numbers, addresses, faces of others)? Add anything missing.' },
},
11: {
  clips: ['c-office', 'c-team'],
  intro: 'The people who gain the most from AI are not the most technical. They are the ones who notice their repeated work.',
  outro: 'Draft, assist, or keep human. Pick one task, use AI for it every day this week, and measure the time you get back.',
  case: { year: '2023', title: 'The jagged frontier', body: 'Researchers from Harvard Business School and Boston Consulting Group gave 758 consultants realistic tasks, some with GPT-4 and some without. On tasks within AI\'s strengths, those using it finished about 12% more tasks, 25% faster, with work rated over 40% higher in quality. But on a task just outside its strengths, consultants using AI were 19 percentage points less likely to get the right answer. The researchers called this the "jagged frontier".', lesson: 'AI makes you much better at some tasks and worse at others. Knowing which is the skill.' },
  kit: [
    { title: 'Prompt: find my AI tasks', text: 'Here is what I do in a typical week: [list]. Sort these into "AI can draft", "AI can assist me", and "keep human", with one line of reasoning each. Then pick the single best task to start with.' },
    { title: 'Prompt: build a reusable prompt', text: 'I do this task every week: [task]. Write me a reusable prompt template with [placeholders] that I can fill in each time.' },
  ],
  project: { title: 'Your 30-day AI plan', brief: 'Turn this module into a plan you will actually follow.', fields: [{ id: 'role', label: 'Your work or role', ph: 'e.g. I run a tuition centre with 40 students' }, { id: 'tasks', label: 'Your tasks sorted into draft / assist / keep human', ph: 'Draft: weekly parent update…', long: true }, { id: 'start', label: 'The one task you will start with, and how you will measure time saved', ph: '' }], rubric: 'Check: are tasks sorted sensibly (sensitive or relationship work kept human; decisions only assisted)? Is the starting task realistic? Give a week-by-week suggestion for the 30 days in 4 short lines.' },
},
12: {
  clips: ['c-elder-phone', 'c-tower'],
  intro: 'The final module is about judgement: fairness, privacy, and protecting yourself and your family.',
  outro: 'Curious. Careful. In control. That is what being good with AI really means. Congratulations.',
  case: { year: '2023–24', title: 'Two warnings from big companies', body: 'In 2023, Samsung engineers pasted confidential source code and meeting notes into ChatGPT to get help, and the company soon restricted generative AI tools on work devices. In early 2024, an employee of the engineering firm Arup in Hong Kong joined a video call with what looked like his CFO and colleagues, all deepfakes, and transferred about US$25 million to fraudsters.', lesson: 'Never paste what you would not post publicly, and verify any urgent money request through another channel.' },
  kit: [
    { title: 'Prompt: bias check', text: 'Review the text below for assumptions about gender, age, caste, religion, region or class. Point out anything unfair and suggest neutral wording.\n\n"""[paste]"""' },
    { title: 'Family safety message', text: 'Write a short WhatsApp message in [language] for my elderly parents explaining that AI can fake voices and videos, and that they should always call me back on my usual number before sending money.' },
  ],
  project: { title: 'Your personal AI rules (capstone)', brief: 'Write the five rules you will follow when using AI. This completes your AI Playbook.', fields: [{ id: 'rules', label: 'Your five rules', ph: '1. I never paste… 2. I always check… ', long: true }, { id: 'next', label: 'The first thing you will do with AI after this course', ph: '' }], rubric: 'Check the five rules cover: privacy, verification, responsibility/ownership, bias awareness, and scam safety. Note any missing area and congratulate the learner on completing the course.' },
},
};
