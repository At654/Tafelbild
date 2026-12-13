# LF 1 – Das Einzelhandelsunternehmen repräsentieren (deutsche Tests M1–M6, M13)

setze("LF1_M_1_Selbsttest.html", [
  mc("Welcher Strom im Wirtschaftskreislauf ist hier beschrieben?",
     ["Ein Geldstrom von den Haushalten zu den Unternehmen (Konsumausgaben)", "Ein Güterstrom von den Haushalten zu den Unternehmen",
      "Ein Geldstrom von den Unternehmen zu den Haushalten (Einkommen)", "Ein Güterstrom vom Staat zu den Banken"], 0,
     "Die Haushalte zahlen für Waren – das Geld fließt als Konsumausgaben zu den Unternehmen.",
     sit="Frau Ahmadi kauft in der Hafenhaus GmbH eine Kaffeemaschine und bezahlt 89 € an der Kasse."),
  mc("Welchen Produktionsfaktor stellt Herr Lund der Hafenhaus GmbH zur Verfügung?",
     ["Arbeit", "Boden", "Kapital", "Konsumausgaben"], 0,
     "Wer in einem Betrieb mitarbeitet, stellt den Produktionsfaktor Arbeit zur Verfügung. Dafür bekommt er Einkommen.",
     sit="Herr Lund arbeitet als Abteilungsleiter in der Textilabteilung und bekommt jeden Monat sein Gehalt."),
  mehr("Welche zwei Aussagen zum einfachen Wirtschaftskreislauf sind richtig?",
       ["Güterstrom und Geldstrom fließen in entgegengesetzte Richtungen.", "Haushalte bieten Arbeitskraft an und bekommen dafür Einkommen.",
        "Der Staat und die Banken sind Teil des einfachen Kreislaufs.", "Unternehmen geben den Haushalten Konsumausgaben.",
        "Güterstrom und Geldstrom fließen in dieselbe Richtung."], [0, 1],
       "Im einfachen Kreislauf gibt es nur Haushalte und Unternehmen. Staat und Banken fehlen dort."),
  reihe("Bringe den Kreislauf in die richtige Reihenfolge – beginne bei Leonie.",
        ["Leonie arbeitet in der Hafenhaus GmbH (Arbeitskraft).", "Leonie bekommt dafür ihr Gehalt (Einkommen).",
         "Leonie kauft mit dem Geld Lebensmittel ein (Konsumausgaben).", "Der Supermarkt nimmt das Geld ein und kann neue Ware bezahlen."],
        "Arbeitskraft → Einkommen → Konsumausgaben → Einnahmen der Unternehmen: So schließt sich der Kreislauf."),
])

setze("LF1_M_2_Selbsttest.html", [
  reihe("Ordne die Stationen eines T-Shirts vom Rohstoff bis zum Kunden.",
        ["Ein Bauer erntet Baumwolle (Urproduktion).", "Eine Fabrik näht daraus T-Shirts (Weiterverarbeitung).",
         "Ein Großhändler kauft große Mengen und beliefert Geschäfte.", "Die Hafenhaus GmbH verkauft das T-Shirt an Kunden (Einzelhandel)."],
        "Urproduktion → Weiterverarbeitung → Großhandel → Einzelhandel → Verbraucher."),
  mc("Zu welchem Wirtschaftssektor gehört die Hafenhaus GmbH?",
     ["Tertiärer Sektor (Dienstleistung und Handel)", "Primärer Sektor (Urproduktion)", "Sekundärer Sektor (Weiterverarbeitung)", "Zu keinem Sektor"], 0,
     "Handel und Dienstleistungen bilden den tertiären Sektor. Dort arbeiten in Deutschland die meisten Menschen.",
     sit="Die Hafenhaus GmbH kauft Waren ein und verkauft sie an Endverbraucher."),
  mc("Was kennzeichnet einen Einzelhandelsbetrieb?",
     ["Er verkauft Waren meist unverändert in kleinen Mengen an Verbraucher.", "Er stellt die Waren selbst her.",
      "Er verkauft nur an andere Händler.", "Er gewinnt Rohstoffe."], 0,
     "Einzelhandel = Verkauf an Endverbraucher. Der Großhandel verkauft dagegen an Händler oder Betriebe."),
  mehr("Welche zwei Betriebe gehören zum sekundären Sektor?",
       ["Eine Möbelfabrik", "Eine Brauerei", "Ein Friseursalon", "Ein Bauernhof", "Ein Supermarkt"], [0, 1],
       "Sekundärer Sektor = Rohstoffe werden weiterverarbeitet. Friseur und Supermarkt: tertiär. Bauernhof: primär."),
])

