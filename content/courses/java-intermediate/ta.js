// ta words of the java-intermediate course. Same shape as java-basics. Rules: docs/COURSE_TEMPLATE.md
module.exports = {
 title: "Java இடைநிலை",
 subtitle: "Collection, generics, stream: நேர்காணல் கேட்கும் விதத்தில்",
 stages: ["Collection-கள்", "நவீன நடை", "தகவல், கோப்பு, நேரம்"],
 lessons: [
  {
   id: 1,
   title: "equals, hashCode",
   line: "இரு object-கள் ஒரே மாதிரி. Java ஒப்புக்கொள்ளுமா?",
   intro: "ஒரு மாணவரை set-இல் வைக்கிறீர்கள், பிறகு அதே மாணவரைத் தேடுகிறீர்கள். Java \"இல்லை\" என்கிறது. காரணம் Java நேர்காணலில் அதிகம் கேட்கப்படும் ஜோடி.",
   frames: [
    { cap: "இயல்பாக equals கேட்பது: அதே object-ஆ?", v: [["cards", [["new Point(1,2)", "முதல் object"], ["new Point(1,2)", "இரண்டாவது, சமம் அல்ல", "bad"]]]] },
    { cap: "இரண்டும் ஒன்று என்பது எப்போது என்று சொல்ல equals-ஐ override செய்யுங்கள்.", v: [["cards", [["equals", "அதே x, அதே y", "good"]]]] },
    {
     cap: "பிறகு hashCode-உம். சமமான object-கள் சமமான எண் தர வேண்டும்.",
     v: [["cards", [["a.equals(b)", "true"], ["hashCode", "ஒன்றாக இருக்க வேண்டும்", "good"]]]]
    },
    { cap: "HashSet முதலில் hashCode-ஆல் தேடி, பிறகு equals-ஐக் கேட்கும்.", v: [["chat", [["user", "set.contains(new Point(1,2))"], ["model", "true", "good"]]]] },
    { cap: "record இரண்டையும் தானே எழுதித் தரும்.", v: [["cards", [["record Point(int x, int y)", "equals, hashCode தயார்", "good"]]]] }
   ],
   outro: "இரண்டையும் override செய்யுங்கள், அல்லது எதையும் வேண்டாம். இரண்டிலும் அதே field-கள்.",
   see: "ஒரே மாதிரி இரு object, override செய்த equals, ஒத்த hash, set தேடல், record ஆகியவற்றைப் படம் காட்டுகிறது.",
   points: [
    ["ஒப்பந்தம்.", "சமமான object-களுக்கு ஒரே hash. சமமில்லாதவையும் ஒரே hash பெறலாம்: collision.", "ஒரே வீடு என்றால் ஒரே pin code. ஒரு pin code-இல் பல வீடுகள்."],
    [
     "equals Object ஏற்கிறது.",
     "public boolean equals(Object o). உங்கள் class type என்றால் அது overload; collection அதை அழைக்காது.",
     "தவறான பூட்டுக்கு வெட்டிய சாவி."
    ],
    ["Objects உதவிகள்.", "Objects.equals(a, b) null-ஐக் கையாளும். Objects.hash(x, y) field-களைக் கலக்கும்.", "வீட்டில் செய்ததை விடப் பாதுகாப்பான ஆயத்தக் கருவி."],
    ["Map-இன் key-ஐ மாற்றாதீர்கள்.", "hashCode பயன்படுத்தும் field மாறினால் map தவறான bucket-இல் தேடும்.", "கடிதம் பிரித்த பிறகு முகவரி மாற்றுவது."]
   ],
   story: [
    "2011",
    "எல்லா key-உம் ஒரே bucket-இல்",
    "2011 இறுதியில், ஒரே hash தரும்படி தேர்ந்த ஆயிரக்கணக்கான பெயர்களை அனுப்பி, Java உட்பட பல web platform-களை மிக மெதுவாக்க முடியும் என ஆய்வாளர்கள் காட்டினர். பிறகு Java 8, நெரிசலான HashMap bucket-ஐச் சமநிலை tree ஆக்கும் வசதி சேர்த்தது."
   ],
   idea: "சமமான object, சமமான hash. எப்போதும்.",
   more: [
    "நேர்காணல் கேள்வி: \"equals மட்டும் override செய்து hashCode செய்யாவிட்டால்?\" சமமான இரு object வேறு bucket-இல் விழலாம். HashSet இரண்டையும் வைக்கலாம், get null தரலாம்.",
    "நேர்காணல் கேள்வி: \"hashCode எப்போதும் 1 தரலாமா?\" அனுமதி உண்டு, ஆனால் மிக மெதுவாகும்."
   ],
   case: {
    year: "கற்பனைச் சூழல்",
    title: "ஒரே வாடிக்கையாளர் இருமுறை",
    body: "நகல் நீக்க HashSet பயன்படுத்திய பட்டியலில் ஒரே வாடிக்கையாளர் இருமுறை வந்தார். equals இருந்தது, hashCode இல்லை. சேர்த்ததும் சரியானது.",
    lesson: "இரண்டையும் சேர்த்து எழுதுங்கள், அல்லது record-இடம் விடுங்கள்."
   },
   play: {
    k: "sort",
    title: "ஒப்பந்தம் காக்கப்பட்டதா?",
    how: "equals, hashCode ஒப்பந்தம் இதை அனுமதிக்குமா?",
    choices: ["அனுமதி", "மீறல்"],
    tones: ["tl-g", "tl-r"],
    items: [
     ["சமமில்லாத இரு object-க்கு ஒரே hash", 0, "Collision. அனுமதி."],
     ["சமமான இரு object-க்கு வேறு hash", 1, "Hash collection-கள் உடையும்."],
     ["hashCode எப்போதும் 42", 0, "சரி, ஆனால் மெதுவு."],
     ["a.equals(b) true, b.equals(a) false", 1, "equals சமச்சீராக இருக்க வேண்டும்."],
     ["x.equals(null) false தருகிறது", 0, "அப்படித்தான் இருக்க வேண்டும்."],
     ["equals random எண் பயன்படுத்துகிறது", 1, "அது நிலையாக இருக்க வேண்டும்."]
    ]
   },
   lab: {
    k: "ask",
    title: "என் equals-ஐச் சரிபார்",
    how: "ஒரு சிறு class ஒட்டுங்கள். equals, hashCode-இல் என்ன தவறு என்று AI காட்டும்.",
    label: "என் class",
    btn: "கேள்",
    examples: [
     ["விடுபட்டது", "class P { int x; public boolean equals(Object o){ return ((P)o).x == x; } }"],
     ["Overload", "class P { int x; boolean equals(P o){ return o.x == x; } }"],
     ["கேள்வி", "Quiz me on the equals contract"]
    ]
   },
   kitT: ["நேர்காணல் பயிற்சி", "Output-ஐ ஊகி"],
   project: {
    title: "என் இரு method",
    brief: "Book class-க்கு equals, hashCode எழுதுங்கள்.",
    fields: [
     ["a", "எந்த field-கள் இரு புத்தகத்தைச் சமமாக்கும்?", "எ.கா. ISBN மட்டும்", 1],
     ["b", "hashCode இல்லாவிட்டால் என்ன உடையும்?", "எ.கா. HashSet இரு பிரதியையும் வைக்கலாம்", 1]
    ]
   }
  },
  {
   id: 2,
   title: "List, Set, Queue, Map",
   line: "சரியான பெட்டியைத் தேர்ந்தால் code எளிது.",
   intro: "வரிசையாகப் பெயர்கள், நகலில்லாப் பெயர்கள், வரிசையில் நிற்பவர்கள், roll number-ஆல் மதிப்பெண். நான்கு தேவை, நான்கு குடும்பம்.",
   frames: [
    {
     cap: "List வரிசையைக் காக்கும், நகலை அனுமதிக்கும்.",
     v: [["cards", [["ArrayList", "index மூலம் வேகமாகப் படிக்கும்"], ["LinkedList", "ஒன்றிலிருந்து அடுத்ததற்கு இணைப்பு"]]]]
    },
    { cap: "Set-இல் நகல் இல்லை.", v: [["cards", [["HashSet", "வரிசை உறுதி இல்லை"], ["TreeSet", "வரிசைப்படுத்தியது"]]]] },
    { cap: "Queue, Deque முனைகளிலிருந்து தரும்.", v: [["cards", [["ArrayDeque", "queue-உம் stack-உம்", "good"]]]] },
    { cap: "Map key மூலம் மதிப்பைக் கண்டுபிடிக்கும்.", v: [["cards", [["101", "Anu"], ["102", "Bala"]]]] },
    { cap: "List.of மாற்ற முடியாத list தரும்.", v: [["chat", [["user", "List.of(1,2).add(3)"], ["model", "UnsupportedOperationException", "bad"]]]] }
   ],
   outro: "மூன்று கேள்வி: வரிசையா? நகலா? key-ஆல் தேடவா? விடை collection-ஐச் சொல்லும்.",
   see: "List, set, queue, roll number map, மாற மறுக்கும் list ஆகியவற்றைப் படம் காட்டுகிறது.",
   points: [
    [
     "ArrayList வழக்கமான தேர்வு.",
     "Index-ஆல் படிப்பது O(1). முடிவில் சேர்ப்பது சராசரி O(1). முன்னால் செருகினால் எல்லாம் நகரும்.",
     "வரிசை நாற்காலிகள்: சுட்டுவது எளிது, நடுவில் நுழைப்பது கடினம்."
    ],
    ["HashMap, LinkedHashMap, TreeMap.", "வரிசை இல்லை, சேர்த்த வரிசை, key வரிசை.", "கோப்புக் குவியல், diary, அகராதி."],
    ["Loop-இல் நீக்குதல்.", "for-each-க்குள் நீக்கினால் ConcurrentModificationException. removeIf அல்லது Iterator.", "எண்ணும்போது நாற்காலியை இழுப்பது."],
    ["List.remove இரு வடிவம்.", "remove(int) இடத்தால், remove(Object) மதிப்பால்.", "2-ஆம் இருக்கையா, 2 என்ற நபரா."]
   ],
   story: [
    "1998",
    "Collection குடும்பம் வருகிறது",
    "1998 டிசம்பரில் வந்த Java 1.2, List, Set, Map போன்ற பொது interface-களுடன் Collections Framework-ஐக் கொண்டுவந்தது. அதற்கு முன் பெரும்பாலும் Vector, Hashtable. அவை பழைய code-க்காக இன்னும் உள்ளன."
   ],
   idea: "Interface-ஐ நோக்கி எழுது: List, Set, Map.",
   more: [
    "நேர்காணல் கேள்வி: \"ArrayList-ஆ LinkedList-ஆ?\" பெரும்பாலும் ArrayList, அடுத்தடுத்த நினைவகம் வேகம். LinkedList ஓர் இடத்தை அடைய நடக்க வேண்டும் என்று விளக்குங்கள்.",
    "நேர்காணல் கேள்வி: \"HashMap null ஏற்குமா?\" ஒரு null key, பல null value. Hashtable, ConcurrentHashMap ஏற்காது."
   ],
   case: {
    year: "கற்பனைச் சூழல்",
    title: "மெதுவான வருகைப் பதிவு",
    body: "50,000 பெயர்கள் உள்ள list-இல் ஒவ்வொரு மாணவரையும் contains-ஆல் தேடிய நிரல் நிமிடங்கள் எடுத்தது. HashSet ஆக்கியதும் ஒரு நொடிக்குள் முடிந்தது.",
    lesson: "அடிக்கடி மதிப்பால் தேடுகிறீர்களா? set அல்லது map."
   },
   play: {
    k: "sort",
    title: "எந்தக் குடும்பம்?",
    how: "தேவைக்கு எது பொருந்தும்?",
    choices: ["List", "Set", "Map"],
    tones: ["tl-g", "tl-y", "tl-r"],
    items: [
     ["சேர்த்த வரிசையில் பாடல்கள், நகல் உண்டு", 0, "வரிசையும் நகலும்: List."],
     ["தனித்த email முகவரிகள்", 1, "நகல் இல்லை: Set."],
     ["Roll number-ஆல் மதிப்பெண்", 2, "Key → value: Map."],
     ["சமையல் படிகள்", 0, "வரிசை முக்கியம்."],
     ["ஏற்கனவே பார்த்த சொற்கள்", 1, "உள்ளதா இல்லையா மட்டும்."],
     ["ஒவ்வொரு சொல்லின் எண்ணிக்கை", 2, "சொல் → எண்."]
    ]
   },
   lab: {
    k: "ask",
    title: "எந்த collection?",
    how: "தேவையைச் சொல்லுங்கள். AI ஒரு collection-ஐயும் அதன் செலவையும் சொல்லும்.",
    label: "என் தேவை",
    btn: "கேள்",
    examples: [["வரிசை", "Customers served in the order they came"], ["தரவரிசை", "Scores that must stay sorted"], ["Cache", "Find a product fast by its code"]]
   },
   kitT: ["நேர்காணல் பயிற்சி", "Output-ஐ ஊகி"],
   project: {
    title: "என் தேர்வுகள்",
    brief: "நூலக app-இன் collection-களை வடிவமைக்கவும்.",
    fields: [
     ["a", "மூன்று பொருள், அவற்றின் collection", "எ.கா. ISBN → Book Map, காத்திருப்பவர் Deque", 1],
     ["b", "செலவு அடிப்படையில் ஒரு காரணம்", "எ.கா. map தேடல் சராசரி O(1)", 1]
    ]
   }
  },
  {
   id: 3,
   title: "HashMap உள்ளே, sorting",
   line: "get எப்படி இவ்வளவு வேகமாகக் கண்டுபிடிக்கிறது?",
   intro: "பத்து லட்சம் entry உள்ள map உடனே பதில் தருகிறது. உள்ளே என்ன என்று நேர்காணலில் கேட்பார்கள்.",
   frames: [
    { cap: "HashMap bucket-களின் array வைத்திருக்கிறது.", v: [["cards", [["[0]", ""], ["[1]", "Anu"], ["[2]", ""]]]] },
    { cap: "Key-இன் hash bucket-ஐத் தேர்ந்தெடுக்கிறது.", v: [["chat", [["user", "put(\"Anu\", 90)"], ["model", "hashCode-ஆல் bucket தேர்வு", "good"]]]] },
    { cap: "ஒரே bucket-இல் இரு key சேர்ந்திருக்கும்; equals பிரித்தறியும்.", v: [["cards", [["bucket 1", "Anu, then Ravi"]]]] },
    { cap: "முக்கால் நிரம்பியதும் table இரட்டிப்பாகும்.", v: [["cards", [["16 buckets", "load factor 0.75"], ["32 buckets", "விரிந்த பின்", "good"]]]] },
    { cap: "வரிசைக்கு: class-க்குள் Comparable, வெளியே Comparator.", v: [["cards", [["compareTo", "இயல்பு வரிசை"], ["Comparator", "விரும்பும் வரிசை"]]]] }
   ],
   outro: "Hash bucket-ஐத் தேரும், equals key-ஐக் காணும், resize bucket-ஐச் சிறியதாக்கும்.",
   see: "Bucket array, hash-ஆல் வைத்த key, ஒரே bucket-இல் இரு key, இரட்டிப்பாகும் table, இரு sort வழிகள் ஆகியவற்றைப் படம் காட்டுகிறது.",
   points: [
    ["இயல்பு அளவுகள்.", "16 bucket, load factor 0.75. அளவு எப்போதும் 2-இன் அடுக்கு.", "16-இல் 12 locker நிரம்பினால் பெரிய சுவர்."],
    ["நீண்ட சங்கிலி tree ஆகும்.", "ஒரு bucket-இல் 8 அல்லது அதிகம், table குறைந்தது 64 என்றால் tree.", "நீண்ட வரிசை வரிசைப்படுத்திய அட்டவணையாகிறது."],
    ["Comparable, Comparator.", "compareTo ஒரே இயல்பு வரிசை. Comparator.comparing(Student::marks) .reversed() மற்றவை.", "பிறந்த வரிசை, அல்லது இன்றைய உயர வரிசை."],
    ["ஒப்பிடக் கழிக்காதீர்கள்.", "a - b overflow ஆகலாம். Integer.compare(a, b).", "குட்டை அளவுகோல் தவறான விடை."]
   ],
   story: [
    "2015",
    "நிரூபணத்தால் கண்ட sorting பிழை",
    "2015-இல், ஒரு verification கருவியால் TimSort சரி என நிரூபிக்க முயன்ற ஆய்வாளர்கள், Java உட்பட பல இடங்களில் பயன்படும் அது array index பிழையுடன் தோற்கக்கூடிய ஒரு நிலையைக் கண்டனர். அதற்கு மிகப் பெரிய, தனியாகக் கட்டிய உள்ளீடு தேவை. சரிசெய்யப்பட்டது. புகழ்பெற்ற library code-உம் குறை மறைக்கலாம்."
   ],
   idea: "சராசரிச் செலவை அறி, எப்போது மோசமாகும் என்றும் அறி.",
   more: [
    "நேர்காணல் கேள்வி: \"put-ஐ விளக்குங்கள்.\" hash கணக்கிடு, index தேர்ந்தெடு, bucket-இல் equals-ஆல் தேடு, மாற்று அல்லது சேர், எல்லை தாண்டினால் resize.",
    "நேர்காணல் கேள்வி: \"HashMap thread safe-ஆ?\" இல்லை. Thread-கள் பகிர்ந்தால் ConcurrentHashMap."
   ],
   case: {
    year: "கற்பனைச் சூழல்",
    title: "முதல் பத்து மாணவர்",
    body: "ஃபரா-வுக்கு அதிக மதிப்பெண் முதலில், பிறகு பெயர் வேண்டும். ஒரே வரி செய்தது: marks-ஆல் ஒப்பிடு, reversed, பிறகு பெயர். 30 வரி கைவேலை sort நீக்கப்பட்டது.",
    lesson: "Loop எழுதாமல் comparator-களை இணையுங்கள்."
   },
   play: {
    k: "order",
    title: "put என்ன செய்கிறது",
    how: "put-இன் படிகளை வரிசையாகத் தொடுங்கள்.",
    items: [
     ["Key-இன் hashCode எடு", "தொடக்க எண்."],
     ["Bit-களைக் கலந்து bucket index தேர்ந்தெடு", "Key-களைச் சீராகப் பரப்பும்."],
     ["அந்த bucket-இல் equals-ஆல் தேடு", "Key ஏற்கனவே உண்டா?"],
     ["மதிப்பை மாற்று, அல்லது புது entry சேர்", "ஒரு key, ஒரு value."],
     ["எல்லை தாண்டினால் resize", "Bucket-கள் சிறியதாக இருக்கும்."]
    ],
    done: "இந்த ஐந்தைச் சொன்னால் பிடித்த கேள்விக்குப் பதில் சொன்னீர்கள்."
   },
   lab: {
    k: "ask",
    title: "Sorting பயிற்சி",
    how: "எப்படி sort வேண்டும் என்று சொல்லுங்கள். முதலில் comparator முயன்று, பிறகு கேளுங்கள்.",
    label: "என் sort",
    btn: "கேள்",
    examples: [
     ["இரு key", "Sort employees by salary descending, then by name"],
     ["Null-கள்", "Sort strings with some nulls last"],
     ["உள்ளமைப்பு", "Why must HashMap size be a power of two?"]
    ]
   },
   kitT: ["நேர்காணல் பயிற்சி", "Output-ஐ ஊகி"],
   project: {
    title: "put விளக்கம்",
    brief: "HashMap-ஐ நண்பருக்கு விளக்குங்கள்.",
    fields: [
     ["a", "put, get உங்கள் சொற்களில்", "எ.கா. hash bucket தேரும், equals key காணும்", 1],
     ["b", "நீங்கள் எழுதும் ஒரு comparator", "எ.கா. comparing(Book::title)", 1]
    ]
   }
  },
  {
   id: 4,
   title: "Generics",
   line: "தவறான type-ஐ ஓடும்போது அல்ல, compile-இலேயே பிடியுங்கள்.",
   intro: "பெயர்ப் பட்டியலில் யாரோ எண் சேர்க்கிறார். Generics இல்லையென்றால் தாமதமாகத் தெரியும். இருந்தால் compile-ஏ ஆகாது.",
   frames: [
    { cap: "List<String> எழுத்து மட்டுமே வைக்கும்.", v: [["chat", [["user", "names.add(5)"], ["model", "compile பிழை", "bad"]]]] },
    { cap: "Generic class எந்த type-உடனும் பாதுகாப்பாக வேலை செய்யும்.", v: [["cards", [["Box<T>", "T-ஐ அழைப்பவர் தேர்வார்"]]]] },
    { cap: "Bounded type-க்கு ஒரு திறன் தேவை.", v: [["cards", [["<T extends Number>", "எண்கள் மட்டும்"]]]] },
    { cap: "Wildcard: படிக்க extends, எழுத super.", v: [["cards", [["List<? extends Number>", "எண்களைப் படி"], ["List<? super Integer>", "integer சேர்"]]]] },
    { cap: "ஓடும்போது type argument அழிக்கப்படுகிறது.", v: [["cards", [["List<String>", "ஓடும்போது வெறும் List"]]]] }
   ],
   outro: "Generics என்பது compiler சரிபார்க்கும் வாக்குறுதி. PECS: producer extends, consumer super.",
   see: "Compile பிழை, generic box, bounded type, இரு wildcard, type erasure ஆகியவற்றைப் படம் காட்டுகிறது.",
   points: [
    ["List<Integer> என்பது List<Number> அல்ல.", "இல்லையெனில் Integer பட்டியலில் Double சேர்க்கப்படலாம்.", "ஆப்பிள் பெட்டியில் வாழைப்பழம் போட முடியாது."],
    ["PECS.", "List உங்களுக்கு மதிப்பு தந்தால் extends. வாங்கினால் super.", "கடையில் எடு, தொட்டியில் போடு."],
    [
     "Type erasure.",
     "new T() இல்லை, instanceof List<String> இல்லை, generic array நேராக இல்லை, primitive type argument இல்லை.",
     "பார்சல் சோதித்ததும் அடையாளச் சீட்டு நீக்கப்படுகிறது."
    ],
    ["Raw type வேண்டாம்.", "<> இல்லாத List சோதனைகளை அணைத்து, பிழையை ஓடும் நேரத்துக்கு நகர்த்தும்.", "இயந்திரத்தின் காப்பை நீக்குவது."]
   ],
   story: [
    "2004",
    "Java 5-இல் generics",
    "2004-இல் Java 5 உடன் generics வந்தது. பழைய நிரல்கள் ஓட, வடிவமைத்தவர்கள் erasure தேர்ந்தனர்: compiler type-ஐச் சரிபார்த்து பிறகு நீக்கும். நேர்காணலில் கேட்கும் விசித்திர விதிகள் பல அதிலிருந்தே."
   ],
   idea: "பிழையை உங்களுக்காக compiler கண்டுபிடிக்கட்டும்.",
   more: [
    "நேர்காணல் கேள்வி: \"Type erasure என்றால்?\" Compiler type parameter-ஐ அதன் bound ஆக (பொதுவாக Object) மாற்றி cast சேர்க்கும். அதனால் List<String>, List<Integer> ஒரே class.",
    "நேர்காணல் கேள்வி: \"print(List<String>), print(List<Integer>) overload செய்யலாமா?\" இல்லை, இரண்டும் print(List) ஆகும்."
   ],
   case: {
    year: "கற்பனைச் சூழல்",
    title: "ஒரு வாரம் கழித்து crash",
    body: "பழைய code-இல் raw list-இல் பெயர்களுக்கிடையே ஓர் எண் சேர்ந்தது. ஒரு வாரம் கழித்து வேறு கோப்பில் ClassCastException. <String> சேர்த்ததும் தவறான வரி உடனே தெரிந்தது.",
    lesson: "Raw type பிழையைக் காரணத்திலிருந்து வெகுதூரம் நகர்த்தும்."
   },
   play: {
    k: "sort",
    title: "Compile ஆகுமா?",
    how: "Compiler ஏற்குமா?",
    choices: ["ஆகும்", "பிழை"],
    tones: ["tl-g", "tl-r"],
    items: [
     ["List<Number> a = new ArrayList<>(); a.add(1);", 0, "Integer ஒரு Number."],
     ["List<Number> a = new ArrayList<Integer>();", 1, "Generics covariant அல்ல."],
     ["List<? extends Number> a = new ArrayList<Integer>();", 0, "Wildcard அனுமதிக்கிறது."],
     ["List<? extends Number>-இல் a.add(1)", 1, "உண்மை type தெரியாது."],
     ["List<int> a;", 1, "Primitive type argument இல்லை."],
     ["List<? super Integer> a = new ArrayList<Number>();", 0, "Number, Integer-இன் supertype."]
    ]
   },
   lab: {
    k: "ask",
    title: "Generic method",
    how: "எந்த type-க்கும் ஆன method-ஐ விவரியுங்கள். Signature எழுத AI உதவும்.",
    label: "அது செய்வது",
    btn: "கேள்",
    examples: [
     ["பெரியது", "Return the largest item of any comparable list"],
     ["நகல்", "Copy all items from one list into another"],
     ["ஏன்", "Why does List<Object> not accept a List<String>?"]
    ]
   },
   kitT: ["நேர்காணல் பயிற்சி", "Output-ஐ ஊகி"],
   project: {
    title: "என் generic box",
    brief: "ஒரு generic class அல்லது method வடிவமைக்கவும்.",
    fields: [
     ["a", "அதன் signature", "எ.கா. static <T extends Comparable<? super T>> T max(List<T> list)", 1],
     ["b", "இங்கே ஏன் generics?", "எ.கா. பல type-க்கு ஒரே method, முன்பே சோதனை", 1]
    ]
   }
  },
  {
   id: 5,
   title: "Lambda, functional interface",
   line: "நடத்தையை ஒரு மதிப்பு போல அனுப்புங்கள்.",
   intro: "பெயரால், பிறகு மதிப்பெண்ணால், பிறகு வயதால் sort. ஒவ்வொன்றுக்கும் புது class-ஆ? Lambda குறுக்கு வழி.",
   frames: [
    { cap: "Functional interface-க்கு ஒரே abstract method.", v: [["cards", [["interface Check", "boolean test(int x)"]]]] },
    { cap: "Lambda என்பது அந்த method-இன் சுருக்க வடிவம்.", v: [["chat", [["user", "x -> x > 0"], ["model", "நேர்மறையா எனச் சோதிக்கும்", "good"]]]] },
    {
     cap: "ஆயத்தமானவை java.util.function-இல்.",
     v: [["cards", [["Predicate", "சோதனை: true, false"], ["Function", "மதிப்பை மாற்று"], ["Consumer", "பயன்படுத்து"], ["Supplier", "ஒன்று தா"]]]]
    },
    { cap: "Method reference இன்னும் சுருக்கம்.", v: [["cards", [["System.out::println", "x -> println(x) போலவே"]]]] },
    { cap: "உள்ளே பயன்படும் local variable மாறக் கூடாது.", v: [["chat", [["user", "int n=1; n++; () -> n"], ["model", "compile பிழை", "bad"]]]] }
   ],
   outro: "Lambda: உள்ளீடு, அம்பு, விளைவு. பொருளை interface தீர்மானிக்கும்.",
   see: "ஒரே method உள்ள interface, lambda, நான்கு ஆயத்த interface, method reference, நிராகரிக்கப்படும் மாறிய variable ஆகியவற்றைப் படம் காட்டுகிறது.",
   points: [
    ["அறிய வேண்டிய நான்கு.", "Predicate<T>, Function<T,R>, Consumer<T>, Supplier<T>.", "நீதிபதி, இயந்திரம், உண்பவர், தருபவர்."],
    ["Effectively final.", "Local variable மீண்டும் மதிப்பு பெறாவிட்டால் மட்டுமே lambda பயன்படுத்தலாம்.", "மதிப்பின் படம் எடுக்கிறது; அது அசையக் கூடாது."],
    ["this வேறு.", "Lambda-வில் this சூழ்ந்த object. Anonymous class-இல் அந்தப் புது class.", "தூதர் சொல்லும் \"நான்\" அனுப்பியவரைக் குறிக்கும்."],
    ["@FunctionalInterface.", "விருப்பம்; ஒரே abstract method என்பதை compiler சரிபார்க்கும்.", "சரிபார்க்கப்படும் அடையாளச் சீட்டு."]
   ],
   story: [
    "2014",
    "Java lambda கற்கிறது",
    "2014 மார்ச்சில் Java 8, lambda, stream, default method கொண்டுவந்தது. Default method, List போன்ற பழைய interface-கள் அவற்றை implement செய்த class-களை உடைக்காமல் புதிய method பெற உதவியது."
   ],
   idea: "Method-க்கு \"என்ன\" என்று கொடு, \"எப்படி\" அது பார்க்கட்டும்.",
   more: [
    "நேர்காணல் கேள்வி: \"Default method ஏன்?\" Implement செய்தவற்றை உடைக்காமல் forEach போன்ற method-களை interface-இல் சேர்க்க.",
    "நேர்காணல் கேள்வி: \"Lambda-வா anonymous class-ஆ?\" Lambda functional interface-க்கு மட்டும்; தனி this இல்லை, field வைக்க முடியாது."
   ],
   case: {
    year: "கற்பனைச் சூழல்",
    title: "நாற்பது வரி மூன்றானது",
    body: "ஒரு திரையில் ஐந்து sort வரிசைக்கு ஐந்து anonymous class. Comparator.comparing, method reference-ஆல் ஒவ்வொன்றும் ஒரு வரி. ஆறாவதுக்கு ஒரு நிமிடம்.",
    lesson: "பொருள் தெளிவாக இருக்கும் வரை சுருக்கம் நல்லது."
   },
   play: {
    k: "sort",
    title: "எந்த interface?",
    how: "எது பொருந்தும்?",
    choices: ["Predicate", "Function", "Supplier"],
    tones: ["tl-g", "tl-y", "tl-r"],
    items: [
     ["x -> x % 2 == 0", 0, "true அல்லது false."],
     ["name -> name.length()", 1, "String-ஐ எண்ணாக மாற்றுகிறது."],
     ["() -> new ArrayList<>()", 2, "எதுவும் வாங்காமல் மதிப்பு தருகிறது."],
     ["s -> s.isEmpty()", 0, "ஒரு சோதனை."],
     ["price -> price * 118 / 100", 1, "மதிப்பு உள்ளே, மதிப்பு வெளியே."],
     ["() -> LocalDate.now()", 2, "கேட்கும்போது மதிப்பு தருகிறது."]
    ]
   },
   lab: {
    k: "ask",
    title: "Lambda ஆக்கு",
    how: "ஒரு சிறு anonymous class ஒட்டுங்கள். நீங்களே lambda முயன்று, பிறகு கேளுங்கள்.",
    label: "என் code",
    btn: "கேள்",
    examples: [
     ["Sort", "new Comparator<String>(){ public int compare(String a, String b){ return a.length()-b.length(); } }"],
     ["Run", "new Runnable(){ public void run(){ System.out.println(\"hi\"); } }"],
     ["கேள்வி", "Quiz me on java.util.function"]
    ]
   },
   kitT: ["நேர்காணல் பயிற்சி", "Output-ஐ ஊகி"],
   project: {
    title: "என் lambda-கள்",
    brief: "கடை app-க்கு இரு lambda எழுதுங்கள்.",
    fields: [
     ["a", "இரு lambda, interface type-உடன்", "எ.கா. Predicate<Item> cheap = i -> i.price() < 100;", 1],
     ["b", "Effectively final என்றால் என்ன?", "எ.கா. மீண்டும் மதிப்பு வைக்கப்படாத local", 1]
    ]
   }
  },
  {
   id: 6,
   title: "Stream-கள்",
   line: "எப்படி loop செய்வது அல்ல, என்ன வேண்டும் என்று சொல்லுங்கள்.",
   intro: "10,000 order-களில் பணம் கட்டியவற்றின் மொத்தம் காண வேண்டும். Stream அந்த வாக்கியம் போலவே படிக்கும்.",
   frames: [
    {
     cap: "Stream ஒரு குழாய்: மூலம், படிகள், முடிவு.",
     v: [["cards", [["orders.stream()", "மூலம்"], ["filter, map", "நடுப் படிகள்"], ["sum, toList", "முடிவு"]]]]
    },
    { cap: "நடுப் படிகள் lazy. முடிவு இல்லாமல் எதுவும் ஓடாது.", v: [["chat", [["user", "stream.filter(...)"], ["model", "இன்னும் எதுவும் நடக்கவில்லை", "good"]]]] },
    { cap: "map ஒவ்வொன்றையும் மாற்றும். filter சிலவற்றை வைக்கும்.", v: [["cards", [["filter", "பணம் கட்டியவை"], ["map", "தொகையை எடு"]]]] },
    { cap: "Collector-கள் குழுவாக்கி எண்ணும்.", v: [["cards", [["groupingBy(city)", "ஊர் → பட்டியல்"]]]] },
    { cap: "ஒரு stream ஒரு முறை மட்டுமே.", v: [["chat", [["user", "s.count(); s.count();"], ["model", "IllegalStateException", "bad"]]]] }
   ],
   outro: "மூலம், படிகள், ஒரு முடிவு. முடிவு வரை lazy, ஒருமுறைப் பயன்பாடு.",
   see: "குழாய், lazy படி, filter, map, குழுவாக்கல், இருமுறை பயன்படுத்தப்படும் stream ஆகியவற்றைப் படம் காட்டுகிறது.",
   points: [
    [
     "Intermediate, terminal.",
     "filter, map, sorted, distinct நடுப் படிகள். collect, toList, reduce, count, forEach முடிக்கும்.",
     "பாதையில் நிலையங்கள் சேர்த்து, பிறகு இயக்குவது."
    ],
    ["map, flatMap.", "flatMap உள் பட்டியல்களை ஒரே stream ஆக்கும்.", "பல இனிப்புப் பெட்டிகளை ஒரு தட்டில் கொட்டுவது."],
    ["toMap கவனம்.", "இரு பொருளுக்கு ஒரே key என்றால் merge function இல்லாவிட்டால் IllegalStateException.", "ஒரே locker-ஐ இருவர் கோருவது."],
    ["Parallel இலவசம் அல்ல.", "parallel() பெரிய, சுதந்திரமான, CPU வேலைக்கு. பகிர்ந்த variable தவறான விடை தரும்.", "சிறு சமையலறையில் பத்து சமையல்காரர்."]
   ],
   story: [
    "2004",
    "பெரிய அளவில் map, reduce",
    "2004-இல் Google-இன் Jeffrey Dean, Sanjay Ghemawat, MapReduce-ஐ விவரித்தனர்: பல பதிவுகளில் map, பிறகு விளைவுகளை reduce, பல இயந்திரங்களில். Java stream அதே எளிய யோசனைகளை ஒரு நிரலுக்குள் பயன்படுத்துகிறது."
   ],
   idea: "நல்ல stream அது பதில் சொல்லும் கேள்வி போலப் படிக்கும்.",
   more: [
    "Coding கேள்வி: \"ஒவ்வொரு சொல்லையும் எண்ணு.\" words.stream() .collect(Collectors.groupingBy(w -> w, Collectors.counting()))",
    "Coding கேள்வி: \"இரண்டாவது அதிகச் சம்பளம்.\" சம்பளமாக map, distinct, தலைகீழ் sort, skip(1), findFirst. அது Optional தரும்; இல்லையென்றால் என்ன என்று சொல்லுங்கள்."
   ],
   case: {
    year: "கற்பனைச் சூழல்",
    title: "காணாமல் போன மொத்தம்",
    body: "ஓர் அறிக்கை parallel forEach-இல் array-இல் இருந்த சாதாரண variable-இல் கூட்டியது. ஒவ்வொரு ஓட்டத்திலும் மொத்தம் மாறியது. mapToLong, sum ஆக்கியதும் ஒவ்வொரு முறையும் ஒரே சரியான விடை.",
    lesson: "விளைவுகளை stream-ஏ சேர்க்கட்டும்."
   },
   play: {
    k: "sort",
    title: "நடுவா, முடிவா?",
    how: "Intermediate-ஆ terminal-ஆ?",
    choices: ["Intermediate", "Terminal"],
    tones: ["tl-g", "tl-y"],
    items: [
     ["filter", 0, "Stream திருப்பும்."],
     ["collect", 1, "விளைவு தரும்."],
     ["map", 0, "Stream திருப்பும்."],
     ["count", 1, "Stream-ஐ முடிக்கும்."],
     ["sorted", 0, "Stream திருப்பும்."],
     ["reduce", 1, "ஒரே மதிப்பாகச் சேர்க்கும்."]
    ]
   },
   lab: {
    k: "ask",
    title: "குழாயை எழுது",
    how: "கேள்வியைச் சொற்களில் சொல்லுங்கள். Stream முயன்று, பிறகு கேளுங்கள்.",
    label: "கேள்வி",
    btn: "கேள்",
    examples: [
     ["குழு", "Group students by class and count them"],
     ["உச்சம்", "Names of the three highest paid employees"],
     ["Flat", "All distinct words from a list of sentences"]
    ]
   },
   kitT: ["நேர்காணல் பயிற்சி", "Output-ஐ ஊகி"],
   project: {
    title: "மூன்று குழாய்",
    brief: "Order பட்டியலுக்கு stream எழுதுங்கள்.",
    fields: [
     ["a", "பணம் கட்டிய மொத்தம், ஊர்வாரி order", "எ.கா. orders.stream().filter(Order::paid) .mapToLong(Order::amount).sum()", 1],
     ["b", "Stream எப்போது வேண்டாம்?", "எ.கா. சாதாரண loop தெளிவாக இருக்கும்போது", 1]
    ]
   }
  },
  {
   id: 7,
   title: "Exception ஆழமாக, Optional",
   line: "பொருளுடன் தோல்வி; ஒன்றும் இல்லை என்றால் சொல்லுங்கள்.",
   intro: "Method-ஆல் பயனரைக் காண முடியவில்லை. null-ஆ, exception-ஆ, Optional-ஆ? நேர்காணல் உங்கள் காரணத்தைக் கேட்கும்.",
   frames: [
    { cap: "பொருள் சுமந்தால் சொந்த exception உருவாக்குங்கள்.", v: [["cards", [["class NoSeatException", "extends RuntimeException"]]]] },
    { cap: "Wrap செய்யும்போது cause-ஐ வையுங்கள்.", v: [["chat", [["user", "throw new AppException(\"save\", e)"], ["model", "மூல trace பாதுகாப்பு", "good"]]]] },
    { cap: "ஒரே catch-இல் பல type.", v: [["cards", [["catch (A | B e)", "ஒரே block"]]]] },
    { cap: "Optional சொல்வது: மதிப்பு இல்லாமலும் இருக்கலாம்.", v: [["cards", [["findById(7)", "Optional<User>"]]]] },
    { cap: "சோதிக்காமல் get அழைக்காதீர்கள்.", v: [["chat", [["user", "Optional.empty().get()"], ["model", "NoSuchElementException", "bad"]]]] }
   ],
   outro: "உண்மைச் சிக்கலுக்கு throw, காலி இயல்பானால் Optional, cause-ஐ ஒருபோதும் இழக்காதீர்கள்.",
   see: "சொந்த exception, wrap செய்த cause, multi catch, Optional, தவறான get ஆகியவற்றைப் படம் காட்டுகிறது.",
   points: [
    [
     "சொந்தமானது checked-ஆ unchecked-ஆ?",
     "அழைப்பவர் உண்மையில் மீள முடிந்தால் checked. Programming தவறு, விதி மீறல் unchecked.",
     "செயல்படக்கூடிய எச்சரிக்கை, அல்லது சரிசெய்ய வேண்டிய கோளாறு."
    ],
    ["orElse, orElseGet.", "orElse(x) எப்போதும் x கணக்கிடும். orElseGet(() -> x) காலி என்றால் மட்டும்.", "தேவையா என்று தெரியும் முன் உதிரிப் பொருள் வாங்குவது."],
    ["Optional எங்கே?", "Return type ஆக. Field, parameter-க்கு வேண்டாம்.", "பதில் உறை, வீட்டுப் பொருள் அல்ல."],
    ["Suppressed exception.", "ஒன்று பறக்கும்போது close தோற்றால் getSuppressed()-இல் இருக்கும்.", "முதல் புகாருடன் பின் செய்த இரண்டாவது."]
   ],
   story: [
    "2003",
    "Checked exception விவாதம்",
    "Java சில exception-களை compiler சரிபார்க்கச் செய்கிறது. 2003 பேட்டியில் C#-இன் தலைமை வடிவமைப்பாளர் Anders Hejlsberg, காலி catch, நீண்ட throws பட்டியல் பயத்தால் C# அப்படிச் செய்யவில்லை என்றார். Java-வில் விவாதம் தொடர்கிறது; அதனால் நேர்காணலில் உங்கள் கருத்து கேட்பார்கள்."
   ],
   idea: "பிழைச் செய்தி சரிசெய்பவருக்காக எழுதப்படுகிறது.",
   more: [
    "நேர்காணல் கேள்வி: \"final, finally, finalize?\" final சொல், finally block, finalize பழைய சுத்தம் செய்யும் method: deprecated, பயன்படுத்த வேண்டாம்.",
    "நேர்காணல் கேள்வி: \"ஒரு service-க்கு exception எப்படி?\" சிறு அடிப்படை type, பொருளுள்ள subtype, cause பாதுகாப்பு, விளிம்பில் ஒருமுறை log."
   ],
   case: {
    year: "கற்பனைச் சூழல்",
    title: "ஐந்து முறை log",
    body: "ஒவ்வொரு அடுக்கும் பிடித்து, log செய்து, மீண்டும் throw செய்தது. ஒரு தோல்வி ஐந்து trace-ஆல் log-ஐ நிரப்பி இன்னொரு தோல்வியை மறைத்தது. குழு விளிம்பில் ஒருமுறை log செய்ய முடிவெடுத்தது.",
    lesson: "கையாளு அல்லது அனுப்பு. ஒவ்வொரு படியிலும் இரண்டும் அல்ல."
   },
   play: {
    k: "sort",
    title: "Throw-வா Optional-ஆ?",
    how: "Method என்ன செய்ய வேண்டும்?",
    choices: ["Optional", "Exception"],
    tones: ["tl-g", "tl-r"],
    items: [
     ["யாரும் கிடைக்காமல் போகக்கூடிய தேடல்", 0, "காலி இயல்பான விளைவு."],
     ["withdraw-க்குக் கழித்தல் தொகை", 1, "விதி மீறல்."],
     ["சிலருக்கு இல்லாத நடுப் பெயர்", 0, "இல்லாமை இயல்பு."],
     ["Database செயலிழந்தது", 1, "தோல்வி, காலி விளைவு அல்ல."],
     ["காலியாக இருக்கக்கூடிய list-இன் முதல் பொருள்", 0, "இல்லாமலும் இருக்கலாம்."],
     ["தொடக்கத்தில் தேவையான config கோப்பு இல்லை", 1, "தெளிவான செய்தியுடன் நில்."]
    ]
   },
   lab: {
    k: "ask",
    title: "பிழைகளை வடிவமை",
    how: "ஒரு service-ஐ விவரியுங்கள். முதலில் உங்கள் exception-களைச் சொல்லி, பிறகு கேளுங்கள்.",
    label: "Service",
    btn: "கேள்",
    examples: [["Booking", "Seat booking with payment"], ["Upload", "File upload with a size limit"], ["Optional", "Show orElse against orElseGet"]]
   },
   kitT: ["நேர்காணல் பயிற்சி", "Output-ஐ ஊகி"],
   project: {
    title: "என் பிழை வடிவமைப்பு",
    brief: "Booking service-இன் பிழைகளை வடிவமைக்கவும்.",
    fields: [
     ["a", "இரு exception, எப்போது எறியப்படும்", "எ.கா. காட்சி நிரம்பினால் NoSeatException", 1],
     ["b", "Optional தரும் ஒரு method", "எ.கா. Optional<Booking> find(long id)", 1]
    ]
   }
  },
  {
   id: 8,
   title: "Record, enum, nested class",
   line: "குறைந்த code-இல் அதிகம் சொல்லுங்கள்.",
   intro: "தகவல் மட்டும் சுமக்கும் class-க்கு ஐம்பது வரி தேவைப்பட்டது. நிலையான தேர்வுகள் எண்களாக இருந்தன. இரண்டுக்கும் நல்ல வடிவம் உண்டு.",
   frames: [
    { cap: "Record என்பது தகவலுக்கான சிறு class.", v: [["cards", [["record Point(int x, int y)", "constructor, accessor, equals", "good"]]]] },
    { cap: "Accessor x(), getX() அல்ல.", v: [["chat", [["user", "p.x()"], ["model", "3", "good"]]]] },
    { cap: "Enum என்பது பெயருள்ள object-களின் நிலையான பட்டியல்.", v: [["cards", [["enum Day", "MON, TUE, WED"]]]] },
    { cap: "Enum-க்கு field, method இருக்கலாம்.", v: [["cards", [["GOLD(20)", "discount()"]]]] },
    {
     cap: "Static nested-க்கு வெளி object வேண்டாம். Inner class-க்கு வேண்டும்.",
     v: [["cards", [["static class Node", "தனித்து நிற்கும்"], ["class Item", "outer.this வைத்திருக்கும்"]]]]
    }
   ],
   outro: "தகவலுக்கு record, நிலையான தேர்வுக்கு enum, வெளி object தேவையில்லாவிட்டால் static nested.",
   see: "Record, accessor, enum, மதிப்புள்ள enum, இரு வகை nested class ஆகியவற்றைப் படம் காட்டுகிறது.",
   points: [
    ["Record மேலோட்ட immutable.", "Field-கள் final; உள்ளிருக்கும் list மாறலாம். Compact constructor-இல் நகலெடுங்கள்.", "திறந்த பை உள்ள மூடிய பெட்டி."],
    ["Record செய்ய முடியாதவை.", "Class extend செய்ய முடியாது, instance field சேர்க்க முடியாது. Interface implement செய்யலாம்.", "நிலையான கட்டங்கள் உள்ள படிவம்."],
    ["Enum-ஐ == ஆல் ஒப்பிடுங்கள்.", "ஒவ்வொரு constant-க்கும் ஒரே object. தவறான பெயருக்கு valueOf exception.", "ஒரே ஒரு திங்கள்."],
    ["ordinal() சேமிக்காதீர்கள்.", "Constant வரிசை மாறினால் எண் மாறும். பெயரைச் சேமியுங்கள்.", "புது வீடு வந்ததும் நகரும் கதவு எண்."]
   ],
   story: [
    "2020",
    "Record வருகிறது",
    "Record 2020-இல் Java 14-இல் preview ஆக வந்து, 2021-இல் Java 16-இல் நிரந்தரமானது. தகவல் மட்டும் வைக்கும் class-க்கு Java அதிக code கேட்கிறது என்ற நீண்ட கால புகாருக்கு அது பதில்."
   ],
   idea: "சலிப்பான பகுதிகளை மொழி எழுதட்டும்.",
   more: [
    "நேர்காணல் கேள்வி: \"Singleton எப்படி?\" ஒரு constant உள்ள enum: thread, serialization பாதுகாப்பு. Joshua Bloch-இன் Effective Java அறிவுரை.",
    "நேர்காணல் கேள்வி: \"Record-இல் சோதனை வைக்கலாமா?\" ஆம், compact constructor-இல்: record Age(int v) { Age { if (v < 0) throw ... } }"
   ],
   case: {
    year: "கற்பனைச் சூழல்",
    title: "Status 3",
    body: "ஓர் அமைப்பு order நிலையை எண்ணாகச் சேமித்தது. 3 என்பது அனுப்பப்பட்டது என யாரோ படித்தார்; உண்மையில் ரத்து. பெயருள்ள enum ஊகத்தை முடித்தது.",
    lesson: "நிலையான தேர்வுக்கு எண் அல்ல, பெயர்."
   },
   play: {
    k: "sort",
    title: "Record, enum, class?",
    how: "எது பொருந்தும்?",
    choices: ["Record", "Enum", "Class"],
    tones: ["tl-g", "tl-y", "tl-r"],
    items: [
     ["அட்சரேகை, தீர்க்கரேகை ஜோடி", 0, "வெறும் தகவல்."],
     ["ஏழு நாட்கள்", 1, "நிலையான தேர்வுகள்."],
     ["இருப்பு மாறும் வங்கிக் கணக்கு", 2, "மாறும் நிலை."],
     ["மூன்று மதிப்புள்ள API பதில்", 0, "தகவல் சுமப்பது."],
     ["சிறிய, நடு, பெரிய அளவுகள்", 1, "நிலையான தொகுப்பு."],
     ["Vehicle-இன் child class", 2, "Record class extend செய்யாது."]
    ]
   },
   lab: {
    k: "ask",
    title: "என் class-ஐச் சுருக்கு",
    how: "ஒரு data class ஒட்டுங்கள். Record முயன்று, பிறகு கேளுங்கள்.",
    label: "என் class",
    btn: "கேள்",
    examples: [
     ["Point", "final class Point { private final int x, y; /* constructor, getters, equals, hashCode */ }"],
     ["Status", "static final int NEW=0, PAID=1, SENT=2;"],
     ["கேள்வி", "Quiz me on records and enums"]
    ]
   },
   kitT: ["நேர்காணல் பயிற்சி", "Output-ஐ ஊகி"],
   project: {
    title: "என் type-கள்",
    brief: "உணவு order-ஐ வடிவமைக்கவும்.",
    fields: [
     ["a", "ஒரு record, ஒரு enum", "எ.கா. record Line(String dish, int qty); enum Status { NEW, PAID, SENT }", 1],
     ["b", "Record-ஐ எப்படி immutable ஆக வைப்பீர்கள்?", "எ.கா. compact constructor-இல் List.copyOf", 1]
    ]
   }
  },
  {
   id: 9,
   title: "தேதி, எண், மொழிகள்",
   line: "நேரம் தோற்றத்தை விடக் கடினம்.",
   intro: "ஜனவரி 31-க்கு ஒரு மாதம் கூட்டினால் எந்த நாள்? சரியாகக் கேட்டால் date class-களுக்குத் தெரியும்.",
   frames: [
    { cap: "java.time object-கள் ஒருபோதும் மாறாது.", v: [["chat", [["user", "d.plusDays(1); print(d)"], ["model", "அதே பழைய தேதி", "bad"]]]] },
    {
     cap: "சரியான type தேர்ந்தெடுங்கள்.",
     v: [["cards", [["LocalDate", "தேதி"], ["LocalDateTime", "தேதி, நேரம், zone இல்லை"], ["ZonedDateTime", "zone உடன்"], ["Instant", "காலக்கோட்டில் ஒரு புள்ளி"]]]]
    },
    { cap: "Period நாள், மாதம். Duration நொடிகள்.", v: [["cards", [["Period", "1 மாதம்"], ["Duration", "36 மணி"]]]] },
    { cap: "மனிதருக்கு DateTimeFormatter-ஆல் வடிவமையுங்கள்.", v: [["chat", [["user", "ofPattern(\"dd-MM-yyyy\")"], ["model", "05-01-2027", "good"]]]] },
    { cap: "Locale எண், சொல் தோற்றத்தை மாற்றும்.", v: [["cards", [["இந்தியா", "₹, தனிப் பிரிப்பு"], ["ஜெர்மனி", "1.234,50"]]]] }
   ],
   outro: "UTC அல்லது Instant-இல் சேமி, பயனரின் zone-இல் காட்டு, திரும்பும் மதிப்பை வை.",
   see: "மாறாத தேதி, நான்கு நேர type, period, duration, வடிவமைத்த தேதி, இரு locale ஆகியவற்றைப் படம் காட்டுகிறது.",
   points: [
    ["மாத முடிவு விதி.", "ஜனவரி 31 + ஒரு மாதம் = பிப்ரவரி கடைசி நாள்.", "குட்டை மாதம் கூடுதல் நாட்களை விழுங்கும்."],
    ["Pattern எழுத்து முக்கியம்.", "MM மாதம், mm நிமிடம். yyyy ஆண்டு, YYYY வார அடிப்படை ஆண்டு.", "ஒரு தவறான எழுத்து, டிசம்பர் இறுதியில் தவறான ஆண்டு."],
    ["ResourceBundle.", "மொழிக்கு ஒரு கோப்பில் செய்திகள் (messages_ta.properties), fallback உடன்.", "பல மொழிகளில் அச்சிட்ட ஒரே படிவம்."],
    ["NumberFormat.", "getCurrencyInstance(locale) அந்த ஊர் வடிவில் பணம்.", "உள்ளூர் முறையில் விலை எழுதும் கடைக்காரர்."]
   ],
   story: [
    "2000",
    "2000-ஆம் ஆண்டு",
    "பல பழைய நிரல்கள் ஆண்டை இரு இலக்கமாகச் சேமித்தன; 2000 என்பது 1900 ஆகத் தெரியலாம். 2000 ஜனவரி 1-க்கு முன் நிறுவனங்களும் அரசுகளும் பல ஆண்டுகள் சோதித்துச் சரிசெய்தன. பிறகு Java 8, பழைய Date, Calendar சிக்கல்களுக்கு Joda-Time எழுதிய Stephen Colebourne தலைமையில் java.time கொண்டுவந்தது."
   ],
   idea: "Zone தெரியாமல் நேரத்தைச் சேமிக்காதீர்கள்.",
   more: [
    "நேர்காணல் கேள்வி: \"java.time ஏன் Date, Calendar-ஐ விடச் சிறந்தது?\" Immutable, thread safe, தெளிவான type, மாதம் 1-இல் தொடங்கும்.",
    "நேர்காணல் கேள்வி: \"SimpleDateFormat thread safe-ஆ?\" இல்லை. DateTimeFormatter ஆம்."
   ],
   case: {
    year: "கற்பனைச் சூழல்",
    title: "டிசம்பர் ரசீதுகள்",
    body: "ஒரு கடை YYYY-ஆல் ரசீது அச்சிட்டது. 2025 டிசம்பர் 29 அன்று 2026 என்று வந்தது, ஏனெனில் அந்த வாரம் அடுத்த ஆண்டுக்கு. ஒரு எழுத்தை yyyy ஆக்கியதும் சரியானது.",
    lesson: "புத்தாண்டைச் சுற்றிய தேதிகளைச் சோதியுங்கள்."
   },
   play: {
    k: "sort",
    title: "எந்த type?",
    how: "சிறந்ததைத் தேர்ந்தெடுங்கள்.",
    choices: ["LocalDate", "Instant", "ZonedDateTime"],
    tones: ["tl-g", "tl-y", "tl-r"],
    items: [
     ["பிறந்த நாள்", 0, "தேதி மட்டும்."],
     ["Server-க்குக் கோரிக்கை வந்த தருணம்", 1, "காலத்தில் ஒரு புள்ளி."],
     ["London-இல் காலை 10 மணி கூட்டம்", 2, "Zone தேவை."],
     ["அரசு விடுமுறை", 0, "ஒரு தேதி."],
     ["Log நேர முத்திரை", 1, "இயந்திர நேரம்."],
     ["உள்ளூர் நேரத்தில் விமானப் புறப்பாடு", 2, "Zone முக்கியம்."]
    ]
   },
   lab: {
    k: "ask",
    title: "தேதிப் புதிர்கள்",
    how: "விடையை ஊகித்து, பிறகு கேளுங்கள்.",
    label: "Code-உம் ஊகமும்",
    btn: "கேள்",
    examples: [
     ["மாதம்", "LocalDate.of(2027, 1,31).plusMonths(1)"],
     ["Immutable", "LocalDate d = LocalDate.of(2027,1,1); d.plusDays(5); print(d);"],
     ["Locale", "How does ResourceBundle choose a file?"]
    ]
   },
   kitT: ["நேர்காணல் பயிற்சி", "Output-ஐ ஊகி"],
   project: {
    title: "என் நினைவூட்டல்",
    brief: "இரு நாடுகளுக்கான reminder app வடிவமைக்கவும்.",
    fields: [
     ["a", "எதை, எந்த type-இல் சேமிப்பீர்கள்?", "எ.கா. தருணத்துக்கு Instant, பயனரின் zone", 1],
     ["b", "சோதிக்கும் ஒரு தேதிப் பொறி", "எ.கா. ஜனவரி இறுதியில் ஒரு மாதம் கூட்டுதல்", 1]
    ]
   }
  },
  {
   id: 10,
   title: "கோப்புகள், input output",
   line: "தகவல் இழக்காமல் படி, எழுது, மூடு.",
   intro: "இருபது லட்சம் வரி மதிப்பெண் கோப்பு. ஒரே நேரத்தில் படித்தால் நினைவகம் தீரலாம். நன்றாகப் படித்தால் அலட்டவே இல்லை.",
   frames: [
    { cap: "Path, Files நவீன கருவிகள்.", v: [["cards", [["Path.of(\"marks.csv\")", "எங்கே"], ["Files", "என்ன செய்வது"]]]] },
    { cap: "பெரிய கோப்பை வரி வரியாகப் படியுங்கள்.", v: [["chat", [["user", "Files.lines(path)"], ["model", "lazy stream", "good"]]]] },
    { cap: "திறந்ததை மூடுங்கள்.", v: [["cards", [["try (var r = ...)", "தானே மூடும்", "good"]]]] },
    { cap: "Byte-க்கு stream. எழுத்துக்கு reader, writer.", v: [["cards", [["InputStream", "byte-கள்"], ["Reader", "எழுத்துகள்"]]]] },
    { cap: "நம்பாத தகவலை deserialize செய்யாதீர்கள்.", v: [["cards", [["readObject(unknown)", "ஆபத்து", "bad"]]]] }
   ],
   outro: "Path, Files; charset-ஐப் பெயரிடு; try-ஆல் மூடு; வரும் object-ஐ நம்பாதே.",
   see: "Path, Files, lazy வரிகள், try with resources, byte எதிர் எழுத்து, deserialization எச்சரிக்கை ஆகியவற்றைப் படம் காட்டுகிறது.",
   points: [
    ["readString-ஆ lines-ஆ?", "readString, readAllLines எல்லாம் ஏற்றும். lines, BufferedReader படிப்படியாக.", "தொட்டி முழுவதும் அல்ல, ஒரு டம்ளர்."],
    ["Charset.", "Java 18 முதல் இயல்பு UTF-8. முன்பு கணினியைப் பொறுத்தது.", "கடிதம் படிக்கும் முன் மொழியை ஒப்புக்கொள்."],
    ["Buffering.", "Disk-க்கான பயணங்களைக் குறைக்கிறது.", "ஒவ்வொரு கோப்பையாக அல்ல, தட்டில்."],
    [
     "Serialization.",
     "Serializable class-ஐக் குறிக்கும். transient field சேமிக்கப்படாது. serialVersionUID பதிப்பைக் காக்கும்.",
     "சிலவற்றை வேண்டுமென்றே விட்ட பொதிப் பட்டியல்."
    ]
   ],
   story: [
    "2015",
    "கட்டளை ஓட்டிய object-கள்",
    "2015-இல், வெளியிலிருந்து வரும் தகவலை deserialize செய்யும், சில பொது library-கள் உள்ள பல Java server-களில் தாக்குபவரின் கட்டளையை ஓட்ட முடியும் என ஆய்வாளர்கள் காட்டினர். பல குழுக்கள் JSON போன்ற எளிய வடிவுக்கும் filter-களுக்கும் மாறின."
   ],
   idea: "வெளித் தகவல் விருந்தினர். வாசலில் சோதியுங்கள்.",
   more: [
    "நேர்காணல் கேள்வி: \"10 GB கோப்பை எப்படிப் படிப்பீர்கள்?\" BufferedReader அல்லது Files.lines-ஆல் வரி வரியாக; readAllLines கூடாது; மூடுங்கள்.",
    "நேர்காணல் கேள்வி: \"transient என்ன செய்யும்?\" Serialization-இல் அந்த field விடப்படும்; இயல்பு மதிப்புடன் திரும்பும்."
   ],
   case: {
    year: "கற்பனைச் சூழல்",
    title: "Too many open files",
    body: "ஓர் அறிக்கைக் கருவி சில மணி நேரத்தில் \"Too many open files\" என்று விழுந்தது. Reader வெற்றியில் மட்டுமே மூடப்பட்டது. try with resources சரிசெய்தது.",
    lesson: "ஒவ்வொரு பாதையிலும் மூடு; அதை மொழி செய்யட்டும்."
   },
   play: {
    k: "spot",
    title: "இந்த reader-ஐ ஆய்வு செய்",
    how: "சிக்கலுள்ள ஒவ்வொரு வரியையும் தொடுங்கள்.",
    done: "மூன்று கண்டுபிடிப்புகள், ஒவ்வொன்றுக்கும் எளிய தீர்வு.",
    from: "Pull request: தேர்ச்சி பெற்ற மாணவர்களை எண்ணுதல்",
    parts: [
     ["var lines = Files.readAllLines(path);", 1, "முழுக் கோப்பையும் ஏற்றுகிறது. பெரியதற்கு Files.lines."],
     ["var out = new FileWriter(\"result.txt\");", 1, "தோற்றால் மூடப்படாது. try with resources."],
     ["long n = lines.stream()", 0, "சரி."],
     ["    .filter(l -> l.endsWith(\"PASS\"))", 0, "தெளிவான filter."],
     ["    .count();", 0, "long தரும்."],
     ["catch (Exception e) { }", 1, "தோல்வி மறைகிறது."]
    ]
   },
   lab: {
    k: "ask",
    title: "கோப்பு உதவி",
    how: "கோப்பில் என்ன செய்ய வேண்டும் என்று சொல்லுங்கள்.",
    label: "பணி",
    btn: "கேள்",
    examples: [["பெரியது", "Find the longest line of a very large file"], ["நகல்", "Copy a folder with its files"], ["பாதுகாப்பு", "Why is deserialization risky?"]]
   },
   kitT: ["நேர்காணல் பயிற்சி", "Output-ஐ ஊகி"],
   project: {
    title: "என் கோப்புப் பணி",
    brief: "பெரிய விற்பனைக் கோப்பின் மொத்தம் காணும் நிரலைத் திட்டமிடுங்கள்.",
    fields: [
     ["a", "எப்படிப் படிப்பீர்கள், கெட்ட வரிகள்?", "எ.கா. Files.lines; படிக்க முடியாதவற்றைத் தவிர்த்து எண்ணு", 1],
     ["b", "என்ன எழுதுவீர்கள், எப்படி மூடும்?", "எ.கா. BufferedWriter மீது try with resources", 1]
    ]
   }
  }
 ],
 chapters: [
  {
   id: "d0",
   title: "குழு போல build, test",
   sub: "Maven, Gradle, JUnit எளிய சொற்களில்",
   beats: [
    { t: "scene", clip: "c-typing", line: "ஒரு class ஓட்டுவது எளிது. நூறுக்கு ஓர் உதவியாளர் வேண்டும்." },
    {
     t: "cards",
     numbered: true,
     title: "Build கருவி",
     items: [
      ["Maven", "pom.xml-இல் library பட்டியல்; project-ஐக் கட்டும்."],
      ["Gradle", "அதே வேலை, script கோப்புடன்."],
      ["நிலையான கோப்புறைகள்", "Code src/main/java, test src/test/java."],
      ["ஒரே கட்டளை", "mvn test அல்லது gradle test எல்லாம் ஓட்டும்."]
     ]
    },
    {
     t: "cards",
     numbered: true,
     title: "முதல் JUnit test",
     items: [
      ["தயார் செய்", "Object உருவாக்கு."],
      ["செய்", "Method அழை."],
      ["உறுதிசெய்", "assertEquals(expected, actual)."],
      ["எல்லைகள்", "காலி, null, மிகப் பெரிய மதிப்பு."]
     ]
    },
    { t: "note", warn: true, text: "தெரிந்த library-களை மட்டும் சேருங்கள், புதுப்பித்து வையுங்கள். அவை உங்கள் நிரலின் பகுதி." },
    {
     t: "say",
     big: "Test என்பது தன்னைத் தானே சரிபார்க்கும் உதாரணம்.",
     text: "இந்தப் பாடநெறியின் ஒவ்வொரு collection, stream பயிற்சிக்கும் ஒன்று எழுதுங்கள். நேர்காணலுக்கும் சிறந்த பழக்கம்."
    }
   ]
  },
  {
   id: "d1",
   title: "அடிக்கடி வரும் coding கணக்குகள்",
   sub: "விளக்க முடியும் வரை பழகுங்கள்",
   beats: [
    { t: "scene", clip: "c-library", line: "நேர்காணல்கள் சில வடிவங்களையே மீண்டும் கேட்கும். வடிவங்களைக் கற்கவும்." },
    {
     t: "cards",
     numbered: true,
     title: "Map அல்லது set-உடன்",
     items: [
      ["முதல் திரும்பாத எழுத்து", "LinkedHashMap-இல் எண்ணி வரிசையாகப் படி."],
      ["இலக்குக் கூட்டுத்தொகை தரும் இரு எண்", "பார்த்த எண்களை map-இல் வை."],
      ["நகல்கள்", "இரண்டாம் முறை set.add false தரும்."],
      ["Anagram குழு", "வரிசைப்படுத்திய எழுத்துகளே key."]
     ]
    },
    {
     t: "cards",
     numbered: true,
     title: "Stack, queue, இரு சுட்டிகள்",
     items: [
      ["சமநிலை அடைப்புக்குறி", "திறப்புகளை ArrayDeque-இல் push."],
      ["சொற்களைத் தலைகீழாக்கு", "பிரித்து, முடிவிலிருந்து நட."],
      ["வரிசையான இரு array இணைப்பு", "ஒவ்வொன்றிலும் ஒரு சுட்டி."],
      ["LRU cache", "Access order LinkedHashMap, அல்லது map + linked list."]
     ]
    },
    { t: "note", text: "ஒவ்வொன்றுக்கும் நேர, இடச் செலவை நேர்காணல் செய்பவர் கேட்கும் முன் சொல்லுங்கள்." },
    { t: "say", big: "இருமுறை தீர். ஒருமுறை விளக்கு.", text: "மூன்று நாள் கழித்துப் பார்க்காமல் மீண்டும் தீருங்கள்." }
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
  name: "Locker தந்திரம்",
  steps: [
   { say: "உங்கள் பெயர் அட்டையை ஒரு locker-இல் வைக்கிறேன். Locker எண் உங்கள் பெயரிலிருந்து.", show: "🗄️ 🔢 🃏" },
   { say: "இப்போது அட்டையில் ஒரு எழுத்தை மாற்றி, மீண்டும் கேட்கிறேன்…", wave: true, show: "🃏✏️" },
   { say: "புதிய பெயர் வேறு locker-ஐக் காட்டும். அட்டை அங்கேயே, ஆனால் யாரும் அங்கே பார்ப்பதில்லை. Map-இன் key-ஐ மாற்றாதீர்கள்.", show: "🗄️ ❓" }
  ]
 },
 final: {
  title: "இறுதித் திட்டம்: உங்கள் நிரலை விளக்குங்கள்",
  sub: "Collection, stream பயன்படுத்தும் சிறு நிரல் எழுதுங்கள்: நூலகம், order பட்டியல், மதிப்பெண் அறிக்கை. நேர்காணலில் போல முன்வையுங்கள். Friend-இடம் சரிபார்த்துச் சமர்ப்பியுங்கள். நீங்களே எழுதியதை நேர்மையாகச் சொல்லுங்கள்.",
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
  welcome1: "வணக்கம், மீண்டும் வரவேற்கிறேன். நான் **Friend**. இதில் collection, stream, நேர்காணலில் விரும்பும் கேள்விகளுக்குள் செல்வோம்.",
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
  metaTitle: "Java Collections, Streams பாடநெறி, நேர்காணல் கேள்விகளுடன், ₹99 | Aadhirai Innovations",
  metaDesc: "Java இடைநிலை: equals, hashCode, collection, HashMap, generics, lambda, stream, record, தேதி, கோப்பு, நேர்காணல் கேள்விகளுடன். ₹99 நான்கு Java பாடநெறிகளையும் திறக்கும். இரண்டு பாடம் இலவசம்.",
  h1: "அடிப்படையிலிருந்து உண்மையான Java-வுக்கு.",
  lede: "Collection, generics, lambda, stream: ஒவ்வொரு பாடத்திலும் நேர்காணல் கேள்விகள். ஒரே முறை ₹99 நான்கு Java பாடநெறிகளையும் திறக்கும். எல்லாத் திரையையும் கேட்கலாம்.",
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
   "ஒரு மாணவரை set-இல் சேர்த்தீர்கள்.",
   "அதே மாணவரைத் தேடினால் Java இல்லை என்கிறது.",
   "equals, hashCode, HashMap, generics, stream: எளிய சொற்களில்.",
   "ஒவ்வொரு பாடத்திலும் கடின நேர்காணல் கேள்விகள், AI நேர்காணல் செய்பவருடன் பயிற்சி.",
   "Java இடைநிலை. உள்ளே என்ன நடக்கிறது என்று அறியுங்கள்."
  ],
  outH: "இந்தப் பாடநெறிக்குப் பிறகு",
  out: [
   ["HashMap உள்ளே விளக்கலாம்", "Bucket, equals, resize."],
   ["சரியான collection", "அதன் செலவுடன்."],
   ["Generic code", "Wildcard படிக்கலாம்."],
   ["Stream-ஆல் தீர்வு", "குழு, எண்ணிக்கை, சேர்ப்பு."],
   ["பிழை, type வடிவமைப்பு", "Record, enum, Optional."],
   ["தேதி, கோப்பு பாதுகாப்பாக", "கசிவு இல்லாமல்."]
  ],
  whoH: "யாருக்கு இது?",
  who: [
   "Java அடிப்படை கற்றவர்கள்",
   "Placement-க்கு முன் மாணவர்கள்",
   "நேர்காணலுக்குத் தயாராகும் புதியவர்கள்",
   "Java-வுக்கு மாறும் developer-கள்",
   "Automation tester-கள்",
   "இடைவெளிக்குப் பின் திரும்புபவர்கள்"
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
  freeL: ["பாடம் 1, equals, hashCode, பாடம் 5, Lambda", "எல்லாப் பாடங்களின் முன்னோட்டப் படங்கள்", "தினமும் சில AI முயற்சிகள்"],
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
   [
    "முன்பே என்ன தெரிய வேண்டும்?",
    "Java அடிப்படை: class, interface, String, exception. புதிது என்றால் Java அடிப்படையில் தொடங்குங்கள்; அதே கட்டணம் அதையும் திறக்கும்."
   ],
   ["வினா எவ்வளவு கடினம்?", "ஒவ்வொரு பாடத்திலும் 10 நேர்காணல் பாணிக் கேள்விகள்; 9 சரியாக வேண்டும். எத்தனை முறையும் முயலலாம்."],
   [
    "Oracle தேர்வுக்கு உதவுமா?",
    "நான்கு பாடநெறிகளும் Oracle-இன் Java SE 21 Developer Professional (1Z0-830) தேர்வின் பல தலைப்புகளை உள்ளடக்குகின்றன. அதிகாரப்பூர்வமானவை அல்ல; பயிற்சித் தேர்வுகளுக்கும் Oracle-இன் தலைப்புப் பட்டியலுக்கும் மாற்று அல்ல."
   ],
   ["மற்ற Java பாடநெறிகள் சேருமா?", "ஆம். ஒரே முறை ₹99 நான்கையும் ஒரு வருடம் திறக்கும்."],
   ["இது Oracle சான்றிதழா?", "இல்லை. இது Aadhirai Innovations-இன் பாடநெறிச் சான்றிதழ். Java, Oracle-இன் வர்த்தகக் குறி. Oracle-உடன் தொடர்பு இல்லை."]
  ],
  homeTitle: "Java இடைநிலை: collection, stream",
  homeLine: "equals, hashCode, HashMap, generics, lambda, stream, record, தேதி, கோப்பு, கடின நேர்காணல் கேள்விகளுடன்.",
  hours: "ஏறத்தாழ 3 மணி நேரம்",
  level: "Java அடிப்படை தெரிந்தவர்"
 }
};
