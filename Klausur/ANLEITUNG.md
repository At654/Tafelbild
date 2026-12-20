# Klausuren auf dem iPad (Supabase)

## Einmalig einrichten
1. Supabase → SQL Editor → `Klausur/setup.sql` einfügen → Run (darf mehrfach laufen).
2. Aufgaben einspielen: die Seed-Datei der Klausur (z. B. `seed_LF2_Probeklausur_1.sql`) im SQL Editor ausführen.
   Seed-Dateien enthalten IHK-Originale samt Lösungen und gehören **nicht** ins öffentliche Repo (`Klausur/privat/` ist per `.gitignore` ausgenommen).

## Am Klausurtag
1. `Klausur/lehrer.html` öffnen, anmelden, Klausur wählen, **„Neuen Code würfeln“**, **„Klausur freigegeben“** anhaken. Code an die Tafel schreiben.
   Beim ersten Freigeben wählt die Seite das Geschafft-Motiv, das am längsten nicht dran war (Leuchtturm, Berg, Rakete, Stern, Pokal, Kompass). Das Motiv-Protokoll steht in der Lehreransicht; du kannst das Motiv dort ändern.
2. Schüler öffnen die Klausur so: Du zeigst am Smartboard `…/Klausur/qr.html` (großer QR-Code plus Kurzlink `at654.github.io/Tafelbild/k`). Sie scannen mit der iPad-Kamera oder tippen den Kurzlink in Safari, dann Name, Klasse und Code von der Tafel. Für eine andere Klausur: `qr.html?k=KLAUSUR-ID`, der Kurzlink wird dann `…/k/?k=KLAUSUR-ID`.
   Die Version (A, B, C, D) vergibt der Server der Reihe nach je Klasse, in der Reihenfolge, wie die Schüler starten. Wer die Seite neu lädt, bleibt bei seiner Version.
3. iPad sperren: **Geführter Zugriff** (Einstellungen → Bedienungshilfen → Geführter Zugriff, Code setzen; in Safari dreimal die Seitentaste drücken → Start). Besser, wenn die Schule ein MDM/Apple Classroom hat: „Einzel-App-Modus“.
4. Während der Klausur zeigt `lehrer.html` live: wer schreibt, wer abgegeben hat, wie oft jemand die Seite verlassen oder Text kopiert hat.
5. Nach der Klausur: Freigabe wieder ausschalten, Abgaben öffnen, Auswertung kontrollieren, Punkte überschreiben, „Für Profis“ bewerten, „Speichern & als geprüft markieren“. CSV-Export für die Notenliste.

## Neu: Zwischenstand, Zeitzuschlag, Beenden, Sprachhilfe, Aufgabentypen
- **Zwischenstand:** Jedes iPad schickt alle ~25 s seine Antworten an den Server. In `lehrer.html` siehst du live „schreibt … 12/20 · Stand vor 25 s“ (rot, wenn länger als 2 Minuten kein Stand kam). Stürzt ein iPad ab oder wird getauscht, macht die Person mit Namen + Klasse + Code genau dort weiter, wo der letzte Stand war.
- **Zeitzuschlag (Nachteilsausgleich):** In `lehrer.html` pro Zeile `Vorname Nachname = 15` eintragen und „Zuschläge speichern“ (gilt beim Start dieser Person). Live änderbar im Detail der Abgabe („Zeitzuschlag“). Der Timer des iPads gleicht sich mit dem Server ab.
- **Klausur für alle beenden:** Knopf in `lehrer.html`. Sperrt den Start; alle noch schreibenden iPads geben innerhalb ~25 s automatisch ab. „Offene Abgaben jetzt auswerten“ wertet den letzten Zwischenstand von iPads aus, die gar nicht mehr senden (ausgeschaltet/abgestürzt). Zum Weiterschreiben „freigegeben“ wieder anhaken.
- **Sprachhilfe:** Häkchen „Sprachhilfe“ **vor** dem Freigeben setzen. Schüler können dann Übersetzungen (es, pt, ru, vi, ar, tr) unter Frage und Antworten einblenden. Maschinenübersetzung, der deutsche Text zählt. Übersetzungen stehen im Seed unter `fragen[].uebersetzung`; ohne Häkchen verlassen sie die Datenbank nicht.
- **Sprache der Oberfläche:** Schüler wählen ihre Sprache schon auf der Startseite (Deutsch, Español, Português, Русский, Tiếng Việt, العربية, Türkçe). Startseite, Knöpfe, Abgabe-Prüfung und Geschafft-Seite erscheinen dann in ihrer Sprache; die Aufgabentexte nur, wenn „Sprachhilfe“ angehakt ist. Die Geschafft-Sprüche gibt es zusätzlich auf Russisch und Vietnamesisch.
- **Aufgabentypen:** `mc` (Auswahl), `num` (Zahl, Toleranz, Komma/€/% erlaubt), `zuordnung` (Teilpunkte), `text` (Für Profis). Ausprobieren: `Klausur/beispiel_seed_aufgabentypen.sql` (Klausur `DEMO-Typen`, Schüler-Link `…/Klausur/index.html?k=DEMO-Typen`). Dort steht auch, wie die Schlüssel aussehen.
- **Vollbild:** Beim Start versucht die Seite den Vollbildmodus; Verlassen wird gemeldet. Auf der Startseite steht ein Tipp zu „Zum Home-Bildschirm“.

## Was die Seite kann – und was nicht
- Fragen und Lösungsschlüssel liegen nur in der Datenbank. Im öffentlichen HTML steht keine Aufgabe und keine Lösung; die Auswertung rechnet der Server.
- **Andere Apps/Google sperren kann eine Webseite nicht.** Das macht nur der Geführte Zugriff bzw. das MDM. Die Seite erkennt App-Wechsel, Split View und Kopieren, sperrt mit rotem Hinweis und meldet es dir.
- **Handy auf den Bildschirm halten:** Die unsichtbaren Köder-Texte (1 px, weiß) helfen nur, wenn jemand Text kopiert oder die Seite von einer KI auslesen lässt. Eine Kamera liest nur das Sichtbare. Dagegen helfen Versionen A–D, Begründungsaufgaben und Handys aus.
- Köder-Treffer in `lehrer.html` sind ein Hinweis, kein Beweis. Erst das Gespräch führen.
