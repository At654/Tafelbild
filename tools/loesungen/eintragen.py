#!/usr/bin/env python3
"""Trägt LF<n>_M_<m>_Loesungen_mehrsprachig.html neben dem Lösungs-PDF in Übersicht und Stundenplan ein."""
import glob, json, pathlib, re, time

ROOT = pathlib.Path(__file__).resolve().parents[2]
LANG = ["vi", "ar", "uk", "es", "pt", "ru", "tr"]
u = ROOT / "uebersicht_daten.js"
s = ROOT / "stundenplan_material.json"
ut, st = u.read_text(encoding="utf-8"), s.read_text(encoding="utf-8")
neu = 0
for f in sorted(p.name for p in ROOT.glob("LF*_M_*_Loesungen_mehrsprachig.html")):
    pdf = f.replace("_mehrsprachig.html", ".pdf")
    if f'"{f}"' not in ut:
        e = {"u": f, "label": "Lösungen mit Sprachwahl (DE · AR · TR · UK · ES · PT · RU · VI)", "t": "web", "lang": LANG, "mt": int(time.time()), "c": "loesung"}
        ut, n = re.subn(r'\{[^{}]*"u":"%s"[^{}]*\}' % re.escape(pdf), lambda m: m.group(0) + "," + json.dumps(e, ensure_ascii=False, separators=(",", ":")), ut)
        assert n, "Übersicht: " + pdf
        neu += 1
    if f'"{f}"' not in st:
        e = json.dumps({"l": "Lösungen mit Sprachwahl", "u": f}, ensure_ascii=False, separators=(",", ":"))
        st, n = re.subn(r'\{[^{}]*"u":"%s"\}' % re.escape(pdf), lambda m: m.group(0) + "," + e, st)
        assert n, "Stundenplan: " + pdf
        st = st.replace(f'"{pdf}",', f'"{pdf}","{f}",', 1)
u.write_text(ut, encoding="utf-8")
s.write_text(st, encoding="utf-8")
print(neu, "neu eingetragen")
