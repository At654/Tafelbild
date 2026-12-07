# KLA Quiz-Arena – Eintrag für den Stundenplan (Reiter „Lernstoff“, Bereich „nützliches“)

Dieser Ordner ist fertig zum Verlinken. Er enthält:

- `index.html` – die Quiz-Arena (eine einzige Datei, braucht kein Build). Öffnet auf der Startseite die Tafel für den Beamer.
- `Quizze/LF2 Modul 6 - Fragetechnik.json` – Quiz zu LF 2, Modul 6 „Fragetechnik“ (21 Fragen, Deutsch + Arabisch, Türkisch, Vietnamesisch, zwei PROFI-Fragen und ein PROFI-Brainstorming).

## So verlinken
1. Den ganzen Ordner `KLA-Quiz-Arena` so wie er ist nach `materials/nützliches/` kopieren (Pfad relativ zur `index.html` des Stundenplans: `materials/nützliches/KLA-Quiz-Arena/index.html`). Die Ordnerstruktur nicht ändern.
2. Im Reiter „Lernstoff“ im Bereich „nützliches“ Einträge anlegen, jeweils im neuen Tab öffnen (`target="_blank"`):
   - **Direktlink zum Quiz** (öffnet die Arena und die Lobby mit QR-Code sofort):
     `materials/nützliches/KLA-Quiz-Arena/index.html?quiz=Quizze/LF2%20Modul%206%20-%20Fragetechnik.json`
     Titel: `Quiz-Arena: LF 2 Modul 6 Fragetechnik (Live-Quiz)`
   - **Arena-Startseite** (eigenes Quiz wählen oder importieren):
     `materials/nützliches/KLA-Quiz-Arena/index.html`
     Titel: `KLA Quiz-Arena (Live-Quiz wie Kahoot)`
3. Diese Einträge sind für die Lehrkraft (Beamer), nicht für Schüler. Schüler kommen über den QR-Code auf der Tafel.
4. Der Parameter `?quiz=` nimmt einen Pfad relativ zur `index.html`. Leerzeichen als `%20` schreiben. Er funktioniert nur über die Webseite (GitHub Pages), nicht beim Öffnen der Datei von der Festplatte.

## So wird gespielt
- Mit Direktlink: Seite öffnet sich, das Quiz wird geladen, die Lobby mit QR-Code erscheint. Dann „Start“.
- Ohne Direktlink: Startseite → „Quiz importieren (.json)“ → Datei aus `Quizze/` wählen → „Spielen“. Das Quiz bleibt danach im Browser gespeichert (localStorage, pro Gerät).

## Weitere Quizze
Neue `.json`-Dateien einfach in `Quizze/` legen und im Stundenplan als weiteren Direktlink (`?quiz=Quizze/<Dateiname>`) eintragen. Namensschema: `LFx Modul y - Thema.json`.

## Titelbild (Startseite und Lobby)
- Oben rechts im Titelbild: „🎲 Neues Bild“ (anderes Zufallsbild) und „🖼️ Bild wählen“.
- „Bild wählen“ zeigt alle Bilder nach Gruppen: Winter, Frühling, Sommer, Herbst, Bremerhaven, KLA (4 gezeichnete Bilder „KLA am Hafen“ je Jahreszeit + Fotos aus Einzelhandel und Unterricht).
- Beim Öffnen: „Zufall passend zur Jahreszeit“ (Standard: Bilder der aktuellen Jahreszeit + Bremerhaven + KLA), „Zufall aus allen“ oder „Immer dieses Bild“. Die Wahl bleibt im Browser gespeichert.
- Fotos kommen von Unsplash (freie Lizenz, Fotograf wird unten rechts genannt); die KLA-Zeichnungen sind in die Datei eingebaut und klappen auch ohne Internet.
- Dazu 8 mit Canva erstellte KI-Bilder im Ordner `Titelbilder/` (Alter Hafen im Schnee, Weihnachtsmarkt am Hafen – nur im Dezember im Zufall, Frühling am Weserdeich, Sommer am Weserstrand, Herbst an der Hafenpromenade, Containerterminal, Live-Quiz im Klassenraum, Azubis im Verkauf). Der Ordner muss neben `index.html` liegen bleiben.

## Hinweise
- Keine Schülerdaten werden gespeichert; die Live-Verbindung läuft über öffentliche MQTT-Broker (hivemq, emqx).
- Die Datei `index.html` nicht umbenennen und nicht in mehrere Dateien aufteilen.

## Quizze in den Modulen (Stand 07.12.2026)
Jedes Quiz steht wieder **beim passenden Modul im Stundenplan** („Kahoot-Quiz: … (Quiz-Arena, Tafel)“) und kann so für den Tagesplan ausgewählt werden. Die Links trägt `tools/matmap/build.js` automatisch ein (neue Datei in `Quizze/` ablegen, dann `node tools/matmap/build.js`). In der Schüleransicht des Stundenplans sind die Quiz-Links ausgeblendet, im Tagesplan erscheinen sie ohne QR-Code (die Schüler kommen über den QR-Code der Arena). Ein Direktlink öffnet das gewählte Quiz auch dann, wenn im Browser noch ein altes Spiel offen war. Die Tabelle unten zeigt, welche Quiz-Dateien es gibt.

