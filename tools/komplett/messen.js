// Misst, welche Texte der Online-Arbeitsblätter in welchen Sprachen fehlen. node tools/komplett/messen.js
const fs=require('fs'),path=require('path'),vm=require('vm');const {chromium}=require('playwright');
const L=['uk','ru','pt','vi','es','ar','tr'];
function obj(src,re){const a=src.search(re);if(a<0)return null;let i=src.slice(a).search(/[\[{]/)+a,d=0,q=null;for(let j=i;j<src.length;j++){const c=src[j];if(q){if(c==='\\')j++;else if(c===q)q=null;}else if(c==='"'||c==="'")q=c;else if(c==='{'||c==='[')d++;else if((c==='}'||c===']')&&!--d)return src.slice(i,j+1);}return null;}
(async()=>{
  global.window={};require(path.resolve('uebersicht_daten.js'));const files=new Set();const w=o=>{if(Array.isArray(o))o.forEach(w);else if(o&&typeof o==='object'){if(o.c==='online')files.add(o.u);else Object.values(o).forEach(w)}};w(window.UEB.groups);
  const b=await chromium.launch(),p=await b.newPage(),res={},uniq={};
  const add=(k,f,de,miss,stat)=>{de=(de||'').replace(/\s+/g,' ').trim();if(!de||!/[a-zäöü]{3}/i.test(de)||!miss.length)return;const u=uniq[k]||(uniq[k]=new Map());const s=u.get(de)||new Set();miss.forEach(l=>s.add(l));u.set(de,s);stat.n++;};
  for(const f of files){
    const src=fs.readFileSync(f,'utf8');if(/_leicht/.test(f))continue;
    await p.goto('file://'+path.resolve(f));const stat={n:0,nokey:0};let k;
    if(/var TR\s*=\s*\{"[^"]+":\s*\[/.test(src)){k='A';const TR=JSON.parse(obj(src,/var TR\s*=\s*\{/));
      const lo=/var LORDER = (\[[^\]]*\])/.exec(src);let o={};
      if(lo)JSON.parse(lo[1]).forEach((l,i)=>o[l]=i);else{const m=/function text\(k\)\{.*/.exec(src)[0];const ix=/var IDX = (\{.*?\});/.exec(src);if(ix&&/IDX/.test(m))o=JSON.parse(ix[1]);else{for(const x of m.matchAll(/lang===?"(\w+)" \? t\[(\d)\]/g))o[x[1]]=+x[2];const r=/:\s*t\[(\d)\]\)/.exec(m);if(r)for(const x of src.matchAll(/data-setlang="(\w+)"/g))if(!(x[1] in o))o[x[1]]=+r[1];if(!Object.keys(o).length)for(const x of /\{((?:\w+:\d,? ?)+)\}/.exec(m)[1].matchAll(/(\w+):(\d)/g))o[x[1]]=+x[2];}}
      const de=await p.evaluate(()=>{const o={};document.querySelectorAll('[data-k]').forEach(e=>{const c=e.cloneNode(true);c.querySelectorAll('[data-k],.tl').forEach(x=>x.remove());o[e.dataset.k]=c.textContent});return o});
      for(const key in TR){const miss=L.filter(l=>!(l in o)||!TR[key][o[l]]);if(de[key]===undefined)stat.nokey++;else add(k,f,de[key],miss,stat);}
    }else if(/const TX\s*=/.test(src)){k='B';const r=await p.evaluate(()=>{const o={};document.querySelectorAll('[data-k]').forEach(e=>{const c=e.cloneNode(true);c.querySelectorAll('[data-k],.tl,.tlb').forEach(x=>x.remove());o[e.dataset.k]=c.textContent});return {tx:Object.fromEntries(Object.entries(TX).map(([x,v])=>[x,v.map(y=>!!y)])),o,li:LI}});
      for(const key in r.tx){const miss=L.filter(l=>!(l in r.li)||!r.tx[key][r.li[l]]);if(!miss.length)continue;if(r.o[key]===undefined)stat.nokey++;else add(k,f,r.o[key],miss,stat);}
    }else if(/window\.DATA=/.test(src)){k='W';const ss=await p.evaluate(()=>{const out=[],seen=new Set();const go=o=>{if(!o||typeof o!=='object'||seen.has(o))return;seen.add(o);if(typeof o.d==='string')out.push(o.d);Object.entries(o).forEach(([x,v])=>{if(x!=='task')go(v)})};go(window.DATA);Object.values(window.UI).forEach(u=>out.push(u[0]));return out});
      ss.forEach(d=>add(k,f,d,L.filter(l=>l!=='es'),stat));
    }else if(/var DATA=\{"MODE"/.test(src)){k='X';const D=await p.evaluate(()=>({S:DATA.SEG,T:DATA.T}));Object.entries(D.S).forEach(([i,d])=>add(k,f,typeof d==='string'?d:d.de,L.filter(l=>!(D.T[i]&&D.T[i][l])),stat));
    }else if(/var TR\s*=\s*\{/.test(src)){const TR=JSON.parse(obj(src,/var TR\s*=\s*\{/));
      if(Object.values(TR)[0].de){k='C';for(const id in TR)add(k,f,TR[id].de,L.filter(l=>!TR[id][l]),stat);
        stat.spans=await p.evaluate(()=>document.querySelectorAll('[data-id]').length);}
      else{k='D';const de=await p.evaluate(()=>[...document.querySelectorAll('[data-id]')].map(e=>[e.dataset.id,e.textContent]));de.forEach(([id,d])=>add(k,f,d,L.filter(l=>!(TR[l]&&TR[l][id])),stat));}
    }else k='sonst';
    (res[k]=res[k]||[]).push([f,stat.n,stat.nokey]);
  }
  await b.close();
  for(const k in res){const u=uniq[k]||new Map();const words=[...u.keys()].reduce((a,d)=>a+d.split(' ').length,0),pw=[...u].reduce((a,[d,s])=>a+d.split(' ').length*s.size,0);
    console.log(k,'Dateien',res[k].length,'Texte(einmalig)',u.size,'Wörter',words,'Wörter×Sprachen',pw,'ohne deutschen Schlüssel',res[k].reduce((a,x)=>a+x[2],0));
    const c={};u.forEach(s=>{const x=[...s].sort().join(',');c[x]=(c[x]||0)+1});console.log('  ',JSON.stringify(Object.entries(c).sort((a,b)=>b[1]-a[1]).slice(0,6)));}
})();
