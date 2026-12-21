#!/usr/bin/env python3
"""Trägt die „Neuen Spiele zum Testen“ (materials/neue-spiele/*.html) als eigene grüne Gruppe NEUSP in uebersicht_daten.js ein.
Mehrfach ausführbar (die Gruppe wird jedes Mal neu gebaut). Erscheint im Reiter „Verkäufer“ und im Schülerlink /s (Lernspiele)."""
import json, pathlib, time, datetime
R = pathlib.Path(__file__).parent.parent.parent
D = "materials/neue-spiele/"
SPIELE = [
 ("N1", "🔔", "Kassen-Klingel (wie Halli Galli)", "Kassen-Klingel.html", "Kassen-Klingel (2–4 Spieler, mit Klingel-Ton)",
  "Geldkarten werden reihum aufgedeckt. Ergibt das Geld auf dem Tisch genau den Zielbetrag, wird geklingelt – wer zuerst klingelt, bekommt die Karten. Für Kopfrechnen mit Geld.",
  "LF 3 M 1–6 (Kasse, Kassieren, Bargeld) · LF 3 M 11–18 (Rechen-Start, Rabatt, Skonto) · WPF Rechenfit M 6 (Kasse) · Mathe Fachlageristen: Rechnen mit Geld."),
 ("N2", "🛑", "Stopp, Kundenfehler! (wie Halli Galli)", "Stopp-Kundenfehler.html", "Stopp, Kundenfehler! (2–4 Spieler, mit Klingel-Ton)",
  "Ein Satz aus dem Verkaufsgespräch erscheint. Steckt ein Fehler drin, wird geklingelt. Danach wird erklärt, was besser gewesen wäre. 36 Sätze zu Begrüßung, Bedarfsermittlung, Argumentation, Einwänden, Kasse und Reklamation.",
  "LF 2 M 2 (Körpersprache), M 4 (Kontakt), M 6–7 (Fragetechnik, Bedarfsermittlung), M 9–11 (Argumente, Preisnennung, Einwände), M 13 (Zusatzangebote), M 15 (Abschied) · LF 10 M 3–4 (Beschwerden, Reklamation)."),
 ("N3", "👀", "Fachwort-Dobble", "Fachwort-Dobble.html", "Fachwort-Dobble (2–4 Spieler)",
  "Zwei runde Karten mit je 6 Fachwörtern, genau ein Wort ist auf beiden. Wer es zuerst findet und antippt, bekommt den Punkt. Danach wird der Begriff erklärt. 31 Begriffe aus allen Lernfeldern.",
  "Wiederholung über alle Lernfelder: LF 1 · LF 2 (Verkaufsgespräch) · LF 3 (Kasse, Kaufvertrag) · LF 4 (Sortiment, Schaufenster) · LF 7/8 (Inventur, FIFO) · WiSo 1 (Azubi, Probezeit). Gut für DaZ, weil Bild und Wort zusammen stehen."),
 ("N4", "🎲", "Kalkulations-Kniffel", "Kalkulations-Kniffel.html", "Kalkulations-Kniffel (1–4 Spieler)",
  "Mit fünf Würfeln wird der Warenwert gewürfelt. Dazu kommt eine Prozent-Aufgabe: Rabatt, Skonto, Mehrwertsteuer, Bruttopreis, Aufschlag. Kniffel- und Full-House-Bonus. Der Rechenweg wird gezeigt.",
  "LF 3 M 13–15 (Prozent, Rabatt, Skonto, Umsatzsteuer) · LF 9 M 1–6 (Prozent-Werkzeug, Kalkulation, Aktionen) · Mathe Fachlageristen: Prozent."),
 ("N5", "📦", "Lagerlauf (Brettspiel)", "Lagerlauf.html", "Lagerlauf (2–4 Teams, auch gegen den Computer)",
  "Figuren laufen durch Wareneingang, Lager und Inventur. Fragefelder (32 Fragen), Ereignisse und Risiko-Aufgaben. Wer die meisten Punkte hat, gewinnt, nicht nur wer zuerst im Ziel ist.",
  "LF 7 M 1–3 (Wareneingang, Mängelrüge), M 6–9 (Lager, Warenpflege, Bestände) · LF 8 M 1–2 (Inventur, Inventurdifferenz) · Fachlageristen."),
 ("N6", "🪜", "Karriereleiter Azubi (Brettspiel)", "Karriereleiter.html", "Karriereleiter Azubi (2–4 Teams, auch gegen den Computer)",
  "Vom ersten Lehrjahr bis zur Abschlussprüfung. Fragefelder (32 Fragen), Ereignisse, Risiko-Aufgaben. Karrierepunkte statt Geld.",
  "WiSo 1 M 2–4 (Ausbildungsvertrag, Probezeit), M 6 (Jugendarbeitsschutz), M 8–11 (Tarifvertrag, Betriebsrat, JAV) · WiSo 2 M 1–5 (Sozialversicherung)."),
 ("N7", "🃏", "Sortiments-Mau-Mau", "Sortiments-Mau-Mau.html", "Sortiments-Mau-Mau (1–4 Spieler, auch gegen den Computer)",
  "Wie Mau-Mau: Karten passen bei gleicher Warengruppe oder gleicher Preislage. Aktionsware, Ladenhüter und Sortimentserweiterung als Sonderkarten.",
  "LF 4 M 9 (Sortiment im Verkaufsraum), M 7–8 (Warenplatzierung) · LF 6 M 1 (Bedarf und Menge) · Einstieg in das Thema Sortiment und Warengruppen."),
 ("N8", "🏪", "Handels-Runde (Markt und Preis)", "Handels-Runde.html", "Handels-Runde (2–4 Teams)",
  "Teams führen Geschäfte, die dieselbe Ware verkaufen. Sie bestimmen Menge und Preis, das billigste Geschäft verkauft zuerst. Ereignisse (Schulanfang, Streik, Konkurrenz). 6 Wochen, Gewinn = Umsatz − Kosten.",
  "LF 1 M 3–4 (Markt, Preis, Angebot und Nachfrage) · LF 9 M 3–7 (Kosten, Kalkulation, Preise festlegen) · WiSo (Preisbildung am Markt)."),
 ("N9", "🃏", "Quartett Kaufvertrag", "Quartett-Kaufvertrag.html", "Quartett Kaufvertrag (2–4 Spieler, auch gegen den Computer)",
  "32 Karten, 8 Quartette: Geschäftsfähigkeit, Zustandekommen, Pflichten, Rechte bei Mängeln, Mängelarten, Störungen, Zahlungsarten, Fristen.",
  "LF 3 M 7–10 (Geschäftsfähigkeit, Rechtsgeschäfte, Kaufvertrag, Eigentum) · LF 7 M 3–5 (Mängel, Rechte des Käufers, Lieferungsverzug) · LF 10 M 4–5 (Umtausch, Reklamation, Rechte bei Mängeln)."),
 ("N10", "🔨", "Schnäppchenjagd (Auktion)", "Schnaeppchenjagd.html", "Schnäppchenjagd (2–4 Teams, auch gegen den Computer)",
  "Der Preis eines Warenpostens fällt. Wer zuerst „Kaufen!“ drückt, bekommt ihn. Gewinn hängt von Verkaufspreis und Absatz-Prognose ab (Break-even). 8 Lose.",
  "LF 6 M 7–9 (Bezugskalkulation, Angebotsvergleich) · LF 9 M 4–7 (Kalkulation, Preise festlegen) · Mathe: Prozent und Gewinn."),
 ("N11", "🕵️", "Rätsel-Regal (Detektivspiel im Team)", "Raetsel-Regal.html", "Rätsel-Regal (2–4 Personen, Teamspiel)",
  "Jede Person hat geheime Belege und erzählt den anderen davon. Gemeinsam lösen sie einen Fall: zerbrochenes Pesto (Wareneingang), Kaffee-Differenz (Inventur) oder falsche Rechnung (Rabatt und Skonto).",
  "LF 7 M 1–3 (Wareneingang, Mängelrüge) · LF 8 M 2 (Inventurdifferenzen) · LF 3 M 15 / LF 6 M 6 (Rabatt, Skonto, Rechnung prüfen)."),
]
SPIELE2 = [
 ("N12", "🏷️", "Rabatt-Klingel (LF 3 M 15)", "LF3_M15_Rabatt-Klingel.html", "Rabatt-Klingel (2–4 Spieler, mit Klingel-Ton)",
  "Wie Kassen-Klingel, aber die Karten zeigen Rabatt-Aufgaben (z. B. „10 % von 50 €“). Klingle, wenn alle sichtbaren Rabatte zusammen genau den Zielbetrag ergeben.",
  "LF 3 Modul 15 (Rabatt, Skonto, Prozentrechnung)."),
 ("N13", "🛑", "Einwand-Stopp (LF 2 M 11)", "LF2_M11_Einwand-Stopp.html", "Einwand-Stopp (2–4 Spieler, mit Klingel-Ton)",
  "Ein Kunde bringt einen Einwand (zu teuer, überlege noch, woanders billiger …). Klingle, wenn die Antwort des Verkäufers falsch ist. 22 Beispiele mit besseren Formulierungen.",
  "LF 2 Modul 11 (Kundeneinwände, Preisargumentation)."),
 ("N14", "👀", "Lager-Dobble (LF 7 M 6–9)", "LF7_M6-9_Lager-Dobble.html", "Lager-Dobble (2–4 Spieler)",
  "Dobble mit 31 Begriffen rund um Lager und Bestand: Meldebestand, FIFO, Inventur, Palette, Retoure …",
  "LF 7 Module 6–9 (Lager, Bestand, Inventur)."),
 ("N15", "🎲", "Zuschlags-Kniffel (LF 9 M 4–5)", "LF9_M4-5_Zuschlags-Kniffel.html", "Zuschlags-Kniffel (1–4 Spieler)",
  "Der Würfelwurf bestimmt den Bezugspreis. Dann kalkulieren: Handlungskosten, Gewinn, Barverkaufspreis, Kalkulationsfaktor, Handelsspanne, Bruttopreis.",
  "LF 9 Module 4–5 (Kalkulation mit Zuschlägen)."),
 ("N16", "📬", "Reklamations-Lauf (LF 10 M 3–5)", "LF10_M3-5_Reklamations-Lauf.html", "Reklamations-Lauf (2–4 Teams, auch gegen den Computer)",
  "Brettspiel mit 24 Fragen zu Kundengespräch, Mängeln und Gewährleistung, Kulanz und Umtausch, Rechten und Fristen.",
  "LF 10 Module 3–5 (Reklamation, Umtausch, Gewährleistung)."),
 ("N17", "🏥", "Sozialversicherungs-Lauf (WiSo 2)", "WiSo2_M1-6_Sozialversicherungs-Lauf.html", "Sozialversicherungs-Lauf (2–4 Teams, auch gegen den Computer)",
  "Brettspiel mit 24 Fragen zu den fünf Versicherungszweigen, Beiträgen, Lohnabrechnung und Leistungen im Ernstfall.",
  "WiSo 2 Module 1–6 (Sozialversicherung, Lohnabrechnung)."),
 ("N18", "🃏", "Regalzonen-Mau-Mau (LF 4 M 8)", "LF4_M8_Regalzonen-Mau-Mau.html", "Regalzonen-Mau-Mau (1–4 Spieler, auch gegen den Computer)",
  "Mau-Mau, bei dem die Farbe die Regalzone ist: Reckzone, Sichtzone, Greifzone, Bückzone und Kassenzone. Wer weiß, wohin die Ware gehört?",
  "LF 4 Modul 8 (Warenplatzierung, Regalzonen)."),
 ("N19", "🧥", "Winterjacken-Runde (LF 9 M 7)", "LF9_M7_Winterjacken-Runde.html", "Winterjacken-Runde (2–4 Teams)",
  "Wie die Handels-Runde, aber mit der Winterjacke „Polar“: Einkauf 30 €, Fixkosten 150 €. Wer findet den besten Verkaufspreis?",
  "LF 9 Modul 7 (Preisgestaltung, Preispolitik, Gewinn)."),
 ("N20", "🃏", "Quartett Verkaufsraum (LF 4)", "LF4_M1-11_Quartett-Verkaufsraum.html", "Quartett Verkaufsraum (2–4 Spieler, auch gegen den Computer)",
  "8 Quartette zu Sinnen, Schaufenster, Verkaufsformen, Zonen, Warenträgern, Regalzonen, Platzierung und Preisauszeichnung.",
  "LF 4 Module 1–11 (Verkaufsraum, Warenpräsentation)."),
 ("N21", "🔨", "Bezugs-Auktion (LF 6 M 7–8)", "LF6_M7-8_Bezugs-Auktion.html", "Bezugs-Auktion (2–4 Teams, auch gegen den Computer)",
  "Fallende Preise wie bei der Schnäppchenjagd – aber jedes Los hat Bezugskosten (Fracht, Verpackung). Wer rechnet den Bezugspreis richtig?",
  "LF 6 Module 7–8 (Bezugskosten, Bezugspreis)."),
 ("N22", "🕵️", "Reklamations-Detektiv (LF 10 M 4–5)", "LF10_M4-5_Reklamations-Detektiv.html", "Reklamations-Detektiv (2–4 Personen, Teamspiel)",
  "Drei Fälle: stumme Kopfhörer (Gewährleistung, Beweislastumkehr), Pullover-Umtausch (Kulanz), zerkratzter Toaster (Minderung).",
  "LF 10 Module 4–5 (Gewährleistung, Kulanz, Minderung)."),
]
up = R / "uebersicht_daten.js"; raw = up.read_text(encoding="utf-8")
U = json.loads(raw[raw.index("=") + 1:].strip().rstrip(";"))
now = int(time.time())
def bau(liste):
    out = []
    for mid, ic, title, f, label, blurb, fit in liste:
        assert (R / D / f).exists(), f
        out.append({"id": mid, "label": ic, "title": title, "blurb": blurb,
                    "mats": [{"u": D + f, "label": label, "t": "web", "lang": [], "mt": now, "c": "lernspiel"}], "fit": fit})
    return out
