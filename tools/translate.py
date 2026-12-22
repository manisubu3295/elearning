"""Translate the Tamil text inside a JavaScript file (or a block of one) into Hindi or Chinese.

Every string literal that contains Tamil letters is sent to Gemini and replaced in place; the code
around it is left untouched. Template-literal ${...} expressions are protected as placeholders.

  python tools/translate.py <project root> <in.js> <out.js> <hi|zh>

Translations are cached in tools/.tcache-<lang>.json, so a re-run only sends new text.
"""
import sys, os, re, json, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import gen

root, src, dst, lang = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
# The key may be on Gemini's free tier (a small number of requests per model per day), so the work rotates
# through several models. gemini-3.5-flash-lite is left alone: the live course labs use it.
MODELS = ['gemini-3.8-flash', 'gemini-3.6-flash', 'gemini-3.5-flash', 'gemini-3.7-flash', 'gemini-flash-latest', 'gemini-3-flash-preview',
          'gemini-3.1-flash-lite', 'gemini-flash-lite-latest', 'gemini-3.1-pro-preview', 'gemini-pro-latest', 'gemini-2.5-pro']
EXH_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), '.exhausted.json')
TAMIL = re.compile(r'[\u0B80-\u0BFF]')
NAME = {'hi': 'Hindi (Devanagari script)', 'zh': 'Simplified Chinese'}[lang]
TERMS = {'hi': 'Role = भूमिका, Task = काम, Limits = सीमाएँ', 'zh': 'Role = 角色, Task = 任务, Limits = 限制'}[lang]
GUIDE = f"""You translate a beginner course called "The Guessing Machine" (how AI works and how to use it), made by Aadhirai Innovations for people who do not write code: college students, shop and business owners, office staff, parents.
Translate every item of the JSON array below from Tamil into {NAME}.
Rules:
- Simple, warm, everyday spoken {NAME}. Short sentences. Natural, not word-for-word.
- Keep these exactly as written, in Latin letters: AI, ChatGPT, Gemini, Claude, Google, OpenAI, WhatsApp, LinkedIn, Instagram, YouTube, UPI, Razorpay, Plus, Friend, GPT, LLM, SLM, GPU, token names in quotes.
- The prompt recipe: {TERMS}. Use these words every time.
- Keep placeholders like ⟦0⟧, markdown (**bold**), HTML tags, emoji, numbers, years, ₹ amounts and line breaks exactly.
- Do not add, drop or explain anything. If the text talks about the Tamil language or Tamil Nadu, keep it about Tamil.
- If an item is already not Tamil (a name, a code word), return it unchanged.
Return ONLY a JSON array of strings: the same number of items, in the same order."""

cache_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), f'.tcache-{lang}.json')
cache = json.load(open(cache_path, encoding='utf-8')) if os.path.exists(cache_path) else {}

text = open(src, encoding='utf-8').read()

# ---- find string literals (skipping comments) ----
lits = []  # (start, end, quote, inner)
i, n = 0, len(text)
while i < n:
    c = text[i]
    if c == '/' and i + 1 < n and text[i + 1] == '/':
        i = text.find('\n', i); i = n if i < 0 else i; continue
    if c == '/' and i + 1 < n and text[i + 1] == '*':
        i = text.find('*/', i + 2); i = n if i < 0 else i + 2; continue
    if c in '\'"`':
        j = i + 1; depth = 0
        while j < n:
            d = text[j]
            if d == '\\': j += 2; continue
            if c == '`' and d == '$' and j + 1 < n and text[j + 1] == '{':
                depth += 1; j += 2
                while j < n and depth:
                    if text[j] == '{': depth += 1
                    elif text[j] == '}': depth -= 1
                    j += 1
                continue
            if d == c: break
            if c != '`' and d == '\n': break
            j += 1
        lits.append((i, j + 1, c, text[i + 1:j]))
        i = j + 1; continue
    i += 1

