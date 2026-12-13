# LF 3 – Kunden im Servicebereich Kasse betreuen (deutsche Tests M1–M18)

setze("LF3_M_1_Selbsttest.html", [
  mc("Was machst du mit dem falschen Bon?",
     ["Ich storniere korrekt und bewahre den falschen Bon für die Kassenabrechnung auf.", "Ich werfe ihn sofort weg.",
      "Ich gebe ihn dem Kunden mit.", "Ich zerreiße ihn, damit niemand ihn sieht."], 0,
     "Stornobons gehören zur Kassenabrechnung und müssen aufbewahrt werden.",
     sit="Du hast an der Kasse einen Artikel doppelt gescannt und den Bon schon gedruckt."),
  mc("Wozu dient die TSE in der Kasse?", ["Sie schützt die Kassendaten vor nachträglicher Veränderung.", "Sie druckt den Bon schneller.",
     "Sie liest den Strichcode.", "Sie zählt das Wechselgeld."], 0,
     "TSE = Technische Sicherheitseinrichtung: Sie verhindert Manipulationen an den Kassendaten."),
  mehr("Welche zwei Angaben müssen auf dem Kassenbon stehen?",
       ["Datum und Uhrzeit des Verkaufs", "Die enthaltene Umsatzsteuer", "Der Einkaufspreis des Geschäfts",
        "Der Name des Kunden", "Der Gewinn je Artikel"], [0, 1],
       "Einkaufspreis und Gewinn sind Geschäftsgeheimnisse. Den Kundennamen braucht der Bon nicht."),
  mc("Woher kommt der Preis, wenn du einen Artikel scannst?",
     ["Aus dem Artikelstamm im Warenwirtschaftssystem", "Aus dem Strichcode selbst", "Vom Preisschild am Regal", "Vom Kundendisplay"], 0,
     "Der Strichcode enthält nur die GTIN. Den Preis holt die Kasse zentral aus dem Warenwirtschaftssystem.",
     sit="Die Hafenhaus GmbH hat am Montag den Preis für Kaffee gesenkt. Am Regal hängt noch das alte Schild."),
])

setze("LF3_M_2_Selbsttest.html", [
  reihe("Bringe die Schritte beim Kassieren mit Bargeld in die richtige Reihenfolge.",
        ["Den Betrag laut nennen", "Den Geldschein annehmen, den Wert laut nennen und prüfen", "Den Schein in den Geldscheinhalter legen",
         "Das Rückgeld vorzählen", "Den Schein in die Kasse legen und den Kunden verabschieden"],
        "Erst wenn das Rückgeld herausgegeben ist, kommt der Schein in die Kasse. So gibt es keinen Streit um den Wert."),
  rech("Wie viel Rückgeld bekommt die Kundin?", 12.15, "50,00 € − 37,85 € = 12,15 €",
       sit="Eine Kundin kauft für 37,85 € ein und zahlt mit einem 50-€-Schein."),
  mc("Was gehört in eine Kassieranweisung?",
     ["Privates Geld gehört nicht in den Kassenbereich.", "Der Kunde darf selbst in die Kasse greifen.",
      "Das Wechselgeld wird erst abends gezählt.", "Die Kasse bleibt in der Pause offen."], 0,
     "Die Kassieranweisung regelt den sicheren Umgang mit Geld, z. B. kein Privatgeld an der Kasse."),
  mc("Welches Verhalten an der Kasse ist kundenorientiert?",
     ["Blickkontakt, Begrüßung und Frage nach der Kundenkarte", "Während des Kassierens mit der Kollegin privat reden",
      "Den Bon ungefragt in den Müll werfen", "Die Kundin warten lassen, bis das Handy-Gespräch beendet ist"], 0,
     "Die Kasse ist der erste und letzte Eindruck. Freundlichkeit sorgt für Kundenbindung."),
])

