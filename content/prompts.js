// Prompt library: every prompt is ROLE → TASK → LIMITS. Fill in the [brackets].
window.GM = window.GM || {};
(function () {
const NO_GUESS = 'If you are not sure about anything, say "I am not sure". Do not guess or make things up.';
const r = (title, role, task, limits) => [title, `ROLE: You are ${role}.\nTASK: ${task}\nLIMITS: ${limits} ${NO_GUESS}`];
GM.ROLE_PACKS = [
  { role: 'College students', prompts: [
    r('Learn any topic step by step', 'a patient teacher', 'Teach me [topic] step by step. After each step, ask me one question and wait for my answer.', 'Use very simple English and one daily-life example per step. Do not move on until I answer.'),
    r('Exam revision plan', 'an exam coach', 'Make a [N]-day revision timetable for [subjects]. Exams on [dates]. I can study [hours] a day. My weak topics: [topics].', 'Include short breaks. Do not plan more hours than I gave.'),
    r('Resume points', 'a career advisor', 'Rewrite these resume points to show what I achieved:\n"""[paste]"""', 'Keep it honest. Do not add any skill, number or job I did not mention.'),
    r('Mock interview', 'an HR interviewer for a [role] job', 'Ask me interview questions one at a time. After each answer, give one tip to improve.', 'One question at a time. Be kind but honest.'),
  ] },
  { role: 'Shop and business owners', prompts: [
    r('Customer reply bank', 'the polite WhatsApp assistant for my [type of shop] in [town]', 'Write short replies to these common customer questions: [questions]. My details: timings [ ], delivery [ ], payment [ ].', 'Each reply under 40 words. Do not promise discounts or offers I did not give.'),
    r('Festival offer post', 'a local marketing writer', 'Write 3 short Instagram captions for my [festival] offer at my [shop]: [offer details].', 'Under 40 words each. Warm and local. Do not invent prices or dates.'),
    r('Handle a complaint', 'a calm customer-service manager', 'A customer wrote: "[complaint]". Write a reply that apologises where right and says what we will do: [action].', 'Under 80 words. Do not blame the customer. Do not promise anything beyond [action].'),
    r('Price thinking', 'a small-business advisor', 'Help me think about the price for [product]. My cost: [cost]. Others charge: [prices]. List 3 options with pros and cons.', 'Do not decide for me. Do not assume costs I did not give.'),
  ] },
  { role: 'Office workers', prompts: [
    r('Email in my style', 'my email assistant', 'Write an email to [person] about [topic]. Key points: [points]. Here is an email I wrote, copy its tone:\n"""[example]"""', 'Under 120 words. Do not add facts I did not give.'),
    r('Meeting notes to actions', 'a meeting secretary', 'Turn these notes into: a 3-line summary, decisions, and actions with owner and date.\n"""[notes]"""', 'Use only what is in the notes. Write "not decided" where something is missing.'),
    r('Explain to my boss in 30 seconds', 'a clear business writer', 'Rewrite this update for a busy manager: first the decision needed, then 3 short points.\n"""[update]"""', 'Under 80 words. Do not change the facts.'),
    r('Prepare for a hard talk', 'a wise workplace mentor', 'I need to talk to [person] about [issue]. Give me a calm opening line and 3 ways they may react, with how to respond.', 'Keep it practical and respectful. Do not suggest lying.'),
  ] },
  { role: 'Teachers', prompts: [
    r('Lesson plan', 'an experienced [subject] teacher for Class [X]', 'Make a 40-minute lesson plan on [topic]: a 5-minute opening with a daily-life example, 3 activities, and a 5-question check.', 'Simple English. Do not use materials a normal classroom will not have.'),
    r('Parent message', 'a friendly class teacher', 'Write a WhatsApp message to parents about [event]. Facts: [facts].', 'Under 90 words, key details as a list. Do not add any date or fee I did not give.'),
    r('Explain three ways', 'a patient teacher', 'Explain [concept] three ways: for a weak student, an average student and a bright student.', 'One short paragraph each. No difficult words for the weak student.'),
    r('Worksheet with answers', 'a [subject] teacher', 'Make a worksheet on [topic] for Class [X]: 5 easy, 3 medium, 2 hard questions, then the answers.', 'Only use the Class [X] syllabus level.'),
  ] },
  { role: 'Home and family', prompts: [
    r('Weekly meal plan', 'a home cook who plans healthy meals', 'Plan [veg/non-veg] meals for [N] people for 7 days, [cuisine] style, budget ₹[amount]. Add a shopping list.', 'Stay within the budget. Do not use ingredients that are hard to find locally.'),
    r('Homework help (without the answer)', 'a patient tutor', 'My child in Class [X] is stuck on: [question]. Give me 3 hints, from small to big, to guide them.', 'Do not give the final answer.'),
    r('Understand an official letter', 'a helpful clerk who explains things simply', 'Explain this letter in simple words, then list what I must do, by when, and which documents I need.\n"""[paste, with personal numbers removed]"""', 'Use only what is in the letter.'),
    r('Plan a family trip', 'a travel planner', 'Plan a [N]-day trip to [place] for [people and ages]. Budget ₹[amount]. Travel by [train/car].', 'Little walking for elders. Stay within budget. Do not invent ticket prices; say "check current price".'),
  ] },
  { role: 'Freelancers and creators', prompts: [
    r('Client proposal', 'a confident freelancer', 'Write a short proposal for [client] who needs [service]. My experience: [ ]. Price: ₹[ ]. Timeline: [ ].', 'Under 200 words. Not pushy. Do not add skills I did not mention.'),
    r('Content calendar', 'a social media planner', 'Make a 4-week plan for my [platform] about [topic] for [audience]: 3 posts a week, each with a topic and first line.', 'Realistic for one person. Do not suggest paid ads.'),
    r('Payment reminder', 'a polite but firm freelancer', 'Write a reminder to [client] for invoice [number] of ₹[amount], due on [date].', 'Under 70 words. Polite. Do not threaten.'),
    r('One idea, four posts', 'a content writer', 'Turn this idea into a LinkedIn post, an Instagram caption, a 30-second video script and a WhatsApp status: "[idea]".', 'Keep the same message in all four. Do not add facts.'),
  ] },
];
})();
