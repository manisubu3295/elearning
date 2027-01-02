// English words of the digital-marketing course. Rules: docs/COURSE_TEMPLATE.md
module.exports = {
 title: "Digital Marketing and CRM",
 subtitle: "Find customers, bring enquiries, keep them, and run it yourself",
 stages: ["Find your customers", "Bring enquiries and measure", "Keep customers and earn"],
 lessons: [
  {
   id: 1,
   title: "Your customer and your offer",
   line: "Before any advertisement, know who buys and why.",
   intro: "Meena makes pickles. She posted every day for a month and sold two jars. The problem was not the posts. She did not know who she was talking to.",
   frames: [
    { cap: "Everyone is not a customer.", v: [["cards", [["everyone", "nobody listens", "bad"], ["one group", "they feel seen", "good"]]]] },
    { cap: "Pick one customer and describe a day.", v: [["cards", [["Priya, 34, works", "no time to cook sides"]]]] },
    { cap: "Ask real people. Listen to their words.", v: [["chat", [["user", "What is hard at dinner?"], ["model", "Something tasty, fast.", "good"]]]] },
    { cap: "Write one sentence: for whom, what, why you.", v: [["big", "For busy homes, homestyle pickle in one day"]] },
    { cap: "Check your money: price minus cost is your margin.", v: [["cards", [["price ₹180", "cost ₹110"], ["margin ₹70", "pays for marketing", "good"]]]] }
   ],
   outro: "One customer, one problem, one clear offer, and a margin that can pay for it.",
   see: "The film shows a crowd against one group, one customer, a short interview, an offer sentence and a margin.",
   points: [
    ["Start with a problem.", "People pay to remove a trouble or to get a wish.", "Nobody wants a drill. They want a hole."],
    ["Interview five people.", "Ask what they did last time, not what they would do.", "Footprints tell more than promises."],
    ["Look at three rivals.", "Note price, promise and complaints in their reviews.", "Their complaints are your opening."],
    ["Margin first.", "Count material, packing, delivery, payment charge and your time.", "A bucket with a hole never fills."]
   ],
   story: [
    "1994",
    "The first clickable banner",
    "In October 1994, the website HotWired ran a banner advertisement for AT&T that people could click. Online advertising has changed beyond recognition since. The first question has not: who is this for?"
   ],
   idea: "Sell to someone, not to everyone.",
   more: [
    ["Buyer and user may differ.", "A mother buys tuition, a child attends. Speak to both needs.", "The one with the purse and the one with the spoon."],
    ["Exercise today.", "Talk to five possible buyers. Write their exact words in your notebook. Use those words in your offer.", "Borrow the customer’s tongue."]
   ],
   case: {
    year: "Example",
    title: "The tiffin that found its people",
    body: "Kumar sold \"good food for all\". Orders were few. After talking to hostel students he offered a ₹60 dinner box delivered by 8 pm. The narrower offer filled his day.",
    lesson: "A narrow offer is easier to say and to buy."
   },
   play: {
    k: "sort",
    title: "Clear or vague?",
    how: "Is this offer clear enough to act on?",
    choices: ["Clear", "Vague"],
    tones: ["tl-g", "tl-y"],
    items: [
     ["Maths tuition for class 10, 5 students a batch, in Anna Nagar", 0, "Who, what, where."],
     ["Best quality services for everyone", 1, "No one can picture it."],
     ["Two-wheeler service at your gate on Sundays", 0, "A problem and a time."],
     ["We do all types of work", 1, "Nothing to remember."],
     ["Blouse stitching ready in three days", 0, "A clear promise."],
     ["Your success is our passion", 1, "Says nothing about what is sold."]
    ]
   },
   lab: {
    k: "role",
    title: "Interview a customer",
    how: "AI plays a busy customer. Ask about their last experience, not about your idea.",
    label: "My question",
    btn: "Reply",
    examples: [["Start", "When did you last order food for dinner, and what happened?"]],
    system: "You play a realistic busy customer in an Indian town, for a small food or service business the learner describes. Answer briefly, with real complaints and hesitations. Do not praise the idea. After 5 questions, step out and coach: which questions were useful, which were leading, and one better question. Under 80 words per turn."
   },
   kit: [
    [
     "Practice partner",
     "a practical digital marketing coach for a small Indian business",
     "Give me one hands-on task on customer research, positioning and pricing margin for my business: [describe]. Wait for my work, then review it.",
     "One task at a time. Be honest. No promises of sales."
    ],
    [
     "Check my work",
     "a careful reviewer",
     "Here is my work on customer research, positioning and pricing margin: [paste]. What is weak and what should I fix first?",
     "At most 3 points, the most serious first."
    ]
   ],
   project: {
    title: "My customer and offer",
    brief: "Choose a business, real or imagined. Keep using it in every lesson.",
    fields: [
     ["a", "Your one-sentence offer", "e.g. For hostel students, a hot dinner box by 8 pm for ₹60", 1],
     ["b", "Price, cost and margin of one sale", "e.g. price 60, food 32, delivery 8, margin 20", 1]
    ],
    rubric: "Check that the answer is practical, specific to the learner's business and in their own words. Praise first, then correct the biggest gap. Flag any misleading claim, spam or fake review."
   }
  },
  {
   id: 2,
   title: "Get found near you",
   line: "When someone searches nearby, do they see you?",
   intro: "Someone types \"tailor near me\" at 9 pm. Three shops appear. Yours is not there, although you are one street away.",
   frames: [
    { cap: "Google Business Profile is free.", v: [["cards", [["your name, hours, phone", "on Search and Maps", "good"]]]] },
    { cap: "Verify that the business is yours.", v: [["cards", [["claim", "verify"]]]] },
    { cap: "Fill every part, with real photos.", v: [["cards", [["category", "services"], ["photos", "hours"]]]] },
    { cap: "Ask happy customers for honest reviews.", v: [["chat", [["user", "Could you share your experience?"], ["model", "Sure, send the link.", "good"]]]] },
    { cap: "Reply to every review, politely.", v: [["big", "Thank, explain, fix"]] }
   ],
   outro: "Be complete, be correct, be answered. Never buy or trade for reviews.",
   see: "The film shows a profile, verification, filled details, a review request and a reply.",
   points: [
    ["Same name, address, phone.", "Write them the same way everywhere.", "A postman needs one address."],
    ["Words people type.", "Use your service and area naturally: \"saree blouse stitching, Peravurani\".", "Name the shelf the way shoppers do."],
    [
     "No rewards for reviews.",
     "Google forbids offering money, discounts or free goods for reviews. The profile can be penalised.",
     "A bought medal is not a medal."
    ],
    ["Answer complaints calmly.", "Say sorry for the trouble, state a fix, move details to phone.", "Others read your reply more than the complaint."]
   ],
   story: [
    "2021",
    "A new name for an old tool",
    "In November 2021, Google renamed Google My Business to Google Business Profile, and let owners manage much of it directly from Search and Maps. It remains free."
   ],
   idea: "First be findable. Then advertise.",
   more: [
    ["Posts and offers.", "You can add updates on the profile. Keep dates and prices true.", "A clean notice board."],
    [
     "Exercise today.",
     "Write your profile on paper: name, category, 5 services, hours, 5 photos to take, and a 3 line description. Then create it if the business is real.",
     "Draft before you publish."
    ]
   ],
   case: {
    year: "Example",
    title: "One photo, one hour",
    body: "A repair shop showed old hours. Customers arrived to a shutter and left one star reviews. Correct hours, a photo of the entrance and polite replies turned the page around over some months.",
    lesson: "Wrong information costs more than no information."
   },
   play: {
    k: "spot",
    title: "Check this profile",
    how: "Tap each line that is a problem.",
    from: "A draft business profile",
    parts: [
     ["Name: Selvi Tailors", 0, "Simple and true."],
     ["Name: Selvi Tailors Best Cheap Blouse No.1", 1, "Extra keywords in the name break the rules."],
     ["Hours: 10 to 7, Sunday closed", 0, "Clear."],
     ["Photos copied from another shop", 1, "Misleading, and not yours to use."],
     ["10% off if you give 5 stars", 1, "Forbidden reward for reviews."],
     ["Reply: Sorry for the delay. I will call you today.", 0, "Calm and useful."]
    ],
    done: "Three problems found. Honest and plain wins."
   },
   lab: {
    k: "ask",
    title: "Profile helper",
    how: "Describe your business. Draft first, then ask.",
    label: "My business",
    btn: "Ask",
    examples: [
     ["Describe", "Improve this 3 line description for a tailoring shop in a small town: ..."],
     ["Reply", "A customer gave 2 stars for late delivery. Help me reply."],
     ["Photos", "Which 5 photos should a tiffin service take?"]
    ],
    system: "You are a practical, honest digital marketing and CRM coach for a very small business in India. Topic: local search and Google Business Profile. Use plain words and small rupee examples, and label made up numbers as examples. Give steps the learner can do today. Never suggest spam, fake reviews, bought follower lists or misleading claims. Never promise sales or income. If a platform rule or price may have changed, say so and point to the official page. Under 150 words."
   },
   kit: [
    [
     "Practice partner",
     "a practical digital marketing coach for a small Indian business",
     "Give me one hands-on task on local search, Google Business Profile and reviews for my business: [describe]. Wait for my work, then review it.",
     "One task at a time. Be honest. No promises of sales."
    ],
    [
     "Check my work",
     "a careful reviewer",
     "Here is my work on local search, Google Business Profile and reviews: [paste]. What is weak and what should I fix first?",
     "At most 3 points, the most serious first."
    ]
   ],
   project: {
    title: "My local presence",
    brief: "Draft your profile and your review request.",
    fields: [
     ["a", "Category, 5 services and hours", "e.g. Tailor: blouse, churidar, alteration, fall, kids; 10 to 7", 1],
     ["b", "Your message asking for an honest review", "e.g. Thank you for ordering. If you have a minute, please share how it went: [link]", 1]
    ],
    rubric: "Check that the answer is practical, specific to the learner's business and in their own words. Praise first, then correct the biggest gap. Flag any misleading claim, spam or fake review."
   }
  },
  {
   id: 3,
   title: "Content that earns attention",
   line: "Help first. Sell sometimes.",
   intro: "Ten posts that all say \"Buy now\" and nobody reacts. One short video showing how to keep pickle fresh, and people ask for the price.",
   frames: [
    { cap: "Choose one or two places where your customer already is.", v: [["cards", [["Instagram", "pictures, reels"], ["WhatsApp status", "known people"]]]] },
    { cap: "Mix three kinds: help, show, sell.", v: [["cards", [["help", "a tip"], ["show", "how it is made"], ["sell", "one clear offer"]]]] },
    { cap: "The first two seconds decide.", v: [["big", "Start with the problem"]] },
    { cap: "Plan a week on one page.", v: [["cards", [["Mon, Wed, Fri", "three good posts", "good"]]]] },
    { cap: "Use only pictures and music you may use.", v: [["chat", [["user", "Found it on Google"], ["model", "Not yours. Take your own.", "bad"]]]] }
   ],
   outro: "Steady and useful beats loud and daily.",
   see: "The film shows choosing a platform, three kinds of post, a strong opening, a weekly plan and a warning about copied pictures.",
   points: [
    ["Hook, value, next step.", "Stop the thumb, give something, say what to do.", "A good stall: a call, a taste, a price."],
    ["Batch your work.", "Shoot a week of pictures in one hour.", "Cook once, serve many times."],
    ["Answer comments.", "A reply soon after a question can become a sale.", "A shop where someone is at the counter."],
    ["Do not buy followers.", "Fake followers never buy, and break platform rules.", "Mannequins in a queue."]
   ],
   story: [
    "2005",
    "The first video on YouTube",
    "In April 2005, one of YouTube’s founders uploaded a short, plain clip filmed at a zoo. Short everyday video has since become one of the main ways small businesses are discovered."
   ],
   idea: "Useful first, then ask for the order.",
   more: [
    [
     "Label paid or gifted posts.",
     "Indian advertising guidelines (ASCI) expect creators to mark promotions clearly, for example with #ad.",
     "Say who paid for the sweet."
    ],
    ["Exercise today.", "Write a 7 day plan with 3 posts: one help, one show, one sell. Film one 20 second video.", "Done beats perfect."]
   ],
   case: {
    year: "Example",
    title: "The stitching video",
    body: "Lakshmi showed in 30 seconds how to measure for a blouse at home. Women saved it and sent it to friends. Orders came from streets she had never visited.",
    lesson: "Teaching builds trust."
   },
   play: {
    k: "sort",
    title: "Help, show or sell?",
    how: "What kind of post is it?",
    choices: ["Help", "Show", "Sell"],
    tones: ["tl-g", "tl-y", "tl-r"],
    items: [
     ["3 ways to remove a turmeric stain", 0, "Useful tip."],
     ["A morning in our kitchen", 1, "Behind the scenes."],
     ["Festival box ₹250, order by Friday", 2, "An offer."],
     ["How to choose a ripe mango", 0, "Helps the viewer."],
     ["Packing today’s orders", 1, "Shows care."],
     ["Two seats left in the weekend class", 2, "Only if it is true."]
    ]
   },
   lab: {
    k: "ask",
    title: "Content partner",
    how: "Say your offer. Suggest your own idea first.",
    label: "My offer and idea",
    btn: "Ask",
    examples: [
     ["Week", "Make a 7 day content plan for a home pickle business, 3 posts"],
     ["Hook", "Give 5 first lines for a reel about blouse measuring"],
     ["Caption", "Write a short caption for a festival sweet box"]
    ],
    system: "You are a practical, honest digital marketing and CRM coach for a very small business in India. Topic: social media content planning. Use plain words and small rupee examples, and label made up numbers as examples. Give steps the learner can do today. Never suggest spam, fake reviews, bought follower lists or misleading claims. Never promise sales or income. If a platform rule or price may have changed, say so and point to the official page. Under 150 words."
   },
   kit: [
    [
     "Practice partner",
     "a practical digital marketing coach for a small Indian business",
     "Give me one hands-on task on social media content and short video for my business: [describe]. Wait for my work, then review it.",
     "One task at a time. Be honest. No promises of sales."
    ],
    [
     "Check my work",
     "a careful reviewer",
     "Here is my work on social media content and short video: [paste]. What is weak and what should I fix first?",
     "At most 3 points, the most serious first."
    ]
   ],
   project: {
    title: "My week of content",
    brief: "Plan three posts for your business.",
    fields: [
     ["a", "Three posts: help, show, sell", "e.g. tip on storing, kitchen video, festival box offer", 1],
     ["b", "The first line of your video", "e.g. Is your pickle turning soft in a week?", 1]
    ],
    rubric: "Check that the answer is practical, specific to the learner's business and in their own words. Praise first, then correct the biggest gap. Flag any misleading claim, spam or fake review."
   }
  },
  {
   id: 4,
   title: "Words and pages that sell",
   line: "Clear words beat clever words.",
   intro: "A visitor gives your page a few seconds. In that time they must learn what it is, whether it is for them, the price and what to do next.",
   frames: [
    { cap: "Headline: what you get, for whom.", v: [["big", "Fresh idli batter, at your door by 7 am"]] },
    { cap: "Say benefits, then facts.", v: [["cards", [["no grinding tonight", "benefit", "good"], ["1 kg, no preservatives", "fact"]]]] },
    { cap: "Show proof: real photos, real words.", v: [["chat", [["user", "Is it really fresh?"], ["model", "Ground at 4 am. Here is the video.", "good"]]]] },
    { cap: "One action only.", v: [["cards", [["Order on WhatsApp", "one button", "good"]]]] },
    { cap: "Price, delivery and refund must be visible.", v: [["big", "No surprises"]] }
   ],
   outro: "Who, what, proof, price, one action.",
   see: "The film shows a headline, benefit and fact, proof, one button and open terms.",
   points: [
    ["Write as you speak.", "Short lines, the customer’s own words.", "A neighbour talking, not a brochure."],
    ["A page needs no big website.", "A one page site, a form or a WhatsApp catalogue can be enough.", "A clean counter before a mall."],
    ["True claims only.", "No \"100% cure\", no fake countdown, no invented reviews.", "Trust is spent only once."],
    ["Make it work on a phone.", "Large text, quick loading, tap to call.", "Most visitors stand at a bus stop."]
   ],
   story: [
    "1978",
    "The first spam email",
    "In 1978, a marketer at Digital Equipment Corporation sent a product invitation to several hundred users of the ARPANET, the network before the internet. Many were annoyed. It is often called the first spam."
   ],
   idea: "If a reader must guess, they leave.",
   more: [
    ["Objections are content.", "List why people hesitate and answer each on the page.", "Answer the question before it is asked."],
    [
     "Exercise today.",
     "Write your page on paper: headline, 3 benefits, 1 proof, price, delivery, refund, one button. Read it to a friend and ask what you sell.",
     "If they guess wrong, rewrite."
    ]
   ],
   case: {
    year: "Example",
    title: "Where is the price?",
    body: "A class centre hid its fee behind \"DM for price\". Many left without asking. Showing the fee brought fewer but far more serious messages.",
    lesson: "Open prices save time for both sides."
   },
   play: {
    k: "order",
    title: "Build the page",
    how: "Tap the parts from top to bottom.",
    items: [
     ["Headline: what and for whom", "First glance."],
     ["Benefits in three lines", "Why care."],
     ["Proof: photos and customer words", "Why believe."],
     ["Price, delivery and refund", "No surprises."],
     ["One button: order now", "What to do."]
    ],
    done: "A page that answers in order."
   },
   lab: {
    k: "ask",
    title: "Copy doctor",
    how: "Paste your lines. Ask what a stranger would not understand.",
    label: "My lines",
    btn: "Ask",
    examples: [
     ["Headline", "Is \"Quality batter for all\" a good headline? Improve it."],
     ["Doubts", "What will a first time buyer of home batter worry about?"],
     ["Page", "Review my one page: ..."]
    ],
    system: "You are a practical, honest digital marketing and CRM coach for a very small business in India. Topic: copywriting and simple landing pages. Use plain words and small rupee examples, and label made up numbers as examples. Give steps the learner can do today. Never suggest spam, fake reviews, bought follower lists or misleading claims. Never promise sales or income. If a platform rule or price may have changed, say so and point to the official page. Under 150 words."
   },
   kit: [
    [
     "Practice partner",
     "a practical digital marketing coach for a small Indian business",
     "Give me one hands-on task on copywriting and landing pages for my business: [describe]. Wait for my work, then review it.",
     "One task at a time. Be honest. No promises of sales."
    ],
    [
     "Check my work",
     "a careful reviewer",
     "Here is my work on copywriting and landing pages: [paste]. What is weak and what should I fix first?",
     "At most 3 points, the most serious first."
    ]
   ],
   project: {
    title: "My one page",
    brief: "Write the words of your page.",
    fields: [
     ["a", "Headline and three benefits", "e.g. Fresh batter by 7 am; no grinding; no preservatives; pay on delivery", 1],
     ["b", "The biggest doubt and your answer", "e.g. Will it turn sour? It is ground the same morning.", 1]
    ],
    rubric: "Check that the answer is practical, specific to the learner's business and in their own words. Praise first, then correct the biggest gap. Flag any misleading claim, spam or fake review."
   }
  },
  {
   id: 5,
   title: "WhatsApp for business",
   line: "A message they asked for is service. One they did not is spam.",
   intro: "Almost every customer is on WhatsApp. It can bring repeat orders every week, or get your number blocked in a day.",
   frames: [
    { cap: "The free WhatsApp Business app gives a profile and catalogue.", v: [["cards", [["profile", "address, hours"], ["catalogue", "items and prices"]]]] },
    { cap: "Quick replies save typing.", v: [["chat", [["user", "/price"], ["model", "Here is today’s list.", "good"]]]] },
    { cap: "Ask permission before you send offers.", v: [["chat", [["user", "May I send the weekly menu?"], ["model", "Yes, please.", "good"]]]] },
    { cap: "A broadcast list reaches up to 256 people who saved your number.", v: [["big", "256"]] },
    { cap: "Always let people stop.", v: [["chat", [["user", "STOP"], ["model", "Done. No more messages.", "good"]]]] }
   ],
   outro: "Permission, useful messages, easy exit. Rules and limits change, so check WhatsApp’s pages.",
   see: "The film shows a business profile, quick replies, asking permission, the broadcast list size and stopping.",
   points: [
    ["Opt in.", "Get a clear yes and note the date and how you got it.", "Knock before you enter."],
    [
     "Data protection law.",
     "India’s DPDP Act asks for clear consent and care with personal data. Its main duties are due from May 2027.",
     "Their number is lent to you, not given."
    ],
    ["Labels.", "Mark chats: new, quoted, paid, repeat.", "Coloured files on a desk."],
    ["Send less, mean more.", "One useful message a week beats seven pushes a day.", "A welcome guest does not ring every hour."]
   ],
   story: [
    "2018",
    "WhatsApp makes room for business",
    "WhatsApp released its free Business app in January 2018, with a business profile and quick replies. India became one of its largest uses."
   ],
   idea: "Permission is your real list.",
   more: [
    [
     "Business app and Business Platform.",
     "The app is for small teams. The paid Platform (API) suits larger automated sending, with approved templates.",
     "A bicycle before a lorry."
    ],
    ["Exercise today.", "Write your greeting, away message, 3 quick replies and an opt in question. Add 5 catalogue items.", "Set it once, save time daily."]
   ],
   case: {
    year: "Example",
    title: "The blocked number",
    body: "A shop bought a list of 5,000 numbers and sent offers. Many reported it and the number was banned. Starting again with customers who said yes was slower and far better.",
    lesson: "Never buy numbers."
   },
   play: {
    k: "sort",
    title: "Send or not?",
    how: "Is it a good message to send?",
    choices: ["Send", "Do not"],
    tones: ["tl-g", "tl-y"],
    items: [
     ["Your order is ready. Collect after 5 pm.", 0, "Expected service message."],
     ["Offer to numbers copied from a school group", 1, "No permission."],
     ["Weekly menu to people who asked for it", 0, "Opted in."],
     ["Five forwards a day", 1, "Gets muted or blocked."],
     ["A reminder of a booked appointment", 0, "Helpful."],
     ["Messaging again after STOP", 1, "Respect the no."]
    ]
   },
   lab: {
    k: "ask",
    title: "Message writer",
    how: "Draft a message, then ask for a shorter one.",
    label: "My message",
    btn: "Ask",
    examples: [
     ["Opt in", "How do I ask a walk in customer for permission to send offers?"],
     ["Replies", "Write 3 quick replies for a tiffin service"],
     ["Follow", "A customer asked the price and went silent. One polite follow up."]
    ],
    system: "You are a practical, honest digital marketing and CRM coach for a very small business in India. Topic: WhatsApp Business app, consent and messaging. Use plain words and small rupee examples, and label made up numbers as examples. Give steps the learner can do today. Never suggest spam, fake reviews, bought follower lists or misleading claims. Never promise sales or income. If a platform rule or price may have changed, say so and point to the official page. Under 150 words."
   },
   kit: [
    [
     "Practice partner",
     "a practical digital marketing coach for a small Indian business",
     "Give me one hands-on task on WhatsApp Business and consent for my business: [describe]. Wait for my work, then review it.",
     "One task at a time. Be honest. No promises of sales."
    ],
    [
     "Check my work",
     "a careful reviewer",
     "Here is my work on WhatsApp Business and consent: [paste]. What is weak and what should I fix first?",
     "At most 3 points, the most serious first."
    ]
   ],
   project: {
    title: "My WhatsApp set up",
    brief: "Prepare the messages you will reuse.",
    fields: [
     ["a", "Greeting and three quick replies", "e.g. /price, /timing, /location with their texts", 1],
     ["b", "How you ask permission, and how people stop", "e.g. May I send our Friday menu? Reply STOP any time.", 1]
    ],
    rubric: "Check that the answer is practical, specific to the learner's business and in their own words. Praise first, then correct the biggest gap. Flag any misleading claim, spam or fake review."
   }
  },
  {
   id: 6,
   title: "Paid advertising on a small budget",
   line: "Spend a little, learn a lot, then spend more.",
   intro: "₹500 spent on \"Boost post\" and 2,000 views. Not one order. Advertising works when you know what you want from it.",
   frames: [
    { cap: "Search ads catch people who are already looking.", v: [["chat", [["user", "AC repair near me"], ["model", "your ad appears", "good"]]]] },
    { cap: "Social ads show you to people who may like it.", v: [["cards", [["area, age, interest", "you choose", "good"]]]] },
    { cap: "One goal: messages, calls or orders.", v: [["big", "Not likes. Enquiries."]] },
    { cap: "Test two versions with a small daily limit.", v: [["cards", [["ad A", "12 messages", "good"], ["ad B", "3 messages", "bad"]]]] },
    { cap: "Stop what loses, feed what works.", v: [["cards", [["measure", "then decide"]]]] }
   ],
   outro: "Goal, audience, budget limit, two versions, measure.",
   see: "The film shows a search ad, audience choices, one goal, two tested versions and a decision.",
   points: [
    ["Set a limit you can lose.", "Decide the total before you start.", "Take only so much to the fair."],
    ["Change one thing.", "Same audience, different picture. Then you know the reason.", "One new spice at a time."],
    ["Answer fast.", "An ad that brings messages nobody answers is money burnt.", "Do not ring a bell and hide."],
    ["Follow ad rules.", "Platforms reject misleading claims and restrict some products. Read the policy first.", "Read the board before entering."]
   ],
   story: [
    "2000",
    "Small ads for small budgets",
    "Google launched AdWords in October 2000 with a few hundred advertisers, letting even a small business place text ads beside search results. It is now called Google Ads."
   ],
   idea: "Buy enquiries, not applause.",
   more: [
    ["Keywords.", "In search ads, choose what buyers type, and block words like \"free\" or \"job\" if they waste money.", "A net with the right holes."],
    ["Exercise today.", "Plan a campaign on paper: goal, area, age, daily limit, days, two texts. Do not spend until you can measure.", "Map before the journey."]
   ],
   case: {
    year: "Example",
    title: "Wide and empty",
    body: "A Madurai bakery advertised to all of Tamil Nadu and got messages from far towns it could not deliver to. Limiting to 5 km cut waste at once.",
    lesson: "Advertise only where you can serve."
   },
   play: {
    k: "order",
    title: "Run a first campaign",
    how: "Tap the steps in order.",
    items: [
     ["Choose one goal and how to count it", "Know success."],
     ["Choose area and audience", "Right people."],
     ["Set a total and daily limit", "Safety."],
     ["Make two versions and start", "Learn."],
     ["After a few days, keep the better one", "Improve."]
    ],
    done: "A careful advertiser."
   },
   lab: {
    k: "ask",
    title: "Campaign planner",
    how: "Give your offer, area and total money.",
    label: "My campaign",
    btn: "Ask",
    examples: [
     ["Plan", "Plan ₹1,000 of ads for a tuition centre for class 10 within 3 km"],
     ["Text", "Write two ad texts to test for a pickle shop"],
     ["Search", "Which search words should an AC repair person use and block?"]
    ],
    system: "You are a practical, honest digital marketing and CRM coach for a very small business in India. Topic: paid search and social advertising for small budgets. Use plain words and small rupee examples, and label made up numbers as examples. Give steps the learner can do today. Never suggest spam, fake reviews, bought follower lists or misleading claims. Never promise sales or income. If a platform rule or price may have changed, say so and point to the official page. Under 150 words."
   },
   kit: [
    [
     "Practice partner",
     "a practical digital marketing coach for a small Indian business",
     "Give me one hands-on task on paid ads, targeting and testing for my business: [describe]. Wait for my work, then review it.",
     "One task at a time. Be honest. No promises of sales."
    ],
    [
     "Check my work",
     "a careful reviewer",
     "Here is my work on paid ads, targeting and testing: [paste]. What is weak and what should I fix first?",
     "At most 3 points, the most serious first."
    ]
   ],
   project: {
    title: "My first campaign plan",
    brief: "Plan it. Spend nothing yet.",
    fields: [
     ["a", "Goal, audience, limit and days", "e.g. messages; women 22 to 45 within 5 km; ₹150 a day for 7 days", 1],
     ["b", "Two texts, and the one thing that differs", "e.g. A starts with price, B starts with the problem", 1]
    ],
    rubric: "Check that the answer is practical, specific to the learner's business and in their own words. Praise first, then correct the biggest gap. Flag any misleading claim, spam or fake review."
   }
  },
  {
   id: 7,
   title: "Measure what brings money",
   line: "Numbers tell you where to spend the next rupee.",
   intro: "\"The post did well.\" Did it? Well means enquiries, sales and profit, not hearts.",
   frames: [
    { cap: "Follow the funnel.", v: [["cards", [["1000", "saw it"], ["40", "enquired"], ["10", "bought", "good"]]]] },
    { cap: "Cost per enquiry and cost per customer.", v: [["chat", [["user", "₹600, 40 enquiries, 10 buyers"], ["model", "₹15 each, ₹60 a buyer", "good"]]]] },
    { cap: "Compare with the margin.", v: [["cards", [["margin ₹100", "cost ₹60", "good"]]]] },
    { cap: "Tag links to know the source.", v: [["chat", [["user", "?utm_source=instagram"], ["model", "visit came from Instagram", "good"]]]] },
    { cap: "Or simply ask: how did you find us?", v: [["big", "Write it down"]] }
   ],
   outro: "Count the same few numbers every week.",
   see: "The film shows a funnel, cost per buyer, margin, a tagged link and asking customers.",
   points: [
    ["Conversion rate.", "Buyers divided by enquiries. 10 of 40 is 25%.", "How many who tasted bought the packet."],
    ["Customer acquisition cost.", "All marketing money divided by new customers.", "The price of one new friend."],
    ["Repeat value.", "A customer who returns five times is worth five margins.", "A mango tree, not one mango."],
    [
     "Web analytics.",
     "Google Analytics 4 can show visits, sources and key actions on a site. Ask consent where required.",
     "A visitors’ book that counts itself."
    ]
   ],
   story: [
    "1900s",
    "Half of the money",
    "A saying often credited to the American store owner John Wanamaker runs: half the money I spend on advertising is wasted; the trouble is I do not know which half. Tracking is our answer to it."
   ],
   idea: "Profit, not likes.",
   more: [
    ["Small numbers mislead.", "Two sales against one is luck, not a winner. Wait for more.", "One swallow is not summer."],
    [
     "Exercise today.",
     "Make a weekly sheet: date, source, enquiries, buyers, money spent, sales, margin. Fill it with example numbers and find CAC.",
     "Ten minutes every Sunday."
    ]
   ],
   case: {
    year: "Example",
    title: "The popular post that lost",
    body: "A funny reel got 50,000 views and no orders. A dull price list sent to past customers brought 30 orders. The sheet showed which to repeat.",
    lesson: "Count what pays."
   },
   play: {
    k: "sort",
    title: "Vanity or useful?",
    how: "Does this number help you decide?",
    choices: ["Useful", "Vanity"],
    tones: ["tl-g", "tl-y"],
    items: [
     ["Cost per paying customer", 0, "Decides spending."],
     ["Total likes this year", 1, "No action follows."],
     ["Enquiries by source", 0, "Shows what works."],
     ["Follower count alone", 1, "Followers may never buy."],
     ["Repeat order rate", 0, "Shows satisfaction."],
     ["Views with no follow up", 1, "Attention only."]
    ]
   },
   lab: {
    k: "ask",
    title: "Numbers coach",
    how: "Calculate first, then ask it to check.",
    label: "My numbers",
    btn: "Ask",
    examples: [
     ["CAC", "I spent 1200 and got 15 customers, margin 90 each. Is it profitable?"],
     ["Funnel", "500 visits, 20 enquiries, 2 sales. Where is the problem?"],
     ["UTM", "Make UTM links for my Instagram and WhatsApp"]
    ],
    system: "You are a practical, honest digital marketing and CRM coach for a very small business in India. Topic: marketing metrics, CAC, conversion, UTM and analytics. Use plain words and small rupee examples, and label made up numbers as examples. Give steps the learner can do today. Never suggest spam, fake reviews, bought follower lists or misleading claims. Never promise sales or income. If a platform rule or price may have changed, say so and point to the official page. Under 150 words."
   },
   kit: [
    [
     "Practice partner",
     "a practical digital marketing coach for a small Indian business",
     "Give me one hands-on task on funnels, cost per customer and profit for my business: [describe]. Wait for my work, then review it.",
     "One task at a time. Be honest. No promises of sales."
    ],
    [
     "Check my work",
     "a careful reviewer",
     "Here is my work on funnels, cost per customer and profit: [paste]. What is weak and what should I fix first?",
     "At most 3 points, the most serious first."
    ]
   ],
   project: {
    title: "My weekly scorecard",
    brief: "Work out the numbers of one week. Example numbers are fine.",
    fields: [
     ["a", "Spend, enquiries, buyers, conversion and CAC", "e.g. 900 spent, 30 enquiries, 9 buyers, 30%, CAC 100", 1],
     ["b", "What you will change next week, and why", "e.g. stop ad B, as it cost twice as much per enquiry", 1]
    ],
    rubric: "Check that the answer is practical, specific to the learner's business and in their own words. Praise first, then correct the biggest gap. Flag any misleading claim, spam or fake review."
   }
  },
  {
   id: 8,
   title: "CRM: never forget a customer",
   line: "The sale is often in the follow up.",
   intro: "Twenty enquiries this week. How many did you call back? CRM, customer relationship management, is simply remembering and acting on time.",
   frames: [
    { cap: "One list, one row per person.", v: [["cards", [["name, phone", "source, need"]]]] },
    { cap: "Give each a stage.", v: [["cards", [["New", "Talked"], ["Quoted", "Won / Lost", "good"]]]] },
    { cap: "Every open row has a next date.", v: [["big", "No date, no follow up"]] },
    { cap: "Start in a spreadsheet. Move to CRM software when it hurts.", v: [["cards", [["sheet", "free and enough at first", "good"]]]] },
    { cap: "Keep the data safe and small.", v: [["cards", [["only what you need", "locked access", "good"]]]] }
   ],
   outro: "Capture every enquiry, set the next step, look every morning.",
   see: "The film shows a customer list, stages, next dates, a spreadsheet and safe data.",
   points: [
    ["Columns that matter.", "Date, name, phone, source, need, value, stage, next action, next date, consent.", "A doctor’s card for each patient."],
    ["Pipeline value.", "Add the value of open deals to see what may come.", "Crops still in the field."],
    ["Record why you lost.", "Price, late reply, not needed. Patterns appear.", "The lost teach more than the won."],
    [
     "Software when ready.",
     "Tools such as Zoho CRM or HubSpot offer reminders and reports. Check current free limits on their sites.",
     "Buy the almirah after the clothes outgrow the shelf."
    ]
   ],
   story: [
    "1999",
    "CRM moves to the browser",
    "Salesforce was founded in 1999 to offer customer management over the web, without installing software. Today even a one person business can keep its customers in a browser or a phone."
   ],
   idea: "If it is not written, it will not happen.",
   more: [
    ["Duplicates.", "Use the phone number as the key, so one person has one row.", "One locker per student."],
    ["Exercise today.", "Build the sheet with the ten columns. Add 10 sample leads. Filter by next date = today.", "Your morning to do list."]
   ],
   case: {
    year: "Example",
    title: "The order in the notebook",
    body: "A caterer wrote enquiries on scraps. A wedding enquiry was found a week late. A simple sheet with a next date column meant no enquiry waited more than a day.",
    lesson: "Memory is not a system."
   },
   play: {
    k: "spot",
    title: "Audit this CRM sheet",
    how: "Tap each line with a problem.",
    from: "Monday’s list",
    parts: [
     ["Ravi, quoted ₹4,000, call on Tue", 0, "Stage and next date."],
     ["Unknown caller, no number", 1, "Cannot follow up."],
     ["Fathima, interested, no next date", 1, "Will be forgotten."],
     ["Joseph, lost: price too high", 0, "Reason recorded."],
     ["Customer’s Aadhaar number saved \"just in case\"", 1, "Do not collect what you do not need."],
     ["Divya, paid, ask for review on Fri", 0, "Good next step."]
    ],
    done: "Three repairs make it usable."
   },
   lab: {
    k: "ask",
    title: "CRM designer",
    how: "Describe your sales. Suggest stages first.",
    label: "My sales",
    btn: "Ask",
    examples: [
     ["Stages", "Suggest pipeline stages for an interior design business"],
     ["Formula", "In a spreadsheet, how do I highlight rows due today?"],
     ["Follow", "How often should I follow up a quotation?"]
    ],
    system: "You are a practical, honest digital marketing and CRM coach for a very small business in India. Topic: CRM, pipelines, follow up and spreadsheets. Use plain words and small rupee examples, and label made up numbers as examples. Give steps the learner can do today. Never suggest spam, fake reviews, bought follower lists or misleading claims. Never promise sales or income. If a platform rule or price may have changed, say so and point to the official page. Under 150 words."
   },
   kit: [
    [
     "Practice partner",
     "a practical digital marketing coach for a small Indian business",
     "Give me one hands-on task on CRM, pipeline and follow up for my business: [describe]. Wait for my work, then review it.",
     "One task at a time. Be honest. No promises of sales."
    ],
    [
     "Check my work",
     "a careful reviewer",
     "Here is my work on CRM, pipeline and follow up: [paste]. What is weak and what should I fix first?",
     "At most 3 points, the most serious first."
    ]
   ],
   project: {
    title: "My CRM",
    brief: "Design your sheet and pipeline.",
    fields: [
     ["a", "Your stages and columns", "e.g. New, Talked, Quoted, Won, Lost; name, phone, source, need, next date", 1],
     ["b", "Your follow up rule", "e.g. reply within 1 hour; follow up on day 2 and day 7; then stop", 1]
    ],
    rubric: "Check that the answer is practical, specific to the learner's business and in their own words. Praise first, then correct the biggest gap. Flag any misleading claim, spam or fake review."
   }
  },
  {
   id: 9,
   title: "Sell, serve and keep",
   line: "A happy customer is your cheapest advertisement.",
   intro: "\"Too costly,\" says the caller. Do you argue, drop the price at once, or ask a question?",
   frames: [
    { cap: "Listen first. Ask what they need.", v: [["chat", [["user", "Too costly."], ["model", "What were you comparing with?", "good"]]]] },
    { cap: "Offer a fit, not pressure.", v: [["cards", [["basic", "₹800"], ["full", "₹1,500"]]]] },
    { cap: "Agree clearly: what, when, price, advance, refund.", v: [["big", "Put it in writing"]] },
    { cap: "Deliver, then check.", v: [["chat", [["user", "Was everything all right?"], ["model", "Yes, very good.", "good"]]]] },
    { cap: "Then ask for a review and a referral.", v: [["cards", [["review", "honest"], ["referral", "tell a friend", "good"]]]] }
   ],
   outro: "Listen, fit, confirm, deliver, check, ask.",
   see: "The film shows a price objection, two options, a written agreement, a check after delivery and asking for a referral.",
   points: [
    ["Objections are questions.", "Price often means \"I do not yet see the value\".", "A closed door with a key in it."],
    [
     "Take payment safely.",
     "Check the money in your own bank or UPI app, never from a screenshot. You never need a PIN to receive money.",
     "Count the notes, not the promise."
    ],
    ["Fix mistakes fast.", "Say sorry, offer a remedy, do it today.", "Mend the net the same evening."],
    ["Repeat business.", "Remind at the right time: refill, service, renewal.", "A milkman knows when you run out."]
   ],
   story: [
    "2016",
    "Money on the phone",
    "India’s UPI began in 2016 and made it possible for the smallest seller to accept money by phone. It also made checking your own account before handing over goods an everyday habit worth keeping."
   ],
   idea: "Keep the promise, then ask for the next.",
   more: [
    ["Say no kindly.", "A job you cannot do well harms your name. Refer them on.", "A narrow boat carries few, safely."],
    ["Exercise today.", "Write answers to your 3 commonest objections and say them aloud to a friend.", "Rehearse before the stage."]
   ],
   case: {
    year: "Example",
    title: "The fake screenshot",
    body: "A buyer showed a \"payment success\" picture and left with two sarees. No money had come. The owner now checks the bank app before handing over anything.",
    lesson: "Trust the account, not the picture."
   },
   play: {
    k: "sort",
    title: "Good answer or not?",
    how: "A customer hesitates. Is this a good reply?",
    choices: ["Good", "Poor"],
    tones: ["tl-g", "tl-y"],
    items: [
     ["What matters most to you in this?", 0, "Finds the need."],
     ["Buy today or never!", 1, "Pressure loses trust."],
     ["We have a smaller pack to try first.", 0, "Lowers the risk."],
     ["Others are cheap rubbish.", 1, "Never insult rivals."],
     ["Delivery takes 3 days. Is that all right?", 0, "Honest."],
     ["Yes, guaranteed to cure it.", 1, "A promise you cannot keep."]
    ]
   },
   lab: {
    k: "role",
    title: "Handle a hard customer",
    how: "AI is a doubtful buyer. Listen, ask, then answer.",
    label: "My reply",
    btn: "Reply",
    examples: [["Start", "Good morning. Thank you for asking about our service. What do you need?"]],
    system: "You play a doubtful but fair customer in India for a small business the learner describes. Raise price, trust and timing doubts, one at a time. After 5 replies, step out and coach: what built trust, what pushed too hard, and a better reply. Never praise false promises. Under 80 words per turn."
   },
   kit: [
    [
     "Practice partner",
     "a practical digital marketing coach for a small Indian business",
     "Give me one hands-on task on sales conversations, objections, service and retention for my business: [describe]. Wait for my work, then review it.",
     "One task at a time. Be honest. No promises of sales."
    ],
    [
     "Check my work",
     "a careful reviewer",
     "Here is my work on sales conversations, objections, service and retention: [paste]. What is weak and what should I fix first?",
     "At most 3 points, the most serious first."
    ]
   ],
   project: {
    title: "My sales script",
    brief: "Prepare for real conversations.",
    fields: [
     ["a", "Three objections and your answers", "e.g. costly: offer small pack; late: give a date; new: show reviews", 1],
     ["b", "When and how you ask for a referral", "e.g. two days after delivery, only if they are happy", 1]
    ],
    rubric: "Check that the answer is practical, specific to the learner's business and in their own words. Praise first, then correct the biggest gap. Flag any misleading claim, spam or fake review."
   }
  },
  {
   id: 10,
   title: "Run it as your own business",
   line: "Serve your shop, or serve other shops. Do it properly.",
   intro: "You can use these skills for your own product, or offer them to local businesses. Either way you need a clear service, a fair price, a written agreement and honest reports.",
   frames: [
    { cap: "Start with one package.", v: [["cards", [["Local starter", "profile, 8 posts, CRM sheet"]]]] },
    { cap: "Price from your hours and costs.", v: [["cards", [["30 hours × ₹200", "₹6,000"], ["tools", "₹500"]]]] },
    { cap: "Write a short agreement.", v: [["cards", [["work, dates, fee", "who owns accounts"]]]] },
    { cap: "The client owns their accounts and data.", v: [["chat", [["user", "Make me an admin"], ["model", "Added. The account stays mine.", "good"]]]] },
    { cap: "Report monthly, in plain words.", v: [["big", "Did, got, next"]] }
   ],
   outro: "Promise work you control. Never promise sales or a first place on Google.",
   see: "The film shows a package, pricing, an agreement, account ownership and a monthly report.",
   points: [
    ["First client.", "Help a shop you know with one small paid job, and keep proof of the work.", "One good plate brings the next order."],
    [
     "Registration and tax.",
     "Udyam registration for small businesses is free on the government portal. Ask an accountant about GST and income tax for your case.",
     "Lay the foundation before the wall."
    ],
    ["Protect client data.", "Use their lists only for their work. Use two step verification. Return or delete at the end.", "A house key held in trust."],
    ["Keep learning.", "Platforms change often. Check the official help pages each month.", "A farmer watches the sky every day."]
   ],
   story: [
    "2020",
    "One registration for small enterprises",
    "In July 2020 the Government of India started Udyam registration for micro, small and medium enterprises. It is done online on the official portal without a fee."
   ],
   idea: "Honest work brings the next client.",
   more: [
    ["Scope creep.", "Extra requests are welcome, with an extra price agreed first.", "Extra curry, extra coupon."],
    [
     "Exercise today.",
     "Write a one page proposal: problem, work, dates, fee, what you need from the client, what you do not promise.",
     "Clear paper, calm month."
    ]
   ],
   case: {
    year: "Example",
    title: "Whose page was it?",
    body: "A helper created a shop’s pages with their own email and later left. The owner lost five years of posts and reviews access. Now every account is made with the owner’s email first.",
    lesson: "The owner owns. The helper is invited."
   },
   play: {
    k: "spot",
    title: "Check this proposal",
    how: "Tap each line with a problem.",
    from: "A proposal to a bakery",
    parts: [
     ["8 posts and profile set up in October", 0, "Clear work."],
     ["We guarantee your sales will double", 1, "You cannot control sales."],
     ["Fee ₹6,000, half in advance", 0, "Agreed and clear."],
     ["Accounts will be in our name", 1, "The client must own them."],
     ["We will post 50 five star reviews", 1, "Fake reviews: never."],
     ["A report on the 5th of each month", 0, "Good practice."]
    ],
    done: "Remove three lines and it is a proposal you can stand behind."
   },
   lab: {
    k: "ask",
    title: "Business mentor",
    how: "Describe your service and price. Ask for weak points.",
    label: "My service",
    btn: "Ask",
    examples: [
     ["Price", "I will charge ₹3,000 a month for 30 hours of work. Is that sensible?"],
     ["First", "How can I find my first client in a small town, honestly?"],
     ["Terms", "What should a one page marketing agreement include?"]
    ],
    system: "You are a practical, honest digital marketing and CRM coach for a very small business in India. Topic: freelance and small agency practice, pricing, proposals and ethics. Use plain words and small rupee examples, and label made up numbers as examples. Give steps the learner can do today. Never suggest spam, fake reviews, bought follower lists or misleading claims. Never promise sales or income. If a platform rule or price may have changed, say so and point to the official page. Under 150 words."
   },
   kit: [
    [
     "Practice partner",
     "a practical digital marketing coach for a small Indian business",
     "Give me one hands-on task on starting a marketing service, pricing and agreements for my business: [describe]. Wait for my work, then review it.",
     "One task at a time. Be honest. No promises of sales."
    ],
    [
     "Check my work",
     "a careful reviewer",
     "Here is my work on starting a marketing service, pricing and agreements: [paste]. What is weak and what should I fix first?",
     "At most 3 points, the most serious first."
    ]
   ],
   project: {
    title: "My service proposal",
    brief: "Write the offer you could give a shop tomorrow.",
    fields: [
     ["a", "Package, fee and how you priced it", "e.g. starter: profile, 8 posts, CRM sheet; ₹6,000 from 30 hours", 1],
     ["b", "What you will not promise", "e.g. no sales figures, no first place, no fake reviews", 1]
    ],
    rubric: "Check that the answer is practical, specific to the learner's business and in their own words. Praise first, then correct the biggest gap. Flag any misleading claim, spam or fake review."
   }
  }
 ],
 chapters: [
  {
   id: "d0",
   title: "Practical: set up your tools",
   sub: "One sitting, nothing to buy",
   beats: [
    { t: "scene", clip: "c-typing2", line: "Before marketing, set up a clean desk." },
    {
     t: "cards",
     numbered: true,
     title: "Do these in order",
     items: [
      ["A business email", "Yours, with two step verification on."],
      ["A business number", "Install WhatsApp Business and fill the profile."],
      ["A customer sheet", "Date, name, phone, source, need, value, stage, next action, next date, consent."],
      ["A photo folder", "Take 10 of your own pictures in daylight."],
      ["A money sheet", "Every rupee in and out."]
     ]
    },
    { t: "note", warn: true, text: "Never share your OTP or password with anyone who offers to grow your page." },
    { t: "say", big: "Your tools are ready.", text: "Nothing here costs money. Use them in every lesson that follows." }
   ]
  },
  {
   id: "d1",
   title: "Practical: your first 30 days",
   sub: "A week by week launch plan",
   beats: [
    { t: "scene", clip: "c-library", line: "Knowing is not doing. Here is the month, week by week." },
    {
     t: "cards",
     numbered: true,
     title: "Four weeks",
     items: [
      ["Week 1: listen", "Talk to 10 possible buyers. Fix your offer and price. Set up your profile."],
      ["Week 2: show", "Three posts and one video. Tell people you know, with permission."],
      ["Week 3: sell", "Enter every enquiry. Follow up on time. Ask why each lost one said no."],
      ["Week 4: measure", "Count enquiries, buyers, money. Then try one small ad if the margin allows."]
     ]
    },
    { t: "note", warn: true, text: "A month may bring few sales. That is information, not failure. Change one thing and go again." },
    { t: "say", big: "Thirty days, real numbers.", text: "Keep the sheet. It is the proof of your work, and the start of your business." }
   ]
  }
 ],
 packs: [
  [
   "Find customers",
   [
    [
     "Who buys",
     "a practical market researcher",
     "My business is [describe]. Who are the 3 most likely customer groups and what worries each?",
     "Give questions to check it with real people."
    ],
    ["Interview guide", "a customer researcher", "Write 5 questions to ask buyers of [product].", "Ask about past behaviour, not opinions."],
    ["Rival check", "a careful analyst", "Here are notes on 3 rivals: [paste]. What gap can I fill?", "Do not invent facts about them."]
   ]
  ],
  [
   "Create content",
   [
    ["Month plan", "a content planner", "Plan 12 posts in a month for [business].", "Mix help, show and sell. A table."],
    ["Video script", "a short video writer", "Write a 30 second script about [tip].", "Strong first line. One next step."],
    ["Caption", "a copywriter", "Write 3 captions for [photo description].", "Plain words. No false claims."]
   ]
  ],
  [
   "Messages and selling",
   [
    ["Quick replies", "a WhatsApp helper", "Write quick replies for price, timing and location of [business].", "Short and polite."],
    ["Follow up", "a sales coach", "The customer asked [question] and went silent. Write a follow up.", "No pressure. One message."],
    ["Objections", "a fair sales coach", "Customers say [objection]. How do I answer honestly?", "Ask a question first."]
   ]
  ],
  [
   "Numbers and business",
   [
    ["Check profit", "a patient accountant for learners", "Spend [x], buyers [y], margin [z]. Is this profitable?", "Show each step."],
    ["Proposal", "a freelance mentor", "Draft a one page proposal for [client type].", "No guarantees of sales."],
    ["Weekly review", "an honest mentor", "My numbers this week: [paste]. What should I change?", "One change only."]
   ]
  ]
 ],
 trick: {
  name: "The two shop boards",
  steps: [
   { say: "Two boards. One says \"Best quality for all\". Which shop is it?", show: "🪧 ❓" },
   { say: "I tap the second board and wave away the big words…", wave: true, show: "✨ 🪧" },
   { say: "\"Puncture repair at your door in 30 minutes.\" You know who it is for at once. That is marketing.", show: "🛵 ✅" }
  ]
 },
 final: {
  title: "Final project: your business plan",
  sub: "Put your lesson work together for one business. Ask Friend to check it, improve it, then submit. Write your own numbers honestly and mark the ones that are guesses.",
  fields: [
   {
    id: "built",
    tag: "OFFER",
    label: "Who is your customer, what is your offer, and what is the margin on one sale?",
    ph: "e.g. Hostel students; dinner box by 8 pm at 60 rupees; margin 20 after food and delivery",
    min: 12
   },
   {
    id: "safe",
    tag: "PLAN",
    label: "How will enquiries come in the first 30 days, what will you spend, and what will you count?",
    ph: "e.g. profile, 3 posts a week, 1000 rupees of ads; count enquiries, buyers and cost per buyer",
    min: 12
   },
   {
    id: "story",
    tag: "KEEP",
    label: "How will you record, follow up and keep customers, with their permission?",
    ph: "e.g. sheet with next date; follow up on day 2 and 7; ask for a review after delivery",
    min: 12
   }
  ],
  need: "Fill in all three parts with a little more detail.",
  tryBtn: "Ask Friend to check my plan",
  submit: "Submit my plan",
  result: "Friend's advice",
  system: "You are \"Friend\", a warm and honest small business mentor. Review the plan. First say what is strong in one or two lines. Then at most 3 improvements, especially the margin, how enquiries will really come, and follow up. Flag spam, fake reviews, misleading claims and promises of sales. Then ask one hard question. Under 150 words."
 },
 ui: {
  stepsIntro: "Every lesson has 5 steps",
  playbookSub: "Your own business material",
  playbookH: "My business notebook",
  allDoneMsg: "You finished every lesson. Present your business plan, then your certificate.",
  fpDone: "Your project is submitted.",
  fpThanks: "Well done. Your plan is saved. Now type your name for the certificate.",
  fpAfter: "After the lessons",
  fbBestPh: "For example: the CRM sheet, the customer interview…",
  copyPrompt: "A message AI can answer for you",
  copyPromptSub: "Copy it into any AI app. Change the [brackets].",
  restInFullSub: "Every lesson, game, quiz and exercise. ₹99 for a full year.",
  stop: "Ask",
  check: "Try",
  tell: "Measure"
 },
 friend: {
  learn: "Key points with examples, a story, and an exercise to do today.",
  lab: "Now practise with AI. Never paste customer phone numbers or passwords.",
  welcome1: "Vanakkam, and welcome. I'm **Friend**. We will build your marketing step by step, with practice in every lesson.",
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
  metaTitle: "Digital Marketing and CRM Course for Small Business, ₹99 | Aadhirai Innovations",
  metaDesc: "Practical digital marketing and CRM: customer, offer, Google Business Profile, content, WhatsApp, ads, numbers, follow up and selling, with exercises. English and Tamil. Two lessons free.",
  h1: "Bring your own customers.",
  lede: "Practical digital marketing and CRM for your own small business, or to serve local shops. Every lesson ends in real work you keep. Every screen can be read aloud.",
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
   "You posted for a month.",
   "Likes came. Orders did not.",
   "Customers, content, WhatsApp, ads, numbers and CRM, in plain words.",
   "An exercise in every lesson, and an AI partner to practise with.",
   "Digital Marketing and CRM. Do it yourself."
  ],
  outH: "After this course, you can",
  out: [
   ["Define your customer and offer", "With the margin checked."],
   ["Be found locally", "Profile and honest reviews."],
   ["Make content and a page", "That says what and how much."],
   ["Use WhatsApp and ads", "With permission and a limit."],
   ["Run a CRM", "No enquiry forgotten."],
   ["Offer it as a service", "With a fair agreement."]
  ],
  whoH: "Who is it for?",
  who: [
   "Small shop and home business owners",
   "Women starting a business from home",
   "Students and freshers",
   "Sales and office staff",
   "Would be freelancers",
   "Anyone whose posts bring no orders"
  ],
  howH: "How every lesson works",
  how: [
   ["Watch", "A short film."],
   ["Learn", "Points, a story, an exercise."],
   ["Play", "A small game from real work."],
   ["Try with AI", "Practise and role play."],
   ["Quiz", "8 questions. 7 right to pass."]
  ],
  sylH: "What is inside",
  free: "Free",
  ruleH: "The one rule to remember",
  rule: [
   ["Ask", "Ask real buyers first.", "\"What did you do last time?\""],
   ["Try", "Try small.", "\"₹150 a day, two versions.\""],
   ["Measure", "Keep what pays.", "\"Cost per buyer ₹60.\""]
  ],
  certH: "A certificate you can show",
  certP: "Finish every lesson and your plan to get a certificate with your name, issued by Aadhirai Innovations. Each one has its own page, so anyone can check it is real.",
  certF: ["Your name, certificate number, date, seal and signature", "QR code: anyone can scan it to check it is real", "Share it on LinkedIn, WhatsApp and Instagram"],
  friendH: "Friend is with you all the way",
  friendP: "Friend answers your questions in simple words, in English or Tamil. And the Listen button reads every screen aloud.",
  priceH: "One price. The whole course.",
  oneTime: "for 1 year",
  pAll: n => `All ${n} lessons with exercises`,
  plus: ["Audio on every screen", "Practical exercises and a business plan", "Practice with real AI", "Help from Friend, any time", "A verifiable certificate"],
  getPlus: "Get Plus for ₹99",
  openCourse: "Open your course",
  safePay: "Safe payment by Razorpay: UPI, cards, net banking. No auto-renewal. We will never call you to ask for a code or a payment.",
  freeT: "Free",
  freeL: ["Lesson 1, Your customer, and lesson 5, WhatsApp for business", "Preview films of every lesson", "A few tries with AI every day"],
  startFree: "Start free",
  navAll: "All courses",
  navLessons: "Lessons",
  navPrice: "Price",
  faqH: "Questions",
  faq: [
   [
    "Can I run a business after this?",
    "You will have the skills and a written plan, and you practise each step. Sales also depend on your product, price, area and effort, so no course can promise income."
   ],
   ["Do I need money for advertising?", "No. Most exercises are free. The ads lesson teaches you to plan first, and to spend only what you can afford to lose."],
   ["Do I need a computer?", "A smartphone is enough for most of it. A computer helps with sheets."],
   ["How hard are the quizzes?", "Each lesson asks 8 practical questions and you need 7 right. You can try again as often as you like."],
   ["Will it stay up to date?", "It was written in January 2027. Apps, prices and rules change often, so check the official help pages."],
   [
    "Is this a Google or Meta certificate?",
    "No. It is a course certificate from Aadhirai Innovations. This course is not connected with Google, Meta or any platform named in it."
   ]
  ],
  homeTitle: "Digital Marketing and CRM: run it yourself",
  homeLine: "Customers, content, WhatsApp, ads, numbers, CRM and selling, with a practical exercise in every lesson.",
  hours: "About 4 hours, plus your exercises",
  level: "Beginner"
 }
};
