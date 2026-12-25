// Language: English, Tamil, Hindi or Chinese. Screen text comes from GM.t(key).
window.GM = window.GM || {};
(function () {
const KEY = 'gm_lang';
// Support on WhatsApp (same number as the contact page).
GM.WHATSAPP = 'https://wa.me/918508716957?text=' + encodeURIComponent('Hi, I need help with the AI course.');
GM.LANGS = {
  en: { native: 'English', sub: 'Learn in English', locale: 'en-IN' },
  ta: { native: 'தமிழ்', sub: 'தமிழில் கற்க', locale: 'ta-IN' },
  hi: { native: 'हिन्दी', sub: 'हिन्दी में सीखें', locale: 'hi-IN' },
  zh: { native: '中文', sub: '用中文学习', locale: 'zh-CN' },
  ms: { native: 'Bahasa Melayu', sub: 'Belajar dalam bahasa Melayu', locale: 'ms-MY' },   // only courses that list it
};
// A course can offer fewer languages (set by its page).
if (GM.COURSE_LANGS) for (const l of Object.keys(GM.LANGS)) if (!GM.COURSE_LANGS.includes(l)) delete GM.LANGS[l];
if (!GM.COURSE_LANGS) delete GM.LANGS.ms;
// Chinese has no spaces between words: each character counts.
GM.wordCount = s => (s.match(/[\u3400-\u9fff]|[^\s\u3400-\u9fff]+/g) || []).length;
GM.lang = () => { try { const l = JSON.parse(localStorage.getItem(KEY)); return GM.LANGS[l] ? l : 'en'; } catch { return 'en'; } };
GM.setLang = l => { localStorage.setItem(KEY, JSON.stringify(l)); location.reload(); };
GM.locale = () => GM.LANGS[GM.lang()].locale;
document.documentElement.lang = GM.lang();
if (GM.lang() !== 'en') document.documentElement.classList.add(GM.lang());

const EN = {
  // course player
  filmDone: "That's the film. Ready to get hands-on?", goPlay: 'Go to Play', previewDone: n => `That was the free preview of lesson ${n}.`, unlockFull: 'Unlock the full course',
  fullMarks: t => `Full marks. You've completed **${t}**.`, passedSome: (s, n, t) => `${s} of ${n}: you passed **${t}**.`,
  caseScenario: 'A scenario to learn from', caseReal: 'From the real world', kitH: 'Field kit', kitSub: 'Copy these into ChatGPT, Gemini or any assistant. Replace the [brackets].',
  projBtn: "Get Friend's feedback", projFb: "Friend's feedback", projSaved: 'Saved to your notebook', projNeed: 'Write at least one answer first.', projReading: 'Reading your work…', projFbSaved: 'Feedback saved to your notebook',
  playbookSub: 'Your own prompts and notes', playbookH: 'My AI notebook', pbCount: (n, t) => `${n} of ${t} written. What you write in "Make it yours" appears here, saved on this device.`, pbName: 'Your name for the cover', pbCopy: 'Copy my notebook', pbBy: n => `Prepared by ${n}`,
  pbNone: 'Not written yet.', pbWrite: 'Write it now', pbLocked: 'Unlocks with the full course.', lockedPrompts: n => `${n} prompts in the full course.`,
  frNext: l => `Next is **${l}**.`, frGo: l => `Go to ${l}`, frNextL: t => `Next: **${t}**.`, frOpen: 'Open the next lesson', frLast: "That's the last lesson. Your final project and certificate are next.", frCert: 'Go to the certificate', frPick: 'Pick any lesson from the list to begin.', frOut: "You've used the questions included in the free trial. The full course gives you unlimited conversations with me.",
  // yearly access + renewal
  plusUntil: d => `Plus until ${d}`, plusEnded: d => `Plus ended on ${d}`, renewBtn: p => `Renew for ₹${p}`,
  renewSoonBar: (n, d) => `Your Plus access ends in ${n} ${n === 1 ? 'day' : 'days'} (${d}). Renew now and the new year is added on top.`,
  expiredBar: d => `Your Plus access ended on ${d}. Your progress and certificate are safe. Renew to open every lesson again.`,
  plusBodyUntil: d => `Every lesson, AI practice, ready prompt and your certificate are open until ${d}. Your progress is saved to your email.`,
  renewTitle: 'Renew Plus', renewBody: (p, d) => `Pay ₹${p} to add one more year. Your access will run until ${d}.`, notYet: 'Not now', payNow: p => `Pay ₹${p}`,
  // feedback
  fbH: 'How was the course?', fbSub: 'Two minutes. Your answers help us make the next lessons better.',
  fbStars: 'Your rating', fbEasy: 'Was it easy to understand?', fbYes: 'Yes', fbMostly: 'Mostly', fbNo: 'No',
  fbRec: 'Would you tell a friend about this course?', fbMaybe: 'Maybe',
  fbBest: 'What helped you the most?', fbBestPh: 'For example: the games, the Role-Task-Limits rule, the Tamil lessons…',
  fbImprove: 'What should we improve or add?', fbImprovePh: 'Anything that was hard, missing or boring',
  fbPublic: 'You may show my comment on the website with my first name', fbSend: 'Send feedback', fbUpdate: 'Update feedback',
  fbThanks: 'Thank you. Your feedback is saved.', fbDone: 'You have shared feedback. You can change it any time.', fbNeedStars: 'Please choose 1 to 5 stars.',
  starN: n => `${n} ${n === 1 ? 'star' : 'stars'}`,
  langBtn: 'தமிழ்', langLabel: 'Switch to Tamil',
  certificate: 'Certificate', certBy: 'Issued by Aadhirai Innovations', chapterDone: 'Chapter complete:', allDoneMsg: 'You finished every lesson. One short final project, then your certificate.', getCert: 'Get my certificate',
  certShareLocked: 'Finish every lesson to earn your certificate. Then download it and share it in one tap:', certDownload: 'Download certificate', certAddLinkedIn: 'Add to LinkedIn profile', certShareH: 'Share your achievement', certShareThis: 'Share this certificate', certCopyLink: 'Copy link', certCheckAt: 'Anyone can check this certificate at', certCopied: 'Link copied. Paste it anywhere.', certIgHelp: 'Image saved. Open Instagram, tap +, and post it from your gallery. Put your verify link in your bio or story.', certSampleNote: 'This is a sample. Yours will have your name, your own certificate number and a QR code to its check page.',
  certPlus: 'Finish the full course to get a certificate with your name, issued by Aadhirai Innovations. Share it on LinkedIn, WhatsApp and Instagram. Anyone can check it is real.',
  yourName: 'Your Name', certLeft: (d, t) => `You have finished ${d} of ${t} lessons. Lessons end with a short quiz (4 of 5 right to pass, unlimited tries with new questions). The deeper chapters have no quiz: just finish them. Then one short final project. Still to do:`,
  certReady: 'You finished every lesson. Type your name exactly as you want it on the certificate.', certNameLabel: 'Your full name', certNameNote: 'Type it exactly as you want it printed. To correct it later, email info@aadhiraiinnovations.com.', certFix: id => `Name spelled wrong? Email <a href="mailto:info@aadhiraiinnovations.com?subject=Certificate%20name%20correction%20${id}">info@aadhiraiinnovations.com</a> from this account's email with your certificate ID (${id}) and the correct spelling.`,
  certConfirmT: 'Is your name correct?', certConfirm: n => `Your certificate will say "${n}". Check the spelling: later corrections need an email to info@aadhiraiinnovations.com.`, certYes: 'Yes, issue it', certEdit: 'Edit name', certCongrats: 'Congratulations! Download your certificate and share it.',
  trialOut: 'You have used the free AI tries. Get Plus to keep practising.',
  signIn: 'Sign in', signOut: 'Sign out', signInTitle: 'Sign in with your email', signInSub: 'We will email you a 6-digit code. No password needed.', emailLabel: 'Email address', sendCode: 'Send code', codeLabel: 'Code from your email', verify: 'Sign in', resend: 'Send a new code', changeEmail: 'Change email', codeSent: 'Code sent to', checkSpam: 'Check your spam folder if you cannot see it.', signInFine: 'By signing in you agree to the', terms: 'Terms', privacy: 'Privacy',
  payProblem: 'Payment could not start', confirming: 'Confirming your payment…', dontClose: 'Please do not close this page.', payFailed: 'Payment failed', noMoney: 'If money was taken, it will be returned automatically by your bank.', tryAgain: 'Try again',
  plusTitle: 'Welcome to Plus', plusBody: 'Every lesson, AI practice, ready prompt and your certificate are now open. Your progress is saved to your email.', startLearning: 'Start learning',
  lessons: 'Lessons', readyPrompts: 'Ready prompts', notebook: 'My notebook', unlockTop: 'Unlock ₹99', unlockAll: 'Unlock all lessons for ₹99', unlock99: 'Unlock for ₹99',
  watch: 'Watch', learn: 'Learn', play: 'Play', tryAI: 'Try with AI', quiz: 'Quiz',
  lessonsDone: (n, t) => `${n} of ${t} lessons done`, lesson: 'Lesson', underHood: 'Under the hood', finishLine: 'Finish', stageWise: "Use it wisely", finishCh: "Finish chapter", chEndH: "You reached the end", chEndP: "No quiz here. Mark it finished and move on to the next lesson.", chDone: "Finished", signInFirst: "Sign in first to save your progress.", fpTitle: "Final project: your own prompt", fpSub: "Write one prompt for a real job in your work, studies or home, using Role, Task and Limits. Try it with the AI, improve it if you like, then submit. This is what your certificate stands for.", fpQ_role: "Who should the AI be?", fpQ_task: "What exactly should it do? Include the facts it needs.", fpQ_limits: "What should it not do or guess? Length, tone, language.", fpPh_role: "An experienced sales assistant in a textile shop", fpPh_task: "Write a WhatsApp message to regular customers about our Pongal sale: 20% off cotton sarees, 10 to 15 January, open 9 am to 9 pm.", fpPh_limits: "Under 60 words. Friendly, simple English. Do not invent prices or offers. No hashtags.", fpTry: "Try it with AI", fpSubmit: "Submit project", fpResult: "The AI's answer", fpNeed: "Fill in all three parts first: a role, a clear task with details, and limits.", fpThanks: "Project submitted. Now type your name for the certificate.", fpDone: "Final project submitted", fpAfter: "After the lessons", helpWa: "Need help? WhatsApp us", certSub: (n, t) => `${n} of ${t} lessons done`,
  copyPrompt: 'Copy this prompt', copyPromptSub: 'Use it in ChatGPT, Gemini or any AI app. Change the [brackets].', promptsEnglish: '',
  readFull: 'Read the full lesson', makeYours: 'Make it yours (optional): use this on your own work',
  next: 'Next', nextLesson: 'Next lesson', copy: 'Copy', copied: 'Copied',
  wantFull: 'Want the full lesson?', wantFullSub: 'Unlock all lessons, games and AI practice for ₹99 a year.',
  checkTitle: 'Check your understanding', correct: 'Correct. ', notQuite: 'Not quite. ', scored: (r, t) => `You scored ${r} of ${t}.`, lessonDone: n => `Lesson ${n} is complete.`,
  quickCheck: 'Quick check', restInFull: 'The rest of this chapter is in the full course', restInFullSub: 'Tools, live practice and the quiz. ₹99 for a full year.',
  playFilm: 'Play the film', watchAgain: 'Watch again', pause: 'Pause', filmResume: 'Resume', playBtn: 'Play', cc: 'CC', sound: 'Sound', fullscreen: 'Full screen', footage: 'Footage from Pexels contributors.',
  prompts: n => `${n} prompts`, readyPromptsSub: 'Copy. Change the [brackets]. Paste into any AI app. Every prompt has', forWork: 'For your work', forLesson: 'For each lesson',
  role: 'Role', task: 'Task', limits: 'Limits',
  // Friend
  friendSub: 'Your magician guide', tipsOn: 'Tips on', tipsOff: 'Tips off', close: 'Close', askFriend: 'Ask Friend', askPh: 'Ask about this lesson…', ask: 'Ask',
  qSimpler: 'Explain simpler', qExample: 'Daily-life example', qQuiz: 'Quiz me', qTrick: 'Show me a trick', qNext: "What's next?",
  thinking: 'Thinking…', replyFriend: 'Reply to Friend', skipTrick: 'Skip trick', nextStep: 'Next', taDa: 'Ta-da! Continue', friendsMagic: "Friend's magic",
};
const TA = {
  filmDone: 'படம் முடிந்தது. செய்து பார்க்கத் தயாரா?', goPlay: 'விளையாட்டுக்குச் செல்', previewDone: n => `இது பாடம் ${n}-இன் இலவச முன்னோட்டம்.`, unlockFull: 'முழுப் பாடநெறியைத் திற',
  fullMarks: t => `முழு மதிப்பெண்! **${t}** பாடத்தை முடித்துவிட்டீர்கள்.`, passedSome: (s, n, t) => `${n}-ல் ${s} சரி: **${t}** பாடத்தில் தேர்ச்சி.`,
  caseScenario: 'கற்றுக்கொள்ள ஒரு சூழல்', caseReal: 'உண்மையில் நடந்தது', kitH: 'தயார் ப்ராம்ப்ட்கள்', kitSub: 'ChatGPT, Gemini அல்லது எந்த AI ஆப்பிலும் ஒட்டுங்கள். [அடைப்புக்குறி] பகுதிகளை மாற்றுங்கள்.',
  projBtn: 'Friend-இன் கருத்தைப் பெறு', projFb: 'Friend-இன் கருத்து', projSaved: 'உங்கள் குறிப்பேட்டில் சேமிக்கப்பட்டது', projNeed: 'முதலில் ஒரு பதிலாவது எழுதுங்கள்.', projReading: 'உங்கள் பதிலைப் படிக்கிறேன்…', projFbSaved: 'கருத்து உங்கள் குறிப்பேட்டில் சேமிக்கப்பட்டது',
  playbookSub: 'உங்கள் சொந்த ப்ராம்ப்ட்கள், குறிப்புகள்', playbookH: 'என் AI குறிப்பேடு', pbCount: (n, t) => `${t}-ல் ${n} எழுதப்பட்டது. பாடங்களில் நீங்கள் எழுதுவது இந்தச் சாதனத்தில் சேமிக்கப்பட்டு இங்கே தெரியும்.`, pbName: 'அட்டையில் வர வேண்டிய பெயர்', pbCopy: 'என் குறிப்பேட்டை நகலெடு', pbBy: n => `எழுதியவர்: ${n}`,
  pbNone: 'இன்னும் எழுதவில்லை.', pbWrite: 'இப்போது எழுது', pbLocked: 'முழுப் பாடநெறியுடன் திறக்கும்.', lockedPrompts: n => `முழுப் பாடநெறியில் ${n} ப்ராம்ப்ட்கள்.`,
  frNext: l => `அடுத்தது **${l}**.`, frGo: l => `${l}: செல்`, frNextL: t => `அடுத்து: **${t}**.`, frOpen: 'அடுத்த பாடத்தைத் திற', frLast: 'இதுவே கடைசிப் பாடம். அடுத்து உங்கள் இறுதித் திட்டமும் சான்றிதழும்.', frCert: 'சான்றிதழுக்குச் செல்', frPick: 'தொடங்க, பட்டியலிலிருந்து ஒரு பாடத்தைத் தேர்ந்தெடுங்கள்.', frOut: 'இலவச முயற்சிக்கான கேள்விகள் முடிந்தன. முழுப் பாடநெறியில் என்னிடம் எவ்வளவு வேண்டுமானாலும் கேட்கலாம்.',
  plusUntil: d => `Plus ${d} வரை`, plusEnded: d => `Plus ${d} அன்று முடிந்தது`, renewBtn: p => `₹${p}-க்கு புதுப்பி`,
  renewSoonBar: (n, d) => `உங்கள் Plus அணுகல் இன்னும் ${n} நாட்களில் (${d}) முடியும். இப்போது புதுப்பித்தால் புதிய வருடம் மீதி நாட்களுக்கு மேல் சேரும்.`,
  expiredBar: d => `உங்கள் Plus அணுகல் ${d} அன்று முடிந்தது. உங்கள் முன்னேற்றமும் சான்றிதழும் பாதுகாப்பாக உள்ளன. எல்லாப் பாடங்களையும் மீண்டும் திறக்கப் புதுப்பியுங்கள்.`,
  plusBodyUntil: d => `எல்லா பாடங்கள், AI பயிற்சி, ப்ராம்ப்ட்கள், சான்றிதழ் ${d} வரை திறந்திருக்கும். உங்கள் முன்னேற்றம் உங்கள் மின்னஞ்சலில் சேமிக்கப்படுகிறது.`,
  renewTitle: 'Plus புதுப்பித்தல்', renewBody: (p, d) => `இன்னொரு வருடம் சேர்க்க ₹${p} செலுத்துங்கள். உங்கள் அணுகல் ${d} வரை இருக்கும்.`, notYet: 'இப்போது வேண்டாம்', payNow: p => `₹${p} செலுத்து`,
  fbH: 'பாடத்திட்டம் எப்படி இருந்தது?', fbSub: 'இரண்டு நிமிடம். உங்கள் பதில்கள் அடுத்த பாடங்களை மேம்படுத்த உதவும்.',
  fbStars: 'உங்கள் மதிப்பீடு', fbEasy: 'புரிந்துகொள்ள எளிதாக இருந்ததா?', fbYes: 'ஆம்', fbMostly: 'பெரும்பாலும்', fbNo: 'இல்லை',
  fbRec: 'இந்தப் பாடத்திட்டத்தை நண்பரிடம் சொல்வீர்களா?', fbMaybe: 'இருக்கலாம்',
  fbBest: 'எது உங்களுக்கு அதிகம் உதவியது?', fbBestPh: 'உதாரணம்: விளையாட்டுகள், பங்கு-வேலை-வரம்பு விதி, தமிழ்ப் பாடங்கள்…',
  fbImprove: 'எதை மேம்படுத்த அல்லது சேர்க்க வேண்டும்?', fbImprovePh: 'கடினமாக, குறைவாக அல்லது சலிப்பாக இருந்தது எது?',
  fbPublic: 'என் கருத்தை என் முதல் பெயருடன் இணையதளத்தில் காட்டலாம்', fbSend: 'கருத்தை அனுப்பு', fbUpdate: 'கருத்தைப் புதுப்பி',
  fbThanks: 'நன்றி. உங்கள் கருத்து சேமிக்கப்பட்டது.', fbDone: 'நீங்கள் கருத்து பகிர்ந்துள்ளீர்கள். எப்போது வேண்டுமானாலும் மாற்றலாம்.', fbNeedStars: '1 முதல் 5 நட்சத்திரங்களைத் தேர்ந்தெடுங்கள்.',
  starN: n => `${n} நட்சத்திரம்`,
  langBtn: 'English', langLabel: 'ஆங்கிலத்துக்கு மாற்று',
  certificate: 'சான்றிதழ்', certBy: 'வழங்குபவர்: Aadhirai Innovations', chapterDone: 'அத்தியாயம் முடிந்தது:', allDoneMsg: 'எல்லா பாடங்களையும் முடித்துவிட்டீர்கள். ஒரு சிறு இறுதித் திட்டம், பிறகு உங்கள் சான்றிதழ்.', getCert: 'என் சான்றிதழைப் பெறு',
  certShareLocked: 'சான்றிதழ் பெற எல்லாப் பாடங்களையும் முடியுங்கள். பிறகு டவுன்லோட் செய்து ஒரே தட்டில் பகிரலாம்:', certDownload: 'சான்றிதழை டவுன்லோட் செய்', certAddLinkedIn: 'LinkedIn சுயவிவரத்தில் சேர்', certShareH: 'உங்கள் சாதனையைப் பகிருங்கள்', certShareThis: 'இந்தச் சான்றிதழைப் பகிருங்கள்', certCopyLink: 'இணைப்பை நகலெடு', certCheckAt: 'இந்தச் சான்றிதழை யார் வேண்டுமானாலும் இங்கே சரிபார்க்கலாம்:', certCopied: 'இணைப்பு நகலெடுக்கப்பட்டது. எங்கும் ஒட்டலாம்.', certIgHelp: 'படம் சேமிக்கப்பட்டது. Instagram திறந்து + தட்டி, கேலரியிலிருந்து போஸ்ட் செய்யுங்கள். சரிபார்ப்பு இணைப்பை bio அல்லது story-ல் வையுங்கள்.', certSampleNote: 'இது மாதிரி. உங்களுடையதில் உங்கள் பெயர், தனிச் சான்றிதழ் எண், சரிபார்ப்புப் பக்கத்துக்கான QR குறியீடு இருக்கும்.',
  certPlus: 'முழு பாடத்திட்டத்தை முடித்தால், உங்கள் பெயருடன் Aadhirai Innovations வழங்கும் சான்றிதழ் கிடைக்கும். LinkedIn, WhatsApp, Instagram-இல் பகிரலாம். அது உண்மையா என்று யாரும் சரிபார்க்கலாம்.',
  yourName: 'உங்கள் பெயர்', certLeft: (d, t) => `${t}-ல் ${d} பாடங்கள் முடிந்தன. ஒவ்வொரு பாடத்தின் முடிவிலும் ஒரு சிறு வினாடி வினா உண்டு (5-ல் 4 சரி என்றால் தேர்ச்சி, புதிய கேள்விகளுடன் எத்தனை முறையும் முயலலாம்). ஆழமான அத்தியாயங்களுக்கு வினாடி வினா இல்லை: முடித்தால் போதும். பிறகு ஒரு சிறு இறுதித் திட்டம். இன்னும் செய்ய வேண்டியவை:`,
  certReady: 'எல்லா பாடங்களும் முடிந்தன. சான்றிதழில் வர வேண்டிய பெயரைச் சரியாக டைப் செய்யுங்கள் (ஆங்கிலத்தில்).', certNameLabel: 'உங்கள் முழுப் பெயர்', certNameNote: 'சான்றிதழில் அச்சிட வேண்டியபடியே சரியாக எழுதுங்கள். பிறகு திருத்த info@aadhiraiinnovations.com-க்கு மின்னஞ்சல் அனுப்புங்கள்.', certFix: id => `பெயரில் பிழையா? இந்தக் கணக்கின் மின்னஞ்சலிலிருந்து <a href="mailto:info@aadhiraiinnovations.com?subject=Certificate%20name%20correction%20${id}">info@aadhiraiinnovations.com</a>-க்கு உங்கள் சான்றிதழ் எண் (${id}) மற்றும் சரியான பெயருடன் எழுதுங்கள்.`,
  certConfirmT: 'பெயர் சரியா?', certConfirm: n => `உங்கள் சான்றிதழில் "${n}" என்று இருக்கும். எழுத்துப்பிழை பாருங்கள்: பிறகு திருத்த info@aadhiraiinnovations.com-க்கு மின்னஞ்சல் தேவை.`, certYes: 'ஆம், வழங்கு', certEdit: 'பெயரைத் திருத்து', certCongrats: 'வாழ்த்துகள்! உங்கள் சான்றிதழைப் பதிவிறக்கிப் பகிருங்கள்.',
  trialOut: 'இலவச AI முயற்சிகள் முடிந்தன. தொடர Plus பெறுங்கள்.',
  signIn: 'உள்நுழை', signOut: 'வெளியேறு', signInTitle: 'மின்னஞ்சலுடன் உள்நுழையுங்கள்', signInSub: 'உங்களுக்கு 6 இலக்கக் குறியீடு அனுப்புவோம். கடவுச்சொல் தேவையில்லை.', emailLabel: 'மின்னஞ்சல் முகவரி', sendCode: 'குறியீடு அனுப்பு', codeLabel: 'மின்னஞ்சலில் வந்த குறியீடு', verify: 'உள்நுழை', resend: 'புதிய குறியீடு', changeEmail: 'மின்னஞ்சலை மாற்று', codeSent: 'குறியீடு அனுப்பப்பட்டது:', checkSpam: 'தெரியவில்லை என்றால் spam கோப்புறையைப் பாருங்கள்.', signInFine: 'உள்நுழைவதன் மூலம் நீங்கள் ஏற்கிறீர்கள்:', terms: 'விதிமுறைகள்', privacy: 'தனியுரிமை',
  payProblem: 'பணம் செலுத்துதல் தொடங்கவில்லை', confirming: 'உங்கள் பணம் சரிபார்க்கப்படுகிறது…', dontClose: 'இந்தப் பக்கத்தை மூடாதீர்கள்.', payFailed: 'பணம் செலுத்துதல் தோல்வி', noMoney: 'பணம் எடுக்கப்பட்டிருந்தால், வங்கி தானாகத் திருப்பித் தரும்.', tryAgain: 'மீண்டும் முயற்சி',
  plusTitle: 'Plus-க்கு வரவேற்கிறோம்', plusBody: 'எல்லா பாடங்கள், AI பயிற்சி, ப்ராம்ப்ட்கள், சான்றிதழ் இப்போது திறந்துள்ளன. உங்கள் முன்னேற்றம் உங்கள் மின்னஞ்சலில் சேமிக்கப்படும்.', startLearning: 'கற்கத் தொடங்கு',
  lessons: 'பாடங்கள்', readyPrompts: 'தயார் ப்ராம்ப்ட்கள்', notebook: 'என் குறிப்பேடு', unlockTop: '₹99-க்கு திற', unlockAll: 'எல்லா பாடங்களும் ₹99', unlock99: '₹99-க்கு திற',
  watch: 'பார்', learn: 'கற்றுக்கொள்', play: 'விளையாடு', tryAI: 'AI-யுடன் முயற்சி', quiz: 'வினாடி வினா',
  lessonsDone: (n, t) => `${t}-ல் ${n} பாடங்கள் முடிந்தன`, lesson: 'பாடம்', underHood: 'உள்ளே என்ன நடக்கிறது', finishLine: 'நிறைவு', stageWise: "புத்திசாலித்தனமாகப் பயன்படுத்துங்கள்", finishCh: "அத்தியாயத்தை முடி", chEndH: "முடிவுக்கு வந்துவிட்டீர்கள்", chEndP: "இங்கே வினாடி வினா இல்லை. முடிந்ததாகக் குறித்து அடுத்த பாடத்துக்குச் செல்லுங்கள்.", chDone: "முடிந்தது", signInFirst: "முன்னேற்றத்தைச் சேமிக்க முதலில் உள்நுழையுங்கள்.", fpTitle: "இறுதித் திட்டம்: உங்கள் சொந்த ப்ராம்ப்ட்", fpSub: "உங்கள் வேலை, படிப்பு அல்லது வீட்டில் உள்ள ஒரு உண்மையான வேலைக்கு, பங்கு, வேலை, வரம்பு முறையில் ஒரு ப்ராம்ப்ட் எழுதுங்கள். AI-யுடன் முயற்சி செய்து, வேண்டுமானால் மேம்படுத்தி, சமர்ப்பியுங்கள். உங்கள் சான்றிதழின் அர்த்தம் இதுதான்.", fpQ_role: "AI யாராக இருக்க வேண்டும்?", fpQ_task: "அது சரியாக என்ன செய்ய வேண்டும்? தேவையான விவரங்களைச் சேருங்கள்.", fpQ_limits: "அது என்ன செய்யக்கூடாது, எதை ஊகிக்கக்கூடாது? நீளம், தொனி, மொழி.", fpPh_role: "ஜவுளிக் கடையில் அனுபவமுள்ள விற்பனையாளர்", fpPh_task: "வழக்கமான வாடிக்கையாளர்களுக்கு எங்கள் பொங்கல் தள்ளுபடி பற்றி WhatsApp செய்தி எழுது: காட்டன் சேலைகளுக்கு 20% தள்ளுபடி, ஜனவரி 10 முதல் 15 வரை, காலை 9 முதல் இரவு 9 வரை.", fpPh_limits: "60 வார்த்தைகளுக்குள். அன்பான, எளிய தமிழ். விலைகளையோ சலுகைகளையோ கற்பனை செய்யாதே. ஹேஷ்டேக் வேண்டாம்.", fpTry: "AI-யுடன் முயற்சி செய்", fpSubmit: "திட்டத்தைச் சமர்ப்பி", fpResult: "AI-யின் பதில்", fpNeed: "முதலில் மூன்று பகுதிகளையும் நிரப்புங்கள்: பங்கு, விவரங்களுடன் தெளிவான வேலை, வரம்புகள்.", fpThanks: "திட்டம் சமர்ப்பிக்கப்பட்டது. இப்போது சான்றிதழுக்கான உங்கள் பெயரை டைப் செய்யுங்கள்.", fpDone: "இறுதித் திட்டம் சமர்ப்பிக்கப்பட்டது", fpAfter: "பாடங்களுக்குப் பிறகு", helpWa: "உதவி வேண்டுமா? WhatsApp செய்யுங்கள்", certSub: (n, t) => `${t}-ல் ${n} பாடங்கள் முடிந்தன`,
  copyPrompt: 'இந்த ப்ராம்ப்டை நகலெடுங்கள்', copyPromptSub: 'ChatGPT, Gemini அல்லது எந்த AI ஆப்பிலும் பயன்படுத்துங்கள். [அடைப்புக்குறி] பகுதிகளை மாற்றுங்கள்.', promptsEnglish: 'ப்ராம்ப்ட்கள் ஆங்கிலத்தில் உள்ளன, ஏனெனில் AI ஆங்கிலத்தில் மிகச் சிறப்பாக வேலை செய்கிறது.',
  readFull: 'முழு பாடத்தைப் படிக்க', makeYours: 'உங்கள் சொந்த வேலைக்குப் பயன்படுத்துங்கள் (விருப்பம்)',
  next: 'அடுத்து', nextLesson: 'அடுத்த பாடம்', copy: 'நகலெடு', copied: 'நகலெடுக்கப்பட்டது',
  wantFull: 'முழு பாடம் வேண்டுமா?', wantFullSub: 'எல்லா பாடங்கள், விளையாட்டுகள், AI பயிற்சி: ஒரு வருடத்துக்கு ₹99.',
  checkTitle: 'உங்கள் புரிதலைச் சோதியுங்கள்', correct: 'சரி! ', notQuite: 'இல்லை. ', scored: (r, t) => `${t}-ல் ${r} சரி.`, lessonDone: n => `பாடம் ${n} முடிந்தது.`,
  quickCheck: 'சிறு சோதனை', restInFull: 'இந்த அத்தியாயத்தின் மீதி முழு பாடத்திட்டத்தில் உள்ளது', restInFullSub: 'கருவிகள், நேரடி பயிற்சி, வினாடி வினா. ஒரு வருடத்துக்கு ₹99.',
  playFilm: 'படத்தை இயக்கு', watchAgain: 'மீண்டும் பார்', pause: 'இடைநிறுத்து', filmResume: 'தொடர்ந்து பார்', playBtn: 'இயக்கு', cc: 'உரை', sound: 'ஒலி', fullscreen: 'முழுத் திரை', footage: 'காட்சிகள்: Pexels.',
  prompts: n => `${n} ப்ராம்ப்ட்கள்`, readyPromptsSub: 'நகலெடுங்கள். [அடைப்புக்குறி] பகுதிகளை மாற்றுங்கள். எந்த AI ஆப்பிலும் ஒட்டுங்கள். ஒவ்வொரு ப்ராம்ப்டிலும்', forWork: 'உங்கள் வேலைக்கு', forLesson: 'ஒவ்வொரு பாடத்துக்கும்',
  role: 'பங்கு', task: 'வேலை', limits: 'வரம்பு',
  friendSub: 'உங்கள் மந்திரவாதி வழிகாட்டி', tipsOn: 'குறிப்புகள் ஆன்', tipsOff: 'குறிப்புகள் ஆஃப்', close: 'மூடு', askFriend: 'Friend-இடம் கேளுங்கள்', askPh: 'இந்தப் பாடம் பற்றி கேளுங்கள்…', ask: 'கேள்',
  qSimpler: 'இன்னும் எளிமையாக', qExample: 'அன்றாட உதாரணம்', qQuiz: 'என்னைச் சோதி', qTrick: 'ஒரு மந்திரம் காட்டு', qNext: 'அடுத்து என்ன?',
  thinking: 'யோசிக்கிறேன்…', replyFriend: 'Friend-க்கு பதில் சொல்லுங்கள்', skipTrick: 'தவிர்', nextStep: 'அடுத்து', taDa: 'டா-டா! தொடருங்கள்', friendsMagic: 'Friend-இன் மந்திரம்',
};
// Tamil is built in; Hindi and Chinese screen text arrive with the language pack (GM.L10N[lang].ui).
GM.t = (k, ...a) => { const l = GM.lang(), own = GM.PACK?.ui?.[k]; if (own !== undefined) return typeof own === 'function' ? own(...a) : own; const D = l === 'ta' ? TA : GM.L10N?.[l]?.ui; const v = (D && D[k] !== undefined) ? D[k] : EN[k]; return typeof v === 'function' ? v(...a) : (v ?? k); };
// A language switch button: <button data-lang-toggle>
// First visit: ask once which language. The choice is saved; the top button changes it later.
GM.langChosen = () => { try { return !!localStorage.getItem(KEY); } catch { return true; } };
function askLang() {
  if (GM.langChosen() || document.querySelector('.lang-pick') || /^\/verify\//.test(location.pathname)) return;
  const d = document.createElement('div');
  d.className = 'lang-pick'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'lp-h');
  d.innerHTML = `<div class="lang-pick-box">
    <h2 id="lp-h">${Object.entries({ en: 'Choose your language', ta: 'மொழியைத் தேர்ந்தெடுங்கள்', hi: 'अपनी भाषा चुनें', zh: '选择语言', ms: 'Pilih bahasa' }).filter(([k]) => GM.LANGS[k]).map(([k, v]) => `<span lang="${k}">${v}</span>`).join('')}</h2>
    <div class="lang-pick-row">
      ${Object.entries(GM.LANGS).map(([k, v]) => `<button type="button" data-pick="${k}" lang="${k}"><b>${v.native}</b><small>${v.sub}</small></button>`).join('')}
    </div>
    <p>You can change this later from the top bar.</p>
  </div>`;
  d.addEventListener('click', e => {
    const b = e.target.closest('[data-pick]'); if (!b) return;
    const l = b.dataset.pick;
    if (l === GM.lang()) { localStorage.setItem(KEY, JSON.stringify(l)); d.remove(); document.dispatchEvent(new Event('gm:lang')); } else GM.setLang(l);
  });
  document.body.appendChild(d);
  d.querySelector('button').focus();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', askLang); else askLang();
// The top-bar language button opens a small menu of all languages.
document.addEventListener('click', e => {
  const pick = e.target.closest('[data-lang-set]'); if (pick) { GM.setLang(pick.dataset.langSet); return; }
  const b = e.target.closest('[data-lang-toggle]');
  document.querySelectorAll('.lang-menu').forEach(m => { if (!b || m.previousElementSibling !== b) { m.hidden = true; m.previousElementSibling?.setAttribute('aria-expanded', 'false'); } });
  if (!b) return;
  const m = b.nextElementSibling; m.hidden = !m.hidden; b.setAttribute('aria-expanded', String(!m.hidden));
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') document.querySelectorAll('.lang-menu').forEach(m => { m.hidden = true; }); });
GM.langButton = (cls = 'lang-btn') => `<span class="lang-wrap"><button type="button" class="${cls}" data-lang-toggle aria-haspopup="true" aria-expanded="false" aria-label="Language: ${GM.LANGS[GM.lang()].native}">${GM.LANGS[GM.lang()].native}</button><span class="lang-menu" hidden role="menu">${Object.entries(GM.LANGS).map(([k, v]) => `<button type="button" role="menuitem" data-lang-set="${k}" lang="${k}"${k === GM.lang() ? ' aria-current="true"' : ''}>${v.native}</button>`).join('')}</span></span>`;
})();
