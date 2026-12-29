#!/usr/bin/env python3
"""Vertont einen Modulfilm (modulfilm.js) und schreibt film/<name>_daten.js.
Texte: tools/film/<name>.json (Szenen mit titel/text/items in acht Sprachen).
Ton:   audio/film/<name>/<sprache>_<szene>.mp3
Braucht pip install piper-tts, ffmpeg und die entpackten Piper-Stimmen aus
https://github.com/k2-fsa/sherpa-onnx/releases/tag/tts-models
Aufruf im Repo-Ordner:  python3 tools/film/bauen.py lf2m15 <Ordner mit den Stimmen>"""
import json, pathlib, subprocess, sys, tempfile, wave
from piper import PiperVoice, SynthesisConfig

R = pathlib.Path(__file__).resolve().parent.parent.parent
STIMMEN = {'de': 'de_DE-thorsten-high', 'vi': 'vi_VN-vais1000-medium', 'ar': 'ar_JO-kareem-medium',
           'tr': 'tr_TR-dfki-medium', 'es': 'es_ES-davefx-medium', 'pt': 'pt_PT-tugao-medium',
           'uk': 'uk_UA-ukrainian_tts-medium', 'ru': 'ru_RU-irina-medium'}
name, ordner = sys.argv[1], pathlib.Path(sys.argv[2])
szenen = json.loads((R / 'tools' / 'film' / f'{name}.json').read_text(encoding='utf-8'))
ziel = R / 'audio' / 'film' / name
ziel.mkdir(parents=True, exist_ok=True)
dauern = [{} for _ in szenen]
with tempfile.TemporaryDirectory() as tmp:
    wav = str(pathlib.Path(tmp) / 'a.wav')
    for sprache, stimme_name in STIMMEN.items():
        modell = next((ordner / f'vits-piper-{stimme_name}').glob('*.onnx'))
        stimme = PiperVoice.load(str(modell), config_path=str(modell) + '.json')
        for i, s in enumerate(szenen):
            with wave.open(wav, 'wb') as w:
                # die ukrainische Stimme kennt nur Kleinbuchstaben
                text = s['text'][sprache].lower() if sprache == 'uk' else s['text'][sprache]
                stimme.synthesize_wav(text, w, syn_config=SynthesisConfig(length_scale=1.12))
            mp3 = ziel / f'{sprache}_{i}.mp3'
            subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', wav, '-ac', '1', '-b:a', '40k', str(mp3)], check=True)
            with wave.open(wav) as w:
                dauern[i][sprache] = round(w.getnframes() / w.getframerate(), 2)
        print(sprache, 'fertig', flush=True)
# Eine Szene dauert so lange wie ihre längste Sprachfassung: so bleiben alle Handys beim selben Bild.
for s, d in zip(szenen, dauern):
    s['dauer'] = round(max(d.values()) + 1.2, 2)
(R / 'film').mkdir(exist_ok=True)
(R / 'film' / f'{name}_daten.js').write_text('/* erzeugt von tools/film/bauen.py */\nwindow.FILM=' +
    json.dumps({'name': name, 'szenen': szenen}, ensure_ascii=False, separators=(',', ':')) + ';\n', encoding='utf-8')
print('Spieldauer', round(sum(s['dauer'] for s in szenen)), 's')