mods = bau(SPIELE); mods2 = bau(SPIELE2)
grp = {"id": "NEUSP", "icon": "🧪", "tag": "Neu · Test", "name": "Neue Spiele zum Testen",
       "desc": "Brett- und Kartenspiele zum Ausprobieren (nur Deutsch): Klingel-Spiele, Würfel-, Karten- und Brettspiele für die Klasse. Gespielt wird zu zweit bis zu viert an einem Gerät, mehrere auch gegen den Computer.",
       "gruen": 1,
       "sections": [{"id": "NEUSP", "icon": "", "name": "Grundspiele (für viele Themen)", "desc": "Spiele zum Testen – Rückmeldung an die Lehrerin.", "extras": [], "modules": mods},
                    {"id": "NEUSP2", "icon": "", "name": "Passend zu einem Modul oder Lernfeld", "desc": "Zu jedem Grundspiel eine Variante für ein bestimmtes Modul oder Lernfeld.", "extras": [], "modules": mods2}]}
U["groups"] = [g for g in U["groups"] if g["id"] != "NEUSP"]
i = next(k for k, g in enumerate(U["groups"]) if g["id"] == "SPIELE")
U["groups"].insert(i + 1, grp)
U["built"] = datetime.date.today().isoformat()
up.write_text("window.UEB=" + json.dumps(U, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
print("eingetragen:", len(mods)+len(mods2), "Spiele")
