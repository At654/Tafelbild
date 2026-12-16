#!/usr/bin/env python3
"""LF 4: baut aus den deutschen Selbsttests LF5_M_n_Selbsttest.html die Fassungen
LF5_M_n_Selbsttest_mehrsprachig.html (DE + AR · VI · TR · ES · PT · RU).
Übersetzungen: tools/selbsttest-pruefung/lf5_tr/ (texte.txt = Teile 1-3, pruefung.txt = Teil 4).
Aufruf: python3 tools/selbsttest-pruefung/lf5_mehr.py"""
import re, json, glob, pathlib, runpy

REPO = pathlib.Path(__file__).resolve().parents[2]
HERE = pathlib.Path(__file__).parent
TRD = HERE / "lf5_tr"
LK = ["ar", "vi", "tr", "es", "pt", "ru"]
SRC6 = ["ar", "vi", "tr", "es", "pt", "ru"]


def lf5_daten():
    import subprocess
    r = subprocess.run(["node", str(TRD / "extract.js")], capture_output=True, text=True, check=True)
    return {int(o["n"]): o for o in json.loads(r.stdout)}


def lf5_strings(o):
    S = [o["mod"], o["lf"], o["lftxt"], o["h1"], o["unter"]] + o["th"] + o["hinweis"]
    for q in o["MC"]:
        S += [q["f"]] + q["o"]
    for z in o["ZUORD"]:
        S += [z["b"], z["e"]]
    S += o["SPEICHER"]
    S.append("___".join(o["TEXT"]))
    return S


def lade_texte():
    d = {}
    for l in (TRD / "texte.txt").read_text(encoding="utf-8").splitlines():
        if not l.strip():
            continue
        p = l.split("|")
        assert len(p) == 7, l
        d[p[0]] = p[1:7]
    return d


def generische_tm():
    """Bereits vorhandene Übersetzungen (6 Sprachen) aus den anderen mehrsprachigen Selbsttests."""
    tm, freq = {}, {}
    for f in glob.glob(str(REPO / "*_Selbsttest_mehrsprachig.html")):
        if "LF5_" in f:
            continue
        t = open(f, encoding="utf-8").read()
        i = t.find("var TRN=")
        if i < 0:
            continue
        try:
            d, _ = json.JSONDecoder().raw_decode(t, i + 8)
        except ValueError:
            continue
        for k, v in d.items():
            if len(v) == 6 and all(v):
                tm.setdefault(k, v)
                freq[k] = freq.get(k, 0) + 1
    return tm, freq


CSS = """  #langbar{position:sticky;top:0;z-index:50;background:#fff;border-bottom:1px solid #BFBFBF;padding:6px 8px;display:flex;gap:5px;flex-wrap:wrap;justify-content:center;font-family:Arial,Helvetica,sans-serif}
  #langbar button{font-size:15px;padding:7px 11px;margin:0;background:#fff;color:#1F4E79;border:1px solid #1F4E79;font-weight:normal;border-radius:4px}
  #langbar button.on{background:#1F4E79;color:#fff;font-weight:bold}
  body #langbar button{width:auto;display:inline-block;margin:0;box-shadow:none;min-height:0}
  .tl{display:block;color:#1F4E79;font-family:Arial,Helvetica,sans-serif;font-size:.88em;font-style:italic;font-weight:normal;margin-top:2px;line-height:1.45}
  label.opt .tl{margin-left:24px}
  h1 .tl,h2 .tl{font-size:.62em}
  .kopf .tl{font-size:.85em}
  .lueckentext+.tl,.speicher+.tl{margin:-8px 0 14px}
  @media print{#langbar{display:none}}
"""


def overlay_js(vorlage):
    """Überlagerungs-Skript aus einer vorhandenen mehrsprachigen Datei, Sprachen auf ES·PT·RU gekürzt."""
    m = re.search(r"<script>\(function\(\)\{\n  \"use strict\";\n  var LK=.*?\}\)\(\);\n</script>", vorlage, re.S)
    js = m.group(0)
    assert 'var LK=["ar","vi","tr","es","pt","ru"]' in js
    return js


