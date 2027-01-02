# The course template (locked)

Every new course uses this template. The owner locked it on 25 December 2026: same format as The Guessing Machine, plus audio on every screen. **A new course is a new folder of words, not new code.**

Do not change these files for one course. A change affects every course, needs the owner's yes, and is recorded with `node tools/check_course.cjs --relock`:
`content/templates/*.html`, `public/js/template.js`, `public/js/listen.js`, `public/js/l10n-course.js`, `public/js/landing.js`, `public/css/template.css`.

(The Guessing Machine itself came first and keeps its own content files. It shares the player, payments, certificate and Friend.)

## What a learner always gets

1. **Lessons in 5 steps**: Watch (film, about 40 seconds), Learn (points with examples, a story, a real case), Play (one game), Try with AI (live practice), Quiz (5 questions from the bank, 4 to pass; a course may set `"quiz": {"size": 10, "need": 9}` in `course.json`, as the Java courses do).
2. **Three stages**, 10 or so lessons, and short checklist chapters without a quiz.
3. Ready prompts, a notebook, a final project in three parts, a certificate that anyone can verify, and Friend.
4. **Two free lessons.** One payment opens every course for one year (owner, 2 January 2027). The regular price is ₹1999, with a limited-time offer of ₹99 until `OFFER_ENDS` (see `.env.example`). Course words say ₹99; the server shows ₹1999 after the offer. The server also writes what the payment buys (`BUYS` in `server.js`), so a course never needs its own price or bundle.
5. **Audio on every screen**: a Listen button on every page, window and language; it first says what the screen is, then reads it. On the first visit it asks whether to read every screen.

## Writing rules

- Very simple, short words. Tell stories. Picture first, few words. Write for a phone.
- Must work for a person over 60 who is not technical, and for a person in their first job.
- Every ready prompt is Role, Task, Limits. "Do not guess" is added by the player.
- No long dashes, no hype, no fear, never blame the learner. Check every fact and case against a source.
- English and Tamil always. Chinese (`zh`) and Malay (`ms`) are ready in the player: add `zh.js` / `ms.js`, the quiz words, and the code in `langs`. Any other language also needs its words in `l10n-course.js`, `template.js`, `listen.js`, `quiz.js` and `play.js`. Only offer a language that is complete.
- Chinese has no spaces: `final.fields[].min` counts characters there, words elsewhere.
- Narration voice: `Sulafat`. Calm and neutral.

## Files: `content/courses/<id>/`

| File | Holds |
|---|---|
| `course.json` | id, code (certificate letters), slug (landing address), access (`own` = its own ₹99, `shared` = included with the course named in `with`, or with the AI course), category (`ai`, `devops`, `java`, `business`, `college`: the heading on the home page), bundle (only on a course that others share: the name on the receipt), topic, friendRules, langs, free, path, minutes, clips, trailerClips, heroClip |
| `en.js` | All English words, and all prompts |
| `ta.js` | The same shape in Tamil. Prompts stay in English: only their titles (`kitT`, `packT`) are translated |
| `quiz-bank.json` | `m1`..: 8 or more questions, `{id, a, en:{q, opts[3], why}, ta:{…}}`. **Not in Git: it holds the answers. Copy it to the server by hand.** |

`content/courses/scam-safety/` is the example to copy.

**Film pictures** (`frames[].v`): `['emo', x]`, `['big', text]`, `['chat', [[who, text, class]]]`, `['cards', [[title, body, class]]]`. Films have 5 frames.
**Games** (`play.k`): `sort` (choose a side), `call` (a pretend phone call), `spot` (find the warning signs), `order` (put steps in order), `flip` (turn the card).
**AI practice** (`lab.k`): `ask` (paste or type, get an answer), `role` (role play with a coach at the end).
**Audio description**: `see` in each lesson says what the film shows; `audio` has one sentence for each kind of screen.

## Making a course

1. Copy `content/courses/scam-safety/` to a new folder and rewrite the words. Pick clips from `public/media/video/`.
2. Add `/<slug>` to `public/sitemap.xml` and a paragraph to `public/llms.txt`.
3. `npm run check-course <id>`: the content matches the template.
4. `npm run check-screens <id>`: opens every screen, on computer and phone, in each language. All text is read aloud, nothing is cut off, no errors.
5. Record the voice, for each language: `node tools/course_lines.mjs <id> <lang>` then `python tools/voices_course.py <id> <lang>`. Needs `GEMINI_API_KEY` and ffmpeg. **This is paid use of the same Gemini project as the live AI practice: if it reaches the monthly spending cap, AI stops for all learners.** Check the cap first. Safe to run again: only new or changed parts are recorded. Then `python tools/voices_verify.py <id> <lang>` and the same with `apply`: it listens to every line on your own computer (free) and removes any that were cut wrongly. Anything not recorded is read by the device's own voice.
6. A native reader checks the Tamil. Then deploy, copy `quiz-bank.json` to the server, restart.
