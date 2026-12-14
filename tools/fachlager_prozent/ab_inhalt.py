# Inhalt der 10 Arbeitsblätter (Prozentrechnung, Fachkräfte für Lagerlogistik)
from fractions import Fraction as F
from lib import *

Gc = lambda s: f'<font color="#1f5fae"><b>{s}</b></font>'   # Grundwert blau
Pc = lambda s: f'<font color="#1f7a3f"><b>{s}</b></font>'   # Prozentwert grün
pc = lambda s: f'<font color="#c2410c"><b>{s}</b></font>'   # Prozentsatz orange
G_, P_, p_ = Gc("G"), Pc("P"), pc("p")
SATZ = "Antwortsatz: „… sind …“ · „… beträgt …“ · „Das sind … %.“"

def blk(typ, titel, hinweis="", **kw): return dict(typ=typ, titel=titel, hinweis=hinweis, **kw)
def A(*xs): return list(xs)

TERMINE = []
def T(**kw): TERMINE.append(kw)

# ============================ T1 ============================
T(n=1, titel="Anteile und Prozente", kurz="Anteile als Bruch, Dezimalzahl und Prozent; Grundwert, Prozentwert, Prozentsatz erkennen",
  ziele=["Prozent als „von Hundert“ erklären und am Hunderterfeld zeigen.",
         "Bruch, Dezimalzahl und Prozent ineinander umwandeln.",
         "In einem Text Grundwert, Prozentwert und Prozentsatz finden.",
         "10 %, 50 %, 25 %, 5 % und 1 % im Kopf berechnen."],
  wort="der Anteil · das Ganze · der Teil · Prozent („von Hundert“) · der Bruch · die Dezimalzahl · der Grundwert · der Prozentwert · der Prozentsatz · belegt · frei",
  abruf=[("Dreisatz: 4 Paletten kosten 180 €. Was kosten 7 Paletten?", "180 € : 4 = 45 € → 45 € · 7 = 315 €"),
         ("Wandle um: 2,5 t = ___ kg", "2.500 kg"),
         ("Kürze: 18/24", "3/4")],
  merk=[f"<b>Prozent</b> heißt „von Hundert“. 1 % = 1/100 = 0,01. Das Ganze sind immer 100 %.",
        f"<b>Drei Begriffe:</b> {Gc('Grundwert G')} = das Ganze (100 %) · {Pc('Prozentwert P')} = der Teil · {pc('Prozentsatz p')} = die Zahl vor dem %-Zeichen.",
        "<b>Umwandeln:</b> Bruch → Dezimalzahl: Zähler : Nenner. Dezimalzahl → Prozent: · 100 (Komma 2 Stellen nach rechts). Prozent → Dezimalzahl: : 100.",
        "<b>Kopfrechnen:</b> 50 % = die Hälfte · 25 % = ein Viertel (halbieren, nochmal halbieren) · 10 % = durch 10 · 1 % = durch 100 · 5 % = die Hälfte von 10 %."],
  bild=[("hunderter", 35, "35 von 100 Feldern = 35/100 = 0,35 = 35 %"),
        ("streifen", dict(g="1.200 Plätze", pw="900 Plätze", p=75, ptxt="75 %", titel="Hochregallager: 900 von 1.200 Plätzen belegt"))],
  beispiel=("Beispiel (vorgerechnet)",
            [f"„900 von 1.200 Palettenplätzen sind belegt.“",
             f"{G_} = 1.200 Plätze (das Ganze) · {P_} = 900 Plätze (der Teil) · {p_} = gesucht.",
             "Anteil als Bruch: 900/1.200 = 3/4 (kürzen).  3 : 4 = 0,75  → · 100 = <b>75 %</b>.",
             "Antwort: 75 % der Palettenplätze sind belegt."]),
  teile=[
   blk("felder", "Teil A – Basis: Hunderterfeld lesen", "Zähle die gefärbten Felder. Schreibe Bruch (von 100), Dezimalzahl und Prozent.", felder=[20, 45, 75, 8],
       sol=["20/100 = 0,20 = 20 %", "45/100 = 0,45 = 45 %", "75/100 = 0,75 = 75 %", "8/100 = 0,08 = 8 %"]),
   blk("tabelle", "Teil A – Basis: Tabelle ausfüllen", "Fülle die leeren Felder aus. Rechne unten oder am Rand.",
       kopf=["Bruch", "Dezimalzahl", "Prozent"],
       zeilen=[["1/2", "", ""], ["", "0,25", ""], ["", "", "75 %"], ["1/5", "", ""], ["", "0,1", ""], ["7/10", "", ""], ["", "", "40 %"], ["3/20", "", ""]],
       sol=[["1/2", "0,5", "50 %"], ["1/4", "0,25", "25 %"], ["3/4", "0,75", "75 %"], ["1/5", "0,2", "20 %"], ["1/10", "0,1", "10 %"], ["7/10", "0,7", "70 %"], ["2/5", "0,4", "40 %"], ["3/20", "0,15", "15 %"]]),
   blk("aufgaben", "Teil B – Standard: Anteile berechnen", "Schreibe den Anteil als Bruch, kürze, wandle in Prozent um. Antwortsatz nicht vergessen.", aufg=[
       free("900 von 1.200 Palettenplätzen sind belegt. Wie viel Prozent?", "900/1.200 = 3/4 = 0,75 = 75 %"),
       free("30 von 200 Paketen sind Retouren. Wie viel Prozent?", "30/200 = 15/100 = 15 %"),
       free("45 von 60 Artikeln sind vorrätig. Wie viel Prozent?", "45/60 = 3/4 = 75 %"),
       free("8 von 40 Kartons sind beschädigt. Wie viel Prozent?", "8/40 = 1/5 = 0,2 = 20 %"),
       free("150 von 600 Kisten sind Leergut. Wie viel Prozent?", "150/600 = 1/4 = 25 %"),
       free(f"Unterstreiche im Text: „Von 2.000 Teilen sind 3,5 % beschädigt.“ Schreibe: {G_} = ____ · {p_} = ____ · {P_} = gesucht oder gegeben?", "G = 2.000 Teile (das Ganze) · p = 3,5 % · P = gesucht (70 Teile)"),
       free(f"„Ein Lkw darf 8.000 kg laden. Er hat 6.000 kg geladen.“ Was ist {G_}, was {P_}? Wie viel Prozent sind geladen?", "G = 8.000 kg · P = 6.000 kg · 6.000/8.000 = 3/4 = 75 %"),
       free(f"„Im Lager arbeiten 40 Beschäftigte. 12 % sind Auszubildende.“ Was ist {G_}, {p_}, {P_}? Nur erkennen, noch nicht rechnen.", "G = 40 Beschäftigte · p = 12 % · P = gesucht"),
   ]),
   blk("blitz", "Teil C – Kopfrechnen-Blitz (ohne Taschenrechner)", "Schreibe nur das Ergebnis. Tipp: 10 % = durch 10, 1 % = durch 100.",
       blitz=[("10 % von 450", "45"), ("50 % von 86", "43"), ("25 % von 80", "20"), ("1 % von 3.600", "36"), ("5 % von 360", "18"),
              ("75 % von 200", "150"), ("20 % von 150", "30"), ("10 % von 7,5 t", "0,75 t"), ("25 % von 1 t", "250 kg")]),
   blk("aufgaben", "Teil C – Profi", "Für Schnelle. Denke zuerst nach, dann rechne.", aufg=[
       free("Schreibe 3/8 als Dezimalzahl und in Prozent.", "3 : 8 = 0,375 → 37,5 %"),
       free("Warum sind 120 % mehr als das Ganze? Schreibe 120 % als Bruch und als Dezimalzahl.", "120 % = 120/100 = 6/5 = 1,2 – mehr als 100 % = mehr als das Ganze"),
       free("Berechne 0,5 % von 800 kg (im Kopf: 1 % ist 8 kg).", "1 % = 8 kg → 0,5 % = 4 kg"),
   ])],
  check=["Ich kann 35 % am Hunderterfeld zeigen.", "Ich kann 3/4 in Dezimalzahl und Prozent umwandeln.", "Ich erkenne G, P und p im Text.", "Ich rechne 10 % und 50 % im Kopf."])

