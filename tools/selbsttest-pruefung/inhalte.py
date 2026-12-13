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
   "situation": "Eine Kundin sagt an der Kasse:",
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
DATEN["LF7_M_1_Selbsttest.html"] = {"teil": 5, "aufgaben": [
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


# ---------------------------------------------------------------- Mehrsprachige Fassungen
# Gleiche Aufgaben wie die deutsche Fassung, dazu Übersetzungen (Sprachen wie im jeweiligen Test, ohne Tigrinya).
# Übersetzungen selbst erstellt – bitte stichprobenartig von Sprachkundigen gegenlesen lassen.
import copy

def mit_tr(quelle, tr):
    d = copy.deepcopy(DATEN[quelle])
    assert all(len(v) == len(d["aufgaben"]) for v in tr.values()), quelle
    for lang, liste in tr.items():
        for q, t in zip(d["aufgaben"], liste):
            if t:
                q.setdefault("tr", {})[lang] = t
    return d

TR_LF1_12 = {
 "uk": [
  {"situation": "Ти навчаєшся (Azubi) в Hafenhaus GmbH. Органіграма показує будову підприємства.", "f": "Яка з цих посад НЕ є інстанцією (Instanz)?",
   "o": ["Продавчиня Mia", "Пані Petersen (керівниця відділу продуктів)", "Пані Yilmaz (керівниця продажу)", "Пані Hansen (керівництво підприємства)"],
   "e": "Інстанція — це посада з правом давати вказівки. Mia виконує завдання, вона нікого не очолює."},
  {"f": "За якою ознакою в органіграмі поділено закупівлю, продаж і адміністрацію?", "o": ["За функціями", "За об’єктами (групами товарів)", "За групами клієнтів", "За регіонами"],
   "e": "Закупівля, продаж, адміністрація — це сфери завдань, тобто функції."},
  {"f": "За якою ознакою утворено відділи «Продукти», «Текстиль» і «Господарські товари»?", "o": ["За об’єктами (групами товарів)", "За функціями", "За групами клієнтів", "За регіонами"],
   "e": "Продукти, текстиль, господарські товари — це групи товарів, тобто об’єкти."},
  {"situation": "У Hafenhaus GmbH висить чек-лист: «Спорожнити автомат для тари: 1. вимкнути автомат, 2. замінити контейнер, 3. почистити всередині, 4. увімкнути й перевірити автомат.»",
   "f": "До якої сфери організації належить цей чек-лист?", "o": ["Організація процесів (Ablauforganisation)", "Організаційна структура (Aufbauorganisation)", "Органіграма", "Опис посади"],
   "e": "Чек-лист визначає, ЯК працювати. Це організація процесів (робоча інструкція)."},
  {"f": "Які два приклади належать до організаційної структури (Aufbauorganisation)?",
   "o": ["Пані Petersen з березня очолює відділ продуктів.", "В органіграмі адміністрація стоїть одразу під керівництвом.", "Увечері касу закривають за сталим чек-листом.",
         "Новий товар спочатку рахують, потім перевіряють, потім розкладають.", "Перед відкриттям магазину холодильні вітрини перевіряють за планом."],
   "e": "Структура = ХТО за що відповідає? Процеси = ЯК працюють?"},
  {"f": "Які два кроки допомагають добре розподіляти час?",
   "o": ["Упорядкувати завдання за важливістю і терміновістю", "Дотримуватися графіка роботи", "Завжди відкладати неприємні завдання",
         "Одразу починати кожне нове завдання, навіть якщо інше важливіше", "Починати якомога більше завдань одночасно"],
   "e": "Спочатку важливе — а графік роботи дає всім упевненість."},
  {"situation": "Це графік роботи продавчині Mia на наступний тиждень.", "f": "Скільки годин працює Mia цього тижня? (Перерви не входять у робочий час.)"},
  {"situation": "Робоча інструкція «Новий товар» визначає порядок дій.", "f": "Розстав кроки в правильному порядку.", "schritte": ["Порахувати товар", "Перевірити товар", "Розкласти товар"],
   "e": "Робоча інструкція дбає про те, щоб усі працювали однаково — це організація процесів."}],
 "ru": [
  {"situation": "Ты учишься (Azubi) в Hafenhaus GmbH. Органиграмма показывает структуру предприятия.", "f": "Какая из этих должностей НЕ является инстанцией (Instanz)?",
   "o": ["Продавщица Mia", "Госпожа Petersen (руководитель отдела продуктов)", "Госпожа Yilmaz (руководитель продаж)", "Госпожа Hansen (руководство предприятия)"],
   "e": "Инстанция — это должность с правом давать указания. Mia выполняет задания, она никем не руководит."},
  {"f": "По какому признаку в органиграмме разделены закупка, продажа и администрация?", "o": ["По функциям", "По объектам (группам товаров)", "По группам клиентов", "По регионам"],
   "e": "Закупка, продажа, администрация — это области задач, то есть функции."},
  {"f": "По какому признаку образованы отделы «Продукты», «Текстиль» и «Хозтовары»?", "o": ["По объектам (группам товаров)", "По функциям", "По группам клиентов", "По регионам"],
   "e": "Продукты, текстиль, хозтовары — это группы товаров, то есть объекты."},
  {"situation": "В Hafenhaus GmbH висит чек-лист: «Опорожнить автомат для тары: 1. выключить автомат, 2. заменить контейнер, 3. почистить внутри, 4. включить и проверить автомат.»",
   "f": "К какой области организации относится этот чек-лист?", "o": ["Организация процессов (Ablauforganisation)", "Организационная структура (Aufbauorganisation)", "Органиграмма", "Описание должности"],
   "e": "Чек-лист определяет, КАК работать. Это организация процессов (рабочая инструкция)."},
  {"f": "Какие два примера относятся к организационной структуре (Aufbauorganisation)?",
   "o": ["Госпожа Petersen с марта руководит отделом продуктов.", "В органиграмме администрация стоит сразу под руководством.", "Вечером кассу закрывают по постоянному чек-листу.",
         "Новый товар сначала считают, потом проверяют, потом раскладывают.", "Перед открытием магазина холодильные витрины проверяют по плану."],
   "e": "Структура = КТО за что отвечает? Процессы = КАК работают?"},
  {"f": "Какие два шага помогают хорошо распределять время?",
   "o": ["Упорядочить задачи по важности и срочности", "Придерживаться графика работы", "Всегда откладывать неприятные задачи",
         "Сразу начинать каждую новую задачу, даже если другая важнее", "Начинать как можно больше задач одновременно"],
   "e": "Сначала важное — а график работы даёт всем уверенность."},
  {"situation": "Это график работы продавщицы Mia на следующую неделю.", "f": "Сколько часов работает Mia на этой неделе? (Перерывы не входят в рабочее время.)"},
  {"situation": "Рабочая инструкция «Новый товар» определяет порядок действий.", "f": "Расставь шаги в правильном порядке.", "schritte": ["Посчитать товар", "Проверить товар", "Разложить товар"],
   "e": "Рабочая инструкция следит, чтобы все работали одинаково — это организация процессов."}],
 "pt": [
  {"situation": "És aprendiz na Hafenhaus GmbH. O organigrama mostra a estrutura da empresa.", "f": "Qual destes postos NÃO é uma instância (Instanz)?",
   "o": ["Vendedora Mia", "Sra. Petersen (chefe de alimentação)", "Sra. Yilmaz (chefe de vendas)", "Sra. Hansen (direção da empresa)"],
   "e": "Uma instância é um posto com poder de dar instruções. A Mia executa tarefas, não chefia ninguém."},
  {"f": "Segundo que critério estão divididos as compras, as vendas e a administração no organigrama?", "o": ["Por funções", "Por objetos (grupos de produtos)", "Por grupos de clientes", "Por regiões"],
   "e": "Compras, vendas e administração são áreas de tarefas, ou seja, funções."},
  {"f": "Segundo que critério foram criados os departamentos Alimentação, Têxteis e Artigos domésticos?", "o": ["Por objetos (grupos de produtos)", "Por funções", "Por grupos de clientes", "Por regiões"],
   "e": "Alimentação, têxteis e artigos domésticos são grupos de produtos, ou seja, objetos."},
  {"situation": "Na Hafenhaus GmbH está afixada uma lista de verificação: «Esvaziar a máquina de vasilhame: 1. desligar a máquina, 2. trocar o recipiente, 3. limpar o interior, 4. ligar e testar a máquina.»",
   "f": "A que área da organização pertence esta lista?", "o": ["Organização dos processos (Ablauforganisation)", "Estrutura organizacional (Aufbauorganisation)", "Organigrama", "Descrição de funções"],
   "e": "A lista define COMO se trabalha. Isto é organização dos processos (instrução de trabalho)."},
  {"f": "Quais são os dois exemplos que pertencem à estrutura organizacional (Aufbauorganisation)?",
   "o": ["A Sra. Petersen chefia o departamento de alimentação a partir de março.", "No organigrama, a administração está diretamente abaixo da direção.", "À noite, a caixa é fechada segundo uma lista fixa.",
         "A mercadoria nova é primeiro contada, depois verificada e depois arrumada.", "Antes de abrir a loja, as vitrinas frigoríficas são controladas segundo um plano."],
   "e": "Estrutura = QUEM é responsável por quê? Processos = COMO se trabalha?"},
  {"f": "Com que dois passos se consegue uma boa gestão do tempo?",
   "o": ["Ordenar as tarefas por importância e urgência", "Cumprir o horário de trabalho", "Adiar sempre as tarefas desagradáveis",
         "Começar logo cada tarefa nova, mesmo que outra seja mais importante", "Começar o maior número possível de tarefas ao mesmo tempo"],
   "e": "Primeiro o importante – e o horário dá segurança a todos."},
  {"situation": "Este é o horário de trabalho da vendedora Mia para a próxima semana.", "f": "Quantas horas trabalha a Mia nesta semana? (As pausas não contam como tempo de trabalho.)"},
  {"situation": "A instrução de trabalho «Mercadoria nova» define a ordem.", "f": "Põe os passos pela ordem certa.", "schritte": ["Contar a mercadoria", "Verificar a mercadoria", "Arrumar a mercadoria"],
   "e": "Uma instrução de trabalho garante que todos trabalham da mesma forma – isto é organização dos processos."}],
 "es": [
  {"situation": "Eres aprendiz en Hafenhaus GmbH. El organigrama muestra la estructura de la empresa.", "f": "¿Cuál de estos puestos NO es una instancia (Instanz)?",
   "o": ["Vendedora Mia", "Sra. Petersen (jefa de alimentación)", "Sra. Yilmaz (jefa de ventas)", "Sra. Hansen (dirección de la empresa)"],
   "e": "Una instancia es un puesto con autoridad para dar instrucciones. Mia realiza tareas, no dirige a nadie."},
  {"f": "¿Según qué criterio están divididas compras, ventas y administración en el organigrama?", "o": ["Por funciones", "Por objetos (grupos de productos)", "Por grupos de clientes", "Por regiones"],
   "e": "Compras, ventas y administración son áreas de tareas, es decir, funciones."},
  {"f": "¿Según qué criterio se formaron los departamentos Alimentación, Textil y Menaje?", "o": ["Por objetos (grupos de productos)", "Por funciones", "Por grupos de clientes", "Por regiones"],
   "e": "Alimentación, textil y menaje son grupos de productos, es decir, objetos."},
  {"situation": "En Hafenhaus GmbH hay una lista de control: «Vaciar la máquina de envases: 1. apagar la máquina, 2. cambiar el contenedor, 3. limpiar el interior, 4. encender y probar la máquina.»",
   "f": "¿A qué área de la organización pertenece esta lista?", "o": ["Organización de procesos (Ablauforganisation)", "Estructura organizativa (Aufbauorganisation)", "Organigrama", "Descripción del puesto"],
   "e": "La lista regula CÓMO se trabaja. Es organización de procesos (instrucción de trabajo)."},
  {"f": "¿Qué dos ejemplos pertenecen a la estructura organizativa (Aufbauorganisation)?",
   "o": ["La Sra. Petersen dirige el departamento de alimentación a partir de marzo.", "En el organigrama, la administración está directamente debajo de la dirección.", "Por la noche, la caja se cierra según una lista fija.",
         "La mercancía nueva primero se cuenta, luego se revisa y después se coloca.", "Antes de abrir la tienda, las vitrinas refrigeradas se controlan según un plan."],
   "e": "Estructura = ¿QUIÉN es responsable de qué? Procesos = ¿CÓMO se trabaja?"},
  {"f": "¿Con qué dos pasos se consigue una buena organización del tiempo?",
   "o": ["Ordenar las tareas por importancia y urgencia", "Respetar el cuadrante de turnos", "Aplazar siempre las tareas desagradables",
         "Empezar enseguida cada tarea nueva, aunque otra sea más importante", "Empezar el mayor número posible de tareas a la vez"],
   "e": "Primero lo importante – y el cuadrante de turnos da seguridad a todos."},
  {"situation": "Este es el cuadrante de turnos de la vendedora Mia para la próxima semana.", "f": "¿Cuántas horas trabaja Mia esta semana? (Las pausas no cuentan como tiempo de trabajo.)"},
  {"situation": "La instrucción de trabajo «Mercancía nueva» fija el orden.", "f": "Pon los pasos en el orden correcto.", "schritte": ["Contar la mercancía", "Revisar la mercancía", "Colocar la mercancía"],
   "e": "Una instrucción de trabajo asegura que todos trabajen igual – eso es organización de procesos."}],
}

TR_LF2_12 = {
 "ar": [
  {"situation": "زبونة في Hafenhaus GmbH غاضبة: انتظرت 15 دقيقة عند الصندوق لأن صندوقًا واحدًا فقط كان مفتوحًا.", "f": "ماذا يُسمّى كلام الزبونة هذا؟",
   "o": ["شكوى (Beschwerde) – هي غير راضية عن الخدمة.", "مطالبة بسبب عيب (Reklamation) – في البضاعة عيب.", "إشارة شراء – تريد أن تشتري.", "حجّة (Vorwand) – تريد أن تذهب."],
   "e": "الشكوى تتعلق بالخدمة أو السلوك أو سير العمل. المطالبة بسبب عيب تتعلق ببضاعة معيبة."},
  {"situation": "زبونة تقول عند الصندوق: «هذا غير معقول! أنا واقفة هنا منذ ربع ساعة!»", "f": "ما أفضل ردّ من البائع؟",
   "o": ["«هذا يزعجك، وأنا أفهم ذلك جيدًا. شكرًا لأنك أخبرتني – سأفتح صندوقًا ثانيًا فورًا.»", "«لا ذنب لي، زميلتي مريضة.»", "«الزبائن الآخرون ينتظرون أيضًا.»", "«اهدئي أولًا!»"],
   "e": "أظهر التفهّم، واشكر، ولا تبرّر، واعرض حلًّا."},
  {"f": "رتّب طريقة الخطوات الأربع بالترتيب الصحيح.",
   "schritte": ["التحقّق: هل الاعتراض حقيقي أم غير حقيقي؟", "الأخذ بجدّية: دع الزبون يُكمل كلامه، واسأل", "التفنيد: اعرض حلًّا أو حجّة", "المتابعة: واصل حوار البيع"],
   "e": "الترتيب دائمًا: التحقّق – الأخذ بجدّية – التفنيد – المتابعة. من يتخطّى الخطوة 2 يزيد النزاع."},
  {"situation": "زبون يريد طاولة طعام باللون الأبيض. لكن Hafenhaus GmbH تبيع هذا الموديل فقط بلون خشب البلوط والجوز.", "f": "كيف تتصرّف البائعة بشكل صحيح؟",
   "o": ["تقول بصدق إن هذا اللون غير موجود، وتُظهر التفهّم، وتذكر – إن أمكن – إمكانية الطلب.", "تُجادل حتى يأخذ الزبون لون البلوط.", "تدّعي أن الأبيض لم يعد موضة أصلًا.", "تترك الزبون دون جواب."],
   "e": "هذا الاعتراض لا يمكن تفنيده. عندها لا حجج إضافية، بل الصدق وخاتمة لطيفة."},
  {"f": "أيّ سلوكين موجودان في قائمة «السلوك عند اعتراضات الزبائن»؟",
   "o": ["ترك الزبون يُكمل كلامه", "البقاء هادئًا وموضوعيًا", "إعطاء الزبون درسًا عندما يخطئ", "إظهار خطأ الزبون أمام الزبائن الآخرين", "القول فورًا: «أنت المذنب.»"],
   "e": "لا تُلقِ على الزبون دروسًا، ولا تُحرجه أمام الآخرين."},
  {"situation": "زبون يرفع صوته ويشتم المتدرّبة أمام زبائن آخرين.", "f": "كيف تتصرّف المتدرّبة بشكل صحيح؟",
   "o": ["تبقى هادئة، لا تردّ بالشتم، وعند الحاجة تستدعي زميلة ذات خبرة أو رئيسة القسم.", "تردّ بنفس الصوت العالي حتى يسكت الزبون.", "تترك الزبون ببساطة واقفًا.", "تعطي الزبون كل شيء مجانًا كي يذهب."],
   "e": "أظهِر التفهّم للموضوع، لا للإهانة. وبعد ذلك ناقِش الموقف مع الفريق."}],
 "vi": [
  {"situation": "Một khách hàng của Hafenhaus GmbH bực mình: chị phải chờ 15 phút ở quầy thu ngân vì chỉ có một quầy mở.", "f": "Lời phàn nàn này của khách gọi là gì?",
   "o": ["Khiếu nại về dịch vụ (Beschwerde) – khách không hài lòng với dịch vụ.", "Khiếu nại hàng lỗi (Reklamation) – hàng hóa bị lỗi.", "Tín hiệu mua hàng – khách muốn mua.", "Lý do thoái thác (Vorwand) – khách muốn đi."],
   "e": "Beschwerde liên quan đến dịch vụ, cách cư xử hoặc quy trình. Reklamation liên quan đến hàng bị lỗi."},
  {"situation": "Một khách hàng nói ở quầy thu ngân: „Thật không thể chấp nhận được! Tôi đã đứng chờ ở đây mười lăm phút rồi!“", "f": "Câu trả lời nào của người bán hàng là tốt nhất?",
   "o": ["„Chị bực mình, tôi rất hiểu. Cảm ơn chị đã nói với tôi – tôi sẽ mở thêm quầy thứ hai ngay.“", "„Tôi không có lỗi, đồng nghiệp tôi bị ốm.“", "„Những khách khác cũng phải chờ mà.“", "„Chị bình tĩnh lại trước đã!“"],
   "e": "Thể hiện sự thông cảm, cảm ơn, không biện minh và đưa ra giải pháp."},
  {"f": "Sắp xếp phương pháp bốn bước theo đúng thứ tự.",
   "schritte": ["Kiểm tra: phản đối là thật hay không thật?", "Coi trọng: để khách nói hết, hỏi thêm", "Giải tỏa: đưa ra giải pháp hoặc lý lẽ", "Tiếp tục: tiếp tục cuộc trò chuyện bán hàng"],
   "e": "Thứ tự luôn là: kiểm tra – coi trọng – giải tỏa – tiếp tục. Ai bỏ qua bước 2 sẽ làm xung đột lớn hơn."},
  {"situation": "Một khách muốn mua bàn ăn màu trắng. Hafenhaus GmbH chỉ có mẫu này bằng gỗ sồi và gỗ óc chó.", "f": "Người bán hàng phản ứng thế nào là đúng?",
   "o": ["Thành thật nói rằng không có màu này, thể hiện sự thông cảm và – nếu có thể – nêu khả năng đặt hàng.", "Tranh luận cho đến khi khách chọn gỗ sồi.", "Khẳng định màu trắng dù sao cũng đã lỗi mốt.", "Bỏ mặc khách, không trả lời."],
   "e": "Phản đối này không thể giải tỏa. Khi đó không đưa thêm lý lẽ, mà thành thật và kết thúc thân thiện."},
  {"f": "Hai cách cư xử nào có trong danh sách „Cách cư xử khi khách phản đối“?",
   "o": ["Để khách nói hết", "Giữ bình tĩnh và khách quan", "Dạy bảo khách khi khách sai", "Chỉ ra lỗi của khách trước mặt những khách khác", "Nói ngay: „Đó là lỗi của chị.“"],
   "e": "Không dạy bảo khách và không làm khách bẽ mặt trước người khác."},
  {"situation": "Một khách hàng to tiếng và chửi mắng học viên trước mặt các khách khác.", "f": "Học viên cư xử thế nào là đúng?",
   "o": ["Giữ bình tĩnh, không chửi lại và, nếu cần, gọi một đồng nghiệp có kinh nghiệm hoặc trưởng bộ phận.", "Nói to lại để khách im.", "Bỏ mặc khách đứng đó.", "Tặng khách mọi thứ để khách đi."],
   "e": "Thông cảm với vấn đề, không phải với lời xúc phạm. Sau đó trao đổi lại với cả nhóm."}],
 "tr": [
  {"situation": "Hafenhaus GmbH'de bir müşteri kızgın: Sadece bir kasa açık olduğu için kasada 15 dakika beklemek zorunda kaldı.", "f": "Müşterinin bu sözüne ne denir?",
   "o": ["Şikâyet (Beschwerde) – hizmetten memnun değil.", "Ayıplı mal iadesi (Reklamation) – üründe bir kusur var.", "Satın alma sinyali – satın almak istiyor.", "Bahane (Vorwand) – gitmek istiyor."],
   "e": "Şikâyet hizmet, davranış veya işleyişle ilgilidir. Reklamation kusurlu ürünle ilgilidir."},
  {"situation": "Bir müşteri kasada diyor ki: „Bu olacak iş değil! Çeyrek saattir burada bekliyorum!“", "f": "Satıcının en iyi cevabı hangisidir?",
   "o": ["„Buna kızdığınızı çok iyi anlıyorum. Bana söylediğiniz için teşekkürler – hemen ikinci bir kasa açıyorum.“", "„Bunda benim suçum yok, iş arkadaşım hasta.“", "„Diğer müşteriler de bekliyor.“", "„Önce bir sakinleşin!“"],
   "e": "Anlayış göster, teşekkür et, kendini savunma ve bir çözüm sun."},
  {"f": "Dört adım yöntemini doğru sıraya koy.",
   "schritte": ["Kontrol et: İtiraz gerçek mi, değil mi?", "Ciddiye al: sözünü bitirmesine izin ver, soru sor", "Çürüt: bir çözüm ya da argüman sun", "Devam et: satış görüşmesini sürdür"],
   "e": "Sıra her zaman: kontrol et – ciddiye al – çürüt – devam et. 2. adımı atlayan, çatışmayı büyütür."},
  {"situation": "Bir müşteri beyaz bir yemek masası istiyor. Hafenhaus GmbH bu modeli sadece meşe ve ceviz renginde satıyor.", "f": "Satıcı nasıl doğru tepki verir?",
   "o": ["Bu rengin olmadığını dürüstçe söyler, anlayış gösterir ve – mümkünse – sipariş imkânından bahseder.", "Müşteri meşeyi alana kadar tartışır.", "Beyazın zaten modası geçtiğini iddia eder.", "Müşteriyi cevapsız bırakır."],
   "e": "Bu itiraz çürütülemez. O zaman başka argüman değil, dürüstlük ve nazik bir kapanış gerekir."},
  {"f": "„Müşteri itirazlarında davranış“ kontrol listesinde hangi iki davranış vardır?",
   "o": ["Müşterinin sözünü bitirmesine izin vermek", "Sakin ve objektif kalmak", "Müşteri yanılınca ona ders vermek", "Müşterinin hatasını diğer müşterilerin önünde göstermek", "Hemen „Bu sizin suçunuz.“ demek"],
   "e": "Ders verme ve müşteriyi başkalarının önünde küçük düşürme."},
  {"situation": "Bir müşteri sesini yükseltiyor ve diğer müşterilerin önünde stajyere hakaret ediyor.", "f": "Stajyer nasıl doğru davranır?",
   "o": ["Sakin kalır, karşılık olarak hakaret etmez ve gerekirse deneyimli bir iş arkadaşını ya da bölüm müdürünü çağırır.", "Müşteri sussun diye o da aynı yükseklikte bağırır.", "Müşteriyi öylece bırakıp gider.", "Gitsin diye müşteriye her şeyi hediye eder."],
   "e": "Konuya anlayış göster, hakarete değil. Sonra durumu ekiple konuş."}],
}

DATEN["LF1_M_12_Selbsttest_mehrsprachig.html"] = mit_tr("LF1_M_12_Selbsttest.html", TR_LF1_12)
DATEN["LF2_M_12_Selbsttest_mehrsprachig.html"] = mit_tr("LF2_M_12_Selbsttest.html", TR_LF2_12)


# LF 7 Modul 1 – Sprachen wie im Test: ar, vi, tr, es, pt, ru
TR_LF7_1 = {
 "ar": [
  {"situation": "شاحنة تُسلّم بضاعة إلى Hafenhaus GmbH. السائق ينتظر عند الرصيف.", "f": "رتّب خطوات استلام البضاعة بالترتيب الصحيح.",
   "schritte": ["فحص عنوان المستلم على إشعار التسليم", "فحص عدد الطرود وحالتها من الخارج", "توقيع إشعار التسليم – بعد ذلك يغادر السائق", "فتح الطرود وفحص المحتوى (النوع والكمية والجودة)", "تسجيل دخول البضاعة في نظام إدارة البضائع"],
   "e": "يتم الفحص الخارجي ما دام السائق موجودًا. أما المحتوى فيُفحص بعد ذلك (الفحص الداخلي)."},
  {"situation": "من بين اثنتي عشرة كرتونة، واحدة منبعجة بشدة. والباقي سليم.", "f": "ماذا تفعل بشكل صحيح؟",
   "o": ["الاستلام مع التحفظ، وتدوين الضرر في محضر الأضرار، وجعل السائق يوقّع.", "استلام كل شيء دون قول شيء – فالمحتوى يُفحص لاحقًا.", "فتح الكرتونة بنفسك بينما السائق يغادر.", "رفض التوقيع مع الاحتفاظ بالبضاعة."],
   "e": "الآن فقط يمكن تدوين الضرر مع السائق. لاحقًا لن يصدّق ذلك أحد."},
  {"f": "ماذا تؤكد بتوقيعك على إشعار التسليم؟", "o": ["استلام الطرود", "أن محتوى كل الكراتين خالٍ من العيوب", "أن الفاتورة صحيحة", "أن البضاعة مدفوعة"],
   "e": "التوقيع تأكيد للاستلام فقط، ولا يؤكد أن المحتوى سليم."},
  {"f": "ما الشيئان اللذان تفحصهما ما دام السائق موجودًا؟", "o": ["عنوان المستلم", "عدد الطرود", "تاريخ الصلاحية لكل علبة", "صحة حساب الفاتورة", "لون كل منتج"],
   "e": "ويُضاف إلى ذلك الحالة الخارجية للتغليف. أما المحتوى فتفحصه بعد فتح الطرود."}],
 "vi": [
  {"situation": "Một xe tải giao hàng đến Hafenhaus GmbH. Tài xế đang chờ ở bậc dỡ hàng.", "f": "Hãy sắp xếp các bước nhận hàng theo đúng thứ tự.",
   "schritte": ["Kiểm tra địa chỉ người nhận trên phiếu giao hàng", "Kiểm tra số lượng và tình trạng bên ngoài của các kiện hàng", "Ký phiếu giao hàng – sau đó tài xế rời đi", "Mở hàng và kiểm tra bên trong (loại, số lượng, chất lượng)", "Ghi nhận hàng nhập vào hệ thống quản lý hàng hóa"],
   "e": "Kiểm tra bên ngoài khi tài xế còn ở đó. Bên trong thì kiểm tra sau (kiểm tra bên trong)."},
  {"situation": "Trong mười hai thùng có một thùng bị móp nặng. Các thùng khác đều bình thường.", "f": "Bạn làm thế nào cho đúng?",
   "o": ["Nhận hàng có bảo lưu, ghi hư hại vào biên bản và để tài xế ký.", "Nhận hết và không nói gì – bên trong kiểm tra sau.", "Tự mở thùng trong khi tài xế đã đi.", "Không ký nhưng vẫn giữ hàng."],
   "e": "Chỉ bây giờ mới có thể ghi nhận hư hại cùng với tài xế. Sau này sẽ không ai tin nữa."},
  {"f": "Chữ ký của bạn trên phiếu giao hàng xác nhận điều gì?", "o": ["Đã nhận các kiện hàng", "Bên trong tất cả các thùng không có lỗi", "Hóa đơn đúng", "Hàng đã được thanh toán"],
   "e": "Chữ ký chỉ là xác nhận đã nhận hàng, không xác nhận bên trong hàng tốt."},
  {"f": "Hai điều nào bạn kiểm tra khi tài xế còn ở đó?", "o": ["Địa chỉ người nhận", "Số lượng kiện hàng", "Hạn sử dụng của từng hộp", "Hóa đơn tính có đúng không", "Màu của từng sản phẩm"],
   "e": "Ngoài ra còn tình trạng bên ngoài của bao bì. Bên trong thì kiểm tra sau khi mở hàng."}],
 "tr": [
  {"situation": "Bir kamyon Hafenhaus GmbH'ye mal getiriyor. Sürücü rampada bekliyor.", "f": "Mal kabulünün adımlarını doğru sıraya koy.",
   "schritte": ["İrsaliyedeki alıcı adresini kontrol etmek", "Kolilerin sayısını ve dış durumunu kontrol etmek", "İrsaliyeyi imzalamak – sonra sürücü gider", "Paketleri açıp içeriği kontrol etmek (tür, miktar, kalite)", "Mal girişini mal yönetim sistemine kaydetmek"],
   "e": "Sürücü oradayken dıştan kontrol edilir. İçerik daha sonra kontrol edilir (iç kontrol)."},
  {"situation": "On iki koliden biri çok ezik. Diğerleri sağlam.", "f": "Doğru olarak ne yaparsın?",
   "o": ["Çekinceyle teslim alırım, hasarı hasar tutanağına yazarım ve sürücüye imzalatırım.", "Her şeyi teslim alır, hiçbir şey söylemem – içerik zaten sonra kontrol edilir.", "Sürücü giderken koliyi kendim açarım.", "İmzayı reddederim ama malı tutarım."],
   "e": "Hasar yalnızca şimdi sürücüyle birlikte kayda geçirilebilir. Sonra kimse inanmaz."},
  {"f": "İrsaliyedeki imzanla neyi onaylarsın?", "o": ["Kolilerin teslim alındığını", "Tüm kolilerin içeriğinin kusursuz olduğunu", "Faturanın doğru olduğunu", "Malın ödendiğini"],
   "e": "İmza yalnızca teslim alındığını onaylar, içeriğin sağlam olduğunu değil."},
  {"f": "Sürücü hâlâ oradayken hangi iki şeyi kontrol edersin?", "o": ["Alıcı adresini", "Koli sayısını", "Her kutunun son kullanma tarihini", "Faturanın hesabının doğru olup olmadığını", "Her ürünün rengini"],
   "e": "Buna ambalajın dış durumu da eklenir. İçeriği paketleri açtıktan sonra kontrol edersin."}],
 "es": [
  {"situation": "Un camión entrega mercancía a Hafenhaus GmbH. El conductor espera en la rampa.", "f": "Ordena los pasos de la recepción de mercancías.",
   "schritte": ["Comprobar la dirección del destinatario en el albarán", "Comprobar desde fuera el número y el estado de los bultos", "Firmar el albarán – después se va el conductor", "Desembalar y comprobar el contenido (tipo, cantidad, calidad)", "Registrar la entrada en el sistema de gestión de mercancías"],
   "e": "Desde fuera se comprueba mientras el conductor está presente. El contenido se comprueba después (control interior)."},
  {"situation": "De doce cajas, una está muy abollada. Las demás están bien.", "f": "¿Qué haces correctamente?",
   "o": ["Aceptar con reserva, anotar el daño en el acta de daños y hacer que el conductor firme.", "Aceptarlo todo sin decir nada: el contenido se revisa luego.", "Abrir la caja tú mismo mientras el conductor se va.", "Negarte a firmar, pero quedarte con la mercancía."],
   "e": "Solo ahora se puede anotar el daño junto con el conductor. Después nadie lo creerá."},
  {"f": "¿Qué confirmas con tu firma en el albarán?", "o": ["La recepción de los bultos", "Que el contenido de todas las cajas no tiene defectos", "Que la factura es correcta", "Que la mercancía ya está pagada"],
   "e": "La firma es una confirmación de recepción. No confirma que el contenido esté bien."},
  {"f": "¿Qué dos cosas compruebas mientras el conductor sigue ahí?", "o": ["La dirección del destinatario", "El número de bultos", "La fecha de caducidad de cada lata", "Si la factura está bien calculada", "El color de cada artículo"],
   "e": "Además, el estado exterior del embalaje. El contenido lo compruebas después de desembalar."}],
 "pt": [
  {"situation": "Um camião entrega mercadoria na Hafenhaus GmbH. O motorista espera na rampa.", "f": "Põe os passos da receção de mercadorias pela ordem certa.",
   "schritte": ["Verificar a morada do destinatário na guia de remessa", "Verificar por fora o número e o estado dos volumes", "Assinar a guia de remessa – depois o motorista vai embora", "Desembalar e verificar o conteúdo (tipo, quantidade, qualidade)", "Registar a entrada no sistema de gestão de mercadorias"],
   "e": "Por fora verifica-se enquanto o motorista está presente. O conteúdo verifica-se depois (verificação interior)."},
  {"situation": "De doze caixas, uma está muito amolgada. As outras estão em ordem.", "f": "O que fazes corretamente?",
   "o": ["Aceitar com reservas, registar o dano no auto de danos e fazer o motorista assinar.", "Aceitar tudo sem dizer nada – o conteúdo verifica-se depois.", "Abrir a caixa tu mesmo enquanto o motorista já se vai embora.", "Recusar a assinatura, mas ficar com a mercadoria."],
   "e": "Só agora se pode registar o dano juntamente com o motorista. Mais tarde ninguém acredita."},
  {"f": "O que confirmas com a tua assinatura na guia de remessa?", "o": ["A receção dos volumes", "Que o conteúdo de todas as caixas não tem defeitos", "Que a fatura está correta", "Que a mercadoria já está paga"],
   "e": "A assinatura é uma confirmação de receção. Não confirma que o conteúdo está em ordem."},
  {"f": "Que duas coisas verificas enquanto o motorista ainda está presente?", "o": ["A morada do destinatário", "O número de volumes", "O prazo de validade de cada lata", "Se a fatura está bem calculada", "A cor de cada artigo"],
   "e": "Junta-se ainda o estado exterior da embalagem. O conteúdo verificas depois de desembalar."}],
 "ru": [
  {"situation": "Грузовик привозит товар в Hafenhaus GmbH. Водитель ждёт у рампы.", "f": "Расположи шаги приёмки товара в правильном порядке.",
   "schritte": ["Проверить адрес получателя в накладной", "Проверить снаружи количество и состояние грузовых мест", "Подписать накладную – после этого водитель уезжает", "Распаковать и проверить содержимое (вид, количество, качество)", "Оприходовать товар в системе товарного учёта"],
   "e": "Снаружи проверяют, пока водитель на месте. Содержимое проверяют потом (внутренняя проверка)."},
  {"situation": "Из двенадцати коробок одна сильно помята. Остальные в порядке.", "f": "Как ты поступаешь правильно?",
   "o": ["Принять с оговоркой, записать повреждение в акт и дать водителю подписать.", "Принять всё и ничего не говорить – содержимое ведь проверяют позже.", "Самому вскрыть коробку, пока водитель уже уезжает.", "Отказаться подписывать, но оставить товар себе."],
   "e": "Только сейчас можно зафиксировать повреждение вместе с водителем. Позже этому никто не поверит."},
  {"f": "Что ты подтверждаешь подписью в накладной?", "o": ["Получение грузовых мест", "Что содержимое всех коробок без недостатков", "Что счёт верен", "Что товар уже оплачен"],
   "e": "Подпись – это подтверждение получения. Она не подтверждает, что содержимое в порядке."},
  {"f": "Какие две вещи ты проверяешь, пока водитель ещё здесь?", "o": ["Адрес получателя", "Количество грузовых мест", "Срок годности каждой банки", "Правильно ли посчитан счёт", "Цвет каждого товара"],
   "e": "К этому добавляется внешнее состояние упаковки. Содержимое ты проверяешь после распаковки."}],
}

# LF 10 Modul 5 – Sprachen wie im Test: ar, vi, tr, es, pt, ru
TR_LF10_5 = {
 "ar": [
  {"situation": "زبون يُعيد غلاية ماء بعد ثلاثة أسابيع. الجهاز لم يعد ينطفئ. ومعه إيصال الشراء.", "f": "ما الحق الذي للزبون أولًا؟",
   "o": ["الإصلاح أو الاستبدال (Nacherfüllung): يختار بين التصليح وغلاية جديدة.", "استرداد المال فورًا (الفسخ).", "قسيمة شراء فقط.", "لا شيء – عليه أن يتوجّه إلى الشركة المصنّعة."],
   "e": "أولًا يأتي الإصلاح أو الاستبدال. وإذا فشل: الفسخ أو تخفيض السعر أو التعويض."},
  {"f": "أيّ عبارتين صحيحتان؟", "o": ["مدة الضمان القانوني للبضاعة الجديدة سنتان من التسليم.", "الضمان التجاري (Garantie) خدمة اختيارية.", "كل مصنّع ملزم بإعطاء ضمان تجاري.", "قلب عبء الإثبات يسري ستة أشهر فقط.", "تخفيض السعر حقّ يأتي أولًا."],
   "e": "الضمان القانوني = القانون، سنتان. الضمان التجاري = اختياري. قلب عبء الإثبات منذ 2022: سنة واحدة. تخفيض السعر يأتي لاحقًا."},
  {"situation": "بعد ثمانية أشهر من الشراء تنفكّ خياطة في كرسي بذراعين. التاجر يقول إن الزبونة استعملت الكرسي بشكل خاطئ.", "f": "من عليه أن يُثبت هل كان العيب موجودًا عند الشراء؟",
   "o": ["التاجر – في السنة الأولى يُفترض أن العيب كان موجودًا عند الشراء.", "الزبونة – عليها دائمًا أن تُثبت كل شيء.", "لا أحد – بعد ستة أشهر لا توجد حقوق.", "الشركة المصنّعة"],
   "e": "قلب عبء الإثبات: إذا ظهر العيب في السنة الأولى، فعلى التاجر أن يُثبت العكس."},
  {"situation": "اشترت زبونة سترة بسعر 129,90 €. فيها عيب صغير في النسيج. تحتفظ الزبونة بالسترة وتحصل على تخفيض 20 %.", "f": "كم يورو تسترد الزبونة؟"}],
 "vi": [
  {"situation": "Sau ba tuần, một khách hàng mang ấm đun nước trở lại. Máy không tự tắt nữa. Khách có mang hóa đơn.", "f": "Khách hàng có quyền gì trước tiên?",
   "o": ["Sửa chữa hoặc đổi hàng (Nacherfüllung): khách chọn sửa hay lấy ấm mới.", "Lấy lại tiền ngay (hủy hợp đồng mua bán).", "Chỉ được một phiếu mua hàng.", "Không có quyền gì – phải liên hệ nhà sản xuất."],
   "e": "Trước tiên là sửa chữa hoặc đổi hàng. Chỉ khi không thành: hủy hợp đồng, giảm giá, bồi thường."},
  {"f": "Hai câu nào đúng?", "o": ["Với hàng mới, thời hạn bảo hành theo luật là hai năm kể từ khi giao hàng.", "Bảo hành của nhà sản xuất (Garantie) là tự nguyện.", "Mọi nhà sản xuất đều phải cho bảo hành.", "Đảo ngược nghĩa vụ chứng minh chỉ áp dụng sáu tháng.", "Giảm giá là quyền được ưu tiên trước."],
   "e": "Gewährleistung = luật, 2 năm. Garantie = tự nguyện. Đảo ngược nghĩa vụ chứng minh từ 2022: 1 năm. Giảm giá đến sau."},
  {"situation": "Tám tháng sau khi mua, một đường may trên ghế bành bị bung. Người bán cho rằng khách đã dùng ghế sai cách.", "f": "Ai phải chứng minh lỗi đã có từ lúc mua?",
   "o": ["Người bán – trong năm đầu tiên, người ta mặc định lỗi đã có từ lúc mua.", "Khách hàng – khách luôn phải chứng minh mọi thứ.", "Không ai – sau sáu tháng không còn quyền gì.", "Nhà sản xuất"],
   "e": "Đảo ngược nghĩa vụ chứng minh: nếu lỗi xuất hiện trong năm đầu, người bán phải chứng minh điều ngược lại."},
  {"situation": "Một khách hàng mua áo khoác giá 129,90 €. Áo có một lỗi dệt nhỏ. Khách giữ áo và được giảm giá 20 %.", "f": "Khách được trả lại bao nhiêu euro?"}],
 "tr": [
  {"situation": "Bir müşteri üç hafta sonra bir su ısıtıcısını geri getiriyor. Cihaz artık kendini kapatmıyor. Fişi yanında.", "f": "Müşterinin ilk hakkı nedir?",
   "o": ["Ayıbın giderilmesi (Nacherfüllung): onarım ile yeni bir ısıtıcı arasında seçer.", "Parasını hemen geri almak (sözleşmeden dönme).", "Yalnızca bir hediye çeki.", "Hiçbiri – üreticiye başvurmalı."],
   "e": "Önce ayıbın giderilmesi gelir (onarım veya değişim). Ancak başarısız olursa: sözleşmeden dönme, indirim, tazminat."},
  {"f": "Hangi iki ifade doğrudur?", "o": ["Yeni mallarda yasal ayıp sorumluluğu süresi teslimden itibaren iki yıldır.", "Garanti gönüllü bir hizmettir.", "Her üretici garanti vermek zorundadır.", "İspat yükünün yer değiştirmesi yalnızca altı ay geçerlidir.", "Fiyat indirimi öncelikli bir haktır."],
   "e": "Gewährleistung = yasa, 2 yıl. Garanti = gönüllü. İspat yükünün yer değiştirmesi 2022'den beri: 1 yıl. İndirim sonra gelir."},
  {"situation": "Satın almadan sekiz ay sonra bir koltuğun dikişi açılıyor. Satıcı, müşterinin koltuğu yanlış kullandığını söylüyor.", "f": "Ayıbın satın alırken var olup olmadığını kim ispatlamalı?",
   "o": ["Satıcı – ilk yıl içinde ayıbın satın alırken var olduğu varsayılır.", "Müşteri – her şeyi her zaman o ispatlamalı.", "Hiç kimse – altı aydan sonra hiçbir hak yoktur.", "Üretici"],
   "e": "İspat yükünün yer değiştirmesi: Ayıp ilk yıl içinde ortaya çıkarsa satıcı tersini ispatlamalıdır."},
  {"situation": "Bir müşteri 129,90 € fiyatla bir ceket aldı. Ceketin küçük bir dokuma hatası var. Müşteri ceketi tutuyor ve % 20 indirim alıyor.", "f": "Müşteri kaç euro geri alır?"}],
 "es": [
  {"situation": "Un cliente devuelve un hervidor después de tres semanas. El aparato ya no se apaga. Trae el tique de compra.", "f": "¿Qué derecho tiene el cliente primero?",
   "o": ["Cumplimiento posterior (Nacherfüllung): elige entre reparación o un hervidor nuevo.", "Recuperar el dinero enseguida (rescisión del contrato).", "Solo un vale.", "Ninguno: debe dirigirse al fabricante."],
   "e": "Primero va el cumplimiento posterior (reparación o sustitución). Solo si fracasa: rescisión, rebaja del precio, indemnización."},
  {"f": "¿Qué dos afirmaciones son correctas?", "o": ["En mercancía nueva, el plazo de garantía legal es de dos años desde la entrega.", "La garantía comercial (Garantie) es voluntaria.", "Todo fabricante tiene que dar una garantía comercial.", "La inversión de la carga de la prueba solo dura seis meses.", "La rebaja del precio es un derecho prioritario."],
   "e": "Gewährleistung = ley, 2 años. Garantie = voluntaria. Inversión de la carga de la prueba desde 2022: 1 año. La rebaja va después."},
  {"situation": "Ocho meses después de la compra se suelta una costura de un sillón. El comerciante dice que la clienta lo usó mal.", "f": "¿Quién tiene que demostrar si el defecto ya existía en la compra?",
   "o": ["El comerciante: en el primer año se supone que el defecto ya existía en la compra.", "La clienta: siempre tiene que demostrarlo todo.", "Nadie: después de seis meses no hay derechos.", "El fabricante"],
   "e": "Inversión de la carga de la prueba: si el defecto aparece en el primer año, el comerciante tiene que demostrar lo contrario."},
  {"situation": "Una clienta compró una chaqueta por 129,90 €. Tiene un pequeño defecto en el tejido. Se queda con la chaqueta y recibe una rebaja del 20 %.", "f": "¿Cuántos euros le devuelven a la clienta?"}],
 "pt": [
  {"situation": "Um cliente traz de volta uma chaleira elétrica após três semanas. O aparelho já não se desliga. Traz o talão.", "f": "Que direito tem o cliente primeiro?",
   "o": ["Reparação ou substituição (Nacherfüllung): escolhe entre reparar ou uma chaleira nova.", "Receber logo o dinheiro de volta (resolução do contrato).", "Só um vale.", "Nenhum – tem de se dirigir ao fabricante."],
   "e": "Primeiro vem a reparação ou substituição. Só se falhar: resolução, redução do preço, indemnização."},
  {"f": "Que duas afirmações estão certas?", "o": ["Em mercadoria nova, o prazo de garantia legal é de dois anos a partir da entrega.", "A garantia comercial (Garantie) é voluntária.", "Todos os fabricantes têm de dar garantia comercial.", "A inversão do ónus da prova só vale seis meses.", "A redução do preço é um direito prioritário."],
   "e": "Gewährleistung = lei, 2 anos. Garantie = voluntária. Inversão do ónus da prova desde 2022: 1 ano. A redução vem depois."},
  {"situation": "Oito meses depois da compra, solta-se uma costura de um sofá. O comerciante diz que a cliente o usou mal.", "f": "Quem tem de provar se o defeito já existia na compra?",
   "o": ["O comerciante – no primeiro ano presume-se que o defeito já existia na compra.", "A cliente – tem sempre de provar tudo.", "Ninguém – depois de seis meses já não há direitos.", "O fabricante"],
   "e": "Inversão do ónus da prova: se o defeito aparecer no primeiro ano, o comerciante tem de provar o contrário."},
  {"situation": "Uma cliente comprou um casaco por 129,90 €. Tem um pequeno defeito no tecido. Fica com o casaco e recebe 20 % de redução.", "f": "Quantos euros recebe a cliente de volta?"}],
 "ru": [
  {"situation": "Через три недели покупатель возвращает электрочайник. Он больше не выключается. Чек у покупателя с собой.", "f": "Какое право есть у покупателя в первую очередь?",
   "o": ["Устранение недостатка (Nacherfüllung): он выбирает между ремонтом и новым чайником.", "Сразу вернуть деньги (отказ от договора).", "Только подарочный купон.", "Никакого – он должен обращаться к производителю."],
   "e": "Сначала – устранение недостатка (ремонт или замена). Только если не получилось: отказ от договора, уценка, возмещение ущерба."},
  {"f": "Какие два утверждения верны?", "o": ["Для нового товара срок законной гарантии – два года с момента передачи.", "Гарантия производителя (Garantie) – добровольная услуга.", "Каждый производитель обязан давать гарантию.", "Перенос бремени доказывания действует только шесть месяцев.", "Уценка – право первой очереди."],
   "e": "Gewährleistung = закон, 2 года. Garantie = добровольно. Перенос бремени доказывания с 2022 года: 1 год. Уценка – позже."},
  {"situation": "Через восемь месяцев после покупки у кресла расходится шов. Продавец говорит, что покупательница неправильно пользовалась креслом.", "f": "Кто должен доказать, был ли недостаток уже при покупке?",
   "o": ["Продавец – в первый год считается, что недостаток был уже при покупке.", "Покупательница – она всегда должна всё доказывать.", "Никто – через шесть месяцев прав больше нет.", "Производитель"],
   "e": "Перенос бремени доказывания: если недостаток проявился в первый год, продавец должен доказать обратное."},
  {"situation": "Покупательница купила куртку за 129,90 €. У неё небольшой дефект ткани. Покупательница оставляет куртку и получает уценку 20 %.", "f": "Сколько евро получит покупательница обратно?"}],
}

DATEN["LF7_M_1_Selbsttest_mehrsprachig.html"] = mit_tr("LF7_M_1_Selbsttest.html", TR_LF7_1)
DATEN["LF10_M_5_Selbsttest_mehrsprachig.html"] = mit_tr("LF10_M_5_Selbsttest.html", TR_LF10_5)


# ---------------------------------------------------------------- Ausbau auf alle Module
# Weitere Inhalte stehen in inhalte_*.py (je Lernfeld). Sie laufen in diesem Namensraum
# und tragen über setze() ein. Pro Modul wird nur der in der Übersicht verlinkte Test bestückt.
def setze(datei, aufgaben, tr=None, **weitere):
    d = {"aufgaben": aufgaben}
    d.update(weitere)
    if tr:
        for lang, liste in tr.items():
            assert len(liste) == len(aufgaben), (datei, lang)
            for q, t in zip(aufgaben, liste):
                if t:
                    q.setdefault("tr", {})[lang] = t
    DATEN[datei] = d

def _q(typ, sit, f, **k):
    d = {"typ": typ}
    if sit: d["situation"] = sit
    d["f"] = f
    d.update({x: y for x, y in k.items() if y is not None})
    return d
def mc(f, o, r, e, sit=None, tipp=None, bild=None):        return _q("mc", sit, f, o=o, r=r, e=e, tipp=tipp, bild=bild)
def mehr(f, o, r, e, sit=None, tipp=None, bild=None):      return _q("mehr", sit, f, o=o, r=r, e=e, tipp=tipp, bild=bild)
def reihe(f, schritte, e, sit=None, tipp=None, bild=None): return _q("reihe", sit, f, schritte=schritte, e=e, tipp=tipp, bild=bild)
def rech(f, loesung, weg, einheit="€", sit=None, tol=0.01, e=None, tipp=None, bild=None):
    return _q("rechnen", sit, f, loesung=loesung, weg=weg, einheit=einheit, tol=tol, e=e, tipp=tipp, bild=bild)

def T(f=None, o=None, e=None, sit=None, schritte=None):
    """Übersetzung einer Aufgabe (nur die angegebenen Felder)."""
    return {k: v for k, v in (("situation", sit), ("f", f), ("o", o), ("schritte", schritte), ("e", e)) if v is not None}

def beide(basis, aufgaben, es):
    """WiSo/WPF: deutsche Fassung (nur Deutsch) und spanische Fassung (Deutsch + Spanisch sichtbar)."""
    setze(basis + "_Selbsttest.html", copy.deepcopy(aufgaben))
    setze(basis + "_Selbsttest_ES.html", copy.deepcopy(aufgaben), {"es": es}, sprache="es")

import glob as _glob, os as _os
for _f in sorted(_glob.glob(_os.path.join(_os.path.dirname(_os.path.abspath(__file__)), "inhalte_*.py"))):
    exec(compile(open(_f, encoding="utf-8").read(), _f, "exec"))