def bauen():
    tm, freq = generische_tm()
    generisch = {k: v for k, v in tm.items() if freq[k] >= 20}
    neu = lade_texte()
    p4 = {}
    for l in (TRD / "pruefung.txt").read_text(encoding="utf-8").splitlines():
        if not l.strip():
            continue
        k, lang, sit, f, o, e = l.split("|")
        p4.setdefault(int(k), {})[lang] = (sit, f, o, e)
    vorlage = open(REPO / "LF6_M_1_Selbsttest_mehrsprachig.html", encoding="utf-8").read()
    js = overlay_js(vorlage)
    j = vorlage.find("var UI=")
    ui6, _ = json.JSONDecoder().raw_decode(vorlage, j + 7)
    ui = ui6
    lf_tr = {"Lernfeld 5": ["المجال التعليمي 5", "Lĩnh vực học tập 5", "Öğrenme alanı 5", "Campo de aprendizaje 5", "Campo de aprendizagem 5", "Учебная область 5"]}
    D = lf5_daten()
    k = 0
    fehlend = []
    for n in range(1, 12):
        name = f"LF5_M_{n}_Selbsttest.html"
        t = (REPO / name).read_text(encoding="utf-8")
        # Teil 4: Übersetzungen ergänzen
        m = re.search(r"window\.PRUEFUNG=(\{.*?\});</script>", t, re.S)
        P = json.loads(m.group(1))
        for q in P["aufgaben"]:
            for lang in LK:
                sit, f, o, e = p4[k][lang]
                tr = {}
                if sit: tr["situation"] = sit
                if f: tr["f"] = f
                if o:
                    tr["schritte" if q["typ"] == "reihe" else "o"] = o.split(";;")
                if e: tr["e"] = e
                q.setdefault("tr", {})[lang] = tr
            k += 1
        # Teile 1-3: Wörterbuch
        trn = dict(generisch)
        trn.update(lf_tr)
        for s in lf5_strings(D[n]):
            if s.startswith("Aufgaben wie in der Abschlussprüfung"):
                continue
            if s in tm:
                trn[s] = tm[s]
            elif s in neu:
                trn[s] = neu[s]
            else:
                fehlend.append((n, s))
        out = t.replace(m.group(0), "window.PRUEFUNG=" + json.dumps(P, ensure_ascii=False) + ";</script>")
        out = re.sub(r"(<title>[^<]*?)</title>", lambda x: x.group(1) + " – DE · AR · VI · TR · ES · PT · RU</title>", out, count=1)
        out = out.replace("</style>", CSS + "</style>", 1)
        out = out.replace("<body>\n", '<body>\n<div id="langbar"></div>\n', 1)
        trn = {k: v for k, v in trn.items() if any(x != k for x in v)}
        trn_s = json.dumps(trn, ensure_ascii=False)
        block = "<script>var TRN=" + trn_s + ";var UI=" + json.dumps(ui, ensure_ascii=False) + ";</script>\n" + js + "\n"
        # vor selbsttest_review.js einfügen (steht nach dem Hauptskript)
        assert "<script src=\"selbsttest_review.js\"></script>" in out, name
        out = out.replace('<script src="selbsttest_review.js"></script>', block + '<script src="selbsttest_review.js"></script>', 1)
        (REPO / name.replace("_Selbsttest.html", "_Selbsttest_mehrsprachig.html")).write_text(out, encoding="utf-8")
        print("gebaut:", name.replace("_Selbsttest.html", "_Selbsttest_mehrsprachig.html"))
    if fehlend:
        print("OHNE ÜBERSETZUNG:", fehlend)
    assert k == len(p4)


if __name__ == "__main__":
    bauen()
