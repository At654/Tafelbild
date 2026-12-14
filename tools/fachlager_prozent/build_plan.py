#!/usr/bin/env python3
"""Lehrkraft-Verlaufsplan Prozentrechnung (10 Dienstag-Doppelstunden)."""
import os
from build_ab import *
from ab_inhalt import TERMINE
from ein_inhalt import E

OUTF = os.path.join(OUT, "Fachlager_Prozent_Verlaufsplan_Lehrkraft.pdf")
P = lambda t, s="body": Paragraph(sym(t), st[s])
doc = BaseDocTemplate(OUTF, pagesize=A4, leftMargin=15*mm, rightMargin=15*mm, topMargin=14*mm, bottomMargin=14*mm,
                      title="Prozentrechnung – Verlaufsplan (Fachkräfte für Lagerlogistik)")
doc.addPageTemplates([PageTemplate(id="p", frames=[Frame(doc.leftMargin, doc.bottomMargin, doc.width, doc.height, id="f")])])
el = []
el.append(P("Prozentrechnung – Verlaufsplan für Lehrkräfte", "h1"))
el.append(P("Fachkräfte für Lagerlogistik · 10 Termine · jeden Dienstag eine Doppelstunde (90 Min.)", "sub"))
el.append(P("<b>Aufbau jeder Doppelstunde (90 Min.)</b>", "h2"))
rows = [["Min.", "Phase", "Was passiert", "Material"],
 ["0–5", "Abruf", "3 Fragen zur letzten Stunde (Retrieval, Spacing), mündlich oder Handy.", "Karte „Abruf“ im Arbeitsblatt"],
 ["5–20", "Live-Einstieg", "Tafel + Handys per QR: Schätzen, Begriffe, Falle, Blitz-Runde. Gemeinsam am Smartboard.", "Einstieg live (HTML)"],
 ["20–35", "Erklären", "Merkkasten + Rechenbeispiel am Bild (Hunderterfeld / Streifen / Leiter), Wortspeicher klären.", "Arbeitsblatt Seite 1"],
 ["35–70", "Üben", "A Basis (Schema) → B Standard → C Profi. Tempo frei; schnelle Schüler nehmen C.", "Arbeitsblatt Seite 2–3"],
 ["70–85", "Sichern", "Selbstkontrolle mit Lösungen, Fehler markieren, 1 Aufgabe an die Tafel.", "Lösungsblatt"],
 ["85–90", "Ich-kann-Check", "Selbsteinschätzung + Exit-Ticket; optional Online-Spiel als Hausaufgabe.", "Check am Ende, Spiel (QR)"]]
rows = [[P(c, "small") for c in r] for r in rows]
t = Table(rows, colWidths=[16*mm, 24*mm, 92*mm, 48*mm]); t.setStyle(TableStyle([("GRID", (0,0), (-1,-1), .4, colors.grey), ("BACKGROUND", (0,0), (-1,0), colors.HexColor("#e3edf8")), ("VALIGN", (0,0), (-1,-1), "TOP")]))
el.append(t)
el.append(P("<b>Warum so? (Lernforschung)</b>", "h2"))
for b in ["<b>Abruf + Verteilen</b> (Testeffekt, Spacing): jede Stunde beginnt mit Fragen zu früher; Termin 9 wiederholt alles gemischt.",
          "<b>Dual Coding</b>: jedes Beispiel mit Bild (Hunderterfeld, Streifen, Rechenleiter) statt nur Formel.",
          "<b>Cognitive Load / Rosenshine</b>: kleine Schritte, Beispiel vor Aufgabe, Schema in Teil A, danach schrittweise frei.",
          "<b>Sprachsensibel</b>: Wortspeicher, einfache Sprache, Begriffe in 5 Sprachen im Einstieg (Hilfe › Wörter in 5 Sprachen: VI, PT, AR, ES, UK).",
          "<b>Differenzieren statt trennen</b>: A/B/C im selben Blatt, Verkürzer arbeiten an C und am Projekt (Termin 8).",
          "<b>Fehler nutzen</b>: Fallen und Fehlerdetektiv (Termin 7) – typische Fehler werden besprochen, nicht versteckt."]:
    el.append(P("• " + b))
el.append(P("<b>Einstieg live – Ablauf</b>", "h2"))
el.append(P("Tafel-Seite ohne Parameter öffnen → QR-Code erscheint → Schüler scannen mit dem Handy. Phasen: Start › Schätzen › Begriffe › Falle › Merken › Prüfungs-Check › Siegerehrung. Hilfe-Seite (?) hat Wörter in 5 Sprachen. A−/A+ für die Tafel-Größe."))
el.append(PageBreak())
KL = {9: "Übungsklausur A–D (Fachlager_Prozent_Uebungsklausur_*)", 10: "Klausur A–D + Musterlösungen (Fachlager_Prozent_Klausur_*)"}
SP = {1: "DS1 Schätzen & Memory", 2: "DS2 Prozent-Blitz", 3: "DS3 Lager-Detektiv", 4: "DS4 Selbsttest Grundwert", 5: "DS5 Escape Room 1", 6: "DS6 Preisjäger", 7: "DS7 Stimmt das?", 8: "DS8 Escape Room 2"}
for T in TERMINE:
    n = T["n"]; blk = []
    blk.append(P("Termin %d · %s" % (n, T["titel"]), "h2"))
    blk.append(P("<i>%s</i>" % T["kurz"], "small"))
    blk.append(P("<b>Ziele:</b> " + " · ".join(T["ziele"])))
    blk.append(P("<b>Einstiegsfrage:</b> " + E[n]["frage"]))
    blk.append(P("<b>Wortspeicher:</b> " + T["wort"], "small"))
    m = "Arbeitsblatt T%02d + Lösungen · Einstieg live T%02d" % (n, n)
    if n in SP: m += " · Spiel " + SP[n]
    if n in KL: m += " · " + KL[n]
    blk.append(P("<b>Material:</b> " + m, "small"))
    el.append(KeepTogether(blk))
el.append(P("<b>Hinweise</b>", "h2"))
for b in ["Termin 5 und 8 haben je einen Escape Room (DS5/DS8) als Teamphase.",
          "Klausuren A–D (4 Versionen) unverändert im KLA-Klausurkopf; Termin 10 = Klausur, danach Ausblick Zinsrechnung.",
          "Übersetzungen im Einstieg nicht muttersprachlich geprüft – bitte bei Gelegenheit gegenlesen lassen."]:
    el.append(P("• " + b))
doc.build(el); print(OUTF)
