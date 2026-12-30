/* node tools/kiste/test.js [id ...] – lässt Computer gegen Computer spielen (nur Spiellogik). */
const fs=require('fs'),path=require('path'),vm=require('vm');const D=path.resolve(__dirname,'../../materials/klassenspiele/kiste');
const W=(de,vi,ar,es,pt,uk,ru,tr)=>({de,vi,ar,es,pt,uk,ru,tr});
let fehler=0;
const ids=process.argv.slice(2).length?process.argv.slice(2):fs.readdirSync(D).filter(f=>f.endsWith('.js')&&!['kit.js','fragen.js'].includes(f)).map(f=>f.slice(0,-3));
for(const id of ids){
  let G;const el={appendChild(){}};
  const sand={console,Kiste:{W,spiel:g=>G=g,esc:x=>String(x),t:o=>o.de},document:{head:el,body:el,createElement:()=>({style:{}}),getElementById:()=>null}};sand.window=sand;
  try{
    vm.runInNewContext(fs.readFileSync(path.join(D,'fragen.js'),'utf8'),sand);
    vm.runInNewContext(fs.readFileSync(path.join(D,id+'.js'),'utf8'),sand);
    const fehlt=[];(function pruefe(o,p){if(o&&typeof o==='object'){if('de'in o){for(const l of G.nurDeutsch?[]:['vi','ar','es','pt','uk'])if(!o[l])fehlt.push(p+'.'+l);}else for(const k in o)pruefe(o[k],p+'.'+k);}})({name:G.name,kurz:G.kurz,regeln:G.regeln},id);
    if(fehlt.length)throw new Error('Übersetzung fehlt: '+fehlt.join(' '));
    let zuege=0,spiele=0;
    for(let n=G.min;n<=G.max;n++)for(let r=0;r<60;r++){
      const rnd=k=>Math.floor(Math.random()*k);
      const stufe=G.stufen&&r%2?(r%4===1?'profi':'anfaenger'):'';
      if(stufe==='profi'&&r>12)continue; /* Profi-Suche rechnet länger */
      const ctx={rnd,klasse:r%2===0,profi:stufe==='profi',anfaenger:stufe==='anfaenger',misch:a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;},spieler:Array.from({length:n},(_,i)=>({name:'P'+i,bot:true}))};
      const s=G.start(n,ctx);let k=0,e;
      while(!(e=G.ende(s))){
        if(++k>3000)throw new Error('kein Ende bei '+n+' Spielern');
        const d=G.dran(s);if(!d.length)throw new Error('niemand dran');
        const i=d[rnd(d.length)];for(let v=-1;v<n;v++)if(G.sicht)JSON.stringify(G.sicht(s,v));
        const a=G.bot(G.sicht?JSON.parse(JSON.stringify(s)):s,i,ctx);
        if(a==null||G.zug(s,i,JSON.parse(JSON.stringify(a)),ctx)===false)throw new Error('ungültiger Computerzug '+JSON.stringify(a)+' bei '+n+' Spielern');
        if(JSON.stringify(JSON.parse(JSON.stringify(s)))!==JSON.stringify(s))throw new Error('Zustand ist kein reines JSON');
        for(const bad of [{},{a:'x'},null,{i:999,x:-1,y:99}]){const vor=JSON.stringify(s);const r2=(()=>{try{return G.zug(s,i,bad,ctx);}catch(_){return 'wurf';}})();if(r2==='wurf'||(r2===false&&JSON.stringify(s)!==vor)||r2!==false)throw new Error('Müll-Zug nicht sauber abgelehnt: '+JSON.stringify(bad));}
      }
      zuege+=k;spiele++;
    }
    console.log('OK ',id,spiele,'Partien, Ø',Math.round(zuege/spiele),'Züge');
  }catch(e){fehler++;console.log('FEHLER',id,e.message);}
}
process.exit(fehler?1:0);
