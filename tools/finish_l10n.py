"""After translate.py: point the translated copies at their own language and check they parse."""
import sys, os, subprocess
root, lang = sys.argv[1], sys.argv[2]
FIXES = {
    'hi': [('तमिल या अंग्रेजी में कुछ भी पूछें', 'हिंदी या अंग्रेज़ी में कुछ भी पूछें'), ('घोषणाएं तमिल या अंग्रेजी में', 'घोषणाएं हिंदी या अंग्रेज़ी में'),
           ('तमिल लेसन', 'हिंदी लेसन'), ('80 शब्दों के अंदर। तमिल और अंग्रेजी में।', '80 शब्दों के अंदर। हिंदी और अंग्रेज़ी में।'),
           ('और तमिल या अंग्रेजी में पूछें', 'और हिंदी या अंग्रेज़ी में पूछें'), ('वही मैसेज तमिल में कई गुना महंगा', 'वही मैसेज हिंदी में कई गुना महंगा')],
    'zh': [('2023-ல்，', '2023年，'), ('"வணக்கம்" 可能会变成多个 Token。同样的信息在泰米尔语中可能更贵。', '"你好" 可能会变成多个 Token。同样的信息用中文可能更贵。'),
           ('支持泰米尔语或英语', '支持中文或英语'), ('泰米尔语课程', '中文课程'), ('"80字以内。用泰米尔语和英语。', '"80字以内。用中文和英语。'),
           ('然后用泰米尔语或英语要求它写', '然后用中文或英语要求它写'), ('也用泰米尔语写。', '也用中文写。'),
           ('Role = 角色, Task = 任务, Limits = 限制', '角色、任务、限制'), ('Role = 角色', '角色'), ('Task = 任务', '任务'), ('Limits = 限制', '限制')],
}
js = os.path.join(root, 'public', 'js')
for f, pairs in [(f'{lang}.js', [("GM.lang?.() !== 'ta'", f"GM.lang?.() !== '{lang}'"), ("// Tamil content. Applied only when the course language is Tamil.", f"// {lang} content (machine-translated from the Tamil version). Applied only when the course language is {lang}.")]),
                 (f'{lang}-deep.js', [("GM.lang?.() !== 'ta'", f"GM.lang?.() !== '{lang}'")]),
                 (f'l10n-{lang}.js', [("'@@'", f"'{lang}'")])]:
    p = os.path.join(js, f); s = open(p, encoding='utf-8').read()
    for a, b in pairs:
        if a not in s and b in s: continue          # already done
        if a not in s: raise SystemExit(f'{f}: missing {a!r}')
        s = s.replace(a, b)
    for a, b in FIXES.get(lang, []):                # lines that tell the learner to use Tamil: use their language
        if a in s: s = s.replace(a, b)
    open(p, 'w', encoding='utf-8').write(s)
    subprocess.run(['node', '--check', p], check=True)
    print('ok', f)
