import sys, json, os, subprocess, re, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import gen
root = sys.argv[1]; vdir = os.path.join(root, 'public', 'media', 'voice')
lines = json.load(open(os.path.join(vdir, 'narration.json'), encoding='utf-8'))
tpath = os.path.join(vdir, 'timings.json')
timings = json.load(open(tpath)) if os.path.exists(tpath) else {}
STYLE = 'Read this as a calm, warm documentary narrator with a refined, neutral international English accent, unhurried and elegant, with a clear pause between paragraphs:\n\n'
only = sys.argv[2:]
for key, ls in lines.items():
    if only and key not in only: continue
    out = os.path.join(vdir, f'{key}.m4a')
    if os.path.exists(out) and key in timings: continue
    wav = os.path.join(vdir, f'{key}.wav')
    for attempt in range(4):
        try: gen.speech(STYLE + '\n\n'.join(ls), wav, voice='Sulafat'); break
        except Exception as e:
            print(key, 'retry', str(e)[:120], flush=True); time.sleep(40)
    else: continue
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
