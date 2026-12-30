/* Eigene Grafiken für die Videoeinstiege LF 1 (Einzelhandel und Wirtschaft). Schlüssel: lf1_<Modul>_<Szene>. */
(function(){"use strict";
const {ein,T,R,L,G,svg,GR,BL,GE,RO,OR,dg,dr,K,unten,blase,karten,ablauf,zwei}=window.FILMH;
/* Kreislauf Haushalte – Unternehmen */
const kreis=(p,oben,unterer,text,farbe)=>svg(R(10,60,110,70,BL,10)+T(65,92,"🏠",26)+T(65,120,"Haushalte",13)+R(280,60,110,70,GE,10)+T(335,92,"🏭",26)+T(335,120,"Unternehmen",13)+G(ein(p,.15),`<path d="M70 56 Q200 -10 330 56" fill="none" stroke="#1d4ed8" stroke-width="5"/>`+T(330,58,"▼",15,"#1d4ed8")+T(200,44,oben,14,"#1d4ed8"))+G(ein(p,.4),`<path d="M330 134 Q200 196 70 134" fill="none" stroke="${dg}" stroke-width="5"/>`+T(70,142,"▲",15,dg)+T(200,154,unterer,14,dg))+unten(p,text,farbe||dg,.6));
/* Preis hoch: Pfeile */
const pfeile=(p,b,auf,text)=>zweiF(p,["💶","Preis ⬆"],[auf?"📦":"🛒",b+(auf?" ⬆":" ⬇")],auf?GR:RO,text);
const zweiF=(p,a,b,f,text)=>svg(G(ein(p,.05),R(20,30,150,140,GE,12)+T(95,90,a[0],44)+T(95,140,a[1],22))+G(ein(p,.3),T(200,110,"➜",30))+G(ein(p,.45),R(230,30,150,140,f,12)+T(305,90,b[0],44)+T(305,140,b[1],19))+unten(p,text));
/* Pyramide des Sortiments */
const pyramide=(p)=>svg([["Sortiment",1],["Warenbereich",2],["Warengruppe",3],["Artikel",4],["Sorte",5]].map((s,i)=>{const w=90+i*62,y=12+(4-i)*0+i*34;return G(ein(p,.05+i*.1),R(200-w/2,y,w,30,i===0?OR:BL,4)+T(200,y+21,i===0?"Sorte":["","Artikel","Warengruppe","Warenbereich","Sortiment"][i],14));}).join("")+unten(p,"Sorte = kleinste Einheit (Spitze)"));
const B={
/* M1 Wirtschaftskreislauf */
"1_1":p=>svg([["👶",60],["🧑‍🎓",150],["👩‍💼",250],["👴",340]].map((e,i)=>G(ein(p,.05+i*.15),T(e[1],110,e[0],52)+T(e[1],140,"🛍️",22))).join("")+unten(p,"private Haushalte = alle Verbraucher")),
"1_2":p=>kreis(p,"Arbeit ➜","⬅ 💶 Gehalt an Leonie","Geld fließt: ein Geldstrom"),
"1_3":p=>kreis(p,"💪 Arbeitskraft ➜","⬅ 📦 Waren","Güterstrom: Haushalte geben Arbeitskraft"),
"1_4":p=>p<.5?kreis(p*2,"Güterstrom","Geldstrom","zwei Ströme im Kreis"):karten((p-.5)*2,[["📦","Güterstrom","Arbeit, Waren,","Dienste"],["💶","Geldstrom","Einkommen,","Ausgaben",GR],["🏭","Unternehmen","herstellen und","verkaufen",GE]]),
/* M2 Sektoren */
"2_1":p=>karten(p,[["🌾","primär","Rohstoffe",""],["🏭","sekundär","verarbeiten","",GE],["🛒","tertiär","Handel, Dienste","Supermarkt ✓",OR]]),
"2_2":p=>svg([["🌾","Weizen"],["🌲","Holz"],["⛏️","Erz"],["🐟","Fisch"]].map((e,i)=>G(ein(p,.05+i*.15),K(55+i*97,90,42,GR)+T(55+i*97,106,e[0],44)+T(55+i*97,160,e[1],15))).join("")+unten(p,"Urproduktion: Rohstoffe gewinnen")),
"2_3":p=>ablauf(p,[["🌲","Holz"],["🏭","Möbelfabrik"],["🪑","Stuhl"]],1,"sekundär: verarbeiten"),
"2_4":p=>ablauf(p,[["🌾","Landwirt"],["⚙️","Mühle"],["🚛","Großhandel"],["🛒","Einzelhandel"]],-1,"vom Feld bis zum Kunden"),
/* M3 Bedürfnisse */
"3_1":p=>svg(L(30,186,370,186,"#334155",2)+[["Luxus",120,GE],["Kultur",220,BL],["Existenz",320,OR]].map((s,i)=>G(ein(p,.05+i*.15),`<path d="M${200-s[1]/2+40} ${20+i*52} H${200+s[1]/2-40} L${200+s[1]/2} ${70+i*52} H${200-s[1]/2} Z" fill="${s[2]}"/>`+T(200,52+i*52,s[0]+(i===2?"  💧 Durst":""),15))).join("")+unten(p,"ohne Trinken kann man nicht leben")),
"3_2":p=>ablauf(p,[["💭","Bedürfnis"],["💶","+ Geld"],["📝","Bedarf"]],2,"Bedarf = was man bezahlen kann"),
"3_3":p=>ablauf(p,[["💭","Bedürfnis"],["📝","Bedarf"],["🛒","Nachfrage"]],2,"Nachfrage: man kauft am Markt"),
"3_4":p=>karten(p,[["🚲","Gebrauch","lange","nutzen"],["🍞","Verbrauch","nur einmal","nutzen",GE],["🧍","Konsumgut","für den","Endverbraucher",GR]]),
/* M4 ökonomisches Prinzip */
"4_1":p=>svg(T(80,110,"💶",56)+T(80,146,"fest: 5 €",17)+G(ein(p,.25),T(180,110,"➜",30))+G(ein(p,.4),T(290,120,"🍫🍫🍫🍫",32)+T(290,156,"so viel wie möglich",15))+unten(p,"Maximalprinzip")),
"4_2":p=>svg(T(80,110,"📦",56)+T(80,146,"fest: diese Box",15)+G(ein(p,.25),T(180,110,"➜",30))+G(ein(p,.4),T(250,100,"9,99",20,"#64748b")+T(330,100,"8,49",20,"#64748b")+T(290,148,"7,99 €",30,dg))+unten(p,"Minimalprinzip: so billig wie möglich")),
"4_3":p=>zwei(p,["💭💭💭","Bedürfnisse","unbegrenzt"],["📦","Güter","knapp"],"Darum müssen wir wirtschaften"),
"4_4":p=>karten(p,[["⬆️","Maximal","Mittel fest,","Nutzen groß",GR],["⬇️","Minimal","Ziel fest,","Einsatz klein",BL],["⚠️","Knappheit","mehr Wünsche","als Mittel",RO]]),
/* M5 Preisbildung */
"5_1":p=>svg(`<path d="M40 70 L200 20 L360 70 Z" fill="#fca5a5"/>`+L(60,70,60,180,"#7c4a1e",6)+L(340,70,340,180,"#7c4a1e",6)+G(ein(p,.2),T(130,140,"🍎🥕",40)+T(130,172,"Angebot",15))+G(ein(p,.45),T(275,140,"🧍🧍",40)+T(275,172,"Nachfrage",15))+unten(p,"Markt = Angebot trifft Nachfrage")),
"5_2":p=>pfeile(p,"Nachfrage",false,"teurer: weniger Menschen kaufen"),
"5_3":p=>pfeile(p,"Angebot",true,"teurer: mehr Händler bieten an"),
"5_4":p=>karten(p,[["📦📦","zu viel","Preis zu hoch,","Ware bleibt",GE],["🧍🧍","zu wenig","Preis zu niedrig,","Käufer leer",RO],["🛒","Käufermarkt","Angebot größer","als Nachfrage",GR]]),
/* M6 Nachhaltigkeit */
"6_1":p=>svg(T(80,130,"🌳",80)+G(ein(p,.2),T(185,130,"🧑",60))+G(ein(p,.45),T(260,110,"➜",26)+T(330,130,"👶",60))+unten(p,"auch die Kinder sollen gut leben")),
"6_2":p=>svg([["🌳","Ökologie",150,70,GR],["💶","Ökonomie",110,130,GE],["🤝","Soziales",290,130,BL]].map((e,i)=>{const x=[200,122,278][i],y=[60,138,138][i];return G(ein(p,.05+i*.18),`<circle cx="${x}" cy="${y}" r="54" fill="${e[4]}" opacity=".85" stroke="#334155"/>`+T(x,y-4,e[0],28)+T(x,y+26,e[1],14));}).join("")+unten(p,"drei Dimensionen")),
"6_3":p=>svg(G(ein(p,.05),T(80,120,"💡",70)+T(80,160,"Halogen",15)+L(46,60,114,140,dr,5))+G(ein(p,.3),T(185,110,"➜",30))+G(ein(p,.45),T(290,120,"💡",70)+T(290,160,"LED",17,dg)+T(345,70,"🌳",44))+unten(p,"weniger Strom: ökologisch")),
"6_4":p=>karten(p,[["🚫","Vermeiden","Abfall entsteht","gar nicht",GR],["📉","Vermindern","weniger","Abfall",GE],["♻️","Recycling","Material neu","verwerten",BL]]),
/* M7 Aufgaben */
"7_1":p=>ablauf(p,[["📦","Waren auswählen"],["🏬","Sortiment"],["🧍","Verbraucher"]],1,"Hauptaufgabe: Sortiment verkaufen"),
"7_2":p=>svg(T(60,120,"🍊",56)+T(60,160,"Spanien",15)+`<path d="M95 100 Q200 20 300 100" fill="none" stroke="#1d4ed8" stroke-width="4" stroke-dasharray="9 7"/>`+`<g transform="translate(${100+190*ein(p,.1,.5)} ${100-78*Math.sin(Math.PI*ein(p,.1,.5))})">${T(0,0,"🚚",34)}</g>`+T(340,120,"🛒",56)+T(340,160,"Bremerhaven",14)+unten(p,"Raumüberbrückung")),
"7_3":p=>ablauf(p,[["🍒","Sommer: Ernte"],["🫙","Marmelade"],["🏬","Lager"],["❄️","Winter: Verkauf"]],2,"Zeitüberbrückung"),
"7_4":p=>karten(p,[["🌍","Raum","Ware von","weit her"],["📅","Zeit","Ware auf","Lager",GE],["📦","Menge","groß ein-,","klein verkaufen",GR]]),
/* M8 Sortiment */
"8_1":p=>svg(R(20,20,360,150,"#e2e8f0",6,"#64748b")+[0,1,2].map(r=>L(20,70+r*50,380,70+r*50,"#64748b",3)+G(ein(p,.05+r*.15),T(200,62+r*50,["👕 👖 👗 🧥 👟","🧴 🪥 💄 🧽 🧻","🔧 Änderungen · 🚚 Lieferung"][r],r===2?17:28))).join("")+unten(p,"alles, was der Händler anbietet")),
"8_2":p=>pyramide(p),
"8_3":p=>svg(T(200,30,"Warengruppe: Jeans",17)+[0,1,2,3,4,5,6,7].map(i=>G(ein(p,.05+i*.08),T(65+(i%4)*90,86+Math.floor(i/4)*76,"👖",44)+T(65+(i%4)*90,110+Math.floor(i/4)*76,["slim","weit","kurz","hell","schwarz","blau","Stretch","gerade"][i],13))).join("")+unten(p,"tief = viel Auswahl in einer Gruppe")),
"8_4":p=>karten(p,[["⭐","Marke","gleiche","Qualität"],["👯","Me-too","ahmt Marke","nach",GE],["❔","No-Name","ohne","Markennamen",BL]]),
/* M9 Standort */
"9_1":p=>svg([0,1,2,3,4].map(i=>R(20+i*76,70-((i*37)%40),60,100+((i*37)%40),i===2?OR:"#cbd5e1",4)).join("")+T(202,110,"🏬",40)+G(ein(p,.25),T(60,176,"🚌",32))+G(ein(p,.4),T(130,176,"🚶🚶",26))+G(ein(p,.55),T(290,176,"🚲",30))+unten(p,"gut erreichbar für Kunden")),
"9_2":p=>svg(R(40,30,320,60,"#cbd5e1",8)+T(200,70,"🏬 am Stadtrand",22)+R(40,100,320,76,"#475569",6)+[0,1,2,3,4].map(i=>G(ein(p,.1+i*.1),T(72+i*62,152,"🚗",36))).join("")+unten(p,"viele kostenlose Parkplätze")),
"9_3":p=>svg(T(200,32,"Discounter",19,dr)+[0,1,2,3,4].map(i=>G(ein(p,.05+i*.08),R(30+i*72,60,56,56,BL,6)+T(58+i*72,100,["🥛","🍞","🍝","🧻","🧃"][i],32))).join("")+G(ein(p,.55),T(200,156,"wenige Gruppen · wenig Auswahl je Gruppe",14,"#334155"))+unten(p,"eng und flach",dr)),
"9_4":p=>karten(p,[["🏬","Warenhaus","sehr breit,","Innenstadt"],["🅿️","Verbraucher-","groß, Stadtrand,","breit und tief",GE],["💻","Onlinehandel","Versand-","handel",GR]]),
/* M10 Verkaufsformen */
"10_1":p=>svg(T(200,110,"🛍️",80)+G(ein(p,.25),T(200,160,"WIE verkauft der Händler?",21,"#1d4ed8"))+unten(p,"das legt die Verkaufsform fest")),
"10_2":p=>svg(T(80,140,"🧍",80)+G(ein(p,.15),T(160,100,"👀",36))+G(ein(p,.35),blase(150,16,200,["Können Sie helfen?"],GE))+G(ein(p,.55),T(320,150,"🧑‍💼",66))+unten(p,"Vorwahl")),
"10_3":p=>svg(R(70,100,200,70,"#e0f2fe",8,"#334155")+T(170,142,"💍",44)+G(ein(p,.25),T(170,86,"🧑‍💼",56))+G(ein(p,.45),T(330,150,"🧍",66))+unten(p,"Goldring: Bedienung")),
"10_4":p=>karten(p,[["🧑‍💼","Bedienung","legt die","Ware vor"],["👀","Vorwahl","umschauen,","Hilfe auf Wunsch",GE],["🛒","SB","selbst nehmen,","zur Kasse",GR]]),
/* M11 Ziele */
"11_1":p=>svg([0,1,2,3].map(i=>{const h=(30+i*32)*ein(p,.05+i*.1,.2);return R(60+i*74,180-h,52,h,GR,4)+T(86+i*74,174,"💶",20);}).join("")+G(ein(p,.6),T(90,60,"📈",50))+unten(p,"erwerbswirtschaftlich: viel Gewinn")),
"11_2":p=>svg(T(90,130,"🧑‍💼",72)+G(ein(p,.25),T(190,110,"➕",30))+G(ein(p,.4),T(290,110,"🚌 🎫",44)+T(290,150,"Fahrtkostenzuschuss",15))+unten(p,"gut für Mitarbeiter: soziales Ziel")),
"11_3":p=>svg(T(130,120,"🍾",70)+G(ein(p,.2),T(240,120,"🔁",60))+G(ein(p,.45),T(340,100,"🌳",54))+unten(p,"Mehrweg: ökologisches Ziel")),
"11_4":p=>karten(p,[["📈","ökonomisch","Gewinn und","Umsatz",GE],["🤝","sozial","Wohl der","Mitarbeiter",BL],["🌳","ökologisch","Umwelt","schonen",GR]]),
/* M12 Organisation */
"12_1":p=>org(p,"Aufbau: WER macht was?"),
"12_2":p=>ablauf(p,[["🚚","Ware kommt"],["🔎","prüfen"],["🏷️","auszeichnen"],["🗄️","einräumen"]],-1,"Ablauf: WIE und in welcher Reihenfolge"),
"12_3":p=>org(p,"kleinste Einheit: die Stelle",true),
"12_4":p=>karten(p,[["🧍","Stelle","Aufgaben für","eine Person"],["👥","Abteilung","mehrere Stellen,","eine Leitung",GE],["🧑‍✈️","Instanz","Stelle, die","anweisen darf",GR]]),
/* M13 Präsentieren */
"13_1":p=>ablauf(p,[["👋","Einstieg"],["📚","Hauptteil"],["🏁","Abschluss"]],-1,"drei Teile"),
"13_2":p=>svg(T(80,140,"🧑‍🎓",80)+G(ein(p,.2),blase(140,20,240,["Guten Morgen!","Mein Thema ist …"],BL,false,18))+unten(p,"Einstieg: Begrüßung und Thema")),
"13_3":p=>svg(R(30,20,340,150,"#f8fafc",8,"#334155")+G(ein(p,.1),T(200,66,"groß und klar: 24 pt",26))+G(ein(p,.4),T(200,110,"zu klein: 10 pt",11))+G(ein(p,.55),T(200,148,"✓ auch hinten lesbar",16,dg))+unten(p,"mindestens 24 pt")),
"13_4":p=>karten(p,[["👋","Einstieg","Gruß, Thema,","Überblick"],["🏁","Abschluss","Zusammenfassung,","Dank",GR],["📷","Visualizer","Dokumenten-","kamera",GE]])
};
function org(p,text,stelle){const box=(x,y,t,f)=>R(x-48,y,96,34,f,6)+T(x,y+22,t,13);
 return svg(G(ein(p,.05),box(200,14,"Leitung",GE))+G(ein(p,.2),L(200,48,200,66)+L(80,66,320,66)+[80,200,320].map((x,i)=>L(x,66,x,80)+box(x,80,["Einkauf","Verkauf","Lager"][i],BL)).join(""))+G(ein(p,.4),L(200,114,200,132)+L(140,132,260,132)+[140,260].map(x=>L(x,132,x,144)+box(x,144,"Stelle",stelle?OR:GR)).join(""))+unten(p,text));}
window.FILMBILD=Object.assign(window.FILMBILD||{},Object.fromEntries(Object.entries(B).map(([k,f])=>["lf1_"+k,(p,sek)=>f(p,sek)])));
})();
