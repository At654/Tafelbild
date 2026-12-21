from _h import V
v = V("Kalkulations-Kniffel.html", "LF9_M4-5_Zuschlags-Kniffel.html")
v.rep("<title>Kalkulations-Kniffel</title>", "<title>Zuschlags-Kniffel – LF 9 Kalkulation</title>")
v.rep("NSP.kopf('🎲 Kalkulations-Kniffel','Mathe Prozent · LF 6/9 Kalkulation');", "NSP.kopf('🎲 Zuschlags-Kniffel','LF 9 · Module 4–5 · Kalkulation');")
v.rep("NSP.hilfe('Kalkulations-Kniffel',REGELN)", "NSP.hilfe('Zuschlags-Kniffel',REGELN)")
v.rep("'Die Augensumme × 10 € ist dein <b>Warenwert</b> (z. B. Summe 17 → 170 €).'", "'Die Augensumme × 10 € ist dein <b>Bezugspreis</b> (z. B. Summe 17 → 170 €). Der Handel rechnet: Bezugspreis + 20 % Handlungskosten = Selbstkostenpreis; + 10 % Gewinn = Barverkaufspreis (Netto-Verkaufspreis); + 19 % Umsatzsteuer = Bruttopreis.'")
v.rep("rechnest die Aufgabe zum Warenwert.", "rechnest die Aufgabe zum Bezugspreis.")
v.rep("'Tipp: Ein glatter Warenwert (z. B. 200 €) macht 10 % und 25 % leichter. Aber dann bleiben die schweren Felder für später …'", "'Tipp: Ein glatter Bezugspreis (z. B. 100 € oder 200 €) macht das Rechnen leichter. Aber dann bleiben die schweren Felder für später …'")
v.rep("intro:'Würfle deinen Warenwert und rechne damit Rabatt, Skonto und Mehrwertsteuer aus. Gute Rechner sammeln die meisten Punkte!'", "intro:'Würfle deinen Bezugspreis und kalkuliere damit Handlungskosten, Gewinn und Verkaufspreis. Gute Rechner sammeln die meisten Punkte!'")
v.rep("titel:'🎲 Kalkulations-Kniffel'", "titel:'🎲 Zuschlags-Kniffel'")
v.rep("× 10 € = Warenwert<br>", "× 10 € = Bezugspreis<br>")
def fld(id,n,p,q,a,w):
    return " {id:'%s',n:'%s',p:%d,q:function(W){return %s;},a:function(W){return f2(%s);},w:function(W){return %s;}}"%(id,n,p,q,a,w)
E="NSP.eurf"
F=[
 fld('hk','Handlungskosten 20 %',1,"'Der <b>Bezugspreis</b> einer Ware beträgt '+%s(W)+'. Die Handlungskosten betragen <b>20 %%</b>. Wie hoch sind die <b>Handlungskosten in €</b>?'"%E,"W*.20","%s(W)+' · 0,20 = '+%s(W*.2)"%(E,E)),
 fld('sk','Selbstkostenpreis',2,"'Bezugspreis '+%s(W)+', Handlungskosten <b>20 %%</b>. Wie hoch ist der <b>Selbstkostenpreis</b>?'"%E,"W*1.2","%s(W)+' · 1,20 = '+%s(W*1.2)"%(E,E)),
 fld('gw','Gewinn 10 % vom Selbstkostenpreis',2,"'Selbstkostenpreis '+%s(W*1.2)+'. Der Gewinnzuschlag beträgt <b>10 %%</b>. Wie hoch ist der <b>Gewinn in €</b>?'"%E,"W*1.2*.10","%s(W*1.2)+' · 0,10 = '+%s(W*1.2*.1)"%(E,E)),
 fld('bv','Barverkaufspreis (BP + 20 % + 10 %)',3,"'Bezugspreis '+%s(W)+'. Aufschläge: <b>20 %% Handlungskosten</b>, dann <b>10 %% Gewinn</b>. Wie hoch ist der <b>Barverkaufspreis</b>?'"%E,"W*1.2*1.1","%s(W)+' · 1,20 = '+%s(W*1.2)+' · 1,10 = '+%s(W*1.32)"%(E,E,E)),
 fld('kf','Kalkulationsfaktor 1,5',3,"'Bezugspreis '+%s(W)+'. Der Kalkulationsfaktor ist <b>1,5</b>. Wie hoch ist der <b>Nettoverkaufspreis</b>?'"%E,"W*1.5","%s(W)+' · 1,5 = '+%s(W*1.5)"%(E,E)),
 fld('hs','Handelsspanne in €',3,"'Bezugspreis '+%s(W)+', Barverkaufspreis '+%s(W*1.32)+'. Wie hoch ist die <b>Handelsspanne in €</b> (Verkaufspreis minus Bezugspreis)?'"%(E,E),"W*.32","%s(W*1.32)+' − '+%s(W)+' = '+%s(W*.32)"%(E,E,E)),
 fld('pr','Kalkulationszuschlag in %',4,"'Der Bezugspreis ist '+%s(W)+', der Barverkaufspreis '+%s(W*1.32)+'. Wie viel <b>Prozent Kalkulationszuschlag</b> sind das? (Zahl ohne %%)'"%(E,E),"32","%s(W*.32)+' : '+%s(W)+' = 0,32 = 32 %%'"%(E,E)),
 fld('br','Bruttopreis (mit 19 % USt)',4,"'Bezugspreis '+%s(W)+'. Aufschläge: <b>20 %% Handlungskosten</b>, <b>10 %% Gewinn</b>, danach <b>19 %% Umsatzsteuer</b>. Wie hoch ist der <b>Bruttoverkaufspreis</b>?'"%E,"W*1.2*1.1*1.19","%s(W*1.32)+' · 1,19 = '+%s(W*1.32*1.19)"%(E,E)),
]
v.span("var FELDER=[", "var app=document.getElementById", "var FELDER=[\n"+",\n".join(F)+"\n];\n")
v.save()