# ============================ T2 ============================
def pwl(ctx, G, p, u="", **kw): return mk("pw", ctx, G=G, p=p, u=u, **kw)
T(n=2, titel="Prozentwert berechnen", kurz="P aus G und p: Dreisatz-Weg und Formel, mehrstufige Aufgaben",
  ziele=["Den Prozentwert mit dem Dreisatz-Weg berechnen (100 % → 1 % → p %).", "Den Prozentwert mit der Formel P = G · p : 100 berechnen.", "Mehrstufige Lageraufgaben lösen und das Ergebnis prüfen."],
  wort="der Prozentwert · der Grundwert · der Prozentsatz · berechnen · die Regalfläche · die Schwundquote · die Fehlerquote · der Anteil",
  abruf=[("Schreibe 3/5 als Prozent.", "3 : 5 = 0,6 = 60 %"), ("10 % von 450 € =", "45 €"), ("Im Text: „Von 500 Kartons sind 20 % beschädigt.“ Was ist G, was p?", "G = 500 Kartons · p = 20 %")],
  merk=[f"<b>Gesucht ist der Teil ({Pc('P')}).</b> Gegeben sind das Ganze ({Gc('G')}) und der Prozentsatz ({pc('p')}).",
        "<b>Weg 1 – Dreisatz:</b> 100 % = G  →  1 % = G : 100  →  p % = (G : 100) · p.",
        f"<b>Weg 2 – Formel:</b> {Pc('P')} = {Gc('G')} · {pc('p')} : 100. Oder: {pc('p')} % als Dezimalzahl: P = G · 0,p.",
        "<b>Probe:</b> Ist p kleiner als 100 %, muss P kleiner als G sein. Ist p größer als 100 %, muss P größer als G sein."],
  bild=[("streifen", dict(g="2.400 m²", pw="840 m²", p=35, ptxt="35 %", titel="35 % von 2.400 m² Lagerfläche: Regalfläche")),
        ("leiter", dict(rows=[("100 %  →  2.400 m²", "gegeben"), ("1 %  →  24 m²", "Schluss auf die 1 %"), ("35 %  →  840 m²", "Schluss auf das Gesuchte")], arrows=[": 100", "· 35"]))],
  beispiel=("Beispiel (vorgerechnet)", [f"„Ein Lager hat 2.400 m². 35 % davon sind Regalfläche. Wie viele m² sind das?“",
        f"{G_} = 2.400 m² · {p_} = 35 % · {P_} = gesucht.", "Dreisatz: 100 % = 2.400 m² → 1 % = 24 m² → 35 % = 24 m² · 35 = <b>840 m²</b>.",
        "Formel: 2.400 · 35 : 100 = 840. Probe: 35 % < 100 %, also muss P kleiner als 2.400 sein. ✓", "Antwort: 840 m² sind Regalfläche."]),
  teile=[
   blk("aufgaben", "Teil A – Basis (mit Rechenschema)", "Fülle das Schema aus. Rechne zuerst auf 1 %.", stil="scaf", aufg=[
       pwl("Ein Lager hat {G} Hallenfläche. {p} % davon sind Büro. Wie viele Quadratmeter sind das?", 800, 10, "m²"),
       pwl("Eine Lieferung hat {G}. {p} % sind beschädigt. Wie viele Kartons sind das?", 500, 20, "Kartons"),
       pwl("Ein Lkw darf {G} laden. {p} % sind schon geladen. Wie viel kg sind geladen?", 2000, 25, "kg"),
       pwl("Ein Hochregal hat {G}. {p} % sind belegt. Wie viele Plätze sind belegt?", 600, 50, "Plätze"),
       pwl("Eine Palette wiegt {G}. {p} % davon sind Verpackung. Wie viel kg Verpackung?", 240, 5, "kg"),
       pwl("Das Lager führt {G}. {p} % sind Schnelldreher. Wie viele Artikel sind das?", 1200, 35, "Artikel")]),
   blk("aufgaben", "Teil B – Standard: Sachaufgaben aus dem Lager", "Schreibe: gegeben (G, p) · Rechnung · Antwortsatz.", aufg=[
       pwl("Ein Lager hat {G}. {p} % davon sind Regalfläche. Wie viele m² sind das?", 2400, 35, "m²", scaf=False),
       pwl("Eine Lieferung wiegt {G}. Die Schwundquote liegt bei {p} %. Wie viel kg sind das?", 1250, F(12, 10), "kg", scaf=False),
       pwl("Ein Kommissionierer bearbeitet {G} pro Schicht. Die Fehlerquote beträgt {p} %. Wie viele Fehler sind das?", 1600, F(3, 4), "Positionen", up="Fehler", scaf=False),
       pwl("Im Lager liegen {G}. {p} % sind A-Artikel (Schnelldreher). Wie viele A-Artikel sind das?", 12500, 18, "Artikel", scaf=False),
       pwl("Eine Lieferung hat {G}. {p} % sind defekt. Wie viele Teile sind defekt?", 3600, F(5, 2), "Teile", scaf=False),
       pwl("Der Tank eines Staplers fasst {G}. Er ist zu {p} % gefüllt. Wie viele Liter sind im Tank?", 80, 65, "l", scaf=False),
       pwl("Ein Container hat {G} Laderaum. {p} % sind beladen. Wie viel m³ sind beladen?", 66, 75, "m³", scaf=False),
       pwl("Im Betrieb arbeiten {G}. {p} % sind Auszubildende. Wie viele Auszubildende sind das?", 450, 8, "Beschäftigte", up="Auszubildende", scaf=False)]),
   blk("aufgaben", "Teil C – Profi: mehrstufig", "Für Schnelle. Lies genau: Welche Zahl ist bei der zweiten Rechnung das neue Ganze?", aufg=[
       free("Das Lager hat 2.400 m². 35 % sind Regalfläche. 40 % der Regalfläche sind Tiefkühlbereich. Wie viele m² Tiefkühlbereich?", "35 % von 2.400 = 840 m² · 40 % von 840 = 336 m²"),
       free("Eine Lieferung wiegt 1.250 kg. Der Schwund beträgt 1,2 %. Wie viele kg kommen unbeschädigt an?", "1,2 % von 1.250 = 15 kg → 1.250 − 15 = 1.235 kg"),
       free("12.500 Artikel, 18 % sind A-Artikel. 40 % der A-Artikel liegen im Hochregal. Wie viele A-Artikel liegen im Hochregal?", "18 % von 12.500 = 2.250 → 40 % von 2.250 = 900"),
       free("Zeige an Zahlen: 8 % von 50 sind gleich 50 % von 8. Warum geht das?", "8 % von 50 = 4 · 50 % von 8 = 4. Allgemein p/100 · G = G/100 · p: Die Reihenfolge beim Malnehmen ist egal."),
   ])],
  check=["Ich kann P mit dem Dreisatz-Weg berechnen.", "Ich kann P mit der Formel berechnen.", "Ich prüfe: Ist mein Ergebnis kleiner als G?"])

