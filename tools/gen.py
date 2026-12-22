import sys, json, base64, urllib.request, os, wave, time
KEY = [l.split('=',1)[1].strip() for l in open(os.path.join(sys.argv[1], '.env')) if l.startswith('GEMINI_API_KEY=')][0]
def call(model, body):
    req = urllib.request.Request(f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent",
        data=json.dumps(body).encode(), headers={'Content-Type':'application/json','x-goog-api-key':KEY})
    for attempt in range(3):
        try:
            with urllib.request.urlopen(req, timeout=180) as r: return json.load(r)
        except urllib.error.HTTPError as e:
            msg = e.read().decode()[:3000]
            if e.code in (429, 500, 503) and attempt < 2: time.sleep(8); continue
            raise RuntimeError(f"{e.code} {msg}")
def image(prompt, out, model='gemini-3.1-flash-image'):
    d = call(model, {"contents":[{"parts":[{"text":prompt}]}],
        "generationConfig":{"responseModalities":["IMAGE"],"imageConfig":{"aspectRatio":"16:9"}}})
    for p in d['candidates'][0]['content']['parts']:
        if 'inlineData' in p:
            open(out,'wb').write(base64.b64decode(p['inlineData']['data'])); return p['inlineData'].get('mimeType')
    raise RuntimeError('no image: ' + json.dumps(d)[:300])
def speech(text, out, voice='Sulafat', model='gemini-3.8-flash-tts'):
    d = call(model, {"contents":[{"parts":[{"text":text}]}],
        "generationConfig":{"responseModalities":["AUDIO"],"speechConfig":{"voiceConfig":{"prebuiltVoiceConfig":{"voiceName":voice}}}}})
    p = d['candidates'][0]['content']['parts'][0]['inlineData']
    pcm = base64.b64decode(p['data'])
    with wave.open(out,'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000); w.writeframes(pcm)
    return p.get('mimeType')
if __name__ == '__main__':
    kind, out, text = sys.argv[2], sys.argv[3], sys.argv[4]
    print(image(text, out) if kind == 'image' else speech(text, out, *(sys.argv[5:6] or [])))