def decode(q, s):
    return s.replace('\\\\', '\x00').replace('\\' + q, q).replace('\\n', '\n').replace('\x00', '\\')
def encode(q, s):
    s = s.replace('\\', '\\\\').replace(q, '\\' + q)
    return s.replace('\n', '\\n') if q != '`' else s

todo = []
for (a, b, q, inner) in lits:
    if not TAMIL.search(inner): continue
    holes = re.findall(r'\$\{[^}]*\}', inner) if q == '`' else []
    plain = inner
    for k, h in enumerate(holes): plain = plain.replace(h, f'⟦{k}⟧', 1)
    plain = decode(q, plain)
    todo.append((a, b, q, holes, plain))

need = [t[4] for t in todo if t[4] not in cache]
need = list(dict.fromkeys(need))
print(f'{os.path.basename(src)} -> {lang}: {len(todo)} Tamil strings, {len(need)} to translate', flush=True)

BATCH = 45
import threading
from concurrent.futures import ThreadPoolExecutor, as_completed
lock = threading.Lock()
def exhausted():
    try:
        e = json.load(open(EXH_PATH)); today = time.strftime('%Y-%m-%d')
        return {m for m, d in e.items() if d == today}
    except Exception: return set()
def mark_exhausted(m):
    with lock:
        try: e = json.load(open(EXH_PATH))
        except Exception: e = {}
        e[m] = time.strftime('%Y-%m-%d'); json.dump(e, open(EXH_PATH, 'w'))
def work(chunk):
    for attempt in range(12):
        live = [m for m in MODELS if m not in exhausted()]
        if not live: raise RuntimeError('every model is out of quota for today')
        m = live[attempt % min(3, len(live))]
        try:
            d = gen.call(m, {"contents": [{"parts": [{"text": GUIDE + "\n\n" + json.dumps(chunk, ensure_ascii=False)}]}],
                             "generationConfig": {"responseMimeType": "application/json", "temperature": 0.2}})
            out = json.loads(d['candidates'][0]['content']['parts'][0]['text'])
            if not isinstance(out, list) or len(out) != len(chunk): raise ValueError(f'got {len(out) if isinstance(out, list) else type(out)} items for {len(chunk)}')
            bad = [k for k, (x, y) in enumerate(zip(chunk, out)) if re.findall(r'⟦\d+⟧', x) != re.findall(r'⟦\d+⟧', y)]
            if bad: raise ValueError(f'placeholders changed in items {bad}')
            return chunk, out
        except Exception as e:
            msg = str(e)
            if 'PerDay' in msg or msg.startswith('404'): mark_exhausted(m); print('  out of quota:', m, flush=True); continue
            print('  retry', m, msg[:100], flush=True); time.sleep(20)
    raise RuntimeError('batch failed')
chunks = [need[s:s + BATCH] for s in range(0, len(need), BATCH)]
done, failed = 0, 0
with ThreadPoolExecutor(max_workers=3) as ex:
    for f in as_completed([ex.submit(work, c) for c in chunks]):
        try: chunk, out = f.result()
        except Exception as e: failed += 1; print('  batch failed:', e, flush=True); continue
        with lock:
            for x, y in zip(chunk, out): cache[x] = y
            json.dump(cache, open(cache_path, 'w', encoding='utf-8'), ensure_ascii=False)
        done += len(chunk); print(f'  {done}/{len(need)}', flush=True)
if failed: raise SystemExit(f'{failed} batches failed; run again later to finish (finished work is saved)')

# ---- rebuild the file ----
parts, last = [], 0
for (a, b, q, holes, plain) in todo:
    t = cache[plain]
    if TAMIL.search(t): print('  warning: Tamil left in', t[:60])
    body = encode(q, t)
    for k, h in enumerate(holes): body = body.replace(f'⟦{k}⟧', h)
    parts.append(text[last:a]); parts.append(q + body + q); last = b
parts.append(text[last:])
open(dst, 'w', encoding='utf-8').write(''.join(parts))
print('wrote', dst)
