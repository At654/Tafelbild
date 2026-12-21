from _h import V
import json
v = V("Schnaeppchenjagd.html", "LF6_M7-8_Bezugs-Auktion.html")
v.rep("<title>Schnäppchenjagd</title>", "<title>Bezugs-Auktion – LF 6 Beschaffung</title>") if "<title>Schnäppchenjagd</title>" in v.s else None
import re
v.s = re.sub(r"<title>[^<]*</title>", "<title>Bezugs-Auktion – LF 6 Bezugskosten und Bezugspreis</title>", v.s, 1)
v.rep("NSP.kopf('🔨 Schnäppchenjagd','Mathe · LF 6 Beschaffung · LF 9 Preise · Gewinn');", "NSP.kopf('🔨 Bezugs-Auktion','LF 6 · Module 7–8 · Bezugskosten & Bezugspreis');")
v.rep("NSP.hilfe('Schnäppchenjagd',REGELN)", "NSP.hilfe('Bezugs-Auktion',REGELN)")
v.rep("titel:'🔨 Schnäppchenjagd',intro:'Der Preis fällt – wer drückt zur rechten Zeit? Kaufe Warenposten so günstig, dass du Gewinn machst.'", "titel:'🔨 Bezugs-Auktion',intro:'Der Preis fällt – aber vergesst nicht die Bezugskosten (Fracht, Verpackung)! Kaufe Warenposten so, dass du Gewinn machst.'")
v.rep(" '<b>Gewinn = Umsatz − Einkaufskosten</b>, Umsatz = Menge · Absatz % · Verkaufspreis. Beispiel: 10 Stück, VK 40 €, Absatz 80 % → 8 Stück verkauft = 320 € Umsatz.',",
 " 'Zusätzlich zum Warenpreis gibt es <b>Bezugskosten</b> je Los (Fracht, Verpackung, Versicherung). Sie zahlt ihr <b>einmal pro Los</b> – egal zu welchem Preis ihr kauft. Bezugspreis = Einkaufspreis der Ware + Bezugskosten.',\n '<b>Gewinn = Umsatz − Einkaufskosten − Bezugskosten</b>, Umsatz = Menge · Absatz % · Verkaufspreis. Beispiel: 10 Stück, VK 40 €, Absatz 80 % → 8 Stück verkauft = 320 € Umsatz. Bei 20 € Bezugskosten und Einkauf zu 25 € je Stück: Gewinn = 320 − 250 − 20 = 50 €.',")
v.rep("Der <b>Break-even-Preis</b> (Einkaufspreis, bei dem der Gewinn genau 0 ist) = Verkaufspreis · Absatz %.", "Der <b>Break-even-Preis</b> (Einkaufspreis je Stück, bei dem der Gewinn genau 0 ist) = Verkaufspreis · Absatz % − Bezugskosten : Menge.")
L=[['☕','Kaffeemaschinen',10,4000,80,'Ganzjahres-Ware, solide Nachfrage. Sperrig und schwer: teure Fracht.',2000],
['🧦','Socken-Sets',50,600,90,'Beliebter Artikel, schnell verkauft. Leichter Karton, billige Fracht.',1500],
['🎄','Weihnachtsdeko',40,1000,50,'Die Saison ist fast vorbei – viel bleibt liegen. Zerbrechlich: Spezialverpackung.',2400],
['🎧','Kopfhörer',20,3000,70,'Viele Konkurrenten im Markt. Kleine Pakete, Versicherung nötig.',1000],
['🍫','Schoko-Nikoläuse',100,200,60,'Nach dem Nikolaus kaum noch gefragt. Kühltransport nötig.',2000],
['🧥','Winterjacken',15,8000,60,'Winter noch lang – aber warmes Wetter drückt die Nachfrage. Seefracht + Zoll.',3000],
['🧴','Shampoo',60,300,95,'Verbrauchsartikel mit konstanter Nachfrage. Palette per Spedition.',1200],
['🧩','Puzzles',30,1500,80,'Stabile Nachfrage, besonders vor Weihnachten. Paketdienst.',1500],
['🔋','Batterien (4er)',80,500,85,'Dauerbrenner an der Kasse. Gefahrgut-Zuschlag.',800],
['🕯️','Duftkerzen',40,800,70,'Saisonal gefragt. Zerbrechlich: Polsterverpackung.',2000]]
v.span("var LOSE=[", "var app=document.getElementById('app'),G;", "var LOSE="+json.dumps(L,ensure_ascii=False)+";\n")
v.rep("/* [Emoji, Ware, Menge, VK je Stück in Cent, Absatz %, Bemerkung] */", "/* [Emoji, Ware, Menge, VK je Stück in Cent, Absatz %, Bemerkung, Bezugskosten je Los in Cent] */")
v.rep("b:L[5]};", "b:L[5],bk:L[6]};")
v.rep("G.be=G.L.vk*G.L.ab/100;", "G.be=G.L.vk*G.L.ab/100-G.L.bk/G.L.m;")
v.rep("<div>Absatz-Prognose<b>'+G.L.ab+' %</b></div>'", "<div>Absatz-Prognose<b>'+G.L.ab+' %</b></div><div>Bezugskosten<b>'+eu(G.L.bk)+'</b>für das ganze Los</div>'")
v.rep("umsatz=verk*L.vk,ek=L.m*p,gew=umsatz-ek,box=''", "umsatz=verk*L.vk,ek=L.m*p,gew=umsatz-ek-L.bk,box=''")
v.rep("<div class=\"rw\"><b>Gewinn: '+eu(umsatz)+' − '+eu(ek)+' = ", "<div class=\"rw\">Bezugskosten: '+eu(L.bk)+' (einmal je Los)</div><div class=\"rw\"><b>Gewinn: '+eu(umsatz)+' − '+eu(ek)+' − '+eu(L.bk)+' = ")
v.rep("'<div style=\"margin-top:6px\">Break-even-Preis: '+eu(L.vk)+' · '+L.ab+' % = <b>'", "'<div style=\"margin-top:6px\">Break-even-Preis: '+eu(L.vk)+' · '+L.ab+' % − '+eu(L.bk)+' : '+L.m+' = <b>'")
v.save()