setze("LF3_M_3_Selbsttest.html", [
  reihe("Bringe die Prüfung einer Banknote in die richtige Reihenfolge.", ["Fühlen", "Sehen", "Kippen"],
        "Fühlen (Relief), Sehen (Wasserzeichen gegen das Licht), Kippen (Smaragdzahl, Hologramm)."),
  mc("Was machst du richtig?",
     ["Den Schein nicht zurückgeben, freundlich um Geduld bitten und die Kassenaufsicht rufen.", "Den Schein zurückgeben und um einen anderen bitten.",
      "Den Schein annehmen und später prüfen.", "Den Kunden laut als Betrüger beschuldigen."], 0,
     "Falschgeld darf nicht weitergegeben werden. Ruhig bleiben und Vorgesetzte informieren.",
     sit="Ein 50-€-Schein fühlt sich glatt an, und beim Kippen ändert die Zahl ihre Farbe nicht."),
  mc("Wie viele Münzen musst du bei einer Zahlung höchstens annehmen?", ["50", "20", "100", "unbegrenzt"], 0,
     "Niemand muss mehr als 50 Münzen bei einer Zahlung annehmen.",
     sit="Ein Kunde will einen Einkauf über 18 € komplett mit 1-Cent- und 2-Cent-Münzen bezahlen."),
  mehr("Welche zwei Merkmale erkennst du beim Kippen der Banknote?", ["Smaragdzahl", "Hologramm", "Relief", "Wasserzeichen", "Papierfarbe"],
       [0, 1], "Kippen: Smaragdzahl und Hologramm. Fühlen: Relief. Sehen (gegen das Licht): Wasserzeichen."),
])

setze("LF3_M_4_Selbsttest.html", [
  mc("Welche Zahlungsart nutzt der Kunde?", ["girocard (Electronic Cash) mit PIN", "Kreditkarte", "Gutschein", "Barzahlung"], 0,
     "Bei der girocard wird das Geld direkt vom Girokonto abgebucht. In Prüfungen heißt das oft Electronic Cash.",
     sit="Der Kunde steckt seine Bankkarte in das Lesegerät und gibt die PIN ein. Das Geld wird direkt von seinem Girokonto abgebucht."),
  mc("Welcher Nachteil hat die Kreditkartenzahlung für die Hafenhaus GmbH?",
     ["Sie muss Gebühren an das Kreditkartenunternehmen zahlen.", "Sie bekommt das Geld nie.", "Die Kasse wird unsicherer.", "Der Kunde muss bar nachzahlen."], 0,
     "Kreditkarten kosten den Händler Gebühren. Dafür kaufen Kunden oft mehr."),
  mehr("Welche zwei Vorteile hat die Kartenzahlung für den Betrieb?",
       ["Es ist weniger Bargeld in der Kasse.", "Es gibt kein Falschgeld-Risiko.", "Es fallen nie Gebühren an.",
        "Der Kunde bekommt keinen Beleg.", "Die Kasse muss abends nicht abgerechnet werden."], [0, 1],
       "Weniger Bargeld = weniger Diebstahl- und Falschgeldrisiko. Gebühren gibt es aber trotzdem."),
  mc("Wie gehst du richtig mit Kundendaten um?",
     ["Vertraulich behandeln und ohne Zustimmung nicht weitergeben", "An Freunde weitergeben, wenn sie fragen",
      "Für eigene Werbung privat nutzen", "Offen auf den Kassentisch legen"], 0,
     "Kundendaten sind geschützt (Datenschutz). Weitergabe nur mit Zustimmung.",
     sit="Beim Ausfüllen eines Antrags für die Kundenkarte gibt eine Kundin ihre Adresse und ihr Geburtsdatum an."),
])

