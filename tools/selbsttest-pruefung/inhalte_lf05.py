# LF 5 – Werben und den Verkauf fördern (deutsche Tests M1, M3, M4, M6, M7, M9–M11; M2, M5, M8 siehe inhalte.py)

setze("LF5_M_1_Selbsttest.html", [
  mc("Welche Kombination beschreibt diese Werbung richtig?", ["Massenwerbung – Alleinwerbung – Warenwerbung", "Direktwerbung – Sammelwerbung – Firmenwerbung",
     "Massenwerbung – Gemeinschaftswerbung – Sortimentswerbung", "Direktwerbung – Alleinwerbung – Aktionswerbung"], 0,
     "Zeitung = an alle (Massenwerbung). Nur die Hafenhaus GmbH (Alleinwerbung). Ein Artikel mit Preis (Warenwerbung).",
     sit="Die Hafenhaus GmbH wirbt in der Tageszeitung mit einem Foto eines Kaffeevollautomaten für 399 €."),
  mc("Welche Werbeart ist das?", ["Gemeinschaftswerbung", "Sammelwerbung", "Alleinwerbung", "Direktwerbung"], 0,
     "Mehrere Betriebe werben zusammen UND nennen ihre Namen → Gemeinschaftswerbung. Ohne Namen wäre es Sammelwerbung.",
     sit="Alle Geschäfte der Bremerhavener Fußgängerzone werben gemeinsam mit einem Plakat. Alle Namen stehen darauf."),
  mc("Welche Werbeart ist das?", ["Direktwerbung", "Massenwerbung", "Sammelwerbung", "Firmenwerbung"], 0,
     "Bestimmte Personen werden persönlich angesprochen.",
     sit="Stammkunden der Hafenhaus GmbH bekommen einen persönlich adressierten Brief mit einer Einladung zum Kundenabend."),
  mehr("Welche zwei Ziele verfolgt die Hafenhaus GmbH mit Werbung?", ["Neue Kunden gewinnen", "Stammkunden binden", "Die Preise der Lieferanten senken",
       "Den Umsatz verringern", "Weniger Kunden im Laden haben"], [0, 1], "Werbung soll Kunden gewinnen und binden und so den Absatz steigern."),
])

setze("LF5_M_3_Selbsttest.html", [
  mc("Was ist bei diesem Plakat der Werbeträger?", ["Die Haltestelle (Wartehäuschen)", "Das Plakat", "Der Text auf dem Plakat", "Die Hafenhaus GmbH"], 0,
     "Werbemittel = das Plakat (die Botschaft). Werbeträger = das Medium, das es zu den Menschen bringt.",
     sit="An einer Bushaltestelle hängt ein Plakat der Hafenhaus GmbH zum Sommerschlussverkauf."),
  mc("Welche Art Werbemittel ist ein Radiospot?", ["Akustisch", "Optisch", "Geschmacklich", "Geruchlich"], 0, "Der Radiospot spricht das Gehör an."),
  mc("Was ist ein gemischtes Werbemittel?", ["Ein Werbefilm mit Bild und Ton", "Ein Plakat", "Ein Radiospot", "Eine Kostprobe"], 0,
     "Gemischte Werbemittel sprechen mehrere Sinne gleichzeitig an."),
  mehr("Welche zwei Medien sind Printmedien?", ["Tageszeitung", "Anzeigenblatt", "Radio", "Kino", "Internet-Banner"], [0, 1],
       "Printmedien sind gedruckt: Zeitung, Zeitschrift, Anzeigenblatt."),
])

setze("LF5_M_4_Selbsttest.html", [
  mc("Welcher Begriff des Werbeplans ist gemeint?", ["Streukreis", "Streugebiet", "Streuzeit", "Werbeetat"], 0,
     "Streukreis = Welche Personen werden umworben?", sit="„Wir wollen mit der Aktion vor allem junge Familien mit Kindern ansprechen.“"),
  mc("Welcher Begriff des Werbeplans ist gemeint?", ["Streuzeit", "Streukreis", "Streugebiet", "Werbeetat"], 0,
     "Streuzeit = Wann beginnt die Werbung und wie oft wird geworben?", sit="„Die Anzeige erscheint vom 1. bis 14. Dezember jeden Samstag.“"),
  rech("Wie hoch sind die Verbreitungskosten?", 960.00, "40.000 Leser : 1.000 × 4,00 € = 160,00 € je Anzeige → 160,00 € × 6 = 960,00 €",
       sit="Eine Anzeige erreicht 40.000 Leser und erscheint sechsmal. 1.000 Kontakte kosten 4,00 €."),
  reihe("Bringe die Planung einer Werbeaktion in eine sinnvolle Reihenfolge.", ["Werbeetat festlegen (Wie viel Geld?)", "Streukreis und Streugebiet bestimmen (Wen? Wo?)",
        "Streuzeit planen (Wann? Wie oft?)", "Werbemittel und Werbeträger auswählen", "Werbeerfolg kontrollieren"],
        "Erst das Geld, dann Zielgruppe und Gebiet, dann Zeit und Mittel – am Ende die Erfolgskontrolle."),
])

