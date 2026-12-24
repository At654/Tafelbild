# -*- coding: utf-8 -*-
"""Trägt Englisch Termin 13–20 in uebersicht_daten.js und stundenplan.html ein (mehrfach ausführbar)."""
import json, time
from pathlib import Path
from daten import M, LANGS

ROOT = Path(__file__).resolve().parents[2]
MT = int(time.time())


def mats(n):
    out = []
    def add(u, label, t, c, lang=()):
        if (ROOT / u).exists():
            out.append(dict(u=u, label=label, t=t, lang=list(lang), mt=MT, c=c))
    sp = [c for c, _ in LANGS]
    add(f"Englisch_M_{n}.pdf", "Aufgaben", "pdf", "aufgaben")
    add(f"Englisch_M_{n}_Loesungen.pdf", "Lösungen", "pdf", "loesung")
    add(f"Englisch_M_{n}_Einstieg_live.html", "Einstieg live", "web", "einstieg")
    add(f"Englisch_M_{n}_Einstieg.pdf", "Einstieg auf Papier", "pdf", "einstieg")
    add(f"Englisch_M_{n}_Arbeitsblatt_digital.html", "Digitales Arbeitsblatt", "web", "aufgaben", sp)
    if n <= 18:
        add("Englisch_M_13-18_Wortliste.pdf", "Wortliste Termin 13–18", "pdf", "weiteres", sp)
    if n == 19:
        add("Englisch_Uebungsklausur_3.pdf", "Übungsklausur 3", "pdf", "aufgaben")
        add("Englisch_Uebungsklausur_3_-_Musterloesung.pdf", "Übungsklausur 3 – Musterlösung", "pdf", "loesung")
    return out


ZUSATZ = {19: "Wiederholung und Übungsklausur 3", 20: "!Klausur 3 (45 Min.); Look back mit Stationenspiel"}
INFO = [(m["n"], m["titel"], ZUSATZ.get(m["n"], f"{m.get('de')} (passt zu {m['lf']})")) for m in M]

# Übersicht
p = ROOT / "uebersicht_daten.js"
raw = p.read_text(encoding="utf-8")
start = raw.index("window.UEB=") + len("window.UEB=")
data, end = json.JSONDecoder().raw_decode(raw, start)
sec = next(s for g in data["groups"] if g["id"] == "ENG" for s in g["sections"] if s["id"] == "ENG")
sec["modules"] = [x for x in sec["modules"] if int(x["id"][1:]) <= 12]
for n, titel, blurb in INFO:
    sec["modules"].append(dict(id=f"E{n}", label=f"M {n}", title=titel, blurb=blurb, mats=mats(n)))
p.write_text(raw[:start] + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + raw[end:], encoding="utf-8")

# Stundenplan
p = ROOT / "stundenplan.html"
s = p.read_text(encoding="utf-8")
start = s.index("const CAT_RAW=") + len("const CAT_RAW=")
cat, end = json.JSONDecoder().raw_decode(s, start)
items = [x for x in cat["ENG"]["items"] if int(x["i"][1:]) <= 12]
for n, titel, blurb in INFO:
    items.append(dict(i=f"E{n}", l=f"M {n}", n=titel, s=1, t=[blurb]))
cat["ENG"]["items"] = items
s = s[:start] + json.dumps(cat, ensure_ascii=False, separators=(",", ":")) + s[end:]
if "o.seedEng13" not in s:
    seed = []
    for n, _, _ in INFO:
        for x in mats(n):
            if x["c"] != "weiteres" and not x["u"].endswith(f"M_{n}.pdf"):
                seed.append([f"ENG.E{n}", x["label"], x["u"]])
    pdfs = {f"ENG.E{n}": f"Englisch_M_{n}.pdf" for n, _, _ in INFO if (ROOT / f"Englisch_M_{n}.pdf").exists()}
    block = (" if(!o.seedEng13){ /* Englisch Termin 13–20 einmalig verlinken, nichts überschreiben */\n  o.seedEng13=true;\n"
             f"  const PD={json.dumps(pdfs)};\n  Object.keys(PD).forEach(k=>{{const e=o.mat[k]||(o.mat[k]={{pdf:'',links:[]}});if(!e.pdf)e.pdf=PD[k];}});\n"
             f"  {json.dumps(seed, ensure_ascii=False)}.forEach(p=>{{const e=o.mat[p[0]]||(o.mat[p[0]]={{pdf:'',links:[]}});e.links=e.links||[];if(!e.links.some(x=>x.u===p[2]))e.links.push({{l:p[1],u:p[2]}});}});\n }}\n")
    marke = " if(!o.seedKaertchen){"
    assert s.count(marke) == 1
    s = s.replace(marke, block + marke)
p.write_text(s, encoding="utf-8")
print("eingetragen")
