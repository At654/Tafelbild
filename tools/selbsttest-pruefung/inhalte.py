# -*- coding: utf-8 -*-
"""Inhalte für „Teil 4: Prüfungstraining“ – Aufgaben im Stil der Abschlussprüfung Teil 1
(Verkäufer/in, Kaufleute im Einzelhandel), alle selbst formuliert, keine Originalaufgaben.
Modellbetrieb: Kaufhaus Hafenhaus GmbH, Bremerhaven (wie in Mission ZP).
Typen siehe selbsttest_pruefung.js."""

# ---------------------------------------------------------------- Grafiken
ORGANIGRAMM = '''<svg viewBox="0 0 720 330" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,Arial,sans-serif" role="img" aria-label="Organigramm der Hafenhaus GmbH">
<g stroke="#1F4E79" stroke-width="2" fill="none">
<line x1="360" y1="54" x2="360" y2="130"/><line x1="360" y1="90" x2="520" y2="90" stroke-dasharray="6 4"/>
<line x1="110" y1="120" x2="610" y2="120"/><line x1="110" y1="120" x2="110" y2="130"/><line x1="610" y1="120" x2="610" y2="130"/>
<line x1="360" y1="178" x2="360" y2="210"/><line x1="200" y1="200" x2="520" y2="200"/><line x1="200" y1="200" x2="200" y2="210"/><line x1="520" y1="200" x2="520" y2="210"/>
<line x1="200" y1="258" x2="200" y2="275"/></g>
<g stroke="#1F4E79" stroke-width="2">
<rect x="260" y="10" width="200" height="44" rx="6" fill="#1F4E79"/>
<rect x="520" y="70" width="180" height="40" rx="6" fill="#fff6e0" stroke-dasharray="6 4"/>
<rect x="35" y="130" width="150" height="48" rx="6" fill="#EAF1F8"/><rect x="285" y="130" width="150" height="48" rx="6" fill="#EAF1F8"/><rect x="535" y="130" width="150" height="48" rx="6" fill="#EAF1F8"/>
<rect x="130" y="210" width="140" height="48" rx="6" fill="#fff"/><rect x="290" y="210" width="140" height="48" rx="6" fill="#fff"/><rect x="450" y="210" width="140" height="48" rx="6" fill="#fff"/>
<rect x="110" y="275" width="180" height="48" rx="6" fill="#f2f2f2"/></g>
<g font-size="14" text-anchor="middle" fill="#111">
<text x="360" y="30" fill="#fff" font-weight="700">Geschäftsführung</text><text x="360" y="47" fill="#fff" font-size="12">Frau Hansen</text>
<text x="610" y="87" font-weight="700" font-size="13">Controlling</text><text x="610" y="102" font-size="12">Herr Roth</text>
<text x="110" y="150" font-weight="700">Einkauf</text><text x="110" y="168" font-size="12">Herr Brandt</text>
<text x="360" y="150" font-weight="700">Verkauf</text><text x="360" y="168" font-size="12">Frau Yilmaz</text>
<text x="610" y="150" font-weight="700">Verwaltung</text><text x="610" y="168" font-size="12">Herr Kowalski</text>
<text x="200" y="230" font-weight="700">Lebensmittel</text><text x="200" y="248" font-size="12">Frau Petersen</text>
<text x="360" y="230" font-weight="700">Textil</text><text x="360" y="248" font-size="12">Herr Lund</text>
<text x="520" y="230" font-weight="700">Haushaltswaren</text><text x="520" y="248" font-size="12">Frau Ahmadi</text>
<text x="200" y="295" font-size="12" font-weight="700">Verkäufer/innen</text><text x="200" y="313" font-size="12">Jonas, Mia, Elif, Tom</text></g>
</svg>'''

