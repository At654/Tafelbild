#!/usr/bin/env python3
"""Sortiert die neuen Spiele (materials/neue-spiele/*.html) als grün markierte Materialien (c=lernspiel) in die passenden Module/Lernfelder von uebersicht_daten.js ein.
Mehrfach ausführbar: frühere Einträge aus materials/neue-spiele/ werden zuerst entfernt, die frühere Sammelgruppe NEUSP ebenfalls."""
import json, pathlib, time, datetime
R = pathlib.Path(__file__).parent.parent.parent
D = "materials/neue-spiele/"
L3 = ["vi", "ar", "tr"]; L6 = ["vi", "ar", "tr", "es", "pt", "ru"]
# (Datei, Label, Sprachen, [(Gruppe, Abschnitt, [Module])])
S = [
 ("Kassen-Klingel.html", "Kassen-Klingel (Halli Galli mit Geld, 2–4 Spieler)", L3, [("LF3", "LF3", ["M2", "M3", "M6", "M18"])]),
 ("LF3_M15_Rabatt-Klingel.html", "Rabatt-Klingel (Halli Galli mit Rabatt-Aufgaben, 2–4 Spieler)", L3, [("LF3", "LF3", ["M15", "M18"])]),
 ("Stopp-Kundenfehler.html", "Stopp, Kundenfehler! (Klingelspiel, 2–4 Spieler)", L3, [("LF2", "LF2", ["M4", "M7", "M9", "M12"])]),
 ("LF2_M11_Einwand-Stopp.html", "Einwand-Stopp (Klingelspiel Kundeneinwände, 2–4 Spieler)", L3, [("LF2", "LF2", ["M11"])]),
 ("Quartett-Kaufvertrag.html", "Quartett Kaufvertrag (2–4 Spieler, auch gegen den Computer)", L3, [("LF3", "LF3", ["M7", "M8", "M9", "M10"])]),
 ("Sortiments-Mau-Mau.html", "Sortiments-Mau-Mau (1–4 Spieler, auch gegen den Computer)", L6, [("LF1", "LF1", ["M8"]), ("LF4", "LF4", ["M9"])]),
 ("LF4_M8_Regalzonen-Mau-Mau.html", "Regalzonen-Mau-Mau (1–4 Spieler, auch gegen den Computer)", L6, [("LF4", "LF4", ["M8"])]),
 ("LF4_M1-11_Quartett-Verkaufsraum.html", "Quartett Verkaufsraum (2–4 Spieler, auch gegen den Computer)", L6, [("LF4", "LF4", ["M1", "M2", "M3", "M4", "M6", "M7", "M8", "M10"])]),
 ("Handels-Runde.html", "Handels-Runde: Markt und Preis (2–4 Teams)", L6, [("LF1", "LF1", ["M5"])]),
 ("Kalkulations-Kniffel.html", "Kalkulations-Kniffel (Prozent, 1–4 Spieler)", [], [("LF9", "LF9", ["M1", "M3"])]),
 ("LF9_M4-5_Zuschlags-Kniffel.html", "Zuschlags-Kniffel (Kalkulation, 1–4 Spieler)", [], [("LF9", "LF9", ["M4", "M5"])]),
 ("LF9_M7_Winterjacken-Runde.html", "Winterjacken-Runde: Preise festlegen (2–4 Teams)", [], [("LF9", "LF9", ["M7"])]),
 ("Schnaeppchenjagd.html", "Schnäppchenjagd (Auktion, 2–4 Teams)", [], [("LF6", "LF6", ["M9"])]),
 ("LF6_M7-8_Bezugs-Auktion.html", "Bezugs-Auktion (Bezugskosten, 2–4 Teams)", [], [("LF6", "LF6", ["M7", "M8"])]),
 ("Lagerlauf.html", "Lagerlauf (Brettspiel, 2–4 Teams)", [], [("LF7", "LF7", ["M6", "M7", "M13"])]),
 ("LF7_M6-9_Lager-Dobble.html", "Lager-Dobble (Fachbegriffe, 2–4 Spieler)", [], [("LF7", "LF7", ["M6", "M7", "M8", "M9"])]),
 ("Raetsel-Regal.html", "Rätsel-Regal (Detektivspiel im Team)", [], [("LF7", "LF7", ["M2", "M3", "M13"]), ("LF8", "LF8", ["M2"])]),
 ("LF10_M3-5_Reklamations-Lauf.html", "Reklamations-Lauf (Brettspiel, 2–4 Teams)", [], [("LF10", "LF10", ["M3", "M4", "M5"])]),
 ("LF10_M4-5_Reklamations-Detektiv.html", "Reklamations-Detektiv (Detektivspiel im Team)", [], [("LF10", "LF10", ["M4", "M5"])]),
 ("Karriereleiter.html", "Karriereleiter Azubi (Brettspiel, 2–4 Teams)", [], [("WISO", "WISO1", ["M2", "M3", "M5"])]),
 ("WiSo2_M1-6_Sozialversicherungs-Lauf.html", "Sozialversicherungs-Lauf (Brettspiel, 2–4 Teams)", [], [("WISO", "WISO2", ["M1", "M2", "M3", "M4", "M5", "M6"])]),
]
# Fachwort-Dobble gehört zu keinem einzelnen Lernfeld → Klassenspiele
DOBBLE = ("S9", "👀", "Fachwort-Dobble", "Fachwort-Dobble.html", "Fachwort-Dobble (2–4 Spieler)",
          "Zwei runde Karten, ein gemeinsames Fachwort: Wer es zuerst findet, bekommt den Punkt. 31 Begriffe aus allen Lernfeldern.")
up = R / "uebersicht_daten.js"; raw = up.read_text(encoding="utf-8")
U = json.loads(raw[raw.index("=") + 1:].strip().rstrip(";"))
now = int(time.time())
U["groups"] = [g for g in U["groups"] if g["id"] != "NEUSP"]
for g in U["groups"]:
    for s in g["sections"]:
        for m in s["modules"]:
            m["mats"] = [x for x in m.get("mats", []) if not str(x.get("u", "")).startswith(D)]
        s["modules"] = [m for m in s["modules"] if not (g["id"] == "SPIELE" and m["id"] == DOBBLE[0])]
def mat(f, label, lang):
    assert (R / D / f).exists(), f
    return {"u": D + f, "label": label, "t": "web", "lang": lang, "mt": now, "c": "lernspiel", "gruen": 1}
n = 0
for f, label, lang, ziele in S:
    for gid, sid, mods in ziele:
        g = next(x for x in U["groups"] if x["id"] == gid)
        s = next(x for x in g["sections"] if x["id"] == sid)
        for mid in mods:
            m = next(x for x in s["modules"] if x["id"] == mid)
            m["mats"].append(mat(f, label, lang)); n += 1
sg = next(x for x in U["groups"] if x["id"] == "SPIELE"); ss = sg["sections"][0]
ss["modules"].append({"id": DOBBLE[0], "label": DOBBLE[1], "title": DOBBLE[2], "blurb": DOBBLE[5], "mats": [mat(DOBBLE[3], DOBBLE[4], [])], "fit": "Alle Lernfelder (Fachbegriffe)."}); n += 1
U["built"] = datetime.date.today().isoformat()
up.write_text("window.UEB=" + json.dumps(U, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
print("eingetragen:", n, "Zuordnungen")
