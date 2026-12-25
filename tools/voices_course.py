"""Records a template course's voice with Gemini speech, in parallel.
   python tools/voices_course.py <course> <lang> [films|screens|all] [--check]
Films  -> public/media/voice/<course>/<lang>/<lesson>.m4a + timings.json
Screens-> public/media/voice/<course>/<lang>/s-<lesson>-<n>.m4a + screens.json (line fingerprint -> file, start, length)
COSTS MONEY: it uses the same Gemini project as the live site's AI practice, so check the monthly spending cap first.
Run tools/course_lines.mjs first. Already recorded, unchanged parts are skipped, so it can be run again after a quota limit.
Lines whose place in the recording is not certain are left out: the device's voice reads those."""
import sys, os, re, json, time, base64, hashlib, subprocess, threading, urllib.request, urllib.error
from concurrent.futures import ThreadPoolExecutor
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
cid, lang = sys.argv[1:3]; what = next((a for a in sys.argv[3:] if not a.startswith('-')), 'all')
V = os.path.join(ROOT, 'public', 'media', 'voice', cid, lang); C = os.path.join(ROOT, 'content', 'courses', cid)
KEY = os.environ.get('GEMINI_API_KEY') or next((l.split('=', 1)[1].strip().strip('"\'') for l in open(os.path.join(ROOT, '.env'), encoding='utf-8') if l.startswith('GEMINI_API_KEY=')), '')
MODELS = ['gemini-3.8-flash-tts']   # one model only, so the voice stays the same from course to course
# Read before every part: makes the narrator sound like a person talking. The model does not speak a tag in square brackets.
STYLE = '[warmly, relaxed, like talking to a friend] '
out_of_quota, lock = set(), threading.Lock(); print_ = print
def print(*a): print_(*a, flush=True)
def speech(text):
    """Returns 24 kHz mono PCM. Moves to the next voice model when one has no requests left today."""
    for attempt in range(9):
        live = [m for m in MODELS if m not in out_of_quota]
        if not live: raise SystemExit('no quota')
        m = live[0]
        body = {'contents': [{'parts': [{'text': STYLE + text}]}], 'generationConfig': {'responseModalities': ['AUDIO'], 'speechConfig': {'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': 'Sulafat'}}}}}
        req = urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{m}:generateContent', json.dumps(body).encode(), {'Content-Type': 'application/json', 'x-goog-api-key': KEY})
        try:
            r = json.load(urllib.request.urlopen(req, timeout=280)); p = r['candidates'][0]['content']['parts'][0]['inlineData']
            pcm = base64.b64decode(p['data'])
            if pcm[:4] == b'RIFF': pcm = pcm[pcm.index(b'data') + 8:]
            return pcm, m
        except urllib.error.HTTPError as e:
            msg = e.read().decode('utf-8', 'replace')
            if 'spending cap' in msg:   # the live site's AI uses the same project: stop at once
                with lock: out_of_quota.update(MODELS)
                print('  the Gemini project reached its monthly spending cap: stopped'); raise SystemExit('cap')
            if e.code == 404 or (e.code == 429 and re.search('PerDay|per_day|limit: 0', msg)):
                with lock:
                    if m not in out_of_quota: out_of_quota.add(m); print('  no more requests today:', m)
                continue
            wait = float((re.search(r'"retryDelay": "([\d.]+)s', msg) or [0, 15])[1]); time.sleep(min(60, wait + 1))
        except (KeyError, IndexError, TimeoutError, OSError): time.sleep(4)
    raise RuntimeError('no audio after several tries')
def encode(pcm, out, rate):
    raw = out + '.pcm'; open(raw, 'wb').write(pcm)
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 's16le', '-ar', '24000', '-ac', '1', '-i', raw, '-af', 'loudnorm=I=-18:TP=-2', '-ar', '24000', '-c:a', 'aac', '-b:a', rate, '-movflags', '+faststart', out], check=True)
    log = subprocess.run(['ffmpeg', '-f', 's16le', '-ar', '24000', '-ac', '1', '-i', raw, '-af', 'silencedetect=n=-38dB:d=0.16', '-f', 'null', '-'], capture_output=True, text=True).stderr
    os.remove(raw); st = [float(x) for x in re.findall(r'silence_start: (-?[\d.]+)', log)]; en = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', log)]
    return len(pcm) / 48000, [(max(0, a), b) for a, b in zip(st, en)]
