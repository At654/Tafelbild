/* Liest aus Modulübergreifend/LF*_Begleitkarten.html das Inhaltsverzeichnis (Kapitel + Heftseiten)
   und schreibt tagesplan_begleitkarten.js: window.TP_BK={LF1:[[Kapitel-ID, von, bis],…],…}.
   Aufruf im Repo-Hauptordner: node tools/tagesplan/begleitkarten.js */
const fs=require('fs');
const out={};
for(let n=1;n<=10;n++){
 const f='Modulübergreifend/LF'+n+'_Begleitkarten.html';
 if(!fs.existsSync(f))continue;
 const s=fs.readFileSync(f,'utf8'),re=/<li><a href="#(k\d+-\d+)">[^<]*<\/a>\s*<span class="s">([^<]*)<\/span>/g;let m;const a=[];
 while((m=re.exec(s))){const p=(m[2].match(/\d+/g)||[]).map(Number);if(p.length)a.push([m[1],Math.min(...p),Math.max(...p)]);}
 if(a.length)out['LF'+n]=a;
}
/* feste Zuordnung Modul → Kapitel, wo die Heftseiten allein nicht reichen (LF 8: Inventur-Module M1/M2 haben keine Begleitkarte) */
/* LF4.M4 (Verkaufsformen): Lernsituation 2 behandelt Laufwege und Verkaufszonen (M5/M6) – für M4 keine Begleitkarte */
const MOD={'LF4.M4':[],'LF8.M3':['k8-2'],'LF8.M4':['k8-4']};
fs.writeFileSync('tagesplan_begleitkarten.js','/* Kapitel der Begleitkarten mit Heftseiten (erzeugt mit tools/tagesplan/begleitkarten.js – nicht von Hand ändern). */\nwindow.TP_BK='+JSON.stringify(out)+';\nwindow.TP_BKMOD='+JSON.stringify(MOD)+';\n');
console.log(Object.keys(out).map(k=>k+': '+out[k].length).join(', '));
