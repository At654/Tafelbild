// Übersetzungen für rein deutsche Live-Einstiege (Anzeige über einstieg_sprache.js).
//   node tools/einstieg-sprache/e.js offen <Datei...>  -> fehlende Texte (JSON)
//   node tools/einstieg-sprache/e.js bauen <Datei...>  -> schreibt window.EL_UEB in jede vollständig übersetzte Datei
// Übersetzungen: tm/*.json  { "deutsch": [vi, ar, tr, uk, es, pt, ru] }
const fs=require('fs'),path=require('path'),vm=require('vm');
const L=['vi','ar','tr','uk','es','pt','ru'];
const TM={};const d=path.join(__dirname,'tm');for(const f of fs.readdirSync(d).sort())Object.assign(TM,JSON.parse(fs.readFileSync(path.join(d,f))));
const norm=s=>s.replace(/<br\s*\/?>/g,' ').replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim();
const SKIP=/^(id|typ|svg|bild|bon|ok|hot_id|datum|modul|monat)$/;
function texte(h){const m=/^const CFG ?= ?(\{.*\});?\s*$/m.exec(h);if(!m)return null;const C=vm.runInNewContext('('+m[1]+')'),set=new Set();
  const w=(x,k)=>{if(typeof x==='string'){if(k==='bild'&&!/<svg/.test(x)){x.split(/<[^>]+>/).map(norm).filter(t=>/[A-Za-zÄÖÜäöü]{3}/.test(t)).forEach(t=>set.add(t));return}
      const s=norm(x);if(!SKIP.test(k)&&!/<svg/.test(x)&&/[A-Za-zÄÖÜäöü]{3}/.test(s))set.add(s)}
    else if(x&&typeof x==='object')for(const [kk,v] of Object.entries(x))w(v,Array.isArray(x)?k:kk)};
  w(C,'');return [...set]}
const [cmd,...files]=process.argv.slice(2);const offen=new Set();
for(const f of files){let h=fs.readFileSync(f,'utf8');const t=texte(h);if(!t){console.error(f,'kein CFG');continue}
  const miss=t.filter(s=>!TM[s]);miss.forEach(s=>offen.add(s));
  if(cmd==='bauen'){if(miss.length){console.log(f,'fehlt',miss.length);continue}
    const data={L,t:Object.fromEntries(t.map(s=>[s,TM[s]]))};
    const block='<script id="el-ueb">window.EL_UEB='+JSON.stringify(data).replace(/</g,'\\u003c')+'</script>\n<script src="einstieg_sprache.js"></script>\n';
    h=h.replace(/<script id="el-ueb">[\s\S]*?<\/script>\n<script src="einstieg_sprache\.js"><\/script>\n/,'');
    const i=h.lastIndexOf('</body>');h=i<0?h+block:h.slice(0,i)+block+h.slice(i);fs.writeFileSync(f,h);console.log(f,'ok',t.length)}}
if(cmd==='offen')console.log(JSON.stringify([...offen]));