setze("LF1_M_3_Selbsttest.html", [
  reihe("Bringe die Begriffe in die richtige Reihenfolge.",
        ["Bedürfnis: Jana hat Durst.", "Bedarf: Jana hat 2 € dabei und kann sich ein Getränk leisten.",
         "Nachfrage: Jana kauft an der Kasse eine Flasche Wasser."],
        "Bedürfnis (Wunsch) → Bedarf (Wunsch + Kaufkraft) → Nachfrage (am Markt gekauft)."),
  mc("Welche Güterart ist die neue Scannerkasse für die Hafenhaus GmbH?",
     ["Produktionsgut und Gebrauchsgut", "Konsumgut und Verbrauchsgut", "Freies Gut", "Dienstleistung"], 0,
     "Die Kasse dient dem Betrieb zur Leistungserstellung (Produktionsgut) und wird lange genutzt (Gebrauchsgut).",
     sit="Die Hafenhaus GmbH kauft eine neue Scannerkasse für den Kassenbereich."),
  mehr("Welche zwei Beispiele sind Verbrauchsgüter im Haushalt?",
       ["Milch", "Zahnpasta", "Waschmaschine", "Sofa", "Fahrrad"], [0, 1],
       "Verbrauchsgüter sind nach einmaligem Gebrauch weg. Waschmaschine, Sofa, Fahrrad sind Gebrauchsgüter."),
  mc("Welche Bedürfnisart ist das?",
     ["Luxusbedürfnis", "Existenzbedürfnis", "Kollektivbedürfnis", "Kein Bedürfnis"], 0,
     "Eine teure Designeruhr braucht man nicht zum Leben – sie ist ein Luxusbedürfnis.",
     sit="Ein Kunde möchte sich eine Designeruhr für 2.500 € kaufen, obwohl er schon eine Uhr hat."),
])

setze("LF1_M_4_Selbsttest.html", [
  mc("Nach welchem Prinzip handelt die Hafenhaus GmbH?",
     ["Minimalprinzip", "Maximalprinzip", "Kein ökonomisches Prinzip", "Gewinnprinzip"], 0,
     "Das Ziel (500 Tüten) steht fest, der Einsatz (Preis) soll möglichst klein sein → Minimalprinzip.",
     sit="Die Hafenhaus GmbH braucht 500 Papiertüten mit Logo. Sie holt drei Angebote ein und nimmt das günstigste."),
  mc("Nach welchem Prinzip handelt Tom?",
     ["Maximalprinzip", "Minimalprinzip", "Kein ökonomisches Prinzip", "Sparprinzip"], 0,
     "Die Mittel (60 €) stehen fest, der Nutzen soll möglichst groß sein → Maximalprinzip.",
     sit="Tom hat 60 € Budget für Getränke zur Abschlussfeier. Er will dafür so viele Getränke wie möglich kaufen."),
  mc("Welche Aussage ist unsinnig und kein ökonomisches Prinzip?",
     ["Mit möglichst wenig Personal möglichst viel Umsatz machen", "Mit dem vorhandenen Personal möglichst viel Umsatz machen",
      "Einen festen Umsatz mit möglichst wenig Personal schaffen", "Mit festem Werbebudget möglichst viele Kunden erreichen"], 0,
     "Man kann nicht gleichzeitig Mittel UND Ziel optimieren. Eines muss feststehen."),
  mc("Warum müssen Menschen und Unternehmen wirtschaften?",
     ["Weil die Bedürfnisse größer sind als die vorhandenen Mittel (Knappheit)", "Weil das Gesetz es vorschreibt",
      "Weil alle Güter freie Güter sind", "Weil Geld unbegrenzt vorhanden ist"], 0,
     "Knappheit: Die Mittel reichen nicht für alle Wünsche. Deshalb muss man vernünftig auswählen."),
])