setze("LF5_M_6_Selbsttest.html", [
  mc("Welche Form der Verkaufsförderung ist das?", ["Kundenpromotion", "Mitarbeiterpromotion", "Händlerpromotion", "Öffentlichkeitsarbeit"], 0,
     "Kurzfristige Aktionen am Verkaufsort, die sich an Kunden richten.", sit="An der Käsetheke der Hafenhaus GmbH gibt es am Samstag kostenlose Kostproben."),
  mc("Welche Form ist das?", ["Mitarbeiterpromotion", "Kundenpromotion", "Händlerpromotion", "Sponsoring"], 0,
     "Schulungen, Trainings und Prämien für eigene Verkäufer = Mitarbeiterpromotion.",
     sit="Ein Hersteller schult das Verkaufspersonal der Hafenhaus GmbH zu den neuen Kaffeevollautomaten."),
  mc("Wie ist das einzuordnen?", ["Öffentlichkeitsarbeit (Public Relations)", "Kundenpromotion", "Direktwerbung", "Mitarbeiterpromotion"], 0,
     "Ziel ist Vertrauen und ein gutes Bild in der Öffentlichkeit – nicht der Verkauf eines Artikels.",
     sit="Die Hafenhaus GmbH spendet dem Kindergarten nebenan neue Spielgeräte und lädt die Lokalzeitung zur Übergabe ein."),
  mc("Was ist typisch für Sponsoring?", ["Leistung und Gegenleistung, z. B. Geld gegen Logo auf den Trikots", "Eine Spende ohne jede Gegenleistung",
     "Ein Rabatt an der Kasse", "Eine Schulung der Mitarbeiter"], 0, "Sponsoring beruht auf gegenseitigem Leistungsaustausch."),
])

setze("LF5_M_7_Selbsttest.html", [
  mc("Was braucht die Hafenhaus GmbH, bevor sie den Newsletter schickt?", ["Die Zustimmung der Kundin", "Nur die E-Mail-Adresse",
     "Die Zustimmung des Lieferanten", "Nichts"], 0, "Werbe-E-Mails dürfen nur mit Einwilligung verschickt werden.",
     sit="Eine Kundin hat beim Kauf ihre E-Mail-Adresse für den Kassenbon angegeben. Die Hafenhaus GmbH will ihr nun jede Woche einen Newsletter schicken."),
  mc("Welches Ziel hat Kundenbindung?", ["Aus Laufkunden Stammkunden machen", "Möglichst viele Neukunden nur einmal bedienen",
     "Kunden zu Lieferanten machen", "Die Werbung einstellen"], 0, "Kundenbindung setzt nach dem Kauf an und soll Kunden halten."),
  mehr("Welche zwei Maßnahmen sind Kundenbindungsinstrumente?", ["Kundenkarte mit Bonuspunkten", "Kunden-App mit persönlichen Coupons",
       "Ein Plakat an der Autobahn", "Höhere Preise für Stammkunden", "Kein Umtausch"], [0, 1], "Kundenkarte und App belohnen das Wiederkommen."),
  mc("Was nennt man es, wenn die Hafenhaus GmbH auf Instagram Geschichten über ihre Azubis erzählt?", ["Storytelling", "Sponsoring", "Direktwerbung", "Sammelwerbung"], 0,
     "Storytelling: Ein Betrieb erzählt Geschichten über sich – das schafft Nähe und Vertrauen."),
])

