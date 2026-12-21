#!/usr/bin/env python3
"""Vertont die deutschen Texte der Kranich-Häppchen mit der Piper-Stimme "Thorsten" (CC0).
Ergebnis: audio/snacks/<kennung>.mp3 und snacks/<fach>_audio.js (Text -> Kennung);
für die LF2-Lern-Apps (kranich_kit.js) zusätzlich snacks_audio.js. Vorhandene Dateien bleiben.
Braucht:  pip install piper-tts  und ffmpeg. Stimme (entpackt) aus
  https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/vits-piper-de_DE-thorsten-high.tar.bz2
Aufruf im Repo-Ordner:  python3 tools/snacks/vertonen.py <Ordner der Stimme>   (nach bauen.py)"""
import hashlib, json, pathlib, re, subprocess, sys, tempfile, wave
from piper import PiperVoice, SynthesisConfig

R = pathlib.Path(__file__).resolve().parent.parent.parent
ZIEL = R / 'audio' / 'snacks'
JS = r"""
const fs=require('fs'),vm=require('vm'),out={};
const src=fs.readFileSync('snacks.js','utf8');
/* Oberflächentexte, die als Sprechblase erscheinen */
const ui=[...src.matchAll(/^ (hallo|tipp|richtig|falsch|nochmal|kunde|eigen|vergleich|nochEinmal|fertig|situation):txt\('([^¦]*)¦/gm)].map(m=>m[2]);
for(const f of fs.readdirSync('snacks').filter(f=>f.endsWith('_daten.js'))){
 const window={};vm.runInNewContext(fs.readFileSync('snacks/'+f,'utf8'),{window});
 const set=new Set(ui);
 for(const m of Object.values(window.SNACK.M)){
  m.info.forEach(i=>{set.add(i.t.de);set.add(i.d.de);});
  [...m.fragen,...(m.sit||[])].forEach(q=>{set.add(q.q.de);set.add(q.e.de);set.add(q.o[q.r].de);if(q.s)set.add(q.s.de);});
  if(m.dia){set.add(m.dia.k.de);m.dia.a.forEach(a=>set.add(a.r.de));}
 }
 set.delete('');out[window.SNACK.fach]=[...set];
}
/* LF2-Lern-Apps (kranich_kit.js): Zuordnung in snacks_audio.js */
const kit=new Set(ui.concat('So klingt das'));
for(const f of ['LF2_Klausurtrainer_Daten.js','LF2_Snacks_Daten.js'])vm.runInThisContext('(function(){'+fs.readFileSync(f,'utf8').replace(/^/,'var window=globalThis;')+'})()');
const {TERMS,MC,PH}=globalThis.KV_DATA,{DIA}=globalThis.SNACK;
TERMS.forEach(t=>{kit.add(t.t.de);kit.add(t.d.de);});PH.forEach(p=>kit.add(p.ex.de));
MC.forEach(q=>{kit.add(q.q.de);kit.add(q.e.de);kit.add(q.o[q.r].de);});
Object.values(DIA).forEach(d=>{kit.add(d.k.de);d.a.forEach(a=>{kit.add(a.t.de);kit.add(a.r.de);});});
kit.delete('');out.kit=[...kit];
process.stdout.write(JSON.stringify(out));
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
    faecher = json.loads(subprocess.check_output(['node', '-e', JS], cwd=R))
    ZIEL.mkdir(parents=True, exist_ok=True)
    kennung = lambda t: hashlib.sha1(sprechbar(t).encode()).hexdigest()[:12]
    offen = {kennung(t): sprechbar(t) for texte in faecher.values() for t in texte}
    neu = [(k, t) for k, t in offen.items() if not (ZIEL / f'{k}.mp3').exists()]
    print(len(offen), 'Aufnahmen,', len(neu), 'neu', flush=True)
    with tempfile.TemporaryDirectory() as tmp:
        wav = str(pathlib.Path(tmp) / 'a.wav')
        for i, (k, t) in enumerate(neu):
            with wave.open(wav, 'wb') as w:
                stimme.synthesize_wav(t, w, syn_config=SynthesisConfig(length_scale=1.15))
            subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', wav, '-ac', '1', '-b:a', '32k', str(ZIEL / f'{k}.mp3')], check=True)
            if i % 500 == 0: print(i, flush=True)
    for alt in ZIEL.glob('*.mp3'):
        if alt.stem not in offen:
            alt.unlink()
    for fach, texte in faecher.items():
        ziel = R / 'snacks_audio.js' if fach == 'kit' else R / 'snacks' / f'{fach}_audio.js'
        ziel.write_text('/* erzeugt von tools/snacks/vertonen.py */\nwindow.SNACK_AUDIO=' + json.dumps({t: kennung(t) for t in texte}, ensure_ascii=False, separators=(',', ':')) + ';\n', encoding='utf-8')
    print('fertig')

main()
