#!/usr/bin/env python3
"""LF 3: baut aus den deutschen Selbsttests LF3_M_n_Selbsttest.html die Fassungen
LF3_M_n_Selbsttest_mehrsprachig.html (DE + AR · VI · TR).
Übersetzungen: tools/selbsttest-pruefung/lf3_tr/texte.txt (Zeilen: Deutsch|AR|VI|TR, auch für Teil 4).
Aufruf: python3 tools/selbsttest-pruefung/lf3_mehr.py"""
import re, json, glob, pathlib, subprocess

REPO = pathlib.Path(__file__).resolve().parents[2]
HERE = pathlib.Path(__file__).parent
TRD = HERE / "lf3_tr"
LK = ["ar", "vi", "tr"]


def lf3_daten():
    r = subprocess.run(["node", str(TRD / "extract.js")], capture_output=True, text=True, check=True)
    return {int(o["n"]): o for o in json.loads(r.stdout)}


def lf3_strings(o):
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
        assert len(p) == 4, l
        d[p[0]] = p[1:4]
    return d


def generische_tm():
    """Vorhandene AR/VI/TR-Übersetzungen aus den anderen mehrsprachigen Selbsttests (Kopf-, Tabellen-, Hinweistexte)."""
    tm = {}
    for f in sorted(glob.glob(str(REPO / "*elbsttest*mehrsprachig.html"))):
        if "LF3_" in f:
            continue
        t = open(f, encoding="utf-8").read()
        i = t.find("var TRN=")
        m = re.search(r"var LK=(\[.*?\])", t)
        if i < 0 or not m:
            continue
        lk = json.loads(m.group(1))
        if not all(x in lk for x in LK):
            continue
        try:
            d, _ = json.JSONDecoder().raw_decode(t, i + 8)
        except ValueError:
            continue
        for k, v in d.items():
            if len(v) == len(lk):
                tm.setdefault(k, [v[lk.index(x)] for x in LK])
    return tm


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
    """Überlagerungs-Skript aus LF6 (6 Sprachen), auf AR · VI · TR gekürzt."""
    m = re.search(r"<script>\(function\(\)\{\n  \"use strict\";\n  var LK=.*?\}\)\(\);\n</script>", vorlage, re.S)
    js = m.group(0)
    old = 'var LK=["ar","vi","tr","es","pt","ru"],NM={ar:"العربية",vi:"Tiếng Việt",tr:"Türkçe",es:"Español",pt:"Português",ru:"Русский"};'
    assert old in js
    return js.replace(old, 'var LK=["ar","vi","tr"],NM={ar:"العربية",vi:"Tiếng Việt",tr:"Türkçe"};')


def bauen():
    tm = generische_tm()
    neu = lade_texte()
    vorlage = open(REPO / "LF6_M_1_Selbsttest_mehrsprachig.html", encoding="utf-8").read()
    js = overlay_js(vorlage)
    j = vorlage.find("var UI=")
    ui6, _ = json.JSONDecoder().raw_decode(vorlage, j + 7)
    ui = {k: v[:3] for k, v in ui6.items()}
    D = lf3_daten()
    fehlend = []

    def tr3(s):
        return neu.get(s) or tm.get(s)

    for n in range(1, 19):
        name = f"LF3_M_{n}_Selbsttest.html"
        t = (REPO / name).read_text(encoding="utf-8")
        m = re.search(r"window\.PRUEFUNG=(\{.*?\});</script>", t, re.S)
        P = json.loads(m.group(1))
        for q in P["aufgaben"]:
            for li, lang in enumerate(LK):
                tr = {}
                def g(s):
                    v = tr3(s) if s else None
                    if s and not v:
                        fehlend.append((n, s))
                    return v[li] if v else None
                if q.get("situation"): tr["situation"] = g(q["situation"])
                tr["f"] = g(q["f"])
                if q["typ"] in ("mc", "mehr"):
                    tr["o"] = [g(x) for x in q["o"]]
                if q["typ"] == "reihe":
                    tr["schritte"] = [g(x) for x in q["schritte"]]
                e = q.get("e") if q["typ"] != "rechnen" else q.get("weg")
                if e:
                    x = g(e)
                    if x and (q["typ"] != "rechnen" or x != e):
                        tr["e"] = x
                q.setdefault("tr", {})[lang] = {k: v for k, v in tr.items() if v}
        trn = {}
        for s in lf3_strings(D[n]):
            if s.startswith("Aufgaben wie in der Abschlussprüfung"):
                continue
            v = tr3(s)
            if v:
                trn[s] = v
            else:
                fehlend.append((n, s))
        out = t.replace(m.group(0), "window.PRUEFUNG=" + json.dumps(P, ensure_ascii=False) + ";</script>")
        out = re.sub(r"(<title>[^<]*?)</title>", lambda x: x.group(1) + " – DE · AR · VI · TR</title>", out, count=1)
        out = out.replace("</style>", CSS + "</style>", 1)
        out = out.replace("<body>\n", '<body>\n<div id="langbar"></div>\n', 1)
        trn = {k: v for k, v in trn.items() if any(x != k for x in v)}
        block = "<script>var TRN=" + json.dumps(trn, ensure_ascii=False) + ";var UI=" + json.dumps(ui, ensure_ascii=False) + ";</script>\n" + js + "\n"
        assert '<script src="selbsttest_review.js"></script>' in out, name
        out = out.replace('<script src="selbsttest_review.js"></script>', block + '<script src="selbsttest_review.js"></script>', 1)
        (REPO / name.replace("_Selbsttest.html", "_Selbsttest_mehrsprachig.html")).write_text(out, encoding="utf-8")
        print("gebaut:", name.replace("_Selbsttest.html", "_Selbsttest_mehrsprachig.html"))
    if fehlend:
        print("OHNE ÜBERSETZUNG:", sorted(set(fehlend))[:40], len(set(fehlend)))


if __name__ == "__main__":
    bauen()
