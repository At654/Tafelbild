#!/usr/bin/env python3
"""LF 1 – Selbsttests M1–M13: Sprachen AR, TR (alle Module) sowie ES, PT, RU (M1–M6, M13) ergänzen.
Quelle: uebersetzungen.json (Deutsch -> ar/tr/es/pt/ru). Idempotent: schon vorhandene Sprachen bleiben unangetastet.
Ergänzt TR (Texte), UI (Oberfläche), LANGS (Sprachleiste) und window.PRUEFUNG (Teil 4)
und setzt dir="auto" an die Übersetzungsfelder (Arabisch läuft von rechts nach links).
Aufruf: python3 tools/lf1-sprachen/bauen.py"""
import re, json, os
HIER = os.path.dirname(os.path.abspath(__file__))
R = os.path.normpath(os.path.join(HIER, "..", "..")) + "/"
Ü = json.load(open(os.path.join(HIER, "uebersetzungen.json"), encoding="utf-8"))
# Modulspezifische Ausnahmen (Wort steht dort in einem anderen Satzbau): (Modul, Deutsch) -> {Sprache: Text}
AUSNAHME = {
    (7, "Hersteller"): {"tr": "üretici"},
    (7, "Verbraucher"): {"tr": "tüketici"},
    (7, "nichts"): {"ar": "شيئًا"},
}
REIHE = ["ar", "vi", "tr", "es", "pt", "ru", "uk", "ti"]
LANG = {"ar": {"c": "ar", "n": "العربية", "f": "🇸🇦"}, "tr": {"c": "tr", "n": "Türkçe", "f": "🇹🇷"},
        "es": {"c": "es", "n": "Español", "f": "🇪🇸"}, "pt": {"c": "pt", "n": "Português", "f": "🇵🇹"},
        "ru": {"c": "ru", "n": "Русский", "f": "🇷🇺"}}
ZIEL = ["ar", "tr", "es", "pt", "ru"]

def get(s, name, ende):
    m = re.search(r'(var ' + name + r' = )(.*?)' + ende, s, re.S)
    return m, json.loads(m.group(2))

def uebers(n, de, l):
    if (n, de) in AUSNAHME and l in AUSNAHME[(n, de)]:
        return AUSNAHME[(n, de)][l]
    if de not in Ü or l not in Ü[de]:
        raise KeyError("Keine %s-Übersetzung (M%d): %s" % (l, n, de))
    return Ü[de][l]

def ersetze(s, m, wert, praefix, ende):
    neu = praefix + json.dumps(wert, ensure_ascii=False) + ende
    return s[:m.start()] + neu + s[m.end():]

for n in range(1, 14):
    p = R + "LF1_M_%d_Selbsttest_mehrsprachig.html" % n
    s = open(p, encoding="utf-8").read()
    m, D = get(s, "D", r';\n'); TRm, TR = get(s, "TR", r';\n'); UIm, UI = get(s, "UI", r';\n'); LGm, LANGS = get(s, "LANGS", r';\n')
    fehlt = [l for l in ZIEL if l not in TR]
    if not fehlt:
        print("M%d: nichts zu tun" % n); continue
    # --- Texte (IDs -> Deutsch) ---
    de = {D["id_title"]: D["title"], D["id_text"]: "___".join(D["text"])}
    for q in D["mc"]:
        for i, idd in enumerate(q["id"]):
            de[idd] = q["f"] if i == 0 else q["o"][i - 1]
    for z in D["z"]:
        de[z["id"][0]] = z["b"]; de[z["id"][1]] = z["e"]
    for w, idd in zip(D["speicher"], D["id_w"]):
        de[idd] = w
    for l in fehlt:
        TR[l] = {idd: uebers(n, t, l) for idd, t in de.items()}
        for k in UI:
            if l not in UI[k]:
                UI[k][l] = uebers(n, UI[k]["de"], l)
        if not any(x["c"] == l for x in LANGS):
            LANGS.append(LANG[l])
    LANGS.sort(key=lambda x: REIHE.index(x["c"]) if x["c"] in REIHE else 99)
    # --- Teil 4 (Prüfungstraining) ---
    pm = re.search(r'window\.PRUEFUNG=(.*?);?</script>', s, re.S)
    P = json.loads(pm.group(1))
    for q in P["aufgaben"]:
        felder = set()
        for l, t in q.get("tr", {}).items():
            felder |= set(t)
        for l in fehlt:
            t = {}
            for f in ("situation", "f", "e"):
                if f in felder and q.get(f):
                    t[f] = uebers(n, q[f], l)
            for f in ("o", "schritte"):
                if f in felder and q.get(f):
                    t[f] = [uebers(n, x, l) for x in q[f]]
            q.setdefault("tr", {})[l] = t
    # --- zurückschreiben (von hinten nach vorn, damit die Positionen stimmen) ---
    ersetzungen = [(pm.start(1), pm.end(1), json.dumps(P, ensure_ascii=False)),
                   (LGm.start(2), LGm.end(2), json.dumps(LANGS, ensure_ascii=False)),
                   (UIm.start(2), UIm.end(2), json.dumps(UI, ensure_ascii=False)),
                   (TRm.start(2), TRm.end(2), json.dumps(TR, ensure_ascii=False))]
    for a, b, neu in sorted(ersetzungen, reverse=True):
        s = s[:a] + neu + s[b:]
    # --- Schreibrichtung: arabische Übersetzungen laufen von rechts nach links ---
    s = s.replace('\'<span class="trl"', '\'<span dir="auto" class="trl"').replace('\'<div class="trl"', '\'<div dir="auto" class="trl"')
    open(p, "w", encoding="utf-8").write(s)
    print("M%d: ergänzt %s" % (n, ", ".join(fehlt)))
