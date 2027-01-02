// ta words of the java-advanced course. Same shape as java-basics. Rules: docs/COURSE_TEMPLATE.md
module.exports = {
 title: "Java உயர்நிலை",
 subtitle: "Senior கேள்விகளுக்கு JVM நினைவகம், concurrency, வடிவமைப்பு, database",
 stages: ["JVM-க்கு உள்ளே", "பல thread-கள்", "வடிவமைப்பு, வெளியீடு"],
 lessons: [
  {
   id: 1,
   title: "JVM நினைவகம்: heap, stack, metaspace",
   line: "எது எங்கே இருக்கிறது, நினைவகம் ஏன் தீர்கிறது என்று அறியுங்கள்.",
   intro: "ஒரு வாரம் நன்றாக ஓடிய service, OutOfMemoryError-உடன் நின்றது. நினைவகம் எங்கே போனது? பதில் சொல்ல JVM-இன் அறைகள் தெரிய வேண்டும்.",
   frames: [
    { cap: "ஒவ்வொரு thread-க்கும் தனி method அழைப்பு stack.", v: [["cards", [["main thread", "அதன் stack"], ["worker thread", "அதன் stack"]]]] },
    { cap: "Object-கள் பகிர்ந்த heap-இல்.", v: [["cards", [["new Order()", "heap-இல்"]]]] },
    { cap: "Class தகவல் heap-க்கு வெளியே metaspace-இல்.", v: [["cards", [["metaspace", "class-களும் method-களும்"]]]] },
    { cap: "மிக ஆழமான recursion stack-ஐ நிரப்பும்.", v: [["chat", [["user", "f() { f(); }"], ["model", "StackOverflowError", "bad"]]]] },
    { cap: "வளர்ந்துகொண்டே போகும் list heap-ஐ நிரப்பும்.", v: [["chat", [["user", "cache.add(x) for ever"], ["model", "OutOfMemoryError", "bad"]]]] }
   ],
   outro: "Thread-க்கு ஒரு stack, ஒரே heap, class-களுக்கு metaspace. Leak என்பது தேவையில்லாத ஒன்றை இன்னும் பிடித்திருப்பது.",
   see: "Thread stack, பகிர்ந்த heap, metaspace, முடிவில்லா recursion, வளரும் list ஆகியவற்றைப் படம் காட்டுகிறது.",
   points: [
    ["Stack.", "Frame-கள்: local variable, reference. Method திரும்பியதும் விடுபடும்.", "மேசைக் குறிப்புகள், வேலை முடிந்ததும் துடைக்கப்படும்."],
    ["Heap.", "Object, array. எல்லா thread-களுக்கும் பொது. அளவு -Xmx.", "பொதுக் கிடங்கு."],
    ["Java-வில் leak.", "Static collection, நீக்காத listener, மூடாத resource, thread pool-இல் ThreadLocal.", "உள்ளே போவது வெளியே வராத அலமாரி."],
    ["சரிசெய்யும் முன் கண்டுபிடி.", "நினைவகம் கூட்டும் முன் heap dump எடுத்து அதிகம் பிடித்திருப்பது எது என்று பாருங்கள்.", "மருந்துக்கு முன் பரிசோதனை."]
   ],
   story: [
    "1999",
    "HotSpot இயந்திரம்",
    "HotSpot virtual machine, Self, Smalltalk மொழிகளில் வேலை செய்த Animorphic Systems என்ற சிறு நிறுவனத்தில் உருவானது; Sun அதை 1997-இல் வாங்கியது. 1999 வாக்கில் Java-வின் பகுதியானது; இன்றும் அதிகம் பயன்படும் JVM. Code-இன் \"hot spot\"-களைக் கண்டு compile செய்வதால் அந்தப் பெயர்."
   ],
   idea: "நினைவகம் தொலையவில்லை. ஏதோ இன்னும் பிடித்திருக்கிறது.",
   more: [
    "நேர்காணல் கேள்வி: \"Stack, heap வேறுபாடு?\" ஒவ்வொன்றிலும் என்ன, யாருடையது, எப்படி விடுபடும், எந்தப் பிழை என்று சொல்லுங்கள்.",
    "நேர்காணல் கேள்வி: \"Java-வில் memory leak வருமா?\" ஆம். Collector எட்ட முடியாததை மட்டுமே விடுவிக்கும். Static cache-ஐ உதாரணம் சொல்லுங்கள்."
   ],
   case: {
    year: "கற்பனைச் சூழல்",
    title: "வரம்பில்லா cache",
    body: "ஒரு service ஒவ்வொரு தேடல் விளைவையும் static HashMap-இல் வைத்தது. நான்கு நாளுக்கு ஒருமுறை விழுந்தது. பழையவற்றை நீக்கும் அளவு வரம்பு வைத்ததும் நின்றது.",
    lesson: "ஒவ்வொரு cache-க்கும் வரம்பு தேவை."
   },
   play: {
    k: "sort",
    title: "எங்கே இருக்கிறது?",
    how: "Stack, heap, அல்லது metaspace?",
    choices: ["Stack", "Heap", "Metaspace"],
    tones: ["tl-g", "tl-y", "tl-r"],
    items: [
     ["Method-இன் local int", 0, "Frame-இல்."],
     ["new-ஆல் உருவான object", 1, "Object-கள் heap-இல்."],
     ["ஏற்றிய class வரையறை", 2, "Class metadata."],
     ["Method-க்குள் உள்ள reference variable", 0, "Variable frame-இல், object அல்ல."],
     ["பத்து லட்சம் int array", 1, "Array-உம் object."],
     ["Method bytecode தகவல்", 2, "Class தகவலின் பகுதி."]
    ]
   },
   lab: {
    k: "ask",
    title: "நினைவகப் பிழை கண்டறி",
    how: "அறிகுறியைச் சொல்லுங்கள். உங்கள் ஊகத்தைச் சொல்லி, பிறகு கேளுங்கள்.",
    label: "அறிகுறி",
    btn: "கேள்",
    examples: [
     ["Heap", "OutOfMemoryError: Java heap space after three days"],
     ["Stack", "StackOverflowError in a tree walk"],
     ["Meta", "OutOfMemoryError: Metaspace after many redeploys"]
    ]
   },
   kitT: ["நேர்காணல் பயிற்சி", "Output-ஐ ஊகி"],
   project: {
    title: "என் நினைவக வரைபடம்",
    brief: "உங்கள் நிரல் ஒன்றின் நினைவகத்தை விளக்குங்கள்.",
    fields: [
     ["a", "Stack-இல், heap-இல் என்ன?", "எ.கா. loop எண்ணி stack-இல், order-கள் heap-இல்", 1],
     ["b", "ஒரு சாத்திய leak, அதன் தீர்வு", "எ.கா. static list-க்குப் பதில் வரம்புள்ள cache", 1]
    ]
   }
  },
  {
   id: 2,
   title: "Garbage collection",
   line: "நீங்கள் வேலை செய்யும்போதே வேலை செய்யும் துப்புரவாளர்.",
   intro: "Java-வில் free அழைப்பதே இல்லை. அப்போது யார், எப்போது சுத்தம் செய்கிறார், நிரல் ஏன் சில நேரம் நிற்கிறது?",
   frames: [
    { cap: "எந்த root-உம் எட்டாத object குப்பை.", v: [["cards", [["root-கள்", "stack, static field"], ["எட்ட முடியாதது", "நீக்கலாம்", "bad"]]]] },
    { cap: "பெரும்பாலான object-கள் சீக்கிரம் இறக்கின்றன.", v: [["cards", [["இளைய பகுதி", "அடிக்கடி சுத்தம்"], ["பழைய பகுதி", "குறைவாகச் சுத்தம்"]]]] },
    { cap: "G1 வழக்கமான collector. பகுதிகளாக வேலை செய்யும்.", v: [["cards", [["G1", "வேகம், நிறுத்தம் சமநிலை"]]]] },
    { cap: "ZGC மிகக் குறுகிய நிறுத்தத்தை நோக்கும்.", v: [["cards", [["ZGC", "பெரிய heap, மிகச் சிறு நிறுத்தம்"]]]] },
    { cap: "System.gc() கேட்கலாம், கட்டளையிட முடியாது.", v: [["chat", [["user", "System.gc()"], ["model", "வெறும் கோரிக்கை", "good"]]]] }
   ],
   outro: "எட்ட முடிவதே வாழ்வைத் தீர்மானிக்கும். Throughput-ஆ நிறுத்தமா, முக்கியமானதைப் பார்த்து collector தேர்ந்தெடுங்கள்.",
   see: "எட்டும், எட்டாத object, இளைய, பழைய பகுதி, G1, ZGC, collection கோரிக்கை ஆகியவற்றைப் படம் காட்டுகிறது.",
   points: [
    ["Root-கள்.", "ஓடும் stack, static field, சில. அவை எட்டுவது பிழைக்கும்.", "கம்பங்களில் கட்டிய வலையின் நூல்கள்."],
    ["Generation-கள்.", "புது object இளைய பகுதிக்கு. பிழைப்பவை பழையதற்கு.", "பெரும்பாலான விருந்தினர் உடனே போவர்; தங்குபவருக்கு அறை."],
    [
     "தேர்வுகள்.",
     "சிறியதற்கு Serial, throughput-க்கு Parallel, சமநிலைக்கு G1 (இயல்பு), குறு நிறுத்தத்துக்கு ZGC, Shenandoah.",
     "துடைப்பம், குழு, கவனமான குழு, சத்தமில்லா குழு."
    ],
    ["finalize வேண்டாம்.", "Deprecated. try-with-resources அல்லது Cleaner.", "வீட்டைப் பூட்டத் துப்புரவாளருக்காகக் காத்திராதீர்."]
   ],
   story: [
    "1959",
    "முதல் garbage collector",
    "1959 வாக்கில் John McCarthy, programmer-கள் கையால் நினைவகம் விடுவிக்கத் தேவையில்லாதபடி Lisp மொழியில் தானியங்கி garbage collection சேர்த்தார். Java அந்த யோசனையை லட்சக்கணக்கானோரின் அன்றாடமாக்கியது."
   ],
   idea: "Object-களை குறுகிய ஆயுளுடன் வைத்து, collector-ஐ அதன் வேலையைச் செய்ய விடுங்கள்.",
   more: [
    "நேர்காணல் கேள்வி: \"GC root-கள் எவை?\" ஓடும் thread-களின் local variable, static field, JNI reference, உயிருள்ள thread-கள்.",
    "நேர்காணல் கேள்வி: \"GC-ஐ எப்படி tune செய்வீர்கள்?\" முதலில் log (-Xlog:gc) வைத்து அள, இலக்கு வை, ஒன்றை மாற்று, மீண்டும் அள."
   ],
   case: {
    year: "கற்பனைச் சூழல்",
    title: "மதிய நேர நிறுத்தம்",
    body: "ஒரு billing app நெரிசல் நேரத்தில் இரு நொடி உறைந்தது. GC log-இல் அடிக்கடி full collection. உண்மைக் காரணம் முழு table-ஐ ஏற்றிய அறிக்கை. பக்கமாக ஏற்றியதும் நிறுத்தம் போனது.",
    lesson: "துப்புரவாளரை tune செய்யும் முன் குப்பை உண்டாக்குவதைச் சரிசெய்."
   },
   play: {
    k: "sort",
    title: "இப்போது நீக்கலாமா?",
    how: "இந்த object collect ஆகலாமா?",
    choices: ["ஆம்", "இல்லை"],
    tones: ["tl-g", "tl-y"],
    items: [
     ["Method திரும்பிய பின், எங்கும் வைக்காத local object", 0, "எட்ட முடியாது."],
     ["Static list-இல் உள்ள object", 1, "Root பிடித்திருக்கிறது."],
     ["ஒன்றையொன்று மட்டும் சுட்டும் இரு object", 0, "Java சுழல்களைக் கையாளும்."],
     ["ஓடும் thread பயன்படுத்தும் object", 1, "எட்ட முடியும்."],
     ["Weak reference மட்டுமே உள்ள object", 0, "WeakReference உயிர் காக்காது."],
     ["உயிருள்ள map-இல் உள்ள value", 1, "Map வழியே எட்டும்."]
    ]
   },
   lab: {
    k: "ask",
    title: "GC கேள்விகள்",
    how: "Collector அல்லது log வரி பற்றிக் கேளுங்கள்.",
    label: "என் கேள்வி",
    btn: "கேள்",
    examples: [
     ["தேர்வு", "Which collector for a trading app with a 32 GB heap?"],
     ["சுழல்", "Are two objects referencing each other a leak?"],
     ["Log", "What does a Pause Full mean?"]
    ]
   },
   kitT: ["நேர்காணல் பயிற்சி", "Output-ஐ ஊகி"],
   project: {
    title: "என் GC பதில்",
    brief: "நேர்காணல் பதிலைத் தயாரியுங்கள்.",
    fields: [
     ["a", "எதை நீக்குவது என்று Java எப்படி முடிவு செய்கிறது?", "எ.கா. root-களிலிருந்து எட்டுவதை வைக்கிறது", 1],
     ["b", "எந்த இலக்குக்கு எந்த collector?", "எ.கா. இயல்பாக G1, மிகக் குறு நிறுத்தத்துக்கு ZGC", 1]
    ]
   }
  },
  {
   id: 3,
   title: "Thread-களும் அவற்றின் வாழ்வும்",
   line: "ஒரே நேரத்தில் பல வேலை; என்ன தவறாகலாம்.",
   intro: "கோப்பு பதிவிறங்கும்போதும் திரை பதிலளிக்க வேண்டும். ஒன்றுக்கு மேல் thread தேவை. தொடங்குவது எளிது; புரிவதே வேலை.",
   frames: [
    { cap: "Thread என்பது ஓர் இயக்க வரிசை.", v: [["cards", [["main", "முதலில் ஓடும்"], ["worker", "உடன் ஓடும்"]]]] },
    { cap: "start() புது thread. run() சாதாரண அழைப்பு.", v: [["cards", [["t.start()", "புது thread", "good"], ["t.run()", "அதே thread", "bad"]]]] },
    { cap: "Thread பல நிலைகளைக் கடக்கும்.", v: [["cards", [["NEW", "RUNNABLE"], ["BLOCKED", "lock-க்காகக் காத்திருப்பு"], ["TERMINATED", "முடிந்தது"]]]] },
    { cap: "join ஒரு thread முடியக் காத்திருக்கும்.", v: [["chat", [["user", "t.join()"], ["model", "t முடிந்ததும் தொடர்வோம்", "good"]]]] },
    { cap: "Interrupt என்பது நிற்கச் சொல்லும் பணிவான கோரிக்கை.", v: [["cards", [["t.interrupt()", "ஒரு கொடி; தூங்குபவை throw"]]]] }
   ],
   outro: "run அல்ல, start. join-ஆல் காத்திரு. interrupt-ஆல் பணிவாக நிறுத்து.",
   see: "இரு thread, start எதிர் run, நிலைகள், join, interrupt ஆகியவற்றைப் படம் காட்டுகிறது.",
   points: [
    ["Runnable, Callable.", "Runnable எதுவும் தராது. Callable மதிப்பு தரும், checked exception எறியலாம்.", "\"செய்\" எதிர் \"செய்து பதில் கொண்டு வா\"."],
    ["sleep, wait.", "sleep lock-ஐ வைத்திருக்கும். wait monitor-ஐ விடும்; synchronized தேவை.", "சாவியுடன் தூங்குவது, அல்லது சாவியை மேசையில் வைப்பது."],
    ["வரிசை உறுதி இல்லை.", "இரு thread எந்த வரிசையிலும் அச்சிடலாம்; ஒவ்வொரு முறையும் வேறு.", "கடைக்கு ஓடும் இரு நண்பர்."],
    ["Daemon thread.", "அவை JVM-ஐ உயிருடன் வைக்காது.", "நிகழ்ச்சி முடிந்ததும் பின்னணி இசை நிற்கும்."]
   ],
   story: [
    "1997",
    "செவ்வாயில் மீண்டும் மீண்டும் தொடங்கிய ஊர்தி",
    "1997-இல் NASA-வின் Mars Pathfinder தானே restart ஆகத் தொடங்கியது. காரணம் priority inversion: முக்கியப் பணி, குறைந்த முன்னுரிமைப் பணி பிடித்த lock-க்காகக் காத்திருந்தது. குழு பூமியிலிருந்தே ஓர் அமைப்பை மாற்றிச் சரிசெய்தது. அது Java அல்ல; பாடம் எல்லா thread-களுக்கும் பொருந்தும்."
   ],
   idea: "Thread-கள் நினைவகத்தைப் பகிர்கின்றன; கவனமாகப் பகிருங்கள்.",
   more: [
    "நேர்காணல் கேள்வி: \"Thread-ஐ ஏன் இருமுறை start செய்ய முடியாது?\" தொடங்கிய அல்லது முடிந்த thread மீண்டும் தொடங்காது; IllegalThreadStateException.",
    "நேர்காணல் கேள்வி: \"wait, notify எங்கே?\" அதே object-இல் synchronized-க்குள்; நிபந்தனை சோதிக்கும் loop-க்குள் wait."
   ],
   case: {
    year: "கற்பனைச் சூழல்",
    title: "ஏன் வேகமாகவில்லை?",
    body: "ரவி thread-கள் உருவாக்கி ஒவ்வொன்றிலும் run அழைத்தார். நேரம் அதேதான். run-ஐ start ஆக்கியதும் வேலை ஒருசேர நடந்தது.",
    lesson: "எந்த method thread உருவாக்குகிறது என்று அறி."
   },
   play: {
    k: "sort",
    title: "Lock விடுகிறதா?",
    how: "Synchronized block-க்குள் இந்த அழைப்பு monitor-ஐ விடுமா?",
    choices: ["விடும்", "வைத்திருக்கும்"],
    tones: ["tl-g", "tl-y"],
    items: [
     ["obj.wait()", 0, "அந்த monitor-ஐ விடும்."],
     ["Thread.sleep(100)", 1, "தூக்கத்திலும் வைத்திருக்கும்."],
     ["Thread.yield()", 1, "வெறும் குறிப்பு."],
     ["obj.notify()", 1, "Block முடிந்ததும்தான் lock விடும்."],
     ["இன்னொரு thread-இல் t.join()", 1, "உங்கள் monitor-கள் அப்படியே."],
     ["Block-ஐ விட்டு வெளியேறுதல்", 0, "எப்போதும் விடும்."]
    ]
   },
   lab: {
    k: "ask",
    title: "Thread புதிர்கள்",
    how: "ஊகித்து, பிறகு கேளுங்கள்.",
    label: "Code-உம் ஊகமும்",
    btn: "கேள்",
    examples: [["Run", "new Thread(() -> print(\"A\")).run(); print(\"B\");"], ["இருமுறை", "t.start(); t.start();"], ["Wait", "Why call wait inside a while loop?"]]
   },
   kitT: ["நேர்காணல் பயிற்சி", "Output-ஐ ஊகி"],
   project: {
    title: "என் thread கதை",
    brief: "Thread-களால் பயன்பெறும் பணியை விவரியுங்கள்.",
    fields: [["a", "எது ஒருசேர ஓடும்?", "எ.கா. மூன்று பதிவிறக்கம்", 1], ["b", "எப்படிக் காத்திருந்து நிறுத்துவீர்கள்?", "எ.கா. join; cancel-க்கு interrupt", 1]]
   }
  },
  {
   id: 4,
   title: "synchronized, volatile, atomic",
   line: "இரு thread, ஓர் எண், தவறான விடை.",
   intro: "இரு thread ஒவ்வொன்றும் ஒரு counter-ஐ 1,000 முறை ஒன்று கூட்டுகின்றன. விடை சில நேரம் 1,873. ஏன் 2,000 இல்லை?",
   frames: [
    { cap: "count++ மூன்று படி: படி, கூட்டு, எழுது.", v: [["cards", [["5 படி", "1 கூட்டு", "bad"], ["இருவரும் 6 எழுத", "ஒரு update தொலைவு", "bad"]]]] },
    { cap: "synchronized ஒரு நேரத்தில் ஒரு thread-ஐ மட்டும் விடும்.", v: [["cards", [["synchronized void inc()", "count++ பாதுகாப்பு", "good"]]]] },
    { cap: "AtomicInteger நீங்கள் lock எழுதாமலே செய்யும்.", v: [["chat", [["user", "a.incrementAndGet()"], ["model", "பாதுகாப்பு", "good"]]]] },
    {
     cap: "volatile எழுதியது தெரியும்படி செய்யும். ++-ஐப் பாதுகாப்பாக்காது.",
     v: [["cards", [["volatile boolean stop", "மற்றவை பார்க்கும்"], ["volatile int c; c++", "இன்னும் ஆபத்து", "bad"]]]]
    },
    { cap: "ReentrantLock tryLock, fairness தரும்.", v: [["cards", [["lock()", "finally-இல் unlock()"]]]] }
   ],
   outro: "Atomicity, visibility, ordering: உங்கள் சிக்கல் எது என்று பெயரிடுங்கள்.",
   see: "தொலைந்த update, synchronized method, atomic counter, volatile, வெளிப்படை lock ஆகியவற்றைப் படம் காட்டுகிறது.",
   points: [
    ["synchronized எதைப் பூட்டும்.", "Instance method object-ஐ, static method Class object-ஐ.", "உங்கள் அறைச் சாவி, அல்லது கட்டடச் சாவி."],
    ["Happens before.", "Unlock, பின்வரும் lock-க்கு முன். Volatile எழுத்து, பின்வரும் வாசிப்புக்கு முன்.", "படிக்கும் முன் அனுப்பப்பட்ட கடிதம்."],
    ["finally-இல் unlock.", "இல்லையெனில் exception lock-ஐ என்றும் பிடித்திருக்கச் செய்யும்.", "விபத்துக்குப் பின்னும் சாவியைத் திருப்பு."],
    ["Immutable object பகிரப் பாதுகாப்பு.", "எதுவும் மாறாது, எனவே போட்டி இல்லை.", "அச்சிட்ட அறிவிப்பு."]
   ],
   story: [
    "2004",
    "புதிய நினைவக மாதிரி",
    "2004-இல் Java 5, திருத்திய Java Memory Model (JSR 133) உடன் வந்தது. அதற்கு முன் double checked locking என்ற தந்திரம் தோற்கலாம். புது விதிகளில் field volatile என்றால் வேலை செய்யும்."
   ],
   idea: "இரு thread தொடுகின்றன, ஒன்று எழுதுகிறது என்றால் பாதுகாத்திடு.",
   more: [
    "நேர்காணல் கேள்வி: \"volatile, synchronized வேறுபாடு?\" volatile ஒரு variable-க்கு visibility, ordering. synchronized mutual exclusion-உம் தரும்.",
    "நேர்காணல் கேள்வி: \"Thread safe lazy singleton எழுதுங்கள்.\" Volatile field உடன் double checked locking, அல்லது அதைவிட holder class அல்லது enum."
   ],
   case: {
    year: "கற்பனைச் சூழல்",
    title: "இருமுறை விற்ற டிக்கெட்",
    body: "Booking நிரல் seats > 0 எனச் சோதித்து பிறகு ஒன்று கழித்தது. ஒரே கணத்தில் இருவர் சோதனையில் தேறினர். சோதனையையும் மாற்றத்தையும் ஒரே synchronized block-இல் வைத்ததும் சரியானது.",
    lesson: "சோதித்துச் செய்வது ஒரே படியாக வேண்டும்."
   },
   play: {
    k: "sort",
    title: "Thread safe-ஆ?",
    how: "பல thread இதை அழைக்கின்றன. பாதுகாப்பா?",
    choices: ["பாதுகாப்பு", "ஆபத்து"],
    tones: ["tl-g", "tl-y"],
    items: [
     ["AtomicInteger .incrementAndGet()", 0, "Atomic."],
     ["volatile int x; x++", 1, "மூன்று படிகள்."],
     ["x++ செய்யும் synchronized method", 0, "ஒரு நேரத்தில் ஒன்று."],
     ["HashMap-இல் if (!map.containsKey(k)) map.put(k, v)", 1, "சோதித்துப் பின் செய்தல்."],
     ["Immutable object-இன் final field படித்தல்", 0, "ஒருபோதும் மாறாது."],
     ["இரு thread-இலிருந்து ArrayList-இல் சேர்த்தல்", 1, "Synchronized அல்ல."]
    ]
   },
   lab: {
    k: "ask",
    title: "Race வேட்டை",
    how: "ஒரு சிறு class ஒட்டுங்கள். Race-ஐக் கண்டு, பிறகு கேளுங்கள்.",
    label: "என் class",
    btn: "கேள்",
    examples: [
     ["Counter", "class C { int n; void inc(){ n++; } }"],
     ["Lazy", "static S s; static S get(){ if(s==null) s=new S(); return s; }"],
     ["Flag", "boolean stop; void run(){ while(!stop){} }"]
    ]
   },
   kitT: ["நேர்காணல் பயிற்சி", "Output-ஐ ஊகி"],
   project: {
    title: "என் race",
    brief: "கடை app-இல் ஒரு race கற்பனை செய்து சரிசெய்யுங்கள்.",
    fields: [["a", "என்ன தவறாகிறது?", "எ.கா. கடைசிப் பொருளை இருவர் பெறுவது", 1], ["b", "உங்கள் தீர்வும் காரணமும்", "எ.கா. synchronized சோதனையும் மாற்றமும்", 1]]
   }
  },
  {
   id: 5,
   title: "Executor, CompletableFuture",
   line: "Thread உருவாக்காமல் pool-க்குப் பணி கொடுங்கள்.",
   intro: "Server-க்கு 10,000 கோரிக்கைகள். பத்தாயிரம் புது thread-ஆ? இதற்கு நல்ல மேலாளர் உண்டு.",
   frames: [
    { cap: "Pool thread-களை வைத்து மீண்டும் பயன்படுத்தும்.", v: [["cards", [["8 பணியாளர்", "பணி வரிசை"]]]] },
    { cap: "submit விளைவுக்கு Future தரும்.", v: [["chat", [["user", "pool.submit(task)"], ["model", "Future, get() காத்திருக்கும்", "good"]]]] },
    { cap: "CompletableFuture block செய்யாமல் படிகளைக் கோக்கும்.", v: [["cards", [["supplyAsync", "thenApply"], ["thenCompose", "thenAccept"]]]] },
    { cap: "Pool-ஐ shutdown செய்யுங்கள்.", v: [["chat", [["user", "pool.shutdown()"], ["model", "புதியவை இல்லை, மீதியை முடி", "good"]]]] },
    { cap: "Virtual thread (Java 21) பணிக்கு ஒரு thread-ஐ மலிவாக்கும்.", v: [["cards", [["newVirtualThreadPerTaskExecutor", "காத்திருக்கும் வேலைக்கு", "good"]]]] }
   ],
   outro: "Thread அல்ல, பணியைக் கொடு. சங்கிலியில் பிழையைக் கையாள். எப்போதும் shutdown.",
   see: "வரிசையுடன் pool, Future, படிச் சங்கிலி, shutdown, virtual thread ஆகியவற்றைப் படம் காட்டுகிறது.",
   points: [
    [
     "Pool அளவு.",
     "CPU வேலை: ஏறத்தாழ core எண்ணிக்கை. காத்திருக்கும் வேலை: அதிகம், அல்லது virtual thread.",
     "அடுப்புக்கு ஏற்ப சமையல்காரர், மேசைக்கு ஏற்ப பரிமாறுபவர்."
    ],
    ["thenApply, thenCompose.", "thenApply மதிப்பை மாற்றும். thenCompose future தரும் படியை இணைக்கும்.", "பெட்டிக்குள் பெட்டி அல்லாமல் தட்டையாக."],
    ["Exception-கள்.", "get ExecutionException, join CompletionException. exceptionally அல்லது handle பயன்படுத்து.", "சேதக் குறிப்புடன் வரும் பார்சல்."],
    [
     "வரம்பில்லா queue.",
     "Fixed pool-இல் காத்திருக்கும் பணிக்கு வரம்பில்லை; நினைவகம் நிரம்பலாம். வரம்புள்ள queue உடன் ThreadPoolExecutor.",
     "காத்திருப்பு அறைக்குக் கதவு தேவை."
    ]
   ],
   story: [
    "2004",
    "Concurrency library ஆகிறது",
    "Java 5, பேராசிரியர் Doug Lea தலைமையில் java.util.concurrent சேர்த்தது: executor, concurrent collection, lock. பெரும்பாலானோர் இவற்றைக் கையால் கட்டுவது நின்றது."
   ],
   idea: "பணிகளாகச் சிந்தியுங்கள். Thread-களை pool பார்க்கட்டும்.",
   more: [
    "நேர்காணல் கேள்வி: \"execute-ஆ submit-ஆ?\" execute எதுவும் தராது; exception thread handler-க்குப் போகும். submit exception-ஐ வைத்த Future தரும்.",
    "நேர்காணல் கேள்வி: \"இரு அழைப்பை ஓட்டி இணை.\" இருமுறை supplyAsync, thenCombine, பிறகு join."
   ],
   case: {
    year: "கற்பனைச் சூழல்",
    title: "சத்தமில்லாத் தோல்வி",
    body: "ஒரு பணி submit செய்து Future புறக்கணிக்கப்பட்டது. தினமும் இரவு தோற்றது; யாருக்கும் தெரியவில்லை. whenComplete-ஆல் log செய்ததும் பிழை உடனே தெரிந்தது.",
    lesson: "புறக்கணித்த Future exception-ஐ மறைக்கும்."
   },
   play: {
    k: "sort",
    title: "எந்த method?",
    how: "சரியானதைத் தேர்ந்தெடு.",
    choices: ["thenApply", "thenCompose", "thenCombine"],
    tones: ["tl-g", "tl-y", "tl-r"],
    items: [
     ["விலையை எழுத்தாக மாற்று", 0, "மதிப்பிலிருந்து மதிப்பு."],
     ["முதல் விளைவுடன் இன்னொரு async service அழை", 1, "Future தரும்."],
     ["இரு சுதந்திர அழைப்பின் விளைவுகளை இணை", 2, "இரண்டும் தேவை."],
     ["பெயரைப் பெரிய எழுத்தாக்கு", 0, "எளிய மாற்றம்."],
     ["பெற்ற பயனரின் order-களை async-ஆகப் பெறு", 1, "சார்ந்த async படி."],
     ["தனித்தனியே பெற்ற விலை, வரி கூட்டு", 2, "இரண்டை இணை."]
    ]
   },
   lab: {
    k: "ask",
    title: "Async வடிவமை",
    how: "அழைப்புகளை விவரியுங்கள். சங்கிலியை வரைந்து, பிறகு கேளுங்கள்.",
    label: "என் அழைப்புகள்",
    btn: "கேள்",
    examples: [
     ["இரண்டு", "Fetch user and fetch offers, then show both"],
     ["சங்கிலி", "Find order, then charge card, then send mail"],
     ["அளவு", "How many threads for a service that mostly waits on a database?"]
    ]
   },
   kitT: ["நேர்காணல் பயிற்சி", "Output-ஐ ஊகி"],
   project: {
    title: "என் async திட்டம்",
    brief: "மூன்று service தேவைப்படும் பக்கத்தைத் திட்டமிடுங்கள்.",
    fields: [["a", "எவை ஒருசேர ஓடும்?", "எ.கா. profile, offer", 1], ["b", "ஒன்று தோற்றால்?", "எ.கா. exceptionally காலி list தரும்", 1]]
   }
  },
  {
   id: 6,
   title: "Concurrent collection, deadlock",
   line: "தகவலைப் பாதுகாப்பாகப் பகிருங்கள்; என்றென்றும் காத்திராதீர்.",
   intro: "இருவர் ஒவ்வொரு சாவி வைத்து மற்றவருக்காகக் காத்திருக்கிறார்கள். யாரும் நகரவில்லை. நிரல்கள் அப்படியே செய்யும்.",
   frames: [
    { cap: "ConcurrentHashMap பல thread-ஐ ஒருசேர அனுமதிக்கும்.", v: [["cards", [["HashMap", "ஆபத்து", "bad"], ["ConcurrentHashMap", "பாதுகாப்பு", "good"]]]] },
    { cap: "ஒரே படி update-க்கு merge, compute.", v: [["chat", [["user", "map.merge(w, 1, Integer::sum)"], ["model", "atomic எண்ணிக்கை", "good"]]]] },
    { cap: "BlockingQueue உற்பத்தியாளரையும் நுகர்வோரையும் இணைக்கும்.", v: [["cards", [["put", "நிரம்பினால் காத்திரு"], ["take", "காலி என்றால் காத்திரு"]]]] },
    {
     cap: "Deadlock: A B-க்காக, B A-க்காகக் காத்திருப்பது.",
     v: [["cards", [["thread 1", "X உள்ளது, Y வேண்டும்", "bad"], ["thread 2", "Y உள்ளது, X வேண்டும்", "bad"]]]]
    },
    { cap: "Lock-களை எப்போதும் ஒரே வரிசையில் எடு.", v: [["big", "ஒரே வரிசை, வட்டம் இல்லை"]] }
   ],
   outro: "ஆயத்த concurrent கருவிகளைப் பயன்படுத்து; lock-களை ஒரு நிலையான வரிசையில் எடு.",
   see: "இரு map, atomic எண்ணிக்கை, blocking queue, deadlock, வரிசை விதி ஆகியவற்றைப் படம் காட்டுகிறது.",
   points: [
    ["Concurrent map iteration.", "Weakly consistent: ConcurrentModificationException இல்லை.", "பிறர் குறிப்பு சேர்க்கும்போதே பலகை படிப்பது."],
    ["null இல்லை.", "ConcurrentHashMap null key, value மறுக்கும்.", "காலியும் இல்லாததும் குழம்பும்."],
    ["CopyOnWriteArrayList.", "வாசிப்பு அதிகம், எழுத்து அரிது என்றால் நல்லது.", "ஒவ்வொரு மாற்றத்துக்கும் புது அச்சுப் பட்டியல்."],
    ["Deadlock கண்டுபிடி.", "jstack அல்லது jcmd Thread.print-ஆல் thread dump.", "யார் எந்தச் சாவி வைத்திருக்கிறார் என்ற படம்."]
   ],
   story: [
    "1965",
    "தத்துவஞானிகளும் முட்கரண்டிகளும்",
    "Edsger Dijkstra 1965 வாக்கில் பின்னர் \"dining philosophers\" எனப்பட்ட சிக்கலை வைத்தார்: ஐந்து சிந்தனையாளர், ஐந்து முட்கரண்டி, ஒவ்வொருவருக்கும் இரண்டு தேவை. Deadlock-க்கும் அதைத் தவிர்ப்பதற்கும் இன்றும் அதுவே உன்னத உதாரணம்."
   ],
   idea: "உடைக்க வேண்டியது காத்திருப்பின் வட்டம்.",
   more: [
    "நேர்காணல் கேள்வி: \"Deadlock-இன் நான்கு நிபந்தனைகள்?\" Mutual exclusion, hold and wait, no preemption, circular wait. ஒன்றை உடைத்தால் போதும்.",
    "நேர்காணல் கேள்வி: \"ConcurrentHashMap, synchronizedMap வேறுபாடு?\" Wrapper முழு map-ஐப் பூட்டும். ConcurrentHashMap எழுத்துக்குச் சிறு பகுதியை மட்டும் பூட்டும்; வாசிப்பைத் தடுப்பது அரிது."
   ],
   case: {
    year: "கற்பனைச் சூழல்",
    title: "இரவுப் பரிமாற்றம்",
    body: "பணப் பரிமாற்றம் சில நேரம் உறைந்தது. ஒன்று கணக்கு 1, பிறகு 2-ஐப் பூட்டியது; மற்றொன்று 2, பிறகு 1. சிறிய கணக்கு எண்ணை முதலில் பூட்டியதும் முடிந்தது.",
    lesson: "ஒரு வரிசை தேர்ந்து எங்கும் பின்பற்று."
   },
   play: {
    k: "sort",
    title: "Deadlock ஆபத்தா?",
    how: "இது deadlock-க்கு வழி செய்யுமா?",
    choices: ["ஆபத்து", "பாதுகாப்பு"],
    tones: ["tl-g", "tl-y"],
    items: [
     ["இரு thread-உம் A பிறகு B என்றே பூட்டுகின்றன", 1, "ஒரே வரிசை."],
     ["ஒன்று A பிறகு B, மற்றது B பிறகு A", 0, "வட்டம் உருவாகலாம்."],
     ["நேர வரம்புடன் tryLock, தோற்றால் விடு", 1, "யாரும் என்றென்றும் காத்திரார்."],
     ["Lock பிடித்தபடியே அறியாத code அழைத்தல்", 0, "அது வேறு lock எடுக்கலாம்."],
     ["நிரல் முழுவதும் ஒரே lock", 1, "ஒரு lock-ஆல் வட்டம் இல்லை."],
     ["இரு object-இன் synchronized method-கள் ஒன்றையொன்று அழைத்தல்", 0, "பழகிய பொறி."]
    ]
   },
   lab: {
    k: "ask",
    title: "Deadlock-ஐ உடை",
    how: "Lock-களை விவரியுங்கள். உங்கள் தீர்வைச் சொல்லி, பிறகு கேளுங்கள்.",
    label: "Lock-கள்",
    btn: "கேள்",
    examples: [["வங்கி", "transfer locks from then to"], ["Queue", "Write a producer and consumer with BlockingQueue"], ["Map", "Count words from many threads"]]
   },
   kitT: ["நேர்காணல் பயிற்சி", "Output-ஐ ஊகி"],
   project: {
    title: "என் lock வரிசை",
    brief: "பாதுகாப்பான பரிமாற்றத்தை வடிவமையுங்கள்.",
    fields: [
     ["a", "Lock வரிசைக்கான உங்கள் விதி", "எ.கா. சிறிய கணக்கு எண் முதலில்", 1],
     ["b", "பயன்படுத்தும் ஒரு concurrent கருவி", "எ.கா. order-களுக்கு BlockingQueue", 1]
    ]
   }
  },
  {
   id: 7,
   title: "Module, packaging",
   line: "Class-களிலிருந்து வழங்கக்கூடிய ஒன்றுக்கு.",
   intro: "உங்கள் நிரலில் 300 class, 20 library. எப்படி வழங்குவீர்கள், எந்தப் பகுதிகளைப் பிறர் பயன்படுத்தலாம்?",
   frames: [
    { cap: "Package class-களைக் குழுவாக்கும். JAR அவற்றைச் சுமக்கும்.", v: [["cards", [["com.shop.order", "package"], ["shop.jar", "தொகுப்புக் கோப்பு"]]]] },
    { cap: "Module தன் தேவையையும் காட்டுவதையும் சொல்லும்.", v: [["cards", [["requires java.sql;", "தேவை"], ["exports com.shop.api;", "காட்டுவது"]]]] },
    { cap: "Export செய்யாத package module-க்குள் மறைந்திருக்கும்.", v: [["chat", [["user", "import com.shop.internal.X"], ["model", "compile பிழை", "bad"]]]] },
    { cap: "jlink தேவையானவை மட்டுள்ள சிறு runtime கட்டும்.", v: [["cards", [["jlink", "சிறிய வெளியீடு", "good"]]]] },
    { cap: "Java 9 முதல் JDK-யே module-களாக உள்ளது.", v: [["cards", [["java.base", "எப்போதும் உண்டு"]]]] }
   ],
   outro: "module-info.java தேவையும் வழங்கலும் சொல்லும். Export செய்த package-களே பிறருக்குத் தெரியும்.",
   see: "Package, jar, module அறிவிப்பு, மறைந்த package, jlink, java.base ஆகியவற்றைப் படம் காட்டுகிறது.",
   points: [
    ["module-info.java.", "module shop { requires java.sql; exports com.shop.api; }", "பார்சல் சீட்டு: உள்ளே என்ன, என்ன தேவை."],
    ["Reflection-க்கு opens.", "Private field படிக்கும் framework-களுக்கு opens தேவை.", "ஆய்வாளருக்கு மட்டும் சாளரம்."],
    ["Classpath இன்னும் ஓடும்.", "Classpath code unnamed module-இல். படிப்படியாக மாறலாம்.", "புது வீட்டில் பழைய மேசை."],
    ["Manifest.", "MANIFEST.MF-இல் Main-Class இருந்தால் java -jar தொடங்கும்.", "\"இங்கே தொடங்கு\" அம்புக்குறி."]
   ],
   story: [
    "2017",
    "Java 9, module அமைப்பு",
    "2017 செப்டம்பரில் Java 9, Project Jigsaw-இன் விளைவாக JDK-ஐ module-களாகப் பிரித்தது. அதன்பின் ஆறு மாத வெளியீட்டு முறையும் தொடங்கியது."
   ],
   idea: "குறைவாகக் காட்டு, தெளிவாகச் சார்ந்திரு.",
   more: [
    "நேர்காணல் கேள்வி: \"Unnamed module என்றால்?\" Classpath-இல் உள்ள எல்லா code. அது எல்லா module-களையும் படிக்கும்.",
    "நேர்காணல் கேள்வி: \"Java 8-க்குப் பின் code ஏன் உடைந்தது?\" சில உள் API-கள் மூடப்பட்டன; JAXB போன்ற Java EE module-கள் Java 11-இல் நீக்கப்பட்டன."
   ],
   case: {
    year: "கற்பனைச் சூழல்",
    title: "Editor-இல் ஓடும், server-இல் இல்லை",
    body: "Editor-இல் ஓடிய jar, java -jar-இல் \"no main manifest attribute\" என்றது. Build Main-Class வைக்கவில்லை. Build கோப்பில் ஒரு வரி சரிசெய்தது.",
    lesson: "Editor-ஐ மட்டுமல்ல, கட்டிய கோப்பையும் சோதி."
   },
   play: {
    k: "sort",
    title: "எந்த directive?",
    how: "module-info-க்குச் சொல்லைத் தேர்ந்தெடு.",
    choices: ["requires", "exports", "opens"],
    tones: ["tl-g", "tl-y", "tl-r"],
    items: [
     ["JDBC API பயன்படுத்த", 0, "requires java.sql."],
     ["பிற module-கள் உங்கள் API-ஐ compile செய்ய", 1, "exports."],
     ["Framework entity field-களை reflect செய்ய", 2, "opens."],
     ["Logging module-ஐச் சார்ந்திருக்க", 0, "requires."],
     ["com.shop.api package-ஐ வெளியிட", 1, "exports."],
     ["ஓடும்போது மட்டும் ஆழ reflection", 2, "opens."]
    ]
   },
   lab: {
    k: "ask",
    title: "Packaging உதவி",
    how: "Jar, module, jlink பற்றிக் கேளுங்கள்.",
    label: "என் கேள்வி",
    btn: "கேள்",
    examples: [["Info", "Write a module-info for an app that uses JDBC"], ["Jar", "How do I make a runnable jar?"], ["Service", "What are provides and uses?"]]
   },
   kitT: ["நேர்காணல் பயிற்சி", "Output-ஐ ஊகி"],
   project: {
    title: "என் module",
    brief: "ஒரு app-இன் module-களை விவரியுங்கள்.",
    fields: [
     ["a", "அது எதை require, export செய்கிறது?", "எ.கா. requires java.sql, exports com.shop.api", 1],
     ["b", "எப்படி வழங்கப்படும்?", "எ.கா. jar, அல்லது jlink runtime", 1]
    ]
   }
  },
  {
   id: 8,
   title: "Design pattern, SOLID",
   line: "நல்ல code வடிவங்களின் பெயர்கள்.",
   intro: "Design சுற்றில் \"notification அமைப்பு கட்டுங்கள்\" என்பார்கள். உங்கள் class-கள் உடையாமல் வளருமா என்று பார்ப்பார்கள்.",
   frames: [
    { cap: "Singleton: ஒரே object.", v: [["cards", [["enum Config { INSTANCE }", "பாதுகாப்பான singleton"]]]] },
    { cap: "Factory: class-ஐ அல்ல, பொருளைக் கேள்.", v: [["chat", [["user", "Notifier.of(\"sms\")"], ["model", "ஒரு SmsNotifier", "good"]]]] },
    { cap: "Strategy: விதியை மாற்றிப் போடு.", v: [["cards", [["Discount", "Festival, Student, None"]]]] },
    { cap: "Observer: அக்கறையுள்ள எல்லோருக்கும் சொல்.", v: [["cards", [["order வந்தது", "mail, இருப்பு, புள்ளி"]]]] },
    { cap: "SOLID: நன்றாக மாறும் class-க்கு ஐந்து பழக்கம்.", v: [["big", "S O L I D"]] }
   ],
   outro: "முதலில் சிக்கலுக்குப் பெயரிடு, பிறகு pattern. சிக்கலில்லா pattern வெறும் கூடுதல் code.",
   see: "Singleton, factory, strategy, observer, SOLID எழுத்துகள் ஆகியவற்றைப் படம் காட்டுகிறது.",
   points: [
    [
     "S, O.",
     "Single responsibility: மாற ஒரே காரணம். Open closed: பழையதைத் திருத்தாமல் புதியதைச் சேர்.",
     "ஒரு கருவிக்கு ஒரு வேலை; பெட்டியைக் கட்டாமல் கருவி சேர்."
    ],
    ["L.", "Liskov substitution: parent எதிர்பார்க்கும் இடத்தில் child வேலை செய்ய வேண்டும்.", "மாற்று ஆசிரியர் பாடம் நடத்த வேண்டும்."],
    ["I, D.", "சிறு interface-கள். Concrete class அல்ல, interface-ஐச் சார்.", "ஒட்டிய கம்பி அல்ல, plug socket."],
    ["Builder.", "பல விருப்பப் பகுதிகள் உள்ள object-க்கு.", "விரும்பும் நிரப்புதலுடன் தோசை சொல்வது."]
   ],
   story: [
    "2000",
    "ஐந்து கொள்கைக்குப் பெயர்",
    "2000 வாக்கில் Robert C. Martin சில வடிவமைப்புக் கொள்கைகளை விவரித்தார். பிறகு Michael Feathers அவற்றில் ஐந்தை SOLID என்ற சொல்லாக அடுக்கினார். அவை வழிகாட்டிகள், சட்டங்கள் அல்ல."
   ],
   idea: "Code எழுதப்படுவதை விடப் பன்மடங்கு படிக்கப்பட்டு மாற்றப்படுகிறது.",
   more: [
    "நேர்காணல் கேள்வி: \"Java இந்த pattern-களை எங்கே பயன்படுத்துகிறது?\" BufferedReader ஒரு Reader-ஐச் சுற்றுகிறது: Decorator. Comparator ஒரு Strategy. Calendar.getInstance factory method.",
    "நேர்காணல் கேள்வி: \"Singleton ஏன் விமர்சிக்கப்படுகிறது?\" மறைந்த global state, கடினச் சோதனை. Dependency injection global அணுகல் இன்றி ஒரே instance தரும்."
   ],
   case: {
    year: "கற்பனைச் சூழல்",
    title: "ஒரு class எல்லாம் செய்தது",
    body: "2,000 வரி OrderManager சேமித்தது, bill போட்டது, mail அனுப்பியது. ஒவ்வொரு மாற்றமும் வேறொன்றை உடைத்தது. பொறுப்பால் பிரித்ததும் ஒவ்வொன்றையும் சோதிக்க முடிந்தது.",
    lesson: "ஒரு class-ஐ விவரிக்க \"மற்றும்\" தேவை என்றால் மீண்டும் பார்."
   },
   play: {
    k: "sort",
    title: "எந்த pattern?",
    how: "Pattern-ஐத் தேர்ந்தெடு.",
    choices: ["Strategy", "Observer", "Factory"],
    tones: ["tl-g", "tl-y", "tl-r"],
    items: [
     ["ஓடும்போது வரி விதியைத் தேர்தல்", 0, "Algorithm மாற்று."],
     ["இருப்பு மாறினால் பல திரைக்குச் சொல்லுதல்", 1, "Publish, subscribe."],
     ["கோப்பு வகைக்கு ஏற்ற parser உருவாக்குதல்", 2, "எந்த class என்பது மறைவு."],
     ["வெவ்வேறு sort விதிகள்", 0, "Comparator."],
     ["Button click listener-கள்", 1, "Observer-கள்."],
     ["பெயரால் database connection object பெறுதல்", 2, "Factory."]
    ]
   },
   lab: {
    k: "ask",
    title: "Design சுற்று",
    how: "உங்கள் வடிவமைப்பைச் சொற்களில் தந்து, பிறகு கேளுங்கள்.",
    label: "என் வடிவமைப்பு",
    btn: "கேள்",
    examples: [["அறிவிப்பு", "Design notifications by mail, SMS and WhatsApp"], ["Parking", "Design a parking lot"], ["உடைப்பு", "Show code that breaks Liskov"]]
   },
   kitT: ["நேர்காணல் பயிற்சி", "Output-ஐ ஊகி"],
   project: {
    title: "என் வடிவமைப்பு",
    brief: "நூலக அறிவிப்பு வசதியை வடிவமையுங்கள்.",
    fields: [
     ["a", "உங்கள் class, interface-கள்", "எ.கா. Notifier, Mail, Sms", 1],
     ["b", "எந்தக் கொள்கை உதவுகிறது, எப்படி?", "எ.கா. open closed: புது வழி என்பது புது class", 1]
    ]
   }
  },
  {
   id: 9,
   title: "Database: JDBC, transaction, Spring",
   line: "பெரும்பாலான Java வேலைகள் database-உடன் பேசுகின்றன.",
   intro: "Login பக்கம் உங்கள் உரையை query-இல் ஒட்டுகிறது. அந்நியர் ஒரு மேற்கோள் குறி தட்டி எல்லோர் தகவலும் பெறுகிறார். இன்னும் கேட்கப்படுகிறது, இன்னும் நடக்கிறது.",
   frames: [
    { cap: "JDBC: இணை, தயார்செய், ஓட்டு, படி.", v: [["cards", [["Connection", "PreparedStatement", "good"], ["ResultSet", "வரிசைகள்"]]]] },
    { cap: "பயனர் உரையை SQL-இல் ஒட்டாதே.", v: [["chat", [["user", "\"... where name='\" + input"], ["model", "SQL injection", "bad"]]]] },
    { cap: "Parameter பயன்படுத்து.", v: [["chat", [["user", "where name = ?"], ["model", "உள்ளீடு வெறும் தகவல்", "good"]]]] },
    { cap: "Transaction: எல்லாம் அல்லது எதுவும் இல்லை.", v: [["cards", [["பற்று", "வரவு"], ["commit அல்லது rollback", "சேர்ந்தே", "good"]]]] },
    { cap: "Spring உங்கள் object-களை உருவாக்கி இணைக்கும்.", v: [["cards", [["@Service", "நிர்வகிக்கும் bean"], ["constructor", "dependency செலுத்தப்படும்"]]]] }
   ],
   outro: "Parameter, transaction, மூடிய connection, செலுத்தப்பட்ட dependency.",
   see: "JDBC படிகள், injection, parameter, transaction, dependency injection ஆகியவற்றைப் படம் காட்டுகிறது.",
   points: [
    ["try-with-resources.", "Connection, statement, result set எல்லாம் மூடும்.", "நூலகப் புத்தகத்தைத் திருப்பு."],
    ["ACID.", "Atomic, consistent, isolated, durable.", "பாதியில் நில்லாத பணப் பரிமாற்றம்."],
    ["Connection pool.", "Connection திறப்பது மெதுவு. Pool மீண்டும் பயன்படுத்தும்.", "நிறுத்தத்தில் காத்திருக்கும் taxi."],
    ["Dependency injection.", "Class தனக்கு வேண்டியதை உருவாக்காமல் பெறும். சோதனை எளிது.", "சமையல்காரருக்குப் பொருள் தரப்படும்; அவர் பயிரிடுவதில்லை."]
   ],
   story: [
    "2008",
    "ஒரே ஓட்டையில் கோடிக்கணக்கான அட்டைகள்",
    "2008-இல் தாக்குபவர்கள் SQL injection-இல் தொடங்கி Heartland Payment Systems என்ற கட்டண நிறுவனத்துக்குள் புகுந்தனர். ஏறத்தாழ 13 கோடி அட்டைத் தகவல் பாதிக்கப்பட்டது. Prepared statement எளிய காப்புகளில் ஒன்று."
   ],
   idea: "பயனர் உள்ளீடு தகவல்; ஒருபோதும் கட்டளையின் பகுதி அல்ல.",
   more: [
    "நேர்காணல் கேள்வி: \"Statement, PreparedStatement வேறுபாடு?\" Prepared parameter-களைப் பிணைக்கும்; மதிப்பு injection-ஐத் தடுக்கும்; மீண்டும் பயன்படும்.",
    "நேர்காணல் கேள்வி: \"Spring bean என்றால், இயல்பு scope?\" Container நிர்வகிக்கும் object. இயல்பு singleton; பயனர்வாரி state வைக்காதீர்."
   ],
   case: {
    year: "கற்பனைச் சூழல்",
    title: "பாதிப் பரிமாற்றம்",
    body: "பற்று நடந்தது; வரவுக்கு முன் network துண்டானது. ஒரு நாள் பணம் காணவில்லை. இரண்டையும் rollback உள்ள ஒரே transaction-இல் வைத்ததும் வடிவமைப்பு சரியானது.",
    lesson: "சேர்ந்த படிகள் சேர்ந்தே commit ஆகட்டும்."
   },
   play: {
    k: "sort",
    title: "பாதுகாப்பான query?",
    how: "SQL injection-இலிருந்து பாதுகாப்பா?",
    choices: ["பாதுகாப்பு", "ஆபத்து"],
    tones: ["tl-g", "tl-y"],
    items: [
     ["where id = ? உடன் setInt", 0, "பிணைக்கப்பட்டது."],
     ["\"where id = \" + request.getParameter(\"id\")", 1, "ஒட்டிய உரை."],
     ["பெயருக்கு ? இல் setString", 0, "பிணைக்கப்பட்டது."],
     ["String.format-ஆல் பயனர் உரையை SQL-இல் சேர்த்தல்", 1, "இதுவும் ஒட்டுதலே."],
     ["உள்ளீடு இல்லாத நிலையான query", 0, "செலுத்த எதுவும் இல்லை."],
     ["ORDER BY + userColumn", 1, "பெயர் parameter ஆக முடியாது. Allow list."]
    ]
   },
   lab: {
    k: "ask",
    title: "Database பயிற்சி",
    how: "JDBC, transaction, Spring பற்றிக் கேளுங்கள்.",
    label: "என் கேள்வி",
    btn: "கேள்",
    examples: [
     ["நிலைகள்", "Explain isolation levels with dirty read"],
     ["N+1", "What is the N+1 query problem?"],
     ["Spring", "What happens with @Transactional on a private method?"]
    ]
   },
   kitT: ["நேர்காணல் பயிற்சி", "Output-ஐ ஊகி"],
   project: {
    title: "என் data அடுக்கு",
    brief: "Booking-இன் database code-ஐத் திட்டமிடுங்கள்.",
    fields: [
     ["a", "எந்தப் படிகள் ஒரே transaction?", "எ.கா. இருக்கை ஒதுக்கல், கட்டணப் பதிவு", 1],
     ["b", "Injection-ஐ எப்படித் தடுப்பீர்கள்?", "எ.கா. எங்கும் prepared statement", 1]
    ]
   }
  },
  {
   id: 10,
   title: "Performance, design கேள்விகள்",
   line: "அள, பிறகு மாற்று.",
   intro: "பக்கம் எட்டு நொடி எடுக்கிறது. பத்துப் பேர் பத்து ஊகம் சொல்கிறார்கள். அளப்பவரே வெல்கிறார்.",
   frames: [
    { cap: "முதலில் அள. நேரம் எங்கே போகிறது?", v: [["cards", [["database", "7.4 s", "bad"], ["Java code", "0.3 s"]]]] },
    { cap: "நல்ல algorithm தந்திரங்களை விட மேல்.", v: [["cards", [["O(n*n) loop", "மெதுவு", "bad"], ["map தேடல்", "O(n)", "good"]]]] },
    { cap: "அடிக்கடி படித்து அரிதாக மாறுவதை cache செய்.", v: [["cards", [["cache", "வரம்பும் காலாவதியும்"]]]] },
    { cap: "சிறு சோதனைக்கு JMH, main-இல் கடிகாரம் அல்ல.", v: [["chat", [["user", "System.nanoTime() once"], ["model", "தவறான அளவு: JIT சூடேறுகிறது", "bad"]]]] },
    { cap: "Design சுற்றில் முதலில் பயனர், தகவல் பற்றிக் கேள்.", v: [["big", "எத்தனை பேர்? எவ்வளவு வேகம்?"]] }
   ],
   outro: "அள, பெரிய செலவைக் கண்டுபிடி, சரிசெய், மீண்டும் அள.",
   see: "பகுதிவாரி நேரம், இரு algorithm, cache, தவறான நேர அளவு, design-க்கு முன் கேள்விகள் ஆகியவற்றைப் படம் காட்டுகிறது.",
   points: [
    ["தடையைக் கண்டுபிடி.", "Log, profiler, அல்லது Java Flight Recorder.", "பெரிய தொட்டி வாங்கும் முன் ஒழுக்கைக் கண்டுபிடி."],
    ["முதலில் database.", "Index இல்லாமை, பல சிறு query பொதுக் காரணங்கள்.", "சொல்லடைவு இல்லாத புத்தகம்."],
    ["Trade off.", "Cache வேகம், ஆனால் பழையதாகலாம். இரண்டையும் சொல்.", "நேற்றைய செய்தித்தாள் எளிதில் கிடைக்கும்."],
    ["Design சுற்று வரிசை.", "தேவை, எண்கள், எளிய வடிவமைப்பு, பலவீனங்கள், மேம்பாடு.", "வண்ணத்துக்கு முன் வீட்டு வரைபடம்."]
   ],
   story: [
    "1974",
    "முன்கூட்டி tune செய்வது பற்றிய எச்சரிக்கை",
    "1974-இல் Donald Knuth \"premature optimization is the root of all evil\" என்று எழுதினார்; அதே பத்தியில் முக்கியமான சிறு பகுதியை விட்டுவிடக் கூடாது என்றும் சொன்னார். அதைக் கண்டுபிடிக்க அளக்க வேண்டும்."
   ],
   idea: "கருத்தை விட ஓர் எண் வலிது.",
   more: [
    "நேர்காணல் கேள்வி: \"URL shortener வடிவமையுங்கள்.\" Traffic பற்றிக் கேள், குறு key உருவாக்கு, பிணைப்பைச் சேமி, பிரபலமானவற்றை cache செய், collision, காலாவதி பற்றிச் சிந்தி.",
    "நேர்காணல் கேள்வி: \"Application மெதுவாக உள்ளது, என்ன செய்வீர்கள்?\" மீண்டும் நிகழ்த்து, அள, database, GC log, thread dump பார், ஒன்றை மாற்று."
   ],
   case: {
    year: "கற்பனைச் சூழல்",
    title: "Loop-க்குள் query",
    body: "ஒரு அறிக்கை 2,000 மாணவருக்கும் தனித்தனி query ஓட்டியது. ஒரு joined query எல்லாவற்றையும் மாற்ற, நேரம் 40 நொடியிலிருந்து ஒரு நொடிக்குள் ஆனது.",
    lesson: "Query-களை எண்ணு."
   },
   play: {
    k: "order",
    title: "மெதுவான பக்கம்",
    how: "படிகளைச் சரியான வரிசையில் தொடுங்கள்.",
    items: [
     ["மீண்டும் நிகழ்த்தி நேரம் குறி", "தொடக்க அளவு."],
     ["நேரம் எங்கே போகிறது என்று அள", "ஊகிக்காதே."],
     ["மிகப் பெரிய செலவைத் தேர்ந்தெடு", "அதிகப் பயன்."],
     ["ஒன்றை மாற்று", "எது உதவியது என்று தெரியும்."],
     ["மீண்டும் அள", "நிரூபி."]
    ],
    done: "நேர்காணல் செய்பவர் விரும்பும் பதில் இதுவே."
   },
   lab: {
    k: "ask",
    title: "அமைப்புப் பேச்சு",
    how: "உங்கள் வடிவமைப்பைத் தந்து, தொடர் கேள்வி கேளுங்கள்.",
    label: "என் வடிவமைப்பு",
    btn: "கேள்",
    examples: [["Short", "Design a URL shortener"], ["Notice", "Design a college notice system"], ["மெதுவு", "Our report takes 40 seconds"]]
   },
   kitT: ["நேர்காணல் பயிற்சி", "Output-ஐ ஊகி"],
   project: {
    title: "என் design பதில்",
    brief: "ஒரு design சுற்றைப் பழகுங்கள்.",
    fields: [
     ["a", "உங்கள் கேள்விகளும் எண்களும்", "எ.கா. எத்தனை பயனர், நொடிக்கு எத்தனை வாசிப்பு", 1],
     ["b", "முதல் பலவீனமும் தீர்வும்", "எ.கா. database வாசிப்பு; காலாவதி உள்ள cache", 1]
    ]
   }
  }
 ],
 chapters: [
  {
   id: "d0",
   title: "JVM என்ன செய்கிறது எனக் காட்டும் கருவிகள்",
   sub: "jps, jcmd, jstack, Flight Recorder",
   beats: [
    { t: "scene", clip: "c-night", line: "நிரல் அமைதியாக இருக்கிறது. இந்தக் கருவிகள் அதைப் பேச வைக்கும்." },
    {
     t: "cards",
     numbered: true,
     title: "JDK-இன் நான்கு கருவிகள்",
     items: [
      ["jps", "ஓடும் Java நிரல்களை id-உடன் காட்டும்."],
      ["jcmd <pid> Thread.print", "Thread dump: யார் என்ன செய்கிறார், எந்த lock."],
      ["jcmd <pid> GC.heap_dump file", "Viewer-இல் திறக்க heap-இன் படம்."],
      ["Flight Recorder", "JVM செய்ததின் குறைந்த செலவுப் பதிவு; JDK Mission Control-இல் படிக்கலாம்."]
     ]
    },
    { t: "note", warn: true, text: "Heap dump-இல் பெயர், password போன்ற உண்மைத் தகவல் இருக்கும். வெளியே பகிராதீர்; பயன்பட்டதும் அழியுங்கள்." },
    {
     t: "say",
     big: "முதலில் உங்கள் சொந்த நிரலில் பழகுங்கள்.",
     text: "வேண்டுமென்றே ஒரு சிறு deadlock, leak எழுதி, இக்கருவிகளால் கண்டுபிடியுங்கள். அந்தக் கதை நேர்காணலில் வலுவானது."
    }
   ]
  },
  {
   id: "d1",
   title: "Design சுற்று",
   sub: "பெரிய கேள்விக்கு அமைதியான திட்டம்",
   beats: [
    { t: "scene", clip: "c-library", line: "ஒரே சரியான விடை இல்லை. நீங்கள் சிந்திக்கும் விதமே மதிப்பெண்." },
    {
     t: "cards",
     numbered: true,
     title: "ஐந்து நகர்வு",
     items: [
      ["கேள்", "யார் பயன்படுத்துவர், எத்தனை பேர், எது ஒருபோதும் தோற்கக் கூடாது?"],
      ["பட்டியலிடு", "முக்கியப் பொருள்கள்: class அல்லது service."],
      ["வரை", "வேலை செய்யும் மிக எளிய வடிவம்."],
      ["அழுத்து", "பத்து மடங்கு சுமையில் எது உடையும்?"],
      ["ஈடுகொடு", "என்ன பெறுகிறீர், என்ன இழக்கிறீர் என்று சொல்."]
     ]
    },
    {
     t: "compare",
     left: ["பலவீனம்", "\"Microservice, Kafka பயன்படுத்துவேன்.\"", "ஒரு கேள்வியும் கேட்கும் முன்."],
     right: ["வலு", "\"500 பயனருக்கு ஒரு application, ஒரு database போதும். 50,000 ஆனால் cache சேர்ப்பேன்.\"", "காரணமும் எண்ணும்."],
     caption: "சிக்கலின் அளவுக்கு விடையின் அளவு."
    },
    { t: "say", big: "முதலில் எளிமை.", text: "சேர்ப்பது எப்போதும் முடியும். நீக்குவது கடினம்." }
   ]
  }
 ],
 packT: ["நேர்காணல் பயிற்சி", "Coding பயிற்சி", "புரிதல்", "படிப்புத் திட்டம்"],
 packs: [
  ["நேர்காணல் பயிற்சி", [["தினம் ஐந்து கேள்வி"], ["Output-ஐ ஊகி"], ["தொடர் கேள்வி"]]],
  ["Coding பயிற்சி", [["ஒரு கணக்கு, குறிப்புகளுடன்"], ["என் தீர்வை ஆய்வு செய்"]]],
  ["புரிதல்", [["புதியவருக்குச் சொல்வது போல"], ["ஏன் compile ஆகவில்லை?"]]],
  ["படிப்புத் திட்டம்", [["முப்பது நாள் Java"], ["என் பலவீனங்கள்"]]]
 ],
 trick: {
  name: "இரு சாவிகள்",
  steps: [
   { say: "சிவப்புச் சாவியை ஒரு கையிலும் நீலச் சாவியை மற்றொன்றிலும் தருகிறேன். ஒவ்வொரு பெட்டிக்கும் இரு சாவியும் தேவை.", show: "🔴🔑 🔵🔑" },
   { say: "இடக்கை நீலத்துக்கும் வலக்கை சிவப்புக்கும் காத்திருக்கிறது. எவ்வளவு நேரம் என்று பாருங்கள்…", wave: true, show: "✋ ⏳ ✋" },
   { say: "என்றென்றும். இரு கையும் முதலில் சிவப்பையே எடுக்க ஒப்புக்கொண்டாலொழிய. Deadlock-க்கு எதிரான தந்திரம் அவ்வளவே.", show: "🔴 ➜ 🔵 ✅" }
  ]
 },
 final: {
  title: "இறுதித் திட்டம்: உங்கள் நிரலை விளக்குங்கள்",
  sub: "Thread அல்லது database பயன்படுத்தும் சிறு நிரல் எழுதுங்கள் அல்லது விரிவாக்குங்கள்: இருக்கை booking போல. Senior நேர்காணலில் போல முன்வையுங்கள். Friend-இடம் சரிபார்த்துச் சமர்ப்பியுங்கள். நீங்களே எழுதியதை நேர்மையாகச் சொல்லுங்கள்.",
  fields: [
   {
    id: "built",
    tag: "BUILT",
    label: "உங்கள் நிரல் என்ன செய்கிறது, எந்த class-கள், நீங்களே எழுதியது எது?",
    ph: "எ.கா. Book, Library class உள்ள நூலகப் பட்டியல். lend, return நான் எழுதினேன். உள்ளீட்டுக்கு AI உதவியது.",
    min: 12
   },
   {
    id: "safe",
    tag: "SAFE",
    label: "தகவலை எப்படிக் காக்கிறது, தவறான உள்ளீட்டை எப்படிக் கையாள்கிறது?",
    ph: "எ.கா. Field-கள் private. ஏற்கனவே கொடுத்த புத்தகத்தை மீண்டும் தர முடியாது. தவறான எண்ணுக்குத் தெளிவான செய்தி.",
    min: 12
   },
   {
    id: "story",
    tag: "STORY",
    label: "நீங்கள் சந்தித்த ஒரு bug: என்ன தவறு, எப்படிக் கண்டுபிடித்தீர்கள்?",
    ph: "எ.கா. == பயன்படுத்தியதால் பெயர் பொருந்தவில்லை. இரண்டையும் அச்சிட்டுப் பார்த்து equals ஆக்கினேன்.",
    min: 12
   }
  ],
  need: "மூன்று பகுதிகளையும் இன்னும் கொஞ்சம் விரிவாக எழுதுங்கள்.",
  tryBtn: "Friend-இடம் என் திட்டத்தைச் சரிபார்",
  submit: "என் திட்டத்தைச் சமர்ப்பி",
  result: "Friend-இன் அறிவுரை"
 },
 ui: {
  stepsIntro: "ஒவ்வொரு பாடத்திலும் 5 படிகள்",
  playbookSub: "உங்கள் சொந்த நேர்காணல் குறிப்புகள்",
  playbookH: "என் Java குறிப்பேடு",
  certLeft: (d, t) => `${t} பாடங்களில் ${d} முடித்துள்ளீர்கள். ஒவ்வொரு பாடத்தின் முடிவிலும் வினாடிவினா (10 நேர்காணல் கேள்விகள், 9 சரியானால் தேர்ச்சி, எத்தனை முறையும் முயலலாம்). அமைப்பு, நேர்காணல் பகுதிகளில் வினா இல்லை. பிறகு ஒரு திட்டம். இன்னும் செய்ய வேண்டியவை:`,
  allDoneMsg: "எல்லாப் பாடங்களையும் முடித்தீர்கள். ஒரு திட்டத்தை முன்வையுங்கள், பிறகு சான்றிதழ்.",
  fpDone: "உங்கள் திட்டம் சமர்ப்பிக்கப்பட்டது.",
  fpThanks: "நன்று. திட்டம் சேமிக்கப்பட்டது. சான்றிதழுக்கு உங்கள் பெயரை type செய்யுங்கள்.",
  fpAfter: "பாடங்களுக்குப் பிறகு",
  fbBestPh: "உதாரணம்: String புதிர்கள், code review விளையாட்டு, பயிற்சி நேர்காணல்…",
  copyPrompt: "AI பதில் சொல்லக்கூடிய ஒரு செய்தி",
  copyPromptSub: "எந்த AI app-இலும் நகலெடுங்கள். [அடைப்புக்குள்] உள்ளதை மாற்றுங்கள்.",
  restInFullSub: "எல்லாப் பாடம், விளையாட்டு, வினா, மற்ற மூன்று Java பாடநெறிகளும். ஒரு வருடத்துக்கு ₹99.",
  stop: "படி",
  check: "ஓட்டு",
  tell: "விளக்கு"
 },
 friend: {
  locked: n => `இது பாடம் ${n}-இன் இலவச முன்னோட்டம். ₹99 நான்கு Java பாடநெறிகளையும் திறக்கும்.`,
  film: (n, t) => `பாடம் ${n}: **${t}**. Play அழுத்துங்கள். ஏறத்தாழ ஒரு நிமிடம்.`,
  learn: "முக்கியக் கருத்துகள், உதாரணங்கள், ஓர் உண்மைக் கதை, இந்தப் பாடத்தின் நேர்காணல் கேள்விகள்.",
  lab: "இப்போது AI-யுடன் பயிற்சி. Password, நிறுவன code ஒட்டாதீர்கள்.",
  check: () => 'நேர்காணல் கேள்விகள், ஒவ்வொரு முறையும் புதியவை. தொடும் முன் சிந்தியுங்கள். நேர வரம்பு இல்லை.',
  welcome1: "வணக்கம். நான் **Friend**. இந்தப் பாடநெறி மேற்பரப்புக்கு அடியில் நடப்பது பற்றி: நினைவகம், thread, வடிவமைப்பு.",
  welcome2: "ஒவ்வொரு பாடத்திலும் 5 படிகள்: **பார்**, **கற்று**, **விளையாடு**, **AI-யுடன் பயிற்சி**, **வினா**. கீழே **Listen** அழுத்தினால் எந்தத் திரையையும் வாசித்துக் காட்டுவேன்.",
  begin: "தொடங்குவோம்",
  beginReply: "படத்தில் play அழுத்துங்கள். தேவைப்படும்போது இங்கேயே இருக்கிறேன்."
 },
 audio: {
  film: (n, t) => `பாடம் ${n}. ${t}. இந்தத் திரையில் குரலுடன் ஒரு சிறு படம் உள்ளது. தொடங்க நடுவில் உள்ள பெரிய play பொத்தானை அழுத்துங்கள்.`,
  learn: "இது கற்றல் திரை. பாடத்தின் முக்கியக் கருத்துகள், ஒவ்வொன்றுக்கும் உதாரணம், பிறகு ஒரு கதை. கேளுங்கள், அல்லது மெதுவாகப் படியுங்கள்.",
  play: "இது விளையாட்டுத் திரை. ஒரு சிறு விளையாட்டு. இங்கே எதுவும் உண்மை அல்ல, எனவே எதுவும் உடையாது.",
  lab: "இது AI பயிற்சித் திரை. ஏதாவது type செய்யுங்கள் அல்லது உதாரணத்தைத் தொடுங்கள், AI பதில் சொல்லும். Password, நிறுவன code ஒட்டாதீர்கள்.",
  check: "இது வினாத் திரை. ஒவ்வொரு கேள்விக்கும் ஒரு பதிலைத் தொட்டு, கடைசியில் சரிபார்க்கும் பொத்தானை அழுத்துங்கள்.",
  locked: "படம் இலவச முன்னோட்டம். பாடத்தின் மீதி முழுப் பாடநெறியில் திறக்கும்.",
  chapter: "இது பயிற்சிப் பகுதி. வினா இல்லை. கேளுங்கள், அட்டைகளைப் படியுங்கள், கடைசியில் பொத்தானை அழுத்துங்கள்.",
  certificate: "இது சான்றிதழ் திரை. நீங்கள் முடித்ததும், சான்றிதழுக்கு முன் மீதி உள்ளதும் காட்டுகிறது.",
  library: "இந்தத் திரையில் AI app-இல் நகலெடுக்கத் தயாரான செய்திகள் உள்ளன.",
  playbook: "இது உங்கள் குறிப்பேடு. பாடங்களில் எழுதும் பதில்கள் இந்தச் சாதனத்தில் இங்கே இருக்கும்."
 },
 landing: {
  metaTitle: "Advanced Java: JVM, Concurrency, Design நேர்காணல் கேள்விகள், ₹99 | Aadhirai Innovations",
  metaDesc: "Java உயர்நிலை: JVM நினைவகம், garbage collection, thread, lock, executor, deadlock, module, design pattern, JDBC, performance, கடின நேர்காணல் கேள்விகளுடன். ₹99 நான்கு Java பாடநெறிகளையும் திறக்கும்.",
  h1: "Senior கேள்விகளுக்குப் பதில் சொல்லுங்கள்.",
  lede: "நினைவகம், garbage collection, concurrency, வடிவமைப்பு, database; ஒவ்வொரு பாடத்திலும் கடின நேர்காணல் கேள்விகள். ஒரே முறை ₹99 நான்கு Java பாடநெறிகளையும் திறக்கும். எல்லாத் திரையையும் கேட்கலாம்.",
  trailer: "முன்னோட்டம் பார்",
  tryFree: "2 பாடம் இலவசமாக",
  noSignup: "முயல sign-up தேவையில்லை. பிடித்தால் மட்டும் பணம்.",
  fLessons: "சிறு பாடங்கள்",
  fLangV: "2",
  fLang: "மொழிகள்: English, தமிழ்",
  fAIV: "ஒலி",
  fAI: "எல்லாத் திரையிலும்",
  fCert: "சான்றிதழுடன்",
  trailerLines: [
   "இரு thread, ஒவ்வொன்றும் ஆயிரம் முறை ஒன்று கூட்டுகின்றன.",
   "விடை இரண்டாயிரம் அல்ல.",
   "நினைவகம், garbage collection, thread, வடிவமைப்பு, database: எளிய சொற்களில்.",
   "ஒவ்வொரு பாடத்திலும் கடின நேர்காணல் கேள்விகள், தொடர் கேள்வி கேட்கும் AI.",
   "Java உயர்நிலை. பிறர் பயன்படுத்துவதை நீங்கள் விளக்குங்கள்."
  ],
  outH: "இந்தப் பாடநெறிக்குப் பிறகு",
  out: [
   ["JVM நினைவகம், GC விளக்கலாம்", "Leak கண்டுபிடிக்கலாம்."],
   ["Thread safe code", "Race கண்டறியலாம்."],
   ["Executor, future", "பிழை கையாளலுடன்."],
   ["Deadlock தவிர்த்தல்", "Lock வரிசையால்."],
   ["வடிவமைப்பு விவாதம்", "Pattern, SOLID."],
   ["Database பாதுகாப்பாக", "Transaction, injection இன்றி."]
  ],
  whoH: "யாருக்கு இது?",
  who: [
   "Java இடைநிலை கற்றவர்கள்",
   "சிறிது அனுபவமுள்ள developer-கள்",
   "Product நிறுவன நேர்காணலுக்குத் தயாராவோர்",
   "Backend developer-கள்",
   "Development-க்கு மாறும் tester-கள்",
   "Production பிழை தேடுவோர்"
  ],
  howH: "ஒவ்வொரு பாடமும் எப்படி",
  how: [
   ["பார்", "ஒரு நிமிடப் படம்."],
   ["கற்று", "கருத்துகள், கதை, நேர்காணல் கேள்விகள்."],
   ["ஆடு", "உண்மையான code பற்றிய சிறு விளையாட்டு."],
   ["AI-யுடன் பயிற்சி", "உண்மையான AI-யுடன்."],
   ["வினா", "10 கடினக் கேள்வி. 9 சரியானால் தேர்ச்சி."]
  ],
  sylH: n => `${n} சிறு பாடங்கள்`,
  free: "இலவசம்",
  ruleH: "நினைவில் வைக்க ஒரே விதி",
  rule: [
   ["படி", "Code-ஐ மெதுவாகப் படியுங்கள்.", "\"ஒவ்வொன்றின் type என்ன?\""],
   ["ஓட்டு", "ஊகித்து, பிறகு ஓட்டுங்கள்.", "\"3 வரும், 3.5 அல்ல.\""],
   ["விளக்கு", "ஏன் என்று சத்தமாகச் சொல்லுங்கள்.", "\"முழு எண் வகுத்தல் மீதியை விடும்.\""]
  ],
  certH: "பெருமைப்படக்கூடிய சான்றிதழ்",
  certP: "எல்லாப் பாடங்களையும் முடித்தால் Aadhirai Innovations வழங்கும், உங்கள் பெயருள்ள சான்றிதழ். LinkedIn-இல் சேர்க்கலாம். ஒவ்வொன்றுக்கும் தனிப் பக்கம் உண்டு, யாரும் சரிபார்க்கலாம்.",
  certF: ["உங்கள் பெயர், சான்றிதழ் எண், தேதி, முத்திரை, கையொப்பம்", "QR குறியீடு: scan செய்து யாரும் சரிபார்க்கலாம்", "LinkedIn, WhatsApp, Instagram-இல் பகிரலாம்"],
  friendH: "Friend எப்போதும் உடன்",
  friendP: "Friend உங்கள் கேள்விகளுக்கு எளிய சொற்களில், ஆங்கிலம் அல்லது தமிழில் பதில் சொல்லும். Listen பொத்தான் எல்லாத் திரையையும் வாசிக்கும்.",
  priceH: "ஒரே விலை. நான்கு Java பாடநெறிகள்.",
  oneTime: "1 வருடத்துக்கு",
  pAll: n => `இங்குள்ள ${n} பாடங்களும், மற்ற மூன்று Java பாடநெறிகளும்`,
  plus: [
   "எல்லாத் திரையிலும் ஒலி",
   "விளக்கத்துடன் நேர்காணல் கேள்விகள்",
   "உண்மையான AI-யுடன் பயிற்சி",
   "எப்போதும் Friend உதவி",
   "ஒவ்வொரு பாடநெறிக்கும் சரிபார்க்கக்கூடிய சான்றிதழ்"
  ],
  getPlus: "₹99-க்கு Plus பெறு",
  openCourse: "உங்கள் பாடநெறியைத் திற",
  safePay: "Razorpay மூலம் பாதுகாப்பான கட்டணம்: UPI, card, net banking. தானாகப் புதுப்பிக்காது. Code அல்லது பணம் கேட்டு நாங்கள் ஒருபோதும் அழைக்க மாட்டோம்.",
  freeT: "இலவசம்",
  freeL: ["பாடம் 1, JVM நினைவகம், பாடம் 5, Executor, CompletableFuture", "எல்லாப் பாடங்களின் முன்னோட்டப் படங்கள்", "தினமும் சில AI முயற்சிகள்"],
  startFree: "இலவசமாகத் தொடங்கு",
  navAll: "எல்லாப் பாடநெறிகள்",
  navLessons: "பாடங்கள்",
  navPrice: "விலை",
  faqH: "கேள்விகள்",
  faq: [
   [
    "இதன் பிறகு எந்த Java நேர்காணலிலும் தேர்வாவேனா?",
    "எந்தப் பாடநெறியும் அப்படி உறுதி தர முடியாது. நேர்காணலின் அடித்தளக் கருத்துகளும் நிறைய பயிற்சிக் கேள்விகளும் தருகிறோம். Coding பயிற்சி உங்கள் பங்கு."
   ],
   ["முன்பே என்ன தெரிய வேண்டும்?", "Collection, generics, lambda, exception. புதிது என்றால் Java இடைநிலை முதலில்; அதே கட்டணம் அதையும் திறக்கும்."],
   ["வினா எவ்வளவு கடினம்?", "ஒவ்வொரு பாடத்திலும் 10 நேர்காணல் பாணிக் கேள்விகள்; 9 சரியாக வேண்டும். எத்தனை முறையும் முயலலாம்."],
   [
    "Oracle தேர்வுக்கு உதவுமா?",
    "நான்கு பாடநெறிகளும் Oracle-இன் Java SE 21 Developer Professional (1Z0-830) தேர்வின் பல தலைப்புகளை உள்ளடக்குகின்றன. அதிகாரப்பூர்வமானவை அல்ல; பயிற்சித் தேர்வுகளுக்கும் Oracle-இன் தலைப்புப் பட்டியலுக்கும் மாற்று அல்ல."
   ],
   ["மற்ற Java பாடநெறிகள் சேருமா?", "ஆம். ஒரே முறை ₹99 நான்கையும் ஒரு வருடம் திறக்கும்."],
   ["இது Oracle சான்றிதழா?", "இல்லை. இது Aadhirai Innovations-இன் பாடநெறிச் சான்றிதழ். Java, Oracle-இன் வர்த்தகக் குறி. Oracle-உடன் தொடர்பு இல்லை."]
  ],
  homeTitle: "Java உயர்நிலை: JVM, concurrency, வடிவமைப்பு",
  homeLine: "நினைவகம், garbage collection, thread, lock, deadlock, module, design pattern, database, senior நேர்காணல் கேள்விகளுடன்.",
  hours: "ஏறத்தாழ 3 மணி நேரம்",
  level: "Java நன்கு தெரிந்தவர்"
 }
};
