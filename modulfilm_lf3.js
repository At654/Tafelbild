/* Eigene Grafiken für die Videoeinstiege LF 3 (Kasse). Schlüssel: lf3_<Modul>_<Szene>. Alles hängt nur an p/Sekunden. */
(function(){"use strict";
const c=v=>Math.max(0,Math.min(1,v)),ein=(p,a,d=.1)=>c((p-a)/d);
const T=(x,y,t,g=14,f="#111",a="middle",w=700)=>`<text x="${x}" y="${y}" font-size="${g}" fill="${f}" font-weight="${w}" text-anchor="${a}">${t}</text>`;
const R=(x,y,w,h,f="#f1f5f9",r=8,s)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"${s?` stroke="${s}" stroke-width="3"`:""}/>`;
const L=(x1,y1,x2,y2,f="#334155",w=3,d)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${f}" stroke-width="${w}"${d?` stroke-dasharray="${d}"`:""}/>`;
const G=(o,i)=>`<g opacity="${o}" transform="translate(0 ${(1-o)*14})">${i}</g>`;
const svg=i=>`<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg">${R(0,0,400,220,"#fff",14)}${i}</svg>`;
const GR="#dcfce7",BL="#dbeafe",GE="#fef9c3",RO="#fee2e2",OR="#fdba74",dg="#166534",dr="#b91c1c";

/* ---------- Bausteine ---------- */
/* Karten nebeneinander: [Zeichen, Titel, Zeile1, Zeile2, Farbe] */
const karten=(p,l)=>{const n=l.length,w=(388-(n-1)*8)/n;return svg(l.map((k,i)=>{const x=6+i*(w+8),m=x+w/2;return G(ein(p,.05+i*.2),R(x,14,w,192,k[4]||BL)+T(m,76,k[0],42)+T(m,118,k[1],k[1].length*9>w?w/k[1].length*1.75:17)+[k[2],k[3]].map((z,j)=>z?T(m,150+j*24,z,Math.min(14,w/z.length*1.8),"#334155","middle",600):"").join(""));}).join(""));};
/* Ablauf mit Pfeilen: [Zeichen, Wort]; hervor = Nummer des wichtigen Schritts */
const ablauf=(p,l,hervor,unten)=>{const n=l.length,w=(388-(n-1)*22)/n;return svg(l.map((k,i)=>{const x=6+i*(w+22),m=x+w/2;return G(ein(p,.05+i*.2),R(x,44,w,112,i===hervor?OR:BL)+T(m,98,k[0],36)+T(m,138,k[1],Math.min(15,w/k[1].length*1.75))+(i?T(x-11,108,"➜",20):""));}).join("")+(unten?G(ein(p,.7),T(200,192,unten,17,dg)):""));};
/* Rechenweg Zeile für Zeile, Ergebnis grün */
const rechnen=(p,titel,zeilen,erg,zeichen)=>svg(T(200,30,titel,17,"#334155")+zeilen.map((z,i)=>G(ein(p,.08+i*.2),T(zeichen?180:200,72+i*34,z,z.length>30?17:22))).join("")+(zeichen?T(372,100,zeichen,40):"")+G(ein(p,.12+zeilen.length*.2),R(60,156,280,46,GR,10,dg)+T(200,187,erg,erg.length>24?18:24,dg)));
/* Kassenbon */
const bon=(p,zeilen,mark,pfeil)=>{let o=R(96,8,208,204,"#fffef7",4,"#94a3b8")+T(200,30,"KAUFHAUS HANSA",13);zeilen.forEach((z,i)=>{const y=56+i*24;o+=G(ein(p,.05+i*.1),(i===mark?R(102,y-16,196,22,OR,4):"")+T(108,y,z[0],12,"#111","start",600)+T(292,y,z[1],12,"#111","end",600));});return svg(o+(pfeil?G(ein(p,.65),T(48,120,pfeil,30)):""));};
/* Geldschein; teil = hervorgehobenes Merkmal */
function schein(p,teil,text){const hi=k=>teil===k||teil==="alle";const ring=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${dr}" stroke-width="4" stroke-dasharray="8 5" opacity="${ein(p,.3)}"/>`;
 return svg(R(40,30,320,140,"#bfdbfe",10,"#1d4ed8")+T(80,70,"50",30,"#1e3a8a")+T(128,58,"EURO",14,"#1e3a8a")+L(196,30,196,170,"#64748b",5,"14 6")+`<g opacity=".45">${T(130,132,"👤",54)}</g>`+R(300,36,34,128,"#cbd5e1",6)+T(317,82,"50",15)+T(317,130,"👤",24)+`<text x="76" y="150" font-size="34" font-weight="800" fill="${"hsl("+(150+60*Math.sin(p*14))+" 80% 30%)"}">50</text>`+
 (hi("wasser")?ring(130,112,40):"")+(hi("smaragd")?ring(96,138,30):"")+(hi("holo")?ring(317,100,44):"")+(hi("relief")?ring(120,56,48):"")+(hi("faden")?ring(196,100,22):"")+G(ein(p,.5),T(200,202,text,18,dr)));}
/* Altersstrahl von 0 bis 20 Jahren */
const strahl=(p,teile,marke,oben)=>{const x=a=>20+a*18;return svg(T(200,32,oben,17)+teile.map((t,i)=>G(ein(p,.08+i*.2),R(x(t[0]),86,x(t[1])-x(t[0])-3,44,t[3],6)+T((x(t[0])+x(t[1]))/2,112,t[2],Math.min(14,(x(t[1])-x(t[0]))/t[2].length*1.8)))).join("")+[0,7,14,16,18].map(a=>T(x(a),152,a,13)+L(x(a),130,x(a),138)).join("")+(marke!=null?G(ein(p,.6),T(x(marke),78,"▼",24,dr)+T(x(marke),56,marke+" Jahre",16,dr)):""));};
/* Waage / Gegenüberstellung mit großem Ergebnis */
const zwei=(p,a,b,unten)=>svg(G(ein(p,.05),R(12,16,180,150,BL)+T(102,70,a[0],40)+T(102,110,a[1],18)+T(102,138,a[2],13,"#334155","middle",600))+G(ein(p,.3),R(208,16,180,150,GE)+T(298,70,b[0],40)+T(298,110,b[1],18)+T(298,138,b[2],13,"#334155","middle",600))+G(ein(p,.6),T(200,200,unten,18,dg)));

const B={
/* M1 Kasse und Bon */
"1_1":p=>svg(R(40,50,170,100,"#fff",6,"#111")+Array.from({length:30},(_,i)=>L(55+i*4.7,64,55+i*4.7,122,"#111",[1,3,2,1][i%4])).join("")+T(125,140,"4 012345 678901",13)+L(40,64+70*ein(p,.1,.5),210,64+70*ein(p,.1,.5),dr,3)+G(ein(p,.55),T(248,108,"➜",30)+R(272,62,116,76,GR)+T(330,92,"GTIN",20,dg)+T(330,118,"13 Ziffern",13))+T(200,192,"Scanner liest den Strichcode",17)),
"1_2":p=>ablauf(p,[["📦","Artikel"],["🔎","Scanner"],["💻","Warenwirtschaft"],["💶","Preis"]],2,"Preis aus dem Artikelstamm (PLU)"),
"1_3":p=>svg(R(34,60,150,110,"#e2e8f0")+R(50,74,118,34,"#065f46",4)+T(109,97,"24,90 €",18,"#fff")+[0,1,2].map(r=>[0,1,2].map(k=>R(56+k*38,116+r*17,30,12,"#64748b",3)).join("")).join("")+G(ein(p,.2),`<path d="M290 40 L352 62 V112 Q348 160 290 188 Q232 160 228 112 V62 Z" fill="${GR}" stroke="${dg}" stroke-width="5"/>`+T(290,108,"🔒",40)+T(290,152,"TSE",22,dg))+G(ein(p,.55),T(206,120,"➜",26)+T(200,208,"Kassendaten sind geschützt · Pflicht seit 2020",14))),
"1_4":p=>karten(p,[["▮▯▮▮","GTIN","13 Stellen","unter dem Strichcode"],["🔒","TSE","gegen","Manipulation",GR],["🖥️","Kundendisplay","zeigt Artikel","und Preis",GE]]),
/* M2 Kassieren */
"2_1":p=>zwei(p,["🧰","Vorbereiten","Kasse · Wechselgeld · Bonrolle"],["🗄️","Warenpflege","Warenträger auffüllen"],"Auffüllen gehört NICHT zur Kasse"),
"2_2":p=>ablauf(p,[["💶","Geld"],["🗣️","laut nennen"],["🔦","prüfen"],["👀","sichtbar ablegen"]],1),
"2_3":p=>ablauf(p,[["💶","Schein ablegen"],["🧮","Rückgeld"],["🤝","geben"],["🗃️","Schein in Kasse"]],3,"erst zum Schluss – kein Streit"),
"2_4":p=>karten(p,[["📋","Anweisung","Regeln des","Betriebs"],["🪙","Wechselgeld","vorher","gezählt",GR],["📎","Halter","Schein bis zum","Rückgeld",GE]]),
/* M3 Falschgeld */
"3_1":p=>karten(p,[["✋","Fühlen","Relief","ertasten"],["👁️","Sehen","gegen das","Licht",GE],["🔄","Kippen","Farbe","wechselt",GR]]),
"3_2":p=>schein(p,"wasser","Wasserzeichen: Porträt im Gegenlicht"),
"3_3":p=>schein(p,"smaragd","Kippen: Die Smaragdzahl wechselt die Farbe"),
"3_4":p=>schein(p,p<.35?"relief":p<.65?"wasser":"holo",p<.35?"Relief: ertasten":p<.65?"Wasserzeichen: sehen":"Hologramm: kippen"),
/* M4 Karte */
"4_1":(p,s)=>svg(R(230,40,110,140,"#334155",12)+R(244,54,82,40,"#065f46",4)+T(285,81,")))",22,"#fff")+G(1,`<g transform="translate(${30+110*ein(p,.1,.4)} 80)">${R(0,0,90,58,"#1d4ed8")+T(45,37,"💳",24)}</g>`)+[0,1,2].map(i=>`<path d="M${196+i*14} 82 q10 18 0 36" fill="none" stroke="${dg}" stroke-width="4" opacity="${ein(p,.5)*(.4+.6*Math.abs(Math.sin(s*3-i)))}"/>`).join("")+T(200,205,"nur ans Lesegerät halten (NFC)",16)),
"4_2":p=>ablauf(p,[["💳","girocard"],["🔢","PIN"],["✅","bezahlt"]],1,"= Electronic Cash („EC-Cash“)"),
"4_3":p=>svg(G(ein(p,.05),R(14,40,110,110,GR)+T(69,90,"🏬",36)+T(69,132,"Betrieb",15))+G(ein(p,.3),R(276,40,110,110,BL)+T(331,90,"💳",36)+T(331,132,"Kartenfirma",15))+G(ein(p,.5),T(200,80,"− Gebühren",20,dr)+L(130,95,270,95,dr,4,"9 6")+T(200,130,"⏳ Geld später",16))+T(200,195,"Nachteil für den Betrieb",17)),
"4_4":p=>karten(p,[["💳","girocard","sofort vom","Girokonto"],["🗓️","Kreditkarte","gesammelt,","später",GE],["🎁","Kundenkarte","Punkte und","Rabatte",GR]]),
/* M5 Jugendschutz */
"5_1":p=>strahl(p,[[0,16,"kein Bier, kein Wein",RO],[16,20,"ab 16",GR]],16,"Bier · Wein · Sekt 🍺"),
"5_2":p=>strahl(p,[[0,18,"nicht verkaufen",RO],[18,20,"ab 18",GR]],18,"Pralinen mit Branntwein 🍬"),
"5_3":p=>strahl(p,[[0,18,"kein Tabak",RO],[18,20,"ab 18",GR]],15,"Zigaretten für den Vater? 🚭 Nein!"),
"5_4":p=>karten(p,[["🔞","Jugendschutz","Altersgrenze","prüfen",RO],["🛒","Diebstahl","freundlich in den","Wagen schauen",GE],["🤝","Hilfe","zählen und","einpacken",GR]]),
/* M6 Abrechnung */
"6_1":p=>rechnen(p,"Am Ende des Tages",["Bareinnahmen = Tageslosung","+ Kartenzahlungen"],"= Tagesumsatz","💶"),
"6_2":p=>rechnen(p,"Kassenbericht",["Geld in der Kasse","− Wechselgeld (schon morgens da)"],"Wechselgeld abziehen","🪙"),
"6_3":p=>svg(R(30,70,130,100,"#e2e8f0")+T(95,128,"Kasse",18)+R(250,70,120,100,GE)+T(310,110,"🔐",32)+T(310,148,"Tresor",16)+`<g transform="translate(${100+180*ein(p,.15,.4)} ${60-40*Math.sin(Math.PI*ein(p,.15,.4))})">${T(0,0,"💶",30)}</g>`+G(ein(p,.6),T(200,204,"Abschöpfung wird addiert: eingenommen!",16,dg))),
"6_4":p=>karten(p,[["🌅","Wechselgeld","morgens schon","in der Kasse"],["📤","Abschöpfung","tagsüber","herausgenommen",GE],["📊","Tagesumsatz","bar + Karte","zusammen",GR]]),
/* M7 Geschäftsfähigkeit */
"7_1":p=>zwei(p,["👶","Geburt","Rechtsfähigkeit beginnt"],["⚖️","Rechte + Pflichten","jeder Mensch"],"Rechtsfähig ab der Geburt"),
"7_2":p=>strahl(p,[[0,7,"geschäftsunfähig",RO],[7,18,"beschränkt",GE],[18,20,"voll",GR]],7,"Geschäftsfähigkeit"),
"7_3":p=>strahl(p,[[0,7,"geschäftsunfähig",RO],[7,18,"beschränkt",GE],[18,20,"voll",GR]],6,"Emma kauft ein Puzzle 🧩 → nichtig"),
"7_4":p=>karten(p,[["🧒","unter 7","geschäfts-","unfähig",RO],["🧑","7 bis 17","beschränkt","geschäftsfähig",GE],["🧑‍💼","ab 18","voll","geschäftsfähig",GR]]),
/* M8 Rechtsgeschäfte */
"8_1":p=>zwei(p,["🙋","Wille 1","„Ich kaufe.“"],["🙋‍♂️","Wille 2","„Ich verkaufe.“"],"🤝 zwei Willenserklärungen = Vertrag"),
"8_2":p=>svg(R(20,130,360,36,"#475569")+L(20,148,380,148,"#94a3b8",3,"18 12")+`<g transform="translate(${40+150*ein(p,.1,.45)} 122)">${T(0,0,"🥫🍞",40)}</g>`+G(ein(p,.55),T(300,80,"🛒 ➜ 💬",32)+T(200,44,"Ohne Worte: „Ich will kaufen.“",18))+T(200,200,"schlüssiges Handeln",17,dg)),
"8_3":p=>svg(G(ein(p,.05),R(90,30,220,130,"#f1f5f9",10,"#64748b")+T(200,70,"📄 Vertrag",22))+G(ein(p,.35),L(80,20,320,170,dr,10)+L(320,20,80,170,dr,10))+G(ein(p,.6),T(200,200,"nichtig = von Anfang an ungültig",18,dr))),
"8_4":p=>karten(p,[["😂","Scherz","nicht ernst","→ nichtig",RO],["🎭","Täuschung","anfechtbar","1 Jahr",GE],["✏️","Irrtum","anfechtbar","unverzüglich",BL]]),
/* M9 Kaufvertrag */
"9_1":p=>ablauf(p,[["🙋","Antrag"],["👍","Annahme"],["🤝","Kaufvertrag"]],2,"zwei übereinstimmende Willenserklärungen"),
"9_2":p=>svg(R(40,20,220,160,"#bae6fd",6,"#334155")+T(100,120,"👗",54)+T(200,120,"👜",44)+R(150,140,90,28,"#fff",4)+T(195,160,"39,90 €",15)+G(ein(p,.3),T(322,90,"🚶",60))+G(ein(p,.55),T(200,208,"Schaufenster = Aufforderung, noch kein Angebot",15,dr))),
"9_3":p=>ablauf(p,[["🛒","aufs Band"],["🔎","scannen"],["🤝","Vertrag"]],0,"Band = Antrag · Scannen = Annahme"),
"9_4":p=>karten(p,[["❓","Anfrage","unverbindlich","zählt nie","#f1f5f9"],["1️⃣","Antrag","erste verbindliche","Erklärung",BL],["2️⃣","Annahme","jetzt gibt es","den Vertrag",GR]]),
/* M10 Besitz und Eigentum */
"10_1":p=>zwei(p,["📜","Eigentum","rechtliche Herrschaft"],["❓","Frage","Wem gehört die Sache?"],"Eigentum = gehören"),
"10_2":p=>zwei(p,["✊","Besitz","tatsächliche Herrschaft"],["❓","Frage","Wer hat die Sache?"],"Besitz = haben"),
"10_3":p=>svg(T(200,120,"🏠",100)+G(ein(p,.15),T(70,110,"🧑",52)+T(70,150,"Mieter",17)+T(70,174,"Besitzer",18,dg))+G(ein(p,.45),T(330,110,"🧓",52)+T(330,150,"Vermieter",17)+T(330,174,"Eigentümer",18,"#1d4ed8"))),
"10_4":p=>karten(p,[["✊","Besitzer","hat die","Sache",GR],["📜","Eigentümer","ihm gehört","die Sache",BL],["⏳","Vorbehalt","Eigentum beim","Verkäufer bis Zahlung",GE]]),
/* M11 Rechen-Start */
"11_1":p=>rechnen(p,"Kaufmännisch runden",["12,34|5 €","die 5 → aufrunden ⬆"],"12,35 €"),
"11_2":p=>rechnen(p,"Kaufmännisch runden",["7,99|4 €","die 4 → abrunden ⬇"],"7,99 €"),
"11_3":p=>rechnen(p,"Gramm in Kilogramm",["1.000 g = 1 kg","125 g : 1.000"],"= 0,125 kg","⚖️"),
"11_4":p=>karten(p,[["➕","insgesamt","addieren",""],["➖","Rückgeld","subtrahieren","",GE],["✖️","Preis × Menge","multiplizieren","",GR]]),
/* M12 Dreisatz */
"12_1":p=>rechnen(p,"Dreisatz: erst auf 1",["3 kg  =  5,70 €","5,70 € : 3"],"1 kg = 1,90 €","🍎"),
"12_2":p=>rechnen(p,"Dreisatz: dann mal 5",["3 kg  =  5,70 €","1 kg  =  1,90 €","1,90 € × 5"],"5 kg = 9,50 €","🍎"),
"12_3":p=>rechnen(p,"Grundpreis je Liter",["750 ml = 0,75 l","5,10 € : 0,75"],"6,80 € je 1 l","🧃"),
"12_4":p=>karten(p,[["🏷️","Grundpreis","Preis :","Menge in kg"],["🥕","lose Ware","Preis je kg ×","Menge in kg",GR],["📈","Prämie","alt : alter Umsatz","× neuer Umsatz",GE]]),
/* M13 Prozentwert */
"13_1":p=>kuchen(p,1,"100 %","Grundwert = das Ganze („von …“)"),
"13_2":p=>rechnen(p,"1 % von 350 €",["100 % = 350 €","350 € : 100"],"1 % = 3,50 €"),
"13_3":p=>rechnen(p,"20 % von 45,00 €",["45,00 € : 100 = 0,45 €","0,45 € × 20"],"= 9,00 €"),
"13_4":p=>karten(p,[["⭕","Grundwert","das Ganze","100 %"],["%","Prozentsatz","die Zahl","mit %",GE],["🍰","Prozentwert","der Teil","€, Stück, kg",GR]]),
/* M14 */
"14_1":p=>rechnen(p,"Prozentsatz-Formel",["p = Prozentsatz · P = Teil · G = Ganzes"],"p = P × 100 : G"),
"14_2":p=>kuchen(p,.25,"25 %","45 × 100 : 180 = 25 % der Kunden"),
"14_3":p=>rechnen(p,"Preis sinkt: 50 € → 40 €",["Unterschied: 10 €","10 × 100 : 50"],"= 20 %","📉"),
"14_4":p=>karten(p,[["%","Prozentsatz","P × 100 : G",""],["⭕","Grundwert","P : p × 100","",GE],["🏷️","vor 10 % Rabatt","neuer Preis",": 90 × 100",GR]]),
/* M15 */
"15_1":p=>rechnen(p,"20 % Coupon auf 64,90 €",["100 % − 20 % = 80 %","64,90 : 100 × 80"],"= 51,92 €","🎟️"),
"15_2":p=>rechnen(p,"3 % Skonto auf 3.820 €",["100 % − 3 % = 97 %","3.820 : 100 × 97"],"= 3.705,40 €","⏱️"),
"15_3":p=>svg(T(200,32,"Bruttopreis bei 19 % USt",17)+R(30,80,270*ein(p,.05,.25),60,BL,4)+R(300,80,70*ein(p,.4,.2),60,OR,4)+G(ein(p,.2),T(165,116,"netto 100 %",18))+G(ein(p,.5),T(335,116,"19 %",15))+G(ein(p,.7),L(30,158,370,158,dg,4)+T(200,192,"brutto = 119 %",24,dg))),
"15_4":p=>karten(p,[["🏷️","Rabatt","Nachlass","beim Kauf",GE],["⏱️","Skonto","Nachlass für","schnelles Zahlen",GR],["🧾","netto","ohne","Umsatzsteuer",BL]]),
/* M16 Durchschnitt */
"16_1":p=>svg([3000,3500,4000].map((v,i)=>{const h=v/30*ein(p,.05+i*.12,.2);return R(70+i*90,160-h,60,h,BL,4)+T(100+i*90,180,v.toLocaleString("de-DE")+" €",13);}).join("")+G(ein(p,.55),L(50,160-3500/30,350,160-3500/30,dr,3,"9 6")+T(200,208,"10.500 : 3 = Ø 3.500 €",18,dg))),
"16_2":p=>svg(T(200,32,"Öffnungszeit 🕘",18)+R(20,80,160*ein(p,.05,.3),46,GR,5)+R(230,80,150*ein(p,.35,.3),46,GR,5)+T(100,110,"4,5 h",18)+T(305,110,"5 h",18)+T(205,110,"Pause",12)+T(20,148,"9:00",12,"#111","start")+T(180,148,"13:30",12,"#111","end")+T(230,148,"15:00",12,"#111","start")+T(380,148,"20:00",12,"#111","end")+G(ein(p,.7),T(200,195,"4,5 + 5 = 9,5 Stunden",20,dg))),
"16_3":p=>rechnen(p,"Kunden je Stunde",["1.767 Kunden","1.767 : 9,5 Stunden"],"= 186 Kunden je Stunde","🚶"),
"16_4":p=>karten(p,[["🕐","je Stunde","Kunden :","Stunden"],["🧑","je Kunde","Umsatz :","Kunden",GE],["📐","je m²","Umsatz :","Fläche",GR]]),
/* M17 Verteilung */
"17_1":p=>ablauf(p,[["➕","Anteile addieren"],["1️⃣","Wert von 1"],["✖️","je Anteil"]],0),
"17_2":p=>rechnen(p,"6.000 € auf 3.000 m²",["Kosten : Fläche","6.000 € : 3.000"],"1 m² = 2,00 €","📐"),
"17_3":p=>svg(R(30,30,340,110,"#f1f5f9",4,"#334155")+R(30,30,90.7*ein(p,.1,.3)*1,110,OR,4)+T(76,92,"800 m²",16)+T(245,92,"gesamt 3.000 m²",15)+G(ein(p,.55),T(200,176,"Drogerie: 800 × 2 € = 1.600 €",20,dg))),
"17_4":p=>karten(p,[["📐","Fläche","in m²",""],["⚖️","Gewicht","in kg","",GE],["👥","Köpfe","Anzahl der","Personen",GR]]),
/* M18 Prüfungsmix */
"18_1":p=>rechnen(p,"Soll-Bestand",["112 × 12,75 € = 1.428,00 €","287 × 9,95 € = 2.855,65 €","+ 270 € Wechselgeld"],"Soll = 4.553,65 €"),
"18_2":p=>zwei(p,["💶","Ist","4.452,65 €"],["📋","Soll","4.553,65 €"],"Ist − Soll = Fehlbetrag 101,00 €"),
"18_3":p=>rechnen(p,"Umtausch: 4 Tassen",["neu: 4 × 17,95 € = 71,80 €","alt: 4 × 12,95 € = 51,80 €"],"Zuzahlung 20,00 €","☕"),
"18_4":p=>karten(p,[["⚖️","Differenz","Ist −","Soll",RO],["🔁","Zuzahlung","neu −","alt",GE],["📊","Tagesumsatz","bar + Abschöpfung","− Wechselgeld + Karte",GR]])
};
function kuchen(p,anteil,zahl,text){const a=2*Math.PI*anteil*ein(p,.1,.5),x=200+75*Math.sin(a),y=100-75*Math.cos(a);
 return svg(`<circle cx="200" cy="100" r="75" fill="${BL}"/>`+(a>=6.28?`<circle cx="200" cy="100" r="75" fill="${OR}"/>`:`<path d="M200 100 L200 25 A75 75 0 ${a>Math.PI?1:0} 1 ${x} ${y} Z" fill="${OR}"/>`)+G(ein(p,.55),T(200,110,zahl,28))+G(ein(p,.65),T(200,205,text,17,dg)));}
window.FILMBILD=Object.assign(window.FILMBILD||{},Object.fromEntries(Object.entries(B).map(([k,f])=>["lf3_"+k,(p,sek)=>f(p,sek)])));
})();
