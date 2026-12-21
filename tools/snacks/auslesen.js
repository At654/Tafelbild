/* Liest die Inhalte eines Selbsttests (PRUEFUNG, MC, ZUORD, TRN ...) aus der HTML-Datei. */
const fs=require('fs'),vm=require('vm');
function literal(src,i){ /* JSON-/JS-Literal ab Position i bis zur passenden Klammer */
 let d=0,q=null;
 for(let j=i;j<src.length;j++){const c=src[j];
  if(q){if(c==='\\')j++;else if(c===q)q=null;continue;}
  if(c==='"'||c==="'")q=c;else if(c==='['||c==='{')d++;else if(c===']'||c==='}'){if(!--d)return src.slice(i,j+1);}}
}
function lies(datei){
 const h=fs.readFileSync(datei,'utf8'),out={};
 for(const n of ['window.PRUEFUNG','MC','ZUORD','LUECKEN','TRN','TR','UI','ES','I18N','L','D','Q']){
  const m=new RegExp('(?:(?:var|const|let)\\s+|(?=window\\.))'+n.replace('.','\\.')+'\\s*=\\s*(?=[\\[{])').exec(h);
  if(!m)continue;
  try{out[n.replace('window.','')]=vm.runInNewContext('('+literal(h,m.index+m[0].length)+')');}catch(e){}
 }
 return out;
}
module.exports=lies;
if(require.main===module){
 const files=fs.readdirSync('.').filter(f=>/^(LF\d+|WiSo\d|WPF-[A-Za-z]+|LFX)_M_\d+_Selbsttest(_mehrsprachig|_ES)?\.html$/.test(f));
 const g={};
 for(const f of files){const d=lies(f);const [,p,,v]=f.match(/^(.*?)_M_(\d+)_Selbsttest(.*)\.html$/);
  const sig=Object.keys(d).join(',')+' | P:'+((d.PRUEFUNG||{}).aufgaben||[]).length+' tr:'+Object.keys((((d.PRUEFUNG||{}).aufgaben||[])[0]||{}).tr||{}).join('/')+' TRN:'+(d.TRN?Object.values(d.TRN)[0].length||Object.keys(Object.values(d.TRN)[0]).join('/'):0);
  (g[p+v+' :: '+sig]=g[p+v+' :: '+sig]||[]).push(f.match(/_M_(\d+)_/)[1]);}
 Object.keys(g).sort().forEach(k=>console.log(k,'x'+g[k].length));
}
