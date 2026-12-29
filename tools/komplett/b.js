// LF7–LF10: fehlendes Ukrainisch. node tools/komplett/b.js liste|bauen
const fs=require('fs'),path=require('path'),os=require('os');const {chromium}=require('playwright');const DE=require('./b_de.js');
function tm(){const t={};for(const d of [path.join(__dirname,'..','infotext','tm'),path.join(__dirname,'tm')])for(const f of fs.readdirSync(d))Object.entries(JSON.parse(fs.readFileSync(path.join(d,f)))).forEach(([k,v])=>{const u=typeof v==='string'?v:v.uk;if(u)t[k]=u});return t;}
const files=fs.readdirSync('.').filter(f=>/^LF(7|8|9|10)_M_\d+_Arbeitsblatt_online.*\.html$/.test(f));
(async()=>{
  const T=tm(),b=await chromium.launch(),p=await b.newPage(),todo=new Set(),rest={};
  for(const f of files){
    await p.goto('file://'+path.resolve(f));
    const de=await p.evaluate(`(${DE.toString()})()`);
    const miss=await p.evaluate(()=>Object.keys(TX).filter(k=>!TX[k][6]).map(k=>[k,TX[k][3]]));
    const neu={};
    for(const [k,es] of miss){if(de[k]===undefined){if(T['es:'+es])neu[k]=T['es:'+es];else (rest[k]=rest[k]||[]).push([f,es]);continue;}if(T[de[k]])neu[k]=T[de[k]];else todo.add(de[k]);}
    if(process.argv[2]==='bauen'){
      let s=fs.readFileSync(f,'utf8');const a=s.indexOf('const TX=')+9,e=s.indexOf('\n',a),line=s.slice(a,e).replace(/;\s*$/,''),TX=JSON.parse(line);
      let n=0;for(const k in neu){const r=TX[k];while(r.length<6)r.push('');r[6]=neu[k];n++;}
      s=s.slice(0,a)+JSON.stringify(TX).replace(/<\//g,'<\\/')+';'+s.slice(e);fs.writeFileSync(f,s);
      console.log(f,'neu',n,'offen',miss.length-n);
    }
  }
  await b.close();
  fs.writeFileSync(path.join(os.tmpdir(),'b_todo.json'),JSON.stringify([...todo]));
  console.log('Dateien',files.length,'offen',todo.size,'Wörter',[...todo].join(' ').split(' ').length,'ohne deutschen Text',Object.keys(rest).length);
  console.log(JSON.stringify(Object.entries(rest).slice(0,60).map(([k,v])=>[k,v.length,v[0][1]])));
})();