PREIS_GRAFIK = '''<svg viewBox="0 0 420 260" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,Arial,sans-serif" role="img" aria-label="Angebots- und Nachfragekurve">
<line x1="50" y1="220" x2="400" y2="220" stroke="#333"/><line x1="50" y1="220" x2="50" y2="20" stroke="#333"/>
<text x="400" y="240" font-size="12" text-anchor="end">Menge</text><text x="45" y="16" font-size="12">Preis</text>
<line x1="70" y1="40" x2="380" y2="200" stroke="#1F4E79" stroke-width="3"/><text x="372" y="190" font-size="13" fill="#1F4E79" text-anchor="end">N</text>
<line x1="70" y1="200" x2="380" y2="40" stroke="#C00000" stroke-width="3"/><text x="372" y="58" font-size="13" fill="#C00000" text-anchor="end">A</text>
<g font-size="14" font-weight="700" fill="#fff"><circle cx="225" cy="120" r="13" fill="#2E6B45"/><text x="225" y="125" text-anchor="middle">B</text>
<circle cx="130" cy="72" r="13" fill="#7a3d00"/><text x="130" y="77" text-anchor="middle">C</text>
<circle cx="130" cy="168" r="13" fill="#7a3d00"/><text x="130" y="173" text-anchor="middle">D</text></g>
<line x1="50" y1="120" x2="225" y2="120" stroke="#2E6B45" stroke-dasharray="4 4"/>
</svg>'''

setze("LF1_M_5_Selbsttest.html", [
  mc("Welcher Punkt in der Grafik zeigt den Gleichgewichtspreis?", ["B", "C", "D", "Keiner"], 0,
     "Der Gleichgewichtspreis liegt im Schnittpunkt von Angebots- (A) und Nachfragekurve (N).", bild=PREIS_GRAFIK),
  mc("Was entsteht, wenn der Preis über dem Gleichgewichtspreis liegt?",
     ["Ein Angebotsüberschuss – Ware bleibt liegen", "Ein Nachfrageüberschuss – Käufer gehen leer aus",
      "Gleichgewicht", "Der Staat legt den Preis fest"], 0,
     "Preis zu hoch → Anbieter wollen viel verkaufen, Nachfrager kaufen wenig → Angebotsüberschuss."),
  mc("Welche Marktsituation liegt vor?",
     ["Verkäufermarkt", "Käufermarkt", "Gleichgewicht", "Angebotsüberschuss"], 0,
     "Die Nachfrage ist größer als das Angebot – der Verkäufer ist in der stärkeren Position.",
     sit="Eine neue Spielkonsole ist am ersten Verkaufstag nach zehn Minuten ausverkauft. Viele Kunden gehen leer aus."),
  mc("Wie reagiert die Hafenhaus GmbH am besten?",
     ["Sie senkt den Preis, damit mehr Kunden kaufen.", "Sie erhöht den Preis.", "Sie bestellt sofort doppelt so viele Jacken.", "Sie tut nichts."], 0,
     "Angebotsüberschuss: Der Preis ist zu hoch. Eine Preissenkung erhöht die Nachfrage.",
     sit="Im Januar hängen noch viele Winterjacken im Lager. Kaum ein Kunde kauft sie."),
])

