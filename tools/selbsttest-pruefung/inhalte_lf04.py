# LF 4 – Waren präsentieren (deutsche Tests M1, M2, M4–M9, M11; M3 und M10 siehe inhalte.py)

setze("LF4_M_1_Selbsttest.html", [
  mc("Welche Strategie der Verkaufsraumgestaltung verfolgt die Hafenhaus GmbH?", ["Erlebnisstrategie", "Discountstrategie", "Keine Strategie", "Lagerstrategie"], 0,
     "Licht, Musik, Duft und Verkostung machen den Einkauf zum Erlebnis.",
     sit="In der Lebensmittelabteilung gibt es eine Themenwelt „Grillabend“ mit Musik, Holzdeko und einer Würstchen-Verkostung."),
  mehr("Welche zwei Ziele verfolgt die Hafenhaus GmbH mit Visual Merchandising?",
       ["Die Verweildauer der Kunden erhöhen", "Den Umsatz steigern", "Die Lieferanten auswählen", "Die Löhne senken", "Weniger Ware verkaufen"], [0, 1],
       "Visual Merchandising ist optische Verkaufsförderung: Kunden sollen länger bleiben und mehr kaufen."),
  mc("Was ist das?", ["Ein Shop-in-Shop", "Ein Lager", "Eine Vorwahl", "Ein Randsortiment"], 0,
     "Shop-in-Shop: ein eigener Bereich einer Marke innerhalb eines Geschäfts.",
     sit="In der Textilabteilung hat eine bekannte Jeansmarke eine eigene Fläche mit eigener Einrichtung und eigenem Logo."),
  mc("Zu welchem Element der Verkaufsraumgestaltung gehört das Schaufenster?", ["Ladenumfeld", "Warenträger", "Verkaufshilfen", "Sortiment"], 0,
     "Zum Ladenumfeld gehören Gebäude, Fassade, Schaufenster und Eingang."),
])

setze("LF4_M_2_Selbsttest.html", [
  mc("Welche Beleuchtung passt am besten?", ["Akzentbeleuchtung", "Grundbeleuchtung", "Notbeleuchtung", "Gar kein Licht"], 0,
     "Akzentlicht hebt einzelne Waren oder Dekoinseln hervor.", sit="Auf einem Podest steht eine neue Kaffeemaschine. Sie soll den Kunden sofort auffallen."),
  mc("Welches Licht passt zur Fleischtheke?", ["Warmes Licht", "Kaltes, blaues Licht", "Rotes Blinklicht", "Möglichst dunkel"], 0,
     "Warmes Licht lässt Fleisch frisch und appetitlich aussehen."),
  mc("Welche Farbe wirkt aktivierend und passt zu einem Sonderangebot?", ["Rot", "Blau", "Grau", "Braun"], 0,
     "Rot ist auffällig und aktivierend – gut für Angebote. Blau wirkt kühl und ruhig."),
  mehr("Welche zwei Maßnahmen sprechen die Sinne der Kunden an und verlängern die Verweildauer?",
       ["Eine Ruhezone mit Sitzmöglichkeiten", "Ein passender Duft in der Abteilung", "Laute, hektische Musik im Möbelhaus",
        "Grelles Licht in der Umkleide", "Verstellte Gänge"], [0, 1],
       "Ruhezonen und angenehme Düfte schaffen Atmosphäre. Hektische Musik und Hindernisse vertreiben Kunden."),
])

setze("LF4_M_4_Selbsttest.html", [
  mc("Welche Verkaufsform liegt vor?", ["Vorwahl", "Vollbedienung", "Selbstbedienung", "Click & Collect"], 0,
     "Vorwahl: Kunden wählen selbst vor, Beratung gibt es auf Wunsch.",
     sit="In der Schuhabteilung probieren Kunden selbst Schuhe an. Wer möchte, bekommt Beratung."),
  mc("Welche Kontaktaufnahme passt in der Vorwahl am besten?", ["„Diese Jacke gibt es auch in Dunkelblau – soll ich sie Ihnen holen?“",
     "„Kann ich Ihnen helfen?“", "„Was wollen Sie?“", "Nichts sagen und weggehen"], 0,
     "In der Vorwahl spricht man warenbezogen an – nicht mit einer Frage, auf die man „Nein“ sagen kann.",
     sit="Eine Kundin hält eine schwarze Jacke in der Hand und schaut sich suchend um."),
  mc("Welche Verkaufsform passt zu teurem Schmuck?", ["Vollbedienung", "Selbstbedienung", "Vorwahl", "Automatenverkauf"], 0,
     "Je erklärungsbedürftiger und wertvoller die Ware, desto mehr Bedienung."),
  mehr("Welche zwei Signale zeigen, dass eine Kundin beraten werden möchte?",
       ["Sie sucht Blickkontakt zum Personal.", "Sie vergleicht zwei Artikel und schaut sich um.", "Sie telefoniert und geht zügig weiter.",
        "Sie wendet sich ab, als du kommst.", "Sie sagt: „Ich schaue nur.“"], [0, 1],
       "Blickkontakt und suchendes Vergleichen sind Signale. Wer sich abwendet, möchte in Ruhe schauen."),
])

