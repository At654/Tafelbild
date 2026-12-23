"""Deutsche Texte mit der Piper-Stimme "Thorsten" (CC0) vertonen; Aufnahmen liegen in ton/.
Neue Texte brauchen den Stimmordner (Bezug siehe tools/snacks/vertonen.py)."""
import base64, hashlib, pathlib, re, subprocess, tempfile, wave

ZIEL = pathlib.Path(__file__).resolve().parent / "ton"

def sprechbar(t):
    t = re.sub(r"<[^>]+>|\((?:Lehrbuch|Arbeitsheft)[^)]*\)", "", t)
    for alt, neu in (("z. B.", "zum Beispiel"), ("€", " Euro"), ("/", " oder "), (" – ", ", "), ("…", "."), ("girocard", "Giro-Card")):
        t = t.replace(alt, neu)
    return re.sub(r"\s+", " ", re.sub("[„“”‚‘«»()]", "", t)).strip()

def vertonen(texte, stimme_ordner):
    ZIEL.mkdir(exist_ok=True)
    stimme, ergebnis = None, {}
    for t in dict.fromkeys(texte):
        ziel = ZIEL / (hashlib.sha1(sprechbar(t).encode()).hexdigest()[:12] + ".mp3")
        if not ziel.exists():
            from piper import PiperVoice, SynthesisConfig
            if stimme is None:
                modell = next(pathlib.Path(stimme_ordner).glob("*.onnx"))
                stimme = PiperVoice.load(str(modell), config_path=str(modell) + ".json")
            with tempfile.TemporaryDirectory() as tmp:
                roh = str(pathlib.Path(tmp) / "a.wav")
                with wave.open(roh, "wb") as w:
                    stimme.synthesize_wav(sprechbar(t), w, syn_config=SynthesisConfig(length_scale=1.15))
                subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", roh, "-ac", "1", "-b:a", "40k", str(ziel)], check=True)
        ergebnis[t] = "data:audio/mpeg;base64," + base64.b64encode(ziel.read_bytes()).decode()
    return ergebnis