# ============================ T3 ============================
def psl(ctx, P, G, u="", **kw): return mk("ps", ctx, P=P, G=G, u=u, **kw)
T(n=3, titel="Prozentsatz berechnen (Quoten im Lager)", kurz="p aus P und G: Fehlerquote, Auslastung, Retourenquote",
  ziele=["Den Prozentsatz aus Teil und Ganzem berechnen.", "Quoten im Lager (Fehlerquote, Auslastung, Retourenquote) berechnen und deuten.", "Ergebnisse prüfen: Teil kleiner als Ganzes bedeutet weniger als 100 %."],
  wort="der Prozentsatz · die Quote · die Fehlerquote · die Auslastung · die Retoure · das Ziel · erreicht · verfehlt · gerundet",
  abruf=[("20 % von 350 kg =", "70 kg"), ("Ein Lager hat 1.800 m². 15 % sind Büro. Wie viele m²?", "1 % = 18 m² → 15 % = 270 m²"), ("Schreibe 0,35 als Prozent.", "35 %")],
  merk=[f"<b>Gesucht ist der Prozentsatz ({pc('p')}).</b> Gegeben sind der Teil ({Pc('P')}) und das Ganze ({Gc('G')}).",
        f"<b>Rechnung:</b> {Pc('P')} : {Gc('G')} = Dezimalzahl → · 100 = {pc('p')} %. Erst Teil durch Ganzes, dann mal 100.",
        "<b>Quoten im Lager:</b> Fehlerquote = Fehler : alle Positionen · Retourenquote = Retouren : alle Sendungen · Auslastung = belegte Plätze : alle Plätze.",
        "<b>Probe:</b> P ist kleiner als G, also muss p kleiner als 100 % sein. Ist P = G, ist p = 100 %."],
  bild=[("streifen", dict(g="640 Positionen", pw="48 Fehler", p=7.5, ptxt="7,5 %", titel="Kommissionierung: 48 von 640 Positionen falsch = 7,5 %"))],
  beispiel=("Beispiel (vorgerechnet)", ["„Von 640 Positionen sind 48 falsch. Wie hoch ist die Fehlerquote?“", f"{G_} = 640 Positionen (alle) · {P_} = 48 (die Fehler) · {p_} = gesucht.",
        "48 : 640 = 0,075 → · 100 = <b>7,5 %</b>.", "Probe: 10 % von 640 wären 64. Wir haben weniger, also unter 10 %. ✓", "Antwort: Die Fehlerquote beträgt 7,5 %."]),
  teile=[
   blk("aufgaben", "Teil A – Basis (mit Rechenschema)", "Fülle das Schema aus: Teil : Ganzes, dann mal 100.", stil="scaf", aufg=[
       psl("Ein Lager hat {G}. {Pn} sind belegt. Wie viel Prozent sind belegt?", 50, 200, "Plätze"),
       psl("Von {G} sind {Pn} beschädigt. Wie viel Prozent sind beschädigt?", 40, 400, "Kartons"),
       psl("Ein Lkw darf {G} laden. Er hat {P} geladen. Wie viel Prozent sind geladen?", 25, 50, "t"),
       psl("Von {G} sind {Pn} Retouren. Wie viel Prozent sind Retouren?", 100, 500, "Paketen"),
       psl("Von {G} sind {Pn} defekt. Wie viel Prozent sind defekt?", 10, 250, "Teilen"),
       psl("Das Lager hat {G} im Bestand. {Pn} sind Ladenhüter. Wie viel Prozent?", 75, 1000, "Artikel")]),
   blk("aufgaben", "Teil B – Standard: Quoten im Lager", "Schreibe: gegeben (G, P) · Rechnung · Antwortsatz.", aufg=[
       psl("Von {G} sind {Pn} falsch. Wie hoch ist die Fehlerquote?", 48, 640, "Positionen", scaf=False),
       psl("Von {G} wurden {Pn} zurückgeschickt. Wie hoch ist die Retourenquote?", 36, 1200, "Paketen", scaf=False),
       psl("Das Lager hat {G}. {Pn} sind belegt. Wie hoch ist die Auslastung?", 1449, 1800, "Plätze", scaf=False),
       psl("Der Warenwert beträgt {G}. Der Schwund beträgt {P}. Wie hoch ist die Schwundquote?", 3675, 245000, "€", scaf=False),
       psl("Bei {G} gab es {Pn} Fehler. Wie hoch ist die Fehlerquote?", 62, 12400, "Picks", scaf=False),
       psl("Von {G} wurden {Pn} komplett am gleichen Tag geliefert. Wie hoch ist die Liefertreue?", 1175, 1250, "Aufträgen", scaf=False),
       psl("Von {G} sind {Pn} geschult. Wie viel Prozent sind geschult?", 18, 24, "Beschäftigten", scaf=False),
       psl("Von {G} sind {Pn} beschädigt. Wie viel Prozent?", 7, 40, "Kartons", scaf=False)]),
   blk("aufgaben", "Teil C – Profi", "Für Schnelle: vergleichen, deuten, runden.", aufg=[
       free("Letzte Woche: 40 Fehler bei 1.600 Positionen. Diese Woche: 24 Fehler bei 1.200 Positionen. In welcher Woche war die Fehlerquote besser?", "40 : 1.600 = 0,025 = 2,5 % · 24 : 1.200 = 0,02 = 2 % → diese Woche besser (2 % < 2,5 %)"),
       free("Das Lager hat 1.800 Plätze, 1.449 sind belegt. Ziel: mindestens 80 % Auslastung. Ziel erreicht? Wie viele Plätze entsprechen genau 80 %?", "1.449 : 1.800 = 0,805 = 80,5 % → ja · 80 % von 1.800 = 1.440 Plätze"),
       free("Ein Stapler war in einer 8-Stunden-Schicht (480 Minuten) 390 Minuten im Einsatz. Wie viel Prozent der Schicht?", "390 : 480 = 0,8125 = 81,25 %"),
       free("Schätze zuerst: Sind 17 von 90 mehr oder weniger als 20 %? Rechne nach (auf eine Stelle runden).", "20 % von 90 = 18 → 17 ist weniger · 17 : 90 = 0,1888… ≈ 18,9 %"),
   ])],
  check=["Ich rechne zuerst Teil : Ganzes und dann · 100.", "Ich kann Fehlerquote und Auslastung berechnen.", "Ich prüfe, ob das Ergebnis unter 100 % liegt."])

# ============================ T4 ============================
def gwl(ctx, P, p, u="", **kw): return mk("gw", ctx, P=P, p=p, u=u, **kw)
T(n=4, titel="Grundwert berechnen (rückwärts rechnen)", kurz="G aus P und p: vom Teil auf das Ganze schließen",
  ziele=["Den Grundwert aus Prozentwert und Prozentsatz berechnen.", "Typische Fehler erkennen (P mit p malnehmen).", "Mit einer Probe prüfen, ob das Ganze stimmt."],
  wort="der Grundwert · das Ganze · rückwärts rechnen · die Probe · insgesamt · gesamt · alle",
  abruf=[("48 von 640 sind falsch. Wie viel Prozent?", "48 : 640 = 0,075 = 7,5 %"), ("25 % von 800 =", "200"), ("Was ist gesucht? „18 % von 12.500 Artikeln sind A-Artikel. Wie viele?“", "P (Prozentwert)")],
  merk=[f"<b>Gesucht ist das Ganze ({Gc('G')}).</b> Gegeben sind der Teil ({Pc('P')}) und der Prozentsatz ({pc('p')}). Typische Wörter: „insgesamt“, „alle“, „gesamt“.",
        f"<b>Dreisatz-Weg:</b> {pc('p')} % = {Pc('P')}  →  1 % = P : p  →  100 % = (P : p) · 100.",
        f"<b>Formel:</b> {Gc('G')} = {Pc('P')} : {pc('p')} · 100.",
        "<b>Achtung Falle:</b> Nicht P · p rechnen! Der Teil ist kleiner als das Ganze, G muss größer als P sein. <b>Probe:</b> p % von G muss P ergeben."],
  bild=[("streifen", dict(g="? (gesucht)", pw="18 Paletten", p=6, ptxt="6 %", titel="6 % der Paletten sind defekt = 18 Paletten. Alle Paletten = ?")),
        ("leiter", dict(rows=[("6 %  →  18 Paletten", "gegeben"), ("1 %  →  3 Paletten", "Schluss auf die 1 %"), ("100 %  →  300 Paletten", "Schluss auf das Ganze")], arrows=[": 6", "· 100"]))],
  beispiel=("Beispiel (vorgerechnet)", ["„18 Paletten sind defekt. Das sind 6 % aller Paletten. Wie viele Paletten gibt es insgesamt?“", f"{P_} = 18 Paletten · {p_} = 6 % · {G_} = gesucht.",
        "6 % = 18 → 1 % = 18 : 6 = 3 → 100 % = 3 · 100 = <b>300 Paletten</b>.", "Probe: 6 % von 300 = 18. ✓", "Antwort: Es gibt 300 Paletten insgesamt."]),
  teile=[
   blk("aufgaben", "Teil A – Basis (mit Rechenschema)", "Fülle das Schema aus. Rechne zuerst auf 1 %.", stil="scaf", aufg=[
       gwl("{P} sind defekt. Das sind {p} % aller Paletten. Wie viele Paletten gibt es?", 30, 10, "Paletten"),
       gwl("{P} sind {p} % der Lieferung. Wie groß ist die Lieferung?", 120, 50, "Kartons"),
       gwl("{P} sind {p} % aller Teile. Wie viele Teile sind es insgesamt?", 40, 20, "Teile"),
       gwl("Der Lkw hat {P} geladen. Das sind {p} % der Ladekapazität. Wie viel kg kann er laden?", 60, 25, "kg"),
       gwl("{P} sind {p} % des Bestands. Wie groß ist der Bestand?", 15, 5, "Artikel"),
       gwl("{P} sind {p} % der Lieferung. Wie viele Teile hat die Lieferung?", 8, 1, "Teile")]),
   blk("aufgaben", "Teil B – Standard: Sachaufgaben aus dem Lager", "Schreibe: gegeben (P, p) · Rechnung · Probe · Antwortsatz.", aufg=[
       gwl("{P} sind defekt. Das sind {p} % aller Paletten. Wie viele Paletten gibt es?", 18, 6, "Paletten", scaf=False),
       gwl("{P} sind {p} % der Lieferung. Wie groß ist die Lieferung?", 60, 12, "Kartons", scaf=False),
       gwl("Der Schwund beträgt {P}. Das sind {p} % des Warenwerts. Wie hoch ist der Warenwert?", 3675, F(3, 2), "€", scaf=False),
       gwl("{P} sind belegt. Das sind {p} % aller Lagerplätze. Wie viele Plätze gibt es?", 252, 70, "Plätze", scaf=False),
       gwl("Es gab {P}. Das sind {p} % aller Picks. Wie viele Picks gab es?", 62, F(1, 2), "Fehler", ug="Picks", scaf=False),
       gwl("{Pn} Sendungen sind Retouren. Das sind {p} % aller Sendungen. Wie viele Sendungen waren es?", 420, F(7, 2), "", scaf=False),
       gwl("{P} sind {p} % der Belegschaft. Wie viele Beschäftigte gibt es?", 27, 45, "Beschäftigte", scaf=False),
       gwl("{P} sind im Einsatz. Das sind {p} % der Staplerflotte. Wie viele Stapler hat die Flotte?", 9, 75, "Stapler", scaf=False)]),
   blk("aufgaben", "Teil C – Profi", "Für Schnelle: Fehler finden, mehrstufig, Probe.", aufg=[
       free("Ein Azubi rechnet: „18 Paletten sind 6 %. G = 18 · 6 = 108 Paletten.“ Was ist falsch? Rechne richtig und mache die Probe.", "Falsch: P mit p malgenommen. Richtig: 18 : 6 = 3 (1 %) → 300 Paletten · Probe: 6 % von 300 = 18 ✓"),
       free("3.150 m² Lagerfläche sind 87,5 % der gesamten Fläche. Wie groß ist die Gesamtfläche?", "3.150 : 87,5 = 36 (1 %) → 3.600 m²"),
       free("Die Leergutquote beträgt 7,5 %. Das sind 90 Kisten. Wie viele Kisten sind es insgesamt? Wie viele wären es bei 10 %?", "90 : 7,5 = 12 → 1.200 Kisten · 10 % = 120 Kisten"),
       free("25 % einer Menge sind 45 Stück. Wie groß sind 100 %? Wie viel sind 40 %?", "45 : 25 = 1,8 → 180 Stück · 40 % = 72 Stück"),
   ])],
  check=["Ich rechne: P : p, dann · 100.", "Ich verwechsle P und G nicht mehr.", "Ich mache die Probe: p % von G = P."])

