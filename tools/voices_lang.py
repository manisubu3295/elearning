import sys, json, os, subprocess, re, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import gen
root = sys.argv[1]; lang = sys.argv[2]; vdir = os.path.join(root, 'public', 'media', 'voice', lang)
lines = json.load(open(os.path.join(vdir, 'narration.json'), encoding='utf-8'))
tpath = os.path.join(vdir, 'timings.json')
timings = json.load(open(tpath)) if os.path.exists(tpath) else {}
STYLE = {'ta': 'Read the following Tamil text aloud as a calm, warm documentary narrator. Use natural, clear Tamil pronunciation as spoken in Tamil Nadu, unhurried and friendly, with a short pause between paragraphs. Say English words such as AI, ChatGPT and Gemini the way Tamil speakers normally say them:\n\n', 'hi': 'Read the following Hindi text aloud as a calm, warm documentary narrator. Use natural, clear standard Hindi pronunciation, unhurried and friendly, with a short pause between paragraphs. Say English words such as AI, ChatGPT and Gemini the way Hindi speakers normally say them:\n\n', 'zh': 'Read the following Mandarin Chinese text aloud as a calm, warm documentary narrator. Use clear standard Mandarin (Putonghua), unhurried and friendly, with a short pause between paragraphs. Say English words such as AI, ChatGPT and Gemini naturally:\n\n'}[sys.argv[2]]
# Send only the lesson text: some speech models read a style instruction aloud as part of the narration.
only = sys.argv[3:]
# Free-tier keys get a few requests per model per day, so rotate through the speech models.
TTS = ['gemini-3.8-flash-tts', 'gemini-3.1-flash-tts-preview', 'gemini-2.5-flash-preview-tts', 'gemini-2.5-pro-preview-tts', 'gemini-3.8-flash-lite-tts']
out_of_quota = set()
for key, ls in lines.items():
    if only and key not in only: continue
    out = os.path.join(vdir, f'{key}.m4a')
    if os.path.exists(out) and key in timings: continue
    wav = os.path.join(vdir, f'{key}.wav')
    ok = False
    for attempt in range(8):
        live = [m for m in TTS if m not in out_of_quota]
        if not live: print('every voice model is out of quota for today; run again tomorrow', flush=True); raise SystemExit(1)
        m = live[0]
        try: gen.speech('\n\n'.join(ls), wav, voice='Sulafat', model=m); ok = True; break
        except Exception as e:
            if 'PerDay' in str(e) or str(e).startswith('404'): out_of_quota.add(m); print(key, 'out of quota:', m, flush=True); continue
            print(key, 'retry', m, str(e)[:120], flush=True); time.sleep(40)
    if not ok: continue
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i',wav,'-af','loudnorm=I=-18:TP=-2','-c:a','aac','-b:a','64k','-ac','1',out], check=True)
    dur = float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',out],capture_output=True,text=True).stdout)
    log = subprocess.run(['ffmpeg','-i',wav,'-af','silencedetect=n=-32dB:d=0.3','-f','null','-'],capture_output=True,text=True).stderr
    sil = [(float(a)+float(b))/2 for a,b in zip(re.findall(r'silence_start: ([\d.]+)',log), re.findall(r'silence_end: ([\d.]+)',log))]
    total = sum(len(l) for l in ls); acc = 0; starts = [0.0]
    for l in ls[:-1]:
        acc += len(l); guess = dur * acc / total
        snap = min(sil, key=lambda s: abs(s-guess)) if sil else guess
        starts.append(round(snap if abs(snap-guess) < 3 else guess, 2))
    timings[key] = {'duration': round(dur,2), 'starts': starts}
    json.dump(timings, open(tpath,'w'), indent=1)
    os.remove(wav)
    print('OK', key, round(dur,1), 's', flush=True)
    time.sleep(6)
