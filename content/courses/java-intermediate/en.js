// English words of the java-intermediate course. Same shape as java-basics. Rules: docs/COURSE_TEMPLATE.md
module.exports = {
 title: "Java Intermediate",
 subtitle: "Collections, generics, streams and more, as interviews ask them",
 stages: ["Collections", "Modern style", "Data, files and time"],
 lessons: [
  {
   id: 1,
   title: "equals and hashCode",
   line: "Two objects look alike. Does Java agree?",
   intro: "You put a student into a set, then look for the same student. Java says \"not here\". The reason is the most asked pair in Java interviews.",
   frames: [
    {
     cap: "By default, equals asks: is it the very same object?",
     v: [["cards", [["new Point(1,2)", "object one"], ["new Point(1,2)", "object two, not equal", "bad"]]]]
    },
    { cap: "Override equals to say when two objects mean the same.", v: [["cards", [["equals", "same x and same y", "good"]]]] },
    {
     cap: "Then override hashCode too. Equal objects must give equal numbers.",
     v: [["cards", [["a.equals(b)", "true"], ["hashCode", "must be the same", "good"]]]]
    },
    { cap: "A HashSet looks by hashCode first, then asks equals.", v: [["chat", [["user", "set.contains(new Point(1,2))"], ["model", "true", "good"]]]] },
    { cap: "A record writes both for you.", v: [["cards", [["record Point(int x, int y)", "equals and hashCode done", "good"]]]] }
   ],
   outro: "Override both or neither, and use the same fields in both.",
   see: "The film shows two equal looking objects, an overridden equals, matching hash codes, a set lookup and a record.",
   points: [
    [
     "The contract.",
     "Equal objects must have equal hash codes. Unequal objects may share one, which is called a collision.",
     "Same house, same pin code. Many houses may share a pin code."
    ],
    [
     "equals takes an Object.",
     "public boolean equals(Object o). With your own class as the type you overload, and collections will not call it.",
     "A key cut for the wrong lock."
    ],
    ["Use Objects helpers.", "Objects.equals(a, b) handles null. Objects.hash(x, y) mixes fields.", "A ready made tool, safer than a home made one."],
    [
     "Do not change a key in a map.",
     "If a field used by hashCode changes, the map looks in the wrong bucket.",
     "Changing your address after the letter is sorted."
    ]
   ],
   story: [
    "2011",
    "When every key lands in one bucket",
    "At the end of 2011, researchers showed that many web platforms, Java ones among them, could be slowed badly by sending thousands of request names chosen to have the same hash code. Java 8 later let a crowded HashMap bucket turn into a balanced tree, so that such a bucket is searched much faster."
   ],
   idea: "Equal objects, equal hash codes. Always.",
   more: [
    "Interview question: \"What happens if you override equals but not hashCode?\" Two equal objects may land in different buckets, so a HashSet may hold both and get may return null.",
    "Interview question: \"Is it legal for hashCode to return 1 always?\" Yes, it is legal, and terribly slow."
   ],
   case: {
    year: "Scenario",
    title: "Two copies of one customer",
    body: "A shop list used a HashSet of customers to remove duplicates. The same customer appeared twice. equals had been written, hashCode had not. Adding it removed the duplicates.",
    lesson: "Write them together, or let a record do it."
   },
   play: {
    k: "sort",
    title: "Keeps the contract?",
    how: "Is this allowed by the equals and hashCode contract?",
    choices: ["Allowed", "Broken"],
    tones: ["tl-g", "tl-r"],
    items: [
     ["Two unequal objects with the same hash code", 0, "A collision. Allowed."],
     ["Two equal objects with different hash codes", 1, "This breaks hash collections."],
     ["hashCode always returns 42", 0, "Legal but slow."],
     ["a.equals(b) is true, b.equals(a) is false", 1, "equals must be symmetric."],
     ["x.equals(null) returns false", 0, "Required."],
     ["equals uses a random number", 1, "It must be consistent."]
    ]
   },
   lab: {
    k: "ask",
    title: "Check my equals",
    how: "Paste a small class. AI finds what is wrong with equals or hashCode.",
    label: "My class",
    btn: "Ask",
    examples: [
     ["Missing", "class P { int x; public boolean equals(Object o){ return ((P)o).x == x; } }"],
     ["Overload", "class P { int x; boolean equals(P o){ return o.x == x; } }"],
     ["Quiz", "Quiz me on the equals contract"]
    ],
    system: "You are an exact and friendly Java interviewer and teacher. Topic: equals and hashCode. Use short code of at most 12 lines. Say the exact output or compile error and the rule behind it. If asked to quiz, ask one question and wait. Say which Java version a feature needs. If unsure, say so. Under 140 words."
   },
   kit: [
    [
     "Interview drill",
     "a strict but kind Java interviewer",
     "Ask me 5 interview questions on equals and hashCode, one at a time, and score each out of 5.",
     "Show a better answer only after I try."
    ],
    [
     "Predict the output",
     "a Java exam setter",
     "Give me a tricky snippet on equals and hashCode and ask what it prints or whether it compiles.",
     "One at a time. Explain after my answer."
    ]
   ],
   project: {
    title: "My two methods",
    brief: "Write equals and hashCode for a Book class.",
    fields: [["a", "Which fields make two books equal?", "e.g. the ISBN only", 1], ["b", "What breaks without hashCode?", "e.g. a HashSet may keep both copies", 1]],
    rubric: "Check that the answer is correct and in the learner's own words, with a real reason. Praise first, then correct the biggest gap."
   }
  },
  {
   id: 2,
   title: "List, Set, Queue and Map",
   line: "Pick the right box and the code becomes easy.",
   intro: "Names in order, names without repeats, people waiting in line, marks found by roll number. Four needs, four families.",
   frames: [
    { cap: "A List keeps order and allows repeats.", v: [["cards", [["ArrayList", "fast to read by index"], ["LinkedList", "links from one to the next"]]]] },
    { cap: "A Set keeps no repeats.", v: [["cards", [["HashSet", "no promised order"], ["TreeSet", "sorted"]]]] },
    { cap: "A Queue or Deque serves from the ends.", v: [["cards", [["ArrayDeque", "queue and stack", "good"]]]] },
    { cap: "A Map finds a value by its key.", v: [["cards", [["101", "Anu"], ["102", "Bala"]]]] },
    { cap: "List.of makes a list that cannot change.", v: [["chat", [["user", "List.of(1,2).add(3)"], ["model", "UnsupportedOperationException", "bad"]]]] }
   ],
   outro: "Ask three questions: order? repeats? find by key? The answer names the collection.",
   see: "The film shows a list, a set, a queue, a map of roll numbers and a list that refuses to change.",
   points: [
    [
     "ArrayList is the usual choice.",
     "Reading by index is O(1). Adding at the end is O(1) on average. Inserting at the front shifts everything.",
     "A row of chairs: easy to point, hard to squeeze in."
    ],
    ["HashMap, LinkedHashMap, TreeMap.", "No order, insertion order, sorted by key.", "A heap of files, a diary, a dictionary."],
    [
     "Removing while looping.",
     "Removing from the list inside for-each throws ConcurrentModificationException. Use removeIf or an Iterator.",
     "Pulling a chair while people are counting chairs."
    ],
    ["List.remove has two forms.", "remove(int) removes by position. remove(Object) removes a value.", "Remove seat 2, or remove the person called 2."]
   ],
   story: [
    "1998",
    "A family of collections arrives",
    "Java 1.2, released in December 1998, brought the Collections Framework with common interfaces such as List, Set and Map. Before it, programmers mostly used Vector and Hashtable, which still exist for old code."
   ],
   idea: "Program to the interface: List, Set, Map.",
   more: [
    "Interview question: \"ArrayList or LinkedList?\" ArrayList almost always, because memory next to each other is fast. Explain that LinkedList still has to walk to reach a position.",
    "Interview question: \"Does HashMap allow null?\" One null key and many null values. Hashtable and ConcurrentHashMap allow neither."
   ],
   case: {
    year: "Scenario",
    title: "The slow attendance",
    body: "A program checked each student against a list of 50,000 names with contains. It took minutes. Changing the list to a HashSet made it finish in under a second.",
    lesson: "Searching often by value? Use a set or a map."
   },
   play: {
    k: "sort",
    title: "Which family?",
    how: "What fits the need?",
    choices: ["List", "Set", "Map"],
    tones: ["tl-g", "tl-y", "tl-r"],
    items: [
     ["Songs in the order added, repeats allowed", 0, "Order and repeats: List."],
     ["Unique email addresses", 1, "No repeats: Set."],
     ["Marks found by roll number", 2, "Key to value: Map."],
     ["Steps of a recipe", 0, "Order matters."],
     ["Words already seen", 1, "Membership only."],
     ["Count of each word", 2, "Word to count."]
    ]
   },
   lab: {
    k: "ask",
    title: "Which collection?",
    how: "Describe the need. AI picks a collection and says the cost.",
    label: "My need",
    btn: "Ask",
    examples: [["Line", "Customers served in the order they came"], ["Ranking", "Scores that must stay sorted"], ["Cache", "Find a product fast by its code"]],
    system: "You are an exact and friendly Java interviewer and teacher. Topic: Java collections and their time costs. Use short code of at most 12 lines. Say the exact output or compile error and the rule behind it. If asked to quiz, ask one question and wait. Say which Java version a feature needs. If unsure, say so. Under 140 words."
   },
   kit: [
    [
     "Interview drill",
     "a strict but kind Java interviewer",
     "Ask me 5 interview questions on Java collections, one at a time, and score each out of 5.",
     "Show a better answer only after I try."
    ],
    [
     "Predict the output",
     "a Java exam setter",
     "Give me a tricky snippet on Java collections and ask what it prints or whether it compiles.",
     "One at a time. Explain after my answer."
    ]
   ],
   project: {
    title: "My choices",
    brief: "Design the collections of a library app.",
    fields: [
     ["a", "Three things and their collection", "e.g. Map from ISBN to Book, Deque of waiting readers", 1],
     ["b", "One reason in cost terms", "e.g. map lookup is O(1) on average", 1]
    ],
    rubric: "Check that the answer is correct and in the learner's own words, with a real reason. Praise first, then correct the biggest gap."
   }
  },
  {
   id: 3,
   title: "Inside HashMap, and sorting",
   line: "How does get find the value so fast?",
   intro: "A map with a million entries answers at once. Interviewers love to ask what happens inside.",
   frames: [
    { cap: "A HashMap keeps an array of buckets.", v: [["cards", [["[0]", ""], ["[1]", "Anu"], ["[2]", ""]]]] },
    { cap: "The hash of the key chooses the bucket.", v: [["chat", [["user", "put(\"Anu\", 90)"], ["model", "bucket chosen from hashCode", "good"]]]] },
    { cap: "Two keys in one bucket are kept together, and equals tells them apart.", v: [["cards", [["bucket 1", "Anu, then Ravi"]]]] },
    { cap: "When it is three quarters full, the table doubles.", v: [["cards", [["16 buckets", "load factor 0.75"], ["32 buckets", "after resize", "good"]]]] },
    {
     cap: "To sort, give an order: Comparable inside the class, Comparator outside.",
     v: [["cards", [["compareTo", "natural order"], ["Comparator", "any order you like"]]]]
    }
   ],
   outro: "Hash chooses the bucket, equals finds the key, resize keeps buckets short.",
   see: "The film shows an array of buckets, a key placed by hash, two keys in one bucket, the table doubling and two ways to sort.",
   points: [
    ["Defaults.", "16 buckets and a load factor of 0.75. The size is always a power of two.", "When 12 of 16 lockers are used, get a bigger wall."],
    [
     "Long chains become trees.",
     "With 8 or more entries in one bucket, and a table of at least 64, Java uses a tree.",
     "A long queue is split into a sorted index."
    ],
    [
     "Comparable and Comparator.",
     "compareTo is one natural order. Comparator.comparing(Student::marks) .reversed() gives others.",
     "Your birth order, or a queue by height today."
    ],
    ["Do not subtract to compare.", "a - b can overflow. Use Integer.compare(a, b).", "A ruler too short gives the wrong answer."]
   ],
   story: [
    "2015",
    "A sorting bug found by proof",
    "In 2015, researchers trying to prove TimSort correct with a verification tool found a case where the sort used in Java and other platforms could fail with an array index error. Reaching it needed an enormous, specially built input, and it was repaired. Even famous library code can hide a fault."
   ],
   idea: "Know the average cost, and know when it gets worse.",
   more: [
    "Interview question: \"Explain put.\" Compute the hash, pick the index, walk the bucket with equals, replace or add, resize if past the threshold.",
    "Interview question: \"Is HashMap thread safe?\" No. Use ConcurrentHashMap when threads share it."
   ],
   case: {
    year: "Scenario",
    title: "Top ten students",
    body: "Farah needed marks highest first, then name. One line did it: comparing by marks, reversed, then comparing by name. The hand written sort with 30 lines was deleted.",
    lesson: "Compose comparators instead of writing loops."
   },
   play: {
    k: "order",
    title: "What put does",
    how: "Tap the steps of put in order.",
    items: [
     ["Take the hashCode of the key", "The starting number."],
     ["Mix the bits and choose a bucket index", "Spread keys evenly."],
     ["Look through that bucket with equals", "Is the key already there?"],
     ["Replace the value, or add a new entry", "One key, one value."],
     ["If past the threshold, resize", "Keeps buckets short."]
    ],
    done: "Say these five and you have answered a favourite question."
   },
   lab: {
    k: "ask",
    title: "Sorting practice",
    how: "Say how you want to sort. Try the comparator first, then ask.",
    label: "My sort",
    btn: "Ask",
    examples: [
     ["Two keys", "Sort employees by salary descending, then by name"],
     ["Nulls", "Sort strings with some nulls last"],
     ["Internals", "Why must HashMap size be a power of two?"]
    ],
    system: "You are an exact and friendly Java interviewer and teacher. Topic: HashMap internals, Comparable and Comparator. Use short code of at most 12 lines. Say the exact output or compile error and the rule behind it. If asked to quiz, ask one question and wait. Say which Java version a feature needs. If unsure, say so. Under 140 words."
   },
   kit: [
    [
     "Interview drill",
     "a strict but kind Java interviewer",
     "Ask me 5 interview questions on HashMap internals and sorting, one at a time, and score each out of 5.",
     "Show a better answer only after I try."
    ],
    [
     "Predict the output",
     "a Java exam setter",
     "Give me a tricky snippet on HashMap internals and sorting and ask what it prints or whether it compiles.",
     "One at a time. Explain after my answer."
    ]
   ],
   project: {
    title: "Explain put",
    brief: "Explain HashMap to a friend.",
    fields: [
     ["a", "put and get in your words", "e.g. hash picks a bucket, equals finds the key", 1],
     ["b", "One comparator you would write", "e.g. comparing(Book::title)", 1]
    ],
    rubric: "Check that the answer is correct and in the learner's own words, with a real reason. Praise first, then correct the biggest gap."
   }
  },
  {
   id: 4,
   title: "Generics",
   line: "Catch the wrong type while compiling, not while running.",
   intro: "A list of names, and someone adds a number. Without generics you find out late. With generics you cannot even compile it.",
   frames: [
    { cap: "List<String> holds only text.", v: [["chat", [["user", "names.add(5)"], ["model", "compile error", "bad"]]]] },
    { cap: "A generic class works with any type, safely.", v: [["cards", [["Box<T>", "T is chosen by the caller"]]]] },
    { cap: "A bounded type needs a skill.", v: [["cards", [["<T extends Number>", "numbers only"]]]] },
    { cap: "Wildcards: extends to read, super to write.", v: [["cards", [["List<? extends Number>", "read numbers"], ["List<? super Integer>", "add integers"]]]] },
    { cap: "At run time the type argument is erased.", v: [["cards", [["List<String>", "just List when running"]]]] }
   ],
   outro: "Generics are a promise the compiler checks. Remember PECS: producer extends, consumer super.",
   see: "The film shows a compile error, a generic box, a bounded type, two wildcards and type erasure.",
   points: [
    [
     "A List<Integer> is not a List<Number>.",
     "Otherwise someone could add a Double into a list of Integers.",
     "A box of apples is not a box of any fruit you may drop bananas into."
    ],
    ["PECS.", "If the list produces values for you, use extends. If it consumes your values, use super.", "Take from a shop, put into a bin."],
    [
     "Type erasure.",
     "No new T(), no instanceof List<String>, no generic arrays created directly, no primitives as type arguments.",
     "The label is removed after the parcel is checked."
    ],
    ["Avoid raw types.", "List without <> switches the checks off and moves errors to run time.", "Removing the guard from a machine."]
   ],
   story: [
    "2004",
    "Java 5 gets generics",
    "Generics came with Java 5 in 2004. To keep old programs working, the designers chose erasure: the compiler checks the types and then removes them. Many of the odd rules interviewers ask about come from that choice."
   ],
   idea: "Let the compiler find the mistake for you.",
   more: [
    "Interview question: \"What is type erasure?\" The compiler replaces type parameters with their bounds, usually Object, and adds casts. That is why List<String> and List<Integer> share one class.",
    "Interview question: \"Can you overload print(List<String>) and print(List<Integer>)?\" No, both erase to print(List)."
   ],
   case: {
    year: "Scenario",
    title: "The crash a week later",
    body: "A raw list in old code received a number among names. The crash appeared a week later in another file, as ClassCastException. Adding <String> showed the wrong line at once.",
    lesson: "Raw types move errors far from their cause."
   },
   play: {
    k: "sort",
    title: "Compiles?",
    how: "Will the compiler accept it?",
    choices: ["Compiles", "Error"],
    tones: ["tl-g", "tl-r"],
    items: [
     ["List<Number> a = new ArrayList<>(); a.add(1);", 0, "An Integer is a Number."],
     ["List<Number> a = new ArrayList<Integer>();", 1, "Generics are not covariant."],
     ["List<? extends Number> a = new ArrayList<Integer>();", 0, "The wildcard allows it."],
     ["a.add(1) on a List<? extends Number>", 1, "The real type is unknown."],
     ["List<int> a;", 1, "No primitive type arguments."],
     ["List<? super Integer> a = new ArrayList<Number>();", 0, "Number is a supertype of Integer."]
    ]
   },
   lab: {
    k: "ask",
    title: "Generic method",
    how: "Describe a method for any type. AI helps you write its signature.",
    label: "What it does",
    btn: "Ask",
    examples: [
     ["Largest", "Return the largest item of any comparable list"],
     ["Copy", "Copy all items from one list into another"],
     ["Why", "Why does List<Object> not accept a List<String>?"]
    ],
    system: "You are an exact and friendly Java interviewer and teacher. Topic: Java generics, wildcards, PECS and type erasure. Use short code of at most 12 lines. Say the exact output or compile error and the rule behind it. If asked to quiz, ask one question and wait. Say which Java version a feature needs. If unsure, say so. Under 140 words."
   },
   kit: [
    [
     "Interview drill",
     "a strict but kind Java interviewer",
     "Ask me 5 interview questions on Java generics, one at a time, and score each out of 5.",
     "Show a better answer only after I try."
    ],
    [
     "Predict the output",
     "a Java exam setter",
     "Give me a tricky snippet on Java generics and ask what it prints or whether it compiles.",
     "One at a time. Explain after my answer."
    ]
   ],
   project: {
    title: "My generic box",
    brief: "Design one generic class or method.",
    fields: [
     ["a", "Its signature", "e.g. static <T extends Comparable<? super T>> T max(List<T> list)", 1],
     ["b", "Why generics here?", "e.g. one method for many types, checked early", 1]
    ],
    rubric: "Check that the answer is correct and in the learner's own words, with a real reason. Praise first, then correct the biggest gap."
   }
  },
  {
   id: 5,
   title: "Lambdas and functional interfaces",
   line: "Pass behaviour around like a value.",
   intro: "Sort by name, then by marks, then by age. Must you write a new class each time? A lambda is the short way.",
   frames: [
    { cap: "A functional interface has one abstract method.", v: [["cards", [["interface Check", "boolean test(int x)"]]]] },
    { cap: "A lambda is that method, written short.", v: [["chat", [["user", "x -> x > 0"], ["model", "a Check that tests positive", "good"]]]] },
    {
     cap: "Ready ones live in java.util.function.",
     v: [["cards", [["Predicate", "test: true or false"], ["Function", "change a value"], ["Consumer", "use it"], ["Supplier", "give one"]]]]
    },
    { cap: "A method reference is shorter still.", v: [["cards", [["System.out::println", "same as x -> println(x)"]]]] },
    { cap: "Local variables used inside must not change.", v: [["chat", [["user", "int n=1; n++; () -> n"], ["model", "compile error", "bad"]]]] }
   ],
   outro: "Lambda: inputs, arrow, result. The interface decides what it means.",
   see: "The film shows an interface with one method, a lambda, four ready interfaces, a method reference and a changed variable rejected.",
   points: [
    ["The four to know.", "Predicate<T>, Function<T,R>, Consumer<T>, Supplier<T>.", "A judge, a machine, an eater and a giver."],
    ["Effectively final.", "A lambda may use a local variable only if it is never reassigned.", "It takes a photo of the value, so the value must not move."],
    [
     "this is different.",
     "In a lambda, this is the surrounding object. In an anonymous class it is the new class itself.",
     "\"I\" said by a messenger means the sender."
    ],
    ["@FunctionalInterface.", "Optional, and it makes the compiler check there is just one abstract method.", "A label that is verified."]
   ],
   story: [
    "2014",
    "Java learns lambdas",
    "Java 8, released in March 2014, added lambdas, streams and default methods. Default methods let old interfaces such as List gain new methods without breaking classes that already implemented them."
   ],
   idea: "Give the method the \"what\", and let it handle the \"how\".",
   more: [
    "Interview question: \"Why were default methods added?\" To add methods to existing interfaces, such as forEach, without breaking implementers.",
    "Interview question: \"Lambda or anonymous class?\" A lambda works only for a functional interface, has no own this and cannot hold fields."
   ],
   case: {
    year: "Scenario",
    title: "Forty lines to three",
    body: "A screen had five anonymous classes for five sort orders. With Comparator.comparing and method references, each became one line, and a sixth order took a minute.",
    lesson: "Short code is good when its meaning stays clear."
   },
   play: {
    k: "sort",
    title: "Which interface?",
    how: "Which fits?",
    choices: ["Predicate", "Function", "Supplier"],
    tones: ["tl-g", "tl-y", "tl-r"],
    items: [
     ["x -> x % 2 == 0", 0, "Returns true or false."],
     ["name -> name.length()", 1, "Changes a String into a number."],
     ["() -> new ArrayList<>()", 2, "Takes nothing, gives a value."],
     ["s -> s.isEmpty()", 0, "A test."],
     ["price -> price * 118 / 100", 1, "Value in, value out."],
     ["() -> LocalDate.now()", 2, "Gives a value on request."]
    ]
   },
   lab: {
    k: "ask",
    title: "Make it a lambda",
    how: "Paste a small anonymous class. Try the lambda yourself, then ask.",
    label: "My code",
    btn: "Ask",
    examples: [
     ["Sort", "new Comparator<String>(){ public int compare(String a, String b){ return a.length()-b.length(); } }"],
     ["Run", "new Runnable(){ public void run(){ System.out.println(\"hi\"); } }"],
     ["Quiz", "Quiz me on java.util.function"]
    ],
    system: "You are an exact and friendly Java interviewer and teacher. Topic: lambdas, method references and functional interfaces. Use short code of at most 12 lines. Say the exact output or compile error and the rule behind it. If asked to quiz, ask one question and wait. Say which Java version a feature needs. If unsure, say so. Under 140 words."
   },
   kit: [
    [
     "Interview drill",
     "a strict but kind Java interviewer",
     "Ask me 5 interview questions on lambdas and functional interfaces, one at a time, and score each out of 5.",
     "Show a better answer only after I try."
    ],
    [
     "Predict the output",
     "a Java exam setter",
     "Give me a tricky snippet on lambdas and functional interfaces and ask what it prints or whether it compiles.",
     "One at a time. Explain after my answer."
    ]
   ],
   project: {
    title: "My lambdas",
    brief: "Write two lambdas for a shop app.",
    fields: [
     ["a", "Two lambdas with their interface types", "e.g. Predicate<Item> cheap = i -> i.price() < 100;", 1],
     ["b", "What is effectively final?", "e.g. a local that is never assigned again", 1]
    ],
    rubric: "Check that the answer is correct and in the learner's own words, with a real reason. Praise first, then correct the biggest gap."
   }
  },
  {
   id: 6,
   title: "Streams",
   line: "Say what you want, not how to loop.",
   intro: "From 10,000 orders, find the total of the paid ones. A stream reads like that sentence.",
   frames: [
    {
     cap: "A stream is a pipeline: source, steps, end.",
     v: [["cards", [["orders.stream()", "source"], ["filter, map", "middle steps"], ["sum, toList", "end"]]]]
    },
    { cap: "Middle steps are lazy. Nothing runs without an end.", v: [["chat", [["user", "stream.filter(...)"], ["model", "nothing happens yet", "good"]]]] },
    { cap: "map changes each item. filter keeps some.", v: [["cards", [["filter", "paid only"], ["map", "take the amount"]]]] },
    { cap: "Collectors group and count.", v: [["cards", [["groupingBy(city)", "Map of city to list"]]]] },
    { cap: "A stream can be used once.", v: [["chat", [["user", "s.count(); s.count();"], ["model", "IllegalStateException", "bad"]]]] }
   ],
   outro: "Source, steps, one end. Lazy until the end, and used once.",
   see: "The film shows a pipeline, a lazy step, filter and map, grouping and a stream used twice.",
   points: [
    [
     "Intermediate and terminal.",
     "filter, map, sorted, distinct are intermediate. collect, toList, reduce, count, forEach end it.",
     "Adding stations to a line, then switching it on."
    ],
    ["map and flatMap.", "flatMap opens inner lists into one flat stream.", "Many boxes of sweets poured into one tray."],
    ["toMap needs care.", "Two items with one key throw IllegalStateException unless you give a merge function.", "Two people claiming one locker."],
    ["Parallel is not free.", "parallel() helps large, independent, CPU heavy work. Shared variables make wrong answers.", "Ten cooks in a tiny kitchen."]
   ],
   story: [
    "2004",
    "Map and reduce at large scale",
    "In 2004, Jeffrey Dean and Sanjay Ghemawat of Google described MapReduce: apply a map to many records, then reduce the results, spread over many machines. Java streams use the same friendly ideas inside one program."
   ],
   idea: "A good stream reads like the question it answers.",
   more: [
    "Coding question: \"Count each word.\" words.stream() .collect(Collectors.groupingBy(w -> w, Collectors.counting()))",
    "Coding question: \"Second highest salary.\" map to salary, distinct, sorted in reverse order, skip(1), findFirst. It returns an Optional, so say what happens when there is none."
   ],
   case: {
    year: "Scenario",
    title: "The missing total",
    body: "A report used parallel forEach adding into a normal variable held in an array. Totals changed on every run. Replacing it with mapToLong and sum gave the same correct answer each time.",
    lesson: "Let the stream combine the results."
   },
   play: {
    k: "sort",
    title: "Middle or end?",
    how: "Is it an intermediate or a terminal operation?",
    choices: ["Intermediate", "Terminal"],
    tones: ["tl-g", "tl-y"],
    items: [
     ["filter", 0, "Returns a stream."],
     ["collect", 1, "Produces the result."],
     ["map", 0, "Returns a stream."],
     ["count", 1, "Ends the stream."],
     ["sorted", 0, "Returns a stream."],
     ["reduce", 1, "Combines into one value."]
    ]
   },
   lab: {
    k: "ask",
    title: "Write the pipeline",
    how: "Say the question in words. Try the stream, then ask.",
    label: "The question",
    btn: "Ask",
    examples: [
     ["Group", "Group students by class and count them"],
     ["Top", "Names of the three highest paid employees"],
     ["Flat", "All distinct words from a list of sentences"]
    ],
    system: "You are an exact and friendly Java interviewer and teacher. Topic: the Stream API and Collectors. Use short code of at most 12 lines. Say the exact output or compile error and the rule behind it. If asked to quiz, ask one question and wait. Say which Java version a feature needs. If unsure, say so. Under 140 words."
   },
   kit: [
    [
     "Interview drill",
     "a strict but kind Java interviewer",
     "Ask me 5 interview questions on Java streams, one at a time, and score each out of 5.",
     "Show a better answer only after I try."
    ],
    [
     "Predict the output",
     "a Java exam setter",
     "Give me a tricky snippet on Java streams and ask what it prints or whether it compiles.",
     "One at a time. Explain after my answer."
    ]
   ],
   project: {
    title: "Three pipelines",
    brief: "Write streams for a list of orders.",
    fields: [
     ["a", "Total of paid orders, and orders per city", "e.g. orders.stream().filter(Order::paid) .mapToLong(Order::amount).sum()", 1],
     ["b", "When would you not use a stream?", "e.g. when a plain loop is clearer or must stop in the middle in a complex way", 1]
    ],
    rubric: "Check that the answer is correct and in the learner's own words, with a real reason. Praise first, then correct the biggest gap."
   }
  },
  {
   id: 7,
   title: "Exceptions in depth, and Optional",
   line: "Fail with meaning, and say when there is nothing.",
   intro: "A method cannot find the user. Should it return null, throw, or return an Optional? Interviewers want your reason.",
   frames: [
    { cap: "Make your own exception when it carries meaning.", v: [["cards", [["class NoSeatException", "extends RuntimeException"]]]] },
    { cap: "Keep the cause when you wrap.", v: [["chat", [["user", "throw new AppException(\"save\", e)"], ["model", "original trace kept", "good"]]]] },
    { cap: "Several types in one catch.", v: [["cards", [["catch (A | B e)", "one block"]]]] },
    { cap: "Optional says: there may be no value.", v: [["cards", [["findById(7)", "Optional<User>"]]]] },
    { cap: "Do not call get without checking.", v: [["chat", [["user", "Optional.empty().get()"], ["model", "NoSuchElementException", "bad"]]]] }
   ],
   outro: "Throw for real problems, return Optional when empty is normal, and never lose the cause.",
   see: "The film shows a custom exception, a wrapped cause, a multi catch, an Optional and a wrong get.",
   points: [
    [
     "Checked or unchecked for your own?",
     "Checked when the caller can really recover. Unchecked for programming mistakes and broken rules.",
     "A warning you can act on, or a fault to repair."
    ],
    ["orElse and orElseGet.", "orElse(x) always computes x. orElseGet(() -> x) computes only when empty.", "Buying a spare before knowing you need it."],
    ["Where Optional belongs.", "As a return type. Avoid it for fields and parameters.", "A reply envelope, not a piece of furniture."],
    ["Suppressed exceptions.", "If close fails while another exception is flying, it is kept in getSuppressed().", "A second complaint stapled to the first."]
   ],
   story: [
    "2003",
    "The debate on checked exceptions",
    "Java makes the compiler check some exceptions. In a 2003 interview, Anders Hejlsberg, lead designer of C#, explained why C# does not: he feared empty catch blocks and long throws lists. Java developers still debate it, which is why interviewers ask for your opinion."
   ],
   idea: "An error message is written for the person who must repair it.",
   more: [
    "Interview question: \"final, finally, finalize?\" final is a keyword, finally is a block, finalize is an old cleanup method that is deprecated and should not be used.",
    "Interview question: \"How do you design exceptions for a service?\" A small base type, meaningful subtypes, causes kept, logged once at the edge."
   ],
   case: {
    year: "Scenario",
    title: "Logged five times",
    body: "Every layer caught, logged and threw again. One failure filled the log with five traces and hid a second failure. The team chose to log once, at the edge.",
    lesson: "Handle or pass on. Not both at every step."
   },
   play: {
    k: "sort",
    title: "Throw or Optional?",
    how: "What should the method do?",
    choices: ["Optional", "Exception"],
    tones: ["tl-g", "tl-r"],
    items: [
     ["A search that may find nobody", 0, "Empty is a normal result."],
     ["A negative amount passed to withdraw", 1, "A broken rule."],
     ["A middle name that some people lack", 0, "Absence is normal."],
     ["The database is down", 1, "A failure, not an empty result."],
     ["The first item of a possibly empty list", 0, "May be none."],
     ["A required config file is missing at start", 1, "Stop with a clear message."]
    ]
   },
   lab: {
    k: "ask",
    title: "Design the errors",
    how: "Describe a service. Suggest your exceptions first, then ask.",
    label: "The service",
    btn: "Ask",
    examples: [["Booking", "Seat booking with payment"], ["Upload", "File upload with a size limit"], ["Optional", "Show orElse against orElseGet"]],
    system: "You are an exact and friendly Java interviewer and teacher. Topic: exception design, try-with-resources and Optional. Use short code of at most 12 lines. Say the exact output or compile error and the rule behind it. If asked to quiz, ask one question and wait. Say which Java version a feature needs. If unsure, say so. Under 140 words."
   },
   kit: [
    [
     "Interview drill",
     "a strict but kind Java interviewer",
     "Ask me 5 interview questions on exceptions and Optional, one at a time, and score each out of 5.",
     "Show a better answer only after I try."
    ],
    [
     "Predict the output",
     "a Java exam setter",
     "Give me a tricky snippet on exceptions and Optional and ask what it prints or whether it compiles.",
     "One at a time. Explain after my answer."
    ]
   ],
   project: {
    title: "My error design",
    brief: "Design errors for a booking service.",
    fields: [
     ["a", "Two exceptions and when each is thrown", "e.g. NoSeatException when the show is full", 1],
     ["b", "One method that returns Optional", "e.g. Optional<Booking> find(long id)", 1]
    ],
    rubric: "Check that the answer is correct and in the learner's own words, with a real reason. Praise first, then correct the biggest gap."
   }
  },
  {
   id: 8,
   title: "Records, enums and nested classes",
   line: "Say more with less code.",
   intro: "A class that only carries data used to need fifty lines. A fixed list of choices was kept in numbers. Both have better forms.",
   frames: [
    { cap: "A record is a small class for data.", v: [["cards", [["record Point(int x, int y)", "constructor, accessors, equals", "good"]]]] },
    { cap: "The accessor is x(), not getX().", v: [["chat", [["user", "p.x()"], ["model", "3", "good"]]]] },
    { cap: "An enum is a fixed list of named objects.", v: [["cards", [["enum Day", "MON, TUE, WED"]]]] },
    { cap: "Enums can have fields and methods.", v: [["cards", [["GOLD(20)", "discount()"]]]] },
    {
     cap: "A static nested class needs no outer object. An inner class does.",
     v: [["cards", [["static class Node", "stands alone"], ["class Item", "holds outer.this"]]]]
    }
   ],
   outro: "Record for data, enum for fixed choices, static nested unless you need the outer object.",
   see: "The film shows a record, its accessor, an enum, an enum with a value and two kinds of nested class.",
   points: [
    [
     "Records are shallowly immutable.",
     "The fields are final, but a list inside can still change. Copy it in the compact constructor.",
     "A sealed box holding an open bag."
    ],
    ["What a record cannot do.", "It cannot extend a class and cannot add instance fields. It can implement interfaces.", "A printed form with fixed boxes."],
    ["Compare enums with ==.", "There is one object per constant. valueOf throws for a wrong name.", "Only one Monday exists."],
    ["Avoid ordinal() in stored data.", "Reordering constants changes the numbers. Store the name.", "House numbers that move when a house is added."]
   ],
   story: [
    "2020",
    "Records arrive",
    "Records appeared as a preview in Java 14 in 2020 and became permanent in Java 16 in 2021. They answered a long complaint that Java needed too much code for a class that only holds data."
   ],
   idea: "Let the language write the dull parts.",
   more: [
    "Interview question: \"How do you write a singleton?\" An enum with one constant: safe with threads and serialization, as Joshua Bloch advises in Effective Java.",
    "Interview question: \"Can a record have a constructor check?\" Yes, in the compact constructor: record Age(int v) { Age { if (v < 0) throw ... } }"
   ],
   case: {
    year: "Scenario",
    title: "Status 3",
    body: "A system stored order status as numbers. Someone read 3 as shipped when it meant cancelled. An enum with names ended the guessing.",
    lesson: "Give a fixed choice a name, not a number."
   },
   play: {
    k: "sort",
    title: "Record, enum or class?",
    how: "What fits best?",
    choices: ["Record", "Enum", "Class"],
    tones: ["tl-g", "tl-y", "tl-r"],
    items: [
     ["A pair of latitude and longitude", 0, "Plain data."],
     ["The seven days", 1, "Fixed choices."],
     ["A bank account whose balance changes", 2, "State that changes."],
     ["An API reply with three values", 0, "Data carrier."],
     ["Sizes small, medium, large", 1, "A fixed set."],
     ["A child class of Vehicle", 2, "Records cannot extend classes."]
    ]
   },
   lab: {
    k: "ask",
    title: "Shorten my class",
    how: "Paste a data class. Try the record, then ask.",
    label: "My class",
    btn: "Ask",
    examples: [
     ["Point", "final class Point { private final int x, y; /* constructor, getters, equals, hashCode */ }"],
     ["Status", "static final int NEW=0, PAID=1, SENT=2;"],
     ["Quiz", "Quiz me on records and enums"]
    ],
    system: "You are an exact and friendly Java interviewer and teacher. Topic: records, enums and nested classes. Use short code of at most 12 lines. Say the exact output or compile error and the rule behind it. If asked to quiz, ask one question and wait. Say which Java version a feature needs. If unsure, say so. Under 140 words."
   },
   kit: [
    [
     "Interview drill",
     "a strict but kind Java interviewer",
     "Ask me 5 interview questions on records, enums and nested classes, one at a time, and score each out of 5.",
     "Show a better answer only after I try."
    ],
    [
     "Predict the output",
     "a Java exam setter",
     "Give me a tricky snippet on records, enums and nested classes and ask what it prints or whether it compiles.",
     "One at a time. Explain after my answer."
    ]
   ],
   project: {
    title: "My types",
    brief: "Model a food order.",
    fields: [
     ["a", "One record and one enum", "e.g. record Line(String dish, int qty); enum Status { NEW, PAID, SENT }", 1],
     ["b", "How do you keep the record immutable?", "e.g. List.copyOf in the compact constructor", 1]
    ],
    rubric: "Check that the answer is correct and in the learner's own words, with a real reason. Praise first, then correct the biggest gap."
   }
  },
  {
   id: 9,
   title: "Dates, numbers and languages",
   line: "Time is harder than it looks.",
   intro: "Add one month to 31 January. What day is it? The date classes know, if you ask them correctly.",
   frames: [
    { cap: "java.time objects never change.", v: [["chat", [["user", "d.plusDays(1); print(d)"], ["model", "the same old date", "bad"]]]] },
    {
     cap: "Choose the right type.",
     v: [["cards", [["LocalDate", "a date"], ["LocalDateTime", "date and time, no zone"], ["ZonedDateTime", "with a zone"], ["Instant", "a point on the time line"]]]]
    },
    { cap: "Period counts days and months. Duration counts seconds.", v: [["cards", [["Period", "1 month"], ["Duration", "36 hours"]]]] },
    { cap: "Format for people with DateTimeFormatter.", v: [["chat", [["user", "ofPattern(\"dd-MM-yyyy\")"], ["model", "05-01-2027", "good"]]]] },
    { cap: "Locale changes how numbers and words appear.", v: [["cards", [["India", "₹ and its own grouping"], ["Germany", "1.234,50"]]]] }
   ],
   outro: "Store in UTC or Instant, show in the person's zone, and keep the returned value.",
   see: "The film shows a date that did not change, four time types, period and duration, a formatted date and two locales.",
   points: [
    ["Month end rules.", "31 January plus one month gives the last day of February.", "A short month takes the extra days."],
    ["Pattern letters matter.", "MM is month, mm is minute. yyyy is the year, YYYY is the week based year.", "One wrong letter, one wrong year in late December."],
    ["ResourceBundle.", "Keeps messages in files per language, such as messages_ta.properties, with a fallback.", "One form printed in many languages."],
    ["NumberFormat.", "getCurrencyInstance(locale) formats money for that place.", "A shopkeeper writing the price the local way."]
   ],
   story: [
    "2000",
    "The year 2000",
    "Many older programs stored a year with two digits, so 2000 could look like 1900. Companies and governments spent years checking and repairing before 1 January 2000. Java 8 later replaced the old Date and Calendar troubles with java.time, led by Stephen Colebourne, author of Joda-Time."
   ],
   idea: "Never store a time without knowing its zone.",
   more: [
    "Interview question: \"Why is java.time better than Date and Calendar?\" Immutable, thread safe, clear types, months start at 1.",
    "Interview question: \"Is SimpleDateFormat thread safe?\" No. DateTimeFormatter is."
   ],
   case: {
    year: "Scenario",
    title: "The December receipts",
    body: "A shop printed receipts with YYYY. On 29 December 2025 they showed 2026, because that week belongs to the next year. One letter changed to yyyy fixed it.",
    lesson: "Test dates around the new year."
   },
   play: {
    k: "sort",
    title: "Which type?",
    how: "Pick the best type.",
    choices: ["LocalDate", "Instant", "ZonedDateTime"],
    tones: ["tl-g", "tl-y", "tl-r"],
    items: [
     ["A birthday", 0, "A date only."],
     ["When a server got a request", 1, "A point in time."],
     ["A meeting at 10 am in London", 2, "Needs the zone."],
     ["A public holiday", 0, "A date."],
     ["A log timestamp", 1, "Machine time."],
     ["A flight departure in local time", 2, "Zone matters."]
    ]
   },
   lab: {
    k: "ask",
    title: "Date puzzles",
    how: "Guess the result, then ask.",
    label: "Code and guess",
    btn: "Ask",
    examples: [
     ["Month", "LocalDate.of(2027, 1,31).plusMonths(1)"],
     ["Immutable", "LocalDate d = LocalDate.of(2027,1,1); d.plusDays(5); print(d);"],
     ["Locale", "How does ResourceBundle choose a file?"]
    ],
    system: "You are an exact and friendly Java interviewer and teacher. Topic: java.time, formatting and localisation. Use short code of at most 12 lines. Say the exact output or compile error and the rule behind it. If asked to quiz, ask one question and wait. Say which Java version a feature needs. If unsure, say so. Under 140 words."
   },
   kit: [
    [
     "Interview drill",
     "a strict but kind Java interviewer",
     "Ask me 5 interview questions on java.time and localisation, one at a time, and score each out of 5.",
     "Show a better answer only after I try."
    ],
    [
     "Predict the output",
     "a Java exam setter",
     "Give me a tricky snippet on java.time and localisation and ask what it prints or whether it compiles.",
     "One at a time. Explain after my answer."
    ]
   ],
   project: {
    title: "My reminders",
    brief: "Design a reminder app for two countries.",
    fields: [
     ["a", "What do you store, and in which type?", "e.g. Instant for the moment, plus the zone of the user", 1],
     ["b", "One date trap you will test", "e.g. adding a month at the end of January", 1]
    ],
    rubric: "Check that the answer is correct and in the learner's own words, with a real reason. Praise first, then correct the biggest gap."
   }
  },
  {
   id: 10,
   title: "Files and input output",
   line: "Read, write and close, without losing data.",
   intro: "A marks file of two million lines. Read it all at once and the program may run out of memory. Read it well and it hardly notices.",
   frames: [
    { cap: "Path and Files are the modern tools.", v: [["cards", [["Path.of(\"marks.csv\")", "where"], ["Files", "what to do"]]]] },
    { cap: "Read line by line for big files.", v: [["chat", [["user", "Files.lines(path)"], ["model", "a lazy stream", "good"]]]] },
    { cap: "Close what you open.", v: [["cards", [["try (var r = ...)", "closed for you", "good"]]]] },
    { cap: "Bytes use streams. Text uses readers and writers.", v: [["cards", [["InputStream", "bytes"], ["Reader", "characters"]]]] },
    { cap: "Never deserialize data you do not trust.", v: [["cards", [["readObject(unknown)", "dangerous", "bad"]]]] }
   ],
   outro: "Use Path and Files, name the charset, close with try, and distrust incoming objects.",
   see: "The film shows path and files, lazy lines, try with resources, bytes against characters and a warning on deserialization.",
   points: [
    [
     "readString or lines.",
     "readString and readAllLines load everything. lines and a BufferedReader go step by step.",
     "Drinking from a glass, not the whole tank."
    ],
    ["Charset.", "Since Java 18 the default is UTF-8. Before that it depended on the computer.", "Agree on the language before reading the letter."],
    ["Buffering.", "A buffer reduces the number of trips to the disk.", "Carry a tray, not one cup at a time."],
    [
     "Serialization.",
     "Serializable marks a class. transient fields are not saved. serialVersionUID guards versions.",
     "A packing list with items left out on purpose."
    ]
   ],
   story: [
    "2015",
    "Objects that ran commands",
    "In 2015, researchers showed that many Java servers that deserialized data from outside, with certain common libraries present, could be made to run an attacker's commands. Many teams then moved to plain data formats such as JSON and added filters."
   ],
   idea: "Data from outside is a guest. Check it at the door.",
   more: [
    "Interview question: \"How do you read a 10 GB file?\" Line by line with a BufferedReader or Files.lines, never readAllLines, and close it.",
    "Interview question: \"What does transient do?\" The field is skipped in serialization and comes back with its default value."
   ],
   case: {
    year: "Scenario",
    title: "Too many open files",
    body: "A report tool crashed after some hours with \"Too many open files\". A reader was closed only on success. try with resources fixed it.",
    lesson: "Close on every path, and let the language do it."
   },
   play: {
    k: "spot",
    title: "Review this reader",
    how: "Tap each line with a problem.",
    from: "Pull request: count the passed students",
    parts: [
     ["var lines = Files.readAllLines(path);", 1, "Loads the whole file. Use Files.lines for big ones."],
     ["var out = new FileWriter(\"result.txt\");", 1, "Never closed if something fails. Use try with resources."],
     ["long n = lines.stream()", 0, "Fine."],
     ["    .filter(l -> l.endsWith(\"PASS\"))", 0, "A clear filter."],
     ["    .count();", 0, "Returns a long."],
     ["catch (Exception e) { }", 1, "The failure disappears."]
    ],
    done: "Three findings, each with a simple repair."
   },
   lab: {
    k: "ask",
    title: "File help",
    how: "Say what you want to do with a file.",
    label: "The task",
    btn: "Ask",
    examples: [["Big", "Find the longest line of a very large file"], ["Copy", "Copy a folder with its files"], ["Safe", "Why is deserialization risky?"]],
    system: "You are an exact and friendly Java interviewer and teacher. Topic: java.nio.file, I/O streams and serialization security. Use short code of at most 12 lines. Say the exact output or compile error and the rule behind it. If asked to quiz, ask one question and wait. Say which Java version a feature needs. If unsure, say so. Under 140 words."
   },
   kit: [
    [
     "Interview drill",
     "a strict but kind Java interviewer",
     "Ask me 5 interview questions on Java file handling, one at a time, and score each out of 5.",
     "Show a better answer only after I try."
    ],
    [
     "Predict the output",
     "a Java exam setter",
     "Give me a tricky snippet on Java file handling and ask what it prints or whether it compiles.",
     "One at a time. Explain after my answer."
    ]
   ],
   project: {
    title: "My file task",
    brief: "Plan a program that totals a large sales file.",
    fields: [
     ["a", "How you read it and handle bad lines", "e.g. Files.lines, skip and count lines that cannot be read", 1],
     ["b", "What you write out, and how it is closed", "e.g. try with resources on a BufferedWriter", 1]
    ],
    rubric: "Check that the answer is correct and in the learner's own words, with a real reason. Praise first, then correct the biggest gap."
   }
  }
 ],
 chapters: [
  {
   id: "d0",
   title: "Build and test like a team",
   sub: "Maven, Gradle and JUnit in plain words",
   beats: [
    { t: "scene", clip: "c-typing", line: "One class is easy to run. A hundred need a helper." },
    {
     t: "cards",
     numbered: true,
     title: "A build tool",
     items: [
      ["Maven", "A pom.xml file lists libraries and builds the project."],
      ["Gradle", "The same job with a script file."],
      ["Standard folders", "src/main/java for code, src/test/java for tests."],
      ["One command", "mvn test or gradle test runs everything."]
     ]
    },
    {
     t: "cards",
     numbered: true,
     title: "A first JUnit test",
     items: [["Arrange", "Make the object."], ["Act", "Call the method."], ["Assert", "assertEquals(expected, actual)."], ["Edge cases", "Empty, null, largest value."]]
    },
    { t: "note", warn: true, text: "Add only libraries you know, and keep them updated. They become part of your program." },
    {
     t: "say",
     big: "A test is an example that checks itself.",
     text: "Write one for each collection or stream exercise in this course. It is also the best interview habit."
    }
   ]
  },
  {
   id: "d1",
   title: "Coding problems that come often",
   sub: "Practise these until you can explain them",
   beats: [
    { t: "scene", clip: "c-library", line: "Interviews repeat a few shapes of problem. Learn the shapes." },
    {
     t: "cards",
     numbered: true,
     title: "With a map or set",
     items: [
      ["First non repeating letter", "Count in a LinkedHashMap, then read in order."],
      ["Two numbers that sum to a target", "Remember seen numbers in a map."],
      ["Find duplicates", "set.add returns false the second time."],
      ["Group anagrams", "Use the sorted letters as the key."]
     ]
    },
    {
     t: "cards",
     numbered: true,
     title: "With a stack, queue or two pointers",
     items: [
      ["Balanced brackets", "Push opening ones on an ArrayDeque."],
      ["Reverse words", "Split, then walk from the end."],
      ["Merge two sorted arrays", "One pointer in each."],
      ["LRU cache", "LinkedHashMap with access order, or a map and a linked list."]
     ]
    },
    { t: "note", text: "For each one, say the time and space cost before the interviewer asks." },
    { t: "say", big: "Solve it twice. Explain it once more.", text: "Come back after three days and solve it again without looking." }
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
  name: "The locker trick",
  steps: [
   { say: "I put your name card in a locker. The locker number comes from your name.", show: "🗄️ 🔢 🃏" },
   { say: "Now I change one letter on the card inside your head, and ask for it again…", wave: true, show: "🃏✏️" },
   { say: "The new name points to another locker. Your card is still there, but nobody looks there. Never change a key in a map.", show: "🗄️ ❓" }
  ]
 },
 final: {
  title: "Final project: explain your own program",
  sub: "Write a small program that uses collections and streams, such as a library, an order list or a marks report. Present it as in an interview. Ask Friend to check it, then submit. Say honestly what you wrote yourself.",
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
  welcome1: "Vanakkam, and welcome back. I'm **Friend**. In this course we go into collections, streams and the questions interviewers like.",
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
  metaTitle: "Java Collections and Streams Course with Interview Questions, ₹99 | Aadhirai Innovations",
  metaDesc: "Intermediate Java: equals and hashCode, collections, HashMap inside, generics, lambdas, streams, records, dates and files, with interview questions. ₹99 opens all four Java courses. Two lessons free.",
  h1: "Move from basics to real Java.",
  lede: "Collections, generics, lambdas and streams, with interview questions in every lesson. One payment of ₹99 opens all four Java courses. Every screen can be read aloud.",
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
   "You added a student to a set.",
   "You search for the same student, and Java says no.",
   "equals, hashCode, HashMap, generics and streams, in plain words.",
   "Hard interview questions in every lesson, with practice beside an AI interviewer.",
   "Java Intermediate. Know what happens inside."
  ],
  outH: "After this course, you can",
  out: [
   ["Explain HashMap inside", "Buckets, equals and resize."],
   ["Choose the right collection", "With its cost."],
   ["Write generic code", "And read wildcards."],
   ["Solve tasks with streams", "Group, count and combine."],
   ["Design errors and types", "Records, enums, Optional."],
   ["Handle dates and files safely", "Without leaks."]
  ],
  whoH: "Made for people who know the basics",
  who: [
   "Learners of Java Fundamentals",
   "College students before placements",
   "Freshers preparing for interviews",
   "Developers moving to Java",
   "Testers who automate",
   "People returning after a break"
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
  freeL: ["Lesson 1, equals and hashCode, and lesson 5, Lambdas", "Preview films of every lesson", "A few tries with AI every day"],
  startFree: "Start free",
  navAll: "All courses",
  navLessons: "Lessons",
  navPrice: "Price",
  faqH: "Questions",
  faq: [
   [
    "Will I crack any Java interview after this?",
    "No course can promise that. It teaches the ideas interviews are built on and gives many practice questions. Your own coding practice does the rest."
   ],
   [
    "What should I know first?",
    "Core Java: classes, interfaces, strings and exceptions. If these are new, begin with Java Fundamentals, which the same payment opens."
   ],
   ["How hard are the quizzes?", "Each lesson asks 10 interview style questions and you need 9 right. You can try again as often as you like."],
   [
    "Will this prepare me for the Oracle exam?",
    "The four courses cover many topics of Oracle's Java SE 21 Developer Professional exam, 1Z0-830. They are not official and do not replace practice tests and Oracle's own topic list."
   ],
   ["Are the other Java courses included?", "Yes. One payment of ₹99 opens all four Java courses for one year."],
   [
    "Is this an Oracle certificate?",
    "No. It is a course certificate from Aadhirai Innovations. Java is a trademark of Oracle, and this course is not connected with Oracle."
   ]
  ],
  homeTitle: "Java Intermediate: collections and streams",
  homeLine: "equals and hashCode, HashMap inside, generics, lambdas, streams, records, dates and files, with hard interview questions.",
  hours: "About 3 hours",
  level: "Knows core Java"
 }
};