setze("LF4_M_5_Selbsttest.html", [
  mc("Welche Wegeführung liegt vor?", ["Zwangsumlauf", "Loop", "Kreuzprinzip", "Sternprinzip"], 0,
     "Beim Zwangsumlauf kann der Kunde nicht vom vorgegebenen Weg abweichen.",
     sit="In einem Möbelhaus führt ein fester Weg mit Pfeilen am Boden durch alle Abteilungen. Abkürzungen gibt es nicht."),
  mc("Wie hoch sollten Warenträger in der Ladenmitte höchstens sein?", ["Etwa 1,50 m", "Etwa 2,50 m", "Etwa 3 m", "So hoch wie möglich"], 0,
     "Niedrige Warenträger in der Mitte sorgen für Übersicht."),
  mc("Was ist ein Faszinationspunkt?", ["Eine Dekoration mit Ware, die lange Wege unterbricht und Blicke anzieht", "Der Platz an der Kasse",
     "Ein Notausgang", "Ein Lagerregal"], 0, "Faszinationspunkte lenken die Kunden tiefer in den Laden."),
  mehr("Welche zwei Maßnahmen helfen älteren Kunden?", ["Sitzmöglichkeiten", "Größere Preisschilder", "Engere Gänge",
       "Waren nur in der Reckzone", "Lautere Musik"], [0, 1], "Barrierefreiheit: breite Gänge, Sitzplätze und gut lesbare Schilder."),
])

setze("LF4_M_6_Selbsttest.html", [
  mc("Wohin stellt die Hafenhaus GmbH die Milch?", ["Hinten im Laden", "Direkt neben den Eingang", "In die Kassenzone", "Ins Schaufenster"], 0,
     "Mussartikel werden sowieso gesucht. Hinten platziert, laufen Kunden an vielen anderen Waren vorbei.",
     sit="Milch ist ein Mussartikel – fast jeder Kunde kauft sie."),
  mc("Warum ist der Eingangsbereich verkaufsschwach?", ["Kunden gehen schnell hindurch und orientieren sich erst.", "Dort ist es zu hell.",
     "Dort stehen immer die teuersten Waren.", "Dort darf nichts verkauft werden."], 0, "In der Eingangszone „bremsen“ Kunden erst ab."),
  mc("Wohin gehören diebstahlgefährdete Artikel wie Rasierklingen?", ["In Sichtweite des Personals, z. B. in die Kassenzone", "In eine dunkle Ecke",
     "In die Bückzone am Ende des Gangs", "Vor den Notausgang"], 0, "Was gestohlen werden kann, gehört dorthin, wo Personal es sieht."),
  mc("Welche Maßnahme wertet eine verkaufsschwache Ecke auf?", ["Einen Magnetartikel oder ein Sonderangebot dort platzieren", "Das Licht ausschalten",
     "Leere Kartons abstellen", "Nichts tun"], 0, "Magnetartikel und Angebote locken Kunden in schwache Zonen."),
])

setze("LF4_M_7_Selbsttest.html", [
  mc("Welche Platzierungsart ist das?", ["Verbundplatzierung", "Zweitplatzierung", "Blockplatzierung", "Mehrfachplatzierung"], 0,
     "Artikel, die sich ergänzen, stehen zusammen.", sit="Neben den Spaghetti stehen Tomatensoße und geriebener Parmesan."),
  mc("Welche Platzierungsart ist das?", ["Zweitplatzierung", "Verbundplatzierung", "Stammplatzierung", "Blockplatzierung"], 0,
     "Der Artikel steht an seinem Stammplatz UND zusätzlich an einer zweiten Stelle.",
     sit="Grillkohle steht im Regal und im Sommer zusätzlich auf einem Display am Eingang."),
  mc("Welcher Warenträger passt zu einer teuren Uhr?", ["Vitrine", "Wühltisch", "Palette", "Rundständer"], 0, "Wertvolle Ware: geschützt und gut sichtbar in der Vitrine."),
  mehr("Welche zwei Vorteile hat die Verbundplatzierung für den Betrieb?", ["Mehr Zusatzkäufe", "Mehr Impulskäufe", "Weniger Umsatz",
       "Längere Wartezeit an der Kasse", "Mehr Diebstahl"], [0, 1], "Kunden kaufen das Passende gleich mit."),
])

