from _h import V
import json
v = V("Fachwort-Dobble.html", "LF7_M6-9_Lager-Dobble.html")
v.rep("<title>Fachwort-Dobble (Wer findet es zuerst?)</title>", "<title>Lager-Dobble – LF 7 Lager und Bestand</title>")
v.rep("NSP.kopf('👀 Fachwort-Dobble','Alle Lernfelder · Fachbegriffe');", "NSP.kopf('👀 Lager-Dobble','LF 7 · Module 6–9 · Lager & Bestand');")
v.rep("NSP.hilfe('Fachwort-Dobble',REGELN)", "NSP.hilfe('Lager-Dobble',REGELN)")
v.rep("titel:'👀 Fachwort-Dobble',intro:'Zwei Karten, ein gemeinsames Wort: Wer es zuerst findet, bekommt den Punkt.'", "titel:'👀 Lager-Dobble',intro:'Zwei Lager-Karten, ein gemeinsamer Fachbegriff: Wer ihn zuerst findet, bekommt den Punkt.'")
T=[
["📦","Wareneingang","Die Annahme der gelieferten Ware im Lager."],
["🔍","Warenprüfung","Beim Wareneingang prüfen: Menge, Art, Qualität und Beschädigungen."],
["📄","Lieferschein","Papier, das der Lieferant mitschickt: Was wurde geliefert, wie viel?"],
["⚠️","Mängelrüge","Schriftliche Beschwerde beim Lieferanten über mangelhafte Ware."],
["📍","Lagerort","Der feste Platz einer Ware im Lager (z. B. Regal 3, Fach B)."],
["🗂️","Lagerfachkarte","Karte am Regalfach mit Zu- und Abgängen und dem aktuellen Bestand."],
["🔻","Mindestbestand","Der Vorrat, der immer da sein muss, damit man nicht ausverkauft ist."],
["🔔","Meldebestand","Bei diesem Bestand wird neu bestellt."],
["🔺","Höchstbestand","Mehr als diese Menge soll nicht gelagert werden (Lagerkosten!)."],
["🛟","Eiserner Bestand","Reserve für Notfälle, wird nur im Ausnahmefall angetastet."],
["📋","Inventur","Zählen, messen und wiegen aller Waren zu einem Stichtag."],
["🧮","Inventurdifferenz","Unterschied zwischen Buchbestand (Soll) und gezähltem Bestand (Ist)."],
["⬅️","FIFO","First in – first out: Die älteste Ware wird zuerst verkauft."],
["⏳","Mindesthaltbarkeits-datum","Bis zu diesem Datum behält Ware ihre Eigenschaften (ungeöffnet)."],
["🟫","Palette","Holzplatte zum Stapeln und Transportieren von Waren."],
["🚜","Gabelstapler","Fahrzeug zum Heben und Transportieren von Paletten."],
["🛒","Hubwagen","Handwagen zum Bewegen von Paletten über kurze Wege."],
["🔲","Gitterbox","Stapelbarer Metallbehälter für lose oder kleine Waren."],
["🏷️","Barcode","Streifencode, den der Scanner liest, um die Ware zu erkennen."],
["📡","Scanner","Lesegerät für Barcodes oder QR-Codes."],
["↩️","Retoure","Zurückgeschickte oder zurückgegebene Ware."],
["🧺","Kommissionierung","Waren für einen Auftrag aus dem Lager zusammenstellen."],
["📤","Warenausgang","Ware verlässt das Lager – Verkauf oder Auslieferung."],
["🔄","Lagerumschlag","Zeigt, wie oft der durchschnittliche Lagerbestand pro Jahr verkauft wird."],
["📆","Lagerdauer","Durchschnittliche Zeit, die Ware im Lager liegt."],
["💸","Lagerkosten","Alle Kosten durch das Lagern: Miete, Strom, Personal, Schwund."],
["📉","Schwund","Ware geht verloren durch Diebstahl, Bruch oder Verderb."],
["☣️","Gefahrgut","Gefährliche Stoffe, die besonders gekennzeichnet und gelagert werden müssen."],
["🧊","Kühllager","Lager für Ware, die kalt bleiben muss, z. B. Milch."],
["🧱","Lagerordnung","Regeln für Sauberkeit, Sicherheit und Ordnung im Lager."],
["🪜","Regalzone","Bereiche im Regal, z. B. Greifzone für schnell gesuchte Ware."]]
assert len(T)==31
for t in T: t[1]=t[1].replace("Mindesthaltbarkeits-datum","Mindesthaltbarkeitsdatum")
v.span("var T=[", "/* projektive Ebene", "var T="+json.dumps(T,ensure_ascii=False)+";\n")
v.save()
