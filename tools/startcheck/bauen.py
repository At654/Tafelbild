# -*- coding: utf-8 -*-
"""Baut LF3_Startcheck.html. Aufruf im Repo-Stamm: python3 tools/startcheck/bauen.py"""
import json, os, sys
HIER = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HIER)
from inhalte import K, BEREICHE
from rechnen import R
from theorie import T, UI

def teile(s, n=8):
    a = s.split("|"); assert len(a) == n, s; return a

k = {nr: {"b": b, "m": m, "n": teile(n)} for nr, (b, m, n) in K.items()}
fragen, zaehl = [], {}
def neu(nr, **kw):
    zaehl[nr] = zaehl.get(nr, 0) + 1
    fragen.append(dict(id=len(fragen) + 1, k=nr, nr=zaehl[nr], **kw))
for nr, loes, einheit, texte in R:
    assert len(texte) == 8; neu(nr, q=texte, l=loes, e=einheit)
for nr in sorted(T):
    sp = [teile(x, 4) for x in T[nr]]; assert len(sp) == 8, nr
    neu(nr, q=[s[0] for s in sp], o=[[s[i] for s in sp] for i in (1, 2, 3)])
assert set(zaehl) == set(K), set(K) ^ set(zaehl)
import glob
ROOT = os.path.join(HIER, "..", "..")
ueb = open(os.path.join(ROOT, "uebersicht_daten.js"), encoding="utf-8").read()
ueb = json.loads(ueb[ueb.index("{"):].rstrip().rstrip(";"))
links = {}
for mod in [g for g in ueb["groups"] if g["id"] == "LF3"][0]["sections"][0]["modules"]:
    nr = int(mod["id"][1:])
    spiel = [x["u"] for x in mod["mats"] if x.get("c") == "lernspiel" and x["u"].startswith("LF3_M_")]
    blatt = [x["u"] for x in mod["mats"] if x.get("c") == "online"]
    links[nr] = {"s": spiel[0] if spiel else "", "a": blatt[0] if blatt else ""}
    for u in links[nr].values():
        assert not u or os.path.exists(os.path.join(ROOT, u)), u
daten = {"links": links, "klassen": ["V26/1", "V26/2", "V26/4", "V25/1", "V25/3"], "k": k,
         "bereiche": {b: teile(v) for b, v in BEREICHE.items()}, "ui": {a: teile(v) for a, v in UI.items()}, "fragen": fragen}
html = open(os.path.join(HIER, "vorlage.html"), encoding="utf-8").read()
js = json.dumps(daten, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
open(os.path.join(HIER, "..", "..", "LF3_Startcheck.html"), "w", encoding="utf-8").write(html.replace("/*DATEN*/null", js))
print(len(fragen), "Fragen")
