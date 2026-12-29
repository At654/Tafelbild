# -*- coding: utf-8 -*-
"""Trägt Englisch Termin 13–20 in uebersicht_daten.js und stundenplan.html ein (mehrfach ausführbar)."""
import json, time
from pathlib import Path
from daten import M, LANGS

ROOT = Path(__file__).resolve().parents[2]
MT = int(time.time())


E1, E2 = "Englisch_Escape_Room_1_Locked_in_the_Shop", "Englisch_Escape_Room_2_The_Missing_Delivery"
EXTRA = [(15, E1 + ".html", "Escape Room 1: Locked in the Shop"), (15, E1 + ".pdf", "Escape Room 1 auf Papier"),
         (15, E1 + "_Loesungen.pdf", "Escape Room 1 – Lösungen"),
         (18, E2 + ".html", "Escape Room 2: The Missing Delivery"), (18, E2 + ".pdf", "Escape Room 2 auf Papier"),
         (18, E2 + "_Loesungen.pdf", "Escape Room 2 – Lösungen"),
         (19, "Englisch_Live-Quiz_Shop_Boss.html", "Live-Spiel: Shop Boss"),
         (19, "Englisch_Team_Spiel_Delivery_Race.html", "Live-Spiel: Delivery Race (Teams)")]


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
    b = f"materials/vorstunden-blitz/Englisch_M_{n}_Vorstunden-Blitz.html"
    add(b, "🔁 Vorstunden-Blitz (bucht Punkte)", "web", "lernspiel", ["vi", "ar", "uk", "es", "pt", "ru", "tr"])
    if (ROOT / b).exists():
        out.append(dict(u=b + "?papier=1", label="🖨 Vorstunden-Blitz auf Papier", t="web", lang=[], mt=MT, c="lernspiel"))
    for nr, u, label in EXTRA:
        if nr == n:
            add(u, label, "pdf" if u.endswith(".pdf") else "web", "lernspiel", sp if "Escape_Room" in u and u.endswith("html") else ())
    if n == 19:
        out.append(dict(u="Klausur/index.html?k=ENG-Uebung-3", label="Übungsklausur 3 auf dem iPad (überwacht)", t="web", lang=[], mt=MT, c="aufgaben"))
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
if " if(!o.seedEng13" in s:  # alten Block ersetzen
    a = s.index(" if(!o.seedEng13")
    s = s[:a] + s[s.index(" if(!o.seedKaertchen){"):]
if True:
    seed = []
    for n, _, _ in INFO:
        for x in mats(n):
            if x["c"] != "weiteres" and not x["u"].endswith(f"M_{n}.pdf"):
                seed.append([f"ENG.E{n}", x["label"], x["u"]])
    pdfs = {f"ENG.E{n}": f"Englisch_M_{n}.pdf" for n, _, _ in INFO if (ROOT / f"Englisch_M_{n}.pdf").exists()}
    block = (" if(!o.seedEng13b){ /* Englisch Termin 13–20 einmalig verlinken, nichts überschreiben */\n  o.seedEng13b=true;\n  Object.keys(o.mat).forEach(k=>{{const e=o.mat[k];if(e.links)e.links=e.links.filter(l=>!/Wortliste|M_19_Arbeitsblatt_digital/.test(l.u||''));}});\n"
             f"  const PD={json.dumps(pdfs)};\n  Object.keys(PD).forEach(k=>{{const e=o.mat[k]||(o.mat[k]={{pdf:'',links:[]}});if(!e.pdf)e.pdf=PD[k];}});\n"
             f"  {json.dumps(seed, ensure_ascii=False)}.forEach(p=>{{const e=o.mat[p[0]]||(o.mat[p[0]]={{pdf:'',links:[]}});e.links=e.links||[];if(!e.links.some(x=>x.u===p[2]))e.links.push({{l:p[1],u:p[2]}});}});\n }}\n")
    marke = " if(!o.seedKaertchen){"
    assert s.count(marke) == 1
    s = s.replace(marke, block + marke)
p.write_text(s, encoding="utf-8")
print("eingetragen")