setze("LF3_M_5_Selbsttest.html", [
  mc("Was darfst du der 16-Jährigen verkaufen?", ["Nur den Sekt", "Nur den Wodka", "Beides", "Keines von beiden"], 0,
     "Bier, Wein und Sekt ab 16 Jahren. Branntwein (z. B. Wodka) und branntweinhaltige Getränke erst ab 18.",
     sit="Eine 16-jährige Kundin legt eine Flasche Sekt und eine Flasche Wodka aufs Band. Sie zeigt ihren Ausweis."),
  mehr("Welche zwei Waren darfst du erst an Personen ab 18 Jahren verkaufen?",
       ["Zigaretten", "Whisky", "Bier", "Wein", "Energydrink"], [0, 1],
       "Tabakwaren und Branntwein: ab 18. Bier und Wein: ab 16."),
  mc("Welche Antwort ist in wörtlicher Rede richtig?",
     ["„Darf ich bitte kurz in den Wagen schauen? Unter dem Korb liegt vielleicht noch etwas.“", "„Sie wollen wohl was klauen!“",
      "„Zeigen Sie sofort alles!“", "Ich sage nichts und lasse den Kunden gehen."], 0,
     "Diebstahlprävention: freundlich, höflich und ohne Vorwurf auf den Einkaufswagen hinweisen.",
     sit="Der Einkaufskorb eines Kunden verdeckt das untere Fach des Einkaufswagens."),
  mc("Welche Maßnahme ist ergonomisch?",
     ["Stuhl und Kassentisch auf die eigene Körpergröße einstellen", "Ohne Pause acht Stunden durcharbeiten",
      "Den Bildschirm möglichst weit weg stellen", "Schwere Getränkekisten mit krummem Rücken heben"], 0,
     "Ergonomie = den Arbeitsplatz an den Körper anpassen. Dazu gehören auch Pausen."),
])

setze("LF3_M_6_Selbsttest.html", [
  rech("Wie hoch ist die Tageslosung (Bareinnahmen)?", 2595.60,
       "1.845,60 € (Kassenbestand) − 250,00 € (Wechselgeld) + 1.000,00 € (Abschöpfung) = 2.595,60 €",
       sit="Kassenbestand am Abend: 1.845,60 €. Wechselgeld am Morgen: 250,00 €. Mittags wurden 1.000,00 € abgeschöpft.",
       tipp="Abschöpfung addieren, Wechselgeld abziehen."),
  rech("Wie hoch ist der Fehlbetrag?", 10.00, "Ist 1.302,40 € − Soll 1.312,40 € = −10,00 € → Fehlbetrag 10,00 €",
       sit="Laut Kasse sollen 1.312,40 € Bargeld in der Kasse sein (Soll). Gezählt werden 1.302,40 € (Ist)."),
  mc("Was kann zu einem Überschuss in der Kasse führen?",
     ["Die Kassiererin hat zu wenig Rückgeld gegeben.", "Die Kassiererin hat zu viel Rückgeld gegeben.",
      "Ein Schein ist aus der Kasse gefallen.", "Ein Artikel wurde zu billig eingegeben."], 0,
     "Zu wenig Rückgeld → mehr Geld in der Kasse als im Soll → Überschuss."),
  mc("Was ist ein Kassensturz?", ["Ein überraschender Soll-Ist-Vergleich der Kasse", "Das Herunterfallen der Kassenschublade",
     "Die Abschöpfung am Mittag", "Das Einzählen des Wechselgeldes"], 0,
     "Beim Kassensturz wird unangemeldet geprüft, ob das Bargeld mit dem Soll übereinstimmt."),
])

setze("LF3_M_7_Selbsttest.html", [
  mc("Wie ist der Kaufvertrag rechtlich zu beurteilen?", ["Schwebend unwirksam – die Eltern müssen zustimmen", "Gültig", "Nichtig", "Anfechtbar"], 0,
     "15 Jahre = beschränkt geschäftsfähig. 600 € sind kein Taschengeld → die Eltern entscheiden.",
     sit="Der 15-jährige Ben kauft ohne Wissen seiner Eltern ein Smartphone für 600 € in der Hafenhaus GmbH."),
  mc("Ist der Kauf gültig?", ["Ja – er bezahlt sofort mit seinem Taschengeld.", "Nein – er ist noch nicht 18.", "Nur, wenn die Eltern unterschreiben.", "Er ist nichtig."], 0,
     "Taschengeldparagraf: Ein beschränkt Geschäftsfähiger kann mit eigenem Taschengeld sofort bezahlen.",
     sit="Der 12-jährige Leon kauft von seinem Taschengeld ein Buch für 12,99 € und bezahlt sofort bar."),
  mc("Wie ist der Kauf der 6-jährigen Mia zu beurteilen?", ["Nichtig", "Gültig", "Schwebend unwirksam", "Anfechtbar"], 0,
     "Kinder unter 7 Jahren sind geschäftsunfähig. Ihre Willenserklärungen sind nichtig."),
  mc("Was gilt für diesen Einkauf?", ["Es ist ein Botengang – der Kauf ist gültig.", "Der Kauf ist nichtig.",
     "Der Kauf ist schwebend unwirksam.", "Lisa muss 18 sein."], 0,
     "Beim Botengang überbringt das Kind nur die Willenserklärung der Eltern.",
     sit="Die 8-jährige Lisa kauft im Auftrag ihrer Mutter mit einem Einkaufszettel Brot und Milch."),
])

