# Klausuren auf dem iPad (Supabase)

## Einmalig einrichten
1. Supabase → SQL Editor → `Klausur/setup.sql` einfügen → Run (darf mehrfach laufen).
2. Aufgaben einspielen: die Seed-Datei der Klausur (z. B. `seed_LF2_Probeklausur_1.sql`) im SQL Editor ausführen.
   Seed-Dateien enthalten IHK-Originale samt Lösungen und gehören **nicht** ins öffentliche Repo (`Klausur/privat/` ist per `.gitignore` ausgenommen).

## Am Klausurtag
1. `Klausur/lehrer.html` öffnen, anmelden, Klausur wählen, **„Neuen Code würfeln“**, **„Klausur freigegeben“** anhaken. Code an die Tafel schreiben.
   Beim ersten Freigeben wählt die Seite das Geschafft-Motiv, das am längsten nicht dran war (Leuchtturm, Berg, Rakete, Stern, Pokal, Kompass). Das Motiv-Protokoll steht in der Lehreransicht; du kannst das Motiv dort ändern.
2. Schüler öffnen `…/Klausur/index.html?k=LF2-Probe-1` in Safari (besser: „Zum Home-Bildschirm“, dann ohne Adressleiste), tragen Name, Klasse und Code ein.
   Die Version (A, B, C, D) vergibt der Server der Reihe nach je Klasse, in der Reihenfolge, wie die Schüler starten. Wer die Seite neu lädt, bleibt bei seiner Version.
3. iPad sperren: **Geführter Zugriff** (Einstellungen → Bedienungshilfen → Geführter Zugriff, Code setzen; in Safari dreimal die Seitentaste drücken → Start). Besser, wenn die Schule ein MDM/Apple Classroom hat: „Einzel-App-Modus“.
4. Während der Klausur zeigt `lehrer.html` live: wer schreibt, wer abgegeben hat, wie oft jemand die Seite verlassen oder Text kopiert hat.
5. Nach der Klausur: Freigabe wieder ausschalten, Abgaben öffnen, Auswertung kontrollieren, Punkte überschreiben, „Für Profis“ bewerten, „Speichern & als geprüft markieren“. CSV-Export für die Notenliste.

## Was die Seite kann – und was nicht
- Fragen und Lösungsschlüssel liegen nur in der Datenbank. Im öffentlichen HTML steht keine Aufgabe und keine Lösung; die Auswertung rechnet der Server.
- **Andere Apps/Google sperren kann eine Webseite nicht.** Das macht nur der Geführte Zugriff bzw. das MDM. Die Seite erkennt App-Wechsel, Split View und Kopieren, sperrt mit rotem Hinweis und meldet es dir.
- **Handy auf den Bildschirm halten:** Die unsichtbaren Köder-Texte (1 px, weiß) helfen nur, wenn jemand Text kopiert oder die Seite von einer KI auslesen lässt. Eine Kamera liest nur das Sichtbare. Dagegen helfen Versionen A–D, Begründungsaufgaben und Handys aus.
- Köder-Treffer in `lehrer.html` sind ein Hinweis, kein Beweis. Erst das Gespräch führen.
