// Lesetexte der LFX-Blätter (DATA.WS.read, DATA.SEG/T): Sätze ohne Ukrainisch. node tools/infotext/x_liste.js
const fs=require('fs'),path=require('path'),os=require('os'),vm=require('vm');
const tm={};for(const f of fs.readdirSync(path.join(__dirname,'tm')))Object.entries(JSON.parse(fs.readFileSync(path.join(__dirname,'tm',f)))).forEach(([d,v])=>Object.assign(tm[d]||(tm[d]={}),v));
const todo=new Set();
for(let n=1;n<=6;n++){
  const src=fs.readFileSync(`LFX_M_${n}_Arbeitsblatt_online.html`,'utf8');
  const i=src.indexOf('var DATA=')+9;const D=JSON.parse(src.slice(i,src.indexOf('\n',i)).replace(/;\s*$/,''));
  for(const r of D.WS.read)for(const x of [r.h,...r.s]){if(x<0)continue;const d=D.SEG[x];const de=typeof d==='string'?d:d.de;if(!(D.T[x]&&D.T[x].uk)&&!(tm[de]&&tm[de].uk))todo.add(de);}
}
fs.writeFileSync(path.join(os.tmpdir(),'infotext_xtodo.json'),JSON.stringify([...todo]));
console.log('offen',todo.size);[...todo].forEach((d,i)=>console.log(i+'|'+d));
