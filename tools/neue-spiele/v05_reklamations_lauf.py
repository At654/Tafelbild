from _h import V
v = V("Lagerlauf.html", "LF10_M3-5_Reklamations-Lauf.html")
v.rep("<title>Lagerlauf (Brettspiel)</title>", "<title>Reklamations-Lauf – LF 10 Reklamation und Umtausch</title>")
v.rep("NSP.kopf('📦 Lagerlauf','LF 7 · LF 8 · Fachlager');", "NSP.kopf('📬 Reklamations-Lauf','LF 10 · Module 3–5 · Reklamation & Umtausch');")
JS = r"""BRETT.init({
 titel:'📬 Reklamations-Lauf',intro:'Ein Kunde kommt mit einer Beschwerde. Zieht durch Annahme, Prüfung und Lösung – und löst jeden Fall rechtssicher und freundlich!',einheit:'P.',
 langLaenge:[24,40],
 zonen:[{ab:0,name:'👂 Beschwerde annehmen',farbe:'#fde68a'},{ab:.34,name:'🔎 Fall prüfen',farbe:'#bfdbfe'},{ab:.67,name:'🤝 Lösung finden',farbe:'#bbf7d0'}],
 kat:{g:{ic:'🗣️',n:'Gespräch mit dem Kunden'},m:{ic:'🔧',n:'Mängel & Gewährleistung'},k:{ic:'🎁',n:'Kulanz & Umtausch'},r:{ic:'⚖️',n:'Rechte & Fristen'}},
 regeln:['Jedes Team hat eine Figur. Wer dran ist, würfelt 🎲 und zieht so viele Felder vor.','Landet ihr auf einem Fragefeld, gibt es eine Frage mit Antworten. <b>Richtig: +2 Punkte und ein Feld extra.</b> Falsch: keine Punkte – die richtige Antwort wird erklärt.','⚡ Ereignisfelder: Vor- oder Zurückziehen, Pause, Punkte oder Risiko-Aufgabe (richtig +4, falsch −2).','Wer ins Ziel 🏁 kommt, bekommt Bonuspunkte (5 · 3 · 2 · 1). Das Spiel endet, wenn alle im Ziel sind.','Wer die meisten Punkte hat, gewinnt – nicht nur, wer zuerst ankommt!','Beratet im Team, bevor ihr antwortet. Gespielt wird auf einem Gerät reihum.'],
 fragen:{
 g:[
  q('Ein Kunde ist wütend und laut. Was tust du zuerst?',['Ruhig bleiben, zuhören und ausreden lassen','Genauso laut antworten','Ihn bitten, den Laden zu verlassen'],'Ein verärgerter Kunde will zuerst gehört werden. Ruhe und aktives Zuhören beruhigen die Lage.'),
  q('Welcher Satz ist eine gute Reaktion auf eine Beschwerde?',['„Das tut mir leid, ich kümmere mich darum.“','„Das ist nicht mein Problem.“','„Sie haben bestimmt falsch bedient.“'],'Verständnis zeigen und Hilfe zusagen: So fühlt sich der Kunde ernst genommen.'),
  q('Warum sollte man bei einer Beschwerde nachfragen?',['Um das Problem genau zu verstehen','Um Zeit zu schinden','Um den Kunden zu verunsichern'],'Gezielte Fragen klären: Was ist passiert? Wann gekauft? Was wünscht der Kunde?'),
  q('Der Kunde schimpft über die Firma. Was bedeutet „nicht persönlich nehmen“?',['Der Ärger gilt dem Problem, nicht dir als Person','Du darfst nicht antworten','Du sollst lächeln und nichts tun'],'Die Wut richtet sich meist gegen die Situation. Wer sachlich bleibt, löst das Problem schneller.'),
  q('Was ist am Ende einer Reklamation wichtig?',['Prüfen, ob der Kunde mit der Lösung zufrieden ist','Möglichst schnell die Kasse schließen','Den Kunden bitten, nicht wiederzukommen'],'Zufriedene Kunden kommen wieder. Nachfragen zeigt Interesse.'),
  q('Was gehört in die Dokumentation einer Reklamation?',['Datum, Ware, Mangel, Wunsch des Kunden, Lösung','Nur der Name des Verkäufers','Die Lieblingsfarbe des Kunden'],'Eine Notiz hilft bei Rückfragen und beim Lieferanten.')],
 m:[
  q('Was ist ein Sachmangel?',['Die Ware weicht von der vereinbarten oder üblichen Beschaffenheit ab','Die Ware gefällt dem Kunden nicht','Die Ware ist teurer als gedacht'],'Ein Sachmangel liegt vor, wenn die Ware nicht so ist wie vereinbart oder wie bei solchen Waren üblich.'),
  q('Wie lange gilt die gesetzliche Gewährleistung bei neuen Waren?',['2 Jahre','6 Monate','10 Jahre'],'Bei neuen Sachen beträgt die Verjährungsfrist für Mängelansprüche 2 Jahre ab Übergabe.'),
  q('Was ist die Gewährleistung?',['Gesetzliche Haftung des Verkäufers für Mängel','Freiwillige Zusage des Herstellers','Eine Versicherung des Kunden'],'Gewährleistung ist gesetzlich: Der Verkäufer haftet gegenüber dem Kunden für Mängel, die schon beim Kauf da waren.'),
  q('Was darf der Kunde bei einem Mangel zuerst verlangen?',['Nacherfüllung (Reparatur oder Ersatz)','Sofort sein Geld zurück','Schadensersatz in doppelter Höhe'],'Vorrang hat die Nacherfüllung. Erst wenn sie scheitert, kommen Rücktritt oder Minderung in Frage.'),
  q('Nacherfüllung ist zweimal gescheitert. Was kann der Kunde jetzt?',['Vom Kauf zurücktreten oder den Preis mindern','Nur weiter warten','Nichts mehr'],'Nach gescheiterter Nacherfüllung kann der Kunde zurücktreten (Geld zurück) oder mindern (Preisnachlass).'),
  q('Was bedeutet Minderung?',['Der Kunde behält die Ware und bekommt einen Teil des Preises zurück','Der Kunde gibt die Ware zurück','Der Verkäufer repariert kostenlos'],'Bei der Minderung wird der Kaufpreis wegen des Mangels herabgesetzt.'),
  q('Was versteht man unter einem offenen Mangel?',['Einen sofort erkennbaren Mangel, z. B. einen Riss','Einen erst später sichtbaren Mangel','Einen Mangel bei Werbung'],'Offene Mängel sieht man sofort. Versteckte Mängel zeigen sich erst später.')],
 k:[
  q('Was bedeutet Kulanz?',['Der Betrieb hilft freiwillig, obwohl er rechtlich nicht müsste','Der Betrieb muss immer erstatten','Der Kunde zahlt extra'],'Kulanz ist ein freiwilliges Entgegenkommen, um Kunden zufrieden zu halten.'),
  q('Ein Kunde möchte einen Pullover umtauschen, weil er ihm nicht gefällt. Muss das Geschäft das tun?',['Nein, es gibt kein gesetzliches Umtauschrecht – oft aber freiwillig','Ja, immer innerhalb von 14 Tagen','Ja, innerhalb von 2 Jahren'],'Im Laden gibt es bei mangelfreier Ware kein gesetzliches Umtauschrecht. Viele Geschäfte tauschen aus Kulanz um.'),
  q('Welche Lösung ist bei Umtausch aus Kulanz üblich, wenn kein Bon da ist?',['Ein Warengutschein','Bargeld in doppelter Höhe','Kein Gespräch mehr'],'Ohne Bon gibt es oft nur einen Gutschein, weil der Kaufbeleg fehlt.'),
  q('Warum sind Kulanzlösungen für das Geschäft sinnvoll?',['Sie erhalten die Kundenbindung','Sie sind gesetzlich Pflicht','Sie bringen mehr Gewinn pro Artikel'],'Zufriedene Kunden kaufen wieder und empfehlen den Laden weiter.'),
  q('Ein Kunde kommt mit getragener Ware und will Geld zurück. Was ist richtig?',['Höflich ablehnen oder auf Kulanzregeln verweisen','Sofort das Geld auszahlen','Die Ware verkaufen'],'Getragene, nicht mangelhafte Ware muss nicht zurückgenommen werden. Freundlich bleiben und Lösungen anbieten.'),
  q('Was ist eine gute Zusatzlösung bei Kulanzumtausch?',['Tausch gegen gleichwertige Ware oder Gutschein','Kunden beschimpfen','Preis verdoppeln'],'Gutschein oder Tausch gegen anderen Artikel halten den Kunden im Geschäft.')],
 r:[
  q('Wofür braucht man den Kassenbon bei einer Reklamation?',['Als Nachweis für Kaufdatum und Kaufpreis','Als Garantiekarte','Als Pflicht für jeden Umtausch'],'Der Bon ist der einfachste Nachweis, aber auch andere Belege (Kontoauszug, Zeugen) sind möglich.'),
  q('Wie lange gilt bei neuer Ware die Beweislastumkehr zugunsten des Kunden?',['12 Monate','2 Wochen','5 Jahre'],'In den ersten 12 Monaten wird vermutet, dass der Mangel schon beim Kauf da war. Der Verkäufer muss das Gegenteil beweisen.'),
  q('Was ist der Unterschied zwischen Garantie und Gewährleistung?',['Garantie ist freiwillig (Hersteller), Gewährleistung ist gesetzlich','Beides ist dasselbe','Garantie ist gesetzlich, Gewährleistung freiwillig'],'Die Garantie gibt der Hersteller oder Händler freiwillig. Die Gewährleistung gilt immer per Gesetz.'),
  q('Ein Kunde bestellt online. Wie lange hat er in der Regel ein Widerrufsrecht?',['14 Tage','6 Monate','Gar keins'],'Bei Fernabsatzverträgen (Internet, Telefon) kann man innerhalb von 14 Tagen ohne Begründung widerrufen.'),
  q('Gilt das 14-Tage-Widerrufsrecht auch im Ladengeschäft?',['Nein, nur bei Fernabsatz (z. B. Onlinekauf)','Ja, immer','Nur bei Elektrogeräten'],'Im Laden kann man nicht widerrufen. Hier gelten nur Gewährleistung und freiwillige Kulanz.'),
  q('Die Ware ist am zweiten Tag defekt. Wer trägt die Kosten der Nacherfüllung?',['Der Verkäufer','Der Kunde','Der Hersteller allein'],'Bei berechtigten Mängeln trägt der Verkäufer die Kosten für Reparatur, Ersatz und Transport.')]},
 ereignisse:[
  {t:'Der Kunde war nur kurz sauer – schnell geklärt!',fx:'move',v:2},{t:'Es ist Samstag, die Schlange an der Kasse ist lang.',fx:'move',v:-2},
  {t:'Kassenbon verloren – erst die Daten suchen!',fx:'skip',v:1},{t:'Eine Kollegin hilft bei der Prüfung.',fx:'move',v:2},
  {t:'Die Beschwerde war berechtigt und sofort bearbeitet. Top Service!',fx:'pts',v:2},{t:'Falsch notiert – Rückfrage nötig.',fx:'pts',v:-1},
  {t:'Der Kunde lobt eure freundliche Art.',fx:'pts',v:1},{t:'Du darfst noch einmal würfeln – Lösung gefunden.',fx:'again'},
  {t:'Der Chef gibt dir eine Zusatzaufgabe: Reklamationsbericht. Wagst du die Risiko-Frage?',fx:'risk'},{t:'Lieferant antwortet nicht – Nachfassen!',fx:'move',v:-3},
  {t:'Perfekt dokumentierter Fall!',fx:'pts',v:1},{t:'Warten auf Rückruf – Pause.',fx:'skip',v:1}]
});
</script></body></html>
"""
v.span("BRETT.init({", "ZZZ_END" if False else "</script></body></html>", JS.replace("</script></body></html>\n",""))
v.save()
