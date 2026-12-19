-- Beispiel-Klausur "DEMO-Typen": zeigt alle Aufgabentypen (Auswahl, Zahl/Rechnen, Zuordnung, Freitext) zum Ausprobieren.
-- Eigene Beispielaufgaben (Maxikauf), KEINE IHK-Originale – darf im Repo liegen.
-- Erst Klausur/setup.sql ausführen, dann diese Datei im Supabase SQL Editor.
-- Schüler-Link: .../Klausur/index.html?k=DEMO-Typen  (in lehrer.html „DEMO-Typen“ wählen, Code würfeln, freigeben)
--
-- So baust du eigene Aufgaben:
--   typ 'mc'        : optionen [...], Schlüssel = Liste der richtigen Optionsnummern, z. B. [2]
--   typ 'num'       : einheit '€' oder '%', Schlüssel {"wert": 134.91, "tol": 0.01} (tol = erlaubte Abweichung);
--                     Schüler dürfen Komma, €- und %-Zeichen schreiben
--   typ 'zuordnung' : items [...] (links), optionen [...] (A, B, C … rechts), Schlüssel {"1":4,"2":1,...}
--                     (Punkt Nr. → Nummer der Option); Teilpunkte: pt × richtige / alle
--   typ 'text'      : Für-Profis-Aufgabe, du vergibst die Bonuspunkte selbst
--   uebersetzung    : optional, je Sprache {text, optionen, items}, erscheint nur bei eingeschalteter Sprachhilfe

insert into klausuren(id, titel, untertitel, minuten, code, aktiv, zeige_ergebnis, fragen, schluessel)
values ('DEMO-Typen', 'Beispielklausur', 'Aufgabentypen ausprobieren (Maxikauf)', 15, '', false, true,
$json$[
 {"id":"d1","nr":1,"typ":"mc","pt":1,"quelle":"Beispiel","text":"Ein Kunde sagt beim Betreten der Abteilung: „Ich schaue nur.“ Geben Sie an, wie Sie am besten reagieren!",
  "optionen":["Sie lassen den Kunden in Ruhe und bieten Ihre Hilfe später an, z. B. mit einem freundlichen „Sprechen Sie mich gern an.“","Sie folgen dem Kunden und erklären jeden Artikel.","Sie fragen sofort nach seinem Budget.","Sie drängen ihn zum Kauf eines Sonderangebots.","Sie ignorieren den Kunden vollständig."],
  "koeder":{"A":3,"B":4,"C":5,"D":2}},
 {"id":"d2","nr":2,"typ":"mc","pt":1,"quelle":"Beispiel","text":"Welche Aussage über die Sandwich-Methode bei der Preisnennung ist richtig?",
  "optionen":["Der Preis steht am Anfang des Satzes.","Der Preis wird zwischen zwei Nutzenargumenten genannt.","Der Preis wird nur auf Nachfrage genannt.","Der Preis wird zweimal wiederholt.","Der Preis wird am Ende ohne Argument genannt."],
  "koeder":{"A":1,"B":5,"C":4,"D":3}},
 {"id":"d3","nr":3,"typ":"num","pt":2,"quelle":"Beispiel","einheit":"€","text":"Eine Winterjacke kostet 149,90 €. Sie gewähren dem Kunden 10 % Preisnachlass. Berechnen Sie, wie viel Euro der Kunde zahlt (auf Cent genau)!",
  "uebersetzung":{"es":{"text":"Una chaqueta de invierno cuesta 149,90 €. Concede al cliente un 10 % de descuento. Calcule cuántos euros paga el cliente (al céntimo)."}}},
 {"id":"d4","nr":4,"typ":"num","pt":2,"quelle":"Beispiel","einheit":"%","text":"Ein Pullover wird von 59,00 € auf 47,20 € herabgesetzt. Berechnen Sie den Preisnachlass in Prozent!"},
 {"id":"d5","nr":5,"typ":"zuordnung","pt":2,"quelle":"Beispiel","text":"Ordnen Sie jede Äußerung der passenden Phase des Verkaufsgesprächs zu!",
  "items":["„Soll ich Ihnen die Jacke einpacken?“","„Für welchen Anlass suchen Sie die Jacke?“","„Fühlen Sie mal, wie weich der Stoff ist.“","„Sie zahlen für die Jacke 149,90 €.“"],
  "optionen":["Bedarfsermittlung","Warenvorlage","Preisnennung","Kaufabschluss"],
  "uebersetzung":{"es":{"text":"Asigne cada frase a la fase correcta de la conversación de venta.","items":["«¿Se la envuelvo?»","«¿Para qué ocasión busca la chaqueta?»","«Toque qué suave es la tela.»","«Usted paga 149,90 € por la chaqueta.»"],"optionen":["Determinación de necesidades","Presentación de la mercancía","Mención del precio","Cierre de la venta"]}}},
 {"id":"bonus","nr":6,"typ":"text","pt":2,"quelle":"Für Profis (Bonus)","text":"Für Profis: Nennen Sie dem Kunden den Preis der Jacke (149,90 €) nach der Sandwich-Methode, wörtlich in ein bis zwei Sätzen.","optionen":[]}
]$json$::jsonb,
$json${"d1":[1],"d2":[2],"d3":{"wert":134.91,"tol":0.01},"d4":{"wert":20,"tol":0.1},"d5":{"1":4,"2":1,"3":2,"4":3}}$json$::jsonb)
on conflict (id) do update set titel = excluded.titel, untertitel = excluded.untertitel, minuten = excluded.minuten,
  fragen = excluded.fragen, schluessel = excluded.schluessel;
