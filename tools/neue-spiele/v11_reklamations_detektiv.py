from _h import V
import json, re
v = V("Raetsel-Regal.html", "LF10_M4-5_Reklamations-Detektiv.html")
v.s = re.sub(r"<title>[^<]*</title>", "<title>Reklamations-Detektiv – LF 10 Reklamation und Umtausch</title>", v.s, count=1)
v.rep("NSP.kopf('🕵️ Rätsel-Regal','LF 7 · LF 8 · LF 3 · Teamspiel');", "NSP.kopf('🕵️ Reklamations-Detektiv','LF 10 · Module 4–5 · Reklamation & Umtausch');")
v.rep("NSP.hilfe('Rätsel-Regal',REGELN)", "NSP.hilfe('Reklamations-Detektiv',REGELN)")
v.rep("titel:'🕵️ Rätsel-Regal',intro:'Jede Person hat geheime Belege. Nur wer redet und kombiniert, löst den Fall!'", "titel:'🕵️ Reklamations-Detektiv',intro:'Ein Kunde reklamiert. Jede Person hat geheime Belege. Nur wer redet und kombiniert, löst den Fall richtig!'")
mc=lambda q,o,need,e:{"q":q,"t":"mc","o":o,"a":0,"need":need,"e":e}
nm=lambda q,a,unit,need,e:{"q":q,"t":"num","a":a,"unit":unit,"need":need,"e":e}
F=[
{"id":"kopfhoerer","icon":"🎧","titel":"Die stummen Kopfhörer","lf":"LF 10 · Gewährleistung","story":"Ein Kunde kommt mit Kopfhörern in den Laden: Auf dem linken Ohr ist kein Ton mehr. Findet heraus, welche Rechte er hat – und wer was beweisen muss!",
 "clues":[
 {"k":"A","t":"Kassenbon","h":"Kopfhörer „SoundMax“: 79,90 €<br>Kaufdatum: <b>14. Mai</b>"},
 {"k":"B","t":"Aussage des Kunden","h":"„Seit gestern, dem <b>14. Oktober</b>, hört man links nichts mehr. Ich habe sie nie fallen lassen.“"},
 {"k":"C","t":"Prüfbericht der Werkstatt","h":"Ursache: schlechte Lötstelle im linken Lautsprecher (Produktionsfehler).<br>Keine Spuren von äußerer Gewalt oder Wasser."},
 {"k":"D","t":"Hausregel des Geschäfts","h":"Bei berechtigten Mängeln bieten wir zunächst <b>Reparatur oder Ersatzgerät</b> an. Erst wenn das scheitert, sind Rücktritt oder Minderung möglich."}],
 "fr":[
 nm("Wie viele Monate liegen zwischen Kauf und Mangel?",5,"Monate","A und B","14. Mai bis 14. Oktober = 5 Monate."),
 mc("Wer muss beweisen, dass der Mangel schon beim Kauf da war oder nicht?",["Der Verkäufer muss beweisen, dass er noch nicht da war (Beweislastumkehr)","Der Kunde muss alles beweisen","Der Hersteller allein","Niemand muss etwas beweisen"],"A und B","In den ersten 12 Monaten wird vermutet, dass der Mangel schon beim Kauf da war (Beweislastumkehr). Der Verkäufer muss das Gegenteil beweisen."),
 mc("Um welche Art von Mangel handelt es sich?",["Sachmangel (Produktionsfehler)","Rechtsmangel","Montagemangel","Falschlieferung"],"C","Die Ware hat nicht die übliche Beschaffenheit – ein Sachmangel."),
 nm("Wie viele Monate Gewährleistung (2 Jahre) bleiben dem Kunden noch?",19,"Monate","A und B","24 Monate − 5 Monate = 19 Monate."),
 mc("Was darf der Kunde zuerst verlangen?",["Nacherfüllung: Reparatur oder Ersatz","Sofort sein Geld zurück","Schadensersatz in doppelter Höhe","Einen Gutschein"],"D","Der Vorrang gehört der Nacherfüllung. Erst wenn sie scheitert, kommen Rücktritt oder Minderung in Frage.")]},
{"id":"pullover","icon":"🧶","titel":"Der Pullover, der nicht gefällt","lf":"LF 10 · Kulanz und Umtausch","story":"Eine Kundin möchte einen Pullover zurückgeben, weil er ihr nicht mehr gefällt. Der Pullover ist nicht kaputt. Was ist hier möglich?",
 "clues":[
 {"k":"A","t":"Kassenbon","h":"Pullover „Nordlicht“: 39,90 €<br>Gekauft <b>vor 12 Tagen</b>."},
 {"k":"B","t":"Hausregel Kulanzumtausch","h":"Umtausch innerhalb von <b>14 Tagen</b> gegen andere Ware, wenn die Ware ungetragen und mit Etikett ist und der Bon vorliegt.<br>Ohne Kassenbon nur ein <b>Warengutschein</b>."},
 {"k":"C","t":"Zustand der Ware","h":"Ungetragen, Etikett dran, Original-Verpackung."},
 {"k":"D","t":"Wunsch der Kundin","h":"„Ich möchte stattdessen den Pullover „Eisblau“ für <b>49,90 €</b> nehmen.“"}],
 "fr":[
 mc("Hat die Kundin ein gesetzliches Recht auf Umtausch?",["Nein – bei mangelfreier Ware gibt es nur Kulanz","Ja, immer innerhalb von 14 Tagen","Ja, innerhalb von 2 Jahren","Ja, aber nur mit Gutschein"],"A und C","Im Laden gibt es bei mangelfreier Ware kein gesetzliches Umtauschrecht. Ein Umtausch ist eine freiwillige Kulanzleistung."),
 nm("Wie viele Tage bleiben der Kundin noch für den Kulanzumtausch?",2,"Tage","A und B","14 − 12 = 2 Tage."),
 mc("Erfüllt die Kundin die Bedingungen der Hausregel?",["Ja – Bon, Etikett und Frist passen","Nein – die Frist ist abgelaufen","Nein – der Pullover ist benutzt","Nein – es fehlt der Bon"],"A, B und C","Bon vorhanden, ungetragen, Etikett dran und innerhalb von 14 Tagen: alles erfüllt."),
 nm("Wie viel muss die Kundin zuzahlen?",10,"€","A und D","49,90 € − 39,90 € = 10,00 €."),
 mc("Was bekäme die Kundin, wenn sie den Bon nicht mehr hätte?",["Einen Warengutschein","Bargeld","Gar nichts, auch keinen Gutschein","Einen neuen Pullover gratis"],"B","Ohne Kaufbeleg gibt es nach der Hausregel nur einen Warengutschein.")]},
{"id":"toaster","icon":"🍞","titel":"Der zerkratzte Toaster","lf":"LF 10 · Minderung","story":"Ein Toaster hat einen deutlichen Kratzer im Gehäuse. Er funktioniert einwandfrei. Der Kunde will ihn behalten, aber weniger zahlen. Was ist angemessen?",
 "clues":[
 {"k":"A","t":"Kassenbon","h":"Toaster „Brotfix“: <b>40,00 €</b> (brutto).<br>Gekauft vor 3 Wochen."},
 {"k":"B","t":"Aussage des Kunden","h":"„Der Kratzer war schon in der Verpackung. Der Toaster funktioniert gut, ich möchte ihn behalten, wenn der Preis sinkt.“"},
 {"k":"C","t":"Entscheidung der Filialleiterin","h":"Bei geringen optischen Mängeln gewähren wir <b>15 % Preisminderung</b>."},
 {"k":"D","t":"Prüfung der Ware","h":"Kratzer ist tief, Funktion und Sicherheit sind in Ordnung. Zubehör ist vollständig."}],
 "fr":[
 mc("Welches Recht übt der Kunde hier aus?",["Minderung (Preisnachlass bei behaltener Ware)","Rücktritt vom Vertrag","Anfechtung","Widerruf"],"B","Wer die mangelhafte Ware behält und weniger zahlen will, verlangt Minderung."),
 nm("Wie hoch ist die Minderung in Euro (15 % von 40,00 €)?",6,"€","A und C","40,00 € · 0,15 = 6,00 €."),
 nm("Wie viel hat der Kunde nach der Minderung insgesamt bezahlt?",34,"€","A und C","40,00 € − 6,00 € = 34,00 €."),
 mc("Warum ist Rücktritt hier nicht angemessen?",["Der Mangel ist gering und der Kunde will die Ware behalten","Weil der Kunde zu spät ist","Weil Rücktritt immer verboten ist","Weil der Toaster zu billig ist"],"B und D","Die Funktion ist in Ordnung und der Kunde will den Toaster behalten – die Minderung ist die angemessene Lösung."),
 mc("Was gehört noch zu einer sauberen Reklamationsabwicklung?",["Reklamation mit Datum, Mangel und Lösung dokumentieren","Den Kunden nicht informieren","Den Kassenbon einbehalten und nichts notieren","Den Toaster zurück ins Regal stellen"],"A bis D","Eine kurze Dokumentation schützt Kunden und Geschäft bei Rückfragen.")]}]
v.span("var FAELLE=[", "var app=document.getElementById('app'),G;", "var FAELLE="+json.dumps(F,ensure_ascii=False,indent=0)+";\n")
v.rep("def:'pesto'","def:'kopfhoerer'")
v.save()