def align(lines, dur, sil):
    """Finds where each line starts: picks pauses so every line gets about the time its length needs."""
    w = [len(l) + 7 for l in lines]; n = len(lines)
    if n == 1: return [(0, dur)], [1.0]
    gaps = [g for g in sil if g[0] > .2 and g[1] < dur - .1]
    if len(gaps) < n - 1: return None, None
    speech_t = dur - sum(b - a for a, b in gaps); per = speech_t / sum(w); INF = 1e18
    pts = [(0, 0)] + gaps + [(dur, dur)]; m = len(pts)
    talk = [0.0]                                   # spoken time up to each pause
    for i in range(1, m): talk.append(talk[-1] + max(0, pts[i][0] - pts[i - 1][1]))
    longest = sorted((b - a for a, b in gaps), reverse=True)[:n - 1]; typical = max(.25, longest[len(longest) // 2])
    cost = [[INF] * m for _ in range(n + 1)]; back = [[0] * m for _ in range(n + 1)]; cost[0][0] = 0
    for k in range(1, n + 1):
        need = w[k - 1] * per
        for j in range(k, m - (n - k)):
            g = 0 if j == m - 1 else max(0, 1 - (pts[j][1] - pts[j][0]) / typical) * 1.6   # a short pause is less likely to be a line end
            for i in range(max(k - 1, j - 40), j):
                if cost[k - 1][i] >= INF: continue
                t = talk[j] - talk[i]; c = cost[k - 1][i] + ((t - need) ** 2) / (need * .35 + .25) + g
                if c < cost[k][j]: cost[k][j] = c; back[k][j] = i
    if cost[n][m - 1] >= INF: return None, None
    cut = [m - 1]
    for k in range(n, 0, -1): cut.append(back[k][cut[-1]])
    cut = cut[::-1]; spans, fit = [], []
    for k in range(n):
        a, b = pts[cut[k]][1], pts[cut[k + 1]][0]; spans.append((max(0, a - .06), min(dur, b + .1))); fit.append((talk[cut[k + 1]] - talk[cut[k]]) / (w[k] * per))
    return spans, fit
def load(p): return json.load(open(p, encoding='utf-8')) if os.path.exists(p) else {}
def store(p, d): open(p + '.tmp', 'w', encoding='utf-8').write(json.dumps(d, separators=(',', ':') if 'screens' in p else None, indent=None if 'screens' in p else 1)); os.replace(p + '.tmp', p)
mark = lambda ls: hashlib.sha1('\n'.join(ls).encode()).hexdigest()[:10]
def film(key, ls):
    spoken = [re.sub(r'\b1930\b', '1 9 3 0', l) for l in ls]; P = os.path.join(V, 'timings.json'); out = os.path.join(V, f'{key}.m4a')
    if os.path.exists(out) and load(P).get(key, {}).get('mark') == mark(ls): return
    pcm, m = speech('\n\n'.join(spoken)); dur, sil = encode(pcm, out, '64k'); spans, fit = align(spoken, dur, sil)
    if not spans: tot = sum(map(len, ls)); spans = [(dur * sum(map(len, ls[:i])) / tot, 0) for i in range(len(ls))]; fit = [0]
    with lock: T = load(P); T[key] = {'duration': round(dur, 2), 'starts': [round(a, 2) for a, _ in spans], 'mark': mark(ls)}; T[key]['starts'][0] = 0; store(P, T)
    print('film', key, round(dur), 's', m, 'fit', round(min(fit), 2), round(max(fit), 2))
def screens(name, items):
    P = os.path.join(V, 'screens.json'); out = os.path.join(V, f's-{name}.m4a'); ls = [t for _, t in items]
    if os.path.exists(out) and load(P).get('marks', {}).get(name) == mark(ls): return
    pcm, m = speech('\n\n'.join(t if re.search(r'[.!?:।…]$', t) else t + '.' for t in ls)); dur, sil = encode(pcm, out, '48k'); spans, fit = align(ls, dur, sil)
    keep = {}
    if spans:
        for i, (h, _) in enumerate(items):
            near = fit[max(0, i - 1):i + 2]   # a wrong cut always disturbs its neighbour too
            if all(.5 < f < 1.9 for f in near): keep[h] = [f's-{name}.m4a', round(spans[i][0], 2), round(spans[i][1] - spans[i][0], 2)]
    with lock: S = load(P); S.setdefault('lines', {}).update(keep); S['lines'] = {h: v for h, v in S['lines'].items() if v[0] != f's-{name}.m4a' or h in keep}; S.setdefault('marks', {})[name] = mark(ls); store(P, S)
    print('screen', name, round(dur), 's', m, f'{len(keep)}/{len(items)} lines placed')
jobs = []
if what in ('films', 'all'): jobs += [(film, k, v) for k, v in load(os.path.join(V, 'narration.json')).items()]
if what in ('screens', 'all'):
    for g, items in load(os.path.join(C, f'lines.{lang}.json')).items():
        part, size, n = [], 0, 1
        for it in items + [None]:
            if it is None or size + len(it[1]) > 1900:
                if part: jobs.append((screens, f'{g}-{n}', part)); n += 1
                part, size = [], 0
            if it: part.append(it); size += len(it[1])
def run(j):
    try: j[0](j[1], j[2])
    except SystemExit: return 'quota'
    except Exception as e: print('FAILED', j[1], str(e)[:160]); return 'fail'
with ThreadPoolExecutor(4) as ex: res = list(ex.map(run, jobs))
print(lang, what, 'parts:', len(jobs), 'failed:', res.count('fail'), 'left for later (quota):', res.count('quota'))
