#!/usr/bin/env python3
"""Baut „Teil 4: Prüfungstraining“ (selbsttest_pruefung.js) in Selbsttests ein.
Inhalte: tools/selbsttest-pruefung/inhalte.py  (DATEN = {"Dateiname.html": {"aufgaben": [...]}}).
Idempotent: Ein schon vorhandener Teil 4 wird ersetzt.
Aufruf:  python3 tools/selbsttest-pruefung/einbauen.py [Dateiname …]"""
import json, re, sys, pathlib, importlib.util

REPO = pathlib.Path(__file__).resolve().parents[2]
spec = importlib.util.spec_from_file_location("inhalte", pathlib.Path(__file__).with_name("inhalte.py"))
inhalte = importlib.util.module_from_spec(spec); spec.loader.exec_module(inhalte)

HTML_START, HTML_END = "<!-- PT-HTML -->", "<!-- /PT-HTML -->"
JS_START, JS_END = "<!-- PT-DATEN -->", "<!-- /PT-DATEN -->"
HOOK = "if(window.__pt){var __ptr=window.__pt.auswerten();punkte+=__ptr.punkte;det=det.concat(__ptr.det);} /*PT-HOOK*/"
TOT = "(window.__pt?window.__pt.total:0)"


def einbauen(name, daten):
    p = REPO / name
    s = p.read_text(encoding="utf-8")
    # alten Einbau entfernen
    s = re.sub(re.escape(HTML_START) + r".*?" + re.escape(HTML_END) + r"\n?", "", s, flags=re.S)
    s = re.sub(re.escape(JS_START) + r".*?" + re.escape(JS_END) + r"\n?", "", s, flags=re.S)
    # Teil-Nummer: nach dem letzten vorhandenen „Teil N“
    if "teil" not in daten:
        nums = [int(x) for x in re.findall(r"<h2>\s*(?:Teil|Parte) (\d+)", s)]
        daten = dict(daten, teil=(max(nums) + 1) if nums else 4)
    # 1) Teil 4 vor den Auswerten-Knopf
    knopf = re.search(r'\n(\s*)<button type="button"[^>]*id="auswerten"', s)
    assert knopf, name + ": Auswerten-Knopf nicht gefunden"
    ind = knopf.group(1)
    block = (HTML_START + "\n" + ind + '<h2>Teil ' + str(daten.get("teil", 4)) + ': Prüfungstraining</h2>\n' + ind +
             '<p class="hinweis">' + daten.get("hinweis", "Aufgaben wie in der Abschlussprüfung Teil 1: Lies die Situation genau. "
             "Manchmal musst du rechnen, eine Grafik oder Tabelle lesen oder Schritte ordnen. Ein Punkt pro Aufgabe.") +
             '</p>\n' + ind + '<div id="pruef"></div>\n' + HTML_END)
    s = s[:knopf.start()] + "\n" + ind + block + s[knopf.start():]
    # 2) Daten + Technik vor das Hauptskript (erstes <script> nach dem Formular)
    i = s.index('id="ergebnis"')
    m = re.compile(r"\n<script>\n").search(s, i)
    assert m, name + ": Hauptskript nicht gefunden"
    js = (JS_START + "\n<script>window.PRUEFUNG=" + json.dumps(daten, ensure_ascii=False) + ";</script>\n"
          '<script src="selbsttest_pruefung.js"></script>\n' + JS_END)
    s = s[:m.start()] + "\n" + js + s[m.start():]
    # 3) Punkte des Teils 4 in die Auswertung einrechnen (nur einmal)
    if "/*PT-HOOK*/" not in s:
        s, n = re.subn(r"(var TOTAL\s*=\s*[^;\n]+?)(\s*;)", r"\1 + " + TOT + r"\2", s, count=1)
        pm = re.search(r"\n(\s*)var proz\s*=\s*Math\.round\(punkte\s*/\s*(TOTAL|\d+)\s*\*\s*100\)", s)
        assert pm, name + ": Prozentberechnung nicht gefunden"
        zeile = pm.group(0)
        if pm.group(2) != "TOTAL":
            zeile = zeile.replace(pm.group(2), "(" + pm.group(2) + "+" + TOT + ")", 1)
        s = s[:pm.start()] + "\n" + pm.group(1) + HOOK + zeile + s[pm.end():]
    p.write_text(s, encoding="utf-8")
    print("eingebaut:", name, len(daten["aufgaben"]), "Aufgaben")


if __name__ == "__main__":
    namen = sys.argv[1:] or list(inhalte.DATEN)
    for n in namen:
        einbauen(n, inhalte.DATEN[n])
