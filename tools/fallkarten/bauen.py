#!/usr/bin/env python3
"""Baut Modulübergreifend/LFn_Fallkarten.html und trägt sie in uebersicht_daten.js ein (mehrfach ausführbar)."""
import json, pathlib, re
hier = pathlib.Path(__file__).resolve().parent
root = hier.parents[1]
gem = hier.parent / "fg-gemeinsam"
LANGS = ["vi", "ar", "tr", "es", "pt", "uk", "ru"]

faelle, lf = {}, None
for datei in ("faelle_lf1_5.txt", "faelle_lf6_10.txt"):
    for z in (hier / datei).read_text(encoding="utf-8").splitlines():
        if z.startswith("@"):
            lf = int(z[1:]); faelle[lf] = []
        elif z.startswith("# "):
            faelle[lf].append({"title": z[2:], "t": {}, "ts": {}})
        elif z.startswith("s: "):
            faelle[lf][-1].setdefault("s", []).append(z[3:])
        elif z.strip():
            l, rest = z.split(": ", 1)
            teile = rest.split(" ~ ")
            assert len(teile) == 4, (lf, z[:60])
            if l == "de": faelle[lf][-1]["de"] = teile
            else: faelle[lf][-1]["t"][l] = teile
for datei in ("loesungen_lf1_3.txt", "loesungen_lf4_6.txt", "loesungen_lf7_10.txt"):
    for z in (hier / datei).read_text(encoding="utf-8").splitlines():
        if z.startswith("@"):
            n, i = map(int, z[1:].split("."))
        elif z.strip():
            l, rest = z.split(": ", 1)
            teile = rest.split(" ~ ")
            assert len(teile) == 3, (n, i, l)
            faelle[n][i - 1]["ts"][l] = teile
for n, fs in faelle.items():
    assert len(fs) == 4, n
    for f in fs:
        assert len(f["s"]) == 3 and set(f["t"]) == set(LANGS) == set(f["ts"]), (n, f["title"])

daten_js = root / "uebersicht_daten.js"
roh = daten_js.read_text(encoding="utf-8")
start = roh.index("{"); ueb, ende = json.JSONDecoder().raw_decode(roh, start)
vorlage = (hier / "vorlage.html").read_text(encoding="utf-8")
css = (gem / "stil.css").read_text(encoding="utf-8")
js = (gem / "hilfe.js").read_text(encoding="utf-8")
for g in ueb["groups"]:
    m = re.fullmatch(r"LF(\d+)", g["id"])
    if not m: continue
    n = int(m[1]); u = f"Modulübergreifend/LF{n}_Fallkarten.html"
    seite = (vorlage.replace("__CSS__", css).replace("__JS__", js)
             .replace("__LF__", str(n)).replace("__NAME__", g["name"])
             .replace("__DATA__", json.dumps(faelle[n], ensure_ascii=False).replace("</", "<\\/")))
    (root / u).write_text(seite, encoding="utf-8")
    s = g["sections"][0]
    s.setdefault("extras", [])
    if not any(x["u"] == u for x in s["extras"]):
        s["extras"].append({"u": u, "label": f"Fallkarten: Kundensituationen fürs Fachgespräch (LF {n})", "t": "web",
                            "lang": LANGS, "mt": 1798588800, "kind": "trainer", "mods": None})
neu = json.dumps(ueb, ensure_ascii=False, separators=(",", ":"))
daten_js.write_text(roh[:start] + neu + roh[ende:], encoding="utf-8")
print("ok", len(faelle))