# ============================ T5 ============================
def erkenne(text, g, sol): return free(text, sol, lines=0, scaf=[("gesucht:", "☐ G    ☐ P    ☐ p")]) if False else Aufg(text, sol, [("Gesucht ist:", "☐ G (Ganzes)   ☐ P (Teil)   ☐ p (Prozent)")], "erkenne", None, 0)
T(n=5, titel="Vermischte Aufgaben: erst erkennen, dann rechnen", kurz="Gesuchte Größe erkennen und die passende Rechnung wählen; Escape Room 1",
  ziele=["Bei jeder Aufgabe zuerst G, P und p bestimmen.", "Die passende Rechnung wählen (P, p oder G gesucht).", "Aufgaben aus fremden Zusammenhängen lösen (Transfer).", "Eine Rechnung mit der Probe überprüfen."],
  wort="gesucht · gegeben · der Grundwert · der Prozentwert · der Prozentsatz · die Probe · die Rechenart",
  abruf=[("18 Paletten sind 6 %. Wie viele Paletten insgesamt?", "18 : 6 = 3 → 300 Paletten"), ("Wie viel Prozent sind 30 von 120?", "30 : 120 = 0,25 = 25 %"), ("15 % von 640 =", "96")],
  merk=[f"<b>Immer zuerst fragen:</b> Was ist gegeben? Was ist gesucht? Ist es das Ganze ({Gc('G')}), der Teil ({Pc('P')}) oder die Prozentzahl ({pc('p')})?",
        f"<b>Drei Rechenwege:</b> {Pc('P')} gesucht: G · p : 100 · {pc('p')} gesucht: P : G · 100 · {Gc('G')} gesucht: P : p · 100.",
        "<b>Erkennungswörter:</b> „von“ → G (nach „von“ steht das Ganze) · „sind … %“ → p · „insgesamt/alle“ → G gesucht · „wie viel Prozent?“ → p gesucht."],
  bild=[("leiter", dict(rows=[("P gesucht:  G · p : 100", "Teil ausrechnen"), ("p gesucht:  P : G · 100", "Prozentzahl ausrechnen"), ("G gesucht:  P : p · 100", "Ganzes ausrechnen")], arrows=["", ""]))],
  beispiel=("Beispiel (vorgerechnet)", ["„Von 750 Paletten sind 12 % beschädigt.“ → gegeben: G = 750, p = 12 % → <b>P gesucht</b>.", "P = 750 · 12 : 100 = 90 Paletten.",
        "„90 von 750 Paletten sind beschädigt.“ → gegeben: P = 90, G = 750 → <b>p gesucht</b>: 90 : 750 · 100 = 12 %.", "„90 Paletten sind 12 % aller Paletten.“ → gegeben: P = 90, p = 12 % → <b>G gesucht</b>: 90 : 12 · 100 = 750."]),
  teile=[
   blk("aufgaben", "Teil A – Basis: Was ist gesucht? (nur erkennen)", "Kreuze an: G, P oder p. Rechne noch nicht.", stil="scaf", aufg=[
       Aufg("Von 600 Paletten sind 15 % beschädigt. Wie viele?", "P gesucht (G = 600, p = 15 %) → 90", [("Gesucht ist:", "☐ G   ☐ P   ☐ p")], "erkenne", None, 0),
       Aufg("48 von 640 Positionen sind falsch. Wie viel Prozent?", "p gesucht (P = 48, G = 640) → 7,5 %", [("Gesucht ist:", "☐ G   ☐ P   ☐ p")], "erkenne", None, 0),
       Aufg("12 % der Lieferung sind 36 Kartons. Wie groß ist die Lieferung?", "G gesucht (P = 36, p = 12 %) → 300 Kartons", [("Gesucht ist:", "☐ G   ☐ P   ☐ p")], "erkenne", None, 0),
       Aufg("Ein Lager hat 2.000 Plätze, 1.500 sind belegt. Wie hoch ist die Auslastung?", "p gesucht (G = 2.000, P = 1.500) → 75 %", [("Gesucht ist:", "☐ G   ☐ P   ☐ p")], "erkenne", None, 0),
       Aufg("Wie viel sind 25 % von 480 kg?", "P gesucht (G = 480, p = 25 %) → 120 kg", [("Gesucht ist:", "☐ G   ☐ P   ☐ p")], "erkenne", None, 0),
       Aufg("30 Kisten sind 5 % aller Kisten. Wie viele Kisten gibt es?", "G gesucht (P = 30, p = 5 %) → 600 Kisten", [("Gesucht ist:", "☐ G   ☐ P   ☐ p")], "erkenne", None, 0),
       Aufg("Das Lager spart 8 % von 15.000 €. Wie viel Euro sind das?", "P gesucht (G = 15.000, p = 8 %) → 1.200 €", [("Gesucht ist:", "☐ G   ☐ P   ☐ p")], "erkenne", None, 0),
       Aufg("9 von 12 Staplern sind einsatzbereit. Wie viel Prozent?", "p gesucht (P = 9, G = 12) → 75 %", [("Gesucht ist:", "☐ G   ☐ P   ☐ p")], "erkenne", None, 0)]),
   blk("aufgaben", "Teil B – Standard: gemischte Sachaufgaben", "Schreibe zuerst: G = … P = … p = … (was ist gesucht?). Dann rechnen und prüfen.", aufg=[
       pwl("Im Lager stehen {G}. {p} % sind beschädigt. Wie viele sind beschädigt?", 750, 12, "Paletten", scaf=False),
       psl("Von {G} sind {Pn} falsch gepackt. Wie viel Prozent?", 54, 360, "Paketen", scaf=False),
       gwl("{P} sind {p} % des Bestands. Wie groß ist der Bestand?", 42, 7, "Artikel", scaf=False),
       pwl("Ein Lieferwagen wiegt beladen {G}. Die Ladung macht {p} % aus. Wie schwer ist die Ladung?", 2800, F(7, 2), "kg", scaf=False),
       psl("Von {G} sind {Pn} fehlerhaft. Wie hoch ist die Fehlerquote?", 17, 500, "Teilen", scaf=False),
       gwl("{Pn} Bestellungen kommen aus Hamburg. Das sind {p} % aller Bestellungen. Wie viele Bestellungen gibt es insgesamt?", 156, 13, "", scaf=False),
       pwl("Das Lager hat {G}. {p} % sind Kühlfläche. Wie viele m² sind Kühlfläche?", 640, 45, "m²", scaf=False),
       psl("Von {G} Mitarbeitern haben {Pn} den Staplerschein. Wie viel Prozent?", 135, 180, "", scaf=False)]),
   blk("aufgaben", "Teil C – Profi: Transfer", "Für Schnelle: zwei Schritte oder ein Rechenfehler.", aufg=[
       free("Von 4.000 Artikeln sind 80 % vorrätig. Davon werden 90 % rechtzeitig geliefert. Wie viele Artikel kommen rechtzeitig an? Wie viel Prozent der 4.000 sind das?", "80 % von 4.000 = 3.200 → 90 % von 3.200 = 2.880 → 2.880 : 4.000 = 72 %"),
       free("360 freie Plätze sind 20 % aller Plätze. Wie viele Plätze hat das Lager? Wie viele sind belegt? Wie hoch ist die Auslastung?", "360 : 20 · 100 = 1.800 Plätze · belegt 1.800 − 360 = 1.440 · Auslastung 80 %"),
       free("Ein Kollege rechnet: „15 % von 80 = 80 : 15 · 100.“ Finde den Fehler und rechne richtig.", "Falsch: Das ist die Rechnung für G. Richtig: P = 80 · 15 : 100 = 12"),
   ])],
  check=["Ich bestimme zuerst G, P und p.", "Ich wähle die richtige Rechnung.", "Ich prüfe jedes Ergebnis mit einer Probe."])