setze("LF3_M_8_Selbsttest.html", [
  mc("Wie ist der Vertrag zu beurteilen?", ["Anfechtbar wegen Erklärungsirrtum – unverzüglich anfechten", "Nichtig von Anfang an",
     "Gültig, die Hafenhaus GmbH muss zum Preis verkaufen", "Schwebend unwirksam"], 0,
     "Vertippen ist ein Erklärungsirrtum. Der Verkäufer muss unverzüglich anfechten.",
     sit="Ein Mitarbeiter gibt im Onlineshop für einen Fernseher 59 € statt 590 € ein. Ein Kunde bestellt sofort."),
  mc("Was gilt für dieses Rechtsgeschäft?", ["Nichtig – es ist erkennbar nicht ernst gemeint (Scherzgeschäft)", "Gültig",
     "Anfechtbar innerhalb eines Jahres", "Schwebend unwirksam"], 0,
     "Ein Scherzgeschäft, das alle als Scherz erkennen, ist nichtig.",
     sit="Im Pausenraum sagt ein Kollege lachend: „Ich verkaufe dir mein Auto für 1 €!“ Alle wissen, dass es ein Spaß ist."),
  mc("Kann Herr Kaya den Kauf anfechten?", ["Nein – das ist ein Motivirrtum.", "Ja – wegen Erklärungsirrtum.",
     "Ja – wegen arglistiger Täuschung.", "Der Vertrag ist nichtig."], 0,
     "Wer sich nur über den Grund seines Kaufs irrt (Motivirrtum), kann nicht anfechten.",
     sit="Herr Kaya kauft eine Bohrmaschine, weil er glaubt, seine alte sei kaputt. Zu Hause stellt er fest: Sie funktioniert noch."),
  mc("Wann werden die AGB der Hafenhaus GmbH Teil des Vertrags?",
     ["Wenn deutlich auf sie hingewiesen wird, der Kunde sie lesen kann und einverstanden ist", "Immer, auch ohne Hinweis",
      "Nur, wenn sie im Lager hängen", "Nie"], 0,
     "AGB gelten nur mit Hinweis, Möglichkeit zur Kenntnisnahme und Einverständnis des Kunden."),
])

setze("LF3_M_9_Selbsttest.html", [
  mc("Was ist die Jacke im Schaufenster rechtlich?", ["Eine Aufforderung an die Kunden, ein Angebot abzugeben", "Ein verbindlicher Antrag",
     "Eine Annahme", "Ein Kaufvertrag"], 0,
     "Schaufenster, Prospekte und Regalware sind nur Aufforderungen zur Abgabe eines Angebots.",
     sit="Im Schaufenster der Hafenhaus GmbH hängt eine Jacke mit Preisschild 79,90 €."),
  mc("An welchem Tag ist der Kaufvertrag zustande gekommen?", ["14. März", "10. März", "12. März", "18. März"], 0,
     "Verbindliches Angebot (Antrag) + unveränderte Bestellung (Annahme) = Vertrag am 14. März. Die Auftragsbestätigung ist nicht mehr nötig.",
     bild=tabelle(["Datum", "Vorgang"], [["10. März", "Anfrage der Hafenhaus GmbH beim Lieferer"], ["12. März", "Verbindliches Angebot des Lieferers"],
                  ["14. März", "Bestellung der Hafenhaus GmbH – genau wie im Angebot"], ["18. März", "Auftragsbestätigung des Lieferers"]])),
  mehr("Welche zwei Pflichten hat der Käufer aus dem Kaufvertrag?",
       ["Den Kaufpreis zahlen", "Die Ware abnehmen", "Die Ware mangelfrei übergeben", "Das Eigentum verschaffen", "Ein Angebot machen"], [0, 1],
       "Käufer: zahlen und abnehmen. Verkäufer: mangelfrei übergeben und Eigentum verschaffen."),
  mc("Was bewirkt die Klausel „freibleibend“ in einem Angebot?", ["Das Angebot ist unverbindlich.", "Das Angebot ist besonders verbindlich.",
     "Die Lieferung ist kostenlos.", "Der Preis ist ein Festpreis."], 0,
     "Freizeichnungsklauseln wie „freibleibend“ oder „solange Vorrat reicht“ machen das Angebot ganz oder teilweise unverbindlich."),
])