SCHAUFENSTER = '''<svg viewBox="0 0 600 330" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,Arial,sans-serif" role="img" aria-label="Schaufenster mit fünf nummerierten Stellen">
<rect x="10" y="10" width="580" height="310" rx="8" fill="#5b4636"/>
<rect x="25" y="25" width="550" height="280" fill="#eef4fa"/>
<rect x="25" y="255" width="550" height="50" fill="#d9c7a7"/>
<line x1="300" y1="25" x2="300" y2="305" stroke="#9fb3cf" stroke-dasharray="4 6"/><line x1="25" y1="165" x2="575" y2="165" stroke="#9fb3cf" stroke-dasharray="4 6"/>
<text x="300" y="20" fill="#fff" font-size="12" text-anchor="middle">Kaufhaus Hafenhaus – Schaufenster</text>
<g font-size="20" font-weight="700" text-anchor="middle" fill="#fff">
<circle cx="80" cy="65" r="20" fill="#C00000"/><text x="80" y="72">1</text>
<circle cx="300" cy="130" r="20" fill="#C00000"/><text x="300" y="137">2</text>
<circle cx="300" cy="280" r="20" fill="#C00000"/><text x="300" y="287">3</text>
<circle cx="530" cy="280" r="20" fill="#C00000"/><text x="530" y="287">4</text>
<circle cx="520" cy="65" r="20" fill="#C00000"/><text x="520" y="72">5</text></g>
<text x="560" y="160" font-size="11" fill="#5b6478" text-anchor="end">geometrische Mitte</text>
</svg>'''

def tabelle(kopf, zeilen, fuss=None):
    h = '<table><thead><tr>' + ''.join('<th>%s</th>' % k for k in kopf) + '</tr></thead><tbody>'
    for z in zeilen:
        h += '<tr>' + ''.join(('<td class="z">%s</td>' if i else '<td>%s</td>') % c for i, c in enumerate(z)) + '</tr>'
    if fuss:
        h += '<tr>' + ''.join(('<th style="text-align:right">%s</th>' if i else '<th>%s</th>') % c for i, c in enumerate(fuss)) + '</tr>'
    return h + '</tbody></table>'

def sprech(wer, text):
    return '<div class="sprech"><span class="wer">%s</span><span class="blase">%s</span></div>' % (wer, text)

# ---------------------------------------------------------------- Inhalte
DATEN = {}

# LF 4 Modul 3 – Schaufenster
DATEN["LF4_M_3_Selbsttest.html"] = {"aufgaben": [
  {"typ": "mc",
   "situation": "Die Hafenhaus GmbH dekoriert ein Fenster nur mit Laufschuhen: zwölf Modelle in verschiedenen Farben, Größen und Preislagen, aber keine andere Ware.",
   "f": "Um welche Schaufensterart handelt es sich?",
   "o": ["Spezialfenster", "Übersichtsfenster", "Durchblickfenster", "Fantasiefenster"], "r": 0,
   "e": "Ein Spezialfenster zeigt nur eine Warenart oder Warengruppe, dafür in vielen Ausführungen. Das Übersichtsfenster zeigt dagegen einen Querschnitt durch das ganze Sortiment.",
   "tipp": "Achte auf Signalwörter: „nur eine Warengruppe, viele Ausführungen“ → Spezialfenster; „große Menge, günstiger Preis“ → Stapelfenster."},
  {"typ": "mc",
   "f": "Ein Stapelfenster zeigt sehr viele gleiche Artikel. Welche Wirkung soll es beim Passanten vor allem erzielen?",
   "o": ["Die Ware wirkt besonders preisgünstig.", "Das Geschäft wirkt besonders exklusiv.", "Der Kunde kann in den Laden hineinsehen.", "Das ganze Sortiment wird vorgestellt."], "r": 0,
   "e": "Die große Menge signalisiert: Hier gibt es ein günstiges Angebot (Preiswürdigkeit)."},
  {"typ": "reihe",
   "situation": "Ein gutes Schaufenster wirkt nach der AIDA-Formel.",
   "f": "Bringe die vier Stufen in die richtige Reihenfolge.",
   "schritte": ["Attention: Der Blickfang erregt Aufmerksamkeit.", "Interest: Der Passant bleibt stehen und interessiert sich für die Ware.",
                "Desire: Der Wunsch entsteht, die Ware zu besitzen.", "Action: Der Kunde betritt das Geschäft und kauft."],
   "e": "AIDA = Attention – Interest – Desire – Action.",
   "tipp": "Die AIDA-Formel gilt für alle Werbemittel, nicht nur für das Schaufenster."},
  {"typ": "mc", "bild": SCHAUFENSTER,
   "f": "An welche Stelle gehört der Blickfang, damit er sofort gesehen wird?",
   "o": ["Stelle 1", "Stelle 2", "Stelle 3", "Stelle 4", "Stelle 5"], "r": 1,
   "e": "Der Blickfang steht im optischen Mittelpunkt. Er liegt etwas oberhalb der geometrischen Mitte, also bei Stelle 2."},
  {"typ": "mehr",
   "f": "Welche zwei Aussagen zur Gestaltung eines Schaufensters sind richtig?",
   "o": ["Waren im Schaufenster müssen gut lesbar mit dem Preis ausgezeichnet sein.",
         "Je mehr verschiedene Waren im Fenster liegen, desto besser wirkt es.",
         "Das Fenster sollte regelmäßig neu dekoriert und sauber gehalten werden.",
         "Preise dürfen fehlen, weil Kunden im Laden nachfragen können.",
         "Eine Beleuchtung ist nur nach Ladenschluss nötig."], "r": [0, 2],
   "e": "Nach der Preisangabenverordnung müssen sichtbar ausgestellte Waren einen Preis haben. Wechsel und Sauberkeit halten das Fenster interessant. „Weniger ist mehr.“"},
  {"typ": "rechnen",
   "situation": "Im Aktionsfenster liegt eine Pralinenschachtel: Inhalt 250 g, Preis 6,49 €.",
   "f": "Berechne den Grundpreis, der auf dem Preisschild stehen muss (Preis je 1 kg).",
   "einheit": "€ je kg", "loesung": 25.96, "tol": 0.01,
   "weg": "6,49 € : 250 g × 1.000 g = 25,96 € je kg",
   "tipp": "Der Grundpreis bezieht sich auf 1 kg bzw. 1 l. Rechne immer erst auf 1 g (oder 1 ml) herunter und dann auf 1.000 hoch."},
  {"typ": "mc",
   "situation": "Im Schaufenster hängt seit drei Wochen ein Schild: „Nur heute – alles 30 % günstiger!“",
   "f": "Gegen welchen Grundsatz der Werbung verstößt die Hafenhaus GmbH?",
   "o": ["Werbewahrheit", "Werbeklarheit", "Wirtschaftlichkeit der Werbung", "Wirksamkeit der Werbung"], "r": 0,
   "e": "Die Aussage „Nur heute“ ist falsch und täuscht die Kunden. Das verstößt gegen die Werbewahrheit und ist irreführende Werbung (UWG)."},
  {"typ": "rechnen",
   "situation": "Die Hafenhaus GmbH prüft den Erfolg des Laufschuh-Fensters:",
   "bild": tabelle(["Zeitraum", "Umsatz Laufschuhe"], [["2 Wochen vor der Aktion", "2.400,00 €"], ["2 Wochen mit Aktionsfenster", "3.360,00 €"]]),
   "f": "Um wie viel Prozent ist der Umsatz gestiegen?",
   "einheit": "%", "loesung": 40, "tol": 0.05,
   "weg": "3.360 € − 2.400 € = 960 € Mehrumsatz; 960 € : 2.400 € × 100 = 40 %",
   "tipp": "Grundwert ist immer der alte Wert (vor der Aktion)."},
]}