# ============================ T6 ============================
def fak(ctx, val, rech, antw): return free(ctx, f"{rech} → {antw}")
T(n=6, titel="Rabatt, Skonto, Aufschlag, Mehrwertsteuer", kurz="Vermehrter und verminderter Grundwert: Preise mit dem Faktor berechnen",
  ziele=["Preise mit Aufschlag oder Abschlag in einem Schritt mit dem Faktor berechnen.", "Brutto- und Nettopreis ineinander umrechnen (19 % und 7 % Mehrwertsteuer).", "Rabatt und Skonto auf Rechnungen berechnen.", "Rückwärts rechnen: vom verminderten oder vermehrten Preis zum ursprünglichen."],
  wort="der Rabatt · das Skonto · der Aufschlag · die Mehrwertsteuer (MwSt) · netto · brutto · der Listenpreis · der Faktor · der Einkaufspreis · der Verkaufspreis",
  abruf=[("Wie viel sind 20 % von 450 €?", "90 €"), ("Von 600 Plätzen sind 150 belegt. Wie viel Prozent?", "25 %"), ("3,5 % von 2.000 kg =", "70 kg")],
  merk=[f"<b>Aufschlag (+p %):</b> neuer Preis = alter Preis · (1 + p/100). Beispiel +19 %: Faktor <b>1,19</b>. Das ist {Gc('G')} + {Pc('P')} in einem Schritt.",
        f"<b>Abschlag (−p %):</b> neuer Preis = alter Preis · (1 − p/100). Beispiel −25 % Rabatt: Faktor <b>0,75</b>. Skonto 3 %: Faktor <b>0,97</b>.",
        "<b>Rückwärts:</b> Brutto → Netto: : 1,19 (bei 19 % MwSt) · Preis nach Rabatt → Listenpreis: : 0,75 (bei 25 % Rabatt). Der alte Preis ist immer der Grundwert (100 %).",
        "<b>Netto</b> = ohne Mehrwertsteuer · <b>Brutto</b> = mit Mehrwertsteuer. Rabatt gibt es auf den Listenpreis, Skonto beim schnellen Bezahlen auf den Rechnungsbetrag."],
  bild=[("leiter", dict(rows=[("Netto  240 €  =  100 %", "Grundwert"), ("+ 19 % MwSt  =  119 %", "vermehrter Grundwert"), ("Brutto  =  240 € · 1,19  =  285,60 €", "ein Schritt mit dem Faktor")], arrows=["+ 19 %", "· 1,19"])),
        ("leiter", dict(rows=[("Listenpreis  80 €  =  100 %", "Grundwert"), ("− 25 % Rabatt  =  75 %", "verminderter Grundwert"), ("neuer Preis  =  80 € · 0,75  =  60 €", "ein Schritt mit dem Faktor")], arrows=["− 25 %", "· 0,75"]))],
  beispiel=("Beispiel (vorgerechnet)", ["Netto 240 € + 19 % MwSt: 240 € · 1,19 = <b>285,60 €</b> (brutto).", "Listenpreis 80 € − 25 % Rabatt: 80 € · 0,75 = <b>60 €</b>.",
        "Rückwärts: Brutto 357 € bei 19 % MwSt: 357 € : 1,19 = <b>300 €</b> (netto). Probe: 300 € · 1,19 = 357 €. ✓"]),
  teile=[
   blk("aufgaben", "Teil A – Basis (mit Faktor-Schema)", "Schreibe zuerst den Faktor, dann multipliziere.", stil="scaf6", aufg=[
       Aufg("Nettopreis 200 €, Mehrwertsteuer 19 %. Wie hoch ist der Bruttopreis?", "200 € · 1,19 = 238 €", [("Faktor", "1 + 0,19 = ______"), ("Rechnung", "200 € · ______ = ______")], "fak"),
       Aufg("Nettopreis 500 €, Mehrwertsteuer 19 %. Wie hoch ist der Bruttopreis?", "500 € · 1,19 = 595 €", [("Faktor", "1,19"), ("Rechnung", "500 € · ______ = ______")], "fak"),
       Aufg("Listenpreis 80 €, Rabatt 25 %. Wie hoch ist der Preis nach Rabatt?", "80 € · 0,75 = 60 €", [("Faktor", "1 − 0,25 = ______"), ("Rechnung", "80 € · ______ = ______")], "fak"),
       Aufg("Rechnung 1.200 €, Zahlung mit 3 % Skonto. Wie viel wird überwiesen?", "1.200 € · 0,97 = 1.164 €", [("Faktor", "1 − 0,03 = ______"), ("Rechnung", "1.200 € · ______ = ______")], "fak"),
       Aufg("Einkaufspreis 50 €, Aufschlag 40 %. Wie hoch ist der Verkaufspreis?", "50 € · 1,40 = 70 €", [("Faktor", "1 + 0,40 = ______"), ("Rechnung", "50 € · ______ = ______")], "fak"),
       Aufg("Bruttopreis 107 €, Mehrwertsteuer 7 %. Wie hoch ist der Nettopreis?", "107 € : 1,07 = 100 €", [("Faktor", "1,07"), ("Rechnung", "107 € : ______ = ______")], "fak")]),
   blk("aufgaben", "Teil B – Standard: Sachaufgaben aus dem Lager", "Schreibe: Faktor · Rechnung · Antwortsatz.", aufg=[
       free("Ein Stapler-Ersatzteil kostet netto 340 €. Mehrwertsteuer 19 %. Wie hoch ist der Bruttopreis?", "340 € · 1,19 = 404,60 €"),
       free("Nettopreis 1.450 €, Mehrwertsteuer 19 %. Wie hoch ist der Bruttopreis?", "1.450 € · 1,19 = 1.725,50 €"),
       free("Der Bruttopreis einer Lieferung beträgt 2.618 €. Mehrwertsteuer 19 %. Wie hoch ist der Nettopreis?", "2.618 € : 1,19 = 2.200 €"),
       free("Rechnung 6.250 €. Zahlung mit 3 % Skonto. Wie viel wird überwiesen?", "6.250 € · 0,97 = 6.062,50 €"),
       free("Listenpreis 450 €, Rabatt 18 %. Wie hoch ist der Preis nach Rabatt?", "450 € · 0,82 = 369 €"),
       free("Einkaufspreis 62 €, Aufschlag 45 %. Wie hoch ist der Verkaufspreis?", "62 € · 1,45 = 89,90 €"),
       free("Nach 20 % Rabatt kostet ein Artikel 96 €. Wie hoch war der Preis vorher?", "96 € : 0,80 = 120 €"),
       free("Palettenregal: Listenpreis 1.800 €, Rabatt 15 %. Dann zahlt der Betrieb mit 2 % Skonto. Wie hoch ist der Überweisungsbetrag?", "1.800 € · 0,85 = 1.530 € → 1.530 € · 0,98 = 1.499,40 €")]),
   blk("aufgaben", "Teil C – Profi", "Für Schnelle: mehrere Schritte, Vergleich, rückwärts.", aufg=[
       free("Brutto-Rechnung 1.904 € (19 % MwSt). Wie hoch sind Nettobetrag und Mehrwertsteuer in Euro?", "1.904 € : 1,19 = 1.600 € netto · MwSt = 1.904 € − 1.600 € = 304 €"),
       free("Einkaufspreis netto 40 €. Aufschlag 35 %, dann 19 % Mehrwertsteuer. Wie hoch ist der Verkaufspreis brutto?", "40 € · 1,35 = 54 € · 54 € · 1,19 = 64,26 €"),
       free("Rechnung 2.000 €. Angebot A: 10 % Rabatt und danach 2 % Skonto. Angebot B: 12 % Rabatt, kein Skonto. Welches ist günstiger?", "A: 2.000 € · 0,90 · 0,98 = 1.764 € · B: 2.000 € · 0,88 = 1.760 € → B ist günstiger (4 € weniger)"),
       free("Nach 15 % Aufschlag kostet ein Artikel 230 €. Wie hoch war der Preis vorher?", "230 € : 1,15 = 200 €"),
   ])],
  check=["Ich schreibe 19 % Aufschlag als Faktor 1,19.", "Ich schreibe 25 % Rabatt als Faktor 0,75.", "Ich rechne Brutto : 1,19 = Netto."])

