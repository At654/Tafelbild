/* Gleiche Welle – alle tippen geheim drei Begriffe; gleiche Begriffe bringen Punkte.
   Inhalte: welle_klasse.js / welle_privat.js (window.INHALT). Kern: runde.js */
(function(){
"use strict";
const I=window.INHALT,MAXLEN=24,NACHLAUF=5000;

/* ---------- Vergleich der Begriffe ---------- */
const ARTIKEL=/^(der|die|das|den|dem|ein|eine|einen|einem|einer|the|an|a|el|la|los|las|un|una|o|os|as|um|uma|bir)\s+/;
function schluessel(w){
  let t=String(w).normalize('NFC').toLowerCase().replace(/i̇/g,'i').trim().replace(ARTIKEL,'');
  t=t.replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').replace(/ae/g,'a').replace(/oe/g,'o').replace(/ue/g,'u').replace(/ё/g,'е');
  t=t.replace(/[ً-ْـ]/g,'').replace(/[أإآ]/g,'ا').replace(/^ال(?=..)/,'');
  return t.replace(/[^\p{L}\p{M}\p{N}]/gu,'')||t;
}
const ENDEN=['n','en','e','er','s','es'];
function gleich(a,b){
  if(a===b)return true;
  if(a.length>b.length)[a,b]=[b,a];
  return a.length>=3&&b.startsWith(a)&&ENDEN.includes(b.slice(a.length));
}
/* Eintrag: {p:pid, w:Begriff, k:Schlüssel}. Gruppe: {id, teile:[[Eintrag,…],…]} – teile = automatisch erkannte Gruppen */
const alle=g=>g.teile.flat();
const personen=g=>[...new Set(alle(g).map(e=>e.p))];
const wertVon=n=>n===2?3:n>=3?1:0;
function gruppieren(s){
  const teile=[];
  Object.keys(s.worte).forEach(p=>s.worte[p].forEach(w=>{
    if(!w)return;
    const e={p,w,k:schluessel(w)},t=teile.find(t=>t.some(x=>gleich(x.k,e.k)));
    if(t)t.push(e);else teile.push([e]);
  }));
  s.nr=0;
  s.gruppen=teile.map(t=>({id:++s.nr,teile:[t]})).sort((a,b)=>personen(b).length-personen(a).length||a.teile[0][0].k.localeCompare(b.teile[0][0].k));
}
/* Trennen: erst die zusammengelegten Teile, sonst die verschiedenen Schreibweisen */
function trennTeile(g){
  if(g.teile.length>1)return g.teile;
  const m={};g.teile[0].forEach(e=>{const k=e.w.toLowerCase();(m[k]=m[k]||[]).push(e);});
  return Object.values(m);
}

/* ---------- Ablauf (nur Gastgeber) ---------- */
const misch=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
function kategorien(opt){
  if(!I.themen)return misch(I.kat).map(k=>({k:[k]}));
  let th=I.themen.filter(t=>(opt.themen||[]).includes(t.id));
  if(!th.length)th=I.themen.filter(t=>I.std.includes(t.id));
  const stapel=misch(th).map(t=>misch(t.kat).map(k=>({k,th:t.name}))),aus=[];
  while(stapel.some(x=>x.length))stapel.forEach(x=>{if(x.length)aus.push(x.pop());});
  return aus;
}
function neueRunde(G){
  const s=G.s;G.runde++;
  if(!s.pool.length)s.pool=kategorien(G.opt);
  const k=s.pool.shift();
  Object.assign(s,{phase:'tippen',kat:k.k,thema:k.th||'',worte:{},gruppen:[],plus:{},bis:G.opt.zeit?Date.now()+G.opt.zeit*1000:0});
}
function aufloesen(G){G.s.phase='gruppen';G.s.bis=0;gruppieren(G.s);}
function werten(G){
  const s=G.s;s.plus={};
  G.players.forEach(p=>s.plus[p.pid]=0);
  s.gruppen.forEach(g=>{const l=personen(g),v=wertVon(l.length);l.forEach(p=>s.plus[p]=(s.plus[p]||0)+v);});
  G.players.forEach(p=>p.punkte+=s.plus[p.pid]||0);
  s.phase='wertung';
}
function aktion(G,pid,a,{chef}){
  const s=G.s;
  if(a.t==='abgabe'&&s.phase==='tippen'){
    if(s.worte[pid]||!Array.isArray(a.w))return;
    s.worte[pid]=[0,1,2].map(i=>typeof a.w[i]==='string'?a.w[i].replace(/\s+/g,' ').trim().slice(0,MAXLEN):'');
    if(G.players.every(p=>s.worte[p.pid]))aufloesen(G);
    return;
  }
  if(!chef)return;
  if(a.t==='ohne'&&s.phase==='tippen'&&Object.keys(s.worte).length)aufloesen(G);
  else if(a.t==='zusammen'&&s.phase==='gruppen'){
    const x=s.gruppen.find(g=>g.id===a.a),y=s.gruppen.find(g=>g.id===a.b);
    if(!x||!y||x===y)return;
    x.teile=x.teile.concat(y.teile);s.gruppen.splice(s.gruppen.indexOf(y),1);
  }else if(a.t==='trennen'&&s.phase==='gruppen'){
    const g=s.gruppen.find(g=>g.id===a.g);if(!g)return;
    const t=trennTeile(g);if(t.length<2)return;
    s.gruppen.splice(s.gruppen.indexOf(g),1,...t.map(x=>({id:++s.nr,teile:[x]})));
  }else if(a.t==='werten'&&s.phase==='gruppen')werten(G);
  else if(a.t==='weiter'&&s.phase==='wertung'){
    if(G.runde>=G.opt.runden)G.phase='ende';else neueRunde(G);
  }
}

/* ---------- Anzeige ---------- */
const rang=G=>G.players.slice().sort((a,b)=>b.punkte-a.punkte);
let jetzt=null,stand=null,frist=0,gesendet='';
const schl=c=>(c.G.partie||0)+'-'+c.G.runde;
const eingaben=()=>[0,1,2].map(i=>{const x=document.getElementById('wl'+i);return x?x.value:'';});
function abgeben(c,w){
  c.lokal.meine={r:schl(c),w:w.map(x=>x.trim().slice(0,MAXLEN))};c.merke();
  c.tu({t:'abgabe',w});
}
/* Zähler und Uhr ändern sich laufend. Sie werden direkt geschrieben, damit die Eingabefelder
   nicht neu gezeichnet werden (sonst klappt am Handy die Tastatur zu). */
function fuellen(){
  const c=jetzt;if(!c||c.G.phase!=='spiel'||c.s.phase!=='tippen')return;
  const z=document.getElementById('wlZahl');
  if(z)z.textContent=c.G.players.filter(p=>c.s.da.includes(p.pid)).length+' / '+c.G.players.length+' ✓';
  const u=document.getElementById('wlUhr');
  if(u&&c.opt.zeit){
    const r=Math.max(0,Math.ceil((frist-Date.now())/1000));
    u.textContent='⏱ '+r+' s';u.classList.toggle('knapp',r<=10);
    const k=schl(c);
    if(!r&&gesendet!==k&&document.getElementById('wlForm')&&!c.warten){gesendet=k;abgeben(c,eingaben());}
  }
}
setInterval(fuellen,500);

const namen=(c,l)=>l.map(p=>c.esc(c.name(p))).join(', ');
function gruppeHtml(c,g,waehlbar){
  const l=alle(g),n=personen(g).length,v=wertVon(n),zahl={};
  l.forEach(e=>zahl[e.w]=(zahl[e.w]||0)+1);
  const woerter=Object.keys(zahl).sort((a,b)=>zahl[b]-zahl[a]);
  const wer=personen(g).map(p=>{const w=[...new Set(l.filter(e=>e.p===p).map(e=>e.w))];return `<span class="wl-wer${p===c.ich.pid?' ich':''}">${c.esc(c.name(p))}${woerter.length>1?': <bdi>'+c.esc(w.join(', '))+'</bdi>':''}</span>`;}).join('');
  const inhalt=`<span class="wl-kopf"><b dir="auto">${woerter.map(c.esc).join(' = ')}</b><span class="wl-p p${v}">${n===2?'🌊 ':''}+${v}</span></span><span class="wl-leute">${wer}</span>`;
  const cls='wl-g n'+Math.min(n,3);
  return waehlbar?`<button type="button" class="${cls}${c.lokal.wahl===g.id?' wahl':''}" data-g="${g.id}" aria-pressed="${c.lokal.wahl===g.id}">${inhalt}</button>`:`<div class="${cls}">${inhalt}</div>`;
}
const tabelle=c=>`<table><tr><th></th><th>${c.T('plus')}</th><th>${c.T('summe')}</th></tr>${rang(c.G).map(p=>`<tr${p.pid===c.ich.pid?' class="ich"':''}><th>${c.esc(p.name)}</th><td>${c.G.s.phase==='wertung'?'+'+(c.s.plus[p.pid]||0):''}</td><td><b>${p.punkte}</b></td></tr>`).join('')}</table>`;
const karte=c=>`<div class="kopf"><span>${c.T('welle')} ${c.G.runde} / ${c.opt.runden}</span>${c.s.thema?`<span>${c.esc(c.s.thema)}</span>`:''}<span>⭐ ${c.ich.punkte}</span></div><div class="talk frage">🌊 ${c.T(c.s.kat)}</div>`;

function zeige(c){
  jetzt=c;const s=c.s;
  if(s!==stand){stand=s;if(s.rest!=null)frist=Date.now()+s.rest*1000;}
  if(c.G.phase==='ende'){
    const r=rang(c.G),platz=p=>1+r.filter(q=>q.punkte>p.punkte).length;
    const pod=[r[1],r[0],r[2]].map((p,i)=>p?`<div style="height:${[92,122,72][i]}px">${['🥈','🥇','🥉'][platz(p)===1?1:platz(p)===2?0:2]}<br>${c.esc(p.name)}<br>${p.punkte}</div>`:'').join('');
    return `<div class="mitte"><h2 style="text-align:center">🏆 ${c.T('rangliste')}</h2><div class="podest">${pod}</div><ol class="namen">${r.map(p=>`<li><span>${platz(p)}. ${c.esc(p.name)}</span><b>${p.punkte}</b></li>`).join('')}</ol></div>`;
  }
  let h=karte(c);
  if(s.phase==='tippen'){
    const fertig=s.da.includes(c.ich.pid),uhr=`<div class="wl-lage"><span id="wlZahl" role="status"></span><span id="wlUhr" role="timer"></span></div>`;
    setTimeout(fuellen,0);
    if(fertig){
      const m=c.lokal.meine&&c.lokal.meine.r===schl(c)?c.lokal.meine.w.filter(x=>x):[];
      h+=`${uhr}<div class="box" style="text-align:center">✓ ${c.T('abgegeben')}<p>${m.map(w=>`<bdi class="chip">${c.esc(w)}</bdi>`).join('')}</p></div><div class="hinweis warte">${c.T('warte')}</div>${c.chef?`<button type="button" class="breit" data-tu='{"t":"ohne"}'>${c.T('ohne')}</button>`:''}`;
    }else h+=`${uhr}<form id="wlForm" class="box" autocomplete="off"><p><b>${c.T('tippe')}</b><br><small>${c.T('sprache')}</small></p>${[0,1,2].map(i=>`<input type="text" id="wl${i}" data-runde="${schl(c)}" maxlength="${MAXLEN}" dir="auto" autocapitalize="sentences" enterkeyhint="${i<2?'next':'send'}" aria-label="${c.de('begriff')} ${i+1}" placeholder="${i+1}.">`).join('')}<button class="gelb breit">${c.T('senden')}</button></form>`;
    return `<div class="mitte">${h}</div>`;
  }
  if(s.phase==='gruppen'){
    const wahl=s.gruppen.find(g=>g.id===c.lokal.wahl);
    h+=`<div class="hinweis${c.chef?'':' warte'}">${c.T(c.chef?'ordnen':'ordnet')}</div>`;
    h+=s.gruppen.length?s.gruppen.map(g=>gruppeHtml(c,g,c.chef)).join(''):`<p>${c.T('nichts')}</p>`;
    if(c.chef)h+=`<div class="wl-fuss">${wahl?`<div class="reihe">${trennTeile(wahl).length>1?`<button type="button" data-tu='{"t":"trennen","g":${wahl.id}}'>✂️ ${c.T('trennen')}</button>`:''}<button type="button" id="wlAb">✕ ${c.T('abbrechen')}</button></div>`:''}<button type="button" class="gelb breit" data-tu='{"t":"werten"}'>${c.T('werten')}</button></div>`;
    return `<div class="mitte">${h}</div>`;
  }
  const letzte=c.G.runde>=c.opt.runden,meine=s.plus[c.ich.pid]||0;
  const welle=s.gruppen.some(g=>personen(g).length===2&&personen(g).includes(c.ich.pid));
  h+=`<div class="hinweis" role="status">${welle?'🌊 '+c.T('gleiche')+' ':''}+${meine}</div>${tabelle(c)}${c.chef?`<button type="button" class="gelb breit" data-tu='{"t":"weiter"}'>${c.T(letzte?'zurRangliste':'naechste')}</button>`:`<div class="hinweis warte">${c.T('warte')}</div>`}${s.gruppen.map(g=>gruppeHtml(c,g,false)).join('')}`;
  return `<div class="mitte">${h}</div>`;
}
function binden(c,app){
  const f=app.querySelector('#wlForm');
  if(f){
    const felder=[...f.querySelectorAll('input')],d=c.lokal.entwurf;
    if(d&&d.r===schl(c))felder.forEach((x,i)=>{if(!x.value)x.value=d.w[i]||'';});
    felder.forEach((x,i)=>{
      x.oninput=()=>{c.lokal.entwurf={r:schl(c),w:eingaben()};c.merke();};
      x.onkeydown=e=>{if(e.key==='Enter'&&i<2){e.preventDefault();felder[i+1].focus();}};
    });
    f.onsubmit=e=>{e.preventDefault();const w=eingaben();if(!w.some(x=>x.trim())){felder[0].focus();return;}abgeben(jetzt,w);};
  }
  app.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{
    const id=+b.dataset.g,alt=c.lokal.wahl;
    if(alt===id)c.lokal.wahl=null;
    else if(c.s.gruppen.some(g=>g.id===alt)){c.lokal.wahl=null;c.tu({t:'zusammen',a:alt,b:id});}
    else c.lokal.wahl=id;
    c.neu();
    const n=app.querySelector(`[data-g="${id}"]`);if(n)n.focus({preventScroll:true});
  });
  const ab=app.querySelector('#wlAb');if(ab)ab.onclick=()=>{c.lokal.wahl=null;c.neu();};
}

/* ---------- Aussehen ---------- */
document.head.insertAdjacentHTML('beforeend',`<style>
#wlForm input{margin:6px 0}
.wl-lage{display:flex;justify-content:space-between;font-weight:800;font-size:18px;min-height:26px;margin:6px 4px}
.knapp{color:#ff8a7a}
.wl-g{display:block;width:100%;text-align:start;background:#2b3f70;border-radius:14px;padding:11px 13px;margin:8px 0;border:3px solid transparent;overflow-wrap:anywhere}
.wl-g.n2{background:#0f6b78}.wl-g.n3{background:#3b4f86}.wl-g.n1{background:#22305a}
.wl-g.wahl{border-color:#ffd34d;box-shadow:0 0 0 3px #ffd34d55}
.wl-kopf{display:flex;justify-content:space-between;gap:10px;align-items:center;font-size:20px}
.wl-p{background:#fff;color:#14264f;border-radius:999px;padding:3px 10px;font-size:16px;white-space:nowrap;font-weight:800}
.wl-p.p3{background:#ffd34d}.wl-p.p0{opacity:.6}
.wl-leute{display:flex;flex-wrap:wrap;gap:4px;margin-top:6px;font-weight:400;font-size:14px}
.wl-wer{background:#0003;border-radius:8px;padding:2px 8px}.wl-wer.ich{outline:2px solid #ffd34d}
.wl-fuss{position:sticky;bottom:72px;background:#0e1a38ee;border-radius:14px;padding:4px 0}
.kopf .tr{display:inline;margin-inline-start:5px}
.wl-fuss .breit{margin-top:6px}
tr.ich th,tr.ich td{color:#ffd34d}
.talk.frage .tr{font-size:1em}
</style>`);

/* ---------- Titelbild: zwei Möwen denken dasselbe ---------- */
const moewe=(x,y,sp)=>`<g transform="translate(${x} ${y}) scale(${sp} 1)"><g class="moewe"><path d="M-8 18v20m14-20v20" stroke="#f29b1d" stroke-width="5" stroke-linecap="round"/><path d="M-30 4L-58-6L-40 14Z" fill="#8d98ad"/><ellipse cx="0" cy="4" rx="38" ry="23" fill="#fff"/><path d="M-28-4Q6-16 16 10Q-8 28-32 8Z" fill="#b9c2d3"/><circle cx="24" cy="-22" r="21" fill="#fff"/><path d="M42-26L64-18Q62-11 52-13L42-14Z" fill="#f29b1d"/><circle cx="30" cy="-28" r="4" fill="#111"/></g></g>`;
const blase=(x,y)=>`<g transform="translate(${x} ${y})"><ellipse rx="46" ry="30" fill="#fff"/><path d="M-20 0Q-6-18 14 0Q-6 18-20 0ZM12 0l14-11v22Z" fill="#1f8a9b"/><circle cx="-10" cy="-3" r="3" fill="#fff"/></g>`;
const titelbild=`<svg viewBox="0 0 400 300" role="img" aria-label="Zwei Möwen am Hafen von Bremerhaven denken beide an einen Fisch">
<rect width="400" height="300" rx="22" fill="#14264f"/>${[[24,26],[96,18],[200,34],[292,14],[376,40],[196,92]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="2" fill="#fff" opacity=".8"/>`).join('')}
<path d="M168 226V172Q190 120 222 104Q236 160 230 226Z" fill="#8fa6d8"/><path d="M222 104V88" stroke="#8fa6d8" stroke-width="3"/><rect x="144" y="196" width="24" height="30" fill="#5d75a8"/><rect x="232" y="186" width="34" height="40" fill="#46598a"/><path d="M188 150h34m-42 20h46m-52 20h52m-54 20h54" stroke="#14264f" stroke-width="3"/>
${blase(98,80)}${blase(302,80)}<circle cx="96" cy="124" r="8" fill="#fff"/><circle cx="90" cy="143" r="5" fill="#fff"/><circle cx="304" cy="124" r="8" fill="#fff"/><circle cx="310" cy="143" r="5" fill="#fff"/>
<path d="M0 226q25-14 50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0V300H0Z" fill="#1f8a9b"/>
<rect x="58" y="212" width="32" height="66" rx="5" fill="#8a5a34"/><rect x="310" y="212" width="32" height="66" rx="5" fill="#8a5a34"/>
${moewe(72,176,1)}${moewe(328,176,-1)}
<path d="M0 258q25-14 50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0V300H0Z" fill="#17598f"/></svg>`;

/* ---------- Spiel ---------- */
const SPIEL={id:'welle',name:'Gleiche Welle',titelbild,min:3,max:12,
unter:['Denkt ihr das Gleiche?','¿Pensáis lo mismo?','Pensam o mesmo?','Думаете об одном и том же?','Các bạn có nghĩ giống nhau?','هل تفكرون في الشيء نفسه؟','Aynı şeyi mi düşünüyorsunuz?','Думаєте про те саме?'],
regeln:[
['Jede Runde gibt es ein Thema. Alle schreiben geheim 3 Wörter.','En cada ronda hay un tema. Todos escriben en secreto 3 palabras.','Em cada ronda há um tema. Todos escrevem em segredo 3 palavras.','В каждом раунде есть тема. Все тайно пишут 3 слова.','Mỗi vòng có một chủ đề. Mọi người bí mật viết 3 từ.','في كل جولة يوجد موضوع. يكتب الجميع 3 كلمات بسرية.','Her turda bir konu var. Herkes gizlice 3 kelime yazar.','У кожному раунді є тема. Усі таємно пишуть 3 слова.'],
['Genau 2 Personen mit dem gleichen Wort: jede bekommt 3 Punkte. Das ist die „Gleiche Welle“!','Exactamente 2 personas con la misma palabra: 3 puntos para cada una. ¡La «misma onda»!','Exatamente 2 pessoas com a mesma palavra: 3 pontos para cada. É a «mesma onda»!','Ровно 2 человека с одним словом: по 3 очка. Это «одна волна»!','Đúng 2 người cùng một từ: mỗi người 3 điểm. Đó là “cùng làn sóng”!','إذا كتب شخصان بالضبط الكلمة نفسها: لكل منهما 3 نقاط. هذه «الموجة نفسها»!','Tam 2 kişi aynı kelimeyi yazarsa: her biri 3 puan. Bu “aynı dalga”!','Рівно 2 людини з тим самим словом: по 3 бали. Це «одна хвиля»!'],
['3 oder mehr Personen mit dem gleichen Wort: je 1 Punkt. Nur du: 0 Punkte.','3 o más personas con la misma palabra: 1 punto cada una. Solo tú: 0 puntos.','3 ou mais pessoas com a mesma palavra: 1 ponto cada. Só tu: 0 pontos.','3 и больше людей с одним словом: по 1 очку. Только ты: 0 очков.','Từ 3 người trở lên cùng một từ: mỗi người 1 điểm. Chỉ mình bạn: 0 điểm.','3 أشخاص أو أكثر بالكلمة نفسها: نقطة لكل واحد. أنت وحدك: 0 نقاط.','3 veya daha fazla kişi aynı kelimeyi yazarsa: 1’er puan. Sadece sen: 0 puan.','3 і більше людей з тим самим словом: по 1 балу. Лише ти: 0 балів.'],
['Du darfst in deiner Sprache schreiben. Wer das Spiel leitet, legt gleiche Wörter zusammen.','Puedes escribir en tu idioma. Quien dirige el juego junta las palabras iguales.','Podes escrever na tua língua. Quem dirige o jogo junta as palavras iguais.','Можно писать на своём языке. Ведущий объединяет одинаковые слова.','Bạn được viết bằng tiếng của mình. Chủ trò sẽ gộp các từ giống nhau.','يمكنك الكتابة بلغتك. من يدير اللعبة يجمع الكلمات المتشابهة.','Kendi dilinde yazabilirsin. Oyunu yöneten aynı kelimeleri birleştirir.','Можна писати своєю мовою. Ведучий об’єднує однакові слова.']
],
texte:{
welle:['Welle','Ola','Onda','Волна','Sóng','موجة','Dalga','Хвиля'],
tippe:['Schreibe 3 Wörter. Was schreiben die anderen?','Escribe 3 palabras. ¿Qué escribirán los demás?','Escreve 3 palavras. O que vão escrever os outros?','Напиши 3 слова. Что напишут другие?','Viết 3 từ. Những người khác sẽ viết gì?','اكتب 3 كلمات. ماذا سيكتب الآخرون؟','3 kelime yaz. Diğerleri ne yazar?','Напиши 3 слова. Що напишуть інші?'],
sprache:['Deine Sprache ist auch okay.','También puedes usar tu idioma.','A tua língua também vale.','Можно на своём языке.','Dùng tiếng của bạn cũng được.','يمكنك استعمال لغتك.','Kendi dilin de olur.','Можна своєю мовою.'],
begriff:['Wort','Palabra','Palavra','Слово','Từ','كلمة','Kelime','Слово'],
senden:['Abschicken','Enviar','Enviar','Отправить','Gửi','أرسل','Gönder','Надіслати'],
abgegeben:['Deine Wörter sind da.','Tus palabras han llegado.','As tuas palavras chegaram.','Твои слова получены.','Đã nhận từ của bạn.','وصلت كلماتك.','Kelimelerin geldi.','Твої слова отримано.'],
ohne:['Ohne die Fehlenden weiter','Seguir sin los que faltan','Continuar sem os que faltam','Дальше без отставших','Tiếp tục, không chờ người còn thiếu','تابع دون المتأخرين','Eksikleri beklemeden devam et','Далі без тих, хто не відповів'],
ordnen:['Ist etwas gleich? Tippe zwei Kästen an: Sie kommen zusammen.','¿Hay palabras iguales? Toca dos casillas para juntarlas.','Há palavras iguais? Toca em duas caixas para as juntar.','Есть одинаковое? Нажми две карточки, чтобы объединить.','Có từ giống nhau? Chạm vào hai ô để gộp lại.','هل توجد كلمات متشابهة؟ المس مربعين لجمعهما.','Aynı olan var mı? Birleştirmek için iki kutuya dokun.','Є однакові? Торкнися двох карток, щоб об’єднати.'],
ordnet:['Die Wörter werden sortiert …','Se están ordenando las palabras …','As palavras estão a ser ordenadas …','Слова сортируются …','Đang sắp xếp các từ …','يتم ترتيب الكلمات …','Kelimeler sıralanıyor …','Слова сортуються …'],
nichts:['Keine Wörter.','Ninguna palabra.','Nenhuma palavra.','Нет слов.','Không có từ nào.','لا توجد كلمات.','Hiç kelime yok.','Немає слів.'],
trennen:['Trennen','Separar','Separar','Разделить','Tách ra','افصل','Ayır','Розділити'],
abbrechen:['Abwählen','Quitar selección','Desmarcar','Снять выбор','Bỏ chọn','إلغاء التحديد','Seçimi kaldır','Зняти вибір'],
werten:['Punkte verteilen','Repartir puntos','Dar os pontos','Начислить очки','Tính điểm','وزّع النقاط','Puanları ver','Нарахувати бали'],
gleiche:['Gleiche Welle!','¡La misma onda!','Mesma onda!','Одна волна!','Cùng làn sóng!','الموجة نفسها!','Aynı dalga!','Одна хвиля!'],
plus:['Runde','Ronda','Ronda','Раунд','Vòng','الجولة','Tur','Раунд'],
summe:['Gesamt','Total','Total','Всего','Tổng','المجموع','Toplam','Усього'],
naechste:['Nächste Welle','Siguiente ola','Próxima onda','Следующая волна','Sóng tiếp theo','الموجة التالية','Sonraki dalga','Наступна хвиля'],
zurRangliste:['Zur Rangliste','Ver la clasificación','Ver a classificação','К итогам','Xem xếp hạng','إلى الترتيب','Sıralamaya git','До підсумків'],
rangliste:['Rangliste','Clasificación','Classificação','Итоги','Xếp hạng','الترتيب','Sıralama','Підсумки']
},
schalter:[{k:'runden',name:'Runden',std:6,werte:[[4,'4'],[6,'6'],[8,'8']]},{k:'zeit',name:'Zeitlimit',std:0,werte:[[0,'aus'],[60,'60 s'],[90,'90 s']]}],
start(G){G.s={pool:[]};neueRunde(G);},
aktion,
takt(G,t){if(G.s.phase==='tippen'&&G.s.bis&&t>=G.s.bis+NACHLAUF){aufloesen(G);return true;}return false;},
sicht(G){
  const s=Object.assign({},G.s);delete s.pool;delete s.bis;
  s.da=Object.keys(s.worte||{});
  delete s.worte; /* nach der Auflösung stehen die Begriffe in gruppen */
  if(G.s.bis)s.rest=Math.max(0,Math.ceil((G.s.bis-Date.now())/1000));
  return s;
},
zeige,binden,
sieger(G){const m=Math.max(0,...G.players.map(p=>p.punkte));return m?G.players.filter(p=>p.punkte===m).map(p=>p.name):[];}
};
if(I.themen)SPIEL.themen={name:'Themen',liste:I.themen.map(t=>[t.id,t.name]),std:I.std};
window.SPIEL=SPIEL;
})();