# LF 1 Modul 12 – Organisation im Betrieb
DATEN["LF1_M_12_Selbsttest.html"] = {"aufgaben": [
  {"typ": "mc", "bild": ORGANIGRAMM,
   "situation": "Du bist Auszubildende/r bei der Hafenhaus GmbH. Das Organigramm zeigt den Aufbau des Betriebs. Die gestrichelte Stelle „Controlling“ berät die Geschäftsführung.",
   "f": "Welches Leitungssystem zeigt das Organigramm?",
   "o": ["Stabliniensystem", "Einliniensystem ohne Stabsstelle", "Mehrliniensystem", "Spartenorganisation ohne Leitung"], "r": 0,
   "e": "Jede Stelle hat genau einen Vorgesetzten (Einlinie). Dazu kommt eine Stabsstelle (Controlling), die berät. Zusammen ist das ein Stabliniensystem."},
  {"typ": "mc",
   "f": "Herr Roth (Controlling) findet, dass Frau Petersen ihre Bestellungen anders planen sollte. Was darf er tun?",
   "o": ["Er berät die Geschäftsführung; Frau Petersen bekommt die Anweisung über ihre Vorgesetzten.",
         "Er erteilt Frau Petersen direkt eine Anweisung.",
         "Er kündigt Frau Petersen eine Abmahnung an.",
         "Er gibt den Verkäufer/innen der Lebensmittelabteilung neue Aufgaben."], "r": 0,
   "e": "Stabsstellen haben keine Weisungsbefugnis. Sie beraten und bereiten Entscheidungen vor."},
  {"typ": "rechnen",
   "f": "Wie groß ist die Leitungsspanne von Frau Yilmaz (Verkauf)? Zähle die Stellen, die ihr direkt unterstellt sind.",
   "einheit": "Stellen", "loesung": 3, "tol": 0,
   "weg": "Direkt unter Frau Yilmaz: Lebensmittel, Textil, Haushaltswaren = 3",
   "e": "Die Leitungsspanne ist die Zahl der direkt unterstellten Mitarbeiter/innen."},
  {"typ": "mc",
   "situation": "Verkäufer Jonas (Lebensmittel) bemerkt, dass vom Einkauf immer wieder zu wenig Milch bestellt wird.",
   "f": "Wie geht Jonas im Einliniensystem richtig vor (Dienstweg)?",
   "o": ["Er wendet sich an Frau Petersen, die die Sache weitergibt.", "Er ruft direkt Herrn Brandt im Einkauf an und fordert mehr Milch.",
         "Er bestellt die Milch selbst beim Lieferanten.", "Er schreibt sofort an die Geschäftsführung."], "r": 0,
   "e": "Der Dienstweg führt immer über den direkten Vorgesetzten. Nachteil des Einliniensystems: Der Weg kann lang sein."},
  {"typ": "mc",
   "f": "Nach welchem Merkmal sind die Abteilungen Lebensmittel, Textil und Haushaltswaren gebildet?",
   "o": ["Nach Objekten (Warengruppen)", "Nach Verrichtungen (Funktionen)", "Nach Regionen", "Nach Kundengruppen"], "r": 0,
   "e": "Einkauf, Verkauf, Verwaltung sind Funktionen (Verrichtungen). Lebensmittel, Textil, Haushaltswaren sind Warengruppen, also Objekte."},
  {"typ": "mehr",
   "f": "Welche zwei Aussagen zum Einliniensystem sind richtig?",
   "o": ["Jede/r Mitarbeiter/in hat genau eine/n direkte/n Vorgesetzte/n.", "Der Dienstweg kann lang und langsam sein.",
         "Fachleute aus anderen Abteilungen geben direkt Anweisungen.", "Mitarbeiter/innen bekommen oft widersprüchliche Anweisungen von mehreren Chefs.",
         "Stabsstellen haben dort volle Weisungsbefugnis."], "r": [0, 1],
   "e": "Klare Zuständigkeit ist der Vorteil, der lange Dienstweg der Nachteil. Mehrere Vorgesetzte gibt es im Mehrliniensystem."},
  {"typ": "rechnen",
   "bild": tabelle(["Bereich", "Mitarbeiter/innen"], [["Einkauf", "6"], ["Verkauf", "42"], ["Verwaltung", "8"]], ["Gesamt", "56"]),
   "f": "Wie viel Prozent der Belegschaft arbeiten im Verkauf?",
   "einheit": "%", "loesung": 75, "tol": 0.05,
   "weg": "42 : 56 × 100 = 75 %"},
  {"typ": "reihe",
   "situation": "Zur Ablauforganisation gehört auch eine feste Reihenfolge bei der Warenannahme. Der Fahrer steht mit der Lieferung an der Rampe.",
   "f": "Bringe die Schritte in die richtige Reihenfolge.",
   "schritte": ["Lieferschein mit der Bestellung vergleichen (richtige Anschrift, richtige Ware?)",
                "Anzahl der Packstücke zählen und Verpackung auf Schäden prüfen",
                "Empfang auf dem Lieferschein quittieren – Schäden dabei vermerken",
                "Ware auspacken und den Inhalt unverzüglich prüfen"],
   "e": "Was man äußerlich sieht, wird geprüft, solange der Fahrer da ist. Den Inhalt prüft man unverzüglich nach dem Auspacken.",
   "tipp": "Versteckte Mängel müssen unverzüglich nach der Entdeckung gemeldet werden."},
]}