REGAL = '''<svg viewBox="0 0 360 300" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,Arial,sans-serif" role="img" aria-label="Regal mit vier Zonen A bis D">
<rect x="60" y="10" width="200" height="280" fill="#f4efe6" stroke="#5b4636" stroke-width="3"/>
<g stroke="#5b4636" stroke-width="3"><line x1="60" y1="80" x2="260" y2="80"/><line x1="60" y1="150" x2="260" y2="150"/><line x1="60" y1="220" x2="260" y2="220"/></g>
<g font-size="22" font-weight="700" fill="#C00000" text-anchor="middle"><text x="160" y="52">A</text><text x="160" y="122">B</text><text x="160" y="192">C</text><text x="160" y="262">D</text></g>
<g font-size="12" fill="#333"><text x="268" y="84">1,70 m</text><text x="268" y="154">1,20 m</text><text x="268" y="224">0,70 m</text></g>
</svg>'''

setze("LF4_M_8_Selbsttest.html", [
  mc("In welcher Zone steht Ware auf Augenhöhe (Sichtzone)?", ["B", "A", "C", "D"], 0, "Sichtzone: 1,20–1,70 m – am verkaufsstärksten.", bild=REGAL),
  mc("In welche Zone gehören schwere Großpackungen Waschmittel?", ["D", "A", "B", "C"], 0, "Schwere, sperrige Ware gehört in die Bückzone (unter 0,70 m).", bild=REGAL),
  mc("Welcher Artikel gehört in die Sichtzone?", ["Ein Artikel mit hoher Gewinnspanne", "Ein Mussartikel, den jeder sucht", "Eine schwere Großpackung", "Leergut"], 0,
     "In der besten Zone soll stehen, was dem Betrieb am meisten bringt."),
  mc("Was machst du bei der Regalpflege richtig?", ["Ältere Ware nach vorn, neue nach hinten, Packungsbild nach vorn", "Neue Ware nach vorn stellen",
     "Lücken mit leeren Kartons füllen", "Preisschilder entfernen"], 0, "First in – first out: Ältere Ware wird zuerst verkauft.",
     sit="Du füllst das Joghurtregal mit einer neuen Lieferung auf."),
])

setze("LF4_M_9_Selbsttest.html", [
  mc("Wie ist das Sortiment der Hafenhaus GmbH bei Kaffee?", ["Tief", "Flach", "Schmal", "Gar kein Sortiment"], 0,
     "Tief = große Auswahl innerhalb einer Warengruppe.", sit="Die Hafenhaus GmbH führt 45 verschiedene Kaffeesorten von 12 Marken."),
  mc("Zu welchem Sortimentsteil gehören Regenschirme in einem Modehaus?", ["Randsortiment", "Kernsortiment", "Saisonsortiment", "Eigenmarke"], 0,
     "Das Randsortiment rundet das Kernsortiment ab."),
  mehr("Welche zwei Vorteile hat eine Eigenmarke für den Händler?", ["Höhere Gewinnspanne", "Kundenbindung, weil es sie nur dort gibt",
       "Der Hersteller macht die ganze Werbung", "Keine Qualitätskontrolle nötig", "Sie ist überall erhältlich"], [0, 1],
       "Eigenmarken gibt es nur bei einem Händler – das bindet Kunden und bringt mehr Gewinn."),
  reihe("Ordne vom Großen zum Kleinen.", ["Sortimentsbereich (Lebensmittel)", "Warengruppe (Molkereiprodukte)", "Warenart (Joghurt)", "Artikel (Erdbeerjoghurt 150 g)"],
        "Sortimentsbereich → Warengruppe → Warenart → Artikel (→ Sorte)."),
])

setze("LF4_M_11_Selbsttest.html", [
  mc("Was gilt für das Hackfleisch?", ["Es darf nicht mehr verkauft werden.", "Es darf reduziert verkauft werden.", "Es darf normal verkauft werden.",
     "Es muss nur umetikettiert werden."], 0,
     "Nach Ablauf des Verbrauchsdatums darf Ware nicht mehr verkauft werden. Beim MHD ist ein reduzierter Verkauf möglich.",
     sit="Auf einer Packung Hackfleisch steht „zu verbrauchen bis“ gestern."),
  mc("Was bedeutet das GS-Zeichen?", ["Geprüfte Sicherheit durch eine unabhängige Stelle", "Garantie für 5 Jahre", "Gut und sparsam", "Nur für Lebensmittel"], 0,
     "GS = geprüfte Sicherheit. CE erklärt der Hersteller selbst."),
  mc("Wie werden Allergene im Zutatenverzeichnis gekennzeichnet?", ["Hervorgehoben, z. B. fett gedruckt", "Gar nicht", "Nur auf Englisch", "Auf der Rechnung"], 0,
     "Die LMIV verlangt, dass Allergene im Zutatenverzeichnis hervorgehoben werden."),
  mehr("Welche zwei Aussagen zur GTIN sind richtig?", ["Die 13. Stelle ist die Prüfziffer.", "Preise können zentral im System geändert werden.",
       "Die GTIN enthält den Preis.", "Die ersten Ziffern nennen den Hersteller-Ort.", "Jede Filiale vergibt eigene GTIN."], [0, 1],
       "Die GTIN ist eine Artikelnummer. Der Preis steht im Warenwirtschaftssystem."),
])
