"""Listens to every recorded screen line on this computer (free, needs: pip install openai-whisper, ffmpeg) and removes
lines that were cut in the wrong place, so the device's voice reads them instead.   python tools/voices_verify.py <course> <lang> [apply]
Works for about a minute at a time: run it until no recordings are left, then once with "apply" to remove."""
import sys, os, re, time, json, difflib, subprocess, glob, unicodedata
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); cid, lang = sys.argv[1:3]; how = sys.argv[3] if len(sys.argv) > 3 else ''; LIMIT = 75
V = os.path.join(ROOT, 'public', 'media', 'voice', cid, lang); C = os.path.join(ROOT, 'content', 'courses', cid); P = os.path.join(V, 'screens.json')
S = json.load(open(P, encoding='utf-8'))
def apply():
    drop = [h for f in glob.glob(os.path.join(C, f'lines.bad.{lang}.*.json')) for h in json.load(open(f))]
    for h in drop: S['lines'].pop(h, None)
    json.dump(S, open(P, 'w', encoding='utf-8'), separators=(',', ':')); [os.remove(f) for f in glob.glob(os.path.join(C, f'lines.bad.{lang}.*.json'))]
    print(lang, 'removed', len(drop), 'lines,', len(S['lines']), 'kept')
if how == 'apply': apply(); sys.exit()
import whisper, torch
torch.set_num_threads(4); model = whisper.load_model('base' if lang == 'en' else 'small')
text = {h: s for g in json.load(open(os.path.join(C, f'lines.{lang}.json'), encoding='utf-8')).values() for h, s in g}
norm = lambda s: ''.join(c for c in s.lower() if unicodedata.category(c)[0] in 'LMN'); like = lambda a, b: difflib.SequenceMatcher(None, norm(a), norm(b), autojunk=False).ratio()
files = {}
for h, (f, a, n) in S['lines'].items():
    if h in text: files.setdefault(f, []).append((a, n, h))
DONE = os.path.join(C, f'lines.heard.{lang}.json'); heard = json.load(open(DONE, encoding='utf-8')) if os.path.exists(DONE) else {}
t0 = time.time()
for f in sorted(files):   # each recording is heard once; progress is kept, so it can stop and go on
    key = f + ':' + str(os.path.getsize(os.path.join(V, f)))
    if key in heard: continue
    if time.time() - t0 > LIMIT: break
    r = model.transcribe(os.path.join(V, f), language=lang, fp16=False, word_timestamps=True, condition_on_previous_text=False, temperature=0)
    heard[key] = [[w['word'], round((w['start'] + w['end']) / 2, 2)] for g in r['segments'] for w in g.get('words', [])]
    json.dump(heard, open(DONE, 'w', encoding='utf-8'), ensure_ascii=False)
left = [f for f in files if f + ':' + str(os.path.getsize(os.path.join(V, f))) not in heard]
bad, seen = [], 0
for f, ls in files.items():
    if f in left: continue
    ls.sort(); words = heard[f + ':' + str(os.path.getsize(os.path.join(V, f)))]
    for k, (a, n, h) in enumerate(ls):
        got = ''.join(w for w, t in words if a - .05 <= t <= a + n + .05)
        own = like(text[h], got); near = max([like(text[x[2]], got) for x in ls[max(0, k - 2):k] + ls[k + 1:k + 3]] or [0]); size = (len(norm(got)) + 3) / (len(norm(text[h])) + 3); seen += 1
        if near > own or size > 1.6 or size < .55 or own < (.7 if lang == 'en' else .45): bad.append(h)
json.dump(bad, open(os.path.join(C, f'lines.bad.{lang}.1.json'), 'w')); print(lang, 'heard', seen, 'doubtful', len(bad), 'recordings left:', len(left), flush=True)