setze("LF5_M_9_Selbsttest.html", [
  mc("Welche Verpackungsart ist der Karton?", ["Transportverpackung", "Verkaufsverpackung", "Umverpackung", "Mehrwegverpackung"], 0,
     "Transportverpackung: schützt die Ware auf dem Weg vom Hersteller zum Händler.", sit="Zwölf Flaschen Shampoo kommen in einem Karton im Lager der Hafenhaus GmbH an."),
  mc("Was ist die Faltschachtel um die Zahnpastatube?", ["Umverpackung", "Transportverpackung", "Verkaufsverpackung", "Mehrwegverpackung"], 0,
     "Umverpackung = zusätzliche Verpackung um die Verkaufsverpackung (die Tube)."),
  mc("Was muss die Hafenhaus GmbH tun?", ["Die Umverpackungen zurücknehmen und dem Recycling zuführen", "Sie in den Restmüll werfen",
     "Den Kunden eine Gebühr berechnen", "Sie dem Lieferanten in Rechnung stellen"], 0, "Nach dem Verpackungsgesetz muss der Händler Umverpackungen zurücknehmen.",
     sit="Ein Kunde lässt an der Kasse die Faltschachteln seiner Einkäufe liegen."),
  mehr("Welche zwei Verpackungen sind Mehrwegverpackungen?", ["Pfandflasche aus Glas", "Joghurtglas mit Pfand", "Chipstüte", "Einwegdose", "Folienbeutel"], [0, 1],
       "Mehrweg = wird gereinigt und wieder befüllt."),
])

setze("LF5_M_10_Selbsttest.html", [
  mc("Wer haftet für den Schaden?", ["Die Hafenhaus GmbH", "Der Kunde", "Der Hersteller", "Niemand"], 0,
     "Liefert der Händler mit eigenem Fahrzeug, haftet er bis zur Übergabe beim Kunden.",
     sit="Ein Fahrer der Hafenhaus GmbH bringt eine Waschmaschine mit dem eigenen Lkw zu einer Kundin. Unterwegs wird sie beschädigt."),
  mc("Was bestätigt die Kundin mit ihrer Unterschrift auf dem Lieferschein?", ["Die ordnungsgemäße Zustellung", "Dass sie die Rechnung bezahlt hat",
     "Dass das Gerät nie kaputtgeht", "Die Garantie"], 0, "Der Lieferschein-Durchschlag beweist die Zustellung."),
  mc("Was darf der Fahrer mit Inkassovollmacht?", ["Den fälligen Rechnungsbetrag sofort kassieren", "Den Preis ändern", "Die Ware behalten", "Rabatt geben"], 0,
     "Inkassovollmacht = Berechtigung, Geld einzunehmen."),
  mc("Wer ist das?", ["Ein Spediteur", "Ein Frachtführer", "Ein Lagerhalter", "Ein Handelsvertreter"], 0,
     "Der Spediteur besorgt die Versendung im eigenen Namen für fremde Rechnung. Der Frachtführer befördert selbst.",
     sit="Eine Firma organisiert für die Hafenhaus GmbH den Versand von Möbeln und beauftragt dafür verschiedene Transportunternehmen."),
])

setze("LF5_M_11_Selbsttest.html", [
  reihe("Bringe die Phasen der Teamarbeit in die richtige Reihenfolge.", ["Zielvereinbarung", "Einzelbeiträge", "Diskussion",
        "Gemeinsame Lösung", "Präsentation"], "1 Ziel – 2 Beiträge – 3 Diskussion – 4 Lösung – 5 Präsentation."),
  mc("Was gehört zur Vorbereitung einer Teamsitzung?", ["Eine Tagesordnung mit Zeitrahmen aufstellen und verschicken", "Ohne Plan anfangen",
     "Nur die Teamleitung einladen", "Das Protokoll vorher schreiben"], 0, "Eine gute Sitzung braucht eine Tagesordnung und Informationen im Voraus.",
     sit="Marie leitet nächste Woche eine Teamsitzung zur Umgestaltung der Kassenzone."),
  mc("Welche Protokollart passt, wenn nur die Beschlüsse festgehalten werden sollen?", ["Ergebnisprotokoll", "Verlaufsprotokoll", "Wortprotokoll", "Kein Protokoll"], 0,
     "Ergebnisprotokoll: nur Ergebnisse. Verlaufsprotokoll: auch der Ablauf der Diskussion."),
  mehr("Welche zwei Regeln gehören zu einer guten Gesprächsführung im Team?", ["Andere ausreden lassen", "Sachlich bleiben",
       "Wer am lautesten spricht, hat recht", "Kritik persönlich nehmen und zurückschlagen", "Nebenbei telefonieren"], [0, 1],
       "Ausreden lassen und sachlich bleiben sorgen für eine gute Atmosphäre."),
])
