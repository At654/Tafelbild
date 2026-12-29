#!/usr/bin/env python3
"""Baut LF3 M17 'Die WG-Miete': Einstieg (Tafel, HTML), Arbeitsblatt und Lehrkraftblatt (PDF)."""
import pathlib, subprocess, sys, tempfile
sys.dont_write_bytecode = True
import web
ROOT = pathlib.Path(__file__).resolve().parents[2]

def plan(sizes):
    a, b, c = ("20 m²", "30 m²", "10 m²") if sizes else ("? m²",) * 3
    room = lambda x, y, w, h, name, s, fill: (
        f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{fill}" stroke="#333" stroke-width="4"/>'
        f'<text x="{x+w/2}" y="{y+h/2-4}" text-anchor="middle" font-size="19" font-weight="bold">{name}</text>'
        + (f'<text x="{x+w/2}" y="{y+h/2+24}" text-anchor="middle" font-size="22">{s}</text>' if s else ""))
    return ('<svg class="plan" viewBox="0 0 500 330" role="img" aria-label="Grundriss der WG">'
            + room(5, 5, 190, 140, "Zimmer Alex", a, "#fdf0c4") + room(195, 5, 170, 140, "Flur", "", "#eee")
            + room(365, 5, 130, 70, "Bad", "", "#dceefb") + room(365, 75, 130, 70, "Küche", "", "#dceefb")
            + room(5, 145, 330, 180, "Mein Zimmer (Frau T.)", b, "#d8f0d0")
            + room(335, 145, 160, 180, "Zimmer Kim", c, "#fadcd9") + "</svg>")

def table(head, rows, cls=""):
    return (f'<table class="{cls}"><tr>' + "".join(f"<th>{h}</th>" for h in head) + "</tr>"
            + "".join("<tr>" + "".join(f"<td>{v}</td>" for v in r) + "</tr>" for r in rows) + "</table>")

# ---------- Digital (mehrsprachig) ----------
(ROOT / "LF3_M_17_WG-Miete_Einstieg.html").write_text(web.seite(plan, table), encoding="utf-8")

# ---------- Papier ----------
CSS = """<style>@page{size:A4;margin:12mm 13mm}body{font:11pt/1.35 Arial,Helvetica,sans-serif;margin:0}
h1{font-size:15pt;margin:0 0 4px}h2{font-size:12pt;margin:12px 0 4px;border-bottom:2px solid #2b4590;color:#2b4590}
.task{break-inside:avoid;margin:9px 0}table{border-collapse:collapse;width:100%;margin:4px 0}td,th{border:1px solid #444;padding:4px 6px;text-align:left;height:15px}
.plan{display:block;width:96mm;margin:auto}.head{display:flex;justify-content:space-between;border-bottom:1px solid #000;margin-bottom:6px}
.res{display:inline-block;border:1.5px solid #000;width:38mm;height:8mm;vertical-align:middle;margin:0 4px}.line{border-bottom:1px solid #999;height:8mm}
.box{border:1.5px solid #2b4590;border-radius:6px;padding:6px 10px;break-inside:avoid}.pb{break-before:page}.mc{margin:2px 0}</style>"""
HEAD = "<div class='head'><span>LF 3 · Modul 17 · Verteilungsrechnung</span><span>Name: ______________ Datum: ________</span></div>"
res = lambda u="€": f"<div>Ergebnis: <span class='res'></span> {u}</div>"
lines = lambda n: "<div class='line'></div>" * n
def task(n, text, after): return f"<div class='task'><b>{n}.</b> {text}{after}</div>"

