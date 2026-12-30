/* Eigene Grafiken für die Videoeinstiege WiSo 2 (Sozialversicherung und Arbeitsverhältnis). Schlüssel: wiso2_<Modul>_<Szene>. */
(function(){"use strict";
const {ein,T,R,L,G,svg,GR,BL,GE,RO,OR,dg,dr,K,unten,blase,liste,skala,karten,ablauf,rechnen,zwei}=window.FILMH;
const schild=(p,z,titel,text,f)=>svg(R(60,18,280,150,f||GE,14,"#334155")+T(200,80,z,52)+G(ein(p,.3),T(200,138,titel,titel.length>24?16:21))+unten(p,text));
/* Wer zahlt? */
const zahlt=(p,ag,an,text)=>zwei(p,["🏬","Arbeitgeber",ag],["🧑","Arbeitnehmer",an],text);
const B={
"1_1":p=>karten(p,[["🏥","Kranken","",""],["🧓","Pflege","","",GE],["👴","Rente","","",GR],["💼","Arbeitslos","","",BL],["🦺","Unfall","","",RO]]),
"1_2":p=>schild(p,"🏢","Bundesagentur für Arbeit","Träger der Arbeitslosenversicherung",BL),
"1_3":p=>zahlt(p,"zahlt alles ✓","zahlt nichts","Unfallversicherung"),
"1_4":p=>karten(p,[["🏥","Kranken","AOK, Barmer,","TK"],["👴","Rente","Deutsche Renten-","versicherung",GR],["🦺","Unfall","Berufs-","genossenschaft",GE]]),
"2_1":p=>svg([1,2,3,4,5,6].map(i=>G(ein(p,.05+i*.08),R(14+(i-1)*63,56,56,90,GR,8)+T(42+(i-1)*63,96,"W"+i,17)+T(42+(i-1)*63,128,"💶",24))).join("")+unten(p,"6 Wochen Gehalt vom Betrieb")),
"2_2":p=>ablauf(p,[["🏬","Woche 1–6"],["➡️","Woche 7"],["🏥","Krankenkasse"]],2,"ab der 7. Woche zahlt die Kasse"),
"2_3":p=>rechnen(p,"Krankengeld",["70 % vom Brutto","höchstens 90 % vom Netto"],"weniger als das Gehalt","🤒"),
"2_4":p=>karten(p,[["🏡","Pflegegeld","Pflege durch","Angehörige"],["🏬","Fortzahlung","Betrieb,","6 Wochen",GE],["🏥","Krankengeld","Kasse, ab","Woche 7",GR]]),
"3_1":p=>schild(p,"👴","Deutsche Rentenversicherung","Träger der gesetzlichen Rente",GR),
"3_2":p=>rechnen(p,"Beitrag zur Rente",["gesamt 18,6 %","Arbeitgeber 9,3 % + du 9,3 %"],"18,6 %","👴"),
"3_3":p=>svg(T(90,120,"🧑‍🔧👩‍💼",44)+T(90,160,"arbeiten",15)+G(ein(p,.25),T(200,104,"💶 ➜",30))+G(ein(p,.45),T(310,120,"👵👴",44)+T(310,160,"Rente",15))+unten(p,"Generationenvertrag")),
"3_4":p=>karten(p,[["👴","Alter","ab der Regel-","altersgrenze"],["🩼","Erwerbs-","minderung:","kaum arbeiten",GE],["🕯️","Hinter-","bliebene:","Witwen, Waisen",GR]]),
"4_1":p=>schild(p,"🏢","Bundesagentur für Arbeit","zahlt das Arbeitslosengeld",BL),
"4_2":p=>rechnen(p,"Arbeitslosengeld ohne Kind",["vom letzten Netto (pauschal berechnet)"],"60 %","💶"),
"4_3":p=>svg(Array.from({length:30},(_,i)=>R(14+(i%15)*25,54+Math.floor(i/15)*46,21,38,i<12&&ein(p,.1+i*.03)>.5?"#86efac":"#e2e8f0",4)).join("")+T(200,40,"30 Monate",17)+unten(p,"davon mindestens 12 gearbeitet")),
"4_4":p=>karten(p,[["⛔","Sperrzeit","kein Geld für","eine Zeit",RO],["🏢","Jobcenter","Grund-","sicherung",BL],["⏳","Kurzarbeit","Geld bei weniger","Arbeit",GR]]),
"5_1":p=>schild(p,"🦺","Berufsgenossenschaft","zuständig bei Arbeitsunfällen",GE),
"5_2":p=>zahlt(p,"zahlt allein ✓","zahlt nichts","Beitrag zur Unfallversicherung"),
"5_3":p=>svg(T(60,110,"🏠",60)+T(340,110,"🏬",60)+L(100,100,300,100,"#64748b",6,"14 8")+`<g transform="translate(${110+150*ein(p,.1,.5)} 96)">${T(0,0,"🚲",40)}</g>`+G(ein(p,.6),T(270,60,"💥",40))+unten(p,"direkter Weg: Wegeunfall")),
"5_4":p=>karten(p,[["🪜","Arbeitsunfall","Leiter im","Lager",RO],["🚲","Wegeunfall","auf dem Weg","zur Schule",GE],["🖐️","Berufs-","krankheit:","z. B. Haut",BL]]),
"6_1":p=>rechnen(p,"Arbeitnehmeranteil",["Brutto × AN-Satz : 100"],"= dein Anteil","🧮"),
"6_2":p=>rechnen(p,"Frau Schuster, Rente 9,3 %",["1.700,00 € × 9,3 : 100"],"= 158,10 €","👩"),
"6_3":p=>rechnen(p,"120 € mehr Gehalt",["120,00 € × 9,3 : 100"],"= 11,16 € mehr Beitrag","📈"),
"6_4":p=>karten(p,[["💰","Brutto","vor allen","Abzügen"],["🏦","Netto","kommt aufs","Konto",GR],["🏬","AG-Anteil","zusätzlich vom","Betrieb",GE]]),
"7_1":p=>svg(T(90,140,"🧑‍💼",70)+G(ein(p,.2),blase(150,26,220,["„Sie fangen","Montag an!“"],BL,false,18))+G(ein(p,.55),T(300,160,"🤝 ✓",40))+unten(p,"auch mündlich gültig")),
"7_2":p=>svg(R(90,14,220,160,"#fff",8,"#334155")+T(200,46,"Befristung",22)+[0,1,2].map(i=>L(112,66+i*20,288,66+i*20,"#cbd5e1",6)).join("")+L(112,150,240,150,"#111",2)+G(ein(p,.3),`<text x="118" y="146" font-size="26" font-style="italic" fill="#1d4ed8">M. Kaya</text>`+T(268,150,"✍️",30))+unten(p,"nur schriftlich mit Unterschrift")),
"7_3":p=>ablauf(p,[["🎓","Prüfung"],["👩‍💼","weiterarbeiten"],["♾️","unbefristet"]],2,"ohne Vereinbarung"),
"7_4":p=>karten(p,[["📅","befristet","endet an einem","festen Tag",GE],["♾️","unbefristet","kein","Enddatum",GR],["🪙","Minijob","bis zur","Grenze",BL]]),
"8_1":p=>schild(p,"🤫","Schweigepflicht","Pflicht des Arbeitnehmers"),
"8_2":p=>svg(`<g transform="rotate(14 140 100)">${T(140,140,"🪜",110)}</g>`+G(ein(p,.3),T(260,100,"⚠️",70))+unten(p,"Fürsorgepflicht verletzt",dr)),
"8_3":p=>svg([["Gesetz",20,BL],["Vertrag",26,GE],["Tarif",30,GR]].map((b,i)=>{const h=b[1]*4.6*ein(p,.05+i*.15,.2);return R(70+i*95,170-h,70,h,b[2],6,i===2?dg:null)+T(105+i*95,165-h,b[1],18)+T(105+i*95,188,b[0],14);}).join("")+unten(p,"das Beste für dich gilt: 30 Tage",dg,.7)),
"8_4":p=>karten(p,[["🌟","sehr gut","stets …","vollsten",GR],["👍","gut","stets …","vollen",BL],["👌","befriedigend","… vollen","ohne „stets“",GE]]),
"9_1":p=>svg(R(90,14,220,160,"#fff",8,"#334155")+T(200,46,"Kündigung",22,dr)+[0,1,2].map(i=>L(112,66+i*20,288,66+i*20,"#cbd5e1",6)).join("")+L(112,150,240,150,"#111",2)+G(ein(p,.3),`<text x="118" y="146" font-size="26" font-style="italic" fill="#1d4ed8">M. Kaya</text>`+T(268,150,"✍️",30))+unten(p,"eigenhändig unterschrieben, nicht per Chat",dr)),
"9_2":p=>ablauf(p,[["✉️","Kündigung"],["📅","4 Wochen"],["🏁","15. / Monatsende"]],1,"gesetzliche Grundfrist"),
"9_3":p=>svg([1,2].map(i=>G(ein(p,.05+i*.2),R(60+(i-1)*150,50,130,100,GE,10)+T(125+(i-1)*150,95,"🗓️",32)+T(125+(i-1)*150,136,"Woche "+i,16))).join("")+unten(p,"Probezeit: 2 Wochen Frist")),
"9_4":p=>karten(p,[["🤒","Person","z. B. lange","Krankheit"],["💸","Verhalten","z. B. Griff in","die Kasse",RO],["🚪","Betrieb","Abteilung","schließt",GE]]),
"10_1":p=>schild(p,"🕵️","Gewerbeaufsicht","kontrolliert den Arbeitsschutz",BL),
"10_2":p=>ablauf(p,[["🆕","Einstellung"],["📢","Unterweisung"],["🔁","regelmäßig"]],1,"am Anfang und immer wieder"),
"10_3":p=>karten(p,[["📋","ArbSchG","Gefahren prüfen,","unterweisen"],["💡","ArbStättV","Räume, Licht,","Fluchtwege",GE],["🩺","ASiG","Betriebsarzt,","Fachkraft",GR]]),
"10_4":p=>svg(K(200,94,74,"#1d4ed8")+G(ein(p,.3),T(200,122,"🥾",76))+unten(p,"blau und rund: du MUSST (Gebot)","#1d4ed8")),
"11_1":p=>svg(R(30,70,240*ein(p,.05,.3),56,GR,6)+G(ein(p,.45),R(272,70,60,56,OR,6)+T(302,105,"+2",20))+G(ein(p,.3),T(150,105,"8 Stunden",22))+unten(p,"Erwachsene: bis 10 h mit Ausgleich")),
"11_2":p=>svg(T(80,120,"🌇",54)+T(80,160,"Feierabend",15)+G(ein(p,.3),R(130,80,140,44,BL,22)+T(200,109,"🌙 12 h",22))+G(ein(p,.55),T(320,120,"🌅",54)+T(320,160,"Beginn",15))+unten(p,"Jugendliche: 12 Stunden Ruhe")),
"11_3":p=>ablauf(p,[["🕗","Arbeit"],["☕","60 Min. Pause"],["🕓","Arbeit"]],1,"Jugendliche über 6 Stunden"),
"11_4":p=>karten(p,[["⏰","ArbZG","Erwachsene",""],["🧒","JArbSchG","unter 18","",GE],["🏖️","BUrlG","24 Werktage","mindestens",GR]])
};
window.FILMBILD=Object.assign(window.FILMBILD||{},Object.fromEntries(Object.entries(B).map(([k,f])=>["wiso2_"+k,(p,sek)=>f(p,sek)])));
})();
