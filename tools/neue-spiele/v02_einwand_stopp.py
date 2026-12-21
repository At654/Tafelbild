from _h import V
v = V("basis/Stopp-Kundenfehler.html", "LF2_M11_Einwand-Stopp.html")
v.rep("<title>Stopp, Kundenfehler! (wie Halli Galli)</title>", "<title>Einwand-Stopp – LF 2 Modul 11</title>")
v.rep("NSP.kopf('🛑 Stopp, Kundenfehler!','LF 2 · Verkaufsgespräch');", "NSP.kopf('🛑 Einwand-Stopp','LF 2 · Modul 11 · Kundeneinwände');")
v.rep("NSP.hilfe('Stopp, Kundenfehler!',REGELN)", "NSP.hilfe('Einwand-Stopp',REGELN)")
v.rep("'Auf dem Bildschirm steht ein <b>Satz aus einem Verkaufsgespräch</b>. Lies mit!'", "'Auf dem Bildschirm steht ein <b>Kundeneinwand und die Antwort des Verkäufers</b>. Lies mit!'")
v.rep("so sollte eine Verkäuferin / ein Verkäufer <u>nicht</u> sprechen oder handeln", "so sollte eine Verkäuferin / ein Verkäufer auf den Einwand <u>nicht</u> reagieren")
v.rep("NSP.setup(app,{titel:'🛑 Stopp, Kundenfehler!',intro:'Klingle, wenn im Verkaufsgespräch ein <b>Fehler</b> steckt – aber nur dann!'", "NSP.setup(app,{titel:'🛑 Einwand-Stopp',intro:'Ein Kunde hat einen Einwand. Klingle, wenn die <b>Antwort des Verkäufers falsch</b> ist – aber nur dann!'")
S = [
 ["Preis-Einwand","Kunde: „Das ist mir zu teuer.“ Verkäufer: „Dann kaufen Sie es halt woanders.“",1,"Ein Einwand ist oft eine Frage in Verkleidung. Kunden nie wegschicken, sondern Verständnis zeigen und den Nutzen erklären.","„Ich verstehe, der Preis ist Ihnen wichtig. Darf ich zeigen, was im Preis alles enthalten ist?“"],
 ["Preis-Einwand","Kunde: „Das ist mir zu teuer.“ Verkäufer: „Ich verstehe, der Preis ist Ihnen wichtig. Dafür hält das Gerät viele Jahre und hat 3 Jahre Garantie.“",0,"Verständnis zeigen und dann ein Nutzenargument nennen – so wird ein Preis-Einwand behandelt.",""],
 ["Preis-Einwand","Kunde: „Das ist mir zu teuer.“ Verkäufer: „Okay, ich gebe Ihnen sofort 50 % Rabatt!“",1,"Wer sofort den Preis senkt, entwertet die Ware und verschenkt Gewinn. Erst Nutzen zeigen, dann Alternativen oder Zugaben anbieten.","„Ich zeige Ihnen ein Modell mit etwas weniger Ausstattung, das besser zu Ihrem Preisrahmen passt.“"],
 ["Preis-Einwand","Verkäufer: „Wenn Sie den Preis auf die Nutzungsdauer verteilen, kostet es nur etwa 20 Cent pro Tag.“",0,"Den Preis auf die Nutzungsdauer verteilen (Zerlegungsmethode) lässt ihn kleiner wirken – das ist erlaubt und ehrlich, solange die Rechnung stimmt.",""],
 ["Konkurrenz-Einwand","Kunde: „Woanders ist es billiger.“ Verkäufer: „Dann gehen Sie doch dahin.“",1,"Nicht beleidigt reagieren. Verständnis zeigen und eigene Stärken nennen (Beratung, Service, Garantie).","„Gut, dass Sie vergleichen! Bei uns bekommen Sie zusätzlich persönliche Beratung und Lieferung.“"],
 ["Konkurrenz-Einwand","Kunde: „Woanders ist es billiger.“ Verkäufer: „Gut, dass Sie vergleichen! Bei uns bekommen Sie zusätzlich Beratung und Lieferung.“",0,"Der Einwand wird ernst genommen und mit eigenen Vorteilen beantwortet.",""],
 ["Zeit-Einwand","Kunde: „Ich überlege es mir noch.“ Verkäufer: „Das Angebot gibt es nur heute, entscheiden Sie sofort!“",1,"Druck wirkt unseriös. Außerdem ist die Aussage nur dann erlaubt, wenn sie stimmt. Besser nachfragen, was noch offen ist.","„Natürlich. Darf ich fragen, was noch offen ist? Ich lege es Ihnen gern bis morgen zurück.“"],
 ["Zeit-Einwand","Kunde: „Ich überlege es mir noch.“ Verkäufer: „Natürlich. Darf ich fragen, was noch offen ist? Ich lege es Ihnen gern bis morgen zurück.“",0,"Nachfragen findet den wahren Grund und bietet eine Lösung an – ohne Druck.",""],
 ["Zeit-Einwand","Kunde: „Ich brauche es nicht sofort.“ Verkäufer: „Dann kommen Sie halt wieder, wenn es weg ist.“",1,"Drohungen und Spott schrecken Kunden ab. Besser Vorteile des Kaufs jetzt nennen und eine Reservierung anbieten.","„Gern. Wenn Sie möchten, reserviere ich es Ihnen zwei Tage.“"],
 ["Entscheidungs-Einwand","Kunde: „Ich muss erst meine Frau fragen.“ Verkäufer: „Das ist doch Quatsch, entscheiden Sie selbst.“",1,"Respektlos. Der Kunde darf andere einbeziehen. Man kann Hilfe anbieten (Foto, Prospekt, Reservierung).","„Gern! Soll ich Ihnen ein Foto und die Daten mitgeben? Ich lege es bis morgen zurück.“"],
 ["Geschmack-Einwand","Kunde: „Das gefällt mir nicht so.“ Verkäufer: „Doch, das ist doch total schön!“",1,"Dem Kunden nicht widersprechen. Nachfragen, was nicht gefällt, und Alternativen zeigen.","„Was genau gefällt Ihnen nicht? Dann suche ich passende Modelle heraus.“"],
 ["Geschmack-Einwand","Kunde: „Die Farbe ist mir zu dunkel.“ Verkäufer: „Was genau stört Sie an der Farbe? Dann suche ich passende Alternativen heraus.“",0,"Nachfragen und Alternativen anbieten – genau richtig.",""],
 ["Geschmack-Einwand","Kunde: „Die Farbe ist mir zu dunkel.“ Verkäufer: „Da kann man nichts machen.“",1,"Ohne Alternative bleibt der Kunde unzufrieden. Prüfen, ob andere Farben oder Modelle lieferbar sind.","„Wir haben das Modell auch in Hellgrau – darf ich es Ihnen holen?“"],
 ["Technik-Einwand","Kunde: „Das Gerät ist mir zu kompliziert.“ Verkäufer: „Das ist ganz einfach, das verstehen sogar Sie.“",1,"Herablassend! Kunden dürfen sich nie dumm fühlen. Einfach erklären und zeigen.","„Das kann ich gut verstehen. Ich zeige Ihnen die drei wichtigsten Tasten – mehr brauchen Sie nicht.“"],
 ["Technik-Einwand","Kunde: „Das ist mir zu kompliziert.“ Verkäufer: „Das kann ich gut verstehen. Ich zeige Ihnen die drei wichtigsten Tasten – mehr brauchen Sie nicht.“",0,"Verständnis zeigen und Komplexität verringern – das beruhigt den Kunden.",""],
 ["Marken-Einwand","Kunde: „Ich habe schlechte Erfahrungen mit der Marke gemacht.“ Verkäufer: „Das kann gar nicht sein.“",1,"Den Kunden nicht Lügen strafen. Nachfragen, was passiert ist, und eine Lösung anbieten.","„Das tut mir leid. Was ist passiert? Dann zeige ich Ihnen ein Modell, das besser zu Ihren Wünschen passt.“"],
 ["Marken-Einwand","Kunde: „Ich habe schlechte Erfahrungen mit der Marke gemacht.“ Verkäufer: „Das tut mir leid. Was ist passiert? Dann zeige ich Ihnen ein Modell, das besser zu Ihren Wünschen passt.“",0,"Verständnis, Nachfrage und eine Alternative – professionell.",""],
 ["Qualitäts-Einwand","Kunde: „Das ist ja nur Plastik!“ Verkäufer: „Genau, ist ja auch billig.“",1,"Nicht die eigene Ware schlechtreden. Sachlich die Eigenschaften und den Nutzen erklären.","„Der Kunststoff ist besonders leicht und bruchfest – das ist ideal für den Alltag.“"],
 ["Lautstärke-Einwand","Kunde: „Das ist mir zu laut.“ Verkäufer: „Ja, aber das hört man doch kaum!“",1,"„Ja, aber …“ klingt wie Widerspruch. Erst Verständnis zeigen, dann eine Lösung vorstellen.","„Ruhe ist Ihnen wichtig, verstehe ich gut. Unser Flüstermodell ist besonders leise – hören Sie mal.“"],
 ["Lautstärke-Einwand","Kunde: „Das ist mir zu laut.“ Verkäufer: „Ruhe ist Ihnen wichtig, verstehe ich gut. Dieses Modell ist besonders leise – hören Sie mal.“",0,"Verständnis, dann eine konkrete Lösung zum Ausprobieren.",""],
 ["Unsicherheit","Kunde: „Ich bin nicht sicher, ob es passt.“ Der Verkäufer geht wortlos weg.",1,"Den Kunden mit seiner Unsicherheit allein zu lassen, verspielt den Kauf. Anprobe oder Ausprobieren anbieten.","„Probieren Sie es gern an. Wenn es nicht passt, finden wir bestimmt eine Lösung.“"],
 ["Unsicherheit","Kunde: „Ich bin nicht sicher, ob es passt.“ Verkäufer: „Probieren Sie es gern an. Und falls es doch nicht passt, tauschen wir es mit dem Bon gern um.“",0,"Ausprobieren anbieten und Sicherheit geben (Umtausch aus Kulanz) – nimmt dem Kunden die Angst.",""],
]
import json
v.span("var S=[", "var app=document.getElementById('app'),G;", "var S="+json.dumps(S, ensure_ascii=False, indent=0)+";\n")
import sys, pathlib
from _h import sprachhilfe_stopp
_T = pathlib.Path(__file__).parent / "tr"
exec(open(_T/"einwand_tr.py",encoding="utf-8").read())
exec(open(_T/"stopp_rules.py",encoding="utf-8").read())
assert len(S)==len(VI)==len(AR)==len(TRK)==22
RE = {k: E12[k] + R[k][2:] for k in R}
sprachhilfe_stopp(v, {"vi":VI,"ar":AR,"tr":TRK}, RE, ["vi","ar","tr"])

v.rep("was an dem Satz falsch ist.","was an der Antwort falsch ist.")
v.save()
