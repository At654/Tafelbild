/* Eigene Grafiken für die Videoeinstiege LF 4 (Warenpräsentation), M1–5 und M11. M6–10 stehen in modulfilm_bilder.js. */
(function(){"use strict";
const {ein,T,R,L,G,svg,GR,BL,GE,RO,OR,dg,dr,karten,ablauf,zwei}=window.FILMH;
const K=(x,y,r,f,s)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${s?` stroke="${s}" stroke-width="3"`:""}/>`;
const unten=(p,t,f=dg,a=.65)=>G(ein(p,a),T(200,206,t,16,f));
/* Regal mit Waren in n Reihen */
const regal=(x,y,w,h,ware)=>R(x,y,w,h,"#e2e8f0",4,"#64748b")+[1,2,3].map(i=>L(x,y+i*h/3,x+w,y+i*h/3,"#64748b",3)+T(x+w/2,y+i*h/3-6,ware,18)).join("");
/* Schaufenster mit Passant */
const fenster=(inhalt)=>R(30,16,250,160,"#bae6fd",6,"#334155")+inhalt;
/* Grundriss eines Ladens mit Weg */
const laden=(p,regale,weg,text)=>svg(R(30,10,340,170,"#f8fafc",6,"#334155")+regale.map(r=>R(r[0],r[1],r[2],r[3],"#94a3b8",4)).join("")+`<path d="${weg}" fill="none" stroke="${dr}" stroke-width="5" stroke-linecap="round" stroke-dasharray="600" stroke-dashoffset="${600*(1-ein(p,.1,.5))}"/>`+T(52,197,"🚪",20)+unten(p,text));

const B={
/* M1 Verkaufsraum und Visual Merchandising */
"1_1":p=>svg([0,1,2].map(i=>G(ein(p,.05+i*.12),R(30+i*92,104-i*0,80,60,"#d6a56b",4,"#7c4a1e")+T(70+i*92,141,"📦",26))).join("")+G(ein(p,.45),`<g transform="rotate(-10 320 66)">${R(250,34,136,64,dr,10)}${T(318,76,"0,99 €",30,"#fff")}</g>`)+T(150,50,"DISCOUNT",30,dr)+unten(p,"dauerhaft niedrige Preise")),
"1_2":p=>svg(G(ein(p,.05),regal(20,30,120,140,"📦 📦"))+G(ein(p,.3),T(172,112,"➜",34))+G(ein(p,.45),R(200,20,180,160,"#fef9c3",8)+`<path d="M250 20 L215 150 H290 Z" fill="#fde047" opacity=".6"/>`+T(252,140,"👗",60)+T(335,112,"👜",40)+T(335,62,"🌿",32)+L(215,152,368,152,"#92400e",6))+unten(p,"Raum und Ware so gestalten, dass sie verkaufen")),
"1_3":p=>karten(p,[["🏬","Laden","Gestaltung",""],["🧭","Raum","Aufteilung","",GR],["🧺","Ware","Präsentation","",GE],["🚚","Lieferant","gehört NICHT","dazu ✗",RO]]),
"1_4":p=>karten(p,[["🏛️","Ladenumfeld","Fassade, Eingang,","Schaufenster"],["🗄️","Warenträger","Regal, Gondel,","Vitrine, Tisch",GR],["🏖️","Bedarfsbündel","alles für","einen Anlass",GE]]),
/* M2 Mit allen Sinnen */
"2_1":(p,s)=>svg(R(0,0,400,220,"#1e293b",14)+`<path d="M200 0 L120 160 H280 Z" fill="#fef08a" opacity="${.25+.35*ein(p,.2,.3)}"/>`+R(176,2,48,18,"#94a3b8",4)+T(200,140,"👜",66)+R(130,154,140,22,"#e2e8f0",4)+T(80,130,"📦",30).replace("<text",'<text opacity=".25"')+T(320,130,"📦",30).replace("<text",'<text opacity=".25"')+G(ein(p,.55),T(200,206,"Akzentlicht: ein Spot auf ein Stück",16,"#fde047"))),
"2_2":p=>svg(G(ein(p,.05),R(16,24,176,140,"#dbeafe",8)+T(104,100,"🥩",56).replace("<text",'<text style="filter:grayscale(.7)"')+T(104,146,"kaltes Licht",15,"#1d4ed8"))+G(ein(p,.35),R(208,24,176,140,"#fed7aa",8,"#ea580c")+T(296,100,"🥩",66)+T(296,146,"warmes Licht ✓",16,"#9a3412"))+unten(p,"Fleisch wirkt frisch und rot")),
"2_3":p=>svg([["#2563eb",80],["#16a34a",160],["#dc2626",300]].map((f,i)=>G(ein(p,.05+i*.12),K(f[1],82,i===2?58:30,f[0]))).join("")+G(ein(p,.45),T(300,78,"SALE",26,"#fff")+T(300,104,"−30 %",18,"#fff"))+unten(p,"Rot aktiviert – passt zu Angeboten",dr)),
"2_4":p=>karten(p,[["💡","Grundlicht","hell auf der","ganzen Fläche",GE],["🖼️","Wandlicht","Ware an der","Wand hervorheben",GR],["🔵","Blau","kühl, ruhig,","Vertrauen",BL]]),
/* M3 Schaufenster */
"3_1":(p,s)=>svg(fenster(T(155,120,"👗",70))+`<g transform="translate(${260+110*ein(p,.05,.9)} 150)">${T(0,0,"🚶",46)}</g>`+G(1,K(335,52,34,"#fff","#334155")+L(335,52,335+24*Math.sin(p*6.28),52-24*Math.cos(p*6.28),dr,4))+unten(p,"nur 3 bis 4 Sekunden Zeit",dr,.5)),
"3_2":p=>svg(fenster([0,1,2,3].map(r=>Array.from({length:4-r},(_,i)=>G(ein(p,.05+r*.12),T(80+r*25+i*50,162-r*40,"🍾",32))).join("")).join(""))+G(ein(p,.6),T(338,90,"Stapel-",17)+T(338,114,"fenster",17))+unten(p,"eine Warengruppe in großer Menge")),
"3_3":p=>svg(fenster(L(30,140,280,140,"#64748b",2)+G(ein(p,.1,.3),regal(50,36,70,100,"👓")+regal(190,36,70,100,"👓")+T(155,132,"🧑‍💼",40)))+G(ein(p,.5),T(338,96,"👀",36)+T(338,130,"Durchblick",15))+unten(p,"freier Blick in den Laden")),
"3_4":p=>karten(p,[["👕👖","Übersicht","zeigt das","Sortiment"],["🚀","Fantasie","originelle","Szene",GR],["⭐","Blickfang","fällt zuerst","auf",GE]]),
/* M4 Verkaufsformen */
"4_1":p=>svg(T(70,120,"🧍",70)+R(150,100,90,66,"#b45309",4)+T(195,92,"💍",34)+G(ein(p,.2),T(285,120,"🧑‍💼",60))+G(ein(p,.4),regal(320,26,66,140,"💎"))+G(ein(p,.55),T(195,56,"🚫 ✋",26))+unten(p,"Theke dazwischen: nur das Personal holt die Ware")),
"4_2":p=>svg(G(ein(p,.05),regal(20,24,150,150,"👟 👞"))+T(230,130,"🧍",66)+G(ein(p,.35),T(262,78,"🤔",30))+G(ein(p,.5),T(340,130,"🧑‍💼",56)+T(332,66,"Hilfe?",15,dg))+unten(p,"selbst schauen – Beratung auf Wunsch")),
"4_3":p=>svg(T(200,70,"🧑‍💼",54)+[60,200,340].map((x,i)=>G(ein(p,.15+i*.15),L(200,84,x,118,dg,3,"7 5")+T(x,164,"🧍",46))).join("")+unten(p,"1 Verkäufer – mehrere Kunden")),
"4_4":p=>karten(p,[["🧑‍💼","Vollbedienung","Personal legt vor,","berät, verpackt"],["👀","Vorwahl","Kunde wählt vor,","Hilfe auf Wunsch",GE],["🛒","Selbstbedienung","Kunde nimmt","und geht zur Kasse",GR]]),
/* M5 Raumaufteilung und Laufwege */
"5_1":p=>svg(R(30,10,340,170,BL,6,"#334155")+[[60,30],[160,30],[260,30],[110,110],[210,110]].map(r=>R(r[0],r[1],80,32,"#94a3b8",4)).join("")+G(ein(p,.2),T(200,93,"➜ Laufwege ➜",18,dr))+T(52,197,"🚪",20)+unten(p,"Laufwege = Teil der Kundenfläche")),
"5_2":p=>svg(T(90,150,"🧍",110)+L(20,172,380,172,"#334155",4)+G(ein(p,.15),R(170,172-95*ein(p,.15,.3),100,95*ein(p,.15,.3),"#e2e8f0",4,"#64748b")+T(220,118,"📦 📦",20)+T(220,155,"📦 📦",20))+G(ein(p,.5),L(294,172,294,77,dr,4)+L(284,77,304,77,dr,4)+T(346,130,"1,50 m",22,dr))+unten(p,"in der Mitte: darüber hinwegsehen")),
"5_3":p=>laden(p,[[30,62,270,14],[100,122,270,14]],"M60 170 L60 110 H330 V95 H350 V40 H60 V38","Zwangsumlauf: nur ein Weg (z. B. IKEA)"),
"5_4":p=>svg(["Kreuz","Stern","Kojen"].map((n,i)=>{const x=10+i*130,m=x+60;return G(ein(p,.05+i*.2),R(x,20,120,130,"#f8fafc",6,"#334155")+(i===0?L(m,28,m,142,dr,6)+L(x+8,85,x+112,85,dr,6):i===1?[0,1,2,3,4,5].map(k=>L(m,85,m+52*Math.cos(k*1.047),85+52*Math.sin(k*1.047),dr,5)).join("")+K(m,85,9,dr):[[0,0],[1,0],[0,1],[1,1]].map(k=>`<path d="M${x+12+k[0]*56} ${32+k[1]*62} v44 h40 v-44" fill="none" stroke="${dr}" stroke-width="5"/>`).join(""))+T(m,174,n+"prinzip",15));}).join("")+unten(p,"rechtwinklig · vom Mittelpunkt · Nischen")),
/* M11 Warenkennzeichnung */
"11_1":p=>svg(R(40,14,190,172,"#fff",8,"#334155")+["Bezeichnung","Zutaten","Allergene","Menge","Haltbarkeit","Hersteller"].map((t,i)=>G(ein(p,.05+i*.08),T(58,42+i*27,"✓ "+t,15,"#111","start"))).join("")+G(ein(p,.55),R(258,60,120,80,BL,10)+T(318,96,"LMIV",28,"#1d4ed8")+T(318,122,"seit 2014",14))+unten(p,"Pflichtangaben auf Lebensmitteln")),
"11_2":p=>svg(R(20,40,360,120,"#fff",8,"#334155")+T(36,76,"Zutaten:",18,"#111","start")+T(36,112,"Zucker, <tspan font-weight='900' fill='"+dr+"' font-size='22'>WEIZENMEHL</tspan>, Öl,",18,"#111","start",500)+T(36,142,"<tspan font-weight='900' fill='"+dr+"' font-size='22'>MILCH</tspan>, Kakao, <tspan font-weight='900' fill='"+dr+"' font-size='22'>NÜSSE</tspan>",18,"#111","start",500)+unten(p,"Allergene fallen auf: fett gedruckt",dr,.4)),
"11_3":p=>svg(R(40,30,150,140,"#fee2e2",10)+T(115,66,"zu verbrauchen bis",12,dr)+T(115,98,"12.03.",30,dr)+T(115,148,"🐟",44)+G(ein(p,.35),T(225,112,"➜",32))+G(ein(p,.5),T(320,112,"🗑️",70)+T(320,152,"danach",16))+unten(p,"Verbrauchsdatum abgelaufen: nicht verkaufen",dr)),
"11_4":p=>karten(p,[["🌱","Umweltzeichen","ökologisch,","z. B. Blauer Engel",GR],["🏅","Gütezeichen","Mindestqualität,","RAL überwacht",GE],["®️","Marke","Zeichen eines","Herstellers",BL]])
};
window.FILMBILD=Object.assign(window.FILMBILD||{},Object.fromEntries(Object.entries(B).map(([k,f])=>["lf4_"+k,(p,sek)=>f(p,sek)])));
})();