setze("LF3_M_10_Selbsttest.html", [
  mc("Wer ist Eigentümer des Sofas, solange nicht alle Raten bezahlt sind?", ["Die Hafenhaus GmbH", "Frau Öztürk", "Die Bank", "Niemand"], 0,
     "Eigentumsvorbehalt: Die Ware bleibt bis zur vollständigen Zahlung Eigentum des Verkäufers. Frau Öztürk ist Besitzerin.",
     sit="Frau Öztürk kauft ein Sofa auf Raten. Im Vertrag steht: „Die Ware bleibt bis zur vollständigen Bezahlung unser Eigentum.“"),
  mc("Was ist der Mieter einer Wohnung?", ["Besitzer", "Eigentümer", "Besitzer und Eigentümer", "Weder noch"], 0,
     "Besitz = tatsächliche Herrschaft. Eigentum = rechtliche Herrschaft. Der Mieter hat nur den Besitz."),
  mc("Wie wird der Kunde Eigentümer des Pullovers?", ["Durch Einigung und Übergabe", "Nur durch Bezahlung", "Durch Eintrag ins Grundbuch", "Durch Anprobieren"], 0,
     "Bewegliche Sachen: Einigung + Übergabe. Grundstücke: Einigung + Eintrag ins Grundbuch.",
     sit="Ein Kunde bezahlt an der Kasse einen Pullover und nimmt ihn in der Tüte mit."),
  mc("Was ist Herr Brandt rechtlich?", ["Nur Besitzer – an gestohlenen Sachen kann man kein Eigentum erwerben.", "Eigentümer",
     "Eigentümer, weil er nichts wusste", "Weder Besitzer noch Eigentümer"], 0,
     "An gestohlenen Sachen gibt es keinen gutgläubigen Eigentumserwerb.",
     sit="Herr Brandt kauft auf dem Flohmarkt ein Fahrrad. Er weiß nicht, dass es gestohlen wurde."),
])

setze("LF3_M_11_Selbsttest.html", [
  rech("Wie viel Rückgeld bekommt der Kunde?", 6.53, "30,00 € − 23,47 € = 6,53 €", sit="Ein Kunde kauft für 23,47 € ein und zahlt mit 30,00 €."),
  rech("Was kostet der Käse?", 8.51, "0,45 kg × 18,90 €/kg = 8,505 € → gerundet 8,51 €",
       sit="Eine Kundin kauft an der Frischetheke 450 g Bergkäse. 1 kg kostet 18,90 €.", tipp="Erst g in kg umrechnen: 450 g = 0,45 kg."),
  rech("Wie viel kg sind 375 g?", 0.375, "375 g : 1.000 = 0,375 kg", einheit="kg", tol=0.0005),
  mc("Wann rundest du bei einer Rechnung mit mehreren Schritten?", ["Erst beim Endergebnis", "Nach jedem Schritt", "Nie", "Immer auf ganze Euro"], 0,
     "Zwischenergebnisse nicht runden – sonst wird das Ergebnis ungenau."),
])

setze("LF3_M_12_Selbsttest.html", [
  rech("Wie viel kosten 6 kg Kartoffeln?", 11.40, "7,60 € : 4 kg = 1,90 € je kg → 1,90 € × 6 = 11,40 €",
       sit="4 kg Kartoffeln kosten 7,60 €."),
  rech("Wie hoch ist der Grundpreis je kg?", 9.00, "3,60 € : 400 g × 1.000 g = 9,00 € je kg",
       sit="Eine Packung Kaffee mit 400 g kostet 3,60 €. Am Regal muss der Grundpreis je kg stehen."),
  rech("Was kosten 300 g Aufschnitt?", 4.47, "14,90 € je kg × 0,3 kg = 4,47 €",
       sit="Eine Kundin bestellt an der Wursttheke 300 g Aufschnitt. 1 kg kostet 14,90 €."),
  mc("Warum steht der Grundpreis am Regal?", ["Damit Kunden verschiedene Packungsgrößen vergleichen können", "Damit der Händler mehr verdient",
     "Weil er schöner aussieht", "Weil er den Rabatt anzeigt"], 0,
     "Die Preisangabenverordnung verlangt den Grundpreis (z. B. je kg oder je l) zum Vergleich."),
])