blank = [["Frau T.","30 m²","",""],["Alex","20 m²","",""],["Kim","10 m²","",""],["Summe","","","900 €"]]
ab = (HEAD + "<h1>Die WG-Miete</h1>" + plan(True)
 + "<p>Frau T. zieht mit Alex und Kim in eine Wohngemeinschaft (WG). Die Miete ist <b>900 €</b> im Monat.</p>"
 + "<p><b>a)</b> Jeder zahlt gleich viel. Wie viel ist das? Ist das gerecht?</p>" + lines(2)
 + "<p><b>b)</b> Verteilen Sie die Miete nach der Zimmergröße.</p>" + table(["Person","Zimmer","Anteile","Miete"], blank)
 + "<div class='box'><b>Merke – 4 Schritte:</b> 1. Anteile bestimmen · 2. Anteile addieren · 3. Wert von 1 Anteil = Gesamtbetrag : Summe der Anteile · 4. Wert von 1 Anteil × eigene Anteile.<br><b>Probe:</b> Alle Teile zusammen = Gesamtbetrag.</div>"
 + "<div class='pb'></div>" + HEAD + "<h1>Prüfungstraining</h1><p><b>Situation:</b> Sie sind Auszubildende/r im Kaufhaus Hansen in Bremerhaven. Kosten und Prämien müssen verteilt werden. Schreiben Sie Ihren Rechenweg auf.</p>"
 + task(1, "Ein Werbeprospekt kostet 4.800,00 €. Die Kosten werden nach der Verkaufsfläche verteilt: Damenmode 500 m², Herrenmode 300 m², Sport 400 m². <b>Ermitteln Sie</b> den Anteil der Sportabteilung.", lines(2)+res())
 + task(2, "Der Transport kostet 180,00 €. Geliefert werden 150 T-Shirts, 90 Hosen und 60 Jacken. Verteilt wird nach Stückzahl. <b>Ermitteln Sie</b> den Anteil für die Hosen.", lines(2)+res())
 + task(3, "Die Fracht kostet 96,00 €. Die Lieferung: 120 kg Äpfel, 80 kg Birnen, 200 kg Bananen. Verteilt wird nach Gewicht. <b>Ermitteln Sie</b> den Anteil für die Bananen.", lines(2)+res())
 + task(4, "Eine Prämie von 600,00 € wird nach Arbeitsstunden verteilt: Lea 160 Stunden, Omar 120 Stunden, Mai 120 Stunden. <b>Ermitteln Sie</b> Leas Prämie.", lines(2)+res())
 + task(5, "Drei Filialen teilen sich Werbekosten von 750,00 € im Verhältnis 5 : 3 : 2 (Filiale A : B : C). <b>Ermitteln Sie</b> den Anteil von Filiale B.", lines(2)+res())
 + task(6, "Heizkosten von 3.000,00 € werden nach Fläche verteilt: Abteilung A 250 m², B 150 m², C 100 m². <b>Stellen Sie fest</b>, welche Aussage <b>nicht</b> richtig ist.",
        "".join(f"<div class='mc'>☐ {i} {t}</div>" for i,t in enumerate(["Die Summe der Flächen ist 500 m².","Auf 1 m² entfallen 6,00 €.","Abteilung A trägt 1.500,00 €.","Abteilung B trägt 750,00 €.","Abteilung C trägt 600,00 €."],1)))
 + task(7, "<b>Bringen Sie</b> die Schritte <b>in die richtige Reihenfolge</b> (1 bis 4).",
        "".join(f"<div class='mc'>☐ {t}</div>" for t in ["Wert von 1 Anteil berechnen","Probe: alle Teilbeträge addieren","Alle Anteile addieren","Wert von 1 Anteil mit den eigenen Anteilen malnehmen"]))
 + task(8, "<b>Ordnen Sie</b> den Kosten den passenden Verteilungsschlüssel <b>zu</b>: (1) Fläche · (2) Gewicht · (3) Stückzahl · (4) Arbeitsstunden",
        table(["Fall","Nummer"], [["Fracht für Säcke mit Kartoffeln und Zwiebeln",""],["Prämie für Vollzeit- und Teilzeitkräfte",""],["Miete für die Abteilungen",""],["Etikettieren von gleich teuren Artikeln",""]]))
 + task(9, "Die Reinigung kostet 1.350,00 €. <b>Verteilen Sie</b> die Kosten nach Fläche und machen Sie die Probe.",
        table(["Abteilung","Fläche","Kosten"], [["Elektro","180 m²",""],["Haushalt","270 m²",""],["Drogerie","90 m²",""],["Summe","",""]]))
 + "<h2>Für Profis (z. B. Verkürzer)</h2>"
 + task(10, "Werbekosten von 2.400,00 € werden nach Umsatz verteilt: Mode 80.000 €, Sport 50.000 €, Spielwaren 30.000 €. <b>Ermitteln Sie</b> den Anteil der Mode. <b>Nennen Sie</b> einen Grund, warum die Abteilungen über diesen Schlüssel streiten könnten.", lines(3)+res())
 + task(11, "Die Modeabteilung hat 120 m² und zahlt 360,00 € Stromkosten. Alle Abteilungen zusammen haben 500 m². Verteilt wird nach Fläche. <b>Ermitteln Sie</b> die gesamten Stromkosten.", lines(3)+res()))

