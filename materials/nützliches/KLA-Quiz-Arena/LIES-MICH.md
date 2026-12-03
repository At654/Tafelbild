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
| LF 10 M 1 Jugendschutz an der Kasse | `LF10 Modul 1 - Jugendschutz an der Kasse (VI-TR-AR).json` | DE · VI · TR · AR |
| LF 10 M 2 Kasse mit besonderen Situationen | `LF10 Modul 2 - Kasse mit besonderen Situationen (VI-TR-AR).json` | DE · VI · TR · AR |
| LF 10 M 3 Beschwerden und Konflikte | `LF10 Modul 3 - Beschwerden und Konflikte (VI-TR-AR).json` | DE · VI · TR · AR |
| LF 10 M 4 Umtausch, Kulanz, Reklamation | `LF10 Modul 4 - Umtausch Kulanz Reklamation (VI-TR-AR).json` | DE · VI · TR · AR |
| LF 10 M 5 Rechte bei mangelhafter Ware | `LF10 Modul 5 - Rechte bei mangelhafter Ware (VI-TR-AR).json` | DE · VI · TR · AR |

`tools/matmap/build.js` behält Links mit `?quiz=` beim Neubau (geprüft wird die Datei vor dem `?`).