| Modul | Datei in `Quizze/` | Sprachen |
|---|---|---|
| WiSo 1 M 8 Tarifvertrag | `WiSo1 Modul 8 - Tarifvertrag (ES).json` | DE · ES |
| WiSo 1 M 9 Tarifverhandlung und Streik | `WiSo1 Modul 9 - Tarifverhandlung und Streik (ES).json` | DE · ES |
| WiSo 1 M 10 Betriebsrat | `WiSo1 Modul 10 - Betriebsrat (ES).json` | DE · ES |
| LF 4 M 3 Schaufenster | `LF4 Modul 3 - Schaufenster (ES-PT-RU).json` | DE · ES · PT · RU |
| LF 4 M 4 Verkaufsformen | `LF4 Modul 4 - Verkaufsformen (ES-PT-RU).json` | DE · ES · PT · RU |
| LF 4 M 5 Raumaufteilung und Laufwege | `LF4 Modul 5 - Raumaufteilung und Laufwege (ES-PT-RU).json` | DE · ES · PT · RU |
| LF 4 M 6 Verkaufszonen | `LF4 Modul 6 - Verkaufszonen (ES-PT-RU).json` | DE · ES · PT · RU |
| LF 4 M 7 Warenträger und Platzierung | `LF4 Modul 7 - Warentraeger und Platzierung (ES-PT-RU).json` | DE · ES · PT · RU |
| LF 10 M 1 Jugendschutz an der Kasse | `LF10 Modul 1 - Jugendschutz an der Kasse (VI-TR-AR).json` | DE · TR · VI · AR |
| LF 10 M 2 Kasse mit besonderen Situationen | `LF10 Modul 2 - Kasse mit besonderen Situationen (VI-TR-AR).json` | DE · TR · VI · AR |
| LF 10 M 3 Beschwerden und Konflikte | `LF10 Modul 3 - Beschwerden und Konflikte (VI-TR-AR).json` | DE · TR · VI · AR |
| LF 10 M 4 Umtausch, Kulanz, Reklamation | `LF10 Modul 4 - Umtausch Kulanz Reklamation (VI-TR-AR).json` | DE · TR · VI · AR |
| LF 10 M 5 Rechte bei mangelhafter Ware | `LF10 Modul 5 - Rechte bei mangelhafter Ware (VI-TR-AR).json` | DE · TR · VI · AR |
| LF 1 M 1 Der Wirtschaftskreislauf | `LF1 Modul 1 - Der Wirtschaftskreislauf (7 Sprachen).json` | DE · ES · PT · RU · UK · TR · VI · AR |
| LF 1 M 2 Unternehmen in der Wirtschaft | `LF1 Modul 2 - Unternehmen in der Wirtschaft (7 Sprachen).json` | DE · ES · PT · RU · UK · TR · VI · AR |
| LF 1 M 3 Bedürfnisse, Bedarf und Güter | `LF1 Modul 3 - Beduerfnisse, Bedarf und Gueter (7 Sprachen).json` | DE · ES · PT · RU · UK · TR · VI · AR |
| LF 1 M 4 Das ökonomische Prinzip | `LF1 Modul 4 - Das oekonomische Prinzip (7 Sprachen).json` | DE · ES · PT · RU · UK · TR · VI · AR |
| LF 1 M 5 Preisbildung auf dem Markt | `LF1 Modul 5 - Preisbildung auf dem Markt (7 Sprachen).json` | DE · ES · PT · RU · UK · TR · VI · AR |
| LF 1 M 6 Umweltschutz und Nachhaltigkeit | `LF1 Modul 6 - Umweltschutz und Nachhaltigkeit (7 Sprachen).json` | DE · ES · PT · RU · UK · TR · VI · AR |
| LF 1 M 7 Die Aufgaben des Einzelhandels | `LF1 Modul 7 - Die Aufgaben des Einzelhandels (7 Sprachen).json` | DE · ES · PT · RU · UK · TR · VI · AR |
| LF 1 M 8 Das Sortiment | `LF1 Modul 8 - Das Sortiment (7 Sprachen).json` | DE · ES · PT · RU · UK · TR · VI · AR |
| LF 1 M 9 Standort und Betriebsformen | `LF1 Modul 9 - Standort und Betriebsformen (7 Sprachen).json` | DE · ES · PT · RU · UK · TR · VI · AR |
| LF 1 M 10 Verkaufsformen | `LF1 Modul 10 - Verkaufsformen (7 Sprachen).json` | DE · ES · PT · RU · UK · TR · VI · AR |
| LF 1 M 11 Unternehmensziele | `LF1 Modul 11 - Unternehmensziele (7 Sprachen).json` | DE · ES · PT · RU · UK · TR · VI · AR |
| LF 1 M 12 Organisation im Betrieb | `LF1 Modul 12 - Organisation im Betrieb (7 Sprachen).json` | DE · ES · PT · RU · UK · TR · VI · AR |
| LF 1 M 13 Präsentieren – Mein Ausbildungsbetrieb | `LF1 Modul 13 - Praesentieren (7 Sprachen).json` | DE · ES · PT · RU · UK · TR · VI · AR |
| LF 2 M 1 Kommunizieren | `LF2 Modul 1 - Kommunizieren (TR-VI-AR).json` | DE · TR · VI · AR |
| LF 2 M 2 Körpersprache | `LF2 Modul 2 - Körpersprache (TR-VI-AR).json` | DE · TR · VI · AR |
| LF 2 M 3 Verkaufsformen | `LF2 Modul 3 - Verkaufsformen (TR-VI-AR).json` | DE · TR · VI · AR |
| LF 2 M 4 Kontakt aufnehmen | `LF2 Modul 4 - Kontakt aufnehmen (TR-VI-AR).json` | DE · TR · VI · AR |
| LF 2 M 5 Kaufmotive | `LF2 Modul 5 - Kaufmotive (TR-VI-AR).json` | DE · TR · VI · AR |
| LF 2 M 6 Fragetechnik | `LF2 Modul 6 - Fragetechnik.json` | DE · TR · VI · AR |
| LF 2 M 7 Bedarfsermittlung | `LF2 Modul 7 - Bedarfsermittlung (TR-VI-AR).json` | DE · TR · VI · AR |
| LF 2 M 8 Warenvorlage | `LF2 Modul 8 - Warenvorlage (TR-VI-AR).json` | DE · TR · VI · AR |
| LF 2 M 9 Verkaufsargumente | `LF2 Modul 9 - Verkaufsargumente (TR-VI-AR).json` | DE · TR · VI · AR |
| LF 2 M 10 Preisnennung | `LF2 Modul 10 - Preisnennung (TR-VI-AR).json` | DE · TR · VI · AR |
| LF 2 M 11 Kundeneinwände | `LF2 Modul 11 - Kundeneinwände (TR-VI-AR).json` | DE · TR · VI · AR |
| LF 2 M 12 Beschwerden | `LF2 Modul 12 - Beschwerden (TR-VI-AR).json` | DE · TR · VI · AR |
| LF 2 M 13 Zusatzangebote | `LF2 Modul 13 - Zusatzangebote (TR-VI-AR).json` | DE · TR · VI · AR |
| LF 2 M 14 Kaufabschluss | `LF2 Modul 14 - Kaufabschluss (TR-VI-AR).json` | DE · TR · VI · AR |
| LF 2 M 15 Service und Abschied | `LF2 Modul 15 - Service und Abschied (TR-VI-AR).json` | DE · TR · VI · AR |
| LF 3 M 1 Die Kasse und der Kassenbon | `LF3 Modul 1 - Die Kasse und der Kassenbon (TR-VI-AR).json` | DE · TR · VI · AR |
| LF 3 M 2 Kassieren Schritt für Schritt | `LF3 Modul 2 - Kassieren Schritt für Schritt (TR-VI-AR).json` | DE · TR · VI · AR |
| LF 3 M 3 Bargeld und Falschgeld | `LF3 Modul 3 - Bargeld und Falschgeld (TR-VI-AR).json` | DE · TR · VI · AR |
| LF 3 M 4 Karte, Handy, Gutschein | `LF3 Modul 4 - Karte, Handy, Gutschein (TR-VI-AR).json` | DE · TR · VI · AR |
| LF 3 M 5 Besondere Situationen an der Kasse | `LF3 Modul 5 - Besondere Situationen an der Kasse (TR-VI-AR).json` | DE · TR · VI · AR |
| LF 3 M 6 Kassenabrechnung | `LF3 Modul 6 - Kassenabrechnung (TR-VI-AR).json` | DE · TR · VI · AR |
| LF 3 M 7 Wer darf kaufen? Geschäftsfähigkeit | `LF3 Modul 7 - Wer darf kaufen Geschäftsfähigkeit (TR-VI-AR).json` | DE · TR · VI · AR |
| LF 3 M 8 Rechtsgeschäfte, Nichtigkeit, Anfechtung | `LF3 Modul 8 - Rechtsgeschäfte, Nichtigkeit, Anfechtung (TR-VI-AR).json` | DE · TR · VI · AR |
| LF 3 M 9 Der Kaufvertrag | `LF3 Modul 9 - Der Kaufvertrag (TR-VI-AR).json` | DE · TR · VI · AR |
| LF 3 M 10 Besitz und Eigentum | `LF3 Modul 10 - Besitz und Eigentum (TR-VI-AR).json` | DE · TR · VI · AR |
| LF 3 M 11 Rechen-Start | `LF3 Modul 11 - Rechen-Start (TR-VI-AR).json` | DE · TR · VI · AR |
| LF 3 M 12 Dreisatz (gerades Verhältnis) | `LF3 Modul 12 - Dreisatz (gerades Verhältnis) (TR-VI-AR).json` | DE · TR · VI · AR |
| LF 3 M 13 Prozent I: Prozentwert | `LF3 Modul 13 - Prozent I Prozentwert (TR-VI-AR).json` | DE · TR · VI · AR |
| LF 3 M 14 Prozent II: Prozentsatz und Grundwert | `LF3 Modul 14 - Prozent II Prozentsatz und Grundwert (TR-VI-AR).json` | DE · TR · VI · AR |
| LF 3 M 15 Rabatt, Skonto, Umsatzsteuer | `LF3 Modul 15 - Rabatt, Skonto, Umsatzsteuer (TR-VI-AR).json` | DE · TR · VI · AR |
| LF 3 M 16 Durchschnitt | `LF3 Modul 16 - Durchschnitt (TR-VI-AR).json` | DE · TR · VI · AR |
| LF 3 M 17 Verteilungsrechnung | `LF3 Modul 17 - Verteilungsrechnung (TR-VI-AR).json` | DE · TR · VI · AR |
| LF 3 M 18 Rechnen an der Kasse – Prüfungsmix | `LF3 Modul 18 - Rechnen an der Kasse – Prüfungsmix (TR-VI-AR).json` | DE · TR · VI · AR |
| LF 4 M 1 Verkaufsraum und Visual Merchandising | `LF4 Modul 1 - Verkaufsraum und Visual Merchandising (ES-PT-RU).json` | DE · ES · PT · RU |
| LF 4 M 2 Mit allen Sinnen | `LF4 Modul 2 - Mit allen Sinnen (ES-PT-RU).json` | DE · ES · PT · RU |
| LF 4 M 8 Regalzonen und Regalplatzierung | `LF4 Modul 8 - Regalzonen und Regalplatzierung (ES-PT-RU).json` | DE · ES · PT · RU |
| LF 4 M 9 Sortiment im Verkaufsraum | `LF4 Modul 9 - Sortiment im Verkaufsraum (ES-PT-RU).json` | DE · ES · PT · RU |
| LF 4 M 10 Preisauszeichnung | `LF4 Modul 10 - Preisauszeichnung (ES-PT-RU).json` | DE · ES · PT · RU |
| LF 4 M 11 Warenkennzeichnung und GTIN | `LF4 Modul 11 - Warenkennzeichnung und GTIN (ES-PT-RU).json` | DE · ES · PT · RU |
| LF 5 M 1 Werbung und Werbearten | `LF5 Modul 1 - Werbung und Werbearten (7 Sprachen).json` | DE · ES · PT · RU · UK · TR · VI · AR |
| LF 5 M 2 Werbegrundsätze und Werbebotschaft | `LF5 Modul 2 - Werbegrundsaetze und Werbebotschaft (7 Sprachen).json` | DE · ES · PT · RU · UK · TR · VI · AR |
| LF 5 M 3 Werbemittel und Werbeträger | `LF5 Modul 3 - Werbemittel und Werbetraeger (7 Sprachen).json` | DE · ES · PT · RU · UK · TR · VI · AR |
| LF 5 M 4 Der Werbeplan | `LF5 Modul 4 - Der Werbeplan (7 Sprachen).json` | DE · ES · PT · RU · UK · TR · VI · AR |
| LF 5 M 5 Werbeerfolgskontrolle | `LF5 Modul 5 - Werbeerfolgskontrolle (7 Sprachen).json` | DE · ES · PT · RU · UK · TR · VI · AR |
| LF 5 M 6 Verkaufsförderung und Öffentlichkeitsarbeit | `LF5 Modul 6 - Verkaufsfoerderung und Oeffentlichkeitsarbeit (7 Sprachen).json` | DE · ES · PT · RU · UK · TR · VI · AR |
| LF 5 M 7 Kundenbindung heute | `LF5 Modul 7 - Kundenbindung heute (7 Sprachen).json` | DE · ES · PT · RU · UK · TR · VI · AR |
| LF 5 M 8 Das UWG | `LF5 Modul 8 - Das UWG (7 Sprachen).json` | DE · ES · PT · RU · UK · TR · VI · AR |
| LF 5 M 9 Verpackung und Verpackungsgesetz | `LF5 Modul 9 - Verpackung und Verpackungsgesetz (7 Sprachen).json` | DE · ES · PT · RU · UK · TR · VI · AR |
| LF 5 M 10 Warenzustellung | `LF5 Modul 10 - Warenzustellung (7 Sprachen).json` | DE · ES · PT · RU · UK · TR · VI · AR |
| LF 5 M 11 Teamarbeit | `LF5 Modul 11 - Teamarbeit (7 Sprachen).json` | DE · ES · PT · RU · UK · TR · VI · AR |
| LF6 Modul 1: Bedarf und Menge planen | `LF6 Modul 1 - Bedarf und Menge planen (AR-VI-TR-ES-PT-RU).json` | DE · ES · PT · RU · TR · VI · AR |
| LF6 Modul 2: Zeit planen – der Meldebestand | `LF6 Modul 2 - Zeit planen – der Meldebestand (AR-VI-TR-ES-PT-RU).json` | DE · ES · PT · RU · TR · VI · AR |
| LF6 Modul 3: Warenwirtschaftssystem I – was das System weiß | `LF6 Modul 3 - Warenwirtschaftssystem I – was das System weiß (AR-VI-TR-ES-PT-RU).json` | DE · ES · PT · RU · TR · VI · AR |
| LF6 Modul 4: Bezugsquellen, Beschaffungsablauf und Kooperation | `LF6 Modul 4 - Bezugsquellen, Beschaffungsablauf und Kooperation (AR-VI-TR-ES-PT-RU).json` | DE · ES · PT · RU · TR · VI · AR |
| LF6 Modul 5: Anfrage und Angebot | `LF6 Modul 5 - Anfrage und Angebot (AR-VI-TR-ES-PT-RU).json` | DE · ES · PT · RU · TR · VI · AR |
| LF6 Modul 6: Was im Angebot steht | `LF6 Modul 6 - Was im Angebot steht (AR-VI-TR-ES-PT-RU).json` | DE · ES · PT · RU · TR · VI · AR |
| LF6 Modul 7: Bezugskalkulation I – das Schema | `LF6 Modul 7 - Bezugskalkulation I – das Schema (AR-VI-TR-ES-PT-RU).json` | DE · ES · PT · RU · TR · VI · AR |
| LF6 Modul 8: Bezugskalkulation II – wie in der Prüfung | `LF6 Modul 8 - Bezugskalkulation II – wie in der Prüfung (AR-VI-TR-ES-PT-RU).json` | DE · ES · PT · RU · TR · VI · AR |
| LF6 Modul 9: Quantitativer Angebotsvergleich | `LF6 Modul 9 - Quantitativer Angebotsvergleich (AR-VI-TR-ES-PT-RU).json` | DE · ES · PT · RU · TR · VI · AR |
| LF6 Modul 10: Qualitativer und ökologisch-sozialer Angebotsvergleich | `LF6 Modul 10 - Qualitativer und ökologisch-sozialer Angebotsvergleich (AR-VI-TR-ES-PT-RU).json` | DE · ES · PT · RU · TR · VI · AR |
| LF6 Modul 11: Bestellung und Kaufvertrag | `LF6 Modul 11 - Bestellung und Kaufvertrag (AR-VI-TR-ES-PT-RU).json` | DE · ES · PT · RU · TR · VI · AR |
| LF6 Modul 12: Kaufarten und Sonderfälle | `LF6 Modul 12 - Kaufarten und Sonderfälle (AR-VI-TR-ES-PT-RU).json` | DE · ES · PT · RU · TR · VI · AR |
| LF6 Modul 13: Warenwirtschaftssystem II – Daten nutzen | `LF6 Modul 13 - Warenwirtschaftssystem II – Daten nutzen (AR-VI-TR-ES-PT-RU).json` | DE · ES · PT · RU · TR · VI · AR |
| LF6 Modul 14: Gemischtes Training und Beschaffungs-Planspiel | `LF6 Modul 14 - Gemischtes Training und Beschaffungs-Planspiel (AR-VI-TR-ES-PT-RU).json` | DE · ES · PT · RU · TR · VI · AR |
| LF7 Modul 1: Ware annehmen: die äußere Prüfung | `LF7 Modul 1 - Ware annehmen die äußere Prüfung (AR-VI-TR-ES-PT-RU).json` | DE · ES · PT · RU · TR · VI · AR |
| LF7 Modul 2: Innere Prüfung, Rechnungsprüfung und Wareneingang im WWS | `LF7 Modul 2 - Innere Prüfung, Rechnungsprüfung und Wareneingang im WWS (AR-VI-TR-ES-PT-RU).json` | DE · ES · PT · RU · TR · VI · AR |
| LF7 Modul 3: Mängelarten und Rügepflicht beim Handelskauf | `LF7 Modul 3 - Mängelarten und Rügepflicht beim Handelskauf (AR-VI-TR-ES-PT-RU).json` | DE · ES · PT · RU · TR · VI · AR |
| LF7 Modul 4: Rechte des Käufers – Handelskauf und Verbrauchsgüterkauf | `LF7 Modul 4 - Rechte des Käufers – Handelskauf und Verbrauchsgüterkauf (AR-VI-TR-ES-PT-RU).json` | DE · ES · PT · RU · TR · VI · AR |
| LF7 Modul 5: Lieferungsverzug | `LF7 Modul 5 - Lieferungsverzug (AR-VI-TR-ES-PT-RU).json` | DE · ES · PT · RU · TR · VI · AR |
| LF7 Modul 6: Aufgaben des Lagers und Lagergrundsätze | `LF7 Modul 6 - Aufgaben des Lagers und Lagergrundsätze (AR-VI-TR-ES-PT-RU).json` | DE · ES · PT · RU · TR · VI · AR |
| LF7 Modul 7: Warenpflege und Umweltschutz im Lager | `LF7 Modul 7 - Warenpflege und Umweltschutz im Lager (AR-VI-TR-ES-PT-RU).json` | DE · ES · PT · RU · TR · VI · AR |
| LF7 Modul 8: Sicherheit im Lager | `LF7 Modul 8 - Sicherheit im Lager (AR-VI-TR-ES-PT-RU).json` | DE · ES · PT · RU · TR · VI · AR |
| LF7 Modul 9: Lagerbestandsgrößen: Mindest-, Melde-, Höchstbestand | `LF7 Modul 9 - Lagerbestandsgrößen Mindest-, Melde-, Höchstbestand (AR-VI-TR-ES-PT-RU).json` | DE · ES · PT · RU · TR · VI · AR |
| LF7 Modul 10: Durchschnittlicher Lagerbestand | `LF7 Modul 10 - Durchschnittlicher Lagerbestand (AR-VI-TR-ES-PT-RU).json` | DE · ES · PT · RU · TR · VI · AR |
| LF7 Modul 11: Umschlagshäufigkeit und Lagerdauer | `LF7 Modul 11 - Umschlagshäufigkeit und Lagerdauer (AR-VI-TR-ES-PT-RU).json` | DE · ES · PT · RU · TR · VI · AR |
| LF7 Modul 12: Kennzahlen deuten: Lagerkosten, Lagerzins, Risiken | `LF7 Modul 12 - Kennzahlen deuten Lagerkosten, Lagerzins, Risiken (AR-VI-TR-ES-PT-RU).json` | DE · ES · PT · RU · TR · VI · AR |
| LF7 Modul 13: Inventur | `LF7 Modul 13 - Inventur (AR-VI-TR-ES-PT-RU).json` | DE · ES · PT · RU · TR · VI · AR |
| LF7 Modul 14: Gemischtes Training und Escape Room „Nachtschicht im Zentrallager“ | `LF7 Modul 14 - Gemischtes Training und Escape Room Nachtschicht im Zentrallager (AR-VI-TR-ES-PT-RU).json` | DE · ES · PT · RU · TR · VI · AR |
| LF8 Modul 1: Die Inventurnacht · Inventur und Inventurverfahren | `LF8 Modul 1 - Die Inventurnacht · Inventur und Inventurverfahren (AR-VI-TR-ES-PT-RU).json` | DE · ES · PT · RU · TR · VI · AR |
| LF8 Modul 2: 312 Paar Socken sind weg · Inventurdifferenzen | `LF8 Modul 2 - 312 Paar Socken sind weg · Inventurdifferenzen (AR-VI-TR-ES-PT-RU).json` | DE · ES · PT · RU · TR · VI · AR |
| LF8 Modul 3: Was ist der Laden eigentlich wert? · Die Bilanz lesen | `LF8 Modul 3 - Was ist der Laden eigentlich wert · Die Bilanz lesen (AR-VI-TR-ES-PT-RU).json` | DE · ES · PT · RU · TR · VI · AR |
| LF8 Modul 4: Hat sich das Jahr gelohnt? · GuV lesen und Kennzahlen | `LF8 Modul 4 - Hat sich das Jahr gelohnt · GuV lesen und Kennzahlen (AR-VI-TR-ES-PT-RU).json` | DE · ES · PT · RU · TR · VI · AR |
| LF9 Modul 1: Das Prozent-Werkzeug | `LF9 Modul 1 - Das Prozent-Werkzeug (AR-VI-TR-ES-PT-RU).json` | DE · ES · PT · RU · TR · VI · AR |
| LF9 Modul 2: Vom Listenpreis zum Bezugspreis | `LF9 Modul 2 - Vom Listenpreis zum Bezugspreis (AR-VI-TR-ES-PT-RU).json` | DE · ES · PT · RU · TR · VI · AR |
| LF9 Modul 3: Was ein Preis bezahlen muss | `LF9 Modul 3 - Was ein Preis bezahlen muss (AR-VI-TR-ES-PT-RU).json` | DE · ES · PT · RU · TR · VI · AR |
| LF9 Modul 4: Vorwärtskalkulation | `LF9 Modul 4 - Vorwärtskalkulation (AR-VI-TR-ES-PT-RU).json` | DE · ES · PT · RU · TR · VI · AR |
| LF9 Modul 5: Kalkulationsfaktor und Kalkulationszuschlag | `LF9 Modul 5 - Kalkulationsfaktor und Kalkulationszuschlag (AR-VI-TR-ES-PT-RU).json` | DE · ES · PT · RU · TR · VI · AR |
| LF9 Modul 6: Preise senken und Aktionen rechnen | `LF9 Modul 6 - Preise senken und Aktionen rechnen (AR-VI-TR-ES-PT-RU).json` | DE · ES · PT · RU · TR · VI · AR |
| LF9 Modul 7: Preise festlegen und begründen | `LF9 Modul 7 - Preise festlegen und begründen (AR-VI-TR-ES-PT-RU).json` | DE · ES · PT · RU · TR · VI · AR |
| LF9 Modul 8: Die Preisangabenverordnung | `LF9 Modul 8 - Die Preisangabenverordnung (AR-VI-TR-ES-PT-RU).json` | DE · ES · PT · RU · TR · VI · AR |
| LF9 Modul 9: Prüfungstraining und Escape Room | `LF9 Modul 9 - Prüfungstraining und Escape Room (AR-VI-TR-ES-PT-RU).json` | DE · ES · PT · RU · TR · VI · AR |
| LF10 Modul 6: Mit Ladendiebstahl sicher umgehen | `LF10 Modul 6 - Mit Ladendiebstahl sicher umgehen (AR-VI-TR-ES-PT-RU).json` | DE · ES · PT · RU · TR · VI · AR |
| LF10 Modul 7: Kundengruppen und Kundentypen | `LF10 Modul 7 - Kundengruppen und Kundentypen (AR-VI-TR-ES-PT-RU).json` | DE · ES · PT · RU · TR · VI · AR |
| LF10 Modul 8: Hochbetrieb, Ladenschluss, Begleitung, Geschenk | `LF10 Modul 8 - Hochbetrieb, Ladenschluss, Begleitung, Geschenk (AR-VI-TR-ES-PT-RU).json` | DE · ES · PT · RU · TR · VI · AR |
| LF10 Modul 9: Ratenkauf und Finanzkauf | `LF10 Modul 9 - Ratenkauf und Finanzkauf (AR-VI-TR-ES-PT-RU).json` | DE · ES · PT · RU · TR · VI · AR |
| LF10 Modul 10: Situationstraining und Fachgespräch-Generalprobe | `LF10 Modul 10 - Situationstraining und Fachgespräch-Generalprobe (AR-VI-TR-ES-PT-RU).json` | DE · ES · PT · RU · TR · VI · AR |
| WiSo1 Modul 1: Das duale System | `WiSo1 Modul 1 - Das duale System (ES).json` | DE · ES |
| WiSo1 Modul 2: Der Ausbildungsvertrag | `WiSo1 Modul 2 - Der Ausbildungsvertrag (ES).json` | DE · ES |
| WiSo1 Modul 3: Rechte und Pflichten | `WiSo1 Modul 3 - Rechte und Pflichten (ES).json` | DE · ES |
| WiSo1 Modul 4: Probezeit, Ende, Kündigung | `WiSo1 Modul 4 - Probezeit, Ende, Kündigung (ES).json` | DE · ES |
| WiSo1 Modul 5: Prüfung, Verkürzung, Weiterbildung | `WiSo1 Modul 5 - Prüfung, Verkürzung, Weiterbildung (ES).json` | DE · ES |
| WiSo1 Modul 6: Jugendarbeitsschutz | `WiSo1 Modul 6 - Jugendarbeitsschutz (ES).json` | DE · ES |
| WiSo1 Modul 7: Sozialer Arbeitsschutz | `WiSo1 Modul 7 - Sozialer Arbeitsschutz (ES).json` | DE · ES |
| WiSo1 Modul 11: JAV, Vereinbarung, Versammlung | `WiSo1 Modul 11 - JAV, Vereinbarung, Versammlung (ES).json` | DE · ES |
| WiSo1 Modul 12: Rechte des Einzelnen | `WiSo1 Modul 12 - Rechte des Einzelnen (ES).json` | DE · ES |
| WiSo1 Zusatz C1: Grundrechte im Alltag | `WiSo1Zusatz Modul 1 - Grundrechte im Alltag (ES).json` | DE · ES |
| WiSo1 Zusatz C2: Die Bürgerschaftswahl | `WiSo1Zusatz Modul 2 - Die Bürgerschaftswahl (ES).json` | DE · ES |
| WiSo1 Zusatz C3: Wahl-Werkstatt | `WiSo1Zusatz Modul 3 - Wahl-Werkstatt (ES).json` | DE · ES |
| WiSo1 Zusatz C4: Würde am Arbeitsplatz | `WiSo1Zusatz Modul 4 - Würde am Arbeitsplatz (ES).json` | DE · ES |
| WiSo2 Modul 2: Kranken- und Pflegeversicherung | `WiSo2 Modul 2 - Kranken- und Pflegeversicherung (ES).json` | DE · ES |
| WiSo2 Modul 3: Rentenversicherung und Vorsorge | `WiSo2 Modul 3 - Rentenversicherung und Vorsorge (ES).json` | DE · ES |
| WiSo2 Modul 4: Arbeitslosenversicherung und Grundsicherung | `WiSo2 Modul 4 - Arbeitslosenversicherung und Grundsicherung (ES).json` | DE · ES |
| WiSo2 Modul 5: Unfallversicherung | `WiSo2 Modul 5 - Unfallversicherung (ES).json` | DE · ES |
| WiSo2 Modul 6: Beiträge berechnen | `WiSo2 Modul 6 - Beiträge berechnen (ES).json` | DE · ES |
| WiSo2 Modul 7: Den Arbeitsvertrag abschließen | `WiSo2 Modul 7 - Den Arbeitsvertrag abschließen (ES).json` | DE · ES |
| WiSo2 Modul 8: Rechte, Pflichten, Arbeitszeugnis | `WiSo2 Modul 8 - Rechte, Pflichten, Arbeitszeugnis (ES).json` | DE · ES |
| WiSo2 Modul 9: Ende des Arbeitsverhältnisses | `WiSo2 Modul 9 - Ende des Arbeitsverhältnisses (ES).json` | DE · ES |
| WiSo2 Modul 10: Technischer Arbeitsschutz | `WiSo2 Modul 10 - Technischer Arbeitsschutz (ES).json` | DE · ES |
| WiSo2 Modul 11: Sozialer Arbeitsschutz – Wiederholung | `WiSo2 Modul 11 - Sozialer Arbeitsschutz – Wiederholung (ES).json` | DE · ES |
| WPF Methoden Modul 1: Lernen lernen | `WPFMethoden Modul 1 - Lernen lernen (ES).json` | DE · ES |
| WPF Methoden Modul 2: Texte knacken | `WPFMethoden Modul 2 - Texte knacken (ES).json` | DE · ES |
| WPF Methoden Modul 3: Informationen ordnen | `WPFMethoden Modul 3 - Informationen ordnen (ES).json` | DE · ES |
| WPF Methoden Modul 4: Informationen beschaffen und prüfen | `WPFMethoden Modul 4 - Informationen beschaffen und prüfen (ES).json` | DE · ES |
| WPF Methoden Modul 5: Zeit und Ziele | `WPFMethoden Modul 5 - Zeit und Ziele (ES).json` | DE · ES |
| WPF Methoden Modul 6: Kommunizieren und Feedback | `WPFMethoden Modul 6 - Kommunizieren und Feedback (ES).json` | DE · ES |
| WPF Methoden Modul 7: Im Team arbeiten | `WPFMethoden Modul 7 - Im Team arbeiten (ES).json` | DE · ES |
| WPF Methoden Modul 8: Präsentieren | `WPFMethoden Modul 8 - Präsentieren (ES).json` | DE · ES |
| WPF Grafiken Modul 1: Grafiken lesen | `WPFGrafiken Modul 1 - Grafiken lesen (ES).json` | DE · ES |
| WPF Grafiken Modul 2: Anteile und Prozentwerte | `WPFGrafiken Modul 2 - Anteile und Prozentwerte (ES).json` | DE · ES |
| WPF Grafiken Modul 3: Veränderungen und Trends | `WPFGrafiken Modul 3 - Veränderungen und Trends (ES).json` | DE · ES |
| WPF Grafiken Modul 4: Tabellen und Statistiken | `WPFGrafiken Modul 4 - Tabellen und Statistiken (ES).json` | DE · ES |
| WPF Grafiken Modul 5: Aussagen prüfen und Grafiken beschreiben | `WPFGrafiken Modul 5 - Aussagen prüfen und Grafiken beschreiben (ES).json` | DE · ES |
| WPF Grafiken Modul 6: Schaubilder der Wirtschaft | `WPFGrafiken Modul 6 - Schaubilder der Wirtschaft (ES).json` | DE · ES |
| WPF Rechenfit M1: Dreisatz, Grundpreis, lose Ware, Wechselgeld | `WPFRechenfit Modul 1 - Dreisatz, Grundpreis, lose Ware, Wechselgeld (ES).json` | DE · ES |
| WPF Rechenfit M2: Prozentwert, Rabatt, Skonto, Bezugspreis | `WPFRechenfit Modul 2 - Prozentwert, Rabatt, Skonto, Bezugspreis (ES).json` | DE · ES |
| WPF Rechenfit M3: Prozentsatz: Preissenkung, Anteil, Veränderung | `WPFRechenfit Modul 3 - Prozentsatz Preissenkung, Anteil, Veränderung (ES).json` | DE · ES |
| WPF Rechenfit M4: Grundwert, Preis vorher, Umsatzsteuer | `WPFRechenfit Modul 4 - Grundwert, Preis vorher, Umsatzsteuer (ES).json` | DE · ES |
| WPF Rechenfit M5: Durchschnitt, Kennzahlen, Ø-Lagerbestand | `WPFRechenfit Modul 5 - Durchschnitt, Kennzahlen, Ø-Lagerbestand (ES).json` | DE · ES |
| WPF Rechenfit M6: Kasse, Inventurdifferenz, Verteilung | `WPFRechenfit Modul 6 - Kasse, Inventurdifferenz, Verteilung (ES).json` | DE · ES |
| WPF Rechenfit M7: Generalprobe Zwischenprüfung: Herbst 2025 und Frühjahr 2026 in Original-Reihenfolge | `WPFRechenfit Modul 7 - Generalprobe Zwischenprüfung Herbst 2025 und Frühjahr 2026 i (ES).json` | DE · ES |
| WPF Rechenfit M8: Generalprobe Abschlussprüfung und Rechentest | `WPFRechenfit Modul 8 - Generalprobe Abschlussprüfung und Rechentest (ES).json` | DE · ES |
| Englisch E1: Welcome to our shop | `Englisch Modul 1 - Welcome to our shop (EN).json` | Englisch |
| Englisch E2: Numbers, prices and paying | `Englisch Modul 2 - Numbers, prices and paying (EN).json` | Englisch |
| Englisch E3: What are you looking for? | `Englisch Modul 3 - What are you looking for (EN).json` | Englisch |
| Englisch E4: Presenting a product | `Englisch Modul 4 - Presenting a product (EN).json` | Englisch |
| Englisch E5: Einwände behandeln | `Englisch Modul 5 - Einwände behandeln (EN).json` | Englisch |
| Englisch E6: Übungsklausur 1 | `Englisch Modul 6 - Übungsklausur 1 (EN).json` | Englisch |
| Englisch E7: What is advertising? | `Englisch Modul 7 - What is advertising (EN).json` | Englisch |
| Englisch E8: AIDA in English | `Englisch Modul 8 - AIDA in English (EN).json` | Englisch |
| Englisch E9: Our ad campaign | `Englisch Modul 9 - Our ad campaign (EN).json` | Englisch |
| Englisch E10: The language of advertising | `Englisch Modul 10 - The language of advertising (EN).json` | Englisch |
| Englisch E11: Übungsklausur 2 | `Englisch Modul 11 - Übungsklausur 2 (EN).json` | Englisch |
| Englisch E12: Look back | `Englisch Modul 12 - Look back (EN).json` | Englisch |

