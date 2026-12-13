# -*- coding: utf-8 -*-
"""Inhalte für „Teil 4: Prüfungstraining“ – Aufgaben im Stil der Abschlussprüfung Teil 1
(Verkäufer/in, Kaufleute im Einzelhandel), alle selbst formuliert, keine Originalaufgaben.
Modellbetrieb: Kaufhaus Hafenhaus GmbH, Bremerhaven (wie in Mission ZP).
Typen siehe selbsttest_pruefung.js."""

# ---------------------------------------------------------------- Grafiken
ORGANIGRAMM = '''<svg viewBox="0 0 720 330" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,Arial,sans-serif" role="img" aria-label="Organigramm der Hafenhaus GmbH">
<g stroke="#1F4E79" stroke-width="2" fill="none">
<line x1="360" y1="54" x2="360" y2="130"/><line x1="110" y1="120" x2="610" y2="120"/><line x1="110" y1="120" x2="110" y2="130"/><line x1="610" y1="120" x2="610" y2="130"/>
<line x1="360" y1="178" x2="360" y2="210"/><line x1="200" y1="200" x2="520" y2="200"/><line x1="200" y1="200" x2="200" y2="210"/><line x1="520" y1="200" x2="520" y2="210"/>
<line x1="200" y1="258" x2="200" y2="275"/></g>
<g stroke="#1F4E79" stroke-width="2">
<rect x="260" y="10" width="200" height="44" rx="6" fill="#1F4E79"/>
<rect x="35" y="130" width="150" height="48" rx="6" fill="#EAF1F8"/><rect x="285" y="130" width="150" height="48" rx="6" fill="#EAF1F8"/><rect x="535" y="130" width="150" height="48" rx="6" fill="#EAF1F8"/>
<rect x="130" y="210" width="140" height="48" rx="6" fill="#fff"/><rect x="290" y="210" width="140" height="48" rx="6" fill="#fff"/><rect x="450" y="210" width="140" height="48" rx="6" fill="#fff"/>
<rect x="110" y="275" width="180" height="48" rx="6" fill="#f2f2f2"/></g>
<g font-size="14" text-anchor="middle" fill="#111">
<text x="360" y="30" fill="#fff" font-weight="700">Geschäftsführung</text><text x="360" y="47" fill="#fff" font-size="12">Frau Hansen</text>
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
# Grundsatz: Jede Aufgabe gehört in das Modul, in dessen Arbeitsblatt das Thema behandelt wird.
DATEN = {}

DIENSTPLAN = tabelle(["Tag", "Dienst von – bis", "Pause"],
  [["Montag", "8:00 – 16:30 Uhr", "30 Min."], ["Dienstag", "frei", "–"], ["Mittwoch", "9:00 – 18:00 Uhr", "60 Min."],
   ["Donnerstag", "12:00 – 20:00 Uhr", "30 Min."], ["Freitag", "8:00 – 14:00 Uhr", "keine"], ["Samstag", "9:00 – 15:00 Uhr", "30 Min."]])

# LF 4 Modul 3 – Schaufenster (Arbeitsblatt: Aufgaben, 10 Grundsätze, 5 Typen, Blickfang nicht mittig)
DATEN["LF4_M_3_Selbsttest.html"] = {"aufgaben": [
  {"typ": "mc",
   "situation": "Die Hafenhaus GmbH dekoriert ein Fenster zum Valentinstag: Pralinen, Parfüm und Schmuck auf roten Podesten, dazu ein großes Schild „Am 14. Februar ist Valentinstag“.",
   "f": "Welcher Schaufenstertyp ist das?",
   "o": ["Anlassfenster", "Übersichtsfenster", "Stapelfenster", "Durchblickfenster"], "r": 0,
   "e": "Das Fenster ist auf einen bestimmten Anlass (Valentinstag) ausgerichtet.",
   "tipp": "Merke die fünf Typen: Übersicht (Sortiment) · Fantasie (Szene) · Stapel (Menge) · Durchblick (in den Laden) · Anlass."},
  {"typ": "mc",
   "situation": "Ein Juweliergeschäft hat ein Fenster ohne Rückwand. Darin stehen nur zwei Ketten auf Glasstelen. Man sieht direkt in den eleganten Verkaufsraum.",
   "f": "Welcher Schaufenstertyp ist das?",
   "o": ["Durchblickfenster", "Stapelfenster", "Übersichtsfenster", "Anlassfenster"], "r": 0,
   "e": "Beim Durchblickfenster wird der Laden selbst zum Schaufenster."},
  {"typ": "mc",
   "f": "Ein Stapelfenster zeigt sehr viele gleiche Artikel. Welche Wirkung soll es beim Passanten vor allem erzielen?",
   "o": ["Die Ware wirkt besonders preisgünstig.", "Das Geschäft wirkt besonders exklusiv.", "Der Kunde kann in den Laden hineinsehen.", "Das ganze Sortiment wird vorgestellt."], "r": 0,
   "e": "Die große Menge zeigt: Hier gibt es ein günstiges Angebot."},
  {"typ": "mc", "bild": SCHAUFENSTER,
   "f": "An welche Stelle gehört der Blickfang, damit er sofort gesehen wird?",
   "o": ["Stelle 1", "Stelle 2", "Stelle 3", "Stelle 4", "Stelle 5"], "r": 1,
   "e": "Der Blickfang steht nicht genau in der Mitte, sondern etwas darüber. Das ist Stelle 2.",
   "tipp": "Prüfungsklassiker: „Der Blickfang steht genau in der Mitte“ ist FALSCH."},
  {"typ": "mehr",
   "f": "Welche zwei Aufgaben hat ein Schaufenster?",
   "o": ["Passanten ins Geschäft locken", "Das Image des Geschäfts zeigen", "Ware lagern, die im Laden keinen Platz hat",
         "Die Kasse entlasten", "Preise vor der Konkurrenz verbergen"], "r": [0, 1],
   "e": "Aufgaben: auffallen · informieren · Gefühle wecken · ins Geschäft locken · Image zeigen."},
  {"typ": "mc",
   "situation": "Mitte Februar steht im Fenster eines Spielwarengeschäfts noch die Weihnachtsdekoration.",
   "f": "Gegen welchen Grundsatz verstößt das Geschäft?",
   "o": ["Das Fenster regelmäßig neu dekorieren", "Weniger ist mehr", "Licht auch am Tag", "Fern- und Nahwirkung"], "r": 0,
   "e": "Ein altes Fenster wirkt ungepflegt. Passanten sehen nichts Neues und gehen vorbei."},
  {"typ": "mehr",
   "f": "Welche zwei Aussagen zur Gestaltung eines Schaufensters sind richtig?",
   "o": ["Die Waren im Fenster tragen gut lesbare Preise.", "Je mehr Waren im Fenster liegen, desto besser wirkt es.",
         "Das Fenster wird auch tagsüber beleuchtet.", "Preise dürfen fehlen, weil Kunden im Laden fragen können.",
         "Kleine Schäden an der Deko fallen Passanten nicht auf."], "r": [0, 2],
   "e": "Grundsätze: Infos und Preise · Licht auch tags · weniger ist mehr · sauber und heil."},
]}

# LF 1 Modul 12 – Organisation im Betrieb (Stelle, Instanz, Abteilung, Organigramm, Aufbau/Ablauf, Funktionen/Objekte, Dienstplan)
DATEN["LF1_M_12_Selbsttest.html"] = {"aufgaben": [
  {"typ": "mc", "bild": ORGANIGRAMM,
   "situation": "Du bist Auszubildende/r bei der Hafenhaus GmbH. Das Organigramm zeigt den Aufbau des Betriebs.",
   "f": "Welche der folgenden Stellen ist KEINE Instanz?",
   "o": ["Verkäuferin Mia", "Frau Petersen (Leitung Lebensmittel)", "Frau Yilmaz (Leitung Verkauf)", "Frau Hansen (Geschäftsführung)"], "r": 0,
   "e": "Eine Instanz ist eine Stelle mit Weisungsbefugnis. Mia führt Aufgaben aus, sie leitet niemanden."},
  {"typ": "mc",
   "f": "Nach welchem Merkmal sind Einkauf, Verkauf und Verwaltung im Organigramm gegliedert?",
   "o": ["Nach Funktionen", "Nach Objekten (Warengruppen)", "Nach Kundengruppen", "Nach Regionen"], "r": 0,
   "e": "Einkauf, Verkauf, Verwaltung sind Aufgabenbereiche, also Funktionen."},
  {"typ": "mc",
   "f": "Nach welchem Merkmal sind die Abteilungen Lebensmittel, Textil und Haushaltswaren gebildet?",
   "o": ["Nach Objekten (Warengruppen)", "Nach Funktionen", "Nach Kundengruppen", "Nach Regionen"], "r": 0,
   "e": "Lebensmittel, Textil, Haushaltswaren sind Warengruppen, also Objekte.",
   "tipp": "Größere Betriebe gliedern oft nach Objekten, kleinere eher nach Funktionen."},
  {"typ": "mc",
   "situation": "In der Hafenhaus GmbH hängt eine Checkliste: „Pfandautomat leeren: 1. Automat ausschalten, 2. Behälter wechseln, 3. Innenraum reinigen, 4. Automat einschalten und testen.“",
   "f": "Zu welchem Bereich der Organisation gehört diese Checkliste?",
   "o": ["Ablauforganisation", "Aufbauorganisation", "Organigramm", "Stellenbeschreibung"], "r": 0,
   "e": "Die Checkliste regelt, WIE gearbeitet wird. Das ist Ablauforganisation (Arbeitsanweisung)."},
  {"typ": "mehr",
   "f": "Welche zwei Beispiele gehören zur Aufbauorganisation?",
   "o": ["Frau Petersen leitet ab März die Lebensmittelabteilung.", "Im Organigramm steht die Verwaltung direkt unter der Geschäftsführung.",
         "Die Kasse wird abends nach einer festen Checkliste abgerechnet.", "Neue Ware wird erst gezählt, dann geprüft, dann eingeräumt.",
         "Vor Ladenöffnung werden die Kühltheken nach Plan kontrolliert."], "r": [0, 1],
   "e": "Aufbau = WER ist wofür zuständig? Ablauf = WIE wird gearbeitet?"},
  {"typ": "mehr",
   "f": "Mit welchen zwei Schritten gelingt eine gute Zeiteinteilung?",
   "o": ["Aufgaben nach Wichtigkeit und Dringlichkeit ordnen", "Sich an den Dienstplan halten",
         "Unangenehme Aufgaben immer aufschieben", "Jede neue Aufgabe sofort beginnen, auch wenn eine andere wichtiger ist",
         "Möglichst viele Aufgaben gleichzeitig anfangen"], "r": [0, 1],
   "e": "Wichtiges zuerst – und der Dienstplan gibt allen Sicherheit."},
  {"typ": "rechnen", "bild": DIENSTPLAN,
   "situation": "Das ist der Dienstplan von Verkäuferin Mia für die nächste Woche.",
   "f": "Wie viele Stunden arbeitet Mia in dieser Woche? (Pausen zählen nicht zur Arbeitszeit.)",
   "einheit": "Stunden", "loesung": 35, "tol": 0.01,
   "weg": "Mo 8 h + Mi 8 h + Do 7,5 h + Fr 6 h + Sa 5,5 h = 35 Stunden (jeweils Dienstzeit minus Pause)"},
  {"typ": "reihe",
   "situation": "Die Arbeitsanweisung „Neue Ware“ legt die Reihenfolge fest.",
   "f": "Bringe die Schritte in die richtige Reihenfolge.",
   "schritte": ["Die Ware zählen", "Die Ware prüfen", "Die Ware einräumen"],
   "e": "Eine Arbeitsanweisung sorgt dafür, dass alle gleich arbeiten – das ist Ablauforganisation."},
]}

# LF 2 Modul 12 – Konfliktlösung und Beschwerden (Vier-Schritt-Methode, Einwände, Checkliste, Konflikt)
DATEN["LF2_M_12_Selbsttest.html"] = {"aufgaben": [
  {"typ": "mc",
   "situation": "Eine Kundin der Hafenhaus GmbH ist verärgert: Sie musste 15 Minuten an der Kasse warten, weil nur eine Kasse geöffnet war.",
   "f": "Wie nennt man diese Äußerung der Kundin?",
   "o": ["Beschwerde – sie ist unzufrieden mit dem Service.", "Reklamation – die Ware hat einen Mangel.", "Kaufsignal – sie möchte kaufen.", "Vorwand – sie möchte gehen."], "r": 0,
   "e": "Eine Beschwerde betrifft Service, Verhalten oder Abläufe. Eine Reklamation betrifft mangelhafte Ware."},
  {"typ": "mc",
   "bild": sprech("🙎‍♀️", "„Das ist ja unmöglich! Eine Viertelstunde stehe ich hier an!“"),
   "f": "Welche Antwort des Verkäufers ist am besten?",
   "o": ["„Das ärgert Sie, das kann ich gut verstehen. Danke, dass Sie es mir sagen – ich öffne sofort eine zweite Kasse.“",
         "„Dafür kann ich nichts, meine Kollegin ist krank.“", "„Die anderen Kunden warten doch auch.“", "„Jetzt beruhigen Sie sich erst einmal!“"], "r": 0,
   "e": "Verständnis zeigen, bedanken, nicht rechtfertigen und eine Lösung anbieten."},
  {"typ": "reihe",
   "f": "Bringe die Vier-Schritt-Methode in die richtige Reihenfolge.",
   "schritte": ["Überprüfen: Ist der Einwand echt oder unecht?", "Ernst nehmen: ausreden lassen, nachfragen",
                "Entkräften: Lösung oder Argument anbieten", "Fortsetzen: das Verkaufsgespräch weiterführen"],
   "e": "Die Reihenfolge ist immer: überprüfen – ernst nehmen – entkräften – fortsetzen. Wer Schritt 2 überspringt, macht den Konflikt größer."},
  {"typ": "mc",
   "situation": "Ein Kunde möchte einen Esstisch in Weiß. Die Hafenhaus GmbH führt das Modell nur in Eiche und Nussbaum.",
   "f": "Wie reagiert die Verkäuferin richtig?",
   "o": ["Ehrlich sagen, dass es die Farbe nicht gibt, Verständnis zeigen und – wenn möglich – eine Bestellmöglichkeit nennen.",
         "So lange argumentieren, bis der Kunde Eiche nimmt.", "Behaupten, Weiß sei sowieso aus der Mode.", "Den Kunden ohne Antwort stehen lassen."], "r": 0,
   "e": "Dieser Einwand lässt sich nicht entkräften. Dann gibt es kein weiteres Argument, sondern Ehrlichkeit und einen freundlichen Abschluss."},
  {"typ": "mehr",
   "f": "Welche zwei Verhaltensweisen stehen auf der Checkliste „Verhalten bei Kundeneinwänden“?",
   "o": ["Den Kunden ausreden lassen", "Ruhig und sachlich bleiben", "Den Kunden belehren, wenn er sich irrt",
         "Den Fehler des Kunden vor anderen Kunden deutlich machen", "Sofort sagen: „Da sind Sie selbst schuld.“"], "r": [0, 1],
   "e": "Nicht belehren und den Kunden nicht vor anderen bloßstellen."},
  {"typ": "mc",
   "situation": "Ein Kunde wird laut und beschimpft die Auszubildende vor anderen Kunden.",
   "f": "Wie verhält sich die Auszubildende richtig?",
   "o": ["Ruhig bleiben, nicht zurückschimpfen und, wenn nötig, eine erfahrene Kollegin oder die Abteilungsleitung dazuholen.",
         "Genauso laut zurückreden, damit der Kunde aufhört.", "Den Kunden einfach stehen lassen.", "Dem Kunden alles schenken, damit er geht."], "r": 0,
   "e": "Verständnis für die Sache zeigen, nicht für die Beleidigung. Danach das Gespräch im Team nachbesprechen."},
]}

# LF 4 Modul 10 – Preisauszeichnung (Grundpreis je 1 kg / 1 l)
DATEN["LF4_M_10_Selbsttest.html"] = {"aufgaben": [
  {"typ": "rechnen",
   "situation": "Im Regal der Hafenhaus GmbH steht eine Pralinenschachtel: Inhalt 250 g, Preis 6,49 €.",
   "f": "Berechne den Grundpreis für das Preisschild (Preis je 1 kg).",
   "einheit": "€ je kg", "loesung": 25.96, "tol": 0.01,
   "weg": "6,49 € : 0,25 kg = 25,96 € je kg",
   "tipp": "Seit Mai 2022 gilt der Grundpreis nur noch je 1 kg oder 1 l: Preis ÷ Menge in kg oder l."},
  {"typ": "rechnen",
   "situation": "Eine Flasche Apfelsaft enthält 0,75 l und kostet 2,19 €.",
   "f": "Berechne den Grundpreis je 1 l. Runde auf zwei Nachkommastellen.",
   "einheit": "€ je l", "loesung": 2.92, "tol": 0.01,
   "weg": "2,19 € : 0,75 l = 2,92 € je l"},
  {"typ": "mehr",
   "f": "Welche zwei Angaben müssen auf dem Preisschild einer Packung Kaffee stehen?",
   "o": ["Der Gesamtpreis einschließlich Umsatzsteuer", "Der Grundpreis je 1 kg", "Der Einkaufspreis",
         "Der Name des Lieferanten", "Der Preis ohne Umsatzsteuer"], "r": [0, 1],
   "e": "Pflicht: Gesamtpreis (inkl. Umsatzsteuer), Warenbezeichnung, Menge und Grundpreis."},
]}

# LF 5 Modul 2 – Werbegrundsätze und Werbebotschaft (vier Grundsätze, AIDA)
DATEN["LF5_M_2_Selbsttest.html"] = {"aufgaben": [
  {"typ": "reihe",
   "situation": "Eine gute Anzeige wirkt nach der AIDA-Formel.",
   "f": "Bringe die vier Stufen in die richtige Reihenfolge.",
   "schritte": ["Attention – Aufmerksamkeit: Die Anzeige fällt auf.", "Interest – Interesse: Der Kunde liest weiter.",
                "Desire – Besitzwunsch: Der Kunde möchte die Ware haben.", "Action – Kaufentschluss: Der Kunde kauft."],
   "e": "AIDA = Attention – Interest – Desire – Action."},
  {"typ": "mc",
   "situation": "Die Hafenhaus GmbH wirbt für Rollatoren mit einer Anzeige in einer Zeitschrift für Jugendliche.",
   "f": "Gegen welchen Werbegrundsatz verstößt die Anzeige?",
   "o": ["Wirksam", "Klar und wahr", "Einheitlich, stetig, einprägsam", "Wirtschaftlich"], "r": 0,
   "e": "Wirksam heißt: auf die Zielgruppe abgestimmt. Jugendliche brauchen in der Regel keinen Rollator."},
  {"typ": "mc",
   "situation": "Eine Anzeige verspricht: „Unser Kaffee – wissenschaftlich getestet, der beste der Welt!“ Einen Test hat es nie gegeben.",
   "f": "Gegen welchen Werbegrundsatz verstößt die Anzeige?",
   "o": ["Klar und wahr", "Wirksam", "Einheitlich, stetig, einprägsam", "Wirtschaftlich"], "r": 0,
   "e": "Werbung darf nicht täuschen."},
  {"typ": "mc",
   "situation": "Eine Werbeaktion hat 5.000 € gekostet. Sie hat 1.200 € zusätzlichen Umsatz gebracht.",
   "f": "Welcher Werbegrundsatz ist nicht erfüllt?",
   "o": ["Wirtschaftlich", "Klar und wahr", "Wirksam", "Einheitlich, stetig, einprägsam"], "r": 0,
   "e": "Wirtschaftlich heißt: Der Erfolg ist größer als die Kosten."},
]}

# LF 5 Modul 5 – Werbeerfolgskontrolle (Erfolg der Werbung in %, Werberendite)
DATEN["LF5_M_5_Selbsttest.html"] = {"aufgaben": [
  {"typ": "rechnen",
   "situation": "Die Hafenhaus GmbH lädt 150 Stammkunden per Brief zu einem Kochabend ein. 42 von ihnen kaufen an diesem Abend etwas.",
   "f": "Berechne den Erfolg der Werbung in Prozent.",
   "einheit": "%", "loesung": 28, "tol": 0.05,
   "weg": "42 × 100 ÷ 150 = 28 %"},
  {"typ": "rechnen",
   "situation": "Die Hafenhaus GmbH prüft eine Werbeaktion für Laufschuhe:",
   "bild": tabelle(["", "Betrag"], [["Umsatz 2 Wochen vor der Aktion", "2.400,00 €"], ["Umsatz 2 Wochen mit Aktion", "3.360,00 €"], ["Werbekosten", "480,00 €"]]),
   "f": "Berechne die Werberendite in Prozent.",
   "einheit": "%", "loesung": 200, "tol": 0.05,
   "weg": "Umsatzzuwachs: 3.360 € − 2.400 € = 960 €; Werberendite: 960 × 100 ÷ 480 = 200 %",
   "tipp": "Erst den Umsatzzuwachs ausrechnen, dann durch die Werbekosten teilen."},
  {"typ": "mc",
   "f": "Welche Maßnahme ist eine NICHT wirtschaftliche Werbeerfolgskontrolle?",
   "o": ["Kunden werden gefragt, ob sie den neuen Slogan kennen.", "Der Umsatz vor und nach der Aktion wird verglichen.",
         "Die Zahl der Kassenbons wird ausgewertet.", "Die Absatzzahlen aus der Warenwirtschaft werden verglichen."], "r": 0,
   "e": "Nicht wirtschaftlich = Wirkung auf die Kunden (Bekanntheit, Einstellung). Wirtschaftlich = Zahlen wie Umsatz, Absatz, Kassenbons."},
]}

# LF 5 Modul 8 – Das UWG (irreführende Werbung, Mondpreis, Lockangebot)
DATEN["LF5_M_8_Selbsttest.html"] = {"aufgaben": [
  {"typ": "mc",
   "situation": "Im Schaufenster eines Geschäfts hängt seit drei Wochen ein Schild: „Nur heute – alles 30 % günstiger!“",
   "f": "Wie ist diese Werbung nach dem UWG zu beurteilen?",
   "o": ["Irreführende Werbung – die Angabe „nur heute“ ist unwahr.", "Erlaubt, weil der Preisnachlass wirklich gewährt wird.",
         "Unzumutbare Belästigung", "Ein Lockangebot"], "r": 0,
   "e": "Eine unwahre Angabe täuscht die Kunden. Das ist eine irreführende geschäftliche Handlung."},
  {"typ": "mc",
   "situation": "Ein Fernseher wird mit „statt 899 € – jetzt nur 599 €“ beworben. Für 899 € wurde er nie verkauft.",
   "f": "Wie nennt man den Preis von 899 €?",
   "o": ["Mondpreis", "Lockangebot", "Grundpreis", "Richtpreis"], "r": 0,
   "e": "Ein Mondpreis ist ein „durchgestrichener“ Preis, der nie ernsthaft verlangt wurde. Das ist irreführend."},
  {"typ": "mc",
   "situation": "Ein Prospekt bewirbt eine Kaffeemaschine zum Sonderpreis. Das Geschäft hat nur drei Stück vorrätig. Nach einer Stunde ist sie ausverkauft.",
   "f": "Wie nennt man diese Werbung?",
   "o": ["Lockangebot", "Mondpreis", "Vergleichende Werbung", "Werbegeschenk"], "r": 0,
   "e": "Der Vorrat muss für die Nachfrage reichen – als Faustregel etwa zwei Tage."},
]}

# LF 7 Modul 1 – Ware annehmen: die äußere Prüfung
DATEN["LF7_M_1_Selbsttest.html"] = {"aufgaben": [
  {"typ": "reihe",
   "situation": "Ein Lkw liefert Ware an die Hafenhaus GmbH. Der Fahrer wartet an der Rampe.",
   "f": "Bringe die Schritte der Warenannahme in die richtige Reihenfolge.",
   "schritte": ["Die Empfängeranschrift auf dem Lieferschein prüfen", "Anzahl und Zustand der Packstücke von außen prüfen",
                "Den Lieferschein unterschreiben – danach fährt der Fahrer", "Auspacken und den Inhalt prüfen (Art, Menge, Güte)",
                "Den Wareneingang im Warenwirtschaftssystem erfassen"],
   "e": "Von außen wird geprüft, solange der Fahrer da ist. Den Inhalt prüft man erst danach (innere Prüfung).",
   "tipp": "Prüfungsantwort: In Anwesenheit des Fahrers prüfe ich Empfängeranschrift, Anzahl der Packstücke und äußere Beschaffenheit."},
  {"typ": "mc",
   "situation": "Von zwölf Kartons ist einer stark eingedrückt. Alle anderen sind in Ordnung.",
   "f": "Was machst du richtig?",
   "o": ["Unter Vorbehalt annehmen, den Schaden im Schadensprotokoll festhalten und vom Fahrer unterschreiben lassen.",
         "Alles annehmen und nichts sagen – den Inhalt prüft man ja später.", "Den Karton selbst öffnen, während der Fahrer schon losfährt.",
         "Die Unterschrift verweigern, aber die Ware behalten."], "r": 0,
   "e": "Nur jetzt kann der Schaden zusammen mit dem Fahrer festgehalten werden. Später glaubt das niemand mehr."},
  {"typ": "mc",
   "f": "Was bestätigst du mit deiner Unterschrift auf dem Lieferschein?",
   "o": ["Den Empfang der Packstücke", "Dass der Inhalt aller Kartons mangelfrei ist", "Dass die Rechnung richtig ist", "Dass die Ware schon bezahlt ist"], "r": 0,
   "e": "Die Unterschrift ist eine Empfangsbestätigung. Sie bestätigt nicht, dass der Inhalt in Ordnung ist."},
  {"typ": "mehr",
   "f": "Welche zwei Dinge prüfst du, solange der Fahrer noch da ist?",
   "o": ["Die Empfängeranschrift", "Die Anzahl der Packstücke", "Das Mindesthaltbarkeitsdatum jeder einzelnen Dose",
         "Ob die Rechnung rechnerisch stimmt", "Die Farbe jedes einzelnen Artikels"], "r": [0, 1],
   "e": "Dazu kommt die äußere Beschaffenheit der Verpackung. Den Inhalt prüfst du erst nach dem Auspacken."},
]}

# LF 10 Modul 5 – Rechte des Kunden bei mangelhafter Ware
DATEN["LF10_M_5_Selbsttest.html"] = {"aufgaben": [
  {"typ": "mc",
   "situation": "Ein Kunde bringt nach drei Wochen einen Wasserkocher zurück. Das Gerät schaltet sich nicht mehr ab. Den Kassenbon hat er dabei.",
   "f": "Welches Recht hat der Kunde zuerst?",
   "o": ["Nacherfüllung: Er wählt zwischen Reparatur und einem neuen Wasserkocher.", "Sofort das Geld zurück (Rücktritt vom Kaufvertrag).",
         "Nur einen Gutschein.", "Keines – er muss sich an den Hersteller wenden."], "r": 0,
   "e": "Zuerst kommt die Nacherfüllung (Nachbesserung oder Ersatzlieferung). Erst wenn sie scheitert: Rücktritt, Minderung, Schadensersatz.",
   "tipp": "Vertragspartner ist der Händler, nicht der Hersteller."},
  {"typ": "mehr",
   "f": "Welche zwei Aussagen sind richtig?",
   "o": ["Bei neuer Ware beträgt die Gewährleistungsfrist zwei Jahre ab Übergabe.", "Eine Garantie ist eine freiwillige Leistung.",
         "Jeder Hersteller muss eine Garantie geben.", "Die Beweislastumkehr gilt nur sechs Monate.",
         "Die Minderung ist ein vorrangiges Recht."], "r": [0, 1],
   "e": "Gewährleistung = Gesetz, 2 Jahre. Garantie = freiwillig. Beweislastumkehr seit 2022: 1 Jahr. Minderung ist nachrangig."},
  {"typ": "mc",
   "situation": "Acht Monate nach dem Kauf löst sich bei einem Sessel eine Naht. Der Händler meint, die Kundin habe den Sessel falsch benutzt.",
   "f": "Wer muss beweisen, ob der Mangel schon beim Kauf da war?",
   "o": ["Der Händler – im ersten Jahr wird vermutet, dass der Mangel schon beim Kauf da war.", "Die Kundin – sie muss immer alles beweisen.",
         "Niemand – nach sechs Monaten gibt es keine Rechte mehr.", "Der Hersteller"], "r": 0,
   "e": "Beweislastumkehr: Zeigt sich der Mangel im ersten Jahr, muss der Händler das Gegenteil beweisen."},
  {"typ": "rechnen",
   "situation": "Eine Kundin hat eine Jacke für 129,90 € gekauft. Sie hat einen kleinen Webfehler. Die Kundin behält die Jacke und bekommt 20 % Minderung.",
   "f": "Wie viel Euro bekommt die Kundin zurück?",
   "einheit": "€", "loesung": 25.98, "tol": 0.01,
   "weg": "129,90 € × 20 : 100 = 25,98 €"},
]}
