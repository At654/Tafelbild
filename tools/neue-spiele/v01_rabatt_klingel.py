import pathlib
from _h import V, sprachhilfe_regeln
v = V("basis/Kassen-Klingel.html", "LF3_M15_Rabatt-Klingel.html")
v.rep("<title>Kassen-Klingel (wie Halli Galli)</title>", "<title>Rabatt-Klingel – LF 3 Modul 15</title>")
v.rep("NSP.kopf('🔔 Kassen-Klingel','LF 3 · Kasse · Mathe Rechnen mit Geld');", "NSP.kopf('🏷️ Rabatt-Klingel','LF 3 · Modul 15 · Rabatt, Skonto, Prozent');")
v.rep("NSP.hilfe('Kassen-Klingel',REGELN)", "NSP.hilfe('Rabatt-Klingel',REGELN)")
v.span("var REGELN=[", "document.getElementById('hrg')", """var REGELN=['Reihum wird für jeden Spieler eine <b>Rabatt-Karte</b> aufgedeckt, z. B. „10 % von 50 €“. <b>Rechne den Rabatt im Kopf aus</b>! Sichtbar ist die oberste Karte jedes Spielers (bei 2 Spielern die obersten zwei).',
 'Ergeben alle <b>Rabatt-Beträge zusammen genau den Zielbetrag</b>, klingelst du <b>so schnell wie möglich</b> 🔔.',
 'Richtig geklingelt: Du bekommst <b>alle sichtbaren Karten</b> als Punkte.',
 'Falsch geklingelt: <b>−2 Punkte</b> und deine Klingel ist 3 Sekunden gesperrt.',
 'Nach 40 Karten ist das Spiel aus. Nach jedem Treffer siehst du die Rechnung: „10 % von 50 € = 5,00 €“.',
 'Tipp: 10 % = durch 10 teilen · 50 % = halbieren · 25 % = zweimal halbieren · 20 % = durch 5 teilen · 5 % = die Hälfte von 10 %.',
 'Tastatur: Spieler 1 = <b>A</b>, 2 = <b>F</b>, 3 = <b>J</b>, 4 = <b>L</b>.'];
""")
v.rep("var LAB=null;", """var LAB={
 100:['10 % von 10 €','5 % von 20 €','50 % von 2 €','20 % von 5 €','1 % von 100 €','25 % von 4 €'],
 200:['10 % von 20 €','20 % von 10 €','25 % von 8 €','50 % von 4 €','5 % von 40 €','2 % von 100 €'],
 300:['10 % von 30 €','20 % von 15 €','5 % von 60 €','50 % von 6 €','25 % von 12 €','15 % von 20 €'],
 500:['10 % von 50 €','25 % von 20 €','50 % von 10 €','20 % von 25 €','5 % von 100 €','2 % von 250 €'],
 1000:['10 % von 100 €','25 % von 40 €','50 % von 20 €','20 % von 50 €','5 % von 200 €','40 % von 25 €'],
 1500:['10 % von 150 €','25 % von 60 €','50 % von 30 €','30 % von 50 €','20 % von 75 €','15 % von 100 €'],
 2500:['10 % von 250 €','25 % von 100 €','50 % von 50 €','5 % von 500 €','20 % von 125 €']};""")
v.rep("var SETS={1000:[50,100,200,500],2000:[100,200,500,1000],5000:[200,500,1000,2000]};", "var SETS={1000:[100,200,300,500],2000:[200,300,500,1000],5000:[500,1000,1500,2500]};")
v.rep("NSP.setup(app,{titel:'🔔 Kassen-Klingel',intro:'Wie bei Halli Galli – nur mit Geld! Klingle, sobald das Geld auf dem Tisch genau den Zielbetrag ergibt.'",
      "NSP.setup(app,{titel:'🏷️ Rabatt-Klingel',intro:'Wie bei Halli Galli – nur mit Prozentrechnung! Klingle, sobald die Rabatte auf dem Tisch zusammen genau den Zielbetrag ergeben.'")
v.rep("label:'Zielbetrag',def:1000,werte:[[1000,'10 €'],[2000,'20 €'],[5000,'50 €']]", "label:'Zielbetrag (Summe der Rabatte)',def:1000,werte:[[1000,'10 €'],[2000,'20 €'],[5000,'50 €']]")
v.rep("Ziel: genau '+NSP.eur(G.ziel)+' auf dem Tisch</div>","Ziel: alle Rabatte zusammen genau '+NSP.eur(G.ziel)+'</div>")
exec(open(pathlib.Path(__file__).parent/"tr"/"klingel_tr.py",encoding="utf-8").read())
sprachhilfe_regeln(v, RAB, ["vi","ar","tr"], RAB_Z, "Ziel: alle Rabatte zusammen genau '+NSP.eur(G.ziel)+'</div>")
v.save()
