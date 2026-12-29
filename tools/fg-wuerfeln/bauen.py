#!/usr/bin/env python3
"""Baut die Würfelrunde; die Fragen kommen aus dem Kartenziehen LF 1–10.
Übersetzungen: uebersetzungen/lfN_XX.txt, je Frage eine Zeile in Reihenfolge.
uk: "Frage ~ Lösungspunkt ~ …", andere Sprachen: "Lösungspunkt ~ …"."""
import json, pathlib
hier = pathlib.Path(__file__).resolve().parent
fg = hier.parents[1] / "materials" / "fachgespräch"
gem = hier.parent / "fg-gemeinsam"
quelle = (fg / "Fachgespraech_Kartenziehen_LF1-10.html").read_text(encoding="utf-8")
daten, _ = json.JSONDecoder().raw_decode(quelle, quelle.index("const DATA = ") + 13)
fehler, fehlt = [], []
for d in daten:
    for l in ["uk", "vi", "ar", "tr", "es", "pt", "ru"]:
        p = hier / "uebersetzungen" / f"lf{d['lf']}_{l}.txt"
        if not p.exists():
            fehlt.append(f"lf{d['lf']}_{l}"); continue
        zeilen = [z for z in p.read_text(encoding="utf-8").splitlines() if z.strip()]
        if len(zeilen) != len(d["q"]):
            fehler.append(f"{p.name}: {len(zeilen)} Zeilen statt {len(d['q'])}"); continue
        for i, (q, z) in enumerate(zip(d["q"], zeilen)):
            teile = z.split(" ~ ")
            if l == "uk":
                q["t"]["uk"] = teile.pop(0)
            if len(teile) != len(q["a"]):
                fehler.append(f"{p.name} Zeile {i+1}: {len(teile)} Punkte statt {len(q['a'])}")
            q.setdefault("as", {})[l] = teile
seite = (hier / "vorlage.html").read_text(encoding="utf-8")
seite = seite.replace("__CSS__", (gem / "stil.css").read_text(encoding="utf-8"))
seite = seite.replace("__JS__", (gem / "hilfe.js").read_text(encoding="utf-8"))
seite = seite.replace("__DATA__", json.dumps(daten, ensure_ascii=False).replace("</", "<\\/"))
(fg / "Fachgespraech_Wuerfeln_LF1-10.html").write_text(seite, encoding="utf-8")
print("Fehler:", fehler)
print("Fehlt:", len(fehlt), fehlt[:8])
