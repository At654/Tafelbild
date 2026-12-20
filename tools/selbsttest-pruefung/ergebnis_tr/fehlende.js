// Listet je mehrsprachigem Selbsttest LF5-10 die deutschen Texte (Teil 1-3: Fragen, Antworten, Erklärungen, Fehlertypen),
// für die in TRN noch keine Übersetzung steht. Aufruf (im Repo-Hauptordner): node tools/selbsttest-pruefung/ergebnis_tr/fehlende.js
const fs=require('fs');
const LK=['ar','vi','tr','es','pt','ru'];
function grab(t,name){const m=new RegExp('var '+name+'\\s*=\\s*').exec(t);let i=m.index+m[0].length;
 // find matching end by trying eval on growing slices ending with ';'
 let j=t.indexOf(';',i);while(j>=0){try{return eval('('+t.slice(i,j)+')')}catch(e){j=t.indexOf(';',j+1)}}throw name}
let files=[];for(const lf of [5,6,7,8,9,10])for(let n=1;n<=15;n++){const f=`LF${lf}_M_${n}_Selbsttest_mehrsprachig.html`;if(fs.existsSync(f))files.push(f)}
let out=[];const ALL=new Set();const PER={};
for(const f of files){const t=fs.readFileSync(f,'utf8');
 const trn=grab(t,'TRN');
 const MC=grab(t,'MC'),Z=grab(t,'ZUORD'),SP=grab(t,'SPEICHER'),TX=grab(t,'TEXT');
 const S=new Set();MC.forEach(q=>{S.add(q.f);q.o.forEach(o=>S.add(o));if(q.e)S.add(q.e);(q.ft||[]).forEach(x=>x&&S.add(x))});Z.forEach(z=>{S.add(z.b);S.add(z.e);if(z.ft)S.add(z.ft);if(z.x)S.add(z.x)});SP.forEach(s=>S.add(s));S.add(TX.join('___'));
 const miss=[...S].filter(s=>!/^[\d\s.,%€·+\-–−:=x×()/]*$/.test(s)).filter(s=>!trn[s]||trn[s].length<6||trn[s].slice(0,6).some(v=>!v));
 miss.forEach(m=>ALL.add(m));PER[f]=miss;if(miss.length)out.push(f+' fehlt '+miss.length+' von '+S.size+' z.B. '+JSON.stringify(miss.slice(0,2)));}
require('fs').writeFileSync('/tmp/fehlende_alle.txt',[...ALL].sort((a,b)=>a.length-b.length).join('\n'));require('fs').writeFileSync('/tmp/fehlende_je_datei.json',JSON.stringify(PER));console.log('UNIQUE',ALL.size,'chars',[...ALL].join('').length);