setze("LF3_M_13_Selbsttest.html", [
  rech("Wie viel Euro beträgt der Rabatt?", 23.97, "79,90 € : 100 × 30 = 23,97 €", sit="Eine Jacke kostet 79,90 €. Im Schlussverkauf gibt es 30 % Rabatt."),
  rech("Was kostet die Hose nach der Reduzierung?", 44.93, "59,90 € : 100 × 25 = 14,975 € → 59,90 € − 14,975 € = 44,925 € → 44,93 €",
       sit="Eine Hose kostet 59,90 €. Sie wird um 25 % reduziert."),
  rech("Wie viel Euro sind 19 % von 64,00 €?", 12.16, "64,00 € : 100 × 19 = 12,16 €"),
  mc("Welche Formel gilt für den Prozentwert?", ["P = G : 100 × p", "P = G × 100 : p", "P = p : G × 100", "P = G + p"], 0,
     "Grundwert durch 100 ergibt 1 %. Mal Prozentsatz ergibt den Prozentwert."),
])

setze("LF3_M_14_Selbsttest.html", [
  rech("Wie viel Prozent der Kunden zahlen mit Karte?", 15, "36 × 100 : 240 = 15 %", einheit="%", sit="Von 240 Kunden zahlen heute 36 mit Kreditkarte."),
  rech("Um wie viel Prozent wurde der Preis gesenkt?", 15, "Differenz 80 € − 68 € = 12 € → 12 × 100 : 80 = 15 %", einheit="%",
       sit="Ein Paar Schuhe kostete 80,00 €. Jetzt kostet es 68,00 €.", tipp="Grundwert ist immer der alte Preis."),
  rech("Wie hoch war der Preis vor dem Rabatt?", 120.00, "96,00 € = 80 % → 96,00 € : 80 × 100 = 120,00 €",
       sit="Nach 20 % Rabatt zahlt ein Kunde für eine Lampe 96,00 €."),
  mc("Was ist beim Rechnen „Um wie viel Prozent reduziert?“ der Grundwert?", ["Der alte Preis", "Der neue Preis", "Die Differenz", "Immer 100 €"], 0,
     "Die Veränderung bezieht sich immer auf den Ausgangswert, also den alten Preis."),
])

setze("LF3_M_15_Selbsttest.html", [
  rech("Wie viel bezahlt der Kunde mit dem Coupon?", 67.92, "79,90 € : 100 × 15 = 11,985 € → 79,90 € − 11,985 € = 67,915 € → 67,92 €",
       sit="Ein Rucksack kostet 79,90 €. Der Kunde hat einen Coupon über 15 % Rabatt."),
  rech("Welchen Betrag überweist die Hafenhaus GmbH?", 2401.00, "2.450,00 € : 100 × 2 = 49,00 € Skonto → 2.450,00 € − 49,00 € = 2.401,00 €",
       sit="Eine Lieferantenrechnung über 2.450,00 € wird innerhalb von 10 Tagen mit 2 % Skonto bezahlt."),
  rech("Wie viel Umsatzsteuer (19 %) ist im Preis enthalten?", 9.50, "59,50 € : 119 × 19 = 9,50 €",
       sit="Ein Bügeleisen kostet 59,50 € brutto.", tipp="Brutto = 119 %."),
  rech("Wie hoch ist der Bruttopreis mit 19 % Umsatzsteuer?", 499.80, "420,00 € : 100 × 119 = 499,80 €", sit="Der Nettopreis eines Staubsaugers beträgt 420,00 €."),
])

