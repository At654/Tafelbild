/* Eigene Grafiken für die Videoeinstiege LF 5 (Werbung). Schlüssel: lf5_<Modul>_<Szene>. */
(function(){"use strict";
const {ein,T,R,L,G,svg,GR,BL,GE,RO,OR,dg,dr,K,unten,blase,liste,karten,ablauf,rechnen,zwei}=window.FILMH;
const wellen=(x,y,p,s,f=dr)=>[0,1,2].map(i=>`<path d="M${x+i*16} ${y-14-i*9} q${14+i*3} ${14+i*9} 0 ${28+i*18}" fill="none" stroke="${f}" stroke-width="5" opacity="${ein(p,.2)*(.35+.65*Math.abs(Math.sin(s*3-i)))}"/>`).join("");
const leute=(p,n,hervor)=>Array.from({length:n},(_,i)=>G(ein(p,.1+i*.04),T(170+(i%5)*48,70+Math.floor(i/5)*62,"🧍",40).replace("<text",hervor==null||hervor===i?"<text":'<text opacity=".25"'))).join("");
const B={
/* M1 Werbearten */
"1_1":p=>svg([0,1,2,3,4].map(i=>G(ein(p,.05+i*.1),T(50+i*52,150-i*0,"📦",34+i*4))).join("")+G(ein(p,.55),T(330,148,"➜🛒",32))+unten(p,"Absatz = verkaufte Menge")),
"1_2":p=>svg(T(60,120,"📣",60)+leute(p,10,7)+G(ein(p,.55),L(92,100,262,128,dr,4,"9 6")+T(262,184,"✉️ Frau Meyer",15,dr))+unten(p,"Direktwerbung: persönlich angesprochen")),
"1_3":(p,s)=>svg(T(60,120,"📻",70)+wellen(108,100,p,s)+leute(p,10)+unten(p,"Massenwerbung: an sehr viele")),
"1_4":p=>karten(p,[["👟","Waren-","ein Artikel","mit Preis"],["🏬","Sortiments-","Breite, Tiefe,","Niveau",GR],["🧍","Allein-","ein Betrieb","mit Namen",GE]]),
/* M2 Grundsätze */
"2_1":p=>zwei(p,["🔍","Wahr","keine Täuschung"],["💬","Klar","leicht verständlich"],"Grundsatz: klar und wahr"),
"2_2":p=>svg(R(50,20,190,160,"#f1f5f9",6,"#334155")+T(145,50,"MOTORRAD-Magazin",15)+T(145,100,"🏍️",48)+G(ein(p,.2),R(70,112,150,56,GE,6)+T(145,146,"🍼 Babybrei",17))+G(ein(p,.55),T(320,110,"✗",80,dr))+unten(p,"falsche Zielgruppe: nicht wirksam",dr)),
"2_3":p=>svg([0,1,2].map(i=>G(ein(p,.05+i*.2),R(30+i*118,40,104,110,"#fff",8,"#1d4ed8")+K(82+i*118,84,26,"#1d4ed8")+T(82+i*118,93,"H",26,"#fff")+T(82+i*118,130,"„Gern für Sie“",12)+T(82+i*118,170,["2006","2016","2026"][i],15))).join("")+unten(p,"immer gleich = wird wiedererkannt")),
"2_4":p=>karten(p,[["🔍","Klar, wahr","verständlich,","ehrlich"],["🎯","Wirksam","passt zur","Zielgruppe",GR],["🔁","Einheitlich","immer","derselbe Stil",GE]]),
/* M3 Werbemittel und Werbeträger */
"3_1":p=>zwei(p,["✉️","Botschaft","„20 % auf Jacken!“"],["🖼️","Werbemittel","Plakat, Anzeige, Spot"],"Das Mittel trägt die Botschaft"),
"3_2":p=>karten(p,[["📰","Zeitung","Anzeigen",""],["📻","Radio","Spots","",GR],["📺","Fernsehen","Spots","",GE],["🚌","Bus","Plakate","",BL]]),
"3_3":p=>svg(R(160,40,80,140,"#d6a56b",6,"#7c4a1e")+`<path d="M150 44 Q200 4 250 44 Z" fill="#166534"/>`+G(ein(p,.2),R(170,70,60,76,"#fff",3)+T(200,104,"SALE",18,dr)+T(200,130,"−30 %",15))+G(ein(p,.45),L(232,90,300,70,dr,3)+T(335,66,"Plakat",15)+T(335,86,"= Mittel",15,dr))+G(ein(p,.65),L(162,150,96,160,dg,3)+T(62,152,"Säule",15)+T(62,172,"= Träger",15,dg))+unten(p,"Die Säule trägt das Plakat",dg,.75)),
"3_4":p=>karten(p,[["👁️","optisch","sehen","z. B. Plakat"],["👂","akustisch","hören","z. B. Radiospot",GR],["👅","Geschmack","probieren","Kostprobe",GE]]),
/* M4 Werbeplan */
"4_1":p=>svg(T(110,130,"💰",100)+G(ein(p,.25),R(200,40,180,110,GR,10,dg)+T(290,80,"Werbeetat",22,dg)+T(290,120,"12.000 €",28))+unten(p,"Geld für Werbung in einer Zeit")),
"4_2":p=>svg(T(200,34,"Ein Jahr planen 🗓️",18)+["J","F","M","A","M","J","J","A","S","O","N","D"].map((m,i)=>G(ein(p,.05+i*.045),R(14+i*31.2,70,28,70,i===11||i===3?OR:BL,5)+T(28+i*31.2,112,m,16))).join("")+unten(p,"mehr Werbung z. B. vor Ostern und Weihnachten")),
"4_3":p=>zwei(p,["📝","Soll","im Voraus geplant"],["🧾","Ist","wirklich bezahlt"],"Plankosten = Sollkosten"),
"4_4":p=>karten(p,[["💰","Etat","Wie viel","Geld?"],["🗓️","Streuzeit","Wann? Wie","oft?",GE],["👥","Streukreis","Wen?","",GR]]),
/* M5 Werbeerfolg */
"5_1":p=>svg(T(80,120,"📣",64)+G(ein(p,.2),T(170,110,"➜",30))+G(ein(p,.35),T(250,120,"🛒🛒",46))+G(ein(p,.55),T(352,110,"❓",52,"#1d4ed8"))+unten(p,"Hat sich die Werbung gelohnt?")),
"5_2":p=>svg(T(90,130,"🧍",80)+G(ein(p,.2),blase(150,26,220,["„Die Werbung mit dem","Hund? Die kenne ich!“"],GE))+G(ein(p,.55),T(260,150,"😊 👍",36))+unten(p,"nicht wirtschaftlich: Wie kam sie an?")),
"5_3":p=>karten(p,[["📈","Umsatz","zählt","✓",GR],["🧾","Kassenbons","zählen","✓",GR],["👥","Kunden","zählen","✓",GR],["🧑‍💼","Mitarbeiter","zählt NICHT","✗",RO]]),
"5_4":p=>karten(p,[["💬","nicht wirtsch.","Wie kam sie","an?"],["🧾","wirtschaftlich","Kennzahlen,","Kassenbons",GR],["📈","Werberendite","Zuwachs × 100","÷ Werbekosten",GE]]),
/* M6 Verkaufsförderung */
"6_1":p=>svg(R(60,100,200,66,"#b45309",6)+T(160,142,"Aktionsstand",18,"#fff")+G(ein(p,.2),T(130,92,"🧀",42))+G(ein(p,.35),T(215,92,"🧑‍🍳",48))+G(ein(p,.5),T(330,150,"🧍",66))+unten(p,"kurz, direkt am Verkaufsort")),
"6_2":p=>svg([["P","Point"],["o","of"],["S","Sale"]].map((w,i)=>G(ein(p,.05+i*.2),R(34+i*118,30,104,100,[BL,GE,GR][i],10)+T(86+i*118,95,w[0].toUpperCase(),54,"#1d4ed8")+T(86+i*118,162,w[1],22))).join("")+unten(p,"POS = der Ort des Verkaufs")),
"6_3":p=>svg(T(80,130,"🧍",80)+G(ein(p,.15),regal2())+G(ein(p,.45),blase(96,10,150,["Das nehme ich!"],GE))+unten(p,"Viele entscheiden erst im Laden")),
"6_4":p=>karten(p,[["🧍","Kunden","Aktionen am","Verkaufsort"],["🧑‍💼","Mitarbeiter","Schulung,","Prämien",GR],["🏬","Händler","Anreize vom","Hersteller",GE]]),
/* M7 Kundenbindung */
"7_1":p=>svg(T(70,120,"🧍",70)+T(330,120,"🏬",70)+[["💳",150],["📱",200],["🎟️",250]].map((e,i)=>G(ein(p,.15+i*.12),T(e[1],90,e[0],32))).join("")+G(ein(p,.55),L(105,120,295,120,dg,5,"10 6"))+unten(p,"eine lange Beziehung zum Kunden")),
"7_2":p=>ablauf(p,[["🗣️","Beratung"],["🤝","Kauf"],["💌","Bindung"]],2,"nach dem Kauf geht es weiter"),
"7_3":p=>ablauf(p,[["🚶","Laufkunde"],["🔁","kommt wieder"],["⭐","Stammkunde"]],2,"aus Laufkunden Stammkunden machen"),
"7_4":p=>karten(p,[["📧","Newsletter","E-Mail, nur mit","Zustimmung"],["📱","App","Geschäft immer","dabei",GR],["🎟️","Coupon","Berechtigung","für Vorteile",GE]]),
/* M8 UWG */
"8_1":p=>svg(T(200,30,"Preise der letzten 30 Tage",16)+[699,649,599,649].map((v,i)=>G(ein(p,.05+i*.1),R(40+i*62,190-v/5,46,v/5-20,i===2?OR:BL,4)+T(63+i*62,185-v/5,v+" €",13))).join("")+G(ein(p,.55),R(300,60,90,90,RO,10)+T(345,92,"jetzt",14)+T(345,126,"499 €",23,dr))+unten(p,"„statt“-Preis = der niedrigste: 599 €")),
"8_2":p=>karten(p,[["🏪","Mitbewerber","andere","Händler"],["🧍","Verbraucher","alle","Kunden",GR],["🏭","Sonstige","Marktteil-","nehmer",GE]]),
"8_3":p=>svg(L(30,160,370,160,"#334155",4)+G(ein(p,.1),T(120,150,"🏃‍♀️",50))+G(ein(p,.3),T(280,150,"🏃",50))+G(ein(p,.55),T(280,90,"🚫",40)+T(280,50,"unerlaubter Vorteil",15,dr))+unten(p,"UWG: Wettbewerb nach fairen Regeln",dr)),
"8_4":p=>karten(p,[["🌙","Mondpreis","kurz hoch,","dann „billig“",RO],["🪤","Lockangebot","Ware kaum","vorrätig",GE],["😠","aggressiv","Druck auf den","Kunden",RO]]),
/* M9 Verpackung */
"9_1":p=>karten(p,[["🛡️","Schutz","beim","Transport"],["📣","Werbung","fällt im","Regal auf",GE],["🛒","Verkauf","leicht zu","stapeln",GR]]),
"9_2":p=>svg(R(120,14,160,170,"#fde68a",8,"#92400e")+T(200,46,"MÜSLI",22)+G(ein(p,.15),T(200,84,"⚖️ 500 g",17))+G(ein(p,.3),T(200,116,"Zutaten: Hafer …",13))+G(ein(p,.45),T(200,148,"haltbar bis 08/27",13))+unten(p,"Aufgabe: informieren")),
"9_3":p=>ablauf(p,[["🌭","Senfglas"],["🥄","leer"],["🥛","Trinkglas"]],2,"Zusatznutzen = Serviceaufgabe"),
"9_4":p=>karten(p,[["🚚","Transport-","Hersteller zum","Händler"],["📦","Um-","zusätzlich","außen herum",GE],["🧃","Verkaufs-","nimmt der","Kunde mit",GR]]),
/* M10 Zustellung */
"10_1":p=>svg(G(ein(p,.05),T(70,120,"📦",56))+G(ein(p,.2),T(130,110,"➜",26))+`<g transform="translate(${150+90*ein(p,.2,.6)} 0)">${T(30,124,"🚚",66).replace("<text",'<text transform="translate(60 0) scale(-1 1)"')}</g>`+unten(p,"Frachtführer: befördert selbst")),
"10_2":p=>svg(T(90,130,"🧑‍💻",66)+G(ein(p,.2),T(90,40,"📋 organisiert",15))+G(ein(p,.35),T(170,110,"➜",26)+T(240,120,"🚚",54))+G(ein(p,.55),T(340,120,"🚆 🚢",34))+unten(p,"Spediteur: besorgt die Versendung")),
"10_3":p=>zwei(p,["🏬","Einzelhandel","gibt den Auftrag"],["🚚","Frachtführer","befördert"],"📄 Frachtvertrag"),
"10_4":p=>karten(p,[["🚚","Frachtführer","befördert","selbst"],["📋","Spediteur","organisiert die","Versendung",GE],["📮","Pflicht","Bahn und Post","müssen befördern",GR]]),
/* M11 Teamarbeit */
"11_1":p=>svg([["🧑",60],["👩",130],["🧔",270],["👱",340]].map((e,i)=>G(ein(p,.05+i*.1),T(e[1],110,e[0],48)+L(e[1],125,200,160,dg,3,"6 5"))).join("")+G(ein(p,.5),T(200,184,"🎯",40))+unten(p,"gemeinsam ein Ziel erreichen")),
"11_2":p=>zwei(p,["🔄","Abläufe","sachgerecht"],["😊","Atmosphäre","konstruktiv"],"Verantwortung der Teamleitung"),
"11_3":p=>liste(p,"Gute Teamarbeit braucht …",[["✓ ein klares Ziel",GR],["✓ offene Gespräche",GR],["✓ Vertrauen und Regeln",GR],["✗ Leitung entscheidet allein",RO]]),
"11_4":p=>ablauf(p,[["🎯","1 Ziel"],["💡","2 Beiträge"],["💬","3 Diskussion"]],-1,"drei Phasen nacheinander")
};
function regal2(){return R(250,30,130,140,"#e2e8f0",4,"#64748b")+[1,2,3].map(i=>L(250,30+i*46.6,380,30+i*46.6,"#64748b",3)+T(315,24+i*46.6,"🍫🍬",22)).join("");}
window.FILMBILD=Object.assign(window.FILMBILD||{},Object.fromEntries(Object.entries(B).map(([k,f])=>["lf5_"+k,(p,sek)=>f(p,sek)])));
})();
