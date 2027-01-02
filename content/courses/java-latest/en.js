// English words of the java-latest course. Same shape as java-basics. Rules: docs/COURSE_TEMPLATE.md
module.exports = {
 title: "Latest Java",
 subtitle: "What is new from Java 9 to Java 27, and what is coming",
 stages: ["New ways to write", "New ways to run", "Newest releases and upgrading"],
 lessons: [
  {
   id: 1,
   title: "How Java releases work",
   line: "A new Java every six months. Which one do you use?",
   intro: "A job advertisement says Java 8. Your laptop has Java 17. The news talks about Java 27. What is going on?",
   frames: [
    { cap: "Since 2017, a new version comes every March and September.", v: [["cards", [["March", "even numbers"], ["September", "odd numbers"]]]] },
    { cap: "Some are long term support, LTS.", v: [["cards", [["8, 11, 17", "LTS"], ["21, 25", "LTS", "good"]]]] },
    { cap: "Java 25, September 2025, is the latest LTS.", v: [["big", "25 LTS"]] },
    { cap: "Java 27 came in September 2026. It is not LTS.", v: [["cards", [["27", "newest, short support"]]]] },
    { cap: "The next LTS is expected to be Java 29, in September 2027.", v: [["cards", [["29", "planned LTS"]]]] }
   ],
   outro: "Companies mostly run LTS versions. Learners should know the newest ideas.",
   see: "The film shows the six month rhythm, the long term versions, Java 25, Java 27 and the expected Java 29.",
   points: [
    [
     "JDK, and who builds it.",
     "OpenJDK is the open project. Oracle, Eclipse Adoptium, Amazon, Microsoft and others ship builds of it.",
     "One recipe, many bakeries."
    ],
    ["JEP.", "A JDK Enhancement Proposal describes each larger change, with a number.", "A written proposal before the building starts."],
    ["Preview and incubator.", "A preview feature must be switched on and may change. Do not use it in production.", "A trial dish, not yet on the menu."],
    ["Check the licence and support.", "Free updates depend on the vendor and the version.", "Warranty differs by shop."]
   ],
   story: [
    "2017",
    "A faster rhythm",
    "Java 9 arrived in September 2017, more than three years after Java 8. Oracle then moved to a release every six months, so that finished features would not wait for big ones."
   ],
   idea: "Learn the new, run the supported.",
   more: [
    "Interview question: \"Which Java versions have you used, and what did you like?\" Name one feature per version with a small example, and be honest about what you only read.",
    "Interview question: \"What is an LTS release?\" One that vendors support with updates for years."
   ],
   case: {
    year: "Scenario",
    title: "Preview in production",
    body: "A team used a preview feature because it looked neat. The next version changed its method names and the build broke. They removed it and waited.",
    lesson: "Preview is for trying, not for shipping."
   },
   play: {
    k: "sort",
    title: "LTS or not?",
    how: "Is it a long term support release?",
    choices: ["LTS", "Not LTS"],
    tones: ["tl-g", "tl-y"],
    items: [
     ["Java 8", 0, "LTS."],
     ["Java 11", 0, "LTS."],
     ["Java 17", 0, "LTS."],
     ["Java 22", 1, "A six month release."],
     ["Java 25", 0, "The latest LTS."],
     ["Java 27", 1, "Newest, not LTS."]
    ]
   },
   lab: {
    k: "ask",
    title: "Version questions",
    how: "Ask about versions and releases.",
    label: "My question",
    btn: "Ask",
    examples: [["Choose", "Which Java should a new project use?"], ["Preview", "How do I switch on a preview feature?"], ["Quiz", "Quiz me on Java versions"]],
    system: "You are an exact and friendly Java interviewer and teacher. Topic: Java release cadence, LTS and JEPs. Use short code of at most 12 lines. Say the exact output or compile error and the rule behind it. If asked to quiz, ask one question and wait. Say which Java version a feature needs. If unsure, say so. Under 140 words. Facts as of January 2027: Java 25 is the latest long term support release, Java 27 the latest release. Say when a feature is preview. If asked about anything newer, say you are not sure and point to openjdk.org."
   },
   kit: [
    [
     "Interview drill",
     "a strict but kind Java interviewer",
     "Ask me 5 interview questions on Java releases, one at a time, and score each out of 5.",
     "Show a better answer only after I try."
    ],
    [
     "Predict the output",
     "a Java exam setter",
     "Give me a tricky snippet on Java releases and ask what it prints or whether it compiles.",
     "One at a time. Explain after my answer."
    ]
   ],
   project: {
    title: "My version plan",
    brief: "Find the Java version on your computer.",
    fields: [
     ["a", "Which version, and how did you check?", "e.g. 21, with java -version", 1],
     ["b", "Which version would you choose for a new project, and why?", "e.g. 25, because it is the latest LTS", 1]
    ],
    rubric: "Check that the answer is correct and in the learner's own words, with a real reason. Praise first, then correct the biggest gap."
   }
  },
  {
   id: 2,
   title: "var, switch expressions and text blocks",
   line: "Less typing, same strictness.",
   intro: "The same idea in old Java took ten lines. These three changes make everyday code lighter.",
   frames: [
    {
     cap: "var lets the compiler work out a local type. Java 10.",
     v: [["chat", [["user", "var list = new ArrayList<String>();"], ["model", "it is an ArrayList<String>", "good"]]]]
    },
    { cap: "A switch can give a value. Java 14.", v: [["cards", [["var d = switch (n) {", "case 1 -> \"One\";"]]]] },
    { cap: "yield gives a value from a block.", v: [["chat", [["user", "default -> { yield \"Other\"; }"], ["model", "value of the switch", "good"]]]] },
    { cap: "Text blocks hold many lines. Java 15.", v: [["cards", [["\"\"\"", "JSON and SQL, readable", "good"]]]] },
    { cap: "var is not for fields or parameters.", v: [["chat", [["user", "private var x;"], ["model", "compile error", "bad"]]]] }
   ],
   outro: "Still strongly typed. Just less to write.",
   see: "The film shows var, a switch that returns a value, yield, a text block and a field that cannot be var.",
   points: [
    ["var needs a value.", "var x; and var y = null; do not compile.", "A label cannot be printed before you know the item."],
    ["Exhaustive switch.", "A switch expression must cover all values, or have default.", "Every door on the corridor needs a sign."],
    ["Arrow form.", "No fall through, and several labels: case 6, 7 -> \"weekend\".", "One sign for two doors."],
    ["Text block indentation.", "The common leading spaces are removed, decided by the closing quotes.", "The margin of a letter."]
   ],
   story: [
    "2018",
    "var arrives",
    "Java 10, released in March 2018, added var for local variables. Many feared Java would become loosely typed. It did not: the type is fixed when the code is compiled."
   ],
   idea: "Use the short form when the type is still clear to a reader.",
   more: [
    "Interview question: \"Is var dynamic typing?\" No. The compiler infers one static type.",
    "Interview question: \"Statement switch against expression switch?\" The expression gives a value, must be exhaustive and uses yield in blocks."
   ],
   case: {
    year: "Scenario",
    title: "The unreadable var",
    body: "A reviewer found var r = process(d); and could not tell what r was. Writing the type, or a better name, made the line clear.",
    lesson: "Short code still has readers."
   },
   play: {
    k: "sort",
    title: "Compiles?",
    how: "Will javac accept it?",
    choices: ["Compiles", "Error"],
    tones: ["tl-g", "tl-y"],
    items: [
     ["var n = 5;", 0, "int."],
     ["var x;", 1, "No value to infer from."],
     ["var s = null;", 1, "null has no type."],
     ["for (var i = 0; i < 3; i++) {}", 0, "Allowed."],
     ["var[] a = new int[2];", 1, "var cannot be an array type."],
     ["var m = new HashMap<String, Integer>();", 0, "Clear and allowed."]
    ]
   },
   lab: {
    k: "ask",
    title: "Modernise it",
    how: "Paste old style code. Try it yourself, then ask.",
    label: "Old code",
    btn: "Ask",
    examples: [
     ["Switch", "switch(d){case 1: s=\"Mon\"; break; case 2: s=\"Tue\"; break; default: s=\"?\";}"],
     ["Text", "String json = \"{\\n  \\\"a\\\": 1\\n}\";"],
     ["var", "Map<String, List<Integer>> m = new HashMap<String, List<Integer>>();"]
    ],
    system: "You are an exact and friendly Java interviewer and teacher. Topic: var, switch expressions and text blocks. Use short code of at most 12 lines. Say the exact output or compile error and the rule behind it. If asked to quiz, ask one question and wait. Say which Java version a feature needs. If unsure, say so. Under 140 words. Facts as of January 2027: Java 25 is the latest long term support release, Java 27 the latest release. Say when a feature is preview. If asked about anything newer, say you are not sure and point to openjdk.org."
   },
   kit: [
    [
     "Interview drill",
     "a strict but kind Java interviewer",
     "Ask me 5 interview questions on var, switch and text blocks, one at a time, and score each out of 5.",
     "Show a better answer only after I try."
    ],
    [
     "Predict the output",
     "a Java exam setter",
     "Give me a tricky snippet on var, switch and text blocks and ask what it prints or whether it compiles.",
     "One at a time. Explain after my answer."
    ]
   ],
   project: {
    title: "My modern lines",
    brief: "Rewrite one piece of your code.",
    fields: [
     ["a", "Before and after", "e.g. a ten line switch became four arrows", 1],
     ["b", "When would you not use var?", "e.g. when the type is not clear from the right side", 1]
    ],
    rubric: "Check that the answer is correct and in the learner's own words, with a real reason. Praise first, then correct the biggest gap."
   }
  },
  {
   id: 3,
   title: "Records and sealed classes",
   line: "Say exactly which shapes exist.",
   intro: "A payment is cash, card or UPI, and nothing else. Can the compiler know that? Since Java 17, yes.",
   frames: [
    { cap: "A record carries data. Java 16.", v: [["cards", [["record Card(String last4)", "short and complete"]]]] },
    { cap: "A sealed type names its children. Java 17.", v: [["cards", [["sealed interface Pay", "permits Cash, Card, Upi"]]]] },
    { cap: "Others cannot join.", v: [["chat", [["user", "class Crypto implements Pay"], ["model", "compile error", "bad"]]]] },
    { cap: "Each child says final, sealed or non-sealed.", v: [["cards", [["final", "stop"], ["non-sealed", "open again"]]]] },
    { cap: "A switch over a sealed type needs no default.", v: [["cards", [["all cases listed", "compiler checks", "good"]]]] }
   ],
   outro: "Records say what data is. Sealed types say what kinds exist.",
   see: "The film shows a record, a sealed interface, a rejected class, the three child words and a complete switch.",
   points: [
    ["permits.", "Lists the allowed children. It may be left out when they are in the same file.", "A guest list at the door."],
    ["Child rules.", "Each permitted class is final, sealed or non-sealed. Records are already final.", "Closed, guarded or open."],
    ["Why it helps.", "Add a new kind and the compiler shows every switch that must change.", "A new item on the menu flags every price list."],
    ["Same module or package.", "Permitted children must be in the same module, or the same package for unnamed modules.", "Family lives under one roof."]
   ],
   story: [
    "2021",
    "Sealed classes are final",
    "Sealed classes became a permanent feature in Java 17, released in September 2021, after two preview rounds. Together with records they let Java describe data the way functional languages have long done."
   ],
   idea: "Close the set, and let the compiler do the checking.",
   more: [
    "Interview question: \"Sealed against final?\" final allows no child. sealed allows a chosen list.",
    "Interview question: \"Why no default in a switch over a sealed type?\" Without default, a new child causes a compile error, which is what you want."
   ],
   case: {
    year: "Scenario",
    title: "The forgotten payment type",
    body: "A new wallet type was added, and one report silently treated it as cash because of a default branch. After sealing the type and removing default, the compiler found three such places.",
    lesson: "default can hide a missing case."
   },
   play: {
    k: "sort",
    title: "Allowed?",
    how: "Will it compile?",
    choices: ["Yes", "No"],
    tones: ["tl-g", "tl-y"],
    items: [
     ["A record listed in permits", 0, "Records are final."],
     ["A permitted class with no final, sealed or non-sealed", 1, "One of them is required."],
     ["A class not in permits extends the sealed class", 1, "Refused."],
     ["A non-sealed child being extended freely", 0, "Open again."],
     ["A sealed interface with an enum as a child", 0, "Enums are implicitly closed."],
     ["A record extending a sealed class", 1, "Records cannot extend classes."]
    ]
   },
   lab: {
    k: "ask",
    title: "Model it",
    how: "Describe a fixed set of kinds. Sketch it, then ask.",
    label: "My kinds",
    btn: "Ask",
    examples: [["Shape", "Circle, square and triangle with their area"], ["Result", "Success with data, or failure with a reason"], ["Quiz", "Quiz me on sealed classes"]],
    system: "You are an exact and friendly Java interviewer and teacher. Topic: records and sealed types. Use short code of at most 12 lines. Say the exact output or compile error and the rule behind it. If asked to quiz, ask one question and wait. Say which Java version a feature needs. If unsure, say so. Under 140 words. Facts as of January 2027: Java 25 is the latest long term support release, Java 27 the latest release. Say when a feature is preview. If asked about anything newer, say you are not sure and point to openjdk.org."
   },
   kit: [
    [
     "Interview drill",
     "a strict but kind Java interviewer",
     "Ask me 5 interview questions on records and sealed classes, one at a time, and score each out of 5.",
     "Show a better answer only after I try."
    ],
    [
     "Predict the output",
     "a Java exam setter",
     "Give me a tricky snippet on records and sealed classes and ask what it prints or whether it compiles.",
     "One at a time. Explain after my answer."
    ]
   ],
   project: {
    title: "My closed set",
    brief: "Model a result type.",
    fields: [
     ["a", "Your sealed type and children", "e.g. sealed interface Result permits Ok, Fail", 1],
     ["b", "What does the compiler now check?", "e.g. that each switch handles both", 1]
    ],
    rubric: "Check that the answer is correct and in the learner's own words, with a real reason. Praise first, then correct the biggest gap."
   }
  },
  {
   id: 4,
   title: "Pattern matching",
   line: "Test and take apart in one step.",
   intro: "if (o instanceof String) { String s = (String) o; ... } We wrote the type three times. Not any more.",
   frames: [
    { cap: "instanceof can bind a name. Java 16.", v: [["chat", [["user", "if (o instanceof String s)"], ["model", "s is ready to use", "good"]]]] },
    { cap: "switch can match types. Java 21.", v: [["cards", [["case Integer i -> ...", "case String s -> ..."]]]] },
    { cap: "A record pattern takes it apart. Java 21.", v: [["chat", [["user", "case Point(int x, int y)"], ["model", "x and y at once", "good"]]]] },
    { cap: "when adds a condition.", v: [["cards", [["case Integer i when i > 0", "positive"]]]] },
    { cap: "_ means I do not need this. Java 22.", v: [["chat", [["user", "case Point(int x, _)"], ["model", "y ignored", "good"]]]] }
   ],
   outro: "Order matters: specific cases before general ones.",
   see: "The film shows instanceof with a name, a type switch, a record taken apart, a when guard and an underscore.",
   points: [
    ["Scope follows logic.", "if (!(o instanceof String s)) return; After this line s is in scope.", "Past the gate, you are known."],
    ["null in switch.", "Without case null, a null still throws NullPointerException.", "An empty envelope needs its own rule."],
    ["Dominance.", "case Object o before case String s does not compile.", "A wide net first leaves nothing for the narrow one."],
    ["Nested patterns.", "case Line(Point(var x1, _), var end) reaches inside.", "Opening a box within a box."]
   ],
   story: [
    "2023",
    "Patterns reach switch",
    "Java 21, released in September 2023, made pattern matching for switch and record patterns permanent, together with virtual threads. It is one of the most useful releases in years."
   ],
   idea: "Let the compiler cast for you.",
   more: [
    "Interview question: \"What problem does pattern matching solve?\" It removes the test then cast, which could disagree, and with sealed types gives complete, checked branching.",
    "Interview question: \"Is primitive type in patterns ready?\" It was still a preview feature in Java 27."
   ],
   case: {
    year: "Scenario",
    title: "The long if chain",
    body: "An event handler had fifteen if and cast blocks. One cast did not match its test and failed in production. A switch over a sealed type made that mistake impossible.",
    lesson: "One test, one name, no cast."
   },
   play: {
    k: "sort",
    title: "What happens?",
    how: "Compiles or not?",
    choices: ["Compiles", "Error"],
    tones: ["tl-g", "tl-y"],
    items: [
     ["if (o instanceof String s && s.length() > 2)", 0, "s is safe on the right of &&."],
     ["if (o instanceof String s || s.length() > 2)", 1, "s may not be bound."],
     ["case Integer i when i > 0 -> before case Integer i ->", 0, "Specific first."],
     ["case Object x -> before case String s ->", 1, "The first dominates."],
     ["case null, default ->", 0, "Allowed since Java 21."],
     ["case Point(var x, var y) -> for a record Point", 0, "A record pattern."]
    ]
   },
   lab: {
    k: "ask",
    title: "Pattern puzzles",
    how: "Predict, then ask.",
    label: "Code and guess",
    btn: "Ask",
    examples: [
     ["Null", "switch (s) { case \"a\" -> 1; default -> 2; } when s is null"],
     ["Guard", "case Integer i when i > 5 with value 3"],
     ["Nested", "Match a line of two points"]
    ],
    system: "You are an exact and friendly Java interviewer and teacher. Topic: pattern matching for instanceof and switch, record patterns. Use short code of at most 12 lines. Say the exact output or compile error and the rule behind it. If asked to quiz, ask one question and wait. Say which Java version a feature needs. If unsure, say so. Under 140 words. Facts as of January 2027: Java 25 is the latest long term support release, Java 27 the latest release. Say when a feature is preview. If asked about anything newer, say you are not sure and point to openjdk.org."
   },
   kit: [
    [
     "Interview drill",
     "a strict but kind Java interviewer",
     "Ask me 5 interview questions on pattern matching, one at a time, and score each out of 5.",
     "Show a better answer only after I try."
    ],
    [
     "Predict the output",
     "a Java exam setter",
     "Give me a tricky snippet on pattern matching and ask what it prints or whether it compiles.",
     "One at a time. Explain after my answer."
    ]
   ],
   project: {
    title: "My pattern",
    brief: "Rewrite a cast chain.",
    fields: [["a", "Your switch", "e.g. case Circle c -> ...; case Square s -> ...", 1], ["b", "Why is it safer?", "e.g. no separate cast, and all kinds are checked", 1]],
    rubric: "Check that the answer is correct and in the learner's own words, with a real reason. Praise first, then correct the biggest gap."
   }
  },
  {
   id: 5,
   title: "Virtual threads",
   line: "A million waiting tasks, and simple code.",
   intro: "One thread per request is easy to read but costly. Reactive code is cheap but hard to read. Virtual threads aim to give both.",
   frames: [
    { cap: "A platform thread is tied to an operating system thread.", v: [["cards", [["platform", "costly, few thousand"]]]] },
    { cap: "A virtual thread is managed by the JVM. Final in Java 21.", v: [["cards", [["virtual", "cheap, very many", "good"]]]] },
    { cap: "When it waits, it steps off its carrier.", v: [["cards", [["waiting", "unmounted"], ["carrier", "runs another"]]]] },
    { cap: "Do not pool them.", v: [["chat", [["user", "Executors .newVirtualThreadPerTaskExecutor()"], ["model", "one per task", "good"]]]] },
    { cap: "Java 24 removed most pinning inside synchronized.", v: [["cards", [["JEP 491", "less pinning"]]]] }
   ],
   outro: "Great for waiting work, no help for heavy calculation.",
   see: "The film shows a costly platform thread, many cheap virtual threads, unmounting while waiting, one per task and the pinning fix.",
   points: [
    ["Same API.", "They are still java.lang.Thread. Thread.ofVirtual() .start(task).", "Same steering wheel, lighter car."],
    ["Limit resources, not threads.", "Use a Semaphore to protect a database with few connections.", "Many customers, three counters."],
    ["ThreadLocal with care.", "A million threads mean a million copies.", "A bag for each of a million people."],
    ["Structured concurrency.", "Treats related tasks as one unit. Still preview in Java 27.", "A family trip: all come home together."]
   ],
   story: [
    "2023",
    "Project Loom delivers",
    "Virtual threads came from Project Loom, which worked on them for several years. They were previewed in Java 19 and 20 and became permanent in Java 21."
   ],
   idea: "Write simple blocking code, and let the JVM share the threads.",
   more: [
    "Interview question: \"Platform against virtual?\" Who schedules it, memory cost, how many, and what happens on blocking.",
    "Interview question: \"When not to use them?\" CPU heavy work, and never as a pool to limit load."
   ],
   case: {
    year: "Scenario",
    title: "The database that drowned",
    body: "A team moved to virtual threads and sent 20,000 queries at once to a database that allowed 100 connections. A Semaphore and a connection pool restored order.",
    lesson: "Removing one limit shows the next."
   },
   play: {
    k: "sort",
    title: "Good fit?",
    how: "Are virtual threads a good fit?",
    choices: ["Good fit", "Poor fit"],
    tones: ["tl-g", "tl-y"],
    items: [
     ["10,000 calls waiting on web services", 0, "Mostly waiting."],
     ["Encoding a long video", 1, "CPU bound."],
     ["A server with one thread per request", 0, "Simple and scalable."],
     ["A pool of 8 virtual threads to limit load", 1, "Use a Semaphore."],
     ["Many slow database reads with a limit", 0, "Good, with limits."],
     ["A tight maths loop", 1, "No waiting to share."]
    ]
   },
   lab: {
    k: "ask",
    title: "Thread talk",
    how: "Ask about virtual threads.",
    label: "My question",
    btn: "Ask",
    examples: [["Code", "Show a task executor with virtual threads"], ["Pin", "What is pinning?"], ["Quiz", "Quiz me on virtual threads"]],
    system: "You are an exact and friendly Java interviewer and teacher. Topic: virtual threads and structured concurrency. Use short code of at most 12 lines. Say the exact output or compile error and the rule behind it. If asked to quiz, ask one question and wait. Say which Java version a feature needs. If unsure, say so. Under 140 words. Facts as of January 2027: Java 25 is the latest long term support release, Java 27 the latest release. Say when a feature is preview. If asked about anything newer, say you are not sure and point to openjdk.org."
   },
   kit: [
    [
     "Interview drill",
     "a strict but kind Java interviewer",
     "Ask me 5 interview questions on virtual threads, one at a time, and score each out of 5.",
     "Show a better answer only after I try."
    ],
    [
     "Predict the output",
     "a Java exam setter",
     "Give me a tricky snippet on virtual threads and ask what it prints or whether it compiles.",
     "One at a time. Explain after my answer."
    ]
   ],
   project: {
    title: "My answer",
    brief: "Explain virtual threads simply.",
    fields: [
     ["a", "What problem do they solve?", "e.g. many waiting requests without reactive code", 1],
     ["b", "One limit you still need", "e.g. database connections", 1]
    ],
    rubric: "Check that the answer is correct and in the learner's own words, with a real reason. Praise first, then correct the biggest gap."
   }
  },
  {
   id: 6,
   title: "Newer collections and streams",
   line: "First, last, reversed, and your own stream steps.",
   intro: "What is the last item of a list? For years the answer was list.get(list.size() - 1). Java 21 made it read like English.",
   frames: [
    { cap: "Sequenced collections share first and last. Java 21.", v: [["cards", [["getFirst()", "getLast()"], ["reversed()", "a view"]]]] },
    { cap: "reversed is a view, not a copy.", v: [["chat", [["user", "list.reversed().getFirst()"], ["model", "the last item", "good"]]]] },
    { cap: "Gatherers add your own middle steps. Java 24.", v: [["cards", [["stream.gather(...)", "windows, scans and more"]]]] },
    { cap: "windowFixed groups items.", v: [["chat", [["user", "1..5 windowFixed(2)"], ["model", "[1,2] [3,4] [5]", "good"]]]] },
    { cap: "_ names what you will not use. Java 22.", v: [["cards", [["catch (Exception _)", "on purpose"]]]] }
   ],
   outro: "Small additions that remove daily clumsiness.",
   see: "The film shows first and last, a reversed view, gatherers, fixed windows and an unused name.",
   points: [
    [
     "Which types?",
     "List and Deque are sequenced collections. LinkedHashSet is a sequenced set, LinkedHashMap a sequenced map.",
     "Things that have a clear front and back."
    ],
    ["Empty collection.", "getFirst on an empty list throws NoSuchElementException.", "Asking for the first in an empty queue."],
    ["Built in gatherers.", "windowFixed, windowSliding, fold, scan and mapConcurrent.", "Ready moulds for the stream."],
    ["When to use collectors.", "collect ends the stream. gather stays in the middle.", "A station on the line, against the end of the line."]
   ],
   story: [
    "2024",
    "Underscore gets a job",
    "Java 22, released in March 2024, allowed _ for unused variables and patterns. A single underscore had stopped being a legal name in Java 9, which made room for this."
   ],
   idea: "Use the method that says what you mean.",
   more: [
    "Interview question: \"How do you get the last element now?\" getLast() on a sequenced collection, from Java 21.",
    "Interview question: \"What are stream gatherers?\" Custom intermediate operations, final in Java 24."
   ],
   case: {
    year: "Scenario",
    title: "The off by one report",
    body: "A report took list.get(list.size()) for the newest entry and failed. getLast() says the same thing without arithmetic.",
    lesson: "Less arithmetic, fewer mistakes."
   },
   play: {
    k: "sort",
    title: "Which version?",
    how: "Which release made it permanent?",
    choices: ["Java 21", "Java 22", "Java 24"],
    tones: ["tl-g", "tl-y", "tl-r"],
    items: [
     ["getFirst and getLast on lists", 0, "Sequenced collections."],
     ["Unnamed variables _", 1, "Java 22."],
     ["Stream gatherers", 2, "Java 24."],
     ["reversed() view", 0, "Java 21."],
     ["The Foreign Function and Memory API", 1, "Java 22."],
     ["The Class-File API", 2, "Java 24."]
    ]
   },
   lab: {
    k: "ask",
    title: "Try the new",
    how: "Say what you want from a list or stream.",
    label: "My task",
    btn: "Ask",
    examples: [["Window", "Average of each three neighbouring prices"], ["Last", "Newest order in a list"], ["Quiz", "Quiz me on sequenced collections"]],
    system: "You are an exact and friendly Java interviewer and teacher. Topic: sequenced collections, stream gatherers and unnamed variables. Use short code of at most 12 lines. Say the exact output or compile error and the rule behind it. If asked to quiz, ask one question and wait. Say which Java version a feature needs. If unsure, say so. Under 140 words. Facts as of January 2027: Java 25 is the latest long term support release, Java 27 the latest release. Say when a feature is preview. If asked about anything newer, say you are not sure and point to openjdk.org."
   },
   kit: [
    [
     "Interview drill",
     "a strict but kind Java interviewer",
     "Ask me 5 interview questions on newer collections and streams, one at a time, and score each out of 5.",
     "Show a better answer only after I try."
    ],
    [
     "Predict the output",
     "a Java exam setter",
     "Give me a tricky snippet on newer collections and streams and ask what it prints or whether it compiles.",
     "One at a time. Explain after my answer."
    ]
   ],
   project: {
    title: "My use",
    brief: "Find two places for these features.",
    fields: [
     ["a", "One use of a sequenced method", "e.g. getLast for the latest message", 1],
     ["b", "One use of a gatherer", "e.g. windowSliding for a moving average", 1]
    ],
    rubric: "Check that the answer is correct and in the learner's own words, with a real reason. Praise first, then correct the biggest gap."
   }
  },
  {
   id: 7,
   title: "Java 25, the latest long term release",
   line: "Easier first programs, and tools for big ones.",
   intro: "A first Java program needed class, public, static and String[] before it printed one line. Java 25 changes that for small programs.",
   frames: [
    { cap: "A compact source file needs only main.", v: [["cards", [["void main() {", "IO.println(\"Hi\");"]]]] },
    { cap: "Import a whole module in one line.", v: [["chat", [["user", "import module java.base;"], ["model", "many packages ready", "good"]]]] },
    { cap: "Code may come before super(...) in a constructor.", v: [["cards", [["check first", "then super(...)", "good"]]]] },
    { cap: "Scoped values share data safely with called code and child threads.", v: [["cards", [["ScopedValue", "set once, read below"]]]] },
    { cap: "Compact object headers save memory, as an option in 25.", v: [["cards", [["-XX:+UseCompactObjectHeaders", "smaller objects"]]]] }
   ],
   outro: "Simpler to start, lighter to run.",
   see: "The film shows a tiny program, a module import, a check before super, a scoped value and smaller object headers.",
   points: [
    ["Instance main.", "main need not be static or public in the new launch rules.", "A side door for small jobs."],
    ["IO class.", "java.lang.IO gives println and readln.", "A simple notepad for talking with the user."],
    ["Flexible constructors.", "Before super you may check arguments, but not use this in general.", "Check the ticket before entering the hall."],
    ["ScopedValue against ThreadLocal.", "Immutable, bounded in time, cheaper with many threads.", "A visitor badge that expires at the gate."]
   ],
   story: [
    "2025",
    "Java 25 arrives",
    "Java 25 was released in September 2025 as a long term support version. Compact source files, module imports, flexible constructor bodies and scoped values became permanent in it, after rounds of preview."
   ],
   idea: "Make the first step small, without making a different language.",
   more: [
    "Interview question: \"What is new in Java 25?\" Name three: compact source files, scoped values, flexible constructor bodies. Then give one use.",
    "Interview question: \"Will Hello World still need a class?\" Not in a compact source file. The compiler still makes a class behind the scenes."
   ],
   case: {
    year: "Scenario",
    title: "A lesson that started faster",
    body: "A trainer used compact files for the first week, so learners wrote logic on day one. In week two they added class and static and asked good questions about them.",
    lesson: "Add the ceremony when it has a meaning."
   },
   play: {
    k: "sort",
    title: "Final in 25, or still preview?",
    how: "As of Java 25.",
    choices: ["Final", "Preview"],
    tones: ["tl-g", "tl-y"],
    items: [
     ["Compact source files", 0, "JEP 512."],
     ["Scoped values", 0, "JEP 506."],
     ["Stable values", 1, "Preview, later renamed lazy constants."],
     ["Flexible constructor bodies", 0, "JEP 513."],
     ["Structured concurrency", 1, "Still preview."],
     ["Module import declarations", 0, "JEP 511."]
    ]
   },
   lab: {
    k: "ask",
    title: "Java 25 help",
    how: "Ask about any Java 25 feature.",
    label: "My question",
    btn: "Ask",
    examples: [["Hello", "Write a compact program that greets by name"], ["Scoped", "When would I use ScopedValue?"], ["Super", "What can I do before super()?"]],
    system: "You are an exact and friendly Java interviewer and teacher. Topic: Java 25 features. Use short code of at most 12 lines. Say the exact output or compile error and the rule behind it. If asked to quiz, ask one question and wait. Say which Java version a feature needs. If unsure, say so. Under 140 words. Facts as of January 2027: Java 25 is the latest long term support release, Java 27 the latest release. Say when a feature is preview. If asked about anything newer, say you are not sure and point to openjdk.org."
   },
   kit: [
    [
     "Interview drill",
     "a strict but kind Java interviewer",
     "Ask me 5 interview questions on Java 25, one at a time, and score each out of 5.",
     "Show a better answer only after I try."
    ],
    [
     "Predict the output",
     "a Java exam setter",
     "Give me a tricky snippet on Java 25 and ask what it prints or whether it compiles.",
     "One at a time. Explain after my answer."
    ]
   ],
   project: {
    title: "My first compact program",
    brief: "Write a small program in the new style.",
    fields: [
     ["a", "Your program", "e.g. void main() { IO.println(\"Hi\"); }", 1],
     ["b", "One Java 25 feature for a big program", "e.g. scoped values for the current user", 1]
    ],
    rubric: "Check that the answer is correct and in the learner's own words, with a real reason. Praise first, then correct the biggest gap."
   }
  },
  {
   id: 8,
   title: "A faster, lighter JVM",
   line: "Upgrade the Java and some programs improve for free.",
   intro: "Without changing one line of code, a service can start sooner and use less memory. How?",
   frames: [
    { cap: "G1 is the default collector, and in Java 27 in every environment.", v: [["cards", [["G1", "default"]]]] },
    { cap: "ZGC became generational, the default mode since Java 23.", v: [["cards", [["ZGC", "young and old"]]]] },
    { cap: "Compact object headers are on by default in Java 27.", v: [["cards", [["each object", "smaller header", "good"]]]] },
    { cap: "Ahead of time caches load classes sooner. From Java 24.", v: [["cards", [["training run", "cache"], ["next start", "faster"]]]] },
    { cap: "Measure on your own program.", v: [["big", "Your numbers, not the advert"]] }
   ],
   outro: "Newer JVMs often run old code better. Check it with a measurement.",
   see: "The film shows G1, generational ZGC, smaller object headers, an ahead of time cache and a call to measure.",
   points: [
    [
     "Object header.",
     "Every object carries some bookkeeping. Making it smaller saves heap when there are many small objects.",
     "Smaller labels on a million parcels."
    ],
    ["AOT cache.", "Records class loading and linking from a training run and reuses it.", "Prepared vegetables before the guests arrive."],
    ["Security Manager.", "Permanently disabled in Java 24.", "An old lock that was removed."],
    ["Post quantum.", "Java 24 added ML-KEM and ML-DSA. Java 27 adds hybrid key exchange to TLS 1.3.", "A new lock before the new key maker exists."]
   ],
   story: [
    "2026",
    "Defaults change in Java 27",
    "Java 27, released in September 2026, made G1 the default collector in all environments and turned compact object headers on by default."
   ],
   idea: "An upgrade is a performance change. Test it like one.",
   more: [
    "Interview question: \"Why upgrade from Java 8?\" Security updates, better collectors, less memory, faster start and language features. Give a number only if you measured it.",
    "Interview question: \"What is an AOT cache?\" Saved work from an earlier run that shortens start up and warm up."
   ],
   case: {
    year: "Scenario",
    title: "Less memory, same code",
    body: "A team moved a service from Java 11 to 25 and measured before and after. Memory fell and pauses shortened. One old library needed an update first.",
    lesson: "Measure, upgrade, measure."
   },
   play: {
    k: "sort",
    title: "Which Java?",
    how: "From which release?",
    choices: ["Java 23", "Java 24", "Java 27"],
    tones: ["tl-g", "tl-y", "tl-r"],
    items: [
     ["ZGC generational mode by default", 0, "JEP 474."],
     ["AOT class loading and linking", 1, "JEP 483."],
     ["G1 default in all environments", 2, "JEP 523."],
     ["Security Manager disabled for good", 1, "JEP 486."],
     ["Compact object headers on by default", 2, "JEP 534."],
     ["Markdown documentation comments", 0, "JEP 467."]
    ]
   },
   lab: {
    k: "ask",
    title: "Runtime talk",
    how: "Ask about JVM improvements.",
    label: "My question",
    btn: "Ask",
    examples: [["Headers", "What is an object header?"], ["AOT", "How do I create an AOT cache?"], ["GC", "G1 or ZGC for my service?"]],
    system: "You are an exact and friendly Java interviewer and teacher. Topic: recent JVM performance and security changes. Use short code of at most 12 lines. Say the exact output or compile error and the rule behind it. If asked to quiz, ask one question and wait. Say which Java version a feature needs. If unsure, say so. Under 140 words. Facts as of January 2027: Java 25 is the latest long term support release, Java 27 the latest release. Say when a feature is preview. If asked about anything newer, say you are not sure and point to openjdk.org."
   },
   kit: [
    [
     "Interview drill",
     "a strict but kind Java interviewer",
     "Ask me 5 interview questions on recent JVM changes, one at a time, and score each out of 5.",
     "Show a better answer only after I try."
    ],
    [
     "Predict the output",
     "a Java exam setter",
     "Give me a tricky snippet on recent JVM changes and ask what it prints or whether it compiles.",
     "One at a time. Explain after my answer."
    ]
   ],
   project: {
    title: "My upgrade case",
    brief: "Argue for an upgrade.",
    fields: [
     ["a", "Two gains you expect", "e.g. smaller heap and shorter pauses", 1],
     ["b", "How you will measure them", "e.g. heap use and pause times before and after", 1]
    ],
    rubric: "Check that the answer is correct and in the learner's own words, with a real reason. Praise first, then correct the biggest gap."
   }
  },
  {
   id: 9,
   title: "Java 26, 27 and what is coming",
   line: "Know what is final, what is preview, and what is only planned.",
   intro: "An interviewer asks what is new this year. The best answer separates facts from hopes.",
   frames: [
    { cap: "Java 26: the HTTP Client speaks HTTP/3.", v: [["chat", [["user", "HttpClient.Version.HTTP_3"], ["model", "available", "good"]]]] },
    {
     cap: "Java 26: the old Applet API is removed, and changing final fields by reflection now warns.",
     v: [["cards", [["applets", "gone"], ["final", "means final"]]]]
    },
    { cap: "Java 27: post quantum key exchange in TLS 1.3, and secrets hidden in Flight Recorder.", v: [["cards", [["TLS", "stronger"], ["JFR", "redaction"]]]] },
    { cap: "Still preview in 27: structured concurrency, primitive patterns, lazy constants.", v: [["cards", [["preview", "may change"]]]] },
    { cap: "Java 28, expected March 2027, plans value classes as a preview.", v: [["cards", [["Valhalla", "planned preview"]]]] }
   ],
   outro: "Say final, preview or planned. That word shows you really follow Java.",
   see: "The film shows HTTP/3, removed applets and stricter final, two Java 27 changes, preview features and the planned value classes.",
   points: [
    [
     "Value classes.",
     "From Project Valhalla: objects without identity, which the JVM may store more compactly. Planned as preview in Java 28.",
     "A number does not need a name tag."
    ],
    ["Lazy constants.", "A value computed once when first needed, then treated as constant. Preview.", "Cooking only when the first guest orders."],
    ["Primitive patterns.", "Patterns and switch over int, long and others. Preview.", "The same tool for small screws."],
    ["Follow the source.", "openjdk.org lists the JEPs of each release.", "Read the notice board, not the rumour."]
   ],
   story: [
    "2026",
    "Farewell to applets",
    "Applets ran Java inside web pages in the 1990s and helped make Java famous. Browsers dropped support long ago, and Java 26 in March 2026 finally removed the Applet API."
   ],
   idea: "What is planned can change. Say so.",
   more: [
    "Interview question: \"What did Java 26 add?\" HTTP/3 in the HTTP Client, removal of applets, warnings on mutating final fields, and AOT object caching with any collector.",
    "Interview question: \"What is Project Valhalla?\" Work to give Java value classes: data with the behaviour of classes and memory use closer to primitives."
   ],
   case: {
    year: "Scenario",
    title: "Honest answer",
    body: "Asked about value classes, Divya said they are planned as a preview in Java 28 and she had not used them. The interviewer nodded and moved on with respect.",
    lesson: "Honesty about the edge of your knowledge earns trust."
   },
   play: {
    k: "sort",
    title: "Final, preview or planned?",
    how: "As of January 2027.",
    choices: ["Final", "Preview", "Planned"],
    tones: ["tl-g", "tl-y", "tl-r"],
    items: [
     ["HTTP/3 in HttpClient", 0, "Java 26."],
     ["Structured concurrency", 1, "Preview in Java 27."],
     ["Value classes", 2, "Planned preview for Java 28."],
     ["Compact object headers by default", 0, "Java 27."],
     ["Primitive types in patterns", 1, "Preview."],
     ["Java 29 as the next LTS", 2, "Expected September 2027."]
    ]
   },
   lab: {
    k: "ask",
    title: "What is new?",
    how: "Ask about the newest releases.",
    label: "My question",
    btn: "Ask",
    examples: [["26", "What changed in Java 26?"], ["27", "What changed in Java 27?"], ["Value", "What is a value class?"]],
    system: "You are an exact and friendly Java interviewer and teacher. Topic: Java 26, Java 27 and announced plans. Use short code of at most 12 lines. Say the exact output or compile error and the rule behind it. If asked to quiz, ask one question and wait. Say which Java version a feature needs. If unsure, say so. Under 140 words. Facts as of January 2027: Java 25 is the latest long term support release, Java 27 the latest release. Say when a feature is preview. If asked about anything newer, say you are not sure and point to openjdk.org."
   },
   kit: [
    [
     "Interview drill",
     "a strict but kind Java interviewer",
     "Ask me 5 interview questions on the newest releases, one at a time, and score each out of 5.",
     "Show a better answer only after I try."
    ],
    [
     "Predict the output",
     "a Java exam setter",
     "Give me a tricky snippet on the newest releases and ask what it prints or whether it compiles.",
     "One at a time. Explain after my answer."
    ]
   ],
   project: {
    title: "My one minute talk",
    brief: "Prepare the answer to \"what is new\".",
    fields: [
     ["a", "Three final features with their versions", "e.g. virtual threads 21, gatherers 24, compact files 25", 1],
     ["b", "One preview or planned item, named as such", "e.g. structured concurrency, preview", 1]
    ],
    rubric: "Check that the answer is correct and in the learner's own words, with a real reason. Praise first, then correct the biggest gap."
   }
  },
  {
   id: 10,
   title: "Upgrading from Java 8 safely",
   line: "Many jobs are still on old Java. Moving it is a valued skill.",
   intro: "The company runs Java 8. Your task: move to a new LTS without breaking Monday morning.",
   frames: [
    { cap: "First, a test suite you trust.", v: [["cards", [["tests", "your safety net", "good"]]]] },
    {
     cap: "Java 11 removed Java EE modules such as JAXB.",
     v: [["chat", [["user", "package javax.xml.bind does not exist"], ["model", "add the library", "bad"]]]]
    },
    { cap: "Java 17 closes internal APIs strongly.", v: [["chat", [["user", "InaccessibleObjectException"], ["model", "update the library", "bad"]]]] },
    { cap: "Update build tools and libraries first.", v: [["cards", [["Maven, Gradle", "new versions"], ["frameworks", "new versions"]]]] },
    { cap: "Step by step: 8, 11, 17, 21, 25.", v: [["big", "One step, test, next"]] }
   ],
   outro: "Tests, libraries, small steps, and a way back.",
   see: "The film shows tests, a missing package, a closed internal API, tool updates and the upgrade steps.",
   points: [
    ["Find risks early.", "jdeps --jdk-internals shows use of internal APIs. jdeprscan shows deprecated ones.", "A health check before the journey."],
    [
     "javax and jakarta.",
     "The rename belongs to Jakarta EE 9 and to frameworks such as Spring Boot 3, not to the JDK itself.",
     "A new address for some services only."
    ],
    ["UTF-8 default.", "Since Java 18. Old code that depended on the system charset may behave differently.", "Same letters, agreed alphabet."],
    ["--add-opens is a bandage.", "It unblocks, and should be removed once the library is updated.", "A temporary plank over a gap."]
   ],
   story: [
    "2018",
    "Java 11 and the great clean up",
    "Java 11, released in September 2018, removed several modules that had shipped with the JDK for years, including JAXB and JAX-WS. Many upgrades first stumbled there."
   ],
   idea: "Change one thing at a time, and be able to go back.",
   more: [
    "Interview question: \"How would you migrate?\" Inventory, tests, update tools and libraries, compile on the new JDK, fix, run in a test place, measure, roll out in parts with a way back.",
    "Interview question: \"What breaks most?\" Old libraries that use JDK internals, removed modules and build plugins."
   ],
   case: {
    year: "Scenario",
    title: "The Friday upgrade",
    body: "A team changed the JDK and three libraries on a Friday evening. Something failed and nobody knew which change did it. The next week they moved one thing at a time.",
    lesson: "Small steps make causes visible."
   },
   play: {
    k: "order",
    title: "Plan the upgrade",
    how: "Tap the steps in a sensible order.",
    items: [
     ["List the libraries and their versions", "Know what you have."],
     ["Make sure tests are good", "The safety net."],
     ["Update build tools and libraries", "Still on the old Java."],
     ["Compile and test on the new JDK", "Find the problems."],
     ["Try it on a test server and measure", "Real behaviour."],
     ["Release in parts with a way back", "Safety."]
    ],
    done: "A plan a senior would accept."
   },
   lab: {
    k: "ask",
    title: "Migration help",
    how: "Paste an error from an upgrade, without company names.",
    label: "Error or question",
    btn: "Ask",
    examples: [
     ["JAXB", "package javax.xml.bind does not exist"],
     ["Open", "InaccessibleObjectException: module java.base does not open java.lang"],
     ["Plan", "We are on Java 8 with Spring. Where do we start?"]
    ],
    system: "You are an exact and friendly Java interviewer and teacher. Topic: migrating Java 8 applications to newer LTS releases. Use short code of at most 12 lines. Say the exact output or compile error and the rule behind it. If asked to quiz, ask one question and wait. Say which Java version a feature needs. If unsure, say so. Under 140 words. Facts as of January 2027: Java 25 is the latest long term support release, Java 27 the latest release. Say when a feature is preview. If asked about anything newer, say you are not sure and point to openjdk.org."
   },
   kit: [
    [
     "Interview drill",
     "a strict but kind Java interviewer",
     "Ask me 5 interview questions on Java upgrades, one at a time, and score each out of 5.",
     "Show a better answer only after I try."
    ],
    [
     "Predict the output",
     "a Java exam setter",
     "Give me a tricky snippet on Java upgrades and ask what it prints or whether it compiles.",
     "One at a time. Explain after my answer."
    ]
   ],
   project: {
    title: "My migration plan",
    brief: "Plan an upgrade for an imagined old app.",
    fields: [["a", "Your first three steps", "e.g. tests, library list, build tool update", 1], ["b", "Your way back", "e.g. keep the old build ready for a week", 1]],
    rubric: "Check that the answer is correct and in the learner's own words, with a real reason. Praise first, then correct the biggest gap."
   }
  }
 ],
 chapters: [
  {
   id: "d0",
   title: "Try new features safely",
   sub: "jshell, a second JDK and preview flags",
   beats: [
    { t: "scene", clip: "c-typing", line: "Reading about a feature is not enough. Run it." },
    {
     t: "cards",
     numbered: true,
     title: "Four steps",
     items: [
      ["Install a second JDK", "Keep your old one. Try 25 or newer in its own folder."],
      ["Use jshell", "Type one line and see the result."],
      ["Run a single file", "java Demo.java, with no build."],
      ["Preview", "java --enable-preview --source 27 Demo.java, only for practice."]
     ]
    },
    { t: "note", warn: true, text: "Do not change the Java of a college or office computer without permission, and never ship preview features." },
    { t: "say", big: "One feature a week.", text: "Write ten lines with it. Note which version it became final in." }
   ]
  },
  {
   id: "d1",
   title: "Keep up without drowning",
   sub: "A calm habit for a changing language",
   beats: [
    { t: "scene", clip: "c-library", line: "Java will keep changing. A small habit keeps you current." },
    {
     t: "cards",
     numbered: true,
     title: "Where to look",
     items: [
      ["openjdk.org", "The JEP list of each release."],
      ["dev.java and inside.java", "Guides and talks from the Java team."],
      ["Release notes", "What changed and what was removed."],
      ["Your own notes", "Feature, version, final or preview."]
     ]
    },
    { t: "note", text: "This course was written in January 2027. For anything after that, trust the official pages over the course." },
    { t: "say", big: "Twice a year, one hour.", text: "Each March and September, read the list of the new release." }
   ]
  }
 ],
 packs: [
  [
   "Interview practice",
   [
    [
     "Five questions a day",
     "a strict but kind Java interviewer",
     "Ask me 5 fresher questions about [topic], one at a time. Score each out of 5.",
     "Show a better answer only after I try."
    ],
    ["Predict the output", "a Java interviewer", "Give me a short snippet and ask what it prints.", "One at a time. Explain the rule after my answer."],
    ["The follow up", "an experienced interviewer", "For my answer: [answer], ask the follow up question a real interviewer would ask.", "One question only."]
   ]
  ],
  [
   "Coding practice",
   [
    ["One problem, with hints", "a patient coding coach", "Give me an easy problem on [arrays or strings].", "Hints only until I ask for the solution."],
    ["Review my solution", "a careful reviewer", "Review this code for bugs, edge cases and speed: [paste]", "At most 5 points, the most serious first."]
   ]
  ],
  [
   "Understanding",
   [
    ["Explain like I am new", "a warm teacher", "Explain [idea] with an everyday example.", "Under 100 words and 8 lines of code at most."],
    ["Why not compile?", "a calm Java helper", "The compiler says: [message]. Code: [paste]", "Say the cause, then one fix."]
   ]
  ],
  [
   "Study plan",
   [
    [
     "Thirty days of Java",
     "a realistic study coach",
     "I have [minutes] a day. Make a 30 day plan for core Java.",
     "A table. Practice more than videos. One rest day a week."
    ],
    ["My weak spots", "an honest mentor", "I got these wrong: [list]. What should I revise first?", "At most 5 lines."]
   ]
  ]
 ],
 trick: {
  name: "The shrinking program",
  steps: [
   { say: "Here is an old Hello program. Five lines of ceremony and one line that does something.", show: "📜📜📜📜📜 👋" },
   { say: "I wave the calendar forward to 2025…", wave: true, show: "📅 ✨" },
   { say: "void main, IO.println, done. The machine still builds a class. You just did not have to write it.", show: "👋 ✅" }
  ]
 },
 final: {
  title: "Final project: explain your own program",
  sub: "Take a small old style program and rewrite it with newer features. Present what changed and from which version. Ask Friend to check it, then submit. Say honestly what you wrote yourself.",
  fields: [
   {
    id: "built",
    tag: "BUILT",
    label: "What does your program do, which classes does it have, and what did you write yourself?",
    ph: "e.g. A library list with Book and Library classes. I wrote lend and return. AI helped me with input.",
    min: 12
   },
   {
    id: "safe",
    tag: "SAFE",
    label: "How does it protect its data and handle wrong input?",
    ph: "e.g. Fields are private. A book that is already lent cannot be lent again. Wrong numbers get a clear message.",
    min: 12
   },
   {
    id: "story",
    tag: "STORY",
    label: "One bug you met: what was wrong and how did you find it?",
    ph: "e.g. Names never matched because I used ==. I printed both and then used equals.",
    min: 12
   }
  ],
  need: "Fill in all three parts with a little more detail.",
  tryBtn: "Ask Friend to check my project",
  submit: "Submit my project",
  result: "Friend's advice",
  system: "You are \"Friend\", a warm senior Java developer preparing a fresher for interviews. Review the project presentation. First say what would impress an interviewer in one or two lines. Then give at most 3 improvements. Strong work says what the learner wrote, uses private fields with checks, handles wrong input and tells a real bug. Then ask one likely follow up question. Never help to claim work they did not do. Under 150 words."
 },
 ui: {
  stepsIntro: "Every lesson has 5 steps",
  playbookSub: "Your own interview material",
  playbookH: "My Java notebook",
  certLeft: (d, t) => `You have finished ${d} of ${t} lessons. Lessons end with a short quiz (10 interview questions, 9 right to pass, as many tries as you like). The setup and interview chapters have no quiz. Then present one project. Still to do:`,
  allDoneMsg: "You finished every lesson. Present one project, then your certificate.",
  fpDone: "Your project is submitted.",
  fpThanks: "Well done. Your project is saved. Now type your name for the certificate.",
  fpAfter: "After the lessons",
  fbBestPh: "For example: the String puzzles, the code review game, the practice interview…",
  copyPrompt: "A message AI can answer for you",
  copyPromptSub: "Copy it into any AI app. Change the [brackets].",
  restInFullSub: "Every lesson, game and quiz, and the other three Java courses too. ₹99 for a full year.",
  stop: "Read",
  check: "Run",
  tell: "Explain"
 },
 friend: {
  locked: n => `This is a free preview of lesson ${n}. ₹99 unlocks all four Java courses.`,
  film: (n, t) => `Lesson ${n}: **${t}**. Press play. It takes about a minute.`,
  learn: "Key points with examples, a true story, and the interview questions that go with this lesson.",
  lab: "Now practise with AI. Never paste passwords or company code.",
  check: () => 'Interview questions, new ones each time. Think before you tap. There is no clock.',
  welcome1: "Vanakkam. I'm **Friend**. Java changes twice a year. In this course we catch up, calmly and with facts.",
  welcome2: "Every lesson has 5 steps: **Watch**, **Learn**, **Play**, **Try with AI**, **Quiz**. Press **Listen** at the bottom, and I will have any screen read aloud to you.",
  begin: "Let's begin",
  beginReply: "Press play on the film. I'm here whenever you need me."
 },
 audio: {
  film: (n, t) => `Lesson ${n}. ${t}. This screen has a short film with a voice. Press the big play button in the middle to start it.`,
  learn: "This is the Learn screen. It has the key points of this lesson, each with an example, then a story. Listen, or read slowly.",
  play: "This is the Play screen. It has a small game. Nothing here is real, so you cannot break anything.",
  lab: "This is the Try with AI screen. You type something, or tap an example, and AI answers. Never paste a password or company code.",
  check: "This is the Quiz screen. Tap one answer for each question, then press the button at the end to check.",
  locked: "The film is a free preview. The rest of this lesson opens with the full course.",
  chapter: "This is a practice chapter. There is no quiz. Listen, read the cards, and press the button at the end.",
  certificate: "This is the certificate screen. It shows what you have finished, and what is left before your certificate.",
  library: "This screen has ready messages you can copy into an AI app.",
  playbook: "This is your notebook. The answers you write in the lessons are kept here, on this device."
 },
 landing: {
  metaTitle: "Latest Java Features: Java 17, 21, 25, 26 and 27 with Interview Questions, ₹99 | Aadhirai Innovations",
  metaDesc: "What is new in Java: records, sealed classes, pattern matching, virtual threads, Java 25, 26 and 27, and upgrading from Java 8, with interview questions. ₹99 opens all four Java courses.",
  h1: "Know what is new in Java.",
  lede: "From Java 9 to Java 27: new syntax, virtual threads, a lighter JVM and safe upgrading, checked in January 2027. One payment of ₹99 opens all four Java courses. Every screen can be read aloud.",
  trailer: "Watch the trailer",
  tryFree: "Try 2 lessons free",
  noSignup: "No sign-up needed to try. Pay only if you like it.",
  fLessons: "short lessons",
  fLangV: "2",
  fLang: "languages: English, தமிழ்",
  fAIV: "Audio",
  fAI: "on every screen",
  fCert: "with certificate",
  trailerLines: [
   "Your project says Java 8.",
   "The newest release says Java 27. What did you miss?",
   "Records, patterns, virtual threads, Java 25 and beyond, in plain words.",
   "Interview questions in every lesson, with final, preview and planned clearly marked.",
   "Latest Java. Catch up, and stay honest."
  ],
  outH: "After this course, you can",
  out: [
   ["Explain Java releases", "LTS, preview and planned."],
   ["Write modern Java", "var, switch, records, patterns."],
   ["Use virtual threads well", "And know their limits."],
   ["Name what Java 25 brought", "With examples."],
   ["Talk about 26 and 27", "Accurately."],
   ["Plan an upgrade", "Step by step."]
  ],
  whoH: "Made for people who want to stay current",
  who: [
   "Developers still on Java 8",
   "Students before interviews",
   "Learners of the other Java courses",
   "Team leads planning upgrades",
   "People returning after a break",
   "Anyone who likes new things"
  ],
  howH: "How every lesson works",
  how: [
   ["Watch", "A one-minute film."],
   ["Learn", "Key points, a story, interview questions."],
   ["Play", "A small game about real code."],
   ["Try with AI", "Practise with real AI."],
   ["Quiz", "10 hard questions. 9 right to pass."]
  ],
  sylH: n => `${n} short lessons`,
  free: "Free",
  ruleH: "The one rule to remember",
  rule: [
   ["Read", "Read the code slowly.", "\"What is each type?\""],
   ["Run", "Guess, then run it.", "\"I expect 3, not 3.5.\""],
   ["Explain", "Say why, aloud.", "\"Integer division drops the rest.\""]
  ],
  certH: "A certificate you can be proud of",
  certP: "Finish every lesson and get a certificate with your name, issued by Aadhirai Innovations. You can add it to LinkedIn. Each one has its own page, so anyone can check it is real.",
  certF: ["Your name, certificate number, date, seal and signature", "QR code: anyone can scan it to check it is real", "Share it on LinkedIn, WhatsApp and Instagram"],
  friendH: "Friend is with you all the way",
  friendP: "Friend answers your questions in simple words, in English or Tamil. And the Listen button reads every screen aloud.",
  priceH: "One price. Four Java courses.",
  oneTime: "for 1 year",
  pAll: n => `All ${n} lessons here, and the other three Java courses`,
  plus: [
   "Audio on every screen",
   "Interview questions with explanations",
   "Practice with real AI",
   "Help from Friend, any time",
   "A verifiable certificate for each course"
  ],
  getPlus: "Get Plus for ₹99",
  openCourse: "Open your course",
  safePay: "Safe payment by Razorpay: UPI, cards, net banking. No auto-renewal. We will never call you to ask for a code or a payment.",
  freeT: "Free",
  freeL: ["Lesson 1, How Java releases work, and lesson 5, Virtual threads", "Preview films of every lesson", "A few tries with AI every day"],
  startFree: "Start free",
  navAll: "All courses",
  navLessons: "Lessons",
  navPrice: "Price",
  faqH: "Questions",
  faq: [
   ["How current is this course?", "Its facts were checked in January 2027, up to Java 27. Java releases twice a year, so check openjdk.org for anything newer."],
   ["What should I know first?", "Core Java. If you are new, begin with Java Fundamentals, which the same payment opens."],
   ["How hard are the quizzes?", "Each lesson asks 10 interview style questions and you need 9 right. You can try again as often as you like."],
   [
    "Will this prepare me for the Oracle exam?",
    "The Java SE 21 Developer Professional exam, 1Z0-830, includes many features up to Java 21. These courses are good preparation, not official, and do not replace practice tests and Oracle's own topic list."
   ],
   ["Are the other Java courses included?", "Yes. One payment of ₹99 opens all four Java courses for one year."],
   [
    "Is this an Oracle certificate?",
    "No. It is a course certificate from Aadhirai Innovations. Java is a trademark of Oracle, and this course is not connected with Oracle."
   ]
  ],
  homeTitle: "Latest Java: from Java 9 to 27",
  homeLine: "Records, patterns, virtual threads, Java 25, 26 and 27, and upgrading from Java 8, with interview questions.",
  hours: "About 3 hours",
  level: "Knows core Java"
 }
};
