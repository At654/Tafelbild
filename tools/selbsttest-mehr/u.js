// Sprachknöpfe für Selbsttests ohne eigenes Sprachformat (WiSo, WPF, LFX) über selbsttest_uebersetzung.js.
//   NODE_PATH=$(npm root -g) node tools/selbsttest-mehr/u.js offen <Datei...>  -> fehlende deutsche Texte (JSON)
//   NODE_PATH=$(npm root -g) node tools/selbsttest-mehr/u.js bauen <Datei...>  -> baut die Übersetzungen ein
// Sprachen: vi,ar,tr,uk,pt,ru; ohne eigene ES-Fassung zusätzlich es. Übersetzungen: tm/<name>.<sprache>.json
const fs=require('fs'),path=require('path'),vm=require('vm');
const {chromium}=require('playwright');
const TM={};for(const f of fs.readdirSync(path.join(__dirname,'tm')).sort()){const l=f.split('.').at(-2);TM[l]??={};Object.assign(TM[l],JSON.parse(fs.readFileSync(path.join(__dirname,'tm',f))))}
const RP=/(window\.PRUEFUNG=)(\{.*\})(;?\s*<\/script>)/, RB=/\n?<!-- UEB -->[\s\S]*?<!-- \/UEB -->/;
const txt=s=>typeof s==='string'&&/[A-Za-zÄÖÜäöü]{2}/.test(s);
const norm=s=>String(s).replace(/\s+/g,' ').trim();
const [cmd,...files]=process.argv.slice(2);
(async()=>{
const skript=fs.readFileSync('selbsttest_uebersetzung.js','utf8');
const b=await chromium.launch();const offen=new Map();let fehler=0;
for(const f of files){
  let h=fs.readFileSync(f,'utf8').replace(RB,'');
  const L=['vi','ar','tr','uk','es','pt','ru'].filter(l=>l!=='es'||!fs.existsSync(f.replace(/\.html$/,'_ES.html')));
  const q=await b.newPage();
  const tmp=path.resolve('.sammeln_tmp.html');
  fs.writeFileSync(tmp,h.replace('</body>',()=>'<script>window.__stSammeln=1;window.ST_UEB={L:'+JSON.stringify(L)+',t:{}}</script>\n<script>'+skript+'</script>\n</body>'));
  await q.goto('file://'+tmp);
  if(await q.$('#auswerten')){await q.click('#auswerten');await q.waitForTimeout(150)}
  const keys=new Set(await q.evaluate(()=>Object.keys(window.__stFehlt||{})));
  await q.close();fs.unlinkSync(tmp);
  keys.add('richtig');keys.add('falsch');
  for(const v of ['MC','ZUORD','RECH']){const m=new RegExp('var '+v+' = (\\[.*\\]);\\s*$','m').exec(h);if(!m)continue;
    for(const o of vm.runInNewContext('('+m[1]+')')){for(const x of [].concat(o.ft||[],(o.falsch||[]).map(w=>w[1])))if(txt(x))keys.add(norm(x))}}
  const pm=RP.exec(h);let P=null;const pk=new Set();
  if(pm){P=vm.runInNewContext('('+pm[2]+')');
    for(const a of P.aufgaben)for(const k of ['situation','f','o','schritte','e'])for(const x of [].concat(a[k]||[]))if(txt(x))pk.add(x)}
  let fehlt=0;
  for(const k of [...keys,...pk])for(const l of L)if(TM[l]?.[k]===undefined){if(!offen.has(k))offen.set(k,new Set());offen.get(k).add(l);fehlt++}
  if(cmd==='bauen'){
    if(fehlt){console.error(f+': '+fehlt+' Übersetzungen fehlen');fehler++;continue}
    if(P){for(const a of P.aufgaben){a.tr??={};for(const l of L){const u={};for(const k of ['situation','f','o','schritte','e']){const d=a[k];if(d===undefined)continue;
          if(Array.isArray(d)){if(d.some(txt))u[k]=d.map(x=>txt(x)?TM[l][x]:String(x))}else if(txt(d))u[k]=TM[l][d]}
        a.tr[l]=u}}
      h=h.replace(RP,(m,x,y,z)=>x+JSON.stringify(P).replace(/<\//g,'<\\/')+z)}
    const t={};for(const k of keys)t[k]=L.map(l=>TM[l][k]);
    const block='\n<!-- UEB -->\n<script>window.ST_UEB='+JSON.stringify({L,t}).replace(/<\//g,'<\\/')+'</script>\n<script src="selbsttest_uebersetzung.js"></script>\n<!-- /UEB -->';
    const i=h.lastIndexOf('</body>');fs.writeFileSync(f,h.slice(0,i).replace(/\n$/,'')+block+'\n'+h.slice(i));
  }
}
await b.close();
if(cmd==='offen')console.log(JSON.stringify([...offen].map(([d,s])=>[d,[...s]])));
if(fehler)process.exit(1);
})();
