// Simple layer: short key points, short true stories, and every prompt written as
// ROLE → TASK → LIMITS. Loaded after course-data.js, course-extra.js, stories.js and tricks.js.
window.GM = window.GM || {};
(function () {
const NO_GUESS = 'If you are not sure about anything, say "I am not sure". Do not guess or make things up.';
GM.rtl = (role, task, limits) => `ROLE: You are ${role}.\nTASK: ${task}\nLIMITS: ${limits ? limits + ' ' : ''}${NO_GUESS}`;
const P = (title, role, task, limits) => ({ title, text: GM.rtl(role, task, limits) });

// Short, plain-English version of each module.
GM.SIMPLE = {
  1: { line: 'AI does not think. It guesses the next word.', points: [
      'AI has read a huge amount of text from books and websites.',
      'When you ask something, it guesses the next word. Then the next. Then the next.',
      'It sounds clever because its guesses are very good. But it is still guessing.'],
    story: ['2018', 'Gmail started finishing people\'s sentences', 'Your phone keyboard does the same: it suggests your next word. ChatGPT is the same idea, much bigger.'] },
  2: { line: 'AI reads words in small pieces called tokens.', points: [
      'AI cuts text into small pieces called tokens. One English word is about one token.',
      'Tamil and Hindi words are often cut into more pieces. More pieces cost more and can lower quality.',
      'AI apps count your usage in tokens. That is why they have limits.'],
    story: ['2023', 'The "language tax"', 'Oxford researchers found the same sentence can use many times more tokens in some languages than in English.'] },
  3: { line: 'Temperature is AI\'s creativity dial.', points: [
      'AI has a setting called "temperature". Think of it as a creativity dial: how adventurous AI is when it picks the next word.',
      'Low temperature (near 0): AI picks the safest word every time. You get the same answer again and again. Good for facts.',
      'High temperature (1 to 2): AI sometimes picks unusual words. You get a new answer each time. Good for ideas.'],
    story: ['Try it', 'Ask the same question twice', 'Ask ChatGPT "give me a name for my tea shop" two times. You will get two different answers.'] },
  4: { line: 'AI can be confident and still wrong.', points: [
      'AI is trained to sound right, not to be right.',
      'When it does not know, it often makes something up. This is called a "hallucination".',
      'Always check names, numbers, dates and sources yourself.'],
    story: ['2023', 'Lawyers fined for fake cases', 'Lawyers in New York used ChatGPT. It invented six court cases. The judge fined them $5,000.'] },
  5: { line: 'Every good prompt has three parts: Role, Task, Limits.', points: [
      'ROLE: tell AI who to be. "You are a friendly class teacher."',
      'TASK: tell AI exactly what to do, with the details. "Write a WhatsApp message to parents about the trip on 14 Feb, ₹450 fee."',
      'LIMITS: tell AI what NOT to do. "Under 80 words. Do not guess any date or fee."'],
    story: ['Tailor', 'Shirt or your shirt?', '"Make me a shirt" gets any shirt. "Size 40, cotton, for a wedding, no pocket" gets your shirt. Prompts work the same way.'] },
  6: { line: 'AI forgets the start of long chats.', points: [
      'AI does not remember like you. The app re-sends the whole chat every time.',
      'It can only read a certain amount at once. This is the "context window".',
      'In long chats it forgets the beginning. Start a new chat for a new topic.'],
    story: ['Try it', 'The forgotten name', 'Tell AI your name, then chat for a very long time. Later it may not know your name.'] },
  7: { line: 'Never trust one AI answer for important things.', points: [
      'For health, money and law, always check with a real source.',
      'Ask AI: "Which parts of your answer could be wrong?"',
      'Check the important facts on an official website.',
      'Use the traffic light: green, use freely; yellow, use and check; red, do not depend on AI.',
      'AI only knows what was written before. It can suggest new ideas; only the real world proves them.'],
    story: ['2023', 'One wrong answer, $100 billion', 'Google\'s Bard made one mistake in its first demo. Google\'s company value fell by about $100 billion.'] },
  8: { line: 'Use AI for everyday jobs: messages, letters, plans.', points: [
      'AI is great for first drafts: messages, letters, plans and lists.',
      'You can ask in English, Tamil or Hindi.',
      'Always read and fix the draft before you send it.'],
    story: ['Daily life', 'Ten minutes saved', 'A leave letter, a complaint, a birthday message. AI writes a first draft in seconds. You make it yours.'] },
  9: { line: 'You can make your own AI helper for your work.', points: [
      'Write the rules once: who the helper is, what it knows, what it must not do.',
      'ChatGPT, Gemini and others let you save these as your own helper.',
      'Test it with tricky questions before customers use it.'],
    story: ['2024', 'The chatbot\'s promise', 'Air Canada\'s website chatbot promised a refund that did not exist. A tribunal said the company must pay.'] },
  10: { line: 'AI can read photos too.', points: [
      'You can send a photo of a bill, a sign or a handwritten list.',
      'AI cuts the photo into small squares and guesses what is there.',
      'Blurry photos give wrong answers. Hide private numbers first.'],
    story: ['Try it', 'Read a bill', 'Send a photo of your electricity bill and ask: "What is the total and the due date?"'] },
  11: { line: 'AI makes you faster at some jobs, slower at others.', points: [
      'AI is good at drafts, summaries and ideas.',
      'For some tasks it gives confident wrong answers.',
      'You decide which jobs to give AI, and you check its work.'],
    story: ['2023', 'Harvard tested 758 consultants', 'With AI they were faster and better on many tasks. But on one tricky task they did worse, because they trusted AI too much.'] },
  12: { line: 'Use AI safely and fairly.', points: [
      'Never paste passwords, Aadhaar numbers or private company data into AI.',
      'AI can copy unfair ideas from its training. Check for bias.',
      'Voices and videos can be faked. Call back on a known number.'],
    story: ['2024', 'A fake video call', 'An employee in Hong Kong sent about US$25 million after a video call with a fake boss made by AI.'] },
};

if (GM.STORIES) GM.STORIES[5] = [
  { cap: 'Ask a tailor to "make a shirt" and you get any shirt.', html: '<div class="s-row seq"><div class="s-card bad">"Make me a shirt"<span>any size, plain white</span></div><div class="s-card good">"Size 40, cotton, for a wedding"<span>made for you</span></div></div>' },
  { cap: 'Unclear prompts work the same way. AI fills every gap with a guess.', html: '<div class="s-chat seq"><div class="s-msg user">Write about the school trip.</div><div class="s-msg model dull">School trips are a wonderful opportunity for students…</div></div>' },
  { cap: 'Always give three parts: Role, Task, Limits.', dur: 7, html: '<div class="s-rtcf seq"><div><b>R</b>ole<span>a friendly class teacher</span></div><div><b>T</b>ask<span>message parents: 14 Feb, 7:30 am, ₹450</span></div><div><b>L</b>imits<span>under 80 words, do not guess</span></div></div>' },
  { cap: 'Now the answer is clear, short and correct.', html: '<div class="s-chat seq"><div class="s-msg model good">Dear parents, Class 5 is going to Mahabalipuram!<br>• 14 Feb, bus at 7:30 am<br>• Fee ₹450 by 7 Feb<br>• Bring lunch and a cap</div></div>' },
  { cap: 'The most useful limit of all: "Do not guess. If you are not sure, say so."', html: '<div class="s-stack seq"><div class="s-big">"Do not guess."</div></div>' },
];
if (GM.STORIES?.[3] && !GM.STORIES[3].tempIntro) {
  GM.STORIES[3].splice(1, 0,
    { cap: 'The reason is a setting called temperature. Think of it as a creativity dial.', html: '<div class="s-stack seq"><div class="s-dial" style="--a:0deg"><i></i><small>Temperature</small></div><div class="s-big">A creativity dial</div></div>' },
    { cap: 'Why "temperature"? In science, heat makes things move in more random ways. Same idea: higher temperature, more random word choices.', html: '<div class="s-row seq"><div class="s-card">Cold<span>calm, predictable</span></div><div class="s-card">Hot<span>random, surprising</span></div></div>' });
  GM.STORIES[3].tempIntro = true;
}
if (GM.TRICKS) GM.TRICKS[5] = { name: 'The three-card trick', steps: [
  { say: 'Three cards. Alone, each one is weak.', show: '<div class="tk-cards"><span>Role</span><span>Task</span><span>Limits</span></div>' },
  { say: 'Put them together…', wave: true, show: '<div class="tk-cards tk-stack"><span>Role</span><span>Task</span><span>Limits</span></div>' },
  { say: 'Who to be, what to do, what not to do. Now the AI has nothing left to guess.', show: '<p class="tk-small">Role → Task → Limits</p>' },
] };

// "What is a context window?" explainer for lesson 6 (Learn step). Plain words, both languages.
(function () {
  const EN = {
    title: 'What is a context window?',
    lead: 'Think of AI working at a desk.',
    desk: 'Everything on the desk, the AI can see: your messages, its answers, and anything you paste. That desk is the context window. The desk has a fixed size. When it is full, the oldest papers fall off the back, and the AI cannot see them any more.',
    tryIt: 'Add messages and watch the desk fill up.',
    add: 'Add a message', reset: 'Start a new chat',
    msgs: ['Hi, my name is Priya.', 'I run a small bakery.', 'Write a post for our cake.', 'Make it shorter.', 'Now one for cookies.', 'Add a festival offer.', 'Write it in Tamil too.', 'Now a Diwali poster line.', 'What is my name?'],
    onDesk: n => `${n} of 6 on the desk`, fell: 'fell off',
    ask: 'The AI can no longer see "Hi, my name is Priya." So it may not know her name.',
    sizeTitle: 'How big is the desk?',
    sizes: [['A small desk', 'about 8,000 tokens', '≈ 6,000 words, about 12 pages. Small models on phones.'], ['A large desk', 'about 128,000 tokens', '≈ 100,000 words, a whole thick book. Many popular chat apps.'], ['A huge desk', '1 million tokens or more', '≈ 750,000 words, several books. Some top models.']],
    sizeNote: 'Desk size is counted in tokens, the small word pieces from lesson 2.',
    tipsTitle: 'Four easy habits',
    tips: ['New topic? Start a new chat. A clean desk works best.', 'In long chats, repeat the important facts: "Reminder: my budget is ₹20,000."', 'Even a big desk gets messy. AI pays less attention to things in the middle.', 'Chat too long? Ask: "Summarise our chat in 5 lines." Start a new chat and paste the summary.'],
  };
  const TA = {
    title: 'கான்டெக்ஸ்ட் விண்டோ என்றால் என்ன?',
    lead: 'AI ஒரு மேசையில் வேலை செய்வதாக நினைத்துப் பாருங்கள்.',
    desk: 'மேசையில் இருக்கும் எல்லாவற்றையும் AI பார்க்கும்: உங்கள் செய்திகள், அதன் பதில்கள், நீங்கள் ஒட்டும் எதுவும். அந்த மேசைதான் கான்டெக்ஸ்ட் விண்டோ. மேசைக்கு ஒரு நிலையான அளவு உண்டு. நிறைந்துவிட்டால், பழைய காகிதங்கள் பின்னால் விழுந்துவிடும்; AI-க்கு அவை இனி தெரியாது.',
    tryIt: 'செய்திகளைச் சேர்த்து, மேசை நிறைவதைப் பாருங்கள்.',
    add: 'ஒரு செய்தி சேர்', reset: 'புதிய உரையாடல் தொடங்கு',
    msgs: ['வணக்கம், என் பெயர் பிரியா.', 'நான் ஒரு சிறிய பேக்கரி நடத்துகிறேன்.', 'எங்கள் கேக்குக்கு ஒரு போஸ்ட் எழுது.', 'இன்னும் சுருக்கமாக.', 'இப்போது குக்கீஸுக்கு ஒன்று.', 'ஒரு பண்டிகைச் சலுகை சேர்.', 'தமிழிலும் எழுது.', 'இப்போது தீபாவளி போஸ்டர் வரி.', 'என் பெயர் என்ன?'],
    onDesk: n => `மேசையில் 6-ல் ${n}`, fell: 'விழுந்தது',
    ask: '"வணக்கம், என் பெயர் பிரியா" இப்போது AI-க்குத் தெரியாது. அதனால் அவர் பெயர் அதற்குத் தெரியாமல் போகலாம்.',
    sizeTitle: 'மேசை எவ்வளவு பெரியது?',
    sizes: [['சிறிய மேசை', 'சுமார் 8,000 டோக்கன்கள்', '≈ 6,000 வார்த்தைகள், சுமார் 12 பக்கங்கள். போன்களில் உள்ள சிறிய மாடல்கள்.'], ['பெரிய மேசை', 'சுமார் 1,28,000 டோக்கன்கள்', '≈ 1,00,000 வார்த்தைகள், ஒரு முழு தடிமனான புத்தகம். பல பிரபல சாட் ஆப்கள்.'], ['மிகப் பெரிய மேசை', '10 லட்சம் டோக்கன்கள் அல்லது அதிகம்', '≈ 7,50,000 வார்த்தைகள், பல புத்தகங்கள். சில உயர்நிலை மாடல்கள்.']],
    sizeNote: 'மேசையின் அளவு டோக்கன்களில் எண்ணப்படுகிறது; பாடம் 2-ல் கற்ற சிறு வார்த்தைத் துண்டுகள்.',
    tipsTitle: 'நான்கு எளிய பழக்கங்கள்',
    tips: ['புதிய தலைப்பா? புதிய உரையாடல் தொடங்குங்கள். சுத்தமான மேசை சிறப்பாக வேலை செய்யும்.', 'நீண்ட உரையாடலில் முக்கிய உண்மைகளை மீண்டும் சொல்லுங்கள்: "நினைவூட்டல்: என் பட்ஜெட் ₹20,000."', 'பெரிய மேசையும் குழப்பமாகலாம். நடுவில் உள்ளவற்றை AI குறைவாகக் கவனிக்கும்.', 'உரையாடல் மிக நீளமா? "நம் உரையாடலை 5 வரிகளில் சுருக்கு" என்று கேளுங்கள். புதிய உரையாடலில் அந்தச் சுருக்கத்தை ஒட்டுங்கள்.'],
  };
  if (GM.SIMPLE?.[6]) GM.SIMPLE[6].explain = (GM.lang?.() === 'ta') ? TA : EN;
})();
})();
