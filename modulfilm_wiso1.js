/* Eigene Grafiken für die Videoeinstiege WiSo 1 (Grundrechte C1–4, Ausbildung und Mitbestimmung M1–12). Schlüssel: wiso1_<Modul>_<Szene>. */
(function(){"use strict";
const {ein,T,R,L,G,svg,GR,BL,GE,RO,OR,dg,dr,K,unten,blase,liste,skala,karten,ablauf,rechnen,zwei}=window.FILMH;
/* großer Paragraf / großes Zeichen mit Aussage */
const gross=(p,z,oben,text,f=dg)=>svg(G(ein(p,.05),K(200,82,62,BL)+T(200,108,z,oben&&oben.length<4?58:70))+(oben?G(ein(p,.35),T(200,172,oben,20,"#1d4ed8")):"")+unten(p,text,f));
const schild=(p,z,titel,text,f)=>svg(R(60,18,280,150,f||GE,14,"#334155")+T(200,80,z,52)+G(ein(p,.3),T(200,138,titel,titel.length>24?16:21))+unten(p,text));
const B={
/* C1 Grundrechte */
"c1_1":p=>svg(T(80,150,"🧑",90)+G(ein(p,.2),blase(140,24,240,["Ich finde das","nicht richtig."],BL,false,18))+unten(p,"höflich sagen: Meinungsfreiheit")),
"c1_2":p=>schild(p,"📜","Die Würde des Menschen","ist unantastbar (Artikel 1 GG)",BL),
"c1_3":p=>svg([["🧑🏻",60],["👩🏽",130],["🧔🏿",200],["👵🏼",270],["👶🏾",340]].map((e,i)=>G(ein(p,.05+i*.1),T(e[1],110,e[0],52))).join("")+G(ein(p,.6),T(200,166,"🤝",40))+unten(p,"für alle Menschen (viele für jeden)")),
"c1_4":p=>schild(p,"📕","Grundgesetz (GG)","hier stehen die Grundrechte"),
/* C2 Bürgerschaftswahl */
"c2_1":p=>skala(p,"Wählen in Bremen 🗳️",24,[[0,16,"noch nicht",RO],[16,24,"wählen",GR]],[0,16,18],16,"Jahre"),
"c2_2":p=>svg([1,2,3,4].map(i=>G(ein(p,.05+i*.12),R(20+(i-1)*92,50,84,100,BL,10)+T(62+(i-1)*92,95,"🗓️",32)+T(62+(i-1)*92,136,"Jahr "+i,15))).join("")+unten(p,"eine Wahlperiode = 4 Jahre")),
"c2_3":p=>svg(R(90,12,220,166,"#fff",8,"#334155")+T(200,40,"Stimmzettel",17)+[0,1,2,3,4].map(i=>R(110,52+i*24,18,18,"#f1f5f9",3,"#334155")+G(ein(p,.15+i*.1),T(119,67+i*24,"✗",18,dr))+L(140,62+i*24,290,62+i*24,"#94a3b8",5)).join("")+unten(p,"5 Stimmen")),
"c2_4":p=>zwei(p,["📜","Gesetze","für das Land Bremen"],["🏛️","Senat","die Regierung wählen"],"Aufgaben der Bürgerschaft"),
/* C3 Wahl-Werkstatt */
"c3_1":p=>karten(p,[["📚","mehrere","Programme","lesen ✓",GR],["⚖️","vergleichen","Aussagen","prüfen ✓",GR],["📱","nur 1 Video","reicht","nicht ✗",RO]]),
"c3_2":p=>ablauf(p,[["📝","beantragen"],["✉️","ankreuzen"],["📮","abschicken"]],0,"Briefwahl: wählen ohne Wahllokal"),
"c3_3":p=>zwei(p,["🙋","Du","deine Meinung"],["🏛️","Parteien","ihre Programme"],"Wahl-O-Mat vergleicht beides"),
"c3_4":p=>svg(T(200,120,"🧠",60)+[["📰",60,60],["📺",340,60],["🌐",60,160],["🗣️",340,160]].map((e,i)=>G(ein(p,.05+i*.12),T(e[1],e[2],e[0],42)+L(e[1]+(e[1]<200?30:-30),e[2]-14,200+(e[1]<200?-40:40),100,dg,3,"6 5"))).join("")+unten(p,"Einseitiges fällt auf")),
/* C4 Würde am Arbeitsplatz */
"c4_1":p=>svg(T(200,130,"😢",70)+[["😏",70,80],["🤭",330,80],["😒",70,170],["🙄",330,170]].map((e,i)=>G(ein(p,.1+i*.12),T(e[1],e[2],e[0],40))).join("")+unten(p,"immer wieder spotten: Mobbing",dr)),
"c4_2":p=>schild(p,"🛡️","AGG","Gleichbehandlung: keine Benachteiligung",GR),
"c4_3":p=>svg(T(100,130,"🧕",80)+G(ein(p,.2),T(200,110,"➜",30))+G(ein(p,.35),R(250,40,120,110,RO,10)+T(310,90,"✗",44,dr)+T(310,130,"Absage",17))+unten(p,"möglicherweise verboten (AGG)",dr)),
"c4_4":p=>gross(p,"🤝","Art. 1 GG: Würde","gilt auch im Betrieb"),
/* M1 duales System */
"1_1":p=>zwei(p,["🏬","Betrieb","Praxis"],["🏫","Berufsschule","Theorie"],"dual = zwei Lernorte"),
"1_2":p=>ablauf(p,[["🏬","Betrieb"],["📄","Vertrag"],["🧑‍🎓","Azubi"]],0,"Ausbildende = der Betrieb"),
"1_3":p=>svg(T(90,140,"👩‍🏫",80)+T(90,180,"Frau Demir",14)+G(ein(p,.25),T(200,100,"📦➜",34))+G(ein(p,.45),T(310,140,"🧑‍🎓",70)+T(310,180,"Lena",14))+unten(p,"Ausbilderin: zeigt, wie es geht")),
"1_4":p=>karten(p,[["🗂️","Rahmenplan","Betrieb: was","und wann"],["📋","Ausbildungsplan","für diesen","Betrieb",GR],["🏫","Lehrplan","Berufsschule,","Lernfelder",GE]]),
/* M2 Vertrag */
"2_1":p=>zwei(p,["🏬","Ausbildende","der Betrieb"],["🧑‍🎓","Auszubildende","du"],"📄 Berufsausbildungsvertrag"),
"2_2":p=>svg(T(80,130,"🧑",70)+T(80,170,"Emre, 16",15)+G(ein(p,.25),T(180,110,"➕",30))+G(ein(p,.45),T(300,130,"👨‍👩‍👦",70)+T(300,170,"Eltern: Ja ✓",15,dg))+unten(p,"unter 18: Zustimmung nötig")),
"2_3":p=>ablauf(p,[["🤝","Einigung"],["📄","Textform"],["▶️","Start"]],1,"spätestens VOR Beginn"),
"2_4":p=>karten(p,[["⏳","Probezeit","1 bis 4","Monate"],["🚫","nichtig","gilt nicht, trotz","Unterschrift",RO],["🗃️","Verzeichnis","geführt bei","der IHK",GR]]),
/* M3 Rechte und Pflichten */
"3_1":p=>schild(p,"📒","Ausbildungsnachweis","Pflicht: aufschreiben, was du lernst"),
"3_2":p=>zwei(p,["🕘","Arbeitszeit","Ausbildungszeit"],["✍️","Nachweis","im Betrieb schreiben"],"auch während der Arbeit erlaubt"),
"3_3":p=>svg(T(150,120,"🚗",80)+T(240,110,"🧽",44)+G(ein(p,.3),L(70,40,320,150,dr,10))+unten(p,"gehört nicht zur Ausbildung: verboten",dr)),
"3_4":p=>karten(p,[["🤫","Schweigen","Geschäfts-","geheimnisse"],["👉","Weisung","Anweisungen","folgen",GE],["🦺","Fürsorge","Azubi nicht","gefährden",GR]]),
/* M4 Probezeit, Kündigung */
"4_1":p=>skala(p,"Probezeit in Monaten",6,[[0,1,"",RO],[1,4,"1 bis 4 Monate",GR],[4,6,"zu lang",RO]],[0,1,4],4,"Monate"),
"4_2":p=>ablauf(p,[["📅","Aug."],["📅","Sep."],["📅","Okt."],["🏁","31.10."]],3,"Start 01.08. + 3 Monate"),
"4_3":p=>karten(p,[["⚡","jederzeit","ohne","Frist"],["❔","ohne Grund","von beiden","Seiten",GE],["✍️","schriftlich","mit","Unterschrift",GR]]),
"4_4":p=>karten(p,[["🤝","Aufhebung","beide sind","einverstanden",GR],["⚠️","wichtiger Grund","z. B. Diebstahl,","Beleidigung",RO],["➡️","weiter-","arbeiten:","unbefristet",BL]]),
/* M5 Prüfung */
"5_1":p=>zwei(p,["📝","Teilnahme","Pflicht ✓"],["🔢","Note","zählt nicht mit"],"Zwischenprüfung"),
"5_2":p=>svg(T(100,150,"🧑‍🎓",80)+G(ein(p,.2),blase(20,14,180,["Ich würde …"],BL,false,17))+T(300,150,"🧑‍🏫",70)+G(ein(p,.5),T(215,120,"🛍️",40))+unten(p,"Fachgespräch zählt am meisten")),
"5_3":p=>liste(p,"Zulassung zur Abschlussprüfung",[["✓ Ausbildungszeit erfüllt",GR],["✓ Zwischenprüfung mitgemacht",GR],["✓ Ausbildungsnachweis geführt",GR],["✗ bestimmte Schulnote",RO]]),
"5_4":p=>karten(p,[["🔄","Anpassung","auf neuem","Stand bleiben"],["🆕","Umschulung","ein neuer","Beruf",GE],["💶","Aufstiegs-BAföG","Geld für den","Aufstieg",GR]]),
/* M6 Jugendarbeitsschutz */
"6_1":p=>skala(p,"JArbSchG 🧒",24,[[0,18,"gilt: unter 18",GR],[18,24,"nein",RO]],[0,15,18],17,"Jahre"),
"6_2":p=>svg([0,1,2,3,4].map(i=>G(ein(p,.05+i*.1),R(20+i*74,50,66,100,BL,8)+T(53+i*74,94,["Mo","Di","Mi","Do","Fr"][i],17)+T(53+i*74,130,"8 h",18,dg))).join("")+unten(p,"5 × 8 = höchstens 40 Stunden")),
"6_3":p=>skala(p,"Arbeiten im Einzelhandel 🏬",24,[[0,6,"nein",RO],[6,20,"6 bis 20 Uhr",GR],[20,24,"nein",RO]],[0,6,20,24],null,""),
"6_4":p=>karten(p,[["⏱️","Schichtzeit","mit Pausen","max. 10 h"],["☕","Ruhepause","mindestens","15 Minuten",GE],["5️⃣","5 Tage","Samstag → ein","anderer Tag frei",GR]]),
/* M7 Sozialer Arbeitsschutz */
"7_1":p=>skala(p,"Arbeitszeitgesetz 🧑",24,[[0,18,"JArbSchG",GE],[18,24,"ArbZG",GR]],[0,18],18,"Jahre und älter"),
"7_2":p=>svg(R(30,70,240*ein(p,.05,.3),56,GR,6)+G(ein(p,.45),R(272,70,60,56,OR,6)+T(302,105,"+2",20))+G(ein(p,.3),T(150,105,"8 Stunden",22))+T(332,148,"10 h",13)+T(268,148,"8 h",13)+unten(p,"bis 10 Stunden nur mit Ausgleich")),
"7_3":p=>ablauf(p,[["🕗","4 Stunden"],["☕","30 Min. Pause"],["🕐","4 Stunden"]],1,"mehr als 6 Stunden: 30 Minuten"),
"7_4":p=>karten(p,[["⏰","ArbZG","Zeit, Pausen,","Ruhe"],["🏖️","BUrlG","Mindest-","urlaub",GE],["🤰","MuSchG","Schutz vor und","nach Geburt",GR]]),
/* M8 Tarifvertrag */
"8_1":p=>zwei(p,["✊","Gewerkschaft","Arbeitnehmer"],["👔","Verband","Arbeitgeber"],"📄 Tarifvertrag"),
"8_2":p=>svg(T(80,130,"✊",64)+T(200,120,"🤝",64)+T(320,130,"👔",64)+G(ein(p,.35),T(200,50,"🏛️🚫",40))+unten(p,"Tarifautonomie: ohne den Staat")),
"8_3":p=>karten(p,[["⏰","Arbeitszeit","",""],["🏖️","Urlaub","","",GE],["📅","Kündigungs-","fristen","",BL],["➕","Zuschläge","","",GR]]),
"8_4":p=>karten(p,[["✊","Gewerkschaft","vertritt","Arbeitnehmer"],["👔","Verband","vertritt","Arbeitgeber",GE],["🌍","allgemein-","verbindlich:","gilt für alle",GR]]),
/* M9 Streik */
"9_1":p=>schild(p,"🕊️","Friedenspflicht","Tarif läuft: kein Streik, keine Aussperrung",GR),
"9_2":p=>ablauf(p,[["💬","verhandeln"],["📢","Warnstreik"],["💬","verhandeln"]],1,"kurz, während der Verhandlungen"),
"9_3":p=>rechnen(p,"2. Urabstimmung: Ergebnis annehmen?",["Ja-Stimmen der Mitglieder"],"mindestens 25 %","🗳️"),
"9_4":p=>karten(p,[["✊","Streik","gemeinsam nicht","arbeiten",RO],["🗳️","Urabstimmung","Mitglieder","stimmen ab",BL],["⚖️","Schlichtung","neutrale Person","vermittelt",GR]]),
/* M10 Betriebsrat */
"10_1":p=>ablauf(p,[["👥","Belegschaft"],["🗣️","Betriebsrat"],["👔","Arbeitgeber"]],1,"vertritt die Arbeitnehmer"),
"10_2":p=>skala(p,"Betriebsrat wählen 🗳️",24,[[0,16,"noch nicht",RO],[16,24,"wählen",GR]],[0,16,18],16,"Jahre"),
"10_3":p=>zwei(p,["🎂","ab 18","wahlberechtigt"],["📅","6 Monate","im Betrieb"],"dann darf man kandidieren"),
"10_4":p=>karten(p,[["ℹ️","Information","rechtzeitig","erfahren"],["💬","Beratung","Vorschläge","machen",GE],["✋","Veto","bei Einstellung,","Versetzung",RO]]),
/* M11 JAV */
"11_1":p=>zwei(p,["🧒","Jugendliche","unter 18"],["🧑‍🎓","Azubis","im Betrieb"],"JAV vertritt beide"),
"11_2":p=>svg([0,1,2,3,4].map(i=>G(ein(p,.05+i*.1),T(50+i*55,100,"🧑‍🎓",40))).join("")+G(ein(p,.6),T(345,100,"➕🗣️",30))+T(200,146,"mindestens 5",22,"#1d4ed8")+unten(p,"und es gibt einen Betriebsrat")),
"11_3":p=>svg([1,2].map(i=>G(ein(p,.05+i*.2),R(60+(i-1)*150,50,130,100,BL,10)+T(125+(i-1)*150,95,"🗓️",32)+T(125+(i-1)*150,136,"Jahr "+i,16))).join("")+unten(p,"die JAV wird für 2 Jahre gewählt")),
"11_4":p=>karten(p,[["🧑‍🎓","JAV","für Jugend und","Azubis"],["📄","Vereinbarung","Arbeitgeber +","Betriebsrat",GE],["👥","Versammlung","alle, mit","Bericht",GR]]),
/* M12 Rechte des Einzelnen */
"12_1":p=>svg(R(110,40,180,130,"#fde68a",8,"#92400e")+R(110,28,76,22,"#fde68a",6,"#92400e")+T(200,96,"Personalakte",19)+G(ein(p,.3),T(258,152,"🔍",48))+unten(p,"ansehen: dein Recht (§ 83 BetrVG)")),
"12_2":p=>zwei(p,["🏬","mit Betriebsrat","✓"],["🏪","ohne Betriebsrat","✓ auch hier"],"Rechte des Einzelnen gelten immer"),
"12_3":p=>svg(T(80,140,"🧑",80)+G(ein(p,.2),blase(140,20,240,["Bitte erklären Sie mir","meine Abrechnung."],BL,false,16))+unten(p,"Recht auf Erläuterung")),
"12_4":p=>karten(p,[["ℹ️","Unterrichtung","über Aufgaben","informiert"],["👂","Anhörung","gehört werden,","vorschlagen",GE],["🗂️","Personalakte","ansehen und","Erklärung dazu",GR]])
};
window.FILMBILD=Object.assign(window.FILMBILD||{},Object.fromEntries(Object.entries(B).map(([k,f])=>["wiso1_"+k,(p,sek)=>f(p,sek)])));
})();
