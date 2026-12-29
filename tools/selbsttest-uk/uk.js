// Ukrainisch in Selbsttests ergänzen (Formate TRN+PRUEFUNG und TR/UI/LANGS).
//   node tools/selbsttest-uk/uk.js offen <Datei...>   -> fehlende deutsche Texte (JSON)
//   node tools/selbsttest-uk/uk.js bauen <Datei...>   -> schreibt uk aus tm/*.json in die Dateien
const fs=require('fs'),path=require('path'),vm=require('vm');
const dir=path.join(__dirname,'tm'),TM={};
if(fs.existsSync(dir))for(const f of fs.readdirSync(dir).sort())Object.assign(TM,JSON.parse(fs.readFileSync(path.join(dir,f))));
const RT=/(var TRN=)(\{.*?\})(;?\s*(?:var |<\/script>))/s, RP=/(window\.PRUEFUNG=)(\{.*\})(;?\s*<\/script>)/;
const txt=s=>typeof s==='string'&&/[a-zäöüа-яё]{2}/i.test(s);
const [cmd,...files]=process.argv.slice(2);const offen=new Set();
for(const f of files){
  let h=fs.readFileSync(f,'utf8');const lk=/var LK=(\[[^\]]*\])/.exec(h);
  const need=d=>{if(TM[d]!==undefined)return TM[d];if(txt(d)){offen.add(d);return null}return d};
  const a=RT.exec(h);
  if(a&&lk){const T=vm.runInNewContext('('+a[2]+')'),L=JSON.parse(lk[1]);
    if(!L.includes('uk')){for(const k in T){while(T[k].length<L.length)T[k].push('');T[k].push(need(k))}
      h=h.replace(RT,(m,x,y,z)=>x+JSON.stringify(T)+z).replace(lk[0],'var LK='+JSON.stringify(L.concat('uk'))).replace(/(NM=\{[^}]*ru:"Русский")\}/,'$1,uk:"Українська"}');}}
  // feste Bedienwörter (UI) bekommen die ukrainische Spalte ebenfalls
  h=h.replace(/(\bUI=)(\{[^{}]*\})/,(m,x,y)=>{const U=vm.runInNewContext('('+y+')');for(const k in U)if(U[k].length===6){const t=TM[k];if(t===undefined)offen.add(k);U[k].push(t||'')}return x+JSON.stringify(U)});
  // Format LF1: TR je Sprache nach Kennung; Vorlage für diese Texte ist die russische Fassung
  h=h.replace(/(var TR = )(\{.*?\})(;\s*var UI = )(\{.*?\})(;\s*var LANGS = )(\[.*?\])(;)/s,(m,a,tr,b,ui,c,la,d)=>{
    const T=vm.runInNewContext('('+tr+')'),U=vm.runInNewContext('('+ui+')'),L=vm.runInNewContext(la);
    if(T.uk)return m;
    T.uk={};for(const k in T.ru)T.uk[k]=need(T.ru[k]);
    for(const k in U)U[k].uk=need(U[k].de);
    L.push({c:'uk',n:'Українська',f:'🇺🇦'});
    return a+JSON.stringify(T)+b+JSON.stringify(U)+c+JSON.stringify(L)+d});
  const p=RP.exec(h);
  if(p){const P=vm.runInNewContext('('+p[2]+')');
    const walk=o=>{if(!o||typeof o!=='object')return;if(o.tr&&o.tr.ru&&!o.tr.uk){const u={};for(const k in o.tr.ru){const d=o[k];u[k]=Array.isArray(d)?d.map(x=>x===null?null:need(x)):need(d)}o.tr.uk=u}for(const k in o)if(k!=='tr')walk(o[k])};
    walk(P);h=h.replace(RP,(m,x,y,z)=>x+JSON.stringify(P)+z);}
  if(cmd==='bauen'){if(offen.size)throw new Error(f+': '+offen.size+' Texte ohne Übersetzung');fs.writeFileSync(f,h)}
}
if(cmd==='offen')console.log(JSON.stringify([...offen],null,0));