# ============================ T7 ============================
def chg(ctx, alt, neu, u=""):
    d = F(neu) - F(alt); q = d / F(alt) * 100
    return Aufg(ctx.format(a=v(alt, u), n=v(neu, u)), f"Differenz {de(abs(d))} · {de(abs(d))} : {de(alt)} = {de(abs(q)/100)} → {'+' if q>0 else '−'}{de(abs(q))} %", None, "chg", q)
def chg_sc(ctx, alt, neu, u=""):
    a = chg(ctx, alt, neu, u)
    a.scaf = [("Differenz", "Neu − Alt = ______"), ("Differenz : Alt", "______ : ______ = ______"), ("· 100", "______ %")]; return a
T(n=7, titel="Prozentuale Veränderung und Fehlerdetektiv", kurz="Zunahme und Abnahme in Prozent; Prozentpunkte; Prozentaussagen prüfen",
  ziele=["Zunahme und Abnahme in Prozent berechnen.", "Prozent und Prozentpunkte unterscheiden.", "Aus einer Veränderung in Prozent den neuen Wert berechnen.", "Prozentaussagen kritisch prüfen (Fehlerdetektiv)."],
  wort="die Zunahme · die Abnahme · die Veränderung · der Prozentpunkt · der alte Wert · der neue Wert · die Differenz · steigen · sinken",
  abruf=[("Preis 80 € minus 25 % Rabatt. Neuer Preis?", "80 € · 0,75 = 60 €"), ("Netto 500 € + 19 % MwSt. Brutto?", "500 € · 1,19 = 595 €"), ("Brutto 238 €, 19 % MwSt. Netto?", "238 € : 1,19 = 200 €")],
  merk=[f"<b>Veränderung in Prozent:</b> (neu − alt) : alt · 100. Der <b>alte Wert</b> ist immer der Grundwert ({Gc('100 %')}).",
        "<b>Plus = Zunahme, Minus = Abnahme.</b> Die Differenz (neu − alt) ist der Prozentwert P.",
        "<b>Prozentpunkte:</b> Steigt die Auslastung von 60 % auf 75 %, sind das <b>+15 Prozentpunkte</b>. In Prozent gerechnet: 15 : 60 = +25 %. Das ist nicht dasselbe!",
        "<b>Falle:</b> +20 % und danach −20 % ergibt nicht wieder den Anfangswert, weil der Grundwert jedes Mal ein anderer ist."],
  bild=[("leiter", dict(rows=[("Alt  1.200 Plätze  =  100 %", "Grundwert"), ("Neu  1.380 Plätze   (Differenz +180)", "Differenz = Prozentwert"), ("180 : 1.200  =  0,15  =  +15 %", "Zunahme")], arrows=["+ 180", ": 1.200 · 100"])),
        ("leiter", dict(rows=[("Start  100 €  =  100 %", "Grundwert"), ("+ 20 %  →  120 €", "neuer Grundwert!"), ("− 20 % von 120 €  →  96 €", "nicht wieder 100 €")], arrows=["· 1,2", "· 0,8"]))],
  beispiel=("Beispiel (vorgerechnet)", ["„Die Zahl der Aufträge steigt von 1.250 auf 1.500. Um wie viel Prozent?“", "Differenz: 1.500 − 1.250 = 250 · 250 : 1.250 = 0,2 → <b>+20 %</b>.", "Antwort: Die Aufträge nehmen um 20 % zu.",
        "Umgekehrt: „Der Bestand 2.400 sinkt um 35 %.“ → 35 % von 2.400 = 840 → 2.400 − 840 = <b>1.560</b> (oder 2.400 · 0,65)."]),
  teile=[
   blk("aufgaben", "Teil A – Basis (mit Rechenschema)", "Fülle das Schema aus: Differenz, dann durch den alten Wert, dann · 100.", stil="scaf3", aufg=[
       chg_sc("Die Aufträge steigen von {a} auf {n}. Um wie viel Prozent?", 200, 250), chg_sc("Der Bestand sinkt von {a} auf {n}. Um wie viel Prozent?", 400, 300),
       chg_sc("Der Umsatz steigt von {a} auf {n}. Um wie viel Prozent?", 80, 100), chg_sc("Der Preis sinkt von {a} auf {n}. Um wie viel Prozent?", 50, 45, "€"),
       chg_sc("Die Menge steigt von {a} auf {n}. Um wie viel Prozent?", 600, 660), chg_sc("Die belegten Plätze steigen von {a} auf {n}. Um wie viel Prozent?", 1200, 1380)]),
   blk("aufgaben", "Teil B – Standard: Sachaufgaben aus dem Lager", "Schreibe: alt · neu · Differenz · Rechnung · Antwortsatz.", aufg=[
       chg("Letzten Monat gab es {a} Aufträge, diesen Monat {n}. Um wie viel Prozent hat sich das geändert?", 1250, 1500),
       chg("Die Retouren sinken von {a} auf {n}. Um wie viel Prozent?", 80, 60),
       chg("Der Preis für Palettenfolie steigt von {a} auf {n}. Um wie viel Prozent?", 24, 27, "€"),
       chg("Der Stromverbrauch sinkt von {a} kWh auf {n} kWh. Um wie viel Prozent?", 4800, 4320),
       free("Die Zahl der Beschäftigten steigt um 12 % von 150. Wie viele sind es danach?", "12 % von 150 = 18 → 150 + 18 = 168 (oder 150 · 1,12)"),
       free("Der Lagerbestand sinkt um 35 % von 2.400 Artikeln. Wie viele Artikel sind es danach?", "35 % von 2.400 = 840 → 2.400 − 840 = 1.560 (oder 2.400 · 0,65)"),
       free("Die Auslastung steigt von 60 % auf 75 %. Wie viele Prozentpunkte? Wie viel Prozent mehr (relativ)?", "+15 Prozentpunkte · 15 : 60 = +25 %"),
       free("Die Fehlerquote sinkt von 2 % auf 1,5 %. Wie viele Prozentpunkte? Um wie viel Prozent sinkt sie (relativ)?", "−0,5 Prozentpunkte · 0,5 : 2 = −25 %")]),
   blk("aufgaben", "Teil C – Profi: Fehlerdetektiv", "Für Schnelle: Prüfe die Aussagen mit Zahlen.", aufg=[
       free("Der Bestand von 500 Stück steigt um 20 % und sinkt danach um 20 %. Ist er wieder 500? Rechne. Um wie viel Prozent liegt er am Ende zu hoch oder zu niedrig?", "500 · 1,20 = 600 → 600 · 0,80 = 480 · 480 ist 20 weniger als 500 → −4 %"),
       free("Ein Preis von 200 € sinkt um 10 % und steigt danach um 10 %. Wie hoch ist der Preis am Ende?", "200 · 0,90 = 180 → 180 · 1,10 = 198 € (nicht 200 €)"),
       free("Der Umsatz steigt von 80.000 € auf 92.000 €, die Kosten von 50.000 € auf 56.000 €. Was wächst stärker?", "Umsatz: 12.000 : 80.000 = +15 % · Kosten: 6.000 : 50.000 = +12 % → der Umsatz wächst stärker"),
       free("Die Fehlerquote hat sich verdoppelt (+100 %). Vorher waren es 2,5 %. Wie hoch ist sie jetzt? Wie viele Prozentpunkte mehr sind das?", "2,5 % · 2 = 5 % → +2,5 Prozentpunkte"),
   ])],
  check=["Ich berechne (neu − alt) : alt · 100.", "Ich unterscheide Prozent und Prozentpunkte.", "Ich weiß: +20 % und −20 % heben sich nicht auf."])

