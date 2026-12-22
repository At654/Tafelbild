# Foto-Abgabe und KI-Prüfung einrichten

## Stufe 1: Fotos hochladen, du bewertest (ca. 2 Minuten, keine KI-Kosten)

1. [supabase.com](https://supabase.com) öffnen, dein Projekt wählen.
2. Links **SQL Editor** > **New query**.
3. Den ganzen Inhalt von `Punktekonto/abgabe.sql` einfügen und **Run** drücken.

Fertig. Schüler laden hoch unter `https://at654.github.io/Tafelbild/Punktekonto/abgabe.html`
(oder im Punktekonto auf **📷 Arbeit hochladen**).
Du bewertest in der Lehreransicht unter **📷 Foto-Abgaben & KI-Schalter**.

## Stufe 2: KI-Prüfung (ca. 10 Minuten, kostet pro Prüfung ein wenig)

1. API-Schlüssel holen: [platform.claude.com](https://platform.claude.com) > **API keys** > **Create key**.
   Dort auch ein kleines Guthaben aufladen und ein **Ausgabenlimit** setzen (z. B. 5 Dollar).
2. In Supabase links **Edge Functions** > **Secrets**: neues Secret `ANTHROPIC_API_KEY`, Wert = dein Schlüssel.
   Den Schlüssel nirgends sonst eintragen (nicht in eine Datei, nicht in den Chat).
3. **Edge Functions** > **Deploy a new function** > **Via Editor**.
   Name genau `ab-pruefen`. Den ganzen Inhalt von `supabase/functions/ab-pruefen/index.ts` einfügen > **Deploy**.
4. In den Einstellungen der Funktion **Verify JWT** ausschalten.
   Die Funktion prüft selbst den Schülercode und ob die KI eingeschaltet ist.

## Selbst ausprobieren

1. Lehreransicht > **Schüler anlegen** > `Test`.
2. **📷 Foto-Abgaben & KI-Schalter** > **Nur Test**.
3. Ein Arbeitsblatt selbst ausfüllen (ein paar Fehler einbauen), fotografieren und mit dem Code von `Test` hochladen.
4. Prüfen: Stimmen Punkte und Hinweis? Probiere auch eine unsaubere Handschrift.

Kommt keine KI-Rückmeldung, sondern „Deine Lehrerin prüft es“: Supabase > **Edge Functions** > `ab-pruefen` > **Logs**.

## So bewertet die KI

- Ab 85 % richtig: 3 Punkte. Ab 50 %: anteilig. Darunter: „Bitte noch einmal“ mit Hinweis.
- Nach 3 Versuchen schaust du selbst.
- Deine eigenen Punkte überschreibt die KI nie.
- Arbeitsheft-Seiten prüft die KI nicht, weil es dafür keine Musterlösung gibt.

## Datenschutz – vor dem Einschalten für die Klasse

Bei **An** gehen die Fotos (Handschrift) an Anthropic in den USA. Das vorher mit der Schule klären.
Schüler sollen keinen Namen auf das Foto schreiben. Fotos werden gelöscht, sobald du die Abgabe geprüft hast
oder die KI „noch einmal“ verlangt.
