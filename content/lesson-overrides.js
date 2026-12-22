// Server-only lesson data changes: Role-Task-Limits prompt kits and the Role-Task-Limits lesson.
// Runs on the server after course-data.js and course-extra.js. Paid text never reaches trial visitors.
window.GM = window.GM || {};
(function () {
const NO_GUESS = 'If you are not sure about anything, say "I am not sure". Do not guess or make things up.';
GM.rtl = GM.rtl || ((role, task, limits) => `ROLE: You are ${role}.\nTASK: ${task}\nLIMITS: ${limits ? limits + ' ' : ''}${NO_GUESS}`);
const P = (title, role, task, limits) => ({ title, text: GM.rtl(role, task, limits) });
// Field kits: every prompt in Role → Task → Limits form.
const KITS = {
  1: [P('See the guessing', 'a patient teacher', 'Finish this sentence in 5 different ways, from most likely to least likely: "On a rainy evening, the best thing to eat is ___". Explain each in one line.', 'Keep it under 100 words. Use simple English.'),
      P('Explain AI simply', 'a friendly teacher for a college student', 'Explain how ChatGPT works using one example from daily life.', 'Under 60 words. No technical words.')],
  2: [P('Make my request shorter', 'an editor', 'Rewrite my request below so it is short and clear, without losing any detail. Show only the new version.\n\n[paste your request]', 'Do not add new information.'),
      P('Best of both languages', 'a helpful assistant who speaks Tamil', 'Think about this task in English, then give the final answer in simple spoken Tamil: [your task]', 'Use Tamil script. Keep it under 100 words.')],
  3: [P('Safe facts (low temperature)', 'a careful expert', 'Answer this question with standard, well-known information only: [your question]', 'Do not give opinions. Mark anything uncertain.'),
      P('Fresh ideas (high temperature)', 'a creative ideas partner', 'Give me 10 unusual ideas for [your topic]. Number them.', 'Avoid common, obvious ideas. One line each.')],
  4: [P('Honest mode', 'a careful, honest assistant', 'Answer this question: [your question]', 'Mark any part you are less sure about.'),
      P('Check your own answer', 'a strict fact-checker', 'List every fact in your last answer (names, numbers, dates) and rate each as high, medium or low confidence.', 'Do not add new facts.')],
  5: [P('The Role-Task-Limits template', '[who the AI should be]', '[exactly what to do, with all the details: who it is for, dates, amounts, and the format you want]', '[what it must not do: length, tone, things to avoid].'),
      P('Example: school trip message', 'a friendly class teacher', 'Write a WhatsApp message to parents about the Class 5 trip to Mahabalipuram on 14 Feb. Bus at 7:30 am. Fee ₹450, pay by 7 Feb. Bring lunch and a cap.', 'Under 80 words. Simple English. Do not add any date, time or fee I did not give.'),
      P('Let AI ask first', '[who the AI should be]', '[your task]. Before you start, ask me up to 3 questions about anything important that is missing.', 'Do not start writing until I answer.')],
  6: [P('Answer only from my document', 'a careful reader', 'Answer my question using only the document below. Quote the sentence you used.\n\nQuestion: [your question]\n\n"""[paste document]"""', 'If the answer is not in the document, say "The document does not say". Do not use outside knowledge.'),
      P('Summary with actions', 'a busy person\'s assistant', 'Summarise the document below in 5 short points, then list every action I must take, with dates.\n\n"""[paste]"""', 'Do not add anything that is not in the document.')],
  7: [P('Fact-checker', 'a strict fact-checker', 'List every fact in the text below and tell me which official website I should check each one on.\n\n"""[paste]"""', 'Do not say a fact is true unless you are sure.'),
      P('Find the weak spots', 'a critical reviewer', 'Give the 3 strongest reasons your previous answer could be wrong or out of date.', 'Be honest. Do not defend the answer.')],
  8: [P('Polite no', 'a kind, clear writer', 'Someone asked me to [request]. Write 3 short ways to say no and keep the friendship: warm, firm, and with an alternative.', 'Each under 40 words. Do not make excuses I did not give.'),
      P('Formal letter', 'an experienced office assistant', 'Write a formal letter to [who] about [issue]. Facts: [facts].', 'Under 150 words. Firm but polite. Use [brackets] for any detail I did not give. Do not invent names, numbers or dates.'),
      P('Translate the natural way', 'a native [language] speaker', 'Translate this the way you would say it to [person], not word for word: [text]', 'Keep the same meaning. Do not add or remove ideas.')],
  9: [P('My business helper', 'the WhatsApp helper for [business name]', 'Answer customer questions using only these facts: timings [ ], prices [ ], delivery [ ], payment [ ].', 'Be polite and short. Do not promise discounts or anything not listed. If you do not know, say "Let me check with the owner".'),
      P('Test my helper', 'a difficult customer', 'Ask me 10 tricky questions that try to make my helper break its rules.', 'One question at a time. Do not be rude.')],
  10: [P('Read this bill', 'a careful bill reader', 'Read the bill in this photo. List every charge with its amount and tell me the due date.', 'If any number is hard to read, say so. Do not guess numbers.'),
       P('Handwriting to table', 'a neat typist', 'Turn the handwritten list in this photo into a table: item, quantity, price.', 'Write "?" for anything you cannot read. Do not guess.')],
  11: [P('Find my AI jobs', 'a practical work coach', 'Here is what I do every week: [list]. Sort each task into "AI can draft", "AI can help" or "keep human", with one reason each.', 'Be realistic. Do not suggest tools that need coding.'),
       P('Make a reusable prompt', 'a prompt-writing expert', 'I do this task every week: [task]. Write a Role-Task-Limits prompt with [brackets] I can fill in each time.', 'Keep it under 80 words.')],
  12: [P('Bias check', 'a fair and careful editor', 'Check the text below for unfair ideas about gender, age, caste, religion, region or class. Suggest fair wording.\n\n"""[paste]"""', 'Do not change the meaning. Only point out real problems.'),
       P('Family safety message', 'a caring family member', 'Write a short WhatsApp message in [language] for my parents: AI can fake voices and videos, so always call me back on my known number before sending money.', 'Under 60 words. Simple words. Do not scare them.')],
};
Object.entries(KITS).forEach(([id, kit]) => { if (GM.EXTRA?.[id]) GM.EXTRA[id].kit = kit; });

// Module 5 becomes Role → Task → Limits.
const m5 = GM.MODULES?.find(m => m.id === 5);
if (m5) {
  m5.title = 'Role, Task, Limits';
  m5.summary = 'Three parts of every good question to AI.';
  m5.body = `
<p>Short, unclear questions get average answers. AI fills every gap with a guess. The fix is simple: always give three parts.</p>
<div class="bigidea">Role → Task → Limits. Who to be, what to do, and what not to do.</div>
<table>
  <tr><th>Part</th><th>Ask yourself</th><th>Example</th></tr>
  <tr><td><b>Role</b></td><td>Who should AI be?</td><td>"You are a friendly class teacher."</td></tr>
  <tr><td><b>Task</b></td><td>What exactly should it do? Give the details.</td><td>"Write a WhatsApp message to parents. Trip on 14 Feb, bus at 7:30 am, fee ₹450."</td></tr>
  <tr><td><b>Limits</b></td><td>What must it NOT do?</td><td>"Under 80 words. Do not guess any date or fee. If unsure, say so."</td></tr>
</table>
<div class="analogy"><b>Like a tailor.</b> "Make me a shirt" gets any shirt. "Size 40, cotton, for a wedding, no pocket" gets <em>your</em> shirt.</div>
<h2>Why Limits matter most</h2>
<p>Without limits, AI writes too much and fills gaps with guesses. "Do not guess. If you are not sure, say so." is the most useful line you will ever add.</p>`;
  m5.quiz = [
    { q: 'What are the three parts of a good prompt?', opts: ['Hello, Question, Thanks', 'Role, Task, Limits', 'Short, Long, Medium'], a: 1, why: 'Role (who to be), Task (what to do, with details) and Limits (what not to do).' },
    { q: 'The AI added a fee you never gave it. What was missing?', opts: ['A Limit like "Do not guess any fee"', 'A longer Role', 'Nothing, this is normal'], a: 0, why: 'Limits stop the AI from filling gaps with guesses.' },
    { q: '"You are a friendly class teacher." Which part is this?', opts: ['Task', 'Limits', 'Role'], a: 2, why: 'It tells the AI who to be: the Role.' },
  ];
}
if (GM.EXTRA?.[5]) GM.EXTRA[5].project = { title: 'Your first Role-Task-Limits prompt', brief: 'Write a prompt for a real job you have this week. Friend will check each part.',
  fields: [{ id: 'r', label: 'Role: who should AI be?', ph: 'You are…' }, { id: 't', label: 'Task: what exactly should it do? Add the details.', ph: 'Write / plan / explain… for… with these facts…', long: true }, { id: 'l', label: 'Limits: what must it NOT do?', ph: 'Under 80 words. Do not guess. Do not…' }],
  rubric: 'Score Role, Task and Limits from 1 to 5 each, with one short reason. Check the Limits include "do not guess" or similar. Then show an improved version in the format ROLE / TASK / LIMITS.' };
if (GM.EXTRA?.[3]) GM.EXTRA[3].intro = 'Ask an AI the same question twice, and you may get two different answers. That is not a mistake. It is a setting called temperature: AI\'s creativity dial.';
if (GM.EXTRA?.[5]) GM.EXTRA[5].outro = 'Role. Task. Limits. Who to be, what to do, and what not to do. Give all three, and the AI stops guessing and starts helping.';
})();
