// Hängt vi/ar/tr an das eingebaute TR-Wörterbuch von LF4 M1–4 an (Spalten: es,pt,ru,ti,uk,vi,ar,tr).
const fs=require('fs');const dir=__dirname+'/tr/';
const re=/^const TR = (\{.*\});?$/m, ru=/^const UIT=(\{.*?\});?$/m;
const m5=fs.readFileSync('LF4_M_5_Einstieg_live.html','utf8');
const have=eval('('+m5.match(re)[1]+')');
const svg=JSON.parse(fs.readFileSync(dir+'svg.json','utf8'));
const zeilen={};fs.readFileSync(dir+'lf4a.txt','utf8').split('\n').filter(Boolean).forEach(z=>{const p=z.split('¦');if(p.length!==4)throw new Error(z);zeilen[p[0]]=p.slice(1)});
const keys=[];for(const i of [1,2,3,4]){const T=eval('('+fs.readFileSync(`LF4_M_${i}_Einstieg_live.html`,'utf8').match(re)[1]+')');for(const k in T)if(!have[k]&&!keys.includes(k))keys.push(k)}
const neu={};keys.forEach((k,i)=>{if(k.startsWith('<svg'))neu[k]=[0,1,2].map(j=>k.replace(/>([^<>]+)<\/text>/g,(a,t)=>svg[t]?'>'+svg[t][j]+'</text>':a).replace(/aria-label="([^"]*)"/,(a,t)=>svg[t]?`aria-label="${svg[t][j]}"`:a));else{if(!zeilen[i])throw new Error('fehlt '+i+' '+k);neu[k]=zeilen[i]}});
const kopf=['const LANGS=','function lzKlasse(','/* ---------------- Sprachen (Handy)'];
for(const i of [1,2,3,4]){const f=`LF4_M_${i}_Einstieg_live.html`;let s=fs.readFileSync(f,'utf8');
 const T=eval('('+s.match(re)[1]+')');for(const k in T){if(T[k].length!==5)continue;const x=have[k]?have[k].slice(5,8):neu[k];T[k]=T[k].concat(x)}
 s=s.replace(re,()=>'const TR = '+JSON.stringify(T)+';');
 const zeile=p=>{const l=m5.split('\n').find(z=>z.startsWith(p));if(!l)throw new Error('M5 '+p);return l};
 for(const p of ['const UIT=','function lzKlasse(','/* ---------------- Sprachen (Handy)'])s=s.replace(new RegExp('^'+p.replace(/[.*+?^$()|[\]\\{}]/g,'\\$&')+'.*$','m'),()=>zeile(p));
 const a=m5.indexOf('const LANGS='),b=m5.indexOf('let LANG="de"');
 const c=s.indexOf('const LANGS='),d=s.indexOf('let LANG="de"');s=s.slice(0,c)+m5.slice(a,b)+s.slice(d);
 fs.writeFileSync(f,s);console.log(f,Object.keys(T).length)}