# ============================ T8 ============================
T(n=8, titel="Lagerkennzahlen-Projekt", kurz="Kennzahlen berechnen, deuten und bewerten (Ampel); Escape Room 2",
  ziele=["Wichtige Lagerkennzahlen in Prozent berechnen.", "Kennzahlen mit Zielwerten vergleichen und mit einer Ampel bewerten.", "Aus Kennzahlen Verbesserungen ableiten.", "Alle Aufgabentypen der Prozentrechnung anwenden."],
  wort="die Kennzahl · die Lagerauslastung · die Schwundquote · die Fehlerquote · die Retourenquote · die Lieferbereitschaft · der Zielwert · die Ampel · bewerten",
  abruf=[("Preis 450 € nach 18 % Rabatt. Neuer Preis?", "450 € · 0,82 = 369 €"), ("Fehlerquote sinkt von 2 % auf 1,5 %. Prozentpunkte?", "−0,5 Prozentpunkte"), ("Netto 100 € → Brutto bei 19 %?", "119 €")],
  merk=[f"<b>Kennzahlen</b> vergleichen einen Teil mit dem Ganzen. Fast immer gilt: {Pc('Teil')} : {Gc('Ganzes')} · 100 = {pc('Quote in %')}.",
        "<b>Lagerauslastung</b> = belegte Plätze : alle Plätze · 100 · <b>Schwundquote</b> = Schwund (€) : Warenwert (€) · 100 · <b>Fehlerquote</b> = Fehler : alle Picks · 100.",
        "<b>Retourenquote</b> = Retouren : alle Sendungen · 100 · <b>Lieferbereitschaft</b> = komplett gelieferte Aufträge : alle Aufträge · 100.",
        "<b>Ampel:</b> Zielwert erreicht → grün · knapp verfehlt → gelb · deutlich verfehlt → rot. Lies genau: „ab 80 %“ (80 zählt) oder „unter 2 %“ (2 zählt nicht)."],
  bild=[("leiter", dict(rows=[("Lagerauslastung  =  belegt : alle  · 100", "Ziel ab 80 %"), ("Schwundquote  =  Schwund : Warenwert  · 100", "Ziel unter 2 %"), ("Lieferbereitschaft  =  komplett : Aufträge  · 100", "Ziel ab 96 %")], arrows=["", ""]))],
  beispiel=("Beispiel (vorgerechnet)", ["Lager Müller GmbH, Woche 4: 1.800 Plätze, 1.449 belegt. Ziel: Auslastung ab 80 %.", "1.449 : 1.800 = 0,805 → <b>80,5 %</b>. Ziel ab 80 % erreicht → <b>grün</b>.",
        "Schwund: 3.675 € von 245.000 Warenwert → 3.675 : 245.000 = 0,015 → 1,5 %. Ziel unter 2 % → grün."]),
  teile=[
   blk("aufgaben", "Teil A – Basis: Kennzahlen berechnen", "Rechne die Kennzahl aus. Schreibe Rechnung und Ergebnis.", aufg=[
       psl("Lagerauslastung: {G} Plätze, {Pn} sind belegt.", 600, 800, "", scaf=False), psl("Fehlerquote: {G} Picks, {Pn} Fehler.", 30, 2000, "", scaf=False),
       psl("Retourenquote: {G} Sendungen, {Pn} Retouren.", 90, 1500, "", scaf=False), psl("Lieferbereitschaft: {G} Aufträge, {Pn} komplett geliefert.", 480, 500, "", scaf=False),
       psl("Schwundquote: Warenwert {G}, Schwund {P}.", 2400, 160000, "€", scaf=False), psl("Stapler-Verfügbarkeit: {G} Stapler, {P} einsatzbereit.", 9, 12, "", scaf=False)]),
   blk("aufgaben", "Teil B – Standard: Stationen A–F (Lagerbericht)", "Rechne jede Station. Bei F: Ampelbericht mit den Zielen unten.", aufg=[
       psl("Station A – Lagerauslastung: {G} Plätze, {Pn} belegt.", 1449, 1800, "", scaf=False),
       psl("Station B – Schwundquote: Warenwert {G}, Schwund {P}.", 3675, 245000, "€", scaf=False),
       psl("Station C – Kommissionierfehler: {G} Picks, {Pn} Fehler.", 62, 12400, "", scaf=False),
       psl("Station D – Lieferbereitschaft: {G} Aufträge, {Pn} komplett am Tag.", 1175, 1250, "", scaf=False),
       free("Station E – Ziel 96 % Lieferbereitschaft bei 1.250 Aufträgen. Wie viele Aufträge müssten komplett sein? Wie viele mehr als jetzt (1.175)?", "96 % von 1.250 = 1.200 · 1.200 − 1.175 = 25 Aufträge mehr"),
       free("Station F – Ampelbericht. Ziele: Auslastung ab 80 % · Schwund unter 2 % · Fehler unter 0,5 % · Lieferbereitschaft ab 96 %. Bewerte A bis D mit grün, gelb oder rot.", "A: 80,5 % ≥ 80 % → grün · B: 1,5 % < 2 % → grün · C: 0,5 % ist nicht unter 0,5 % → knapp verfehlt: gelb · D: 94 % < 96 % → rot")]),
   blk("aufgaben", "Teil C – Profi: Wochenvergleich", "Vergleiche zwei Wochen und schlage eine Verbesserung vor.", aufg=[
       free("Woche 1: 1.800 Plätze, 1.386 belegt. Woche 2: 1.512 belegt. Berechne die Auslastung beider Wochen. Um wie viele Prozentpunkte hat sie sich verändert?", "W1: 1.386 : 1.800 = 77 % · W2: 1.512 : 1.800 = 84 % · +7 Prozentpunkte"),
       free("Schwund Woche 1: 4.900 € bei 245.000 € Warenwert. Woche 2: 3.675 €. Berechne beide Schwundquoten. Um wie viel Prozent ist der Schwund (in €) gesunken?", "W1: 2 % · W2: 1,5 % · (4.900 − 3.675) : 4.900 = 1.225 : 4.900 = 25 % weniger Schwund"),
       free("Die Lieferbereitschaft liegt bei 94 %. Das Ziel ist 96 %. Schreibe zwei Maßnahmen auf, die helfen könnten (ein Satz).", "z. B. Bestände täglich prüfen, Nachbestellung früher auslösen, Kommissionierliste vor dem Packen kontrollieren"),
       free("Erfinde eine eigene Kennzahl für dein Lager (Teil und Ganzes nennen) und rechne ein Beispiel.", "individuell: Teil : Ganzes · 100 mit eigenen Zahlen"),
   ])],
  check=["Ich berechne Kennzahlen als Teil : Ganzes · 100.", "Ich vergleiche mit dem Zielwert und lese „ab“ und „unter“ genau.", "Ich bewerte mit einer Ampel."])

# ============================ T9 ============================
T(n=9, titel="Wiederholung, Übungsklausur und Besprechung", kurz="Alle Aufgabentypen wiederholen, Übungsklausur schreiben, Fehlerprotokoll und Lernplan",
  ziele=["Alle Aufgabentypen der Prozentrechnung sicher unterscheiden und rechnen.", "Das Klausurformat kennenlernen und die Zeit einteilen.", "Eigene Fehler erkennen und mit dem Fehlerprotokoll gezielt aufarbeiten."],
  wort="die Übungsklausur · der Rechenweg · der Antwortsatz · das Fehlerprotokoll · der Lernplan · die Probe",
  abruf=[], merk=[
        "<b>Ablauf heute:</b> 1. Wiederholung (Teil A) · 2. Übungsklausur (Version A bis D) · 3. Besprechung mit Musterlösung · 4. Fehlerprotokoll und Lernplan.",
        f"<b>Klausur-Tipps:</b> Lies die Aufgabe zweimal. Schreibe zuerst {Gc('G')}, {Pc('P')}, {pc('p')} auf. Rechne mit Rechenweg. Mache die Probe. Schreibe einen Antwortsatz mit Einheit.",
        "<b>Einteilen:</b> Fang mit den Aufgaben an, die du sicher kannst. Bleib nicht lange an einer Aufgabe hängen."],
  bild=[("leiter", dict(rows=[(f"P gesucht:  G · p : 100", "Typ 1"), ("p gesucht:  P : G · 100", "Typ 2"), ("G gesucht:  P : p · 100", "Typ 3"), ("Faktor:  · 1,19 / · 0,75 / : 1,19", "Typ 4: Aufschlag/Abschlag"), ("Veränderung:  (neu − alt) : alt · 100", "Typ 5")], arrows=["", "", "", ""]))],
  beispiel=None,
  teile=[
   blk("aufgaben", "Teil A – Wiederholung: 12 Aufgaben quer durch alle Termine", "Rechne in dein Heft oder auf Zusatzpapier. Zuerst: Was ist gesucht?", aufg=[
       pwl("Im Lager stehen {G}. {p} % sind Sonderposten. Wie viele sind Sonderposten?", 1800, 14, "Paletten", scaf=False),
       psl("Von {G} sind {Pn} falsch gepackt. Wie viel Prozent?", 63, 180, "Paketen", scaf=False),
       gwl("{P} sind {p} % aller Artikel. Wie viele Artikel gibt es?", 84, 12, "Artikel", scaf=False),
       free("Nettopreis 2.500 €, MwSt 19 %. Bruttopreis?", "2.500 € · 1,19 = 2.975 €"),
       free("Listenpreis 360 €, Rabatt 15 %. Preis nach Rabatt?", "360 € · 0,85 = 306 €"),
       free("Die Aufträge steigen von 640 auf 800. Um wie viel Prozent?", "160 : 640 = 0,25 → +25 %"),
       pwl("Eine Lieferung wiegt {G}. {p} % Schwund. Wie viel kg?", 3200, F(3, 2), "kg", scaf=False),
       gwl("{P} sind {p} % der Lieferung. Wie groß ist die Lieferung?", 45, 9, "Kartons", scaf=False),
       free("Rechnung 4.800 €, Zahlung mit 2 % Skonto. Überweisungsbetrag?", "4.800 € · 0,98 = 4.704 €"),
       free("Bruttopreis 1.428 € (19 % MwSt). Nettopreis?", "1.428 € : 1,19 = 1.200 €"),
       psl("Das Lager hat {G}. {Pn} sind belegt. Wie hoch ist die Auslastung?", 1350, 1500, "Plätze", scaf=False),
       free("Der Bestand sinkt von 2.000 auf 1.500 Artikel. Um wie viel Prozent?", "500 : 2.000 = 0,25 → −25 %")]),
   blk("tabellefrei", "Teil B – Fehlerprotokoll (nach der Besprechung)", "Trage jede falsche Aufgabe ein. Wähle den Fehlertyp und schreibe auf, wie es richtig geht.",
       kopf=["Aufgabe", "Fehlertyp (Rechenfehler · G/P/p verwechselt · Einheit · Probe fehlt)", "So rechne ich es richtig"], breiten=[18, 70, 90], n=5),
   blk("lernplan", "Teil C – Mein Lernplan", "Kreuze an: grün = sicher · gelb = fast · rot = noch Hilfe nötig. Rote Themen übe ich zuerst.",
       themen=["T1  Anteile, Bruch, Dezimalzahl, Prozent", "T2  Prozentwert berechnen", "T3  Prozentsatz berechnen", "T4  Grundwert berechnen", "T5  Vermischte Aufgaben", "T6  Rabatt, Skonto, Aufschlag, MwSt", "T7  Prozentuale Veränderung", "T8  Lagerkennzahlen"])],
  check=["Ich habe meine Fehler im Protokoll gesammelt.", "Ich weiß, welche zwei Themen ich vor der Klausur übe."])