assert 4800/1200*400==1600 and 180/300*90==54 and 96/400*200==48 and 600/400*160==240 and 750/10*3==225
assert 3000/500*150==900 and 1350/540*180==450 and 1350/540*270==675 and 2400/160*80==1200 and 360/120*500==1500

sol = [["1","1.600,00 €","4.800 : 1.200 × 400"],["2","54,00 €","180 : 300 × 90"],["3","48,00 €","96 : 400 × 200"],
 ["4","240,00 €","600 : 400 × 160"],["5","225,00 €","750 : 10 × 3"],["6","Aussage 4","B trägt 900,00 €"],["7","2 – 4 – 1 – 3","Reihenfolge von oben nach unten"],
 ["8","2 – 4 – 1 – 3","Zeilen von oben nach unten"],["9","450 € · 675 € · 225 €","1.350 : 540 = 2,50 € je m²; Probe 1.350 €"],
 ["10","1.200,00 €","2.400 : 160.000 × 80.000. Grund z. B.: viel Umsatz heißt nicht viel Nutzen durch die Werbung"],["11","1.500,00 €","360 : 120 × 500"]]
lk = ("<h1>Für die Lehrkraft: Die WG-Miete (90 Minuten)</h1>"
 + table(["Zeit","Phase","Ablauf","Material"], [
   ["5'","Ankommen","2 Fragen: Wie rechnet man den gewogenen Durchschnitt? 120 Kunden in 5 Stunden – wie viele je Stunde?","Tafel"],
   ["15'","Einstieg","WG-Miete: erst ohne Zimmergrößen, „jeder 300 €“, dann streiten lassen und Vorschläge sammeln","Tafel-Seite oder Blatt S. 1"],
   ["15'","Erarbeitung","4 Schritte an der WG-Tabelle, Merkkasten, Schlüssel im Kaufhaus","Blatt S. 1"],
   ["20'","Geführt üben","Aufgaben 1–3 zu zweit, Aufgabe 1 einmal vormachen","Blatt S. 2"],
   ["25'","Prüfungstraining","Aufgaben 4–9 allein; Verkürzer 10–11","Blatt"],
   ["10'","Sicherung","Vergleichen; jede Person nennt den Rechenweg in einem Satz","Lösungen"]])
 + "<h2>WG-Lösung</h2><p>a) je 300 € · b) Anteile 3 : 2 : 1, Summe 6, 1 Anteil 150 €: Frau T. 450 €, Alex 300 €, Kim 150 €.</p>"
 + "<h2>Lösungen Prüfungstraining</h2>" + table(["Nr.","Lösung","Rechenweg / Hinweis"], sol))

JS = """const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage();
await p.goto('file://'+process.argv[1]);await p.pdf({path:process.argv[2],preferCSSPageSize:true,printBackground:true});await b.close()})();"""
with tempfile.TemporaryDirectory() as d:
    for name, body in (("Arbeitsblatt", ab), ("Lehrkraft", lk)):
        src = pathlib.Path(d, name + ".html")
        src.write_text(f"<!doctype html><meta charset='utf-8'>{CSS}{body}", encoding="utf-8")
        subprocess.run(["node", "-e", JS, str(src), str(ROOT / f"LF3_M_17_WG-Miete_{name}.pdf")], check=True)
