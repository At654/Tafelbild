/* node tools/kiste/fragen.js -> materials/klassenspiele/kiste/fragen.js (aus den vorhandenen Klausurtrainer-/EBBE-Daten) */
const fs=require('fs'),path=require('path');const R=path.resolve(__dirname,'../..');
function lade(f){global.window={};delete require.cache[path.join(R,f)];require(path.join(R,f));return window;}
const nurDa=o=>{const r={};for(const k of ['de','vi','ar','es','pt','uk','ru','tr'])if(o&&o[k])r[k]=o[k];return r;};
const aus={};
for(const [id,name,f] of [['LF1','LF 1 Einzelhandelsunternehmen','LF1_Klausurtrainer_Daten.js'],['LF2','LF 2 Verkaufsgespräch','LF2_Klausurtrainer_Daten.js'],['WISO1','WiSo 1 Ausbildung','WiSo1_Klausurtrainer_Daten.js']])
  aus[id]={name,fragen:lade(f).KV_DATA.MC.filter(q=>!q.p).map(q=>({f:nurDa(q.q),o:q.o.map(nurDa),r:q.r,e:nurDa(q.e)}))};
const sp=['de','es','pt','ru','vi','ar','tr','uk'],w=a=>nurDa(Object.fromEntries(sp.map((l,i)=>[l,(a||[])[i]])));
aus.LF4={name:'LF 4 Waren präsentieren',fragen:lade('materials/klassenspiele/ebbe/fragen_lf4.js').EBBE_FRAGEN.map(q=>({f:w(q.f),o:q.o.map(w),r:q.r,e:w(q.e)}))};
fs.writeFileSync(path.join(R,'materials/klassenspiele/kiste/fragen.js'),'/* erzeugt mit tools/kiste/fragen.js */\nwindow.KISTE_FRAGEN='+JSON.stringify(aus)+';\n');
for(const k in aus)console.log(k,aus[k].fragen.length,Object.keys(aus[k].fragen[0].f).join(','));