Die Startseite der Quiz-Arena zeigt unter „Fertige Quizze“ alle Dateien aus `Quizze/liste.json` (nach Lernfeld gruppiert). Nach neuen Quizzen `python3 tools/quizarena/liste.py` ausführen.

`tools/matmap/build.js` behält Links mit `?quiz=` beim Neubau (geprüft wird die Datei vor dem `?`).

## Neu (06.12.2026)
- **Startseite und Lobby mit Foto** (Unsplash, Vitaly Gariev). In der Lobby stehen die Lehrer-Einstellungen klein unten auf dem Foto.
- **Kein Spielcode und keine Internetadresse mehr auf der Tafel:** Die Schüler kommen nur über den QR-Code ins Spiel (der Code steckt im QR-Code). „QR groß“ zeigt nur noch den QR-Code.
- **Avatare:** 20 Tiere, 12 Farben und 12 Accessoires (Brille, Sonnenbrille, Krone, Zylinder, Partyhut, Schleife, Kopfhörer, Mütze, Blume, Fliege, Basecap, Schnurrbart).
- **Zufallsnamen:** 50 Eigenschaften × 60 Namen (z. B. „KühnerFuchs54“).
- **Sieger-Effekt am Ende:** per Zufall Goldregen, Konfettiregen, Feuerwerk, Luftballons oder Sternenregen – auf der Tafel und auf den Handys. Knopf „🎉 Nochmal feiern“ startet einen neuen Zufallseffekt.
