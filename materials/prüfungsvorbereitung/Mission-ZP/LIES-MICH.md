# ⭐ Mission ZP – 50 Türchen bis zur Zwischenprüfung (KLA Bremerhaven)

Tägliches 10-Minuten-Training für V26/1 und V26/2. Geschichte: Die Azubi-Crew holt im Kaufhaus „Hafenhaus" 50 Prüfungs-Sterne von der Möwe Kapitän Krächz zurück.
Alle Aufgaben sind selbst formuliert (keine Original-IHK-Aufgaben), Themengewichtung nach der eigenen ZP-Auswertung (LF 2 > LF 1 > WiSo > Rechnen > Kasse).

## Termine
- Zwischenprüfung: **Mi 29.09.2027** (Termin bitte mit der IHK-Einladung abgleichen)
- Türchen 1: **Di 10.08.2027**, Türchen 50: Di 28.09.2027; jeden Tag ab 0 Uhr offen
- Datum ändern: in `index.html` ganz oben `EXAM_Y / EXAM_M / EXAM_D` – alle Türchen verschieben sich mit. Dann auch `erinnerung.ics` (DTSTART 50 Tage vor der Prüfung) anpassen.

## Ablauf eines Türchens (ca. 10 Min.)
Geschichte → Wissen lesen (+10) → Minispiel (bis +30: Wischen, Reihenfolge, Paare, Sortieren, Quiz) → Prüfungsfrage im IHK-Stil (+20) → Rechenblitz (+30, 2. Versuch +15) → Prüfungstipp.
Jedes 10. Türchen ist ein Boss-Level (8 Fragen der Etage, je 30 Sekunden). Verpasste Türchen lassen sich nachholen (halbe Punkte).

## Sprachen
Sprach-Button: Spanisch, Portugiesisch, Russisch (V26/1), Vietnamesisch, Arabisch, Türkisch (V26/2). Übersetzung erscheint unter jedem deutschen Satz. Maschinell erstellt – Arabisch und Vietnamesisch bitte stichprobenartig prüfen lassen.

## Handy / iPad
- iPhone/iPad: Link in Safari öffnen → Teilen → „Zum Home-Bildschirm". Android: Chrome → ⋮ → „App installieren". Funktioniert danach auch offline.
- **Erinnerung 8 Uhr:** in der App unter „Hilfe & Einstellungen": iPhone → `erinnerung.ics` (ein Termin, 50 × täglich 8:00 mit Hinweis, plus Prüfungserinnerung am Vorabend). Android → Google-Kalender-Link (Serientermin 50 Tage, 8:00 – Hinweiszeit nach Kalendereinstellung).
- Echte Push-Nachrichten bräuchten einen Server – deshalb der Weg über den Kalender.

## Bestenliste
Wie Klingel-Kasse über öffentliche MQTT-Broker (HiveMQ, EMQX). Schüler sehen Top 15 + Klassen-Duell (Ø Punkte V26/1 vs. V26/2) direkt in der App. Nur Vorname + Initial verwenden.
Mit Name + Klasse + Geheimzahl kann man sich auf einem anderen Gerät anmelden; der Fortschritt wird übernommen.

## Lehrerbereich
Link + `?lehrer`, **PIN 2909** (in `index.html` unter `TEACHER_PIN`). Smartboard-Bestenliste, CSV-Export, Einträge löschen, Vorschau aller Türchen (`?vorschau=1`, Zeitreise z. B. `?vorschau=1&jetzt=2027-08-20T09:00`).

## Hochladen
Ordner `mission-zp` liegt im Repo `templin-unterricht` → nach dem Push erreichbar unter
https://templin-unterricht.github.io/templin-unterricht/mission-zp/

Fotos: Unsplash (Tianlei Wu, Andrew Teoh, Clay Banks, Simon Kadula, Jerry Wei), Nennung in der App.
