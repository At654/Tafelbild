"""LF 1 – Vietnamesisch in den Selbsttests.
M7–M12 (mehrsprachig): Vietnamesisch zusätzlich zu uk/ti/pt/es/ru.
M1–M6, M13: neue mehrsprachige Fassung (DE + VI) nach Vorlage M7.
Danach: python3 tools/selbsttest-pruefung/einbauen.py <Dateien>   (Teil 4)
Aufruf: python3 tools/lf1-vi/bauen.py"""
import re, json, os
HIER = os.path.dirname(os.path.abspath(__file__))
R = os.path.normpath(os.path.join(HIER, "..", "..")) + "/"
g = {}
exec(open(os.path.join(HIER, "woerter_a.py"), encoding="utf-8").read(), g)
exec(open(os.path.join(HIER, "woerter_b.py"), encoding="utf-8").read(), g)
VI, UIVI = g["VI"], g["UIVI"]
VI_LANG = {"c": "vi", "n": "Tiếng Việt", "f": "🇻🇳"}

def var(s, name):
    m = re.search(r'var ' + name + r' = (.*?);\n', s)
    return json.loads(m.group(1)) if m else None

def setvar(s, name, wert):
    neu = "var " + name + " = " + json.dumps(wert, ensure_ascii=False) + ";\n"
    s2, k = re.subn(r'var ' + name + r' = .*?;\n', lambda m: neu, s, count=1)
    assert k == 1, name
    return s2

def v(text):
    if text not in VI:
        raise KeyError("Keine VI-Übersetzung: " + text)
    return VI[text]

# --- M7–M12: Vietnamesisch ergänzen ---
for n in range(7, 13):
    p = R + "LF1_M_%d_Selbsttest_mehrsprachig.html" % n
    s = open(p, encoding="utf-8").read()
    D, TR, UI, LANGS = var(s, "D"), var(s, "TR"), var(s, "UI"), var(s, "LANGS")
    de = {D["id_title"]: D["title"], D["id_text"]: "___".join(D["text"])}
    for q in D["mc"]:
        for i, idd in enumerate(q["id"]):
            de[idd] = q["f"] if i == 0 else q["o"][i - 1]
    for z in D["z"]:
        de[z["id"][0]] = z["b"]; de[z["id"][1]] = z["e"]
    for w, idd in zip(D["speicher"], D["id_w"]):
        de[idd] = w
    TR["vi"] = {idd: v(t) for idd, t in de.items()}
    for k in UI:
        UI[k]["vi"] = UIVI[k]
    if not any(l["c"] == "vi" for l in LANGS):
        LANGS.append(VI_LANG)
    for name, wert in (("TR", TR), ("UI", UI), ("LANGS", LANGS)):
        s = setvar(s, name, wert)
    open(p, "w", encoding="utf-8").write(s)
    print("ergänzt:", os.path.basename(p))

# --- M1–M6, M13: neue mehrsprachige Fassung aus Vorlage M7 ---
vorlage = open(R + "LF1_M_7_Selbsttest_mehrsprachig.html", encoding="utf-8").read()
UI7 = var(vorlage, "UI")
UI_DEVI = {k: {"de": UI7[k]["de"], "vi": UIVI[k]} for k in UI7}
for n in [1, 2, 3, 4, 5, 6, 13]:
    q = open(R + "LF1_M_%d_Selbsttest.html" % n, encoding="utf-8").read()
    titel = re.search(r'<title>.*?Selbsttest: (.*?)</title>', q).group(1)
    MC, Z, L, S, T, LP = (var(q, x) for x in ("MC", "ZUORD", "LUECKEN", "SPEICHER", "TEXT", "LP"))
    p = "v%d_" % n
    D = {"n": n, "lp": LP, "title": titel, "id_title": p + "t", "mc": [], "z": [],
         "luecken": L, "speicher": S, "id_w": [p + "w%d" % k for k in range(len(S))],
         "text": T, "id_text": p + "text"}
    tr = {p + "t": v(titel), p + "text": v("___".join(T))}
    for i, m in enumerate(MC):
        ids = [p + "q%d" % i] + [p + "q%d_o%d" % (i, k) for k in range(len(m["o"]))]
        D["mc"].append({"f": m["f"], "o": m["o"], "r": m["r"], "e": m["e"], "id": ids})
        tr[ids[0]] = v(m["f"])
        for k, o in enumerate(m["o"]):
            tr[ids[k + 1]] = v(o)
    for i, z in enumerate(Z):
        ids = [p + "z%d_b" % i, p + "z%d_e" % i]
        D["z"].append({"b": z["b"], "e": z["e"], "id": ids})
        tr[ids[0]] = v(z["b"]); tr[ids[1]] = v(z["e"])
    for w, idd in zip(S, D["id_w"]):
        tr[idd] = v(w)
    s = vorlage
    s = setvar(s, "D", D)
    s = setvar(s, "TR", {"vi": tr})
    s = setvar(s, "UI", UI_DEVI)
    s = setvar(s, "LANGS", [VI_LANG])
    s = re.sub(r'<title>.*?</title>', lambda m: "<title>Modul %d – Selbsttest mehrsprachig – %s</title>" % (n, titel), s, count=1)
    s = s.replace('<div class="mod">Modul 7 – Selbsttest</div>', '<div class="mod">Modul %d – Selbsttest</div>' % n)
    # Teil-4-Daten werden von einbauen.py neu gesetzt; vorerst leeren
    s = re.sub(r'<!-- PT-DATEN -->.*?<!-- /PT-DATEN -->', '<!-- PT-DATEN -->\n<!-- /PT-DATEN -->', s, flags=re.S)
    ziel = R + "LF1_M_%d_Selbsttest_mehrsprachig.html" % n
    open(ziel, "w", encoding="utf-8").write(s)
    print("neu:", os.path.basename(ziel), len(tr), "Übersetzungen")
