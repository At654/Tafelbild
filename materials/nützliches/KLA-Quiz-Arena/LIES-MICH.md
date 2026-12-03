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

## Hinweise
- Keine Schülerdaten werden gespeichert; die Live-Verbindung läuft über öffentliche MQTT-Broker (hivemq, emqx).
- Die Datei `index.html` nicht umbenennen und nicht in mehrere Dateien aufteilen.

## Quizze in den Modulen (Stand 03.12.2026)
Jedes Quiz ist direkt beim Modul verlinkt (Kategorie „Lernspiel“, Übersicht und Stundenplan). Die Schüler wählen am Handy nach dem QR-Code ihre Sprache.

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

Die Startseite der Quiz-Arena zeigt unter „Fertige Quizze“ alle Dateien aus `Quizze/liste.json` (nach Lernfeld gruppiert). Nach neuen Quizzen `python3 tools/quizarena/liste.py` ausführen.

`tools/matmap/build.js` behält Links mit `?quiz=` beim Neubau (geprüft wird die Datei vor dem `?`).
