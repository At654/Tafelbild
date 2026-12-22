#!/usr/bin/env python3
"""Vertont "LF 2 in Ruhe lernen" mit der Piper-Stimme Thorsten.
Aufruf im Repo-Ordner:  python3 tools/inruhe/vertonen.py <Ordner der Stimme>  (siehe tools/snacks/vertonen.py)"""
import hashlib, json, pathlib, re, subprocess, sys, tempfile, wave
from piper import PiperVoice, SynthesisConfig

R = pathlib.Path(__file__).resolve().parents[2]
APP = R / 'Modulübergreifend' / 'LF2_In_Ruhe'
ZIEL = APP / 'audio'
JS = """const window={};eval(require('fs').readFileSync('Modulübergreifend/LF2_In_Ruhe/LF2_In_Ruhe_Daten.js','utf8'));
const t=[];for(const s of window.INRUHE){t.push(s.merk,...s.s.map(x=>x[1]),...s.p,...s.w.map(w=>w[1]));}
t.push(...window.INRUHE_GESPRAECH.map(g=>g[2]));process.stdout.write(JSON.stringify([...new Set(t)]));"""

def sprechbar(t):
    for alt, neu in (('z. B.', 'zum Beispiel'), ('→', ', dann '), ('€', ' Euro'), (' – ', ', '), ('…', '.'), ('m)', 'Meter)')):
        t = t.replace(alt, neu)
    return re.sub(r'\s+', ' ', re.sub('[„“”‚‘«»()]', '', t)).strip()

modell = next(pathlib.Path(sys.argv[1]).glob('*.onnx'))
stimme = PiperVoice.load(str(modell), config_path=str(modell) + '.json')
texte = json.loads(subprocess.check_output(['node', '-e', JS], cwd=R))
ZIEL.mkdir(parents=True, exist_ok=True)
karte = {t: hashlib.sha1(sprechbar(t).encode()).hexdigest()[:12] for t in texte}
with tempfile.TemporaryDirectory() as tmp:
    wav = str(pathlib.Path(tmp) / 'a.wav')
    for t, k in karte.items():
        if (ZIEL / f'{k}.mp3').exists(): continue
        with wave.open(wav, 'wb') as w:
            stimme.synthesize_wav(sprechbar(t), w, syn_config=SynthesisConfig(length_scale=1.25))
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', wav, '-ac', '1', '-b:a', '32k', str(ZIEL / f'{k}.mp3')], check=True)
for alt in ZIEL.glob('*.mp3'):
    if alt.stem not in karte.values(): alt.unlink()
(APP / 'LF2_In_Ruhe_Audio.js').write_text('/* erzeugt von tools/inruhe/vertonen.py */\nwindow.INRUHE_AUDIO=' + json.dumps(karte, ensure_ascii=False, separators=(',', ':')) + ';\n', encoding='utf-8')
print(len(karte), 'Aufnahmen')
