// Learn step detail: for every key point, one plain "how it works" line and one real example.
// Loaded after ta.js. Index order matches GM.SIMPLE[n].points.
window.GM = window.GM || {};
(function () {
const EN = {
  1: [
    ['It read billions of pages: websites, books, news. It did not memorise them. It learned patterns: which words usually come after which.', 'After "Happy", it has seen "birthday" millions of times. So "birthday" is a very likely next word.'],
    ['Each time, it picks a likely next word, adds it, and guesses again. A full answer is hundreds of small guesses in a row.', '"The capital of Tamil Nadu is…" → "Chennai". Not because it looked it up, but because these words usually come together.'],
    ['Good guesses look like understanding. But there is no fact-checking step inside. If the pattern is wrong, the answer is wrong, said just as confidently.', 'Ask about a small local shop it never read about. It may still describe it, using how shops are usually described.'],
  ],
  2: [
    ['A token is a piece of a word. Common words are one token. Long or rare words are split into parts.', '"cat" = 1 token. "unbelievable" = "un" + "believ" + "able" = 3 tokens.'],
    ['AI learned mostly from English, so it knows fewer whole pieces in Tamil and Hindi and cuts them smaller.', '"hello" is 1 token. "வணக்கம்" can be several tokens. The same message in Tamil can cost a few times more.'],
    ['Everything you send and every word it writes is counted. Free plans allow a fixed amount per hour or day.', 'Pasting a 30-page PDF can use more tokens than 100 short questions. That is why long files hit the limit fast.'],
  ],
  3: [
    ['For every next word, AI has a list of choices with chances. Temperature decides: always take the top choice, or sometimes a less likely one.', 'After "My tea shop is called…": "Chai Point" 40%, "Tea Time" 20%, "Kettle Kingdom" 2%.'],
    ['It takes the top word every time, so the answer barely changes. Exact and steady.', 'Use low for: a bill total, a formula, a translation, facts for an exam.'],
    ['Less likely words get a chance. More surprising, but also more mistakes.', 'Use high for: shop names, poem lines, festival post ideas. In chat apps you cannot see the dial, so say "give me 10 wild ideas" or "be exact".'],
  ],
  4: [
    ['It learned how answers usually sound, not how to check them. A wrong answer and a right one come out in the same confident tone.', 'Ask "Who won the 1987 Tamil Nadu school chess title?" It may give a name, a school and a score, all invented.'],
    ['Made-up facts are most common for small places, recent news, exact numbers, quotes, book titles and links.', 'It can invent a website link that looks real but opens nothing, or a court case that never happened.'],
    ['Check anything you will act on, share or sign. Ask it for sources, then open them yourself.', 'Medicine dose → check the strip or ask a pharmacist. Exam date → check the official website.'],
  ],
  5: [
    ['The role sets the tone and level. A teacher explains simply. A lawyer is careful.', '"You are a friendly class 8 science teacher" gives simple words and everyday examples.'],
    ['The exact job, plus the details only you know: who, what, when, how much.', 'Vague: "Write a message about a trip." Clear: "Trip to Vandalur Zoo on 14 Feb, bus at 7 am, ₹450, reply by 10 Feb."'],
    ['Limits stop guessing and rambling: length, language, format, and what not to invent.', '"Under 80 words. Tamil and English. Do not add any date or fee I did not give."'],
  ],
  6: [
    ['The AI model itself keeps nothing between messages. The app sends your whole chat again with each new message, so it looks like memory.', 'Message 20 carries messages 1 to 19 with it, every time.'],
    ['That limit is the context window, like the space on a desk. When the chat gets bigger, the oldest parts drop off.', 'Try the desk below: add messages and watch the first ones fall off.'],
    ['Old topics also confuse it. A fresh chat gives clean, focused answers.', 'Finished your resume? Open a new chat for the birthday party plan.'],
  ],
  7: [
    ['AI can be wrong, and on these topics a mistake costs health, money or trouble with the law.', 'AI says two tablets are safe together → confirm with a doctor or pharmacist before you take them.'],
    ['AI can often spot its own weak points when asked. It is a quick first check, not proof.', 'After a tax answer, ask: "Which parts could be wrong or out of date for India this year?"'],
    ['Use the official source: government sites, your bank\'s own app, the company\'s own page.', 'Scholarship last date → the official scholarship portal, not a forwarded message or an AI answer.'],
    ['Green: drafts, summaries, translation, brainstorming, explaining a topic. Yellow: facts, numbers, dates, research, recent news, anything for customers. Red: medical, legal or money decisions, emergencies, passwords and OTPs, decisions about people.', 'A birthday wish is green. A scholarship deadline is yellow. Whether to stop a medicine is red.'],
    ['AI answers from patterns in text it read before a certain date. It does not look up research papers, and it can even invent papers that do not exist. Recent news, your local facts and rare topics are its weak spots. It can mix known ideas into new suggestions, but it cannot test anything in the real world.', 'Ask AI for 10 new snack ideas for your shop: very useful. Which one will sell? Only a small batch sold to real customers can tell you.'],
  ],
  8: [
    ['Tell it the situation, who it is for and the tone. It writes a first draft in seconds.', '"Write a leave letter to my HOD for 2 days, sister\'s wedding, polite, 5 lines."'],
    ['Type in the language you think in. Ask for the reply in the language the reader prefers.', 'Type "அம்மாவுக்குப் பிறந்தநாள் வாழ்த்து எழுது" and ask for it in Tamil or English.'],
    ['AI may add wrong details or sound too formal. Fix names, dates and amounts, and make it sound like you.', 'Change "I humbly request your kind self" to how you really talk to your manager.'],
  ],
  9: [
    ['Role, Task, Limits saved once, plus the facts it needs: prices, timings, rules.', '"You answer customers of Priya Bakery. Prices: … Open 8 am to 9 pm. Never promise delivery times."'],
    ['Save it as a Gem in Gemini, a GPT in ChatGPT or a Project in Claude. Open it any time; the rules are already there.', 'A "Shop reply helper": paste a customer question, get a reply in your shop\'s style.'],
    ['Try questions that could go wrong: discounts, refunds, rude customers, things not on your list.', 'Ask it "Can I get 50% off?" If it says yes, add a limit: "Never offer discounts."'],
  ],
  10: [
    ['A photo works like text: AI turns it into pieces it can read, then answers your question about it.', 'Photo of a handwritten shopping list → "Type this list and add up the prices."'],
    ['It is still guessing, from patterns in millions of photos. It can misread numbers and small print.', 'A blurry "7" read as "1" on a bill changes the total.'],
    ['Use a clear, bright, straight photo. Cover Aadhaar, account and phone numbers before you send.', 'Crop the bill to just the amount and due date.'],
  ],
  11: [
    ['These are jobs where a rough first version saves time, and you can easily see if it is good.', 'Turn a 10-page circular into 5 points. Get 20 Instagram caption ideas.'],
    ['Jobs that need exact facts, fresh information or careful judgement are where AI fails quietly.', 'Working out your GST, today\'s gold rate, or whether a contract clause is fair.'],
    ['Give AI the first draft. Keep the final decision. The more it matters, the more you check.', 'Wedding invitation wording: AI drafts, family checks. A loan decision: you and the bank decide.'],
  ],
  12: [
    ['What you type into AI apps can be stored, and sometimes read by people who improve the AI.', 'Write "my Aadhaar number" or "XXXX" instead of the real number. Never paste an OTP or password.'],
    ['AI learned from the internet, which has unfair ideas about gender, caste, region and more. It can repeat them.', 'Ask for "a story about a doctor and a nurse" and notice who is shown as which. Ask it to be fair, and check.'],
    ['AI can copy a voice from a short clip and a face from photos. An urgent money request is the warning sign.', '"Amma, I am in trouble, send ₹20,000 now" on a call → hang up and call back on the number you saved.'],
  ],
};
const TA = {
  1: [
    ['இணையதளங்கள், புத்தகங்கள், செய்திகள் என கோடிக்கணக்கான பக்கங்களைப் படித்தது. அவற்றை மனப்பாடம் செய்யவில்லை. எந்த வார்த்தைக்குப் பிறகு எந்த வார்த்தை வரும் என்ற வடிவங்களைக் கற்றது.', '"Happy"-க்குப் பிறகு "birthday" என்பதை லட்சக்கணக்கான முறை பார்த்திருக்கிறது. அதனால் "birthday" அடுத்த வார்த்தையாக வர வாய்ப்பு அதிகம்.'],
    ['ஒவ்வொரு முறையும் வரக்கூடிய ஒரு வார்த்தையைத் தேர்ந்து, சேர்த்து, மீண்டும் யூகிக்கிறது. ஒரு முழுப் பதில் என்பது வரிசையாக நூற்றுக்கணக்கான சிறு யூகங்கள்.', '"தமிழ்நாட்டின் தலைநகரம்…" → "சென்னை". தேடிப் பார்த்ததால் அல்ல; இந்த வார்த்தைகள் பொதுவாக ஒன்றாக வருவதால்.'],
    ['நல்ல யூகங்கள் புரிதல் போலத் தோன்றும். ஆனால் உள்ளே உண்மை சரிபார்ப்பு இல்லை. வடிவம் தவறானால், பதிலும் தவறு; அதே நம்பிக்கையுடன்.', 'அது படிக்காத ஒரு சிறிய உள்ளூர்க் கடை பற்றிக் கேளுங்கள். கடைகள் பொதுவாக எப்படி விவரிக்கப்படுமோ அப்படியே விவரிக்கலாம்.'],
  ],
  2: [
    ['டோக்கன் என்பது ஒரு வார்த்தையின் துண்டு. பொதுவான வார்த்தைகள் ஒரு டோக்கன். நீளமான அல்லது அரிய வார்த்தைகள் பல துண்டுகளாகப் பிரியும்.', '"cat" = 1 டோக்கன். "unbelievable" = "un" + "believ" + "able" = 3 டோக்கன்.'],
    ['AI பெரும்பாலும் ஆங்கிலத்திலிருந்து கற்றது. அதனால் தமிழ், இந்தியில் முழுத் துண்டுகள் குறைவாகத் தெரியும்; சிறிதாக வெட்டுகிறது.', '"hello" = 1 டோக்கன். "வணக்கம்" பல டோக்கன்கள் ஆகலாம். அதே செய்தி தமிழில் சில மடங்கு அதிகச் செலவாகலாம்.'],
    ['நீங்கள் அனுப்புவதும் அது எழுதுவதும் எல்லாம் எண்ணப்படும். இலவசத் திட்டங்கள் மணிக்கு அல்லது நாளுக்கு ஒரு நிலையான அளவு மட்டும் தரும்.', '30 பக்க PDF-ஐ ஒட்டுவது 100 சிறு கேள்விகளை விட அதிக டோக்கன் எடுக்கலாம். அதனால்தான் நீண்ட கோப்புகள் சீக்கிரம் வரம்பைத் தொடுகின்றன.'],
  ],
  3: [
    ['ஒவ்வொரு அடுத்த வார்த்தைக்கும் AI-யிடம் வாய்ப்புகளுடன் ஒரு பட்டியல் உண்டு. டெம்பரேச்சர் முடிவு செய்கிறது: எப்போதும் முதல் தேர்வா, அல்லது சில நேரம் குறைந்த வாய்ப்புள்ளதா.', '"என் டீக்கடையின் பெயர்…": "சாய் பாயிண்ட்" 40%, "டீ டைம்" 20%, "கெட்டில் கிங்டம்" 2%.'],
    ['ஒவ்வொரு முறையும் முதல் வார்த்தையையே எடுக்கும்; பதில் பெரிதாக மாறாது. துல்லியம், நிலைத்தன்மை.', 'குறைவு இதற்கு: பில் மொத்தம், சூத்திரம், மொழிபெயர்ப்பு, தேர்வுக்கான உண்மைகள்.'],
    ['குறைந்த வாய்ப்புள்ள வார்த்தைகளுக்கும் இடம் கிடைக்கும். அதிக ஆச்சரியம், ஆனால் அதிகத் தவறுகளும்.', 'அதிகம் இதற்கு: கடைப் பெயர்கள், கவிதை வரிகள், பண்டிகைப் போஸ்ட் யோசனைகள். சாட் ஆப்களில் டயல் தெரியாது; "10 வித்தியாசமான யோசனைகள் கொடு" அல்லது "துல்லியமாகச் சொல்" என்று கேளுங்கள்.'],
  ],
  4: [
    ['பதில்கள் பொதுவாக எப்படி ஒலிக்கும் என்று கற்றது; அவற்றைச் சரிபார்க்க அல்ல. தவறான பதிலும் சரியான பதிலும் ஒரே நம்பிக்கைத் தொனியில் வரும்.', '"1987 தமிழ்நாடு பள்ளிச் சதுரங்கப் பட்டம் யார் வென்றார்?" என்று கேளுங்கள். பெயர், பள்ளி, மதிப்பெண் எல்லாம் கற்பனையாகச் சொல்லலாம்.'],
    ['சிறிய இடங்கள், சமீபச் செய்திகள், துல்லிய எண்கள், மேற்கோள்கள், புத்தகப் பெயர்கள், இணைப்புகள் பற்றியே கற்பனை உண்மைகள் அதிகம்.', 'உண்மை போலத் தோன்றும், ஆனால் எதையும் திறக்காத இணைப்பை உருவாக்கலாம்; நடக்காத ஒரு வழக்கையும் சொல்லலாம்.'],
    ['நீங்கள் செயல்படப்போகும், பகிரப்போகும், கையெழுத்திடப்போகும் எதையும் சரிபாருங்கள். ஆதாரங்கள் கேட்டு, அவற்றை நீங்களே திறந்து பாருங்கள்.', 'மருந்து அளவு → மாத்திரை அட்டையைப் பாருங்கள் அல்லது மருந்தாளரிடம் கேளுங்கள். தேர்வுத் தேதி → அதிகாரப்பூர்வ இணையதளம்.'],
  ],
  5: [
    ['ரோல் தொனியையும் நிலையையும் அமைக்கிறது. ஆசிரியர் எளிதாக விளக்குவார். வழக்கறிஞர் கவனமாக இருப்பார்.', '"நீங்கள் 8-ம் வகுப்புக்கான நட்பான அறிவியல் ஆசிரியர்" என்றால் எளிய வார்த்தைகளும் அன்றாட உதாரணங்களும் கிடைக்கும்.'],
    ['சரியான வேலை, கூடவே உங்களுக்கு மட்டும் தெரிந்த விவரங்கள்: யார், என்ன, எப்போது, எவ்வளவு.', 'தெளிவில்லாதது: "சுற்றுலா பற்றி ஒரு செய்தி எழுது." தெளிவானது: "பிப் 14 வண்டலூர் உயிரியல் பூங்கா, காலை 7 மணி பஸ், ₹450, பிப் 10-க்குள் பதில்."'],
    ['லிமிட்ஸ் யூகத்தையும் நீட்டலையும் தடுக்கும்: நீளம், மொழி, வடிவம், எதைக் கற்பனை செய்யக் கூடாது.', '"80 வார்த்தைகளுக்குள். தமிழிலும் ஆங்கிலத்திலும். நான் கொடுக்காத எந்தத் தேதியோ கட்டணமோ சேர்க்காதே."'],
  ],
  6: [
    ['AI மாடல் செய்திகளுக்கு இடையே எதையும் வைத்துக்கொள்வதில்லை. ஒவ்வொரு புதிய செய்தியுடனும் ஆப் முழு உரையாடலையும் மீண்டும் அனுப்புகிறது; அதனால் நினைவு போலத் தோன்றுகிறது.', '20-வது செய்தி ஒவ்வொரு முறையும் 1 முதல் 19 வரையிலான செய்திகளையும் சுமந்து செல்கிறது.'],
    ['அந்த வரம்புதான் கான்டெக்ஸ்ட் விண்டோ; ஒரு மேசையின் இடம் போல. உரையாடல் பெரிதானால், பழைய பகுதிகள் விழுந்துவிடும்.', 'கீழே உள்ள மேசையை முயற்சி செய்யுங்கள்: செய்திகளைச் சேர்த்து, முதல் செய்திகள் விழுவதைப் பாருங்கள்.'],
    ['பழைய தலைப்புகளும் அதைக் குழப்பும். புதிய உரையாடல் தெளிவான, கவனமான பதில்கள் தரும்.', 'ரெஸ்யூம் முடிந்ததா? பிறந்தநாள் விழா திட்டத்துக்குப் புதிய உரையாடல் திறங்கள்.'],
  ],
  7: [
    ['AI தவறலாம்; இந்த விஷயங்களில் ஒரு தவறு உடல்நலம், பணம், சட்டச் சிக்கலைக் கொண்டுவரும்.', 'இரண்டு மாத்திரைகள் ஒன்றாகப் பாதுகாப்பானவை என்று AI சொன்னால் → சாப்பிடும் முன் டாக்டர் அல்லது மருந்தாளரிடம் உறுதி செய்யுங்கள்.'],
    ['கேட்டால், AI தன் பலவீனமான இடங்களைப் பெரும்பாலும் சொல்லும். இது ஒரு விரைவான முதல் சோதனை; ஆதாரம் அல்ல.', 'வரி பற்றிய பதிலுக்குப் பிறகு கேளுங்கள்: "இந்த ஆண்டு இந்தியாவுக்கு எந்தப் பகுதிகள் தவறாகவோ பழையதாகவோ இருக்கலாம்?"'],
    ['அதிகாரப்பூர்வ மூலத்தைப் பயன்படுத்துங்கள்: அரசு இணையதளங்கள், உங்கள் வங்கியின் சொந்த ஆப், நிறுவனத்தின் சொந்தப் பக்கம்.', 'உதவித்தொகைக் கடைசித் தேதி → அதிகாரப்பூர்வ உதவித்தொகை இணையதளம்; ஃபார்வர்ட் செய்தியோ AI பதிலோ அல்ல.'],
    ['பச்சை: வரைவுகள், சுருக்கங்கள், மொழிபெயர்ப்பு, யோசனைகள், ஒரு தலைப்பை விளக்குதல். மஞ்சள்: உண்மைகள், எண்கள், தேதிகள், ஆய்வுகள், சமீபத்திய செய்திகள், வாடிக்கையாளருக்குச் செல்லும் எதுவும். சிவப்பு: மருத்துவம், சட்டம், பண முடிவுகள், அவசரநிலைகள், கடவுச்சொல் மற்றும் OTP, மனிதர்கள் பற்றிய முடிவுகள்.', 'பிறந்தநாள் வாழ்த்து பச்சை. உதவித்தொகை கடைசி தேதி மஞ்சள். மருந்தை நிறுத்தலாமா என்பது சிவப்பு.'],
    ['AI ஒரு குறிப்பிட்ட தேதிக்கு முன் படித்த உரையின் வடிவங்களை வைத்துப் பதில் சொல்கிறது. அது ஆய்வுக் கட்டுரைகளைத் தேடிப் பார்ப்பதில்லை; இல்லாத கட்டுரைகளைக்கூட உருவாக்கிவிடும். சமீபத்திய செய்திகள், உங்கள் உள்ளூர் தகவல்கள், அரிதான தலைப்புகள் அதன் பலவீனங்கள். தெரிந்த யோசனைகளைக் கலந்து புதியவற்றைச் சொல்லும், ஆனால் உண்மை உலகில் எதையும் சோதிக்க முடியாது.', 'உங்கள் கடைக்கு 10 புதிய சிற்றுண்டி யோசனைகளை AI-இடம் கேளுங்கள்: மிகவும் பயனுள்ளது. எது விற்கும்? உண்மையான வாடிக்கையாளர்களிடம் சிறிய அளவில் விற்றுப் பார்த்தால்தான் தெரியும்.'],
  ],
  8: [
    ['சூழ்நிலை, யாருக்கு, எந்தத் தொனி என்று சொல்லுங்கள். சில விநாடிகளில் முதல் வரைவு எழுதும்.', '"என் HOD-க்கு 2 நாள் விடுப்புக் கடிதம், அக்கா திருமணம், மரியாதையாக, 5 வரிகள்."'],
    ['நீங்கள் யோசிக்கும் மொழியில் தட்டச்சு செய்யுங்கள். படிப்பவருக்குப் பிடித்த மொழியில் பதில் கேளுங்கள்.', '"அம்மாவுக்குப் பிறந்தநாள் வாழ்த்து எழுது" என்று தட்டச்சு செய்து, தமிழிலோ ஆங்கிலத்திலோ கேளுங்கள்.'],
    ['AI தவறான விவரங்கள் சேர்க்கலாம் அல்லது மிக முறையாக ஒலிக்கலாம். பெயர், தேதி, தொகையைச் சரிசெய்து, உங்கள் குரலில் மாற்றுங்கள்.', '"தங்களிடம் பணிவுடன் வேண்டுகிறேன்" என்பதை உங்கள் மேனேஜரிடம் நீங்கள் உண்மையில் பேசுவது போல மாற்றுங்கள்.'],
  ],
  9: [
    ['ஒரு முறை சேமித்த Role, Task, Limits, கூடவே அதற்குத் தேவையான உண்மைகள்: விலைகள், நேரங்கள், விதிகள்.', '"நீங்கள் பிரியா பேக்கரியின் வாடிக்கையாளர்களுக்குப் பதில் சொல்கிறீர்கள். விலைகள்: … காலை 8 முதல் இரவு 9 வரை. டெலிவரி நேரத்தை ஒருபோதும் உறுதியளிக்காதே."'],
    ['Gemini-ல் Gem, ChatGPT-ல் GPT, Claude-ல் Project ஆகச் சேமியுங்கள். எப்போது திறந்தாலும் விதிகள் ஏற்கனவே இருக்கும்.', 'ஒரு "கடை பதில் உதவியாளர்": வாடிக்கையாளர் கேள்வியை ஒட்டுங்கள், உங்கள் கடையின் பாணியில் பதில் கிடைக்கும்.'],
    ['தவறாகப் போகக்கூடிய கேள்விகளைச் சோதியுங்கள்: தள்ளுபடி, பணம் திருப்பல், கோபமான வாடிக்கையாளர், பட்டியலில் இல்லாதவை.', '"50% தள்ளுபடி கிடைக்குமா?" என்று கேளுங்கள். ஆம் என்றால், ஒரு வரம்பு சேருங்கள்: "ஒருபோதும் தள்ளுபடி தராதே."'],
  ],
  10: [
    ['போட்டோவும் உரை போலவே: AI அதைப் படிக்கக்கூடிய துண்டுகளாக மாற்றி, உங்கள் கேள்விக்குப் பதில் சொல்லும்.', 'கையால் எழுதிய வாங்கும் பட்டியலின் போட்டோ → "இந்தப் பட்டியலைத் தட்டச்சு செய்து விலைகளைக் கூட்டு."'],
    ['இதுவும் யூகம்தான்; லட்சக்கணக்கான போட்டோக்களின் வடிவங்களிலிருந்து. எண்களையும் சிறு எழுத்துகளையும் தவறாகப் படிக்கலாம்.', 'பில்லில் மங்கலான "7"-ஐ "1" என்று படித்தால் மொத்தமே மாறும்.'],
    ['தெளிவான, வெளிச்சமான, நேரான போட்டோ பயன்படுத்துங்கள். அனுப்பும் முன் ஆதார், கணக்கு, போன் எண்களை மறையுங்கள்.', 'பில்லில் தொகையும் கடைசித் தேதியும் உள்ள பகுதியை மட்டும் வெட்டுங்கள்.'],
  ],
  11: [
    ['ஒரு தோராயமான முதல் பதிப்பு நேரம் சேமிக்கும், நல்லதா என்று எளிதாகப் பார்க்கக்கூடிய வேலைகள் இவை.', '10 பக்கச் சுற்றறிக்கையை 5 புள்ளிகளாக்குங்கள். 20 இன்ஸ்டாகிராம் கேப்ஷன் யோசனைகள் பெறுங்கள்.'],
    ['துல்லிய உண்மைகள், புதிய தகவல், கவனமான தீர்ப்பு தேவைப்படும் வேலைகளில் AI அமைதியாகத் தவறும்.', 'உங்கள் GST கணக்கு, இன்றைய தங்க விலை, ஒப்பந்த விதி நியாயமானதா என்பது.'],
    ['முதல் வரைவை AI-க்குக் கொடுங்கள். இறுதி முடிவை நீங்கள் வைத்துக்கொள்ளுங்கள். முக்கியம் அதிகமானால், சரிபார்ப்பும் அதிகம்.', 'திருமண அழைப்பிதழ் வாசகம்: AI வரைவு, குடும்பம் சரிபார்க்கும். கடன் முடிவு: நீங்களும் வங்கியும் முடிவு செய்யுங்கள்.'],
  ],
  12: [
    ['AI ஆப்களில் நீங்கள் தட்டச்சு செய்வது சேமிக்கப்படலாம்; AI-ஐ மேம்படுத்துபவர்கள் சில நேரம் படிக்கலாம்.', 'உண்மையான எண்ணுக்குப் பதில் "என் ஆதார் எண்" அல்லது "XXXX" என்று எழுதுங்கள். OTP அல்லது பாஸ்வேர்டை ஒருபோதும் ஒட்டாதீர்கள்.'],
    ['AI இணையத்திலிருந்து கற்றது; அதில் பாலினம், சாதி, பகுதி பற்றிய நியாயமற்ற கருத்துகள் உள்ளன. அவற்றை அது திரும்பச் சொல்லலாம்.', '"ஒரு டாக்டர், ஒரு நர்ஸ் பற்றிய கதை" கேட்டு, யார் எந்தப் பாத்திரம் என்று கவனியுங்கள். நியாயமாக இருக்கச் சொல்லி, சரிபாருங்கள்.'],
    ['சிறு ஆடியோவிலிருந்து குரலையும், போட்டோக்களிலிருந்து முகத்தையும் AI நகலெடுக்கும். அவசரப் பணக் கோரிக்கையே எச்சரிக்கை அடையாளம்.', 'போனில் "அம்மா, பிரச்சனையில் இருக்கேன், உடனே ₹20,000 அனுப்பு" → அழைப்பைத் துண்டித்து, சேமித்த எண்ணுக்குத் திரும்ப அழையுங்கள்.'],
  ],
};
const LANG = GM.lang?.() || 'en';
const D = LANG === 'ta' ? TA : (GM.L10N?.[LANG]?.learnDetail || EN);
Object.entries(D).forEach(([id, d]) => { if (GM.SIMPLE?.[id]) GM.SIMPLE[id].detail = d; });
GM.LEARN_LABELS = LANG === 'ta' ? { how: 'எப்படி', eg: 'உதாரணம்' } : (GM.L10N?.[LANG]?.learnLabels || { how: 'How it works', eg: 'Example' });
})();