setze("LF1_M_6_Selbsttest.html", [
  mc("Zu welcher Dimension der Nachhaltigkeit gehört diese Maßnahme?",
     ["Soziale Dimension", "Ökologische Dimension", "Ökonomische Dimension", "Zu keiner"], 0,
     "Faire Löhne, gute Arbeitsbedingungen und Ausbildungsplätze gehören zur sozialen Dimension.",
     sit="Die Hafenhaus GmbH bildet jedes Jahr fünf Jugendliche aus und zahlt allen Beschäftigten Tariflohn."),
  reihe("Ordne nach der Abfallhierarchie: Was ist am besten, was am schlechtesten?",
        ["Abfall vermeiden (z. B. Mehrwegnetz statt Tüte)", "Abfall vermindern (z. B. dünnere Folie)",
         "Abfall recyceln (z. B. Kartons zur Altpapiersammlung)", "Abfall beseitigen (Restmüll)"],
        "Vermeiden vor Vermindern vor Verwerten vor Beseitigen."),
  mc("Was muss die Verkäuferin tun?",
     ["Die Batterien kostenlos annehmen – wer Batterien verkauft, muss alte zurücknehmen.", "Die Annahme ablehnen, weil sie woanders gekauft wurden.",
      "Eine Gebühr verlangen.", "Den Kunden zum Wertstoffhof schicken."], 0,
     "Händler, die Batterien verkaufen, müssen Altbatterien kostenlos zurücknehmen – egal, wo sie gekauft wurden.",
     sit="Ein Kunde bringt alte Batterien zurück, die er in einem anderen Geschäft gekauft hat. Die Hafenhaus GmbH verkauft auch Batterien."),
  mehr("Welche zwei Maßnahmen sind ökologisch nachhaltig?",
       ["LED-Lampen statt Halogenlampen", "Joghurt im Pfandglas anbieten", "Mehr Plastiktüten kostenlos ausgeben",
        "Das Licht nachts im ganzen Laden anlassen", "Jede Banane einzeln in Folie verpacken"], [0, 1],
       "Weniger Energie und Mehrweg schonen die Umwelt."),
])

setze("LF1_M_13_Selbsttest.html", [
  reihe("Bringe die Teile deiner Präsentation über deinen Ausbildungsbetrieb in die richtige Reihenfolge.",
        ["Begrüßung und Thema nennen", "Überblick über die Gliederung geben", "Hauptteil: Betrieb, Sortiment und Abteilungen vorstellen",
         "Zusammenfassung", "Dank und Raum für Fragen"],
        "Einstieg (Begrüßung, Thema, Überblick) → Hauptteil → Abschluss (Zusammenfassung, Dank)."),
  mc("Was rätst du Kevin?",
     ["Größere Schrift (mindestens 24 pt) und weniger Text pro Folie", "Noch mehr Text, damit nichts fehlt",
      "Schneller sprechen", "Die Folien vorlesen und dabei zur Wand schauen"], 0,
     "Folien müssen auch hinten gut lesbar sein: große Schrift, Stichworte statt ganzer Sätze.",
     sit="Kevin zeigt eine Folie mit 15 Zeilen Text in Schriftgröße 12. Die Klasse hinten kann nichts lesen."),
  mc("Welches Feedback ist richtig formuliert?",
     ["„Mir hat dein Einstieg gut gefallen. Ich würde beim nächsten Mal mehr Blickkontakt halten.“",
      "„Das war schlecht.“", "„Du hast nur auf die Wand geguckt, typisch.“", "„Keine Ahnung, war okay.“"], 0,
     "Gutes Feedback: zuerst etwas Positives, in der Ich-Form, mit einem konkreten Tipp."),
  mehr("Welche zwei Tipps zur Körpersprache sind richtig?",
       ["Blickkontakt zum Publikum halten", "Aufrecht und ruhig stehen", "Die Hände in die Hosentaschen stecken",
        "Mit dem Rücken zum Publikum sprechen", "Auf den Boden schauen"], [0, 1],
       "Blickkontakt und eine offene, ruhige Haltung wirken sicher und freundlich."),
])
