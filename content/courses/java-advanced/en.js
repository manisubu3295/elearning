// English words of the java-advanced course. Same shape as java-basics. Rules: docs/COURSE_TEMPLATE.md
module.exports = {
 title: "Java Advanced",
 subtitle: "JVM memory, concurrency, design and databases, for senior questions",
 stages: ["Inside the JVM", "Many threads", "Design and delivery"],
 lessons: [
  {
   id: 1,
   title: "JVM memory: heap, stack and metaspace",
   line: "Know where things live, and why memory runs out.",
   intro: "The service ran well for a week and then stopped with OutOfMemoryError. Where did the memory go? To answer, you must know the rooms of the JVM.",
   frames: [
    { cap: "Each thread has its own stack of method calls.", v: [["cards", [["main thread", "its stack"], ["worker thread", "its stack"]]]] },
    { cap: "Objects live in the shared heap.", v: [["cards", [["new Order()", "on the heap"]]]] },
    { cap: "Class information lives in metaspace, outside the heap.", v: [["cards", [["metaspace", "classes and methods"]]]] },
    { cap: "Too deep recursion fills a stack.", v: [["chat", [["user", "f() { f(); }"], ["model", "StackOverflowError", "bad"]]]] },
    { cap: "A list that only grows fills the heap.", v: [["chat", [["user", "cache.add(x) for ever"], ["model", "OutOfMemoryError", "bad"]]]] }
   ],
   outro: "Stacks per thread, one heap, metaspace for classes. A leak is something still held that is no longer needed.",
   see: "The film shows thread stacks, the shared heap, metaspace, endless recursion and a list that only grows.",
   points: [
    ["Stack.", "Holds frames: local variables and references. Freed when the method returns.", "Notes on your desk, cleared after each task."],
    ["Heap.", "Holds objects and arrays. Shared by all threads. Sized with -Xmx.", "The common store room."],
    [
     "Leaks in Java.",
     "Static collections, listeners never removed, unclosed resources, ThreadLocal in a thread pool.",
     "A cupboard where things go in and never come out."
    ],
    ["Find before you fix.", "Take a heap dump and look at what holds the most, before adding memory.", "A doctor tests before giving medicine."]
   ],
   story: [
    "1999",
    "The HotSpot engine",
    "The HotSpot virtual machine came from work on the Self and Smalltalk languages by a small company, Animorphic Systems, which Sun bought in 1997. HotSpot became part of Java around 1999 and is still the most used JVM. Its name comes from finding the hot spots in code and compiling them."
   ],
   idea: "Memory is not lost. Something is still holding it.",
   more: [
    "Interview question: \"Stack against heap?\" Say what lives in each, who owns it, how it is freed and which error each gives.",
    "Interview question: \"Can Java have a memory leak?\" Yes. The collector frees only what is unreachable. Give a static cache as the example."
   ],
   case: {
    year: "Scenario",
    title: "The cache without a limit",
    body: "A service kept every search result in a static HashMap. It died every four days. A size limit with the oldest entries removed ended the restarts.",
    lesson: "Every cache needs a limit."
   },
   play: {
    k: "sort",
    title: "Where does it live?",
    how: "Stack, heap or metaspace?",
    choices: ["Stack", "Heap", "Metaspace"],
    tones: ["tl-g", "tl-y", "tl-r"],
    items: [
     ["A local int in a method", 0, "In the frame."],
     ["An object made with new", 1, "Objects are on the heap."],
     ["The loaded class definition", 2, "Class metadata."],
     ["The reference variable inside a method", 0, "The variable is in the frame, the object is not."],
     ["An array of one million ints", 1, "Arrays are objects."],
     ["Method bytecode information", 2, "Part of class data."]
    ]
   },
   lab: {
    k: "ask",
    title: "Diagnose memory",
    how: "Describe the symptom. Say your guess, then ask.",
    label: "The symptom",
    btn: "Ask",
    examples: [
     ["Heap", "OutOfMemoryError: Java heap space after three days"],
     ["Stack", "StackOverflowError in a tree walk"],
     ["Meta", "OutOfMemoryError: Metaspace after many redeploys"]
    ],
    system: "You are an exact and friendly Java interviewer and teacher. Topic: JVM memory areas, leaks and heap dumps. Use short code of at most 12 lines. Say the exact output or compile error and the rule behind it. If asked to quiz, ask one question and wait. Say which Java version a feature needs. If unsure, say so. Under 140 words."
   },
   kit: [
    [
     "Interview drill",
     "a strict but kind Java interviewer",
     "Ask me 5 interview questions on JVM memory, one at a time, and score each out of 5.",
     "Show a better answer only after I try."
    ],
    [
     "Predict the output",
     "a Java exam setter",
     "Give me a tricky snippet on JVM memory and ask what it prints or whether it compiles.",
     "One at a time. Explain after my answer."
    ]
   ],
   project: {
    title: "My memory map",
    brief: "Explain the memory of one of your programs.",
    fields: [
     ["a", "What goes on stack and heap?", "e.g. loop counters on the stack, orders on the heap", 1],
     ["b", "One possible leak and the fix", "e.g. a static list, replaced by a bounded cache", 1]
    ],
    rubric: "Check that the answer is correct and in the learner's own words, with a real reason. Praise first, then correct the biggest gap."
   }
  },
  {
   id: 2,
   title: "Garbage collection",
   line: "The cleaner that works while you work.",
   intro: "You never call free in Java. So who cleans, when, and why does the program sometimes pause?",
   frames: [
    { cap: "Objects that no root can reach are garbage.", v: [["cards", [["roots", "stacks, static fields"], ["unreachable", "can be removed", "bad"]]]] },
    { cap: "Most objects die young.", v: [["cards", [["young generation", "cleaned often"], ["old generation", "cleaned less"]]]] },
    { cap: "G1 is the usual collector. It works in regions.", v: [["cards", [["G1", "balance of speed and pause"]]]] },
    { cap: "ZGC aims for very short pauses.", v: [["cards", [["ZGC", "large heaps, tiny pauses"]]]] },
    { cap: "You can ask with System.gc(), but you cannot order.", v: [["chat", [["user", "System.gc()"], ["model", "only a request", "good"]]]] }
   ],
   outro: "Reachability decides what dies. Choose a collector by what matters: throughput or pause.",
   see: "The film shows reachable and unreachable objects, young and old generations, G1 regions, ZGC and a request to collect.",
   points: [
    ["Roots.", "Active stacks, static fields and a few others. Whatever they reach survives.", "Threads of a net tied to poles."],
    ["Generations.", "New objects go to the young area. Survivors move to the old.", "Most visitors leave soon. Those who stay get a room."],
    [
     "Choices.",
     "Serial for small, Parallel for throughput, G1 the balanced default, ZGC and Shenandoah for short pauses.",
     "A broom, a team, a careful team, a silent team."
    ],
    ["finalize is gone for good use.", "Deprecated. Use try-with-resources, or Cleaner.", "Do not wait for the cleaner to lock your door."]
   ],
   story: [
    "1959",
    "The first garbage collector",
    "Around 1959, John McCarthy added automatic garbage collection to the Lisp language, so that programmers would not have to free memory by hand. Java made the idea everyday work for millions of programmers."
   ],
   idea: "Keep objects short lived and let the collector do what it is good at.",
   more: [
    "Interview question: \"What are the GC roots?\" Local variables in active threads, static fields, JNI references and live threads.",
    "Interview question: \"How would you tune GC?\" Measure first with logs (-Xlog:gc), set a goal for pause or throughput, change one thing, measure again."
   ],
   case: {
    year: "Scenario",
    title: "Pauses at lunch time",
    body: "A billing app froze for two seconds at busy hours. GC logs showed very frequent full collections. The real cause was a report that loaded a whole table. Loading in pages removed the pauses.",
    lesson: "Fix what creates the garbage before tuning the cleaner."
   },
   play: {
    k: "sort",
    title: "Collectable now?",
    how: "Can this object be collected?",
    choices: ["Yes", "No"],
    tones: ["tl-g", "tl-y"],
    items: [
     ["A local object after its method returned, kept nowhere else", 0, "Unreachable."],
     ["An object in a static list", 1, "A root holds it."],
     ["Two objects that point only to each other", 0, "Java handles cycles."],
     ["An object referenced by a running thread", 1, "Reachable."],
     ["An object only weakly referenced", 0, "A WeakReference does not keep it alive."],
     ["A value in a live map", 1, "Reachable through the map."]
    ]
   },
   lab: {
    k: "ask",
    title: "GC questions",
    how: "Ask about a collector or a log line.",
    label: "My question",
    btn: "Ask",
    examples: [
     ["Choose", "Which collector for a trading app with a 32 GB heap?"],
     ["Cycle", "Are two objects referencing each other a leak?"],
     ["Log", "What does a Pause Full mean?"]
    ],
    system: "You are an exact and friendly Java interviewer and teacher. Topic: garbage collection, G1, ZGC and GC logs. Use short code of at most 12 lines. Say the exact output or compile error and the rule behind it. If asked to quiz, ask one question and wait. Say which Java version a feature needs. If unsure, say so. Under 140 words."
   },
   kit: [
    [
     "Interview drill",
     "a strict but kind Java interviewer",
     "Ask me 5 interview questions on garbage collection, one at a time, and score each out of 5.",
     "Show a better answer only after I try."
    ],
    [
     "Predict the output",
     "a Java exam setter",
     "Give me a tricky snippet on garbage collection and ask what it prints or whether it compiles.",
     "One at a time. Explain after my answer."
    ]
   ],
   project: {
    title: "My GC answer",
    brief: "Prepare the interview answer.",
    fields: [
     ["a", "How does Java decide what to remove?", "e.g. it starts from the roots and keeps what it can reach", 1],
     ["b", "Which collector, for what goal?", "e.g. G1 by default, ZGC for very short pauses", 1]
    ],
    rubric: "Check that the answer is correct and in the learner's own words, with a real reason. Praise first, then correct the biggest gap."
   }
  },
  {
   id: 3,
   title: "Threads and their life",
   line: "Doing several things at once, and what can go wrong.",
   intro: "Download a file while the screen still responds. That needs more than one thread. Starting one is easy. Understanding it is the job.",
   frames: [
    { cap: "A thread is one line of execution.", v: [["cards", [["main", "runs first"], ["worker", "runs beside it"]]]] },
    { cap: "start() makes a new thread. run() is a normal call.", v: [["cards", [["t.start()", "new thread", "good"], ["t.run()", "same thread", "bad"]]]] },
    { cap: "Threads move through states.", v: [["cards", [["NEW", "RUNNABLE"], ["BLOCKED", "waiting for a lock"], ["TERMINATED", "done"]]]] },
    { cap: "join waits for a thread to finish.", v: [["chat", [["user", "t.join()"], ["model", "we continue after t ends", "good"]]]] },
    { cap: "Interrupt is a polite request to stop.", v: [["cards", [["t.interrupt()", "a flag, and sleeping calls throw"]]]] }
   ],
   outro: "start, not run. Wait with join. Stop politely with interrupt.",
   see: "The film shows two threads, start against run, thread states, join and interrupt.",
   points: [
    [
     "Runnable and Callable.",
     "Runnable returns nothing. Callable returns a value and may throw checked exceptions.",
     "Do this, against do this and bring back an answer."
    ],
    ["sleep and wait.", "sleep keeps its locks. wait releases the monitor and needs synchronized.", "Napping with the key, or leaving the key on the table."],
    ["Order is not promised.", "Two threads may print in any order, and differently each run.", "Two friends racing to the shop."],
    ["Daemon threads.", "They do not keep the JVM alive.", "Background music stops when the show ends."]
   ],
   story: [
    "1997",
    "A robot that kept restarting on Mars",
    "In 1997, NASA's Mars Pathfinder began to restart itself. The cause was priority inversion: an important task waited for a lock held by a less important one, which was kept from running. The team found it and changed a setting from Earth. It was not Java, and the lesson applies to all threads."
   ],
   idea: "Threads share memory, so share with care.",
   more: [
    "Interview question: \"Why can you not start a thread twice?\" A finished or started thread cannot restart. It throws IllegalThreadStateException.",
    "Interview question: \"wait and notify, where?\" Inside synchronized on the same object, and wait inside a loop that checks the condition."
   ],
   case: {
    year: "Scenario",
    title: "Why was it not faster?",
    body: "Ravi created threads and called run on each. The program took as long as before. Changing run to start made the work happen side by side.",
    lesson: "Know which method creates the thread."
   },
   play: {
    k: "sort",
    title: "Does it release the lock?",
    how: "Inside a synchronized block, does the call release the monitor?",
    choices: ["Releases", "Keeps"],
    tones: ["tl-g", "tl-y"],
    items: [
     ["obj.wait()", 0, "It gives up that monitor."],
     ["Thread.sleep(100)", 1, "Sleeping keeps it."],
     ["Thread.yield()", 1, "Only a hint."],
     ["obj.notify()", 1, "The lock is released when the block ends."],
     ["t.join() on another thread", 1, "Your own monitors are kept."],
     ["Leaving the block", 0, "Always released."]
    ]
   },
   lab: {
    k: "ask",
    title: "Thread puzzles",
    how: "Predict, then ask.",
    label: "Code and guess",
    btn: "Ask",
    examples: [["Run", "new Thread(() -> print(\"A\")).run(); print(\"B\");"], ["Twice", "t.start(); t.start();"], ["Wait", "Why call wait inside a while loop?"]],
    system: "You are an exact and friendly Java interviewer and teacher. Topic: Java threads, states, join, interrupt, wait and notify. Use short code of at most 12 lines. Say the exact output or compile error and the rule behind it. If asked to quiz, ask one question and wait. Say which Java version a feature needs. If unsure, say so. Under 140 words."
   },
   kit: [
    [
     "Interview drill",
     "a strict but kind Java interviewer",
     "Ask me 5 interview questions on Java threads, one at a time, and score each out of 5.",
     "Show a better answer only after I try."
    ],
    [
     "Predict the output",
     "a Java exam setter",
     "Give me a tricky snippet on Java threads and ask what it prints or whether it compiles.",
     "One at a time. Explain after my answer."
    ]
   ],
   project: {
    title: "My thread story",
    brief: "Describe a task that gains from threads.",
    fields: [["a", "What runs in parallel?", "e.g. three downloads", 1], ["b", "How do you wait and stop?", "e.g. join, and interrupt on cancel", 1]],
    rubric: "Check that the answer is correct and in the learner's own words, with a real reason. Praise first, then correct the biggest gap."
   }
  },
  {
   id: 4,
   title: "synchronized, volatile and atomics",
   line: "Two threads, one number, wrong answer.",
   intro: "Two threads each add one to a counter 1,000 times. The result is sometimes 1,873. Why not 2,000?",
   frames: [
    { cap: "count++ is three steps: read, add, write.", v: [["cards", [["read 5", "add 1", "bad"], ["both write 6", "one update lost", "bad"]]]] },
    { cap: "synchronized lets one thread at a time.", v: [["cards", [["synchronized void inc()", "count++ is safe", "good"]]]] },
    { cap: "AtomicInteger does it without a lock you write.", v: [["chat", [["user", "a.incrementAndGet()"], ["model", "safe", "good"]]]] },
    {
     cap: "volatile makes writes visible. It does not make ++ safe.",
     v: [["cards", [["volatile boolean stop", "others see it"], ["volatile int c; c++", "still unsafe", "bad"]]]]
    },
    { cap: "ReentrantLock gives tryLock and fairness.", v: [["cards", [["lock()", "then unlock() in finally"]]]] }
   ],
   outro: "Atomicity, visibility, ordering: name which one your problem is.",
   see: "The film shows a lost update, a synchronized method, an atomic counter, volatile and an explicit lock.",
   points: [
    ["What synchronized locks.", "An instance method locks the object. A static method locks the Class object.", "Your room key, or the building key."],
    ["Happens before.", "Unlock happens before a later lock. A volatile write happens before a later read.", "A letter posted before it can be read."],
    ["Unlock in finally.", "Otherwise an exception leaves the lock held for ever.", "Return the key even after an accident."],
    ["Immutable objects are safe to share.", "Nothing changes, so nothing races.", "A printed notice."]
   ],
   story: [
    "2004",
    "A new memory model",
    "Java 5, released in 2004, came with a revised Java Memory Model (JSR 133). Before it, a popular trick called double checked locking could fail. With the new rules it works when the field is volatile."
   ],
   idea: "If two threads touch it and one writes, protect it.",
   more: [
    "Interview question: \"volatile against synchronized?\" volatile gives visibility and ordering for one variable. synchronized also gives mutual exclusion.",
    "Interview question: \"Write a thread safe lazy singleton.\" A volatile field with double checked locking, or better, a holder class or an enum."
   ],
   case: {
    year: "Scenario",
    title: "Tickets sold twice",
    body: "A booking program checked seats > 0 and then subtracted one. Two users at the same moment both passed the check. Putting check and change in one synchronized block fixed it.",
    lesson: "Check and act must be one step."
   },
   play: {
    k: "sort",
    title: "Is it thread safe?",
    how: "Many threads call this. Safe or not?",
    choices: ["Safe", "Not safe"],
    tones: ["tl-g", "tl-y"],
    items: [
     ["AtomicInteger .incrementAndGet()", 0, "Atomic."],
     ["volatile int x; x++", 1, "Three steps."],
     ["synchronized method that does x++", 0, "One at a time."],
     ["if (!map.containsKey(k)) map.put(k, v) on a HashMap", 1, "Check then act."],
     ["Reading a final field of an immutable object", 0, "Never changes."],
     ["Adding to an ArrayList from two threads", 1, "Not synchronized."]
    ]
   },
   lab: {
    k: "ask",
    title: "Race hunter",
    how: "Paste a short class. Find the race, then ask.",
    label: "My class",
    btn: "Ask",
    examples: [
     ["Counter", "class C { int n; void inc(){ n++; } }"],
     ["Lazy", "static S s; static S get(){ if(s==null) s=new S(); return s; }"],
     ["Flag", "boolean stop; void run(){ while(!stop){} }"]
    ],
    system: "You are an exact and friendly Java interviewer and teacher. Topic: synchronized, volatile, atomics, locks and the Java memory model. Use short code of at most 12 lines. Say the exact output or compile error and the rule behind it. If asked to quiz, ask one question and wait. Say which Java version a feature needs. If unsure, say so. Under 140 words."
   },
   kit: [
    [
     "Interview drill",
     "a strict but kind Java interviewer",
     "Ask me 5 interview questions on thread safety, one at a time, and score each out of 5.",
     "Show a better answer only after I try."
    ],
    [
     "Predict the output",
     "a Java exam setter",
     "Give me a tricky snippet on thread safety and ask what it prints or whether it compiles.",
     "One at a time. Explain after my answer."
    ]
   ],
   project: {
    title: "My race",
    brief: "Invent a race in a shop app and repair it.",
    fields: [["a", "What goes wrong?", "e.g. two buyers get the last item", 1], ["b", "Your repair and why", "e.g. synchronized check and update", 1]],
    rubric: "Check that the answer is correct and in the learner's own words, with a real reason. Praise first, then correct the biggest gap."
   }
  },
  {
   id: 5,
   title: "Executors and CompletableFuture",
   line: "Give tasks to a pool instead of making threads.",
   intro: "A server gets 10,000 requests. Ten thousand new threads? There is a better manager for this.",
   frames: [
    { cap: "A pool keeps threads and reuses them.", v: [["cards", [["8 workers", "a queue of tasks"]]]] },
    { cap: "submit gives a Future for the result.", v: [["chat", [["user", "pool.submit(task)"], ["model", "Future, get() waits", "good"]]]] },
    { cap: "CompletableFuture chains steps without blocking.", v: [["cards", [["supplyAsync", "thenApply"], ["thenCompose", "thenAccept"]]]] },
    { cap: "Shut the pool down.", v: [["chat", [["user", "pool.shutdown()"], ["model", "no new tasks, finish the rest", "good"]]]] },
    { cap: "Virtual threads (Java 21) make one thread per task cheap.", v: [["cards", [["newVirtualThreadPerTaskExecutor", "for waiting work", "good"]]]] }
   ],
   outro: "Submit tasks, not threads. Handle errors in the chain. Always shut down.",
   see: "The film shows a pool with a queue, a Future, a chain of steps, shutdown and virtual threads.",
   points: [
    ["Pool size.", "CPU heavy work: about the number of cores. Waiting work: more, or virtual threads.", "Cooks by stoves, waiters by tables."],
    ["thenApply and thenCompose.", "thenApply changes a value. thenCompose joins a step that itself returns a future.", "Flat rather than a box in a box."],
    ["Exceptions.", "get throws ExecutionException, join throws CompletionException. Use exceptionally or handle.", "A parcel that arrives with a damage note."],
    [
     "Unbounded queues.",
     "A fixed pool has no limit on waiting tasks and can fill memory. Use ThreadPoolExecutor with a bounded queue.",
     "A waiting room needs a door."
    ]
   ],
   story: [
    "2004",
    "Concurrency becomes a library",
    "Java 5 added java.util.concurrent, led by Professor Doug Lea, with executors, concurrent collections and locks. It moved most programmers away from building these by hand."
   ],
   idea: "Think in tasks. Let the pool think in threads.",
   more: [
    "Interview question: \"execute or submit?\" execute returns nothing and an exception reaches the thread handler. submit returns a Future that holds the exception.",
    "Interview question: \"Run two calls and combine.\" supplyAsync twice, then thenCombine, then join."
   ],
   case: {
    year: "Scenario",
    title: "The silent failure",
    body: "A task was submitted and its Future ignored. It failed every night and nobody knew. Logging with whenComplete showed the error at once.",
    lesson: "An ignored Future hides an exception."
   },
   play: {
    k: "sort",
    title: "Which method?",
    how: "Pick the right one.",
    choices: ["thenApply", "thenCompose", "thenCombine"],
    tones: ["tl-g", "tl-y", "tl-r"],
    items: [
     ["Change a price into a text", 0, "Value to value."],
     ["Call a second async service with the first result", 1, "Returns a future."],
     ["Join results of two independent calls", 2, "Both are needed."],
     ["Upper case a name", 0, "Simple mapping."],
     ["Fetch orders of the fetched user, async", 1, "Dependent async step."],
     ["Add price and tax fetched separately", 2, "Combine two."]
    ]
   },
   lab: {
    k: "ask",
    title: "Design the async",
    how: "Describe the calls. Sketch the chain, then ask.",
    label: "My calls",
    btn: "Ask",
    examples: [
     ["Two", "Fetch user and fetch offers, then show both"],
     ["Chain", "Find order, then charge card, then send mail"],
     ["Size", "How many threads for a service that mostly waits on a database?"]
    ],
    system: "You are an exact and friendly Java interviewer and teacher. Topic: ExecutorService, thread pools, CompletableFuture and virtual threads. Use short code of at most 12 lines. Say the exact output or compile error and the rule behind it. If asked to quiz, ask one question and wait. Say which Java version a feature needs. If unsure, say so. Under 140 words."
   },
   kit: [
    [
     "Interview drill",
     "a strict but kind Java interviewer",
     "Ask me 5 interview questions on executors and CompletableFuture, one at a time, and score each out of 5.",
     "Show a better answer only after I try."
    ],
    [
     "Predict the output",
     "a Java exam setter",
     "Give me a tricky snippet on executors and CompletableFuture and ask what it prints or whether it compiles.",
     "One at a time. Explain after my answer."
    ]
   ],
   project: {
    title: "My async plan",
    brief: "Plan a page that needs three services.",
    fields: [["a", "Which calls run together?", "e.g. profile and offers", 1], ["b", "What if one fails?", "e.g. exceptionally gives an empty list", 1]],
    rubric: "Check that the answer is correct and in the learner's own words, with a real reason. Praise first, then correct the biggest gap."
   }
  },
  {
   id: 6,
   title: "Concurrent collections and deadlock",
   line: "Share data safely, and do not wait for ever.",
   intro: "Two people each hold one key and wait for the other. Nobody moves. Programs do exactly this.",
   frames: [
    { cap: "ConcurrentHashMap allows many threads at once.", v: [["cards", [["HashMap", "unsafe", "bad"], ["ConcurrentHashMap", "safe", "good"]]]] },
    { cap: "Use merge and compute for one step updates.", v: [["chat", [["user", "map.merge(w, 1, Integer::sum)"], ["model", "atomic count", "good"]]]] },
    { cap: "BlockingQueue links producers and consumers.", v: [["cards", [["put", "waits when full"], ["take", "waits when empty"]]]] },
    { cap: "Deadlock: A waits for B, B waits for A.", v: [["cards", [["thread 1", "holds X, wants Y", "bad"], ["thread 2", "holds Y, wants X", "bad"]]]] },
    { cap: "Always take locks in the same order.", v: [["big", "Same order, no circle"]] }
   ],
   outro: "Use the ready concurrent tools, and take locks in one fixed order.",
   see: "The film shows two maps, an atomic count, a blocking queue, a deadlock and the ordering rule.",
   points: [
    ["Concurrent map iteration.", "Weakly consistent: no ConcurrentModificationException.", "Reading a board while others add notes."],
    ["No nulls.", "ConcurrentHashMap refuses null keys and values.", "Empty would be confused with missing."],
    ["CopyOnWriteArrayList.", "Good when reads are many and writes rare.", "A new printed list for each change."],
    ["Finding deadlock.", "Take a thread dump with jstack or jcmd Thread.print.", "A photo of who holds which key."]
   ],
   story: [
    "1965",
    "Philosophers and forks",
    "Edsger Dijkstra posed the problem later known as the dining philosophers, around 1965: five thinkers, five forks, each needing two. It is still the classic picture of deadlock and how to avoid it."
   ],
   idea: "A circle of waiting is the thing to break.",
   more: [
    "Interview question: \"Four conditions for deadlock?\" Mutual exclusion, hold and wait, no preemption, circular wait. Break any one.",
    "Interview question: \"ConcurrentHashMap against synchronizedMap?\" The synchronized wrapper locks the whole map. ConcurrentHashMap locks only small parts for writes and rarely blocks reads."
   ],
   case: {
    year: "Scenario",
    title: "The night transfer",
    body: "Money transfers froze sometimes. One transfer locked account 1 then 2, another locked 2 then 1. Locking the smaller account number first ended it.",
    lesson: "Choose an order and keep it everywhere."
   },
   play: {
    k: "sort",
    title: "Risk of deadlock?",
    how: "Does this risk a deadlock?",
    choices: ["Risk", "Safe"],
    tones: ["tl-g", "tl-y"],
    items: [
     ["Two threads lock A then B, both in that order", 1, "One order."],
     ["One locks A then B, another B then A", 0, "A circle is possible."],
     ["tryLock with a time limit, release on failure", 1, "Nobody waits for ever."],
     ["Calling unknown code while holding a lock", 0, "It may take other locks."],
     ["One lock only in the whole program", 1, "No circle with one lock."],
     ["Two synchronized methods on two objects calling each other", 0, "A classic trap."]
    ]
   },
   lab: {
    k: "ask",
    title: "Break the deadlock",
    how: "Describe the locks. Say your repair, then ask.",
    label: "The locks",
    btn: "Ask",
    examples: [["Bank", "transfer locks from then to"], ["Queue", "Write a producer and consumer with BlockingQueue"], ["Map", "Count words from many threads"]],
    system: "You are an exact and friendly Java interviewer and teacher. Topic: concurrent collections, deadlock, livelock and starvation. Use short code of at most 12 lines. Say the exact output or compile error and the rule behind it. If asked to quiz, ask one question and wait. Say which Java version a feature needs. If unsure, say so. Under 140 words."
   },
   kit: [
    [
     "Interview drill",
     "a strict but kind Java interviewer",
     "Ask me 5 interview questions on concurrent collections and deadlock, one at a time, and score each out of 5.",
     "Show a better answer only after I try."
    ],
    [
     "Predict the output",
     "a Java exam setter",
     "Give me a tricky snippet on concurrent collections and deadlock and ask what it prints or whether it compiles.",
     "One at a time. Explain after my answer."
    ]
   ],
   project: {
    title: "My lock order",
    brief: "Design a safe transfer.",
    fields: [
     ["a", "Your rule for the order of locks", "e.g. lower account number first", 1],
     ["b", "One concurrent tool you would use", "e.g. BlockingQueue for orders", 1]
    ],
    rubric: "Check that the answer is correct and in the learner's own words, with a real reason. Praise first, then correct the biggest gap."
   }
  },
  {
   id: 7,
   title: "Modules and packaging",
   line: "From classes to something you can deliver.",
   intro: "Your program has 300 classes and uses 20 libraries. How do you ship it, and which parts may others use?",
   frames: [
    { cap: "A package groups classes. A JAR carries them.", v: [["cards", [["com.shop.order", "package"], ["shop.jar", "archive"]]]] },
    { cap: "A module says what it needs and what it shows.", v: [["cards", [["requires java.sql;", "needs"], ["exports com.shop.api;", "shows"]]]] },
    { cap: "Packages not exported stay private to the module.", v: [["chat", [["user", "import com.shop.internal.X"], ["model", "compile error", "bad"]]]] },
    { cap: "jlink builds a small runtime with only what you need.", v: [["cards", [["jlink", "smaller delivery", "good"]]]] },
    { cap: "The JDK itself is modular since Java 9.", v: [["cards", [["java.base", "always there"]]]] }
   ],
   outro: "module-info.java states needs and offers. Only exported packages are public to others.",
   see: "The film shows packages and a jar, a module declaration, a hidden package, jlink and java.base.",
   points: [
    ["module-info.java.", "module shop { requires java.sql; exports com.shop.api; }", "A label on a parcel: what is inside, what it needs."],
    ["opens for reflection.", "Frameworks that read private fields need opens.", "A window for the inspector only."],
    ["Classpath still works.", "Code on the classpath is in the unnamed module. Migration can be gradual.", "Old furniture in a new house."],
    ["Manifest.", "Main-Class in MANIFEST.MF lets java -jar start the program.", "An arrow saying start here."]
   ],
   story: [
    "2017",
    "Java 9 and the module system",
    "Java 9, released in September 2017, split the JDK into modules, the result of Project Jigsaw. It also began the six month release schedule that followed."
   ],
   idea: "Show little, depend clearly.",
   more: [
    "Interview question: \"What is the unnamed module?\" All code on the classpath. It reads all modules.",
    "Interview question: \"Why did code break after Java 8?\" Some internal APIs were closed and Java EE modules such as JAXB were removed in Java 11."
   ],
   case: {
    year: "Scenario",
    title: "Works in the editor, fails on the server",
    body: "A jar ran in the editor but java -jar said no main manifest attribute. The build had not set Main-Class. One line in the build file fixed it.",
    lesson: "Test the packaged file, not only the editor."
   },
   play: {
    k: "sort",
    title: "Which directive?",
    how: "Pick the word for module-info.",
    choices: ["requires", "exports", "opens"],
    tones: ["tl-g", "tl-y", "tl-r"],
    items: [
     ["Use the JDBC API", 0, "requires java.sql."],
     ["Let other modules compile against your API", 1, "exports."],
     ["Let a framework reflect on entity fields", 2, "opens."],
     ["Depend on a logging module", 0, "requires."],
     ["Publish the package com.shop.api", 1, "exports."],
     ["Allow deep reflection at run time only", 2, "opens."]
    ]
   },
   lab: {
    k: "ask",
    title: "Packaging help",
    how: "Ask about jars, modules or jlink.",
    label: "My question",
    btn: "Ask",
    examples: [["Info", "Write a module-info for an app that uses JDBC"], ["Jar", "How do I make a runnable jar?"], ["Service", "What are provides and uses?"]],
    system: "You are an exact and friendly Java interviewer and teacher. Topic: packages, JAR files, the Java module system and jlink. Use short code of at most 12 lines. Say the exact output or compile error and the rule behind it. If asked to quiz, ask one question and wait. Say which Java version a feature needs. If unsure, say so. Under 140 words."
   },
   kit: [
    [
     "Interview drill",
     "a strict but kind Java interviewer",
     "Ask me 5 interview questions on modules and packaging, one at a time, and score each out of 5.",
     "Show a better answer only after I try."
    ],
    [
     "Predict the output",
     "a Java exam setter",
     "Give me a tricky snippet on modules and packaging and ask what it prints or whether it compiles.",
     "One at a time. Explain after my answer."
    ]
   ],
   project: {
    title: "My module",
    brief: "Describe the modules of an app.",
    fields: [
     ["a", "What does it require and export?", "e.g. requires java.sql, exports com.shop.api", 1],
     ["b", "How is it delivered?", "e.g. a jar, or a jlink runtime", 1]
    ],
    rubric: "Check that the answer is correct and in the learner's own words, with a real reason. Praise first, then correct the biggest gap."
   }
  },
  {
   id: 8,
   title: "Design patterns and SOLID",
   line: "Names for good shapes of code.",
   intro: "In a design round they say: build a notification system. They want to see how your classes can grow without breaking.",
   frames: [
    { cap: "Singleton: one object.", v: [["cards", [["enum Config { INSTANCE }", "safe singleton"]]]] },
    { cap: "Factory: ask for a thing, not a class.", v: [["chat", [["user", "Notifier.of(\"sms\")"], ["model", "an SmsNotifier", "good"]]]] },
    { cap: "Strategy: swap the rule.", v: [["cards", [["Discount", "Festival, Student, None"]]]] },
    { cap: "Observer: tell all who care.", v: [["cards", [["order placed", "mail, stock, points"]]]] },
    { cap: "SOLID: five habits for classes that change well.", v: [["big", "S O L I D"]] }
   ],
   outro: "Name the problem first, then the pattern. A pattern without a problem is only extra code.",
   see: "The film shows singleton, factory, strategy, observer and the letters SOLID.",
   points: [
    [
     "S and O.",
     "Single responsibility: one reason to change. Open closed: add new code rather than edit old.",
     "One job per tool; add a tool, do not rebuild the box."
    ],
    ["L.", "Liskov substitution: a child must work wherever the parent is expected.", "A substitute teacher must teach."],
    ["I and D.", "Small interfaces. Depend on interfaces, not concrete classes.", "A plug socket, not a soldered wire."],
    ["Builder.", "For objects with many optional parts.", "Ordering a dosa with your choice of fillings."]
   ],
   story: [
    "2000",
    "Five principles get a name",
    "Robert C. Martin described a set of design principles around 2000. Michael Feathers later arranged five of them into the word SOLID. They are guides, not laws."
   ],
   idea: "Code is read and changed far more than it is written.",
   more: [
    "Interview question: \"Where does Java use these patterns?\" BufferedReader wraps a Reader: Decorator. Comparator is a Strategy. Calendar.getInstance is a factory method.",
    "Interview question: \"Why is Singleton criticised?\" Hidden global state and hard testing. Dependency injection gives one instance without the global access."
   ],
   case: {
    year: "Scenario",
    title: "One class did everything",
    body: "An OrderManager of 2,000 lines saved, billed and mailed. Every change broke something else. Splitting it by responsibility made each part testable.",
    lesson: "If you need \"and\" to describe a class, look again."
   },
   play: {
    k: "sort",
    title: "Which pattern?",
    how: "Pick the pattern.",
    choices: ["Strategy", "Observer", "Factory"],
    tones: ["tl-g", "tl-y", "tl-r"],
    items: [
     ["Choose the tax rule at run time", 0, "Swap algorithms."],
     ["Tell many screens when stock changes", 1, "Publish and subscribe."],
     ["Create the right parser from a file type", 2, "Hide which class is built."],
     ["Different sorting rules", 0, "Comparator."],
     ["Button click listeners", 1, "Observers."],
     ["Get a database connection object by name", 2, "Factory."]
    ]
   },
   lab: {
    k: "ask",
    title: "Design round",
    how: "Give your design in words, then ask.",
    label: "My design",
    btn: "Ask",
    examples: [["Notify", "Design notifications by mail, SMS and WhatsApp"], ["Park", "Design a parking lot"], ["Break", "Show code that breaks Liskov"]],
    system: "You are an exact and friendly Java interviewer and teacher. Topic: design patterns, SOLID and object oriented design interviews. Use short code of at most 12 lines. Say the exact output or compile error and the rule behind it. If asked to quiz, ask one question and wait. Say which Java version a feature needs. If unsure, say so. Under 140 words."
   },
   kit: [
    [
     "Interview drill",
     "a strict but kind Java interviewer",
     "Ask me 5 interview questions on design patterns and SOLID, one at a time, and score each out of 5.",
     "Show a better answer only after I try."
    ],
    [
     "Predict the output",
     "a Java exam setter",
     "Give me a tricky snippet on design patterns and SOLID and ask what it prints or whether it compiles.",
     "One at a time. Explain after my answer."
    ]
   ],
   project: {
    title: "My design",
    brief: "Design a library notification feature.",
    fields: [
     ["a", "Your classes and interfaces", "e.g. Notifier with Mail and Sms", 1],
     ["b", "Which principle helps, and how?", "e.g. open closed: a new channel is a new class", 1]
    ],
    rubric: "Check that the answer is correct and in the learner's own words, with a real reason. Praise first, then correct the biggest gap."
   }
  },
  {
   id: 9,
   title: "Databases: JDBC, transactions and Spring basics",
   line: "Most Java jobs talk to a database.",
   intro: "A login page joins your text into a query. A stranger types a quote mark and gets everyone's data. This is still asked, and still happens.",
   frames: [
    { cap: "JDBC: connect, prepare, execute, read.", v: [["cards", [["Connection", "PreparedStatement", "good"], ["ResultSet", "rows"]]]] },
    { cap: "Never join user text into SQL.", v: [["chat", [["user", "\"... where name='\" + input"], ["model", "SQL injection", "bad"]]]] },
    { cap: "Use parameters.", v: [["chat", [["user", "where name = ?"], ["model", "the input stays data", "good"]]]] },
    { cap: "A transaction: all or nothing.", v: [["cards", [["debit", "credit"], ["commit or rollback", "together", "good"]]]] },
    { cap: "Spring creates your objects and connects them.", v: [["cards", [["@Service", "managed bean"], ["constructor", "dependency injected"]]]] }
   ],
   outro: "Parameters, transactions, closed connections, and injected dependencies.",
   see: "The film shows the JDBC steps, an injection, a parameter, a transaction and dependency injection.",
   points: [
    ["Use try-with-resources.", "Connection, statement and result set all close.", "Return the library book."],
    ["ACID.", "Atomic, consistent, isolated, durable.", "A money transfer that never half happens."],
    ["Connection pool.", "Opening a connection is slow. A pool reuses them.", "Taxis waiting at a stand."],
    ["Dependency injection.", "A class receives what it needs instead of creating it. Testing becomes easy.", "A chef is given ingredients, and does not farm."]
   ],
   story: [
    "2008",
    "Millions of cards through one hole",
    "In 2008, attackers broke into the payment processor Heartland Payment Systems, starting with SQL injection. Data of about 130 million cards was affected. Prepared statements are one of the simplest defences."
   ],
   idea: "User input is data, never part of the command.",
   more: [
    "Interview question: \"Statement against PreparedStatement?\" The prepared one binds parameters, which stops injection of values, and can be reused.",
    "Interview question: \"What is a Spring bean, and its default scope?\" An object managed by the container. Singleton by default, so keep it free of per user state."
   ],
   case: {
    year: "Scenario",
    title: "Half a transfer",
    body: "A debit succeeded, then the network failed before the credit. Money vanished for a day. Putting both in one transaction with rollback repaired the design.",
    lesson: "Steps that belong together commit together."
   },
   play: {
    k: "sort",
    title: "Safe query?",
    how: "Is it safe from SQL injection?",
    choices: ["Safe", "Unsafe"],
    tones: ["tl-g", "tl-y"],
    items: [
     ["where id = ? with setInt", 0, "Bound."],
     ["\"where id = \" + request.getParameter(\"id\")", 1, "Joined text."],
     ["setString on a ? for the name", 0, "Bound."],
     ["String.format of user text into SQL", 1, "Still joining."],
     ["A constant query with no input", 0, "Nothing to inject."],
     ["ORDER BY + userColumn", 1, "Names cannot be parameters. Use an allow list."]
    ]
   },
   lab: {
    k: "ask",
    title: "Database drill",
    how: "Ask about JDBC, transactions or Spring.",
    label: "My question",
    btn: "Ask",
    examples: [
     ["Levels", "Explain isolation levels with dirty read"],
     ["N+1", "What is the N+1 query problem?"],
     ["Spring", "What happens with @Transactional on a private method?"]
    ],
    system: "You are an exact and friendly Java interviewer and teacher. Topic: JDBC, SQL injection, transactions, isolation and Spring Boot basics. Use short code of at most 12 lines. Say the exact output or compile error and the rule behind it. If asked to quiz, ask one question and wait. Say which Java version a feature needs. If unsure, say so. Under 140 words."
   },
   kit: [
    [
     "Interview drill",
     "a strict but kind Java interviewer",
     "Ask me 5 interview questions on JDBC, transactions and Spring, one at a time, and score each out of 5.",
     "Show a better answer only after I try."
    ],
    [
     "Predict the output",
     "a Java exam setter",
     "Give me a tricky snippet on JDBC, transactions and Spring and ask what it prints or whether it compiles.",
     "One at a time. Explain after my answer."
    ]
   ],
   project: {
    title: "My data layer",
    brief: "Plan the database code of a booking.",
    fields: [
     ["a", "Which steps form one transaction?", "e.g. reserve seat and record payment", 1],
     ["b", "How do you stop injection?", "e.g. prepared statements everywhere", 1]
    ],
    rubric: "Check that the answer is correct and in the learner's own words, with a real reason. Praise first, then correct the biggest gap."
   }
  },
  {
   id: 10,
   title: "Performance and design questions",
   line: "Measure, then change.",
   intro: "The page takes eight seconds. Ten people offer ten guesses. The engineer who measures wins.",
   frames: [
    { cap: "First measure. Where does the time go?", v: [["cards", [["database", "7.4 s", "bad"], ["Java code", "0.3 s"]]]] },
    { cap: "Better algorithm beats clever tricks.", v: [["cards", [["O(n*n) loop", "slow", "bad"], ["map lookup", "O(n)", "good"]]]] },
    { cap: "Cache what is read often and changes seldom.", v: [["cards", [["cache", "with a limit and an expiry"]]]] },
    {
     cap: "For micro tests use JMH, not a stopwatch in main.",
     v: [["chat", [["user", "System.nanoTime() once"], ["model", "misleading: the JIT is warming", "bad"]]]]
    },
    { cap: "In a design round, ask about users and data first.", v: [["big", "How many? How fast?"]] }
   ],
   outro: "Measure, find the biggest cost, fix it, measure again.",
   see: "The film shows time by part, two algorithms, a cache, a misleading timing and questions before design.",
   points: [
    ["Find the bottleneck.", "Logs, a profiler or Java Flight Recorder.", "Find the leak before buying a bigger tank."],
    ["The database first.", "Missing index and many small queries are common causes.", "A book without an index."],
    ["Trade offs.", "A cache is faster and can be stale. Say both.", "Yesterday's newspaper is quick to reach."],
    ["Design round order.", "Requirements, numbers, simple design, weak points, improvements.", "Plan of a house before the paint."]
   ],
   story: [
    "1974",
    "A warning about early tuning",
    "In 1974, Donald Knuth wrote that premature optimization is the root of all evil, and in the same passage said that we should not pass up the critical small part. Measure to find that part."
   ],
   idea: "A number beats an opinion.",
   more: [
    "Interview question: \"How would you design a URL shortener?\" Ask about traffic, generate a short key, store the mapping, cache popular ones, think about collisions and expiry.",
    "Interview question: \"The application is slow, what do you do?\" Reproduce, measure, check database, GC logs, thread dump, then change one thing."
   ],
   case: {
    year: "Scenario",
    title: "The loop with a query",
    body: "A report ran one query for each of 2,000 students. One joined query replaced them all and the time fell from 40 seconds to under one.",
    lesson: "Count the queries."
   },
   play: {
    k: "order",
    title: "Slow page",
    how: "Tap the steps in a sensible order.",
    items: [
     ["Reproduce it and note the time", "A baseline."],
     ["Measure where the time goes", "Do not guess."],
     ["Pick the largest cost", "Most to gain."],
     ["Change one thing", "So you know what helped."],
     ["Measure again", "Prove it."]
    ],
    done: "That is the answer interviewers want."
   },
   lab: {
    k: "ask",
    title: "System talk",
    how: "Give your design, then ask for the follow up.",
    label: "My design",
    btn: "Ask",
    examples: [["Short", "Design a URL shortener"], ["Chat", "Design a college notice system"], ["Slow", "Our report takes 40 seconds"]],
    system: "You are an exact and friendly Java interviewer and teacher. Topic: performance measurement and beginner system design. Use short code of at most 12 lines. Say the exact output or compile error and the rule behind it. If asked to quiz, ask one question and wait. Say which Java version a feature needs. If unsure, say so. Under 140 words."
   },
   kit: [
    [
     "Interview drill",
     "a strict but kind Java interviewer",
     "Ask me 5 interview questions on performance and system design, one at a time, and score each out of 5.",
     "Show a better answer only after I try."
    ],
    [
     "Predict the output",
     "a Java exam setter",
     "Give me a tricky snippet on performance and system design and ask what it prints or whether it compiles.",
     "One at a time. Explain after my answer."
    ]
   ],
   project: {
    title: "My design answer",
    brief: "Practise a design round.",
    fields: [
     ["a", "Your questions and numbers", "e.g. how many users, how many reads a second", 1],
     ["b", "The first weak point and fix", "e.g. database reads, add a cache with expiry", 1]
    ],
    rubric: "Check that the answer is correct and in the learner's own words, with a real reason. Praise first, then correct the biggest gap."
   }
  }
 ],
 chapters: [
  {
   id: "d0",
   title: "Tools that show what the JVM is doing",
   sub: "jps, jcmd, jstack and Flight Recorder",
   beats: [
    { t: "scene", clip: "c-night", line: "The program is silent. These tools make it speak." },
    {
     t: "cards",
     numbered: true,
     title: "Four tools in the JDK",
     items: [
      ["jps", "Lists running Java programs with their ids."],
      ["jcmd <pid> Thread.print", "A thread dump: who is doing what and holding which lock."],
      ["jcmd <pid> GC.heap_dump file", "A picture of the heap to open in a viewer."],
      ["Flight Recorder", "Low cost recording of what the JVM did, read with JDK Mission Control."]
     ]
    },
    { t: "note", warn: true, text: "A heap dump contains real data, such as names and passwords. Never share one outside, and delete it after use." },
    {
     t: "say",
     big: "Practise on your own program first.",
     text: "Write a small deadlock and a small leak on purpose, then find them with these tools. That story is strong in an interview."
    }
   ]
  },
  {
   id: "d1",
   title: "The design round",
   sub: "A calm plan for a large question",
   beats: [
    { t: "scene", clip: "c-library", line: "No single answer is right. The way you think is what they score." },
    {
     t: "cards",
     numbered: true,
     title: "Five moves",
     items: [
      ["Ask", "Who uses it, how many, what must never fail?"],
      ["List", "The main things: classes or services."],
      ["Draw", "The simplest design that works."],
      ["Stress", "What breaks at ten times the load?"],
      ["Trade", "Say what you gain and what you give up."]
     ]
    },
    {
     t: "compare",
     left: ["Weak", "\"I will use microservices and Kafka.\"", "Before any question was asked."],
     right: ["Strong", "\"With 500 users, one application and one database are enough. At 50,000 I would add a cache.\"", "A reason and a number."],
     caption: "Size the answer to the problem."
    },
    { t: "say", big: "Simple first.", text: "You can always add. It is hard to remove." }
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
  name: "The two keys",
  steps: [
   { say: "I give the red key to one hand and the blue key to the other. Each box needs both keys.", show: "🔴🔑 🔵🔑" },
   { say: "Left hand waits for blue. Right hand waits for red. Watch how long…", wave: true, show: "✋ ⏳ ✋" },
   { say: "For ever. Unless both hands agree to pick red first. That is the whole trick against deadlock.", show: "🔴 ➜ 🔵 ✅" }
  ]
 },
 final: {
  title: "Final project: explain your own program",
  sub: "Write or extend a small program that uses threads or a database, such as a seat booking. Present it as in a senior interview. Ask Friend to check it, then submit. Say honestly what you wrote yourself.",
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
  welcome1: "Vanakkam. I'm **Friend**. This course is about what happens under the surface: memory, threads and design.",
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
  metaTitle: "Advanced Java Course: JVM, Concurrency and Design Interview Questions, ₹99 | Aadhirai Innovations",
  metaDesc: "Advanced Java: JVM memory, garbage collection, threads, locks, executors, deadlock, modules, design patterns, JDBC and performance, with hard interview questions. ₹99 opens all four Java courses.",
  h1: "Answer the senior questions.",
  lede: "Memory, garbage collection, concurrency, design and databases, with hard interview questions in every lesson. One payment of ₹99 opens all four Java courses. Every screen can be read aloud.",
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
   "Two threads add one, a thousand times each.",
   "The answer is not two thousand.",
   "Memory, garbage collection, threads, design and databases, in plain words.",
   "Hard interview questions in every lesson, and an AI interviewer that asks the follow up.",
   "Java Advanced. Explain what others only use."
  ],
  outH: "After this course, you can",
  out: [
   ["Explain JVM memory and GC", "And find a leak."],
   ["Write thread safe code", "And spot a race."],
   ["Use executors and futures", "With errors handled."],
   ["Avoid deadlock", "With a lock order."],
   ["Discuss design", "Patterns and SOLID."],
   ["Work with databases safely", "Transactions, no injection."]
  ],
  whoH: "Made for people ready for more",
  who: [
   "Learners of Java Intermediate",
   "Developers with some experience",
   "People preparing for product company interviews",
   "Backend developers",
   "Testers moving to development",
   "Team members who debug production"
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
  freeL: ["Lesson 1, JVM memory, and lesson 5, Executors and CompletableFuture", "Preview films of every lesson", "A few tries with AI every day"],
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
   ["What should I know first?", "Collections, generics, lambdas and exceptions. If these are new, take Java Intermediate first, which the same payment opens."],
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
  homeTitle: "Java Advanced: JVM, concurrency and design",
  homeLine: "Memory, garbage collection, threads, locks, deadlock, modules, design patterns and databases, with senior interview questions.",
  hours: "About 3 hours",
  level: "Knows Java well"
 }
};