# ============================ T10 ============================
T(n=10, titel="Klausur und Ausblick Zinsrechnung", kurz="Klausur Prozentrechnung; danach Ausblick: Zinsen sind Prozentrechnung mit Zeit",
  ziele=["Die Klausur Prozentrechnung sicher schreiben.", "Zinsen als Prozentrechnung erkennen: Kapital = Grundwert, Zinsen = Prozentwert, Zinssatz = Prozentsatz.", "Jahreszinsen und Zinsen für Monate und Tage berechnen."],
  wort="das Kapital · der Zins / die Zinsen · der Zinssatz · das Jahr · der Monat · der Tag · der Kredit · anlegen",
  abruf=[], merk=[
        f"<b>Zinsen sind Prozentrechnung:</b> Kapital K = {Gc('Grundwert')} · Zinsen Z = {Pc('Prozentwert')} · Zinssatz p = {pc('Prozentsatz')}.",
        f"<b>Jahreszinsen:</b> Z = K · p : 100. <b>Für Monate:</b> Z = K · p : 100 · m/12. <b>Für Tage:</b> Z = K · p : 100 · t/360.",
        "<b>Rückwärts:</b> Zinssatz p = Z : K · 100 · Kapital K = Z : p · 100. Es sind dieselben Wege wie bei Termin 2 bis 4."],
  bild=[("leiter", dict(rows=[("Kapital  20.000 €  =  100 %", "Grundwert"), ("Zinssatz 6 %  →  1 % = 200 €", "Schluss auf die 1 %"), ("Jahreszinsen  =  1.200 €", "Prozentwert")], arrows=[": 100", "· 6"]))],
  beispiel=("Beispiel (vorgerechnet)", ["„Der Betrieb nimmt für einen Stapler 20.000 € Kredit auf. Zinssatz 6 % pro Jahr. Wie hoch sind die Zinsen nach einem Jahr? Nach 3 Monaten?“",
        f"{G_} = K = 20.000 € · {p_} = 6 % · {P_} = Z = gesucht.", "1 Jahr: 20.000 € · 6 : 100 = <b>1.200 €</b>.", "3 Monate: 1.200 € · 3/12 = 1.200 € : 4 = <b>300 €</b>."]),
  teile=[
   blk("aufgaben", "Teil A – Basis: Jahreszinsen", "Schema: Kapital = 100 %, Zinssatz p %. Rechne wie beim Prozentwert.", stil="scaf", aufg=[
       pwl("Ein Betrieb legt {G} für ein Jahr an. Zinssatz {p} %. Wie hoch sind die Jahreszinsen?", 5000, 4, "€"),
       pwl("{G} Guthaben bei {p} % Zinsen. Jahreszinsen?", 12000, 3, "€"),
       pwl("Kredit über {G}, Zinssatz {p} %. Wie hoch sind die Zinsen für ein Jahr?", 8000, F(5, 2), "€"),
       pwl("Kredit für einen Stapler: {G}, Zinssatz {p} %. Jahreszinsen?", 20000, 6, "€"),
       pwl("Tagesgeld {G}, Zinssatz {p} %. Jahreszinsen?", 15000, F(3, 2), "€"),
       pwl("Sparbuch {G}, Zinssatz {p} %. Jahreszinsen?", 2400, 5, "€")]),
   blk("aufgaben", "Teil B – Standard: Zinssatz, Kapital, Monate, Tage", "Schreibe: gegeben · Rechnung · Antwortsatz.", aufg=[
       psl("Auf {G} gibt es {P} Zinsen im Jahr. Wie hoch ist der Zinssatz?", 150, 3000, "€", scaf=False),
       gwl("Bei {p} % Zinsen gibt es {P} Zinsen im Jahr. Wie hoch ist das Kapital?", 480, 4, "€", scaf=False),
       free("9.000 € zu 4 % für 3 Monate. Wie hoch sind die Zinsen?", "9.000 € · 4 : 100 = 360 € (Jahr) · 360 € · 3/12 = 90 €"),
       free("18.000 € zu 5 % für 8 Monate. Wie hoch sind die Zinsen?", "18.000 € · 5 : 100 = 900 € · 900 € · 8/12 = 600 €"),
       free("7.200 € zu 2,5 % für 10 Monate. Wie hoch sind die Zinsen?", "7.200 € · 2,5 : 100 = 180 € · 180 € · 10/12 = 150 €"),
       free("12.000 € zu 3 % für 60 Tage (Jahr = 360 Tage). Wie hoch sind die Zinsen?", "12.000 € · 3 : 100 = 360 € · 360 € · 60/360 = 60 €"),
       psl("Auf {G} gibt es {P} Zinsen im Jahr. Wie hoch ist der Zinssatz?", 90, 1500, "€", scaf=False),
       gwl("Bei {p} % Zinsen gibt es {P} Zinsen im Jahr. Wie hoch ist das Kapital?", 360, 3, "€", scaf=False)]),
   blk("aufgaben", "Teil C – Profi", "Für Schnelle: mehrstufig und Vergleich.", aufg=[
       free("Kredit 20.000 € zu 6 % für 18 Monate. Wie hoch sind die Zinsen? Wie viel muss der Betrieb insgesamt zurückzahlen (ohne Tilgung)?", "12 Monate: 1.200 € · 6 Monate: 600 € → Zinsen 1.800 € · Rückzahlung 21.800 €"),
       free("Bank A: 3,2 % auf 25.000 €. Bank B: 3,5 % auf 22.000 €. Welche zahlt mehr Jahreszinsen?", "A: 800 € · B: 770 € → Bank A zahlt mehr"),
       free("Nach einem Jahr sind aus einem Kapital mit 4 % Zinsen insgesamt 2.080 € geworden. Wie hoch war das Kapital?", "Faktor 1,04 → 2.080 € : 1,04 = 2.000 €"),
       free("Zinseszins: 1.000 € zu 5 %. Nach einem Jahr werden die Zinsen mitverzinst. Wie viel € sind es nach 2 Jahren?", "1.000 € · 1,05 = 1.050 € → 1.050 € · 1,05 = 1.102,50 €"),
   ])],
  check=["Ich erkenne: Kapital = Grundwert, Zinsen = Prozentwert.", "Ich rechne Zinsen für Monate mit m/12.", "Ich weiß, wie ich die Klausur einteile."])