# LF 2 Modul 12 – Konfliktlösung und Beschwerden
DATEN["LF2_M_12_Selbsttest.html"] = {"aufgaben": [
  {"typ": "mc",
   "situation": "Eine Kundin der Hafenhaus GmbH ist verärgert: Sie musste 15 Minuten an der Kasse warten, weil nur eine Kasse geöffnet war.",
   "f": "Wie nennt man diese Äußerung der Kundin?",
   "o": ["Beschwerde – sie ist unzufrieden mit dem Service.", "Reklamation – die Ware hat einen Mangel.", "Umtausch – sie möchte andere Ware.", "Garantiefall – der Hersteller muss zahlen."], "r": 0,
   "e": "Eine Beschwerde betrifft Service, Verhalten oder Abläufe. Eine Reklamation betrifft mangelhafte Ware und gibt dem Kunden gesetzliche Rechte."},
  {"typ": "mc",
   "bild": sprech("🙎‍♀️", "„Das ist ja unmöglich! Eine Viertelstunde stehe ich hier an!“"),
   "f": "Welche Antwort des Verkäufers ist am besten?",
   "o": ["„Das tut mir leid, dass Sie so lange warten mussten. Danke, dass Sie es mir sagen – ich öffne sofort eine zweite Kasse.“",
         "„Dafür kann ich nichts, meine Kollegin ist krank.“", "„Die anderen Kunden warten doch auch.“", "„Jetzt beruhigen Sie sich erst einmal!“"], "r": 0,
   "e": "Verständnis zeigen, bedanken, nicht rechtfertigen und eine Lösung anbieten."},
  {"typ": "reihe",
   "f": "Bringe die Schritte eines Beschwerdegesprächs in die richtige Reihenfolge.",
   "schritte": ["Zuhören und den Kunden ausreden lassen", "Verständnis zeigen und für den Hinweis danken",
                "Den Sachverhalt mit Fragen klären", "Eine Lösung anbieten", "Die Lösung umsetzen und freundlich verabschieden"],
   "e": "Erst die Gefühle (zuhören, Verständnis), dann die Sache (klären, lösen)."},
  {"typ": "mc",
   "situation": "Ein Kunde bringt nach drei Wochen einen Wasserkocher zurück. Das Gerät schaltet sich nicht mehr ab. Den Kassenbon hat er dabei.",
   "f": "Welches Recht hat der Kunde zuerst?",
   "o": ["Nacherfüllung: Er wählt zwischen Reparatur und einem neuen Wasserkocher.", "Sofort das Geld zurück (Rücktritt vom Vertrag).",
         "Nur einen Gutschein.", "Keines – er muss sich an den Hersteller wenden."], "r": 0,
   "e": "Bei mangelhafter Ware hat der Käufer zuerst das Recht auf Nacherfüllung. Erst wenn sie scheitert, kommen Rücktritt, Minderung oder Schadensersatz.",
   "tipp": "Vertragspartner ist der Händler, nicht der Hersteller."},
  {"typ": "mehr",
   "f": "Welche zwei Aussagen sind richtig?",
   "o": ["Bei neuer Ware beträgt die gesetzliche Gewährleistung zwei Jahre.", "Der Umtausch einwandfreier Ware ist eine freiwillige Kulanz des Händlers.",
         "Eine Garantie ist für jeden Hersteller gesetzlich vorgeschrieben.", "Reklamationen sind nur innerhalb von 14 Tagen möglich.",
         "Eine Beschwerde gibt dem Kunden immer ein Recht auf Geld zurück."], "r": [0, 1],
   "e": "Gewährleistung ist gesetzlich (2 Jahre). Garantie und Umtausch einwandfreier Ware sind freiwillig."},
  {"typ": "rechnen",
   "situation": "Eine Kundin hat eine Jacke für 129,90 € gekauft. Sie hat einen kleinen Webfehler. Die Kundin behält die Jacke und bekommt 20 % Preisnachlass (Minderung).",
   "f": "Wie viel Euro bekommt die Kundin zurück?",
   "einheit": "€", "loesung": 25.98, "tol": 0.01,
   "weg": "129,90 € × 20 : 100 = 25,98 €"},
  {"typ": "rechnen",
   "situation": "Die Filialleitung wertet die Beschwerden im November aus:",
   "bild": tabelle(["Grund der Beschwerde", "Anzahl"], [["Wartezeit an der Kasse", "18"], ["Unfreundliche Bedienung", "9"], ["Ware nicht vorrätig", "21"], ["Falscher Preis an der Kasse", "12"]], ["Gesamt", "60"]),
   "f": "Wie viel Prozent der Beschwerden betreffen die Wartezeit an der Kasse?",
   "einheit": "%", "loesung": 30, "tol": 0.05,
   "weg": "18 : 60 × 100 = 30 %"},
  {"typ": "mc",
   "situation": "Ein Kunde wird immer lauter und beleidigt den Verkäufer vor anderen Kunden.",
   "f": "Wie verhält sich der Verkäufer richtig?",
   "o": ["Ruhig bleiben, nicht persönlich nehmen und eine/n Vorgesetzte/n dazuholen.", "Genauso laut zurückreden, damit der Kunde aufhört.",
         "Den Kunden einfach stehen lassen.", "Dem Kunden recht geben und ihm alles schenken."], "r": 0,
   "e": "Sachlich bleiben und deeskalieren. Hilfe holen oder das Gespräch an einen ruhigeren Ort verlegen."},
]}
