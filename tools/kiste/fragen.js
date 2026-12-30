/* node tools/kiste/fragen.js -> materials/klassenspiele/kiste/fragen.js (aus den vorhandenen Klausurtrainer-/EBBE-Daten) */
const fs=require('fs'),path=require('path');const R=path.resolve(__dirname,'../..');
function lade(f){global.window={};delete require.cache[path.join(R,f)];require(path.join(R,f));return window;}
const nurDa=o=>{const r={};for(const k of ['de','vi','ar','es','pt','uk','ru','tr'])if(o&&o[k])r[k]=o[k];return r;};
/* LF 3 (M 1-18) und LF 5 (M 1-11) aus den mehrsprachigen Selbsttests */
const lies=f=>fs.readFileSync(path.join(R,f),'utf8');
function json(s,marke){const a=s.indexOf(marke)+marke.length;let t=0,str=false;for(let i=a;i<s.length;i++){const c=s[i];
  if(str){if(c==='\\')i++;else if(c==='"')str=false;}else if(c==='"')str=true;else if(c==='{'||c==='[')t++;else if(c==='}'||c===']'){if(!--t)return JSON.parse(s.slice(a,i+1));}}throw new Error(marke);}
const lf3=[],lf5=[];
for(let n=1;n<=18;n++){const s=lies(`LF3_M_${n}_Selbsttest_mehrsprachig.html`),trn=json(s,'var TRN='),lk=json(s,'var LK=');
  const t=de=>nurDa(Object.assign({de},Object.fromEntries(lk.map((l,i)=>[l,(trn[de]||[])[i]]))));
  for(const q of json(s,'var MC = '))lf3.push({f:t(q.f),o:q.o.map(t),r:q.r,e:q.e?t(q.e):{}});}
for(let n=1;n<=11;n++){const s=lies(`LF5_M_${n}_Selbsttest_mehrsprachig.html`);
  for(const q of json(s,'window.PRUEFUNG=').aufgaben.filter(a=>a.typ==='mc')){
    const g=fn=>nurDa(Object.assign({de:fn(q)},Object.fromEntries(Object.entries(q.tr).map(([l,x])=>[l,fn(x)]))));
    lf5.push({f:g(x=>[x.situation,x.f].filter(Boolean).join(' ')),o:q.o.map((_,i)=>g(x=>x.o[i])),r:q.r,e:q.e?g(x=>x.e):{}});}}
const aus={};
for(const [id,name,f] of [['LF1','LF 1 Einzelhandelsunternehmen','LF1_Klausurtrainer_Daten.js'],['LF2','LF 2 Verkaufsgespräch','LF2_Klausurtrainer_Daten.js'],['WISO1','WiSo 1 Ausbildung','WiSo1_Klausurtrainer_Daten.js']])
  aus[id]={name,fragen:lade(f).KV_DATA.MC.filter(q=>!q.p).map(q=>({f:nurDa(q.q),o:q.o.map(nurDa),r:q.r,e:nurDa(q.e)}))};
const sp=['de','es','pt','ru','vi','ar','tr','uk'],w=a=>nurDa(Object.fromEntries(sp.map((l,i)=>[l,(a||[])[i]])));
aus.LF4={name:'LF 4 Waren präsentieren',fragen:lade('materials/klassenspiele/ebbe/fragen_lf4.js').EBBE_FRAGEN.map(q=>({f:w(q.f),o:q.o.map(w),r:q.r,e:w(q.e)}))};
aus.LF3={name:'LF 3 Kasse',fragen:lf3};aus.LF5={name:'LF 5 Werben',fragen:lf5};
const sortiert={};for(const k of ['LF1','LF2','LF3','LF4','LF5','WISO1'])sortiert[k]=aus[k];
fs.writeFileSync(path.join(R,'materials/klassenspiele/kiste/fragen.js'),'/* erzeugt mit tools/kiste/fragen.js */\nwindow.KISTE_FRAGEN='+JSON.stringify(sortiert)+';\n');
for(const k in aus)console.log(k,aus[k].fragen.length,Object.keys(aus[k].fragen[0].f).join(','));
