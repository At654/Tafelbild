#!/usr/bin/env python3
"""Vertont die deutschen Texte der Kranich-Häppchen und LF2-Lern-Apps (kranich_kit.js) mit der Piper-Stimme "Thorsten" (CC0).
Ergebnis: audio/snacks/<kennung>.mp3 und snacks_audio.js (Text -> Kennung). Vorhandene Dateien bleiben.
Braucht:  pip install piper-tts  und ffmpeg. Stimme (entpackt) aus
  https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/vits-piper-de_DE-thorsten-high.tar.bz2
Aufruf im Repo-Ordner:  python3 tools/snacks/vertonen.py <Ordner der Stimme>   (nach bauen.py)"""
import hashlib, json, pathlib, re, subprocess, sys, tempfile, wave
from piper import PiperVoice, SynthesisConfig

R = pathlib.Path(__file__).resolve().parent.parent.parent
ZIEL = R / 'audio' / 'snacks'
JS = r"""
global.window=global;const fs=require('fs'),vm=require('vm'),out=new Set();
const src=fs.readFileSync('snacks.js','utf8');
/* Oberflächentexte, die als Sprechblase erscheinen */
for(const m of src.matchAll(/^ (hallo|tipp|richtig|falsch|nochmal|kunde|eigen|vergleich|nochEinmal|fertig):txt\('([^¦]*)¦/gm))out.add(m[2]);
out.add('So klingt das');
for(const lf of [1,2]){
 for(const f of ['_Klausurtrainer_Daten.js','_Snacks_Daten.js'])vm.runInThisContext('(function(){'+fs.readFileSync('LF'+lf+f,'utf8')+'})()');
 const {TERMS,MC,PH}=window.KV_DATA,{DIA}=window.SNACK;
 TERMS.forEach(t=>{out.add(t.t.de);out.add(t.d.de);});PH.forEach(p=>out.add(p.ex.de));
 MC.forEach(q=>{out.add(q.q.de);out.add(q.e.de);out.add(q.o[q.r].de);});
 Object.values(DIA).forEach(d=>{out.add(d.k.de);d.a.forEach(a=>{out.add(a.t.de);out.add(a.r.de);});});
}
process.stdout.write(JSON.stringify([...out]));
"""
def sprechbar(t):
    """Zeichen ersetzen, die die Stimme sonst falsch oder gar nicht liest."""
    for alt, neu in (('z. B.', 'zum Beispiel'), ('→', ', dann '), ('€', ' Euro'), ('%', ' Prozent'), (' – ', ', '), ('…', '.')):
        t = t.replace(alt, neu)
    return re.sub(r'\s+', ' ', re.sub('[„“”‚‘«»()]', '', t)).strip()

def main():
    ordner = pathlib.Path(sys.argv[1])
    modell = next(ordner.glob('*.onnx'))
    stimme = PiperVoice.load(str(modell), config_path=str(modell) + '.json')
    texte = json.loads(subprocess.check_output(['node', '-e', JS], cwd=R))
    ZIEL.mkdir(parents=True, exist_ok=True)
    karte = {}
    with tempfile.TemporaryDirectory() as tmp:
        wav = str(pathlib.Path(tmp) / 'a.wav')
        for t in texte:
            k = karte[t] = hashlib.sha1(sprechbar(t).encode()).hexdigest()[:12]
            mp3 = ZIEL / f'{k}.mp3'
            if mp3.exists():
                continue
            with wave.open(wav, 'wb') as w:
                stimme.synthesize_wav(sprechbar(t), w, syn_config=SynthesisConfig(length_scale=1.15))
            subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', wav, '-ac', '1', '-b:a', '40k', str(mp3)], check=True)
    for alt in ZIEL.glob('*.mp3'):
        if alt.stem not in karte.values():
            alt.unlink()
    (R / 'snacks_audio.js').write_text('/* erzeugt von tools/snacks/vertonen.py */\nwindow.SNACK_AUDIO=' + json.dumps(karte, ensure_ascii=False, separators=(',', ':')) + ';\n', encoding='utf-8')
    print(len(karte), 'Texte,', len(set(karte.values())), 'Dateien')

main()
