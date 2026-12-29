#!/usr/bin/env python3
"""Trägt die WG-Miete in LF3 · M17 in uebersicht_daten.js ein (mehrfach ausführbar)."""
import json, pathlib, time
p = pathlib.Path(__file__).resolve().parents[2] / "uebersicht_daten.js"
s = p.read_text(encoding="utf-8"); a = s.index("=") + 1
d = json.loads(s[a:].rstrip().rstrip(";")); ende = s[len(s.rstrip().rstrip(";")):]
mod = next(m for g in d["groups"] if g["id"] == "LF3" for sec in g["sections"] for m in sec["modules"] if m["id"] == "M17")
mod["mats"] = [x for x in mod["mats"] if "WG-Miete" not in x["u"]]
ALLE = ["vi", "ar", "tr", "uk", "es", "pt", "ru"]; B = "LF3_M_17_WG-Miete_"
neu = [(B + "Einstieg.html", "🏠 Einstieg WG-Miete (Tafel · DE + 7 Sprachen)", "web", ALLE, "einstieg"),
       (B + "Einstieg.html?teil=ueben", "🏠 WG-Miete: Prüfungstraining digital (DE + 7 Sprachen)", "web", ALLE, "interaktiv"),
       (B + "Arbeitsblatt.pdf", "🏠 Arbeitsblatt WG-Miete mit Prüfungstraining", "pdf", [], "aufgaben"),
       (B + "Lehrkraft.pdf", "🏠 WG-Miete: Ablauf und Lösungen (Lehrkraft)", "pdf", [], "lhr")]
for u, label, t, lang, c in neu:
    i = max([k + 1 for k, x in enumerate(mod["mats"]) if x.get("c") == c] or [len(mod["mats"])])
    mod["mats"].insert(i, {"u": u, "label": label, "t": t, "lang": lang, "mt": int(time.time()), "c": c})
p.write_text(s[:a] + json.dumps(d, ensure_ascii=False, separators=(",", ":")) + ende, encoding="utf-8")
print("4 Einträge in LF3 M17")
