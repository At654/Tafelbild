/* Eigene Grafiken für die Videoeinstiege WPF Grafiken. */
(function(){"use strict";
const {ein,T,R,L,G,svg,GR,BL,GE,OR,dg,dr,unten}=window.FILMH;
/* Säulen, Linie, Kreis als echte Diagramme */
const saeulen=(p,titel,werte,namen,text,hervor)=>{const max=Math.max(...werte),w=300/werte.length;return svg(T(200,24,titel,16)+L(40,170,370,170,"#334155",3)+werte.map((v,i)=>{const h=120*v/max*ein(p,.05+i*.1,.25);return R(55+i*w,170-h,w*.65,h,i===hervor?OR:BL,3)+T(55+i*w+w*.325,164-h,v.toLocaleString("de-DE"),13)+T(55+i*w+w*.325,186,namen[i],13);}).join("")+unten(p,text));};
const linie=(p,text)=>{const pt=[[50,150],[120,120],[190,132],[260,80],[340,45]];return svg(T(200,24,"Entwicklung über die Zeit",16)+L(40,170,370,170,"#334155",3)+`<polyline points="${pt.map(x=>x.join()).join(" ")}" fill="none" stroke="#1d4ed8" stroke-width="5" stroke-dasharray="400" stroke-dashoffset="${400*(1-ein(p,.1,.5))}"/>`+pt.map((x,i)=>G(ein(p,.15+i*.1),`<circle cx="${x[0]}" cy="${x[1]}" r="6" fill="#1d4ed8"/>`+T(x[0],188,2022+i,13))).join("")+unten(p,text));};
const kreis=(p,anteil,zahl,titel,text)=>{const a=2*Math.PI*anteil*ein(p,.1,.5),x=200+66*Math.sin(a),y=106-66*Math.cos(a);return svg(T(200,24,titel,16)+`<circle cx="200" cy="106" r="66" fill="${BL}"/><path d="M200 106 L200 40 A66 66 0 ${a>Math.PI?1:0} 1 ${x} ${y} Z" fill="${OR}"/>`+G(ein(p,.55),T(318,112,zahl,26,dr))+unten(p,text));};
window.FILMH.bilder("wpf-grafiken",{
"1_1":["f",p=>saeulen(p,"➜ Titel zuerst lesen! ⬅",[40,55,48],["A","B","C"],"Worum geht es?")],
"1_2":["f",p=>kreis(p,.25,"25 %","Anteile am Ganzen","Kreisdiagramm")],
"1_3":["f",p=>linie(p,"Liniendiagramm")],
"1_4":["k",[["📊","Säulen","senkrecht,","vergleichen"],["📉","Balken","waagerecht,","Rangfolge"],["🔀","Schaubild","Kästen und","Pfeile"]]],
"2_1":["r","24 von 80 Kunden zahlen bar",["24 × 100 : 80"],"= 30 %","💶"],
"2_2":["f",p=>kreis(p,.15,"15 %","Gesamt 200.000 €","Drogerie: 30.000 €")],
"2_3":["s","📰","im Titel oder Aufgabentext","dort steht oft der Grundwert","y"],
"2_4":["k",[["⭕","Grundwert","das Ganze","= 100 %"],["🍰","Prozentwert","Teil in €,","Stück, kg"],["%","Prozentsatz","Anteil in %",""]]],
"3_1":["f",p=>saeulen(p,"Umsatz in €",[200000,250000],["vorher","nachher"],"+50.000 € = +25 %",1)],
"3_2":["f",p=>saeulen(p,"Kunden",[800,720],["vorher","nachher"],"−80 = −10 %",1)],
"3_3":["f",p=>saeulen(p,"„von 2014 auf 2022“",[60,85],["2014","2022"],"Grundwert: der Wert von 2014",0)],
"3_4":["k",[["➡️","stagnieren","gleich","bleiben"],["📉","zurückgehen","weniger","werden"],["🏔️","Höchststand","der höchste","Wert"]]],
"4_1":["r","Durchschnittsbon am Freitag",["6.300,00 € : 350 Kunden"],"= 18,00 €","🧾"],
"4_2":["r","Durchschnittsbon der Woche",["Umsatz : Kunden (Summen)"],"Ø-Bon","📅"],
"4_3":["r","Umsatz je m²",["450.000 € : 150 m²"],"= 3.000 €","📐"],
"4_4":["f",p=>svg(R(50,20,300,34,BL,4)+T(200,42,"Kopfzeile: die Spalten",14)+R(50,58,90,100,GE,4)+T(95,112,"Vorspalte",14)+G(ein(p,.3),[0,1,2].map(i=>L(144,82+i*30,350,82+i*30,"#cbd5e1",3)).join(""))+G(ein(p,.5),R(50,162,300,30,GR,4)+T(200,182,"Summenzeile: Insgesamt",14))+unten(p,"so ist eine Tabelle gebaut"))],
"5_1":["z",["📊","Kunden je Kasse","steht in der Grafik"],["⏱️","Wartezeit","steht NICHT drin"],"nicht ableitbar"],
"5_2":["s","❗","„keine“","auch: immer, alle, nie","y"],
"5_3":["f",p=>saeulen(p,"Umsatz in Mio. €",[10.2,10.6],["2025","2026"],"gestiegen – die Aussage ist falsch",1)],
"5_4":["k",[["↔️","falsche Stelle","andere Säule","oder Zeile"],["🔃","Richtung","gestiegen statt","gesunken"],["👻","steht nicht","drin: Gründe","z. B."]]],
"6_1":["z",["🏠","Haushalt","gibt Arbeit"],["🏬","Unternehmen","bekommt Arbeit"],"Güterstrom"],
"6_2":["z",["🧑","Kunde","zahlt mit Karte"],["🏬","Unternehmen","bekommt Geld"],"Geldstrom"],
"6_3":["f",p=>svg(L(70,20,70,170,"#334155",3)+L(70,170,370,170,"#334155",3)+T(44,30,"Preis",13)+T(355,188,"Menge",13)+G(ein(p,.1),L(90,40,340,160,"#1d4ed8",5)+T(352,160,"N",15,"#1d4ed8"))+G(ein(p,.25),L(90,160,340,40,dg,5)+T(352,44,"A",15,dg))+G(ein(p,.5),`<circle cx="215" cy="100" r="8" fill="${dr}"/>`+L(70,100,215,100,dr,2,"6 5")+T(40,105,"➜",18,dr))+unten(p,"Schnittpunkt: Gleichgewichtspreis",dr))],
"6_4":["k",[["💪","Arbeit","zu den","Unternehmen"],["💶","Löhne","zu den","Haushalten"],["🛒","Konsumgüter","zu den","Haushalten"]]]
});
})();
