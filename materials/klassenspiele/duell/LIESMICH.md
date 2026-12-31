# Möwen-Duell

Quiz zu zweit, abwechselnd, auch von zu Hause: `../Spiel_Moewen-Duell.html`.

- **Einmalig:** `supabase.sql` in Supabase ausführen (SQL Editor). Ohne das geht nur „Üben gegen Käpt'n Möwe“.
- Fragen: `python3 tools/duell/fragen.py` (aus den Vorstunden-Blitzen) erzeugt `fragen.js`.
- Eintrag in der Übersicht: `python3 tools/duell/eintragen.py`.
- 6 Runden mit je 3 Fragen, 60 Sekunden je Frage. Duelle werden nach 60 Tagen ohne Zug gelöscht.
- Punktekonto: nur wer das Duell gewinnt, kann 1 Punkt buchen (bei Unentschieden niemand). Jede gewonnene Partie zählt, aber nur als Spielepunkt (nicht zur Note).
- Die Antworten wertet das Gerät aus; wer technisch versiert ist, kann schummeln. Nicht für Noten verwenden.

## Liga, Tafel-Duell, Fehlerkiste, Joker

- **Liga** (`Spiel_Moewen-Duell.html?liga`): nur wer eine Klasse wählt, erscheint mit Spitzname. Richtige Antworten zählen sofort, Siege am Ende; dieselben zwei Namen höchstens zweimal pro Woche. Klassenliste: `KLASSEN` in `duell.js`.
- Unpassenden Namen entfernen (SQL Editor): `delete from md_liga where name = '…';`
- **Tafel-Duell:** An der Tafel „Klasse gegen Lehrerin“ antippen, die Lehrerin scannt den QR-Code. Zählt nicht für die Liga.
- **Fehlerkiste:** nur auf dem Gerät; falsche Fragen nach 2 Tagen wieder, nach zweimal richtig erledigt.
- **Joker:** einmal pro Duell 50:50 oder +30 Sekunden.

## Chat, Schluss-Effekte, Handy-Icon (`extras.js`)

- **Chat:** einmalig `chat.sql` in Supabase ausführen, dann in `lehrer.html` ein- oder ausschalten (Standard aus). Dort auch mitlesen und löschen. Nicht bei Duellen gegen Käpt'n Möwe und an der Tafel.
- **Handy-Icon:** Knopf auf der Startseite. iPhone: ohne Manifest, die Duelle reisen in der Adresse mit.
- **Du bist dran:** wartende Duelle sind orange. Das Icon selbst ändert sich nicht.

## Lehrjahr einstellen

`duell/lehrer.html`, Anmeldung wie beim Punktekonto. Standard: nur 1. Lehrjahr (LF 1–5, WiSo 1, WPF).
„Alles“ nimmt LF 6–10, LF X und WiSo 2 dazu. Gilt sofort für alle, auch für laufende Duelle (ab der nächsten Runde).

## Gegner aus anderer Klasse

Der Knopf braucht Spitzname und Klasse. Er tritt dem ältesten wartenden Duell einer anderen Klasse bei (höchstens 7 Tage alt),
sonst wird ein neues Duell eröffnet, das wartet. Man kann die erste Runde sofort spielen.

## Prüfungs-Varianten

`../Spiel_Moewen-Duell_Zwischenpruefung.html` (LF 1–5, WiSo 1) und `../Spiel_Moewen-Duell_Abschlusspruefung.html`
(LF 1–10, WiSo 1 und 2). Dazu 206 eigene Prüfungsfragen (`tools/duell/pruefung.py`). Feste Themen, unabhängig vom Lehrjahr-Schalter; gesucht wird nur in derselben Variante. Liga gemeinsam.
