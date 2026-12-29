// Ukrainisch in Lernspielen ergänzen (braucht acorn: NODE_PATH auf dessen node_modules setzen).
//   node tools/spiele-uk/uk.js offen <Datei...>  -> fehlende Texte (JSON)
//   node tools/spiele-uk/uk.js bauen <Datei...>  -> schreibt uk in alle vollständig übersetzten Dateien
const fs=require('fs'),path=require('path'),acorn=require('acorn');
const TM={};
for(const d of [path.join(__dirname,'tm'),path.join(__dirname,'..','selbsttest-uk','tm')].reverse())
  if(fs.existsSync(d))for(const f of fs.readdirSync(d).sort())Object.assign(TM,JSON.parse(fs.readFileSync(path.join(d,f))));
const CYR=/[а-яё]/i, LET=/[a-zäöüа-яё]{2}/i;
const key=p=>p.key&&(p.key.name!==undefined?p.key.name:p.key.value);
const str=n=>n&&n.type==='Literal'&&typeof n.value==='string'?n.value:n&&n.type==='TemplateLiteral'&&!n.expressions.length?n.quasis[0].value.cooked:undefined;
const kids=n=>Object.values(n).flatMap(v=>Array.isArray(v)?v:[v]).filter(v=>v&&typeof v.type==='string');
const walk=(n,f)=>{if(f(n)!==false)kids(n).forEach(c=>walk(c,f))};
const [cmd,...files]=process.argv.slice(2);const offen=new Set(),bericht=[];
for(const file of files){
  const h=fs.readFileSync(file,'utf8');const trees=[];let miss=0,warn=[];
  const js=file.endsWith('.js');
  for(const m of js?[Object.assign([h,'',h],{index:-1})]:h.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)){
    if(/\bsrc=/.test(m[1])||!m[2].trim())continue;const at=js?0:m.index+m[0].indexOf('>')+1;
    try{trees.push([at,/json/.test(m[1])?acorn.parseExpressionAt(m[2],0,{ecmaVersion:'latest'}):acorn.parse(m[2],{ecmaVersion:'latest',sourceType:/module/.test(m[1])?'module':'script'})])}catch(e){if(/"ru"|\bru\s*:/.test(m[2]))warn.push('Skript nicht lesbar: '+e.message)}
  }
  // Sprachlisten
  const lists=[];
  for(const [at,t] of trees)walk(t,n=>{if(n.type!=='ArrayExpression'||n.elements.length<2)return;const e=n.elements;
    const code=x=>!x?null:x.type==='ArrayExpression'?str(x.elements[0]):x.type==='ObjectExpression'?str((x.properties.find(p=>['c','code','id','k','l'].includes(key(p)))||{}).value):str(x);
    const c=e.map(code);if(c.every(x=>/^[a-z]{2}$/.test(x||''))&&c.includes('ru')){lists.push({at,n,c,kind:e[0].type});return false}});
  const main=lists.filter(l=>l.kind==='ArrayExpression').sort((a,b)=>b.c.length-a.c.length)[0];
  const ri=main?main.c.indexOf('ru'):-1,N=main?main.c.filter(c=>c!=='uk').length:0;
  const ins=[];const put=(at,n,text)=>{let p=at+n.end-1;let q=p-1;while(/\s/.test(h[q]))q--;ins.push([p,(h[q]===','||h[q]==='['||h[q]==='{'?'':',')+text])};
  const uk=d=>{if(TM[d]!==undefined)return TM[d];if(d==='Русский'||d==='Russisch')return 'Українська';if(d==='RU')return 'UK';if(d==='ru-RU')return 'uk-UA';if(!LET.test(d))return d;offen.add(d);miss++;return ''};
  // Wert in gleicher Form nachbauen (Vorlage: deutscher bzw. russischer Knoten)
  const build=(n,at)=>{const s=str(n);if(s!==undefined)return JSON.stringify(uk(s));
    if(n.type==='ArrayExpression')return '['+n.elements.map(x=>x?build(x,at):'null').join(',')+']';
    if(n.type==='ObjectExpression')return '{'+n.properties.map(p=>JSON.stringify(String(key(p)))+':'+build(p.value,at)).join(',')+'}';
    if(n.type==='Literal')return h.slice(at+n.start,at+n.end);
    warn.push('unbekannte Form: '+h.slice(at+n.start,at+n.start+60));return '""'};
  for(const [at,t] of trees)walk(t,n=>{
    const l=lists.find(x=>x.n===n&&x.at===at);
    if(l){if(!l.c.includes('uk')){const e=n.elements,r=e[l.c.indexOf('ru')];
        if(r.type==='ArrayExpression')put(at,n,JSON.stringify(r.elements.map((x,i)=>{const s=str(x)||'';return i===0?'uk':s.replace('🇷🇺','🇺🇦').replace(/\bRU\b/,'UK').replace('Русский','Українська').replace('Russisch','Ukrainisch')})));
        else if(r.type==='ObjectExpression')put(at,n,h.slice(at+r.start,at+r.end).replace(/(['"])ru\1/,'$1uk$1').replace('🇷🇺','🇺🇦').replace(/\bRU\b/,'UK').replace('Русский','Українська'));
        else put(at,n,"'uk'")}
      return false}
    if(n.type==='ObjectExpression'){const p=n.properties.filter(p=>p.type==='Property'),ru=p.find(x=>key(x)==='ru');
      if(ru&&!(ru.value.type==='Identifier')&&!p.some(x=>key(x)==='uk')){const de=p.find(x=>key(x)==='de'),r=str(ru.value);
        const eigen=r!==undefined&&/^(Русский|Russisch|RU|ru(-RU)?|.*🇷🇺.*)$/.test(r);
        const idx=typeof ru.value.value==='number'&&p.every(x=>x.value&&typeof x.value.value==='number');
        put(at,n,'"uk":'+(idx?Math.max(...p.map(x=>x.value.value))+1:eigen?JSON.stringify(r.replace('Русский','Українська').replace('Russisch','Ukrainisch').replace('🇷🇺','🇺🇦').replace(/\bRU\b/,'UK').replace(/^ru\b/,'uk').replace('-RU','-UA')):build((de||ru).value,at)))}}
    if(n.type==='ArrayExpression'&&ri>0){const v=n.elements.map(str);
      if(v.length>ri&&v.length<=N&&v.every(x=>x!==undefined)&&CYR.test(v[ri])&&!CYR.test(v[0]))
        put(at,n,[...Array(N-v.length).fill('""'),JSON.stringify(uk(v[0]))].join(','))}
    // Aufrufe wie X("de","es",…,"ru",…) in der Reihenfolge der Sprachliste
    if(n.type==='CallExpression'&&ri>0&&n.arguments.length===N){const v=n.arguments.map(str);
      if(v.every(x=>x!==undefined)&&CYR.test(v[ri])&&!CYR.test(v[0]))put(at,n,JSON.stringify(uk(v[0])))}
  });
  h.includes('const X=(de,es,pt,ru,ti)=>({de,es,pt,ru,ti})')&&ins.push([-1,'X']);
  bericht.push({file,miss,n:ins.length,listen:lists.length,warn});
  if(cmd==='bauen'&&!miss&&!warn.length&&(js||lists.length)&&ins.length){let o=h;for(const [p,x] of ins.filter(i=>i[0]>=0).sort((a,b)=>b[0]-a[0]))o=o.slice(0,p)+x+o.slice(p);o=o.replace('const X=(de,es,pt,ru,ti)=>({de,es,pt,ru,ti})','const X=(de,es,pt,ru,ti,uk)=>({de,es,pt,ru,ti,uk})');fs.writeFileSync(file,o)}
}
if(cmd==='offen')console.log(JSON.stringify([...offen]));
if(cmd==='bericht')console.log(JSON.stringify(bericht));
if(cmd==='bauen')console.log(bericht.filter(b=>b.miss||b.warn.length||!b.n||(!b.listen&&!b.file.endsWith('.js'))).map(b=>b.file+' miss='+b.miss+' '+b.warn.join(';')+(b.listen?'':' keine Sprachliste')).join('\n'));
