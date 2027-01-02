// ta words of the java-latest course. Same shape as java-basics. Rules: docs/COURSE_TEMPLATE.md
module.exports = {
 title: "புதிய Java",
 subtitle: "Java 9 முதல் Java 27 வரை புதியவை, வரவிருப்பவை",
 stages: ["எழுதும் புது வழிகள்", "ஓடும் புது வழிகள்", "புது வெளியீடுகள், மேம்படுத்தல்"],
 lessons: [
  {
   id: 1,
   title: "Java வெளியீடுகள் எப்படி",
   line: "ஆறு மாதத்துக்கு ஒரு புது Java. நீங்கள் எதைப் பயன்படுத்துகிறீர்கள்?",
   intro: "வேலை விளம்பரம் Java 8 என்கிறது. உங்கள் laptop-இல் Java 17. செய்தி Java 27 பற்றிப் பேசுகிறது. என்ன நடக்கிறது?",
   frames: [
    { cap: "2017 முதல் ஒவ்வொரு மார்ச், செப்டம்பரிலும் புதுப் பதிப்பு.", v: [["cards", [["மார்ச்", "இரட்டை எண்"], ["செப்டம்பர்", "ஒற்றை எண்"]]]] },
    { cap: "சில நீண்டகால ஆதரவு: LTS.", v: [["cards", [["8, 11, 17", "LTS"], ["21, 25", "LTS", "good"]]]] },
    { cap: "Java 25, செப்டம்பர் 2025, புதிய LTS.", v: [["big", "25 LTS"]] },
    { cap: "Java 27 செப்டம்பர் 2026-இல் வந்தது. அது LTS அல்ல.", v: [["cards", [["27", "புதியது, குறுகிய ஆதரவு"]]]] },
    { cap: "அடுத்த LTS, Java 29, செப்டம்பர் 2027-இல் எதிர்பார்க்கப்படுகிறது.", v: [["cards", [["29", "திட்டமிட்ட LTS"]]]] }
   ],
   outro: "நிறுவனங்கள் பெரும்பாலும் LTS ஓட்டும். கற்பவர் புது யோசனைகளை அறிய வேண்டும்.",
   see: "ஆறு மாதத் தாளம், LTS பதிப்புகள், Java 25, Java 27, எதிர்பார்க்கும் Java 29 ஆகியவற்றைப் படம் காட்டுகிறது.",
   points: [
    [
     "JDK, யார் கட்டுவது.",
     "OpenJDK திறந்த திட்டம். Oracle, Eclipse Adoptium, Amazon, Microsoft போன்றோர் அதன் கட்டுகளை வெளியிடுகின்றனர்.",
     "ஒரே செய்முறை, பல பேக்கரி."
    ],
    ["JEP.", "JDK Enhancement Proposal ஒவ்வொரு பெரிய மாற்றத்தையும் எண்ணுடன் விவரிக்கும்.", "கட்டுமானத்துக்கு முன் எழுத்துத் திட்டம்."],
    ["Preview, incubator.", "Preview வசதியை இயக்க வேண்டும்; மாறலாம். Production-இல் வேண்டாம்.", "Menu-வில் சேராத சோதனை உணவு."],
    ["License, ஆதரவு பார்.", "இலவசப் புதுப்பிப்பு vendor, பதிப்பைப் பொறுத்தது.", "கடைக்குக் கடை உத்தரவாதம் வேறு."]
   ],
   story: [
    "2017",
    "வேகமான தாளம்",
    "Java 9, Java 8-க்கு மூன்று ஆண்டுகளுக்கும் மேல் கழித்து 2017 செப்டம்பரில் வந்தது. பிறகு Oracle, முடிந்த வசதிகள் பெரியவற்றுக்காகக் காத்திராதபடி ஆறு மாத வெளியீட்டுக்கு மாறியது."
   ],
   idea: "புதியதைக் கற்று, ஆதரவுள்ளதை ஓட்டு.",
   more: [
    "நேர்காணல் கேள்வி: \"எந்த Java பதிப்புகள் பயன்படுத்தினீர்கள், என்ன பிடித்தது?\" பதிப்புக்கு ஒரு வசதி, சிறு உதாரணம் சொல்லுங்கள்; படித்தது மட்டும் என்றால் நேர்மையாகச் சொல்லுங்கள்.",
    "நேர்காணல் கேள்வி: \"LTS என்றால்?\" Vendor-கள் பல ஆண்டு புதுப்பிப்புடன் ஆதரிக்கும் பதிப்பு."
   ],
   case: {
    year: "கற்பனைச் சூழல்",
    title: "Production-இல் preview",
    body: "ஒரு குழு நேர்த்தியாக இருந்ததால் preview வசதி பயன்படுத்தியது. அடுத்த பதிப்பு method பெயர்களை மாற்ற, build உடைந்தது. அதை நீக்கிக் காத்திருந்தனர்.",
    lesson: "Preview முயல, வெளியிட அல்ல."
   },
   play: {
    k: "sort",
    title: "LTS-ஆ இல்லையா?",
    how: "இது நீண்டகால ஆதரவுப் பதிப்பா?",
    choices: ["LTS", "LTS அல்ல"],
    tones: ["tl-g", "tl-y"],
    items: [
     ["Java 8", 0, "LTS."],
     ["Java 11", 0, "LTS."],
     ["Java 17", 0, "LTS."],
     ["Java 22", 1, "ஆறு மாத வெளியீடு."],
     ["Java 25", 0, "புதிய LTS."],
     ["Java 27", 1, "புதியது, LTS அல்ல."]
    ]
   },
   lab: {
    k: "ask",
    title: "பதிப்புக் கேள்விகள்",
    how: "பதிப்பு, வெளியீடு பற்றிக் கேளுங்கள்.",
    label: "என் கேள்வி",
    btn: "கேள்",
    examples: [["தேர்வு", "Which Java should a new project use?"], ["Preview", "How do I switch on a preview feature?"], ["வினா", "Quiz me on Java versions"]]
   },
   kitT: ["நேர்காணல் பயிற்சி", "Output-ஐ ஊகி"],
   project: {
    title: "என் பதிப்புத் திட்டம்",
    brief: "உங்கள் கணினியின் Java பதிப்பைக் கண்டுபிடியுங்கள்.",
    fields: [["a", "எந்தப் பதிப்பு, எப்படிப் பார்த்தீர்கள்?", "எ.கா. 21, java -version", 1], ["b", "புது project-க்கு எது, ஏன்?", "எ.கா. 25, அது புதிய LTS", 1]]
   }
  },
  {
   id: 2,
   title: "var, switch expression, text block",
   line: "குறைவான தட்டச்சு, அதே கண்டிப்பு.",
   intro: "பழைய Java-வில் பத்து வரி. இந்த மூன்று மாற்றங்கள் அன்றாட code-ஐ இலகுவாக்குகின்றன.",
   frames: [
    {
     cap: "var local type-ஐ compiler கண்டுபிடிக்கச் செய்யும். Java 10.",
     v: [["chat", [["user", "var list = new ArrayList<String>();"], ["model", "அது ArrayList<String>", "good"]]]]
    },
    { cap: "Switch மதிப்பு தரலாம். Java 14.", v: [["cards", [["var d = switch (n) {", "case 1 -> \"One\";"]]]] },
    { cap: "yield block-இலிருந்து மதிப்பு தரும்.", v: [["chat", [["user", "default -> { yield \"Other\"; }"], ["model", "switch-இன் மதிப்பு", "good"]]]] },
    { cap: "Text block பல வரி வைக்கும். Java 15.", v: [["cards", [["\"\"\"", "JSON, SQL எளிதாகப் படிக்க", "good"]]]] },
    { cap: "Field, parameter-க்கு var இல்லை.", v: [["chat", [["user", "private var x;"], ["model", "compile பிழை", "bad"]]]] }
   ],
   outro: "இன்னும் strongly typed. எழுதுவது மட்டும் குறைவு.",
   see: "var, மதிப்பு தரும் switch, yield, text block, var ஆக முடியாத field ஆகியவற்றைப் படம் காட்டுகிறது.",
   points: [
    ["var-க்கு மதிப்பு தேவை.", "var x; var y = null; compile ஆகாது.", "பொருள் தெரியாமல் சீட்டு அச்சிட முடியாது."],
    ["முழுமையான switch.", "Switch expression எல்லா மதிப்பையும் கையாள வேண்டும், அல்லது default.", "ஒவ்வொரு கதவுக்கும் பெயர்ப்பலகை."],
    ["அம்பு வடிவம்.", "Fall through இல்லை; பல label: case 6, 7 -> \"weekend\".", "இரு கதவுக்கு ஒரு பலகை."],
    ["Text block உள்தள்ளல்.", "பொதுவான முன் இடைவெளி நீக்கப்படும்; மூடும் மேற்கோள் தீர்மானிக்கும்.", "கடிதத்தின் ஓரம்."]
   ],
   story: [
    "2018",
    "var வருகிறது",
    "2018 மார்ச்சில் Java 10, local variable-க்கு var சேர்த்தது. Java தளர்வான type மொழியாகும் என்று பலர் அஞ்சினர். ஆகவில்லை: compile-இலேயே type நிலையாகிறது."
   ],
   idea: "படிப்பவருக்கு type தெளிவாக இருக்கும்போது சுருக்க வடிவம்.",
   more: [
    "நேர்காணல் கேள்வி: \"var dynamic typing-ஆ?\" இல்லை. Compiler ஒரு static type ஊகிக்கிறது.",
    "நேர்காணல் கேள்வி: \"Switch statement, expression வேறுபாடு?\" Expression மதிப்பு தரும், முழுமையாக இருக்க வேண்டும், block-இல் yield."
   ],
   case: {
    year: "கற்பனைச் சூழல்",
    title: "படிக்க முடியாத var",
    body: "Review-இல் var r = process(d); கண்டு r என்ன என்று தெரியவில்லை. Type எழுதியதும், அல்லது நல்ல பெயர் வைத்ததும் தெளிவானது.",
    lesson: "குறு code-க்கும் வாசகர் உண்டு."
   },
   play: {
    k: "sort",
    title: "Compile ஆகுமா?",
    how: "javac ஏற்குமா?",
    choices: ["ஆகும்", "பிழை"],
    tones: ["tl-g", "tl-y"],
    items: [
     ["var n = 5;", 0, "int."],
     ["var x;", 1, "ஊகிக்க மதிப்பு இல்லை."],
     ["var s = null;", 1, "null-க்கு type இல்லை."],
     ["for (var i = 0; i < 3; i++) {}", 0, "அனுமதி."],
     ["var[] a = new int[2];", 1, "var array type ஆக முடியாது."],
     ["var m = new HashMap<String, Integer>();", 0, "தெளிவு, அனுமதி."]
    ]
   },
   lab: {
    k: "ask",
    title: "நவீனமாக்கு",
    how: "பழைய நடை code ஒட்டுங்கள். நீங்களே முயன்று, பிறகு கேளுங்கள்.",
    label: "பழைய code",
    btn: "கேள்",
    examples: [
     ["Switch", "switch(d){case 1: s=\"Mon\"; break; case 2: s=\"Tue\"; break; default: s=\"?\";}"],
     ["Text", "String json = \"{\\n  \\\"a\\\": 1\\n}\";"],
     ["var", "Map<String, List<Integer>> m = new HashMap<String, List<Integer>>();"]
    ]
   },
   kitT: ["நேர்காணல் பயிற்சி", "Output-ஐ ஊகி"],
   project: {
    title: "என் நவீன வரிகள்",
    brief: "உங்கள் code-இல் ஒரு பகுதியை மாற்றி எழுதுங்கள்.",
    fields: [["a", "முன்பும் பின்பும்", "எ.கா. பத்து வரி switch நான்கு அம்பானது", 1], ["b", "var எப்போது வேண்டாம்?", "எ.கா. வலப்பக்கத்தில் type தெளிவில்லாதபோது", 1]]
   }
  },
  {
   id: 3,
   title: "Record, sealed class",
   line: "எந்த வடிவங்கள் உண்டு என்று சரியாகச் சொல்லுங்கள்.",
   intro: "Payment என்பது cash, card, UPI; வேறில்லை. Compiler-க்கு அது தெரிய முடியுமா? Java 17 முதல் ஆம்.",
   frames: [
    { cap: "Record தகவல் சுமக்கும். Java 16.", v: [["cards", [["record Card(String last4)", "குறுகியது, முழுமை"]]]] },
    { cap: "Sealed type தன் child-களைப் பெயரிடும். Java 17.", v: [["cards", [["sealed interface Pay", "permits Cash, Card, Upi"]]]] },
    { cap: "பிறர் சேர முடியாது.", v: [["chat", [["user", "class Crypto implements Pay"], ["model", "compile பிழை", "bad"]]]] },
    { cap: "ஒவ்வொரு child-உம் final, sealed, அல்லது non-sealed.", v: [["cards", [["final", "நிறுத்தம்"], ["non-sealed", "மீண்டும் திறப்பு"]]]] },
    { cap: "Sealed type மீது switch-க்கு default வேண்டாம்.", v: [["cards", [["எல்லா வகையும்", "compiler சோதிக்கும்", "good"]]]] }
   ],
   outro: "Record தகவல் என்ன என்று சொல்லும். Sealed type என்ன வகைகள் உண்டு என்று சொல்லும்.",
   see: "Record, sealed interface, மறுக்கப்படும் class, மூன்று சொற்கள், முழுமையான switch ஆகியவற்றைப் படம் காட்டுகிறது.",
   points: [
    ["permits.", "அனுமதித்த child பட்டியல். ஒரே கோப்பில் இருந்தால் விடலாம்.", "வாசலில் விருந்தினர் பட்டியல்."],
    ["Child விதி.", "ஒவ்வொன்றும் final, sealed, அல்லது non-sealed. Record ஏற்கனவே final.", "மூடியது, காவலுள்ளது, திறந்தது."],
    ["ஏன் உதவும்.", "புது வகை சேர்த்தால் மாற வேண்டிய ஒவ்வொரு switch-ஐயும் compiler காட்டும்.", "Menu-வில் புதிய பொருள் எல்லா விலைப்பட்டியலையும் கொடி காட்டும்."],
    ["ஒரே module அல்லது package.", "Child-கள் அதே module-இல், அல்லது module இல்லையென்றால் அதே package-இல்.", "குடும்பம் ஒரே கூரையில்."]
   ],
   story: [
    "2021",
    "Sealed class நிரந்தரம்",
    "இரு preview சுற்றுக்குப் பின் 2021 செப்டம்பரில் Java 17-இல் sealed class நிரந்தரமானது. Record-உடன் சேர்ந்து, functional மொழிகள் நீண்ட காலமாகச் செய்தது போல் தகவலை விவரிக்க Java-வுக்கு உதவுகிறது."
   ],
   idea: "தொகுப்பை மூடு; சோதனையை compiler செய்யட்டும்.",
   more: [
    "நேர்காணல் கேள்வி: \"sealed, final வேறுபாடு?\" final child அனுமதிக்காது. sealed தேர்ந்த பட்டியலை அனுமதிக்கும்.",
    "நேர்காணல் கேள்வி: \"Sealed type switch-இல் default ஏன் இல்லை?\" Default இல்லையென்றால் புது child compile பிழை தரும்; அதுவே வேண்டியது."
   ],
   case: {
    year: "கற்பனைச் சூழல்",
    title: "மறந்த payment வகை",
    body: "புது wallet வகை சேர்ந்தது; default கிளையால் ஓர் அறிக்கை அதை cash எனக் கருதியது. Type-ஐ sealed ஆக்கி default நீக்கியதும் compiler அப்படி மூன்று இடம் காட்டியது.",
    lesson: "default விடுபட்ட வகையை மறைக்கும்."
   },
   play: {
    k: "sort",
    title: "அனுமதியா?",
    how: "Compile ஆகுமா?",
    choices: ["ஆம்", "இல்லை"],
    tones: ["tl-g", "tl-y"],
    items: [
     ["permits-இல் பட்டியலிட்ட record", 0, "Record final."],
     ["final, sealed, non-sealed இல்லாத permitted class", 1, "ஒன்று கட்டாயம்."],
     ["permits-இல் இல்லாத class sealed class-ஐ extend செய்தல்", 1, "மறுக்கப்படும்."],
     ["non-sealed child-ஐ யாரும் extend செய்தல்", 0, "மீண்டும் திறந்தது."],
     ["Enum-ஐ child ஆகக் கொண்ட sealed interface", 0, "Enum மறைமுகமாக மூடியது."],
     ["Sealed class-ஐ extend செய்யும் record", 1, "Record class extend செய்யாது."]
    ]
   },
   lab: {
    k: "ask",
    title: "வடிவமை",
    how: "நிலையான வகைத் தொகுப்பை விவரியுங்கள். வரைந்து, பிறகு கேளுங்கள்.",
    label: "என் வகைகள்",
    btn: "கேள்",
    examples: [["Shape", "Circle, square and triangle with their area"], ["Result", "Success with data, or failure with a reason"], ["வினா", "Quiz me on sealed classes"]]
   },
   kitT: ["நேர்காணல் பயிற்சி", "Output-ஐ ஊகி"],
   project: {
    title: "என் மூடிய தொகுப்பு",
    brief: "ஒரு result type வடிவமையுங்கள்.",
    fields: [
     ["a", "உங்கள் sealed type, child-கள்", "எ.கா. sealed interface Result permits Ok, Fail", 1],
     ["b", "Compiler இப்போது எதைச் சோதிக்கிறது?", "எ.கா. ஒவ்வொரு switch-உம் இரண்டையும் கையாள்கிறதா", 1]
    ]
   }
  },
  {
   id: 4,
   title: "Pattern matching",
   line: "ஒரே படியில் சோதித்துப் பிரி.",
   intro: "if (o instanceof String) { String s = (String) o; ... } Type-ஐ மூன்று முறை எழுதினோம். இனி வேண்டாம்.",
   frames: [
    { cap: "instanceof பெயரைப் பிணைக்கும். Java 16.", v: [["chat", [["user", "if (o instanceof String s)"], ["model", "s தயார்", "good"]]]] },
    { cap: "switch type-களைப் பொருத்தும். Java 21.", v: [["cards", [["case Integer i -> ...", "case String s -> ..."]]]] },
    { cap: "Record pattern பிரித்தெடுக்கும். Java 21.", v: [["chat", [["user", "case Point(int x, int y)"], ["model", "x, y ஒருசேர", "good"]]]] },
    { cap: "when நிபந்தனை சேர்க்கும்.", v: [["cards", [["case Integer i when i > 0", "நேர்மறை"]]]] },
    { cap: "_ என்றால் \"இது வேண்டாம்\". Java 22.", v: [["chat", [["user", "case Point(int x, _)"], ["model", "y புறக்கணிப்பு", "good"]]]] }
   ],
   outro: "வரிசை முக்கியம்: குறிப்பானவை பொதுவானவற்றுக்கு முன்.",
   see: "பெயருடன் instanceof, type switch, பிரித்த record, when காவல், underscore ஆகியவற்றைப் படம் காட்டுகிறது.",
   points: [
    ["Scope தர்க்கத்தைப் பின்பற்றும்.", "if (!(o instanceof String s)) return; இதற்குப் பின் s பயன்படும்.", "வாசல் கடந்தால் அறிமுகம் ஆனவர்."],
    ["switch-இல் null.", "case null இல்லையென்றால் NullPointerException.", "காலி உறைக்குத் தனி விதி."],
    ["Dominance.", "case String s-க்கு முன் case Object o compile ஆகாது.", "பெரிய வலை முதலில் என்றால் சிறியதுக்கு எதுவும் இல்லை."],
    ["உள்ளமைந்த pattern.", "case Line(Point(var x1, _), var end) உள்ளே எட்டும்.", "பெட்டிக்குள் பெட்டி திறப்பது."]
   ],
   story: [
    "2023",
    "Pattern switch-ஐ அடைகிறது",
    "2023 செப்டம்பரில் Java 21, switch pattern matching, record pattern, virtual thread ஆகியவற்றை நிரந்தரமாக்கியது. பல ஆண்டுகளில் மிகப் பயனுள்ள வெளியீடுகளில் ஒன்று."
   ],
   idea: "Cast-ஐ compiler செய்யட்டும்.",
   more: [
    "நேர்காணல் கேள்வி: \"Pattern matching எதைத் தீர்க்கிறது?\" ஒத்துப்போகாமல் போகக்கூடிய test, பிறகு cast-ஐ நீக்குகிறது; sealed type-உடன் முழுமையான சோதித்த கிளைகள்.",
    "நேர்காணல் கேள்வி: \"Primitive type pattern தயாரா?\" Java 27-இல் இன்னும் preview."
   ],
   case: {
    year: "கற்பனைச் சூழல்",
    title: "நீண்ட if சங்கிலி",
    body: "ஒரு event handler-இல் பதினைந்து if, cast. ஒரு cast அதன் test-உடன் ஒவ்வாமல் production-இல் தோற்றது. Sealed type மீது switch அந்தத் தவறை அசாத்தியமாக்கியது.",
    lesson: "ஒரு test, ஒரு பெயர், cast இல்லை."
   },
   play: {
    k: "sort",
    title: "என்ன ஆகும்?",
    how: "Compile ஆகுமா?",
    choices: ["ஆகும்", "பிழை"],
    tones: ["tl-g", "tl-y"],
    items: [
     ["if (o instanceof String s && s.length() > 2)", 0, "&& வலப்பக்கத்தில் s பாதுகாப்பு."],
     ["if (o instanceof String s || s.length() > 2)", 1, "s பிணைக்கப்படாமல் இருக்கலாம்."],
     ["case Integer i-க்கு முன் case Integer i when i > 0", 0, "குறிப்பானது முதலில்."],
     ["case String s-க்கு முன் case Object x", 1, "முதலாவது விழுங்கும்."],
     ["case null, default ->", 0, "Java 21 முதல் அனுமதி."],
     ["record Point-க்கு case Point(var x, var y)", 0, "Record pattern."]
    ]
   },
   lab: {
    k: "ask",
    title: "Pattern புதிர்கள்",
    how: "ஊகித்து, பிறகு கேளுங்கள்.",
    label: "Code-உம் ஊகமும்",
    btn: "கேள்",
    examples: [
     ["Null", "switch (s) { case \"a\" -> 1; default -> 2; } when s is null"],
     ["Guard", "case Integer i when i > 5 with value 3"],
     ["Nested", "Match a line of two points"]
    ]
   },
   kitT: ["நேர்காணல் பயிற்சி", "Output-ஐ ஊகி"],
   project: {
    title: "என் pattern",
    brief: "ஒரு cast சங்கிலியை மாற்றி எழுதுங்கள்.",
    fields: [
     ["a", "உங்கள் switch", "எ.கா. case Circle c -> ...; case Square s -> ...", 1],
     ["b", "ஏன் பாதுகாப்பானது?", "எ.கா. தனி cast இல்லை; எல்லா வகையும் சோதிக்கப்படும்", 1]
    ]
   }
  },
  {
   id: 5,
   title: "Virtual thread",
   line: "பத்து லட்சம் காத்திருக்கும் பணி, எளிய code.",
   intro: "கோரிக்கைக்கு ஒரு thread படிக்க எளிது, ஆனால் செலவு. Reactive code மலிவு, ஆனால் படிப்பது கடினம். Virtual thread இரண்டையும் தர முயல்கிறது.",
   frames: [
    { cap: "Platform thread operating system thread-உடன் கட்டப்பட்டது.", v: [["cards", [["platform", "செலவு, சில ஆயிரம்"]]]] },
    { cap: "Virtual thread-ஐ JVM நிர்வகிக்கும். Java 21-இல் நிரந்தரம்.", v: [["cards", [["virtual", "மலிவு, மிகப் பல", "good"]]]] },
    { cap: "காத்திருக்கும்போது carrier-இலிருந்து இறங்கும்.", v: [["cards", [["காத்திருப்பு", "இறங்கும்"], ["carrier", "வேறொன்றை ஓட்டும்"]]]] },
    { cap: "அவற்றை pool செய்யாதீர்.", v: [["chat", [["user", "Executors .newVirtualThreadPerTaskExecutor()"], ["model", "பணிக்கு ஒன்று", "good"]]]] },
    { cap: "Java 24, synchronized-க்குள் pinning-ஐப் பெரும்பாலும் நீக்கியது.", v: [["cards", [["JEP 491", "pinning குறைவு"]]]] }
   ],
   outro: "காத்திருக்கும் வேலைக்குச் சிறப்பு, கனமான கணக்கீட்டுக்கு உதவாது.",
   see: "செலவான platform thread, மலிவான பல virtual thread, காத்திருக்கும்போது இறங்குதல், பணிக்கு ஒன்று, pinning தீர்வு ஆகியவற்றைப் படம் காட்டுகிறது.",
   points: [
    ["அதே API.", "இன்னும் java.lang.Thread. Thread.ofVirtual() .start(task).", "அதே steering, இலகு வண்டி."],
    ["Thread அல்ல, resource-ஐ வரம்பிடு.", "குறைந்த connection உள்ள database-ஐ Semaphore காக்கும்.", "பல வாடிக்கையாளர், மூன்று கவுன்ட்டர்."],
    ["ThreadLocal கவனம்.", "பத்து லட்சம் thread என்றால் பத்து லட்சம் நகல்.", "பத்து லட்சம் பேருக்கும் ஒரு பை."],
    ["Structured concurrency.", "சார்ந்த பணிகளை ஒரே அலகாகக் கையாளும். Java 27-இல் இன்னும் preview.", "குடும்பப் பயணம்: எல்லோரும் சேர்ந்தே திரும்புவர்."]
   ],
   story: ["2023", "Project Loom நிறைவேறுகிறது", "Virtual thread, பல ஆண்டு உழைத்த Project Loom-இலிருந்து வந்தது. Java 19, 20-இல் preview ஆகி Java 21-இல் நிரந்தரமானது."],
   idea: "எளிய blocking code எழுது; thread-களைப் பகிர்வது JVM-இன் வேலை.",
   more: [
    "நேர்காணல் கேள்வி: \"Platform, virtual வேறுபாடு?\" யார் schedule செய்கிறார், நினைவகச் செலவு, எத்தனை, blocking-இல் என்ன.",
    "நேர்காணல் கேள்வி: \"எப்போது வேண்டாம்?\" CPU கனமான வேலை; சுமை வரம்பிட pool ஆக ஒருபோதும் வேண்டாம்."
   ],
   case: {
    year: "கற்பனைச் சூழல்",
    title: "மூழ்கிய database",
    body: "ஒரு குழு virtual thread-க்கு மாறி 100 connection உள்ள database-க்கு ஒரே நேரத்தில் 20,000 query அனுப்பியது. Semaphore, connection pool ஒழுங்கு மீட்டன.",
    lesson: "ஒரு வரம்பை நீக்கினால் அடுத்தது தெரியும்."
   },
   play: {
    k: "sort",
    title: "பொருந்துமா?",
    how: "Virtual thread நல்ல பொருத்தமா?",
    choices: ["பொருந்தும்", "பொருந்தாது"],
    tones: ["tl-g", "tl-y"],
    items: [
     ["Web service-க்காகக் காத்திருக்கும் 10,000 அழைப்பு", 0, "பெரும்பாலும் காத்திருப்பு."],
     ["நீண்ட video encode", 1, "CPU வேலை."],
     ["கோரிக்கைக்கு ஒரு thread உள்ள server", 0, "எளிது, வளரும்."],
     ["சுமை வரம்பிட 8 virtual thread pool", 1, "Semaphore பயன்படுத்து."],
     ["வரம்புடன் பல மெதுவான database வாசிப்பு", 0, "நல்லது."],
     ["இறுக்கமான கணக்கு loop", 1, "பகிரக் காத்திருப்பு இல்லை."]
    ]
   },
   lab: {
    k: "ask",
    title: "Thread பேச்சு",
    how: "Virtual thread பற்றிக் கேளுங்கள்.",
    label: "என் கேள்வி",
    btn: "கேள்",
    examples: [["Code", "Show a task executor with virtual threads"], ["Pin", "What is pinning?"], ["வினா", "Quiz me on virtual threads"]]
   },
   kitT: ["நேர்காணல் பயிற்சி", "Output-ஐ ஊகி"],
   project: {
    title: "என் விடை",
    brief: "Virtual thread-ஐ எளிமையாக விளக்குங்கள்.",
    fields: [
     ["a", "எந்தச் சிக்கலைத் தீர்க்கின்றன?", "எ.கா. reactive code இன்றி பல காத்திருக்கும் கோரிக்கை", 1],
     ["b", "இன்னும் தேவையான ஒரு வரம்பு", "எ.கா. database connection", 1]
    ]
   }
  },
  {
   id: 6,
   title: "புதிய collection, stream வசதிகள்",
   line: "முதல், கடைசி, தலைகீழ், சொந்த stream படிகள்.",
   intro: "List-இன் கடைசிப் பொருள் எது? பல ஆண்டு list.get(list.size() - 1). Java 21 அதை ஆங்கிலம் போலப் படிக்க வைத்தது.",
   frames: [
    { cap: "Sequenced collection-களுக்கு பொதுவான முதல், கடைசி. Java 21.", v: [["cards", [["getFirst()", "getLast()"], ["reversed()", "ஒரு பார்வை"]]]] },
    { cap: "reversed பார்வை, நகல் அல்ல.", v: [["chat", [["user", "list.reversed().getFirst()"], ["model", "கடைசிப் பொருள்", "good"]]]] },
    { cap: "Gatherer சொந்த நடுப் படி சேர்க்கும். Java 24.", v: [["cards", [["stream.gather(...)", "window, scan, மேலும்"]]]] },
    { cap: "windowFixed பொருள்களைக் குழுவாக்கும்.", v: [["chat", [["user", "1..5 windowFixed(2)"], ["model", "[1,2] [3,4] [5]", "good"]]]] },
    { cap: "_ பயன்படுத்தாததைப் பெயரிடும். Java 22.", v: [["cards", [["catch (Exception _)", "வேண்டுமென்றே"]]]] }
   ],
   outro: "அன்றாடச் சிரமத்தை நீக்கும் சிறு சேர்க்கைகள்.",
   see: "முதல், கடைசி, தலைகீழ் பார்வை, gatherer, நிலையான window, பயன்படுத்தாத பெயர் ஆகியவற்றைப் படம் காட்டுகிறது.",
   points: [
    ["எந்த type-கள்?", "List, Deque sequenced collection. LinkedHashSet sequenced set, LinkedHashMap sequenced map.", "முன், பின் தெளிவாக உள்ளவை."],
    ["காலி collection.", "காலி list-இல் getFirst NoSuchElementException.", "காலி வரிசையில் முதலாமவரைக் கேட்பது."],
    ["ஆயத்த gatherer.", "windowFixed, windowSliding, fold, scan, mapConcurrent.", "Stream-க்கு ஆயத்த அச்சுகள்."],
    ["Collector எப்போது.", "collect stream-ஐ முடிக்கும். gather நடுவில் இருக்கும்.", "வழியில் நிலையம், கடைசி நிலையம்."]
   ],
   story: [
    "2024",
    "Underscore-க்கு வேலை",
    "2024 மார்ச்சில் Java 22, பயன்படுத்தாத variable, pattern-களுக்கு _ அனுமதித்தது. Java 9-இல் தனி underscore பெயராக இருக்க முடியாததானது; அது இதற்கு இடமளித்தது."
   ],
   idea: "நினைப்பதைச் சொல்லும் method-ஐப் பயன்படுத்து.",
   more: [
    "நேர்காணல் கேள்வி: \"கடைசி உறுப்பை இப்போது எப்படிப் பெறுவீர்?\" Java 21 முதல் sequenced collection-இல் getLast().",
    "நேர்காணல் கேள்வி: \"Stream gatherer என்றால்?\" சொந்த intermediate operation; Java 24-இல் நிரந்தரம்."
   ],
   case: {
    year: "கற்பனைச் சூழல்",
    title: "ஒன்று கூடிய பிழை",
    body: "ஓர் அறிக்கை புதிய பதிவுக்கு list.get(list.size()) எடுத்துத் தோற்றது. getLast() கணக்கின்றி அதையே சொல்கிறது.",
    lesson: "குறைந்த கணக்கு, குறைந்த தவறு."
   },
   play: {
    k: "sort",
    title: "எந்தப் பதிப்பு?",
    how: "எந்த வெளியீட்டில் நிரந்தரமானது?",
    choices: ["Java 21", "Java 22", "Java 24"],
    tones: ["tl-g", "tl-y", "tl-r"],
    items: [
     ["List-இல் getFirst, getLast", 0, "Sequenced collections."],
     ["பெயரில்லா variable _", 1, "Java 22."],
     ["Stream gatherers", 2, "Java 24."],
     ["reversed() பார்வை", 0, "Java 21."],
     ["The Foreign Function and Memory API", 1, "Java 22."],
     ["The Class-File API", 2, "Java 24."]
    ]
   },
   lab: {
    k: "ask",
    title: "புதியதை முயல்",
    how: "List அல்லது stream-இல் என்ன வேண்டும் என்று சொல்லுங்கள்.",
    label: "என் பணி",
    btn: "கேள்",
    examples: [["Window", "Average of each three neighbouring prices"], ["கடைசி", "Newest order in a list"], ["வினா", "Quiz me on sequenced collections"]]
   },
   kitT: ["நேர்காணல் பயிற்சி", "Output-ஐ ஊகி"],
   project: {
    title: "என் பயன்பாடு",
    brief: "இவ்வசதிகளுக்கு இரு இடம் கண்டுபிடியுங்கள்.",
    fields: [["a", "ஒரு sequenced method பயன்பாடு", "எ.கா. புதிய செய்திக்கு getLast", 1], ["b", "ஒரு gatherer பயன்பாடு", "எ.கா. நகரும் சராசரிக்கு windowSliding", 1]]
   }
  },
  {
   id: 7,
   title: "Java 25, புதிய நீண்டகாலப் பதிப்பு",
   line: "எளிய முதல் நிரல், பெரியவற்றுக்குக் கருவிகள்.",
   intro: "முதல் Java நிரல் ஒரு வரி அச்சிட class, public, static, String[] தேவைப்பட்டது. சிறு நிரல்களுக்கு Java 25 அதை மாற்றுகிறது.",
   frames: [
    { cap: "சுருக்க source கோப்புக்கு main மட்டும் போதும்.", v: [["cards", [["void main() {", "IO.println(\"Hi\");"]]]] },
    { cap: "ஒரே வரியில் முழு module import.", v: [["chat", [["user", "import module java.base;"], ["model", "பல package தயார்", "good"]]]] },
    { cap: "Constructor-இல் super(...)-க்கு முன் code வரலாம்.", v: [["cards", [["முதலில் சோதி", "பிறகு super(...)", "good"]]]] },
    { cap: "Scoped value அழைக்கப்படும் code, child thread-உடன் பாதுகாப்பாகப் பகிரும்.", v: [["cards", [["ScopedValue", "ஒருமுறை வை, கீழே படி"]]]] },
    { cap: "சிறிய object header நினைவகம் சேமிக்கும்; 25-இல் விருப்ப அமைப்பு.", v: [["cards", [["-XX:+UseCompactObjectHeaders", "சிறிய object"]]]] }
   ],
   outro: "தொடங்க எளிது, ஓட இலகு.",
   see: "சிறு நிரல், module import, super-க்கு முன் சோதனை, scoped value, சிறிய header ஆகியவற்றைப் படம் காட்டுகிறது.",
   points: [
    ["Instance main.", "புதிய தொடக்க விதிகளில் main static, public ஆக வேண்டியதில்லை.", "சிறு வேலைக்குப் பக்கவாசல்."],
    ["IO class.", "java.lang.IO println, readln தரும்.", "பயனருடன் பேச எளிய notepad."],
    ["நெகிழ்வான constructor.", "super-க்கு முன் argument சோதிக்கலாம்; பொதுவாக this பயன்படுத்த முடியாது.", "அரங்கில் நுழையும் முன் சீட்டுச் சோதனை."],
    ["ScopedValue எதிர் ThreadLocal.", "மாறாதது, கால வரம்புள்ளது, பல thread-இல் மலிவு.", "வாசலில் காலாவதியாகும் விருந்தினர் அட்டை."]
   ],
   story: [
    "2025",
    "Java 25 வருகிறது",
    "Java 25, 2025 செப்டம்பரில் நீண்டகால ஆதரவுப் பதிப்பாக வந்தது. Preview சுற்றுகளுக்குப் பின் compact source file, module import, flexible constructor body, scoped value நிரந்தரமாயின."
   ],
   idea: "வேறு மொழி ஆக்காமலே முதல் படியைச் சிறிதாக்கு.",
   more: [
    "நேர்காணல் கேள்வி: \"Java 25-இல் புதியது?\" மூன்று சொல்: compact source file, scoped value, flexible constructor body; ஒரு பயன் சொல்.",
    "நேர்காணல் கேள்வி: \"Hello World-க்கு இன்னும் class வேண்டுமா?\" Compact source file-இல் வேண்டாம். Compiler பின்னால் class உருவாக்கும்."
   ],
   case: {
    year: "கற்பனைச் சூழல்",
    title: "வேகமாகத் தொடங்கிய பாடம்",
    body: "ஒரு பயிற்சியாளர் முதல் வாரம் compact கோப்பு பயன்படுத்தினார்; மாணவர் முதல் நாளே தர்க்கம் எழுதினர். இரண்டாம் வாரம் class, static சேர்த்தபோது நல்ல கேள்விகள் கேட்டனர்.",
    lesson: "சடங்குக்குப் பொருள் வரும்போது சேர்."
   },
   play: {
    k: "sort",
    title: "25-இல் நிரந்தரமா, preview-ஆ?",
    how: "Java 25 நிலைப்படி.",
    choices: ["நிரந்தரம்", "Preview"],
    tones: ["tl-g", "tl-y"],
    items: [
     ["Compact source files", 0, "JEP 512."],
     ["Scoped values", 0, "JEP 506."],
     ["Stable values", 1, "Preview; பிறகு lazy constants எனப் பெயர் மாறியது."],
     ["Flexible constructor bodies", 0, "JEP 513."],
     ["Structured concurrency", 1, "இன்னும் preview."],
     ["Module import declarations", 0, "JEP 511."]
    ]
   },
   lab: {
    k: "ask",
    title: "Java 25 உதவி",
    how: "Java 25 வசதி எதைப் பற்றியும் கேளுங்கள்.",
    label: "என் கேள்வி",
    btn: "கேள்",
    examples: [["Hello", "Write a compact program that greets by name"], ["Scoped", "When would I use ScopedValue?"], ["Super", "What can I do before super()?"]]
   },
   kitT: ["நேர்காணல் பயிற்சி", "Output-ஐ ஊகி"],
   project: {
    title: "என் முதல் compact நிரல்",
    brief: "புது நடையில் சிறு நிரல் எழுதுங்கள்.",
    fields: [["a", "உங்கள் நிரல்", "எ.கா. void main() { IO.println(\"Hi\"); }", 1], ["b", "பெரிய நிரலுக்கு ஒரு Java 25 வசதி", "எ.கா. நடப்புப் பயனருக்கு scoped value", 1]]
   }
  },
  {
   id: 8,
   title: "வேகமான, இலகுவான JVM",
   line: "Java-வை மேம்படுத்தினால் சில நிரல்கள் இலவசமாகவே மேம்படும்.",
   intro: "ஒரு வரியும் மாற்றாமல் service விரைவில் தொடங்கி, குறைந்த நினைவகம் எடுக்கலாம். எப்படி?",
   frames: [
    { cap: "G1 இயல்பு collector; Java 27-இல் எல்லாச் சூழலிலும்.", v: [["cards", [["G1", "இயல்பு"]]]] },
    { cap: "ZGC generational ஆனது; Java 23 முதல் இயல்பு முறை.", v: [["cards", [["ZGC", "இளையது, பழையது"]]]] },
    { cap: "Java 27-இல் சிறிய object header இயல்பு.", v: [["cards", [["ஒவ்வொரு object", "சிறிய header", "good"]]]] },
    { cap: "Ahead of time cache class-களை விரைவில் ஏற்றும். Java 24 முதல்.", v: [["cards", [["பயிற்சி ஓட்டம்", "cache"], ["அடுத்த தொடக்கம்", "வேகம்"]]]] },
    { cap: "உங்கள் சொந்த நிரலில் அளந்து பாருங்கள்.", v: [["big", "விளம்பரம் அல்ல, உங்கள் அளவு"]] }
   ],
   outro: "புதிய JVM பெரும்பாலும் பழைய code-ஐ நன்றாக ஓட்டும். அளந்து சரிபார்.",
   see: "G1, generational ZGC, சிறிய header, ahead of time cache, அளக்கச் சொல்லும் அழைப்பு ஆகியவற்றைப் படம் காட்டுகிறது.",
   points: [
    [
     "Object header.",
     "ஒவ்வொரு object-உம் சில கணக்கு வைத்திருக்கும். அது சிறிதானால், பல சிறு object உள்ளபோது heap சேமிப்பு.",
     "பத்து லட்சம் பார்சலுக்குச் சிறிய சீட்டு."
    ],
    ["AOT cache.", "பயிற்சி ஓட்டத்தில் class loading, linking-ஐப் பதிந்து மீண்டும் பயன்படுத்தும்.", "விருந்தினர் வரும் முன் நறுக்கிய காய்."],
    ["Security Manager.", "Java 24-இல் நிரந்தரமாக முடக்கப்பட்டது.", "நீக்கிய பழைய பூட்டு."],
    ["Post quantum.", "Java 24 ML-KEM, ML-DSA சேர்த்தது. Java 27 TLS 1.3-இல் hybrid key exchange.", "புதுச் சாவி செய்பவர் வரும் முன் புதுப் பூட்டு."]
   ],
   story: ["2026", "Java 27-இல் இயல்பு மாற்றங்கள்", "2026 செப்டம்பரில் Java 27, G1-ஐ எல்லாச் சூழலிலும் இயல்பாக்கி, compact object header-ஐ இயல்பாக இயக்கியது."],
   idea: "மேம்படுத்தல் என்பது performance மாற்றம். அப்படியே சோதி.",
   more: [
    "நேர்காணல் கேள்வி: \"Java 8-இலிருந்து ஏன் மேம்படுத்த?\" பாதுகாப்புப் புதுப்பிப்பு, நல்ல collector, குறைந்த நினைவகம், வேகத் தொடக்கம், மொழி வசதி. அளந்திருந்தால் மட்டும் எண் சொல்.",
    "நேர்காணல் கேள்வி: \"AOT cache என்றால்?\" முந்திய ஓட்டத்தின் சேமித்த வேலை; தொடக்கத்தையும் warm up-ஐயும் குறைக்கும்."
   ],
   case: {
    year: "கற்பனைச் சூழல்",
    title: "குறைந்த நினைவகம், அதே code",
    body: "ஒரு குழு Java 11-இலிருந்து 25-க்கு service-ஐ மாற்றி முன்னும் பின்னும் அளந்தது. நினைவகம் குறைந்தது, நிறுத்தம் சுருங்கியது. ஒரு பழைய library-ஐ முதலில் புதுப்பிக்க வேண்டியிருந்தது.",
    lesson: "அள, மேம்படுத்து, அள."
   },
   play: {
    k: "sort",
    title: "எந்த Java?",
    how: "எந்த வெளியீட்டிலிருந்து?",
    choices: ["Java 23", "Java 24", "Java 27"],
    tones: ["tl-g", "tl-y", "tl-r"],
    items: [
     ["ZGC generational இயல்பு முறை", 0, "JEP 474."],
     ["AOT class loading and linking", 1, "JEP 483."],
     ["G1 எல்லாச் சூழலிலும் இயல்பு", 2, "JEP 523."],
     ["Security Manager நிரந்தர முடக்கம்", 1, "JEP 486."],
     ["Compact object header இயல்பு", 2, "JEP 534."],
     ["Markdown documentation comment", 0, "JEP 467."]
    ]
   },
   lab: {
    k: "ask",
    title: "Runtime பேச்சு",
    how: "JVM மேம்பாடுகள் பற்றிக் கேளுங்கள்.",
    label: "என் கேள்வி",
    btn: "கேள்",
    examples: [["Header", "What is an object header?"], ["AOT", "How do I create an AOT cache?"], ["GC", "G1 or ZGC for my service?"]]
   },
   kitT: ["நேர்காணல் பயிற்சி", "Output-ஐ ஊகி"],
   project: {
    title: "என் மேம்படுத்தல் வாதம்",
    brief: "ஒரு upgrade-க்கு வாதிடுங்கள்.",
    fields: [["a", "எதிர்பார்க்கும் இரு பலன்", "எ.கா. சிறிய heap, குறு நிறுத்தம்", 1], ["b", "எப்படி அளப்பீர்கள்?", "எ.கா. முன்னும் பின்னும் heap, pause நேரம்", 1]]
   }
  },
  {
   id: 9,
   title: "Java 26, 27, வரவிருப்பவை",
   line: "எது நிரந்தரம், எது preview, எது திட்டம் என்று அறியுங்கள்.",
   intro: "\"இவ்வாண்டு புதியது என்ன?\" என்று நேர்காணலில் கேட்கிறார். சிறந்த பதில் உண்மையையும் எதிர்பார்ப்பையும் பிரிக்கும்.",
   frames: [
    { cap: "Java 26: HTTP Client HTTP/3 பேசும்.", v: [["chat", [["user", "HttpClient.Version.HTTP_3"], ["model", "கிடைக்கிறது", "good"]]]] },
    {
     cap: "Java 26: பழைய Applet API நீக்கம்; reflection-ஆல் final field மாற்றினால் எச்சரிக்கை.",
     v: [["cards", [["applet", "நீக்கம்"], ["final", "உண்மையிலேயே final"]]]]
    },
    { cap: "Java 27: TLS 1.3-இல் post quantum key exchange; Flight Recorder-இல் ரகசியங்கள் மறைப்பு.", v: [["cards", [["TLS", "வலு"], ["JFR", "மறைப்பு"]]]] },
    { cap: "27-இல் இன்னும் preview: structured concurrency, primitive pattern, lazy constant.", v: [["cards", [["preview", "மாறலாம்"]]]] },
    { cap: "2027 மார்ச்சில் எதிர்பார்க்கும் Java 28, value class-ஐ preview ஆகத் திட்டமிடுகிறது.", v: [["cards", [["Valhalla", "திட்டமிட்ட preview"]]]] }
   ],
   outro: "நிரந்தரம், preview, திட்டம் என்று சொல்லுங்கள். அச்சொல்லே நீங்கள் Java-வைப் பின்தொடர்வதைக் காட்டும்.",
   see: "HTTP/3, நீங்கிய applet, கண்டிப்பான final, Java 27 மாற்றங்கள், preview வசதிகள், திட்டமிட்ட value class ஆகியவற்றைப் படம் காட்டுகிறது.",
   points: [
    [
     "Value class.",
     "Project Valhalla: identity இல்லாத object; JVM சுருக்கமாகச் சேமிக்கலாம். Java 28-இல் preview ஆகத் திட்டம்.",
     "எண்ணுக்குப் பெயர் அட்டை வேண்டாம்."
    ],
    ["Lazy constant.", "முதலில் தேவைப்படும்போது ஒருமுறை கணக்கிட்டு, பிறகு நிலையானதாகக் கருதப்படும். Preview.", "முதல் விருந்தினர் சொன்ன பின் சமைப்பது."],
    ["Primitive pattern.", "int, long போன்றவற்றில் pattern, switch. Preview.", "சிறு ஆணிக்கும் அதே கருவி."],
    ["மூலத்தைப் பின்தொடர்.", "openjdk.org ஒவ்வொரு வெளியீட்டின் JEP-களைப் பட்டியலிடும்.", "வதந்தி அல்ல, அறிவிப்புப் பலகை."]
   ],
   story: [
    "2026",
    "Applet-க்கு விடை",
    "1990-களில் applet web பக்கங்களில் Java ஓட்டி, Java-வைப் புகழ்பெறச் செய்தது. Browser-கள் எப்போதோ ஆதரவை நிறுத்தின; 2026 மார்ச்சில் Java 26 Applet API-ஐ நீக்கியது."
   ],
   idea: "திட்டம் மாறலாம். அப்படியே சொல்.",
   more: [
    "நேர்காணல் கேள்வி: \"Java 26 என்ன சேர்த்தது?\" HTTP Client-இல் HTTP/3, applet நீக்கம், final field மாற்ற எச்சரிக்கை, எந்த collector-உடனும் AOT object cache.",
    "நேர்காணல் கேள்வி: \"Project Valhalla என்றால்?\" Java-வுக்கு value class தரும் பணி: class-இன் நடத்தையும் primitive-க்கு நெருங்கிய நினைவகப் பயன்பாடும் உள்ள தகவல்."
   ],
   case: {
    year: "கற்பனைச் சூழல்",
    title: "நேர்மையான பதில்",
    body: "Value class பற்றிக் கேட்டபோது திவ்யா, அவை Java 28-இல் preview ஆகத் திட்டமிடப்பட்டவை, பயன்படுத்தியதில்லை என்றார். நேர்காணல் செய்பவர் தலையசைத்து மதிப்புடன் தொடர்ந்தார்.",
    lesson: "அறிவின் எல்லையில் நேர்மை நம்பிக்கை தரும்."
   },
   play: {
    k: "sort",
    title: "நிரந்தரமா, preview-ஆ, திட்டமா?",
    how: "2027 ஜனவரி நிலைப்படி.",
    choices: ["நிரந்தரம்", "Preview", "திட்டம்"],
    tones: ["tl-g", "tl-y", "tl-r"],
    items: [
     ["HttpClient-இல் HTTP/3", 0, "Java 26."],
     ["Structured concurrency", 1, "Java 27-இல் preview."],
     ["Value classes", 2, "Java 28-க்குத் திட்டமிட்ட preview."],
     ["Compact object header இயல்பாக", 0, "Java 27."],
     ["Pattern-இல் primitive type", 1, "Preview."],
     ["அடுத்த LTS ஆக Java 29", 2, "2027 செப்டம்பரில் எதிர்பார்ப்பு."]
    ]
   },
   lab: {
    k: "ask",
    title: "புதியது என்ன?",
    how: "புதிய வெளியீடுகள் பற்றிக் கேளுங்கள்.",
    label: "என் கேள்வி",
    btn: "கேள்",
    examples: [["26", "What changed in Java 26?"], ["27", "What changed in Java 27?"], ["Value", "What is a value class?"]]
   },
   kitT: ["நேர்காணல் பயிற்சி", "Output-ஐ ஊகி"],
   project: {
    title: "என் ஒரு நிமிடப் பேச்சு",
    brief: "\"புதியது என்ன\" என்பதற்குப் பதில் தயாரியுங்கள்.",
    fields: [
     ["a", "மூன்று நிரந்தர வசதி, பதிப்புடன்", "எ.கா. virtual thread 21, gatherer 24, compact file 25", 1],
     ["b", "ஒரு preview அல்லது திட்டம், அப்படியே குறித்து", "எ.கா. structured concurrency, preview", 1]
    ]
   }
  },
  {
   id: 10,
   title: "Java 8-இலிருந்து பாதுகாப்பாக மேம்படுத்தல்",
   line: "பல வேலைகள் இன்னும் பழைய Java-வில். மாற்றுவது மதிக்கப்படும் திறன்.",
   intro: "நிறுவனம் Java 8 ஓட்டுகிறது. உங்கள் பணி: திங்கள் காலை எதுவும் உடையாமல் புது LTS-க்கு மாற்று.",
   frames: [
    { cap: "முதலில் நம்பக்கூடிய test தொகுப்பு.", v: [["cards", [["test", "உங்கள் பாதுகாப்பு வலை", "good"]]]] },
    {
     cap: "Java 11, JAXB போன்ற Java EE module-களை நீக்கியது.",
     v: [["chat", [["user", "package javax.xml.bind does not exist"], ["model", "library சேர்", "bad"]]]]
    },
    { cap: "Java 17 உள் API-களை வலுவாக மூடுகிறது.", v: [["chat", [["user", "InaccessibleObjectException"], ["model", "library புதுப்பி", "bad"]]]] },
    { cap: "Build கருவியும் library-களும் முதலில் புதுப்பி.", v: [["cards", [["Maven, Gradle", "புதுப் பதிப்பு"], ["framework", "புதுப் பதிப்பு"]]]] },
    { cap: "படிப்படியாக: 8, 11, 17, 21, 25.", v: [["big", "ஒரு படி, சோதி, அடுத்தது"]] }
   ],
   outro: "Test, library, சிறு படிகள், திரும்பும் வழி.",
   see: "Test, காணாத package, மூடிய உள் API, கருவிப் புதுப்பிப்பு, upgrade படிகள் ஆகியவற்றைப் படம் காட்டுகிறது.",
   points: [
    ["ஆபத்தை முன்பே கண்டுபிடி.", "jdeps --jdk-internals உள் API பயன்பாடு; jdeprscan deprecated பயன்பாடு.", "பயணத்துக்கு முன் உடல்நலச் சோதனை."],
    ["javax, jakarta.", "பெயர் மாற்றம் Jakarta EE 9, Spring Boot 3 போன்ற framework-களுடையது; JDK-யுடையது அல்ல.", "சில சேவைகளுக்கு மட்டும் புது முகவரி."],
    ["UTF-8 இயல்பு.", "Java 18 முதல். System charset-ஐ நம்பிய பழைய code வேறுவிதமாக நடக்கலாம்.", "அதே எழுத்து, ஒப்புக்கொண்ட நெடுங்கணக்கு."],
    ["--add-opens தற்காலிகக் கட்டு.", "தடை நீக்கும்; library புதுப்பித்ததும் எடுத்துவிடு.", "பள்ளத்தின் மீது தற்காலிகப் பலகை."]
   ],
   story: [
    "2018",
    "Java 11, பெரும் சுத்தம்",
    "2018 செப்டம்பரில் Java 11, பல ஆண்டு JDK-உடன் வந்த JAXB, JAX-WS உட்பட சில module-களை நீக்கியது. பல upgrade-கள் முதலில் அங்கேதான் தடுமாறின."
   ],
   idea: "ஒன்றை மட்டும் மாற்று; திரும்ப முடிய வேண்டும்.",
   more: [
    "நேர்காணல் கேள்வி: \"எப்படி migrate செய்வீர்?\" பட்டியல், test, கருவி, library புதுப்பிப்பு, புது JDK-இல் compile, சரிசெய், test இடத்தில் ஓட்டு, அள, திரும்பும் வழியுடன் பகுதியாக வெளியிடு.",
    "நேர்காணல் கேள்வி: \"அதிகம் உடைவது எது?\" JDK உள்ளகங்களைப் பயன்படுத்தும் பழைய library, நீக்கிய module, build plugin."
   ],
   case: {
    year: "கற்பனைச் சூழல்",
    title: "வெள்ளிக்கிழமை upgrade",
    body: "ஒரு குழு வெள்ளி மாலை JDK-யையும் மூன்று library-யையும் மாற்றியது. ஏதோ தோற்றது; எந்த மாற்றம் என்று தெரியவில்லை. அடுத்த வாரம் ஒன்றொன்றாக மாற்றினர்.",
    lesson: "சிறு படிகள் காரணத்தைக் காட்டும்."
   },
   play: {
    k: "order",
    title: "Upgrade-ஐத் திட்டமிடு",
    how: "படிகளைச் சரியான வரிசையில் தொடுங்கள்.",
    items: [
     ["Library-களையும் பதிப்புகளையும் பட்டியலிடு", "உள்ளதை அறி."],
     ["Test நன்றாக உள்ளதா என உறுதிசெய்", "பாதுகாப்பு வலை."],
     ["Build கருவி, library புதுப்பி", "இன்னும் பழைய Java-வில்."],
     ["புது JDK-இல் compile, test", "சிக்கல்களைக் கண்டுபிடி."],
     ["Test server-இல் ஓட்டி அள", "உண்மை நடத்தை."],
     ["திரும்பும் வழியுடன் பகுதியாக வெளியிடு", "பாதுகாப்பு."]
    ],
    done: "Senior ஏற்கும் திட்டம்."
   },
   lab: {
    k: "ask",
    title: "Migration உதவி",
    how: "Upgrade பிழையை, நிறுவனப் பெயர் இன்றி ஒட்டுங்கள்.",
    label: "பிழை அல்லது கேள்வி",
    btn: "கேள்",
    examples: [
     ["JAXB", "package javax.xml.bind does not exist"],
     ["Open", "InaccessibleObjectException: module java.base does not open java.lang"],
     ["திட்டம்", "We are on Java 8 with Spring. Where do we start?"]
    ]
   },
   kitT: ["நேர்காணல் பயிற்சி", "Output-ஐ ஊகி"],
   project: {
    title: "என் migration திட்டம்",
    brief: "கற்பனைப் பழைய app-க்கு upgrade திட்டமிடுங்கள்.",
    fields: [
     ["a", "முதல் மூன்று படி", "எ.கா. test, library பட்டியல், build கருவிப் புதுப்பிப்பு", 1],
     ["b", "திரும்பும் வழி", "எ.கா. பழைய build-ஐ ஒரு வாரம் தயாராக வை", 1]
    ]
   }
  }
 ],
 chapters: [
  {
   id: "d0",
   title: "புது வசதிகளைப் பாதுகாப்பாக முயலுங்கள்",
   sub: "jshell, இரண்டாம் JDK, preview கொடி",
   beats: [
    { t: "scene", clip: "c-typing", line: "வசதி பற்றிப் படிப்பது போதாது. ஓட்டிப் பாருங்கள்." },
    {
     t: "cards",
     numbered: true,
     title: "நான்கு படி",
     items: [
      ["இரண்டாம் JDK நிறுவு", "பழையதை வைத்திரு. 25 அல்லது புதியதைத் தனிக் கோப்புறையில் முயல்."],
      ["jshell", "ஒரு வரி தட்டி விடை பார்."],
      ["ஒற்றைக் கோப்பு", "java Demo.java, build இன்றி."],
      ["Preview", "java --enable-preview --source 27 Demo.java, பயிற்சிக்கு மட்டும்."]
     ]
    },
    { t: "note", warn: true, text: "அனுமதியின்றிக் கல்லூரி, அலுவலகக் கணினியின் Java-வை மாற்றாதீர். Preview வசதியை ஒருபோதும் வெளியிடாதீர்." },
    { t: "say", big: "வாரத்துக்கு ஒரு வசதி.", text: "அதில் பத்து வரி எழுதுங்கள். எந்தப் பதிப்பில் நிரந்தரமானது என்று குறியுங்கள்." }
   ]
  },
  {
   id: "d1",
   title: "மூழ்காமல் புதுப்பித்துக்கொள்ளுங்கள்",
   sub: "மாறும் மொழிக்கு அமைதியான பழக்கம்",
   beats: [
    { t: "scene", clip: "c-library", line: "Java மாறிக்கொண்டே இருக்கும். சிறு பழக்கம் உங்களைப் புதுமையாக வைக்கும்." },
    {
     t: "cards",
     numbered: true,
     title: "எங்கே பார்ப்பது",
     items: [
      ["openjdk.org", "ஒவ்வொரு வெளியீட்டின் JEP பட்டியல்."],
      ["dev.java, inside.java", "Java குழுவின் வழிகாட்டிகள், பேச்சுகள்."],
      ["Release notes", "மாறியவை, நீங்கியவை."],
      ["உங்கள் குறிப்பு", "வசதி, பதிப்பு, நிரந்தரமா preview-ஆ."]
     ]
    },
    { t: "note", text: "இப்பாடநெறி 2027 ஜனவரியில் எழுதப்பட்டது. அதற்குப் பிந்தையவற்றுக்கு அதிகாரப்பூர்வப் பக்கங்களை நம்புங்கள்." },
    { t: "say", big: "ஆண்டுக்கு இருமுறை, ஒரு மணி நேரம்.", text: "ஒவ்வொரு மார்ச், செப்டம்பரிலும் புது வெளியீட்டின் பட்டியலைப் படியுங்கள்." }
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
  name: "சுருங்கும் நிரல்",
  steps: [
   { say: "பழைய Hello நிரல். ஐந்து வரி சடங்கு, ஒரு வரிதான் வேலை.", show: "📜📜📜📜📜 👋" },
   { say: "நாட்காட்டியை 2025-க்கு ஆட்டுகிறேன்…", wave: true, show: "📅 ✨" },
   { say: "void main, IO.println, முடிந்தது. இயந்திரம் இன்னும் class கட்டுகிறது. நீங்கள் எழுத வேண்டியதில்லை.", show: "👋 ✅" }
  ]
 },
 final: {
  title: "இறுதித் திட்டம்: உங்கள் நிரலை விளக்குங்கள்",
  sub: "சிறு பழைய நடை நிரலைப் புது வசதிகளால் மாற்றி எழுதுங்கள். என்ன மாறியது, எந்தப் பதிப்பிலிருந்து என்று முன்வையுங்கள். Friend-இடம் சரிபார்த்துச் சமர்ப்பியுங்கள். நீங்களே எழுதியதை நேர்மையாகச் சொல்லுங்கள்.",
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
  welcome1: "வணக்கம். நான் **Friend**. Java ஆண்டுக்கு இருமுறை மாறுகிறது. இப்பாடநெறியில் அமைதியாக, உண்மைகளுடன் பிடித்துக்கொள்வோம்.",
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
  metaTitle: "புதிய Java வசதிகள்: Java 17, 21, 25, 26, 27, நேர்காணல் கேள்விகள், ₹99 | Aadhirai Innovations",
  metaDesc: "Java-வில் புதியவை: record, sealed class, pattern matching, virtual thread, Java 25, 26, 27, Java 8-இலிருந்து மேம்படுத்தல், நேர்காணல் கேள்விகளுடன். ₹99 நான்கு Java பாடநெறிகளையும் திறக்கும்.",
  h1: "Java-வில் புதியது என்ன என்று அறியுங்கள்.",
  lede: "Java 9 முதல் 27 வரை: புது syntax, virtual thread, இலகுவான JVM, பாதுகாப்பான upgrade; 2027 ஜனவரியில் சரிபார்த்தவை. ஒரே முறை ₹99 நான்கு Java பாடநெறிகளையும் திறக்கும். எல்லாத் திரையையும் கேட்கலாம்.",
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
   "உங்கள் project Java 8 என்கிறது.",
   "புதிய வெளியீடு Java 27. இடையில் என்ன விட்டீர்கள்?",
   "Record, pattern, virtual thread, Java 25, அதற்கப்பாலும்: எளிய சொற்களில்.",
   "ஒவ்வொரு பாடத்திலும் நேர்காணல் கேள்விகள்; நிரந்தரம், preview, திட்டம் தெளிவாக.",
   "புதிய Java. பிடித்துக்கொள்ளுங்கள், நேர்மையாக இருங்கள்."
  ],
  outH: "இந்தப் பாடநெறிக்குப் பிறகு",
  out: [
   ["Java வெளியீடுகளை விளக்கலாம்", "LTS, preview, திட்டம்."],
   ["நவீன Java எழுதலாம்", "var, switch, record, pattern."],
   ["Virtual thread பயன்பாடு", "வரம்புகளும் தெரியும்."],
   ["Java 25 கொண்டுவந்தவை", "உதாரணங்களுடன்."],
   ["26, 27 பற்றிப் பேசலாம்", "துல்லியமாக."],
   ["Upgrade திட்டமிடலாம்", "படிப்படியாக."]
  ],
  whoH: "யாருக்கு இது?",
  who: [
   "இன்னும் Java 8-இல் உள்ள developer-கள்",
   "நேர்காணலுக்கு முன் மாணவர்கள்",
   "பிற Java பாடநெறி கற்றவர்கள்",
   "Upgrade திட்டமிடும் team lead-கள்",
   "இடைவெளிக்குப் பின் திரும்புபவர்கள்",
   "புதியவற்றை விரும்பும் எவரும்"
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
  freeL: ["பாடம் 1, Java வெளியீடுகள், பாடம் 5, Virtual thread", "எல்லாப் பாடங்களின் முன்னோட்டப் படங்கள்", "தினமும் சில AI முயற்சிகள்"],
  startFree: "இலவசமாகத் தொடங்கு",
  navAll: "எல்லாப் பாடநெறிகள்",
  navLessons: "பாடங்கள்",
  navPrice: "விலை",
  faqH: "கேள்விகள்",
  faq: [
   [
    "இப்பாடநெறி எவ்வளவு புதுமையானது?",
    "தகவல்கள் 2027 ஜனவரியில், Java 27 வரை சரிபார்க்கப்பட்டன. Java ஆண்டுக்கு இருமுறை வெளியாகிறது; புதியவற்றுக்கு openjdk.org பாருங்கள்."
   ],
   ["முன்பே என்ன தெரிய வேண்டும்?", "Java அடிப்படை. புதிது என்றால் Java அடிப்படையில் தொடங்குங்கள்; அதே கட்டணம் அதையும் திறக்கும்."],
   ["வினா எவ்வளவு கடினம்?", "ஒவ்வொரு பாடத்திலும் 10 நேர்காணல் பாணிக் கேள்விகள்; 9 சரியாக வேண்டும். எத்தனை முறையும் முயலலாம்."],
   [
    "Oracle தேர்வுக்கு உதவுமா?",
    "Java SE 21 Developer Professional (1Z0-830) தேர்வில் Java 21 வரை பல வசதிகள் உண்டு. இப்பாடநெறிகள் நல்ல தயாரிப்பு; அதிகாரப்பூர்வமானவை அல்ல; பயிற்சித் தேர்வுகளுக்கும் Oracle-இன் தலைப்புப் பட்டியலுக்கும் மாற்று அல்ல."
   ],
   ["மற்ற Java பாடநெறிகள் சேருமா?", "ஆம். ஒரே முறை ₹99 நான்கையும் ஒரு வருடம் திறக்கும்."],
   ["இது Oracle சான்றிதழா?", "இல்லை. இது Aadhirai Innovations-இன் பாடநெறிச் சான்றிதழ். Java, Oracle-இன் வர்த்தகக் குறி. Oracle-உடன் தொடர்பு இல்லை."]
  ],
  homeTitle: "புதிய Java: Java 9 முதல் 27 வரை",
  homeLine: "Record, pattern, virtual thread, Java 25, 26, 27, Java 8-இலிருந்து மேம்படுத்தல், நேர்காணல் கேள்விகளுடன்.",
  hours: "ஏறத்தாழ 3 மணி நேரம்",
  level: "Java அடிப்படை தெரிந்தவர்"
 }
};
