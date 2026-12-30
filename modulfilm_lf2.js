/* Eigene Grafiken für die Videoeinstiege LF 2 (Verkaufsgespräch). Schlüssel: lf2_<Modul>_<Szene>. */
(function(){"use strict";
const {c,ein,T,R,L,G,svg,GR,BL,GE,RO,OR,dg,dr,karten,ablauf,zwei}=window.FILMH;
const K=(x,y,r,f,s)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${s?` stroke="${s}" stroke-width="3"`:""}/>`;
const unten=(p,t,f=dg,a=.65)=>G(ein(p,a),T(200,206,t,t.length>44?14:16,f));
/* Sprechblase mit 1–3 Zeilen, Zipfel links oder rechts */
const blase=(x,y,w,zeilen,f=BL,rechts,g=14)=>{const h=zeilen.length*(g+6)+14,z=rechts?x+w-34:x+18;return R(x,y,w,h,f,14)+`<path d="M${z} ${y+h-2} l${rechts?18:-4} 18 l${rechts?-2:18} -18 z" fill="${f}"/>`+zeilen.map((t,i)=>T(x+w/2,y+g+9+i*(g+6),t,g)).join("");};
/* Kunde fragt / sagt etwas, Antwort der Verkäuferin */
const gespraech=(p,a,b,text,farbe)=>svg(G(ein(p,.05),blase(20,14,260,a,GE)+T(46,a.length*20+80,"🧑",40))+(b?G(ein(p,.4),blase(130,88,250,b,GR,true)+T(352,b.length*20+154,"🧑‍💼",40)):"")+unten(p,text,farbe,b?.7:.5));
/* Liste mit Haken oder Kreuz */
const liste=(p,titel,l,x)=>svg(T(200,30,titel,17,"#334155")+l.map((z,i)=>G(ein(p,.08+i*.15),R(60,44+i*(x||38),280,(x||38)-6,z[1]||BL,8)+T(200,44+i*(x||38)+((x||38)-6)/2+6,z[0],16))).join(""));
/* Treppe der acht Verkaufsphasen */
const PH=["Kontakt","Bedarf","Vorlage","Argumente","Preis","Einwände","Zusatz","Abschluss"];
const treppe=(p,hervor,text)=>svg(PH.map((n,i)=>{const x=10+i*48,h=72+i*13;return G(ein(p,.04+i*.06),R(x,184-h,44,h,hervor.includes(i)?OR:BL,4)+T(x+22,184-h-6,i+1,13)+`<text transform="translate(${x+27} 178) rotate(-90)" font-size="12" font-weight="700" fill="#111">${n}</text>`);}).join("")+unten(p,text));
/* Abstandsringe um eine Person */
const distanz=(p)=>svg([[150,"#dbeafe","über 3,60 m"],[108,"#dcfce7","bis 3,60 m"],[70,"#fef9c3","bis 1,20 m"],[38,"#fca5a5",""]].map((r,i)=>G(ein(p,.05+i*.12),`<ellipse cx="200" cy="100" rx="${r[0]}" ry="${r[0]*.62}" fill="${r[1]}"/>`)).join("")+T(200,113,"🧍",36)+G(ein(p,.55),L(238,100,330,40,dr,3)+T(336,34,"bis 0,60 m",15,dr))+unten(p,"Intimdistanz: nur Familie und Freunde",dr));

const B={
/* M1 Kommunizieren */
"1_1":p=>svg(T(80,140,"🧑‍💼",90)+G(ein(p,.2),blase(150,30,220,["Guten Tag!","Ich berate Sie gerne."],BL,false,18))+unten(p,"Die Sprache ist das wichtigste Werkzeug")),
"1_2":p=>karten(p,[["👂","Zuhören","aktiv","zuhören"],["🤝","Sprache","kunden-","orientiert",GR],["🎵","Stimme","gute Stimm-","technik",GE]]),
"1_3":p=>svg(G(ein(p,.05),blase(20,30,360,["Dieses Gerät ist sparsam."],"#f1f5f9",false,17)+T(350,60,"😐",26))+G(ein(p,.4),blase(20,104,360,["Damit sparen Sie jeden Monat Strom."],GR,true,15)+T(40,134,"😊",22))+unten(p,"Sie-Stil: Sie · Ihr · Ihnen")),
"1_4":p=>karten(p,[["🟢","Förderer","„Ich berate","Sie gern.“",GR],["🔴","Störer","belastet das","Gespräch",RO],["🫵","Sie-Stil","Sie, Ihr,","Ihnen",BL]]),
/* M2 Körpersprache */
"2_1":p=>karten(p,[["😊","Mimik","Gesicht",""],["👋","Gestik","Bewegungen","",GR],["🧍","Haltung","Körper","",GE],["🏷️","Preis","gehört NICHT","dazu ✗",RO]]),
"2_2":p=>svg(["😊","😠","😲","😕"].map((e,i)=>G(ein(p,.05+i*.15),K(55+i*97,90,42,GE)+T(55+i*97,108,e,52)+T(55+i*97,160,["freundlich","verärgert","erstaunt","unsicher"][i],13))).join("")+unten(p,"Mimik = Sprache des Gesichts")),
"2_3":(p,s)=>svg(T(200,150,"🧍",120)+`<g transform="rotate(${18*Math.sin(s*3)} 120 130)">${T(108,110,"👋",52)}</g>`+G(ein(p,.3),T(295,100,"👉",52))+G(ein(p,.5),T(300,160,"👍",44))+unten(p,"Gestik: Kopf, Arme, Hände, Finger")),
"2_4":p=>p<.45?karten(p*2,[["😊","Mimik","Spiel des","Gesichts"],["👋","Gestik","Kopf, Arm,","Hand, Finger",GR],["↔️","Intimdistanz","bis 0,60 m","Familie",RO]]):distanz((p-.45)*1.8),
/* M3 Verkaufsformen */
"3_1":p=>svg(T(200,100,"🛍️",70)+G(ein(p,.2),T(60,100,"🧑‍💼",50)+L(95,85,155,85,dg,4,"8 5"))+G(ein(p,.4),T(340,100,"🧍",50)+L(245,85,305,85,dg,4,"8 5"))+G(ein(p,.6),T(200,160,"WIE wird verkauft?",22,"#1d4ed8"))+unten(p,"Davon hängt auch das Gespräch ab")),
"3_2":p=>svg(R(60,90,280,86,"#e0f2fe",10,"#334155")+T(200,142,"🥩 🌭 🍖",40)+L(60,100,340,100,"#64748b",2)+G(ein(p,.2),T(200,80,"🧑‍💼",52))+G(ein(p,.45),T(370,150,"🧍",52))+unten(p,"offene Ware: Bedienung")),
"3_3":p=>svg(G(ein(p,.05),T(100,120,"🛋️",76))+G(ein(p,.2),T(250,120,"👗👔",54))+G(ein(p,.4),T(360,118,"👀",40))+G(ein(p,.55),T(200,166,"erst schauen, dann beraten",17,"#1d4ed8"))+unten(p,"Vorwahl")),
"3_4":p=>karten(p,[["🧑‍💼","Bedienung","ermittelt, legt","vor, berät"],["🛒","Selbstbedienung","nimmt selbst,","geht zur Kasse",GR],["👀","Vorwahl","erst Überblick,","dann Beratung",GE]]),
/* M4 Kontakt aufnehmen */
"4_1":p=>treppe(p,[0,1,2,3,4,5,6,7],"8 Phasen wie eine Treppe"),
"4_2":p=>treppe(p,[1],"Nach dem Kontakt: Bedarfsermittlung"),
"4_3":p=>treppe(p,[7],"Phase 8: Abschluss, Service, Abschied"),
"4_4":p=>karten(p,[["👋","allgemein","„Guten Tag, wie","kann ich helfen?“"],["👟","warenbezogen","„Dieses Modell","hat …“",GR],["⭐","1. Eindruck","wirkt direkt","auf den Erfolg",GE]]),
/* M5 Kaufmotive */
"5_1":p=>svg(T(80,130,"🧍",80)+G(ein(p,.2),K(150,60,6,GE)+K(172,48,10,GE)+R(190,14,190,80,GE,36)+T(285,62,"Warum? 💡",22))+G(ein(p,.45),T(270,150,"➜",30)+T(340,158,"🛍️",48))+unten(p,"Kaufmotiv = der Grund für den Kauf")),
"5_2":p=>svg(T(80,120,"🧠",74)+G(ein(p,.2),R(160,40,220,100,BL,12)+T(270,78,"⏱️ Zeit sparen",20)+T(270,116,"💶 Geld · Qualität",17))+unten(p,"rational = mit dem Verstand")),
"5_3":p=>svg(T(80,120,"❤️",70)+G(ein(p,.2),R(160,40,220,100,RO,12)+T(270,78,"👑 Geltung",20)+T(270,116,"Nachahmung · Spaß",17))+unten(p,"emotional = mit dem Gefühl",dr)),
"5_4":p=>zwei(p,["🧠","rational","Qualität, Preis, Zeit"],["❤️","emotional","Geltung, Spaß"],"Kaufmotiv = Grund für den Kauf"),
/* M6 Fragetechnik */
"6_1":p=>gespraech(p,["Welche Farbe gefällt Ihnen?"],["Ich mag Blau,","gern etwas dunkler."],"W-Frage → offene Antwort"),
"6_2":p=>gespraech(p,["Möchten Sie sich setzen?"],["Ja."],"geschlossen: nur Ja oder Nein"),
"6_3":p=>gespraech(p,["Sie wollen doch bestimmt","keine alte Ware!"],["Äh … nein?"],"suggestiv: „doch“, „bestimmt“ drängen",dr),
"6_4":p=>karten(p,[["❓","offen","„Was suchen","Sie genau?“"],["✅","geschlossen","„Passt Ihnen","die Größe?“",GE],["🔀","Alternativ","„Die rote oder","die blaue?“",GR]]),
/* M7 Bedarfsermittlung */
"7_1":p=>ablauf(p,[["❓","Wofür?"],["📅","Anlass?"],["📍","Wo?"],["🎯","Bedarf"]],3,"direkt: Fragekette"),
"7_2":p=>svg(T(70,130,"🧍",74)+G(ein(p,.2),T(150,108,"🤲",36)+T(205,110,"👟",60))+G(ein(p,.45),T(315,130,"🧑‍💼",66)+T(300,56,"👀",30))+unten(p,"indirekt: über den Kontakt mit der Ware")),
"7_3":p=>ablauf(p,[["👟","Testangebot"],["👀","Reaktion"],["🎯","Wunsch"]],0,"erst zeigen, dann beobachten"),
"7_4":p=>karten(p,[["❓","direkt","über eine","Fragekette"],["🤲","indirekt","über den Kontakt","mit der Ware",GR],["👟","Testangebot","zeigt die","Reaktion",GE]]),
/* M8 Warenvorlage */
"8_1":p=>zwei(p,["🗣️","Reden","ist Silber"],["🤲","Zeigen","ist Gold"],"schnell an die Ware!"),
"8_2":p=>karten(p,[["🔧","Aus-","probieren",""],["🧥","An-","probieren","",GR],["🤲","In die","Hände geben","",GE],["🧀","Kost-","proben","",BL]]),
"8_3":(p,s)=>svg(T(90,130,"🧍",74)+`<g transform="rotate(${6*Math.sin(s*9)} 230 100)">${R(170,70,110,44,"#16a34a",12)+R(278,84,44,14,"#64748b",3)+L(322,91,348,91,"#334155",5)+R(196,110,34,52,"#15803d",8)+R(184,156,62,22,"#1e293b",5)}</g>`+unten(p,"Akkuschrauber: selbst ausprobieren")),
"8_4":p=>karten(p,[["🔧","Ausprobieren","selbst","bedienen"],["🧥","Anprobieren","am Körper","tragen",GR],["🤲","In die Hand","Material","prüfen",GE]]),
/* M9 Verkaufsargumente */
"9_1":p=>svg(G(ein(p,.1),T(80,140,"🧑‍💼",70)+blase(130,30,230,["Gute Gründe geben"],GR,false,17))+G(ein(p,.45),T(300,150,"🤔➜😊",44))+unten(p,"überzeugen – nicht überreden")),
"9_2":p=>ablauf(p,[["🔩","Merkmal"],["➕","Vorteil"],["😊","Nutzen"]],2,"Die Reihenfolge merken: M – V – N"),
"9_3":p=>svg(T(130,150,"🧥",120)+G(ein(p,.3),K(130,100,30,"none",dr)+L(162,96,230,76,dr,3)+R(230,50,150,56,OR,10)+T(305,84,"Gore-Tex",20))+unten(p,"Merkmal: Das hat die Ware.")),
"9_4":p=>p<.5?ablauf(p*2,[["🔩","Membran"],["🌧️","wasserdicht"],["😊","bleibt trocken"]],-1,"Merkmal → Vorteil → Nutzen"):karten((p-.5)*2,[["🔩","Merkmal","Eigenschaft","der Ware"],["➕","Vorteil","was sie","kann",GR],["😊","Nutzen","was ICH","davon habe",GE]]),
/* M10 Preisnennung */
"10_1":(p)=>{const k=ein(p,.2,.4)*12;return svg(`<g transform="rotate(${-k} 200 70)">${L(80,70,320,70,"#334155",6)}${R(40,74,100,44,GE,8)+T(90,103,"💶 Preis",16)}${R(260,74,100,44,GR,8)+T(310,103,"😊 Nutzen",16)}</g>`+L(200,70,200,166,"#334155",8)+R(160,164,80,12,"#334155",4)+unten(p,"Zählt der Nutzen mehr, ist der Preis okay"));},
"10_2":p=>svg(G(ein(p,.05),R(70,16,260,50,"#fde68a",22)+T(200,48,"😊 Nutzen",19))+G(ein(p,.45),R(90,74,220,46,OR,6)+T(200,105,"89,90 €",22))+G(ein(p,.25),R(70,128,260,50,"#fde68a",22)+T(200,160,"😊 Nutzen",19))+unten(p,"Sandwich: Preis in die Mitte")),
"10_3":p=>svg(R(70,20,260,150,"#fee2e2",16)+T(200,70,"SONDERANGEBOT",24,dr)+G(ein(p,.2),T(200,112,"79,–",26,"#64748b")+L(170,104,232,104,dr,4))+G(ein(p,.45),T(200,156,"nur 39,–",34,dr))+unten(p,"Preis gleich am Anfang nennen")),
"10_4":p=>karten(p,[["🤏","Verkleinern","nur 30 Cent","am Tag"],["⚖️","Vergleichen","mit teurerer","Ware",GE],["🧩","Zerlegen","in mehrere","Leistungen",GR]]),
/* M11 Einwände */
"11_1":p=>gespraech(p,["Ist die nicht zu dünn?"],["Gute Frage! Das Material","hält sehr warm."],"Einwand = Interesse = Chance"),
"11_2":p=>karten(p,[["👕","Ware","Qualität",""],["💶","Preis","Preis und","Leistung",GE],["🏬","Geschäft","","",GR],["🧑‍💼","Personal","","",BL]]),
"11_3":p=>gespraech(p,["Ich komme morgen wieder."],null,"meistens ein Vorwand: höflich gehen",dr),
"11_4":p=>karten(p,[["👍","Ja-aber","zustimmen,","dann Argument"],["⚖️","Vergleich","mit anderer","Ware",GE],["❓","Gegenfrage","„Was genau","stört Sie?“",GR]]),
/* M12 Beschwerden / Vier-Schritt-Methode */
"12_1":p=>ablauf(p,[["🔎","echt?"],["🤝","Verständnis"],["💬","Argument"],["✅","Zustimmung?"]],0,"Schritt 1: echt oder unecht?"),
"12_2":p=>liste(p,"Was gehört zum guten Umgang?",[["✓ zuhören und prüfen",GR],["✓ Meinung respektieren",GR],["✓ freundlich antworten",GR],["✗ „Da irren Sie sich!“",RO]]),
"12_3":p=>svg(T(130,140,"🥾",96)+G(ein(p,.2),T(208,70,"⚡",40))+G(ein(p,.4),blase(230,40,150,["„Er drückt!“"],RO,false,17))+unten(p,"Drückt der Schuh, hilft kein Argument",dr)),
"12_4":p=>karten(p,[["🔎","Prüfen","echt oder","unecht?"],["👋","unecht","freundlicher","Abgang",GE],["🫥","verborgen","nicht","ausgesprochen",GR]]),
/* M13 Zusatzangebote */
"13_1":p=>zwei(p,["📷","Hauptware","das will der Kunde"],["🔋","Ergänzung","ohne sie geht es nicht"],"Ergänzung = notwendig"),
"13_2":p=>svg(T(110,130,"🖋️",90)+G(ein(p,.3),T(200,120,"➕",36))+G(ein(p,.45),R(262,60,34,100,"#1d4ed8",14)+R(268,44,22,22,"#94a3b8",4)+T(279,186,"Patrone",15))+unten(p,"Ohne Patrone schreibt der Füller nicht")),
"13_3":p=>svg(T(100,130,"📱",90)+G(ein(p,.3),T(200,110,"➕",36))+G(ein(p,.45),R(260,30,80,140,"none",16,"#16a34a")+T(300,110,"🛡️",44))+unten(p,"Zusatz = mehr Nutzen (Schutzhülle)")),
"13_4":p=>karten(p,[["🔋","Ergänzung","notwendig zum","Benutzen"],["🛡️","Zusatz","erhöht den","Nutzen",GR],["🔁","Alternative","wenn die Ware","fehlt",GE]]),
/* M14 Kaufabschluss */
"14_1":p=>svg(T(90,130,"🧍",84)+G(ein(p,.3),T(190,110,"🤚",40)+T(260,120,"👛",70))+G(ein(p,.55),T(340,70,"❗",44))+unten(p,"Griff zum Geldbeutel = Kaufsignal")),
"14_2":p=>gespraech(p,["Kann ich mit Karte zahlen?"],["Aber gern!"],"Frage nach Zahlung = Kaufsignal"),
"14_3":p=>liste(p,"6 Abschlusstechniken",[["1 Ja-Fragen · 2 Auswahl kleiner",BL],["3 Alternativfrage · 4 Zusammenfassen",GR],["5 Empfehlung · 6 Kaufaufforderung",GE]],44),
"14_4":p=>karten(p,[["👍","Ja-Fragen","Kunde sagt","immer „Ja“"],["🔀","Alternativ","zwei gute","Möglichkeiten",GE],["📋","Zusammen","Vorzüge","wiederholen",GR]]),
/* M15 Service */
"15_1":p=>karten(p,[["🅿️","allgemein","für alle","Kunden"],["💳","Zahlung","leichter","bezahlen",GE],["📦","warenbezogen","zur gekauften","Ware",GR]]),
"15_2":p=>svg(R(40,30,320,140,"#475569",10)+[0,1,2,3].map(i=>L(60+i*94,44,60+i*94,156,"#fff",3)).join("")+G(ein(p,.2),T(106,120,"🚗",44))+G(ein(p,.4),T(200,120,"🚙",44))+G(ein(p,.55),R(266,62,70,70,"#1d4ed8",8)+T(301,113,"P",46,"#fff"))+unten(p,"kostenlose Parkplätze: für alle")),
"15_3":p=>svg(T(90,130,"📦",70)+G(ein(p,.2),T(180,110,"➜",30))+G(ein(p,.35),T(260,130,"🧰",54))+G(ein(p,.55),T(346,130,"🛏️",60))+unten(p,"Möbel aufbauen: hängt an der Ware")),
"15_4":p=>karten(p,[["🛒","allgemein","z. B. Einkaufs-","wagen"],["💳","Zahlung","z. B.","Girocard",GE],["✂️","warenbezogen","z. B.","Änderungen",GR]])
};
window.FILMBILD=Object.assign(window.FILMBILD||{},Object.fromEntries(Object.entries(B).map(([k,f])=>["lf2_"+k,(p,sek)=>f(p,sek)])));
})();