setze("LF3_M_16_Selbsttest.html", [
  rech("Wie hoch ist der durchschnittliche Tagesumsatz?", 3050.00, "(2.800 + 3.100 + 3.400 + 2.900) € : 4 = 12.200 € : 4 = 3.050,00 €",
       bild=tabelle(["Tag", "Umsatz"], [["Montag", "2.800 €"], ["Dienstag", "3.100 €"], ["Mittwoch", "3.400 €"], ["Donnerstag", "2.900 €"]])),
  rech("Wie hoch ist der Umsatz je Kunde?", 25.50, "2.346,00 € : 92 Kunden = 25,50 €", sit="An einem Vormittag kaufen 92 Kunden für insgesamt 2.346,00 € ein."),
  rech("Wie hoch ist der gewogene Durchschnittspreis je Stück?", 4.40, "(30 × 4,00 € + 20 × 5,00 €) : 50 Stück = 220,00 € : 50 = 4,40 €",
       sit="Die Hafenhaus GmbH hat 30 Kerzen zu 4,00 € und 20 Kerzen zu 5,00 € eingekauft."),
  rech("Wie viele Kunden kommen durchschnittlich je Stunde?", 120, "1.440 Kunden : 12 Stunden = 120 Kunden", einheit="Kunden",
       sit="Die Hafenhaus GmbH ist von 8 bis 20 Uhr geöffnet. An diesem Tag kommen 1.440 Kunden."),
])

setze("LF3_M_17_Selbsttest.html", [
  rech("Wie viel Miete muss die Abteilung Haushaltswaren tragen?", 400.00,
       "Summe 200 + 400 + 300 = 900 m² → 900 € : 900 m² = 1,00 € je m² → 400 m² × 1,00 € = 400,00 €",
       sit="900 € Nebenkosten werden nach Fläche verteilt.",
       bild=tabelle(["Abteilung", "Fläche"], [["Textil", "200 m²"], ["Haushaltswaren", "400 m²"], ["Lebensmittel", "300 m²"]])),
  rech("Wie viel Frachtkosten entfallen auf die Getränke?", 60.00, "150 € : 600 kg = 0,25 € je kg → 240 kg × 0,25 € = 60,00 €",
       sit="Eine Lieferung wiegt 600 kg und kostet 150 € Fracht. Die Getränke wiegen 240 kg. Verteilt wird nach Gewicht."),
  rech("Wie viel zahlt die Gruppe der Azubis?", 36.00, "96 € : 16 Personen = 6 € → 6 Personen × 6 € = 36,00 €",
       sit="Für einen Ausflug kostet der Bus 96 €. Es fahren 16 Personen mit, davon 6 Azubis."),
  mc("Wie prüfst du das Ergebnis einer Verteilungsrechnung?", ["Alle Anteile addieren – die Summe muss die Gesamtkosten ergeben", "Alle Anteile multiplizieren",
     "Den größten Anteil verdoppeln", "Gar nicht"], 0, "Probe: Die Teile zusammen müssen genau die Gesamtkosten ergeben."),
])

setze("LF3_M_18_Selbsttest.html", [
  rech("Wie hoch ist der Soll-Bestand an Bargeld?", 1445.80, "300,00 € + 2.145,80 € − 1.000,00 € = 1.445,80 €",
       sit="Wechselgeld am Morgen: 300,00 €. Bareinnahmen laut Kasse: 2.145,80 €. Abschöpfung: 1.000,00 €. Kartenzahlungen: 1.870,00 €.",
       tipp="Kartenzahlungen gehören nicht zum Bargeld-Soll."),
  rech("Wie hoch ist die Kassendifferenz (als Fehlbetrag)?", 13.50, "Ist 1.432,30 € − Soll 1.445,80 € = −13,50 € → Fehlbetrag 13,50 €",
       sit="Soll-Bestand: 1.445,80 €. Beim Zählen sind 1.432,30 € in der Kasse."),
  rech("Wie viel muss die Kundin zuzahlen?", 10.00, "neu 2 × 19,95 € = 39,90 € − alt 2 × 14,95 € = 29,90 € → 10,00 €",
       sit="Eine Kundin tauscht 2 Kissen zu je 14,95 € gegen 2 Kissen zu je 19,95 €."),
  rech("Wie hoch ist der Nettoumsatz?", 2000.00, "2.380,00 € : 119 × 100 = 2.000,00 €", sit="Der Bruttoumsatz einer Abteilung beträgt 2.380,00 € (19 % USt)."),
])
