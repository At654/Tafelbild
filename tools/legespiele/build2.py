# -*- coding: utf-8 -*-
"""Legespiele Runde 2 – nutzt Vorlage und Engines aus build.py.
     LF 1 M 1  Strukturlegen Wirtschaftskreislauf      LF 2 M 1  Puzzle-Satz
     LF 2 M 2  Memory Körpersprache                     LF 2 M 11 Domino Einwände
     LF 4 M 1  Zuordnung Discount/Erlebnis              LF 4 M 5  Strukturlegen Verkaufsraum
     LF 4 M 9  Bingo Sortiment                          LF 6 M 7  Domino Bezugskalkulation
     LF 10 M 5 Tarsia Mängel und Rechte                 Fachlageristen: Loop Prozentrechnung
     Prüfung: Prüfungs-Trimino (nur selbst formulierte Inhalte)
     Spiele: Trimino-Werkstatt, Foto-Memory
   Aufruf: python3 tools/legespiele/build2.py   (aus dem Repo-Ordner)"""
import os, sys, random
from decimal import Decimal, ROUND_HALF_UP
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import build as B
import daten as D1
import daten2 as D
from build import box, ablauf, esc, VERTIEFUNG, PO_LOES

# ------------------------------------------------------------------ zusätzliches CSS
B.EXTRA_CSS += r'''
.sent{display:flex;flex-wrap:wrap;gap:8px;min-height:64px;background:#fff;border-radius:14px;padding:12px;border:3px dashed #c9d0dc;margin:10px 0}
.chunk{background:#fff7e0;border:2px solid #e0a800;border-radius:10px;padding:8px 12px;font:inherit;font-weight:700;cursor:pointer}
.sent .chunk{background:#e6f4ea;border-color:var(--ok);cursor:default}
.chunk.wrong{animation:shake .35s;border-color:var(--bad)}
.tabs2{display:flex;gap:8px;margin-bottom:10px}.tabs2 .btn{flex:1}.tabs2 .btn.off{background:#c9d0dc;color:#333}
.mgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}
.mc{min-height:120px;border-radius:12px;background:var(--acc);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;font-size:2em;font-weight:800;cursor:pointer;padding:6px;border:3px solid transparent;user-select:none}
.mc.up{background:#fff;color:var(--ink);font-size:1em;cursor:default;border-color:#d5dae3}
.mc.up.b{background:#fff7e0}
.mc.found{border-color:var(--ok);opacity:.75}
.mc .mic{font-size:2em;line-height:1.1}.mc .mt{font-weight:800}
.mc img{max-width:100%;max-height:140px;border-radius:8px}
.board{position:relative;width:100%;min-width:760px;background:#fff;border-radius:14px;box-shadow:0 1px 3px rgba(0,0,0,.1)}
.bwrap{overflow-x:auto;margin:10px 0}
.board svg.ln{position:absolute;inset:0;width:100%;height:100%}
.fld{position:absolute;overflow-wrap:anywhere;hyphens:auto;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;border:2px dashed #8a93a3;border-radius:10px;background:#f7f8fb;padding:2px 4px;overflow:hidden;line-height:1.15;cursor:pointer}
.fld.ok{border:2px solid var(--ok);background:#e6f4ea;font-weight:700;cursor:default}
.fld.fix{border:3px solid var(--ink);background:#fff;font-weight:800;cursor:default}
.fld .u{font-size:.85em;margin:0}
.fld.wrong{animation:shake .35s;border-color:var(--bad)}
.pool{display:flex;flex-wrap:wrap;gap:8px}
.pool .opt{flex:0 1 230px}.pool .opt.sel{border-color:var(--acc);background:#eef3fb;box-shadow:0 0 0 3px var(--acc)}
.bgrid{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;max-width:720px;margin:10px auto}
.bcell{background:#fff;border:2px solid #d5dae3;border-radius:10px;min-height:84px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:4px;cursor:pointer;font-weight:700;font-size:.95em}
.bcell.x{background:var(--acc);color:#fff;border-color:var(--acc)}.bcell.x .u{color:#fff}
.bcall{font-size:1.5em;font-weight:800;text-align:center;padding:18px}
.ws input[type=text]{font:inherit;padding:6px 8px;border:1px solid #c9d0dc;border-radius:8px;width:100%}
.ws table{width:100%;border-collapse:collapse}.ws td{padding:3px}
.fotos{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:10px}
.foto{background:#fff;border-radius:12px;padding:8px;box-shadow:0 1px 3px rgba(0,0,0,.1)}
.foto img{width:100%;height:120px;object-fit:cover;border-radius:8px}
/* Druck */
.pmem{display:grid;grid-template-columns:repeat(4,1fr)}
.pmc{border:1.5px dashed #888;min-height:4.3cm;padding:6px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;break-inside:avoid}
.pmc .mic{font-size:24pt}.pmc .mt{font-size:12pt;font-weight:800}.pmc .u{font-size:9.5pt}
.pmc img{max-width:100%;max-height:3.8cm}
.pmc.b{background:#fffaf0}
.pstrip{display:flex;margin:0 0 5px;break-inside:avoid}
.pstrip span{border:1.5px dashed #555;padding:7px 8px;font-size:12pt;font-weight:700;flex:1 1 auto;text-align:center}
.pstrip i{font-style:normal;font-size:8pt;color:#777;display:block;font-weight:400}
.pbrd{position:relative;width:27cm;height:15.1cm;font-size:.378cm;border:1px solid #bbb}
.pbrd .fld{background:#fff}
.pkarten{display:grid;grid-template-columns:repeat(5,1fr)}
.pkarten div{border:1.5px dashed #888;min-height:2.5cm;padding:5px;display:flex;flex-direction:column;justify-content:center;text-align:center;font-weight:700;font-size:11pt;break-inside:avoid}
.pkarten .u{font-weight:400;font-size:9pt}
.pbingo{break-inside:avoid;margin-bottom:.5cm}
.pbingo table{width:100%;border-collapse:collapse;table-layout:fixed}
.pbingo td{border:2px solid #222;height:2.75cm;text-align:center;vertical-align:middle;padding:3px;font-weight:800;font-size:12pt}
.pbingo td .u{font-weight:400;font-size:9pt}
.pbingo h3{margin:0 0 3px;font-size:13pt}
'''

# ------------------------------------------------------------------ Engines
JS_PUZZLE = r'''
const S={m:'satz',i:0,ord:shuffle(DATA.saetze.map((_,i)=>i)),got:[],pool:[],fehler:0,done:false,f:0,fo:shuffle(DATA.fallen.map((_,i)=>i)),fok:false};
function startSatz(){const s=DATA.saetze[S.ord[S.i]];S.got=[];S.pool=shuffle(s.t.map((_,k)=>k));S.done=false;}
startSatz();
function renderGame(){
 let h=`<div class="tabs2"><button class="btn ${S.m==='satz'?'':'off'}" id="m1">🧩 Sätze puzzeln</button><button class="btn ${S.m==='falle'?'':'off'}" id="m2">⚠️ Fallen-Karten</button></div>
 <div class="row"><span>Fehler: <b id="fz">${S.fehler}</b></span><button class="btn grey" id="neu" style="margin-left:auto">↺ Neu</button></div>`;
 if(S.m==='satz'){
  if(S.i>=S.ord.length){h+=`<div class="box" style="text-align:center;font-size:1.3em">🎉 <b>Alle ${S.ord.length} Sätze gepuzzelt!</b> Jetzt die Fallen-Karten.</div>`;}
  else{const s=DATA.saetze[S.ord[S.i]];
   h+=`<p><span class="tag">Satz ${S.i+1} / ${S.ord.length}</span> Tippe die Teile in der richtigen Reihenfolge an.</p>
   <div class="sent">${S.got.map(k=>`<span class="chunk">${esc(s.t[k])}</span>`).join('')}</div>
   ${S.done?`<div class="box">✅ <b>${esc(s.t.join(' '))}</b>${U(s.u)}<div class="row" style="margin-top:8px"><button class="btn ok" id="wt">Weiter ➜</button></div></div>`
   :`<div class="row">${S.pool.map(k=>`<button class="chunk" data-k="${k}">${esc(s.t[k])}</button>`).join('')}</div>`}`;}
 }else{
  if(S.f>=S.fo.length){h+=`<div class="box" style="text-align:center;font-size:1.3em">🎉 <b>Alle Fallen entdeckt!</b></div>`;}
  else{const f=DATA.fallen[S.fo[S.f]];
   h+=`<div class="box" style="border-left:8px solid var(--bad)"><span class="tag" style="background:var(--bad)">Falle ${S.f+1} / ${S.fo.length}</span><div class="need" style="margin-top:6px">${esc(f.s.de)}</div>${U(f.s)}</div>
   ${S.fok?`<div class="box" style="border-left:8px solid var(--ok)"><b>${esc(DATA.typen[f.typ].de)}</b> – ${esc(DATA.pui.besser.de)}${U(DATA.pui.besser)}<div class="need" style="margin-top:6px">${esc(f.b.de)}</div>${U(f.b)}<div class="row" style="margin-top:8px"><button class="btn ok" id="wt">Weiter ➜</button></div></div>`
   :`<p><b>${esc(DATA.pui.stoerer.de)}</b>${U(DATA.pui.stoerer)}</p><div class="opts">${DATA.typen.map((t,k)=>`<button class="opt" data-t="${k}">${esc(t.de)}${U(t)}</button>`).join('')}</div>`}`;}
 }
 $('#game').innerHTML=h;
 $('#m1').onclick=()=>{S.m='satz';renderGame();};$('#m2').onclick=()=>{S.m='falle';renderGame();};
 $('#neu').onclick=()=>{if(S.m==='satz'){S.ord=shuffle(S.ord);S.i=0;startSatz();}else{S.fo=shuffle(S.fo);S.f=0;S.fok=false;}S.fehler=0;renderGame();};
 const wt=$('#wt');if(wt)wt.onclick=()=>{if(S.m==='satz'){S.i++;if(S.i<S.ord.length)startSatz();}else{S.f++;S.fok=false;}renderGame();};
 document.querySelectorAll('.row .chunk[data-k]').forEach(b=>b.onclick=()=>{const k=+b.dataset.k;
  if(k===S.got.length){S.got.push(k);S.pool=S.pool.filter(x=>x!==k);if(!S.pool.length)S.done=true;renderGame();}
  else{S.fehler++;b.classList.remove('wrong');void b.offsetWidth;b.classList.add('wrong');$('#fz').textContent=S.fehler;}});
 document.querySelectorAll('.opt[data-t]').forEach(b=>b.onclick=()=>{const f=DATA.fallen[S.fo[S.f]];
  if(+b.dataset.t===f.typ){S.fok=true;renderGame();}else{S.fehler++;b.classList.remove('wrong');void b.offsetWidth;b.classList.add('wrong');$('#fz').textContent=S.fehler;}});
}
function buildPrint(){
 const L='ABCDEFGHIJ';
 let h='<h3 style="margin:0 0 6px">'+esc(DATA.titel)+' – Satzstreifen: an den Linien zerschneiden, mischen, neu legen</h3>';
 DATA.saetze.forEach((s,i)=>{h+='<div class="pstrip">'+shuffle(s.t.map((_,k)=>k)).map(k=>`<span><i>${L[i]}</i>${esc(s.t[k])}</span>`).join('')+'</div>';});
 h+='<h3 style="margin:10px 0 6px">Fallen-Karten: Störer (rot) – Art – besserer Satz (grün) zu Dreiergruppen legen</h3><div class="pcards c3">';
 DATA.fallen.forEach(f=>{h+=`<div class="pc sm" style="border-left:8px solid #d64545"><div class="lf">Störer</div><div style="font-size:12pt;font-weight:700">${esc(f.s.de)}</div>${U(f.s)}</div>`
  +`<div class="pc sm" style="border-left:8px solid #8a93a3;min-height:2.6cm"><div class="lf">Art</div><div class="term">${esc(DATA.typen[f.typ].de)}</div>${U(DATA.typen[f.typ])}</div>`
  +`<div class="pc sm" style="border-left:8px solid #1f9d55"><div class="lf">Besser</div><div style="font-size:12pt;font-weight:700">${esc(f.b.de)}</div>${U(f.b)}</div>`;});
 $('#print').innerHTML=h+'</div>';
 $('#pinfo').textContent=DATA.saetze.length+' Satzstreifen + '+DATA.fallen.length*3+' Fallen-Karten';
}
'''

JS_MEMORY_CORE = r'''
const M={cards:[],open:[],found:[],lock:false,teams:[{n:'Team A',p:0},{n:'Team B',p:0}],cur:0,msg:''};
function memNeu(){M.cards=shuffle([].concat(...DATA.paare.map((p,i)=>[[i,0],[i,1]])));M.open=[];M.found=[];M.lock=false;M.teams.forEach(t=>t.p=0);M.cur=0;M.msg='';}
function face(c){const p=DATA.paare[c[0]],x=c[1]?p.b:p.a;if(x.img)return `<img src="${x.img}" alt="">`;
 return (x.ic?`<div class="mic">${x.ic}</div>`:'')+`<div class="mt">${esc(x.t.de)}</div>`+U(x.t);}
function memHtml(){const fertig=DATA.paare.length&&M.found.length===DATA.paare.length;
 return `<div class="score">${M.teams.map((t,k)=>`<div class="t ${k===M.cur&&!fertig?'cur':''}"><input value="${esc(t.n)}" data-n="${k}" style="font:inherit;font-weight:700;border:0;width:8em;background:none"><b>${t.p}</b></div>`).join('')}
  <button class="btn grey" id="mneu">↺ Neu mischen</button></div>
  ${M.msg?`<div class="hint">${M.msg}</div>`:''}
  ${fertig?`<div class="box" style="text-align:center;font-size:1.3em;margin-top:10px">🎉 <b>Alle Paare gefunden!</b> ${M.teams[0].p===M.teams[1].p?'Unentschieden':esc(M.teams[M.teams[0].p>M.teams[1].p?0:1].n)+' gewinnt'}.</div>`:''}
  <div class="mgrid" style="margin-top:10px">${M.cards.map((c,i)=>{const up=M.open.indexOf(i)>-1||M.found.indexOf(c[0])>-1;
   return `<div class="mc ${up?'up':''} ${c[1]?'b':'a'} ${M.found.indexOf(c[0])>-1?'found':''}" data-i="${i}">${up?face(c):'?'}</div>`;}).join('')}</div>`;}
function memBind(re){
 $('#mneu').onclick=()=>{memNeu();re();};
 document.querySelectorAll('[data-n]').forEach(x=>x.onchange=()=>{M.teams[+x.dataset.n].n=x.value||'Team';re();});
 document.querySelectorAll('.mc').forEach(el=>el.onclick=()=>{const i=+el.dataset.i,c=M.cards[i];
  if(M.lock||M.open.indexOf(i)>-1||M.found.indexOf(c[0])>-1)return;
  M.open.push(i);M.msg='';
  if(M.open.length===2){const a=M.cards[M.open[0]],b=M.cards[M.open[1]];
   if(a[0]===b[0]){M.found.push(a[0]);M.teams[M.cur].p++;M.open=[];M.msg=DATA.paare[a[0]].joker?'🃏 <b>Joker!</b> '+esc(DATA.jokertext||'')+' – noch einmal!':'✅ Paar gefunden – '+esc(M.teams[M.cur].n)+' ist noch einmal dran.';}
   else{M.lock=true;setTimeout(()=>{M.open=[];M.cur=1-M.cur;M.lock=false;re();},1400);}}
  re();});}
function memPrint(){return '<div class="pmem">'+shuffle([].concat(...DATA.paare.map((p,i)=>[[i,0],[i,1]]))).map(c=>`<div class="pmc ${c[1]?'b':''}">${face(c)}</div>`).join('')+'</div>';}
'''
JS_MEMORY = JS_MEMORY_CORE + r'''
memNeu();
function renderGame(){$('#game').innerHTML=memHtml();memBind(renderGame);}
function buildPrint(){$('#print').innerHTML='<h3 style="margin:0 0 6px">'+esc(DATA.titel)+' – '+DATA.paare.length*2+' Karten (gelb = Bedeutung)</h3>'+memPrint();
 $('#pinfo').textContent=DATA.paare.length*2+' Karten auf 1 Seite';}
'''

JS_SORT = r'''
const K=DATA.kat,IT=DATA.items;
const S={deck:shuffle(IT.map((_,i)=>i)),i:0,fehler:0,got:K.map(()=>[])};
function renderGame(){const fertig=S.i>=S.deck.length;const it=fertig?null:IT[S.deck[S.i]];
 $('#game').innerHTML=`
 <div class="row"><span class="tag">${S.i} / ${IT.length} Karten</span><span>Fehler: <b id="fz">${S.fehler}</b></span><button class="btn grey" id="neu" style="margin-left:auto">↺ Neu mischen</button></div>
 ${fertig?`<div class="box" style="text-align:center;font-size:1.3em">🎉 <b>Alles richtig sortiert!</b> Fehler: ${S.fehler}</div>`:`
 <div class="big"><div style="font-size:2.4em">${it.ic}</div><div class="term" style="font-size:1.8em">${esc(it.t.de)}</div>${U(it.t)}</div>
 <div class="qbtns">${K.map((k,ki)=>`<button data-k="${ki}" style="background:${k.col};font-size:1.15em">${k.ic} ${esc(k.n.de)}${U(k.n)}</button>`).join('')}</div>`}
 <div class="qgroups">${K.map((k,ki)=>`<div class="g" style="border-color:${k.col}"><b>${k.ic} ${esc(k.n.de)} (${S.got[ki].length})</b>${S.got[ki].map(j=>IT[j].ic+' '+esc(IT[j].t.de)).join('<br>')}</div>`).join('')}</div>`;
 $('#neu').onclick=()=>{S.deck=shuffle(S.deck);S.i=0;S.fehler=0;S.got=K.map(()=>[]);renderGame();};
 document.querySelectorAll('.qbtns button').forEach(b=>b.onclick=()=>{const j=S.deck[S.i];
  if(+b.dataset.k===IT[j].k){S.got[IT[j].k].push(j);S.i++;renderGame();}else{S.fehler++;b.classList.remove('wrong');void b.offsetWidth;b.classList.add('wrong');$('#fz').textContent=S.fehler;}});
}
function buildPrint(){
 let h='<h3 style="margin:0 0 6px">'+esc(DATA.titel)+'</h3><div class="pcards" style="grid-template-columns:repeat('+K.length+',1fr)">'
  +K.map(k=>`<div class="pc" style="min-height:2.8cm;background:${k.col};color:#fff;-webkit-print-color-adjust:exact;print-color-adjust:exact"><div style="font-size:22pt">${k.ic}</div><div class="term" style="font-size:18pt">${esc(k.n.de)}</div>${U(k.n).replace('class="u"','class="u" style="color:#fff"')}</div>`).join('')+'</div>'
  +'<div class="pcards c3 pgap" style="grid-template-columns:repeat(4,1fr)">'+shuffle(IT.map((_,i)=>i)).map(j=>`<div class="pc sm" style="min-height:3.3cm"><div style="font-size:18pt">${IT[j].ic}</div><div style="font-size:12pt;font-weight:800">${esc(IT[j].t.de)}</div>${U(IT[j].t)}</div>`).join('')+'</div>';
 $('#print').innerHTML=h;$('#pinfo').textContent=K.length+' Überschriften + '+IT.length+' Karten auf 1 Seite';
}
'''

PO_PLAK = '<p><label><input type="checkbox" id="pplak"> Plakat-Puzzle dazu drucken (fertiges Schaubild in 12 Teilen zum Zerschneiden)</label></p>'

JS_STRUKTUR = r'''
const F=DATA.felder,KA=DATA.karten;
const S={ok:[],sel:null,fehler:0,pool:shuffle(KA.map((_,i)=>i))};
function pct(f){return `left:${f.x/DATA.W*100}%;top:${f.y/DATA.H*100}%;width:${f.w/DATA.W*100}%;height:${f.h/DATA.H*100}%`;}
function linien(){return `<svg class="ln" viewBox="0 0 ${DATA.W} ${DATA.H}" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><defs>${['#2c5aa0','#c0392b','#555'].map((c,i)=>`<marker id="ar${i}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="${c}"/></marker>`).join('')}</defs>`
 +DATA.linien.map(l=>{const c=l.col||'#555';const mi=['#2c5aa0','#c0392b','#555'].indexOf(c);return `<polyline points="${l.pts.map(p=>p.join(',')).join(' ')}" fill="none" stroke="${c}" stroke-width="${l.sw||4}" ${l.pfeil?`marker-end="url(#ar${mi<0?2:mi})"`:''}/>`;}).join('')+'</svg>';}
function board(fill,cls,st){return `<div class="${cls}" style="${st||''}">${linien()}`
 +(DATA.fix||[]).map(f=>`<div class="fld fix" style="${pct(f)}">${esc(f.t.de)}${U(f.t)}</div>`).join('')
 +F.map((f,i)=>{const k=fill(i);return k==null?`<div class="fld" data-f="${i}" style="${pct(f)}"><b style="color:#8a93a3">${i+1}</b></div>`:`<div class="fld ok" style="${pct(f)}">${esc(KA[k].de)}${U(KA[k])}</div>`;}).join('')+'</div>';}
function scaleBoard(){const b=$('#game .board');if(b){b.style.height=(b.clientWidth*DATA.H/DATA.W)+'px';b.style.fontSize=(b.clientWidth/DATA.W*14)+'px';}}
window.addEventListener('resize',scaleBoard);
function renderGame(){const fertig=S.ok.length===F.length;const rest=S.pool.filter(k=>S.ok.indexOf(k)<0);
 $('#game').innerHTML=`<div class="row"><span class="tag">${S.ok.length} / ${F.length} Felder</span><span>Fehler: <b id="fz">${S.fehler}</b></span><button class="btn grey" id="neu" style="margin-left:auto">↺ Neu</button></div>
 <div class="bwrap">${board(i=>S.ok.indexOf(F[i].k)>-1?F[i].k:null,'board')}</div>
 ${fertig?`<div class="box" style="font-size:1.1em">🎉 <b>Das Schaubild ist fertig!</b> Fehler: ${S.fehler}${rest.length?`<div class="hint">🚫 <b>${rest.map(k=>esc(KA[k].de)).join(', ')}</b> – ${esc(DATA.falsch.de)}${U(DATA.falsch)}</div>`:''}</div>`
 :`<p>${S.sel==null?'1️⃣ Tippe eine Karte an:':'2️⃣ Jetzt das passende Feld im Schaubild antippen.'}</p><div class="pool">${rest.map(k=>`<button class="opt ${S.sel===k?'sel':''}" data-k="${k}">${esc(KA[k].de)}${U(KA[k])}</button>`).join('')}</div>`}`;
 scaleBoard();
 $('#neu').onclick=()=>{S.ok=[];S.sel=null;S.fehler=0;S.pool=shuffle(S.pool);renderGame();};
 document.querySelectorAll('.pool .opt').forEach(b=>b.onclick=()=>{S.sel=+b.dataset.k;renderGame();});
 document.querySelectorAll('.fld[data-f]').forEach(el=>el.onclick=()=>{if(S.sel==null)return;const f=F[+el.dataset.f];
  if(f.k===S.sel){S.ok.push(S.sel);S.sel=null;renderGame();}else{S.fehler++;el.classList.remove('wrong');void el.offsetWidth;el.classList.add('wrong');$('#fz').textContent=S.fehler;}});
}
function buildPrint(){const loes=$('#ploes')?$('#ploes').checked:true;const hc=27*DATA.H/DATA.W;
 $('#print').innerHTML='<style>@page{size:A4 landscape;margin:0.8cm}</style><h3 style="margin:0 0 4px;font-size:12pt">'+esc(DATA.titel)+' – Legebogen</h3>'+board(()=>null,'board pbrd','height:'+hc.toFixed(2)+'cm')
  +'<h3 class="pbreak" style="margin:0 0 4px;font-size:12pt">Karten ausschneiden – Achtung: nicht jede Karte passt!</h3><div class="pkarten">'+shuffle(KA.map((_,i)=>i)).map(k=>`<div>${esc(KA[k].de)}${U(KA[k])}</div>`).join('')+'</div>'
  +($('#pplak')&&$('#pplak').checked?'<div class="pbreak"><h3 style="margin:0 0 4px;font-size:11pt">Plakat-Puzzle: an den gestrichelten Linien in 12 Teile schneiden, mischen, als Gruppe wieder zusammensetzen und aufkleben</h3><div style="position:relative;width:27cm;height:'+hc.toFixed(2)+'cm">'+board(i=>F[i].k,'board pbrd','height:'+hc.toFixed(2)+'cm')
   +'<svg viewBox="0 0 4 3" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%" xmlns="http://www.w3.org/2000/svg">'+[1,2,3].map(x=>`<line x1="${x}" y1="0" x2="${x}" y2="3" stroke="#000" stroke-width=".012" stroke-dasharray=".06 .05"/>`).join('')+[1,2].map(y=>`<line x1="0" y1="${y}" x2="4" y2="${y}" stroke="#000" stroke-width=".012" stroke-dasharray=".06 .05"/>`).join('')+'</svg></div></div>':'')
  +(loes?'<div class="pgap" style="break-inside:avoid"><h3 style="margin:0 0 4px;font-size:12pt">Lösung (für die Lehrkraft)</h3><div style="width:'+(27*.55).toFixed(2)+'cm;height:'+(hc*.55).toFixed(2)+'cm;overflow:hidden">'+board(i=>F[i].k,'board pbrd','height:'+hc.toFixed(2)+'cm;transform:scale(.55);transform-origin:0 0')+'</div></div>':'');
 $('#pinfo').textContent='Legebogen (Querformat) + '+KA.length+' Karten'+(loes?' + Lösung':'');
}
'''

JS_BINGO = r'''
const BG=DATA.begriffe;
const S={m:'lk',drawn:[],show:false,card:[],x:[],bingo:false};
function neueKarte(){S.card=shuffle(BG.map((_,i)=>i)).slice(0,16);S.x=[];S.bingo=false;}
neueKarte();
function lines(){const L=[];for(let r=0;r<4;r++){L.push([0,1,2,3].map(c=>r*4+c));L.push([0,1,2,3].map(c=>c*4+r));}L.push([0,5,10,15]);L.push([3,6,9,12]);return L;}
function renderGame(){
 let h=`<div class="tabs2"><button class="btn ${S.m==='lk'?'':'off'}" id="m1">👩‍🏫 Lehrkraft (Beamer)</button><button class="btn ${S.m==='sus'?'':'off'}" id="m2">📱 Meine Bingo-Karte</button></div>`;
 if(S.m==='lk'){const last=S.drawn[S.drawn.length-1];
  h+=`<div class="row"><span class="tag">${S.drawn.length} / ${BG.length} vorgelesen</span><button class="btn" id="zie" ${S.drawn.length>=BG.length?'disabled':''}>🎲 Nächste Erklärung</button>
   <label style="margin-left:auto"><input type="checkbox" id="sh" ${S.show?'checked':''}> Begriffe zeigen (Kontrolle)</label><button class="btn grey" id="neu">↺ Neu</button></div>
  ${last!=null?`<div class="big"><div class="bcall">${esc(BG[last].h.de)}</div>${U(BG[last].h)}${S.show?`<div class="tag" style="font-size:1em;margin-top:8px">${esc(BG[last].t.de)}</div>`:''}</div>`:'<div class="box">Klicke auf „Nächste Erklärung“ und lies sie vor.</div>'}
  <div class="box"><b>Schon vorgelesen:</b><ol>${S.drawn.map(i=>`<li>${esc(BG[i].h.de)}${S.show?' → <b>'+esc(BG[i].t.de)+'</b>':''}</li>`).join('')}</ol></div>`;}
 else{h+=`<div class="row"><span>Tippe die Begriffe an, die vorgelesen werden.</span><button class="btn grey" id="nk" style="margin-left:auto">🔀 Neue Karte</button></div>
  ${S.bingo?'<div class="box" style="text-align:center;font-size:1.6em">🎉 <b>BINGO!</b> Ruf laut „Bingo!“ und erkläre deine Reihe.</div>':''}
  <div class="bgrid">${S.card.map((i,p)=>`<div class="bcell ${S.x.indexOf(p)>-1?'x':''}" data-p="${p}">${esc(BG[i].t.de)}${U(BG[i].t)}</div>`).join('')}</div>`;}
 $('#game').innerHTML=h;
 $('#m1').onclick=()=>{S.m='lk';renderGame();};$('#m2').onclick=()=>{S.m='sus';renderGame();};
 if(S.m==='lk'){$('#zie').onclick=()=>{const r=BG.map((_,i)=>i).filter(i=>S.drawn.indexOf(i)<0);if(r.length){S.drawn.push(shuffle(r)[0]);renderGame();}};
  $('#sh').onchange=e=>{S.show=e.target.checked;renderGame();};$('#neu').onclick=()=>{S.drawn=[];renderGame();};}
 else{$('#nk').onclick=()=>{neueKarte();renderGame();};
  document.querySelectorAll('.bcell').forEach(c=>c.onclick=()=>{const p=+c.dataset.p,k=S.x.indexOf(p);if(k>-1)S.x.splice(k,1);else S.x.push(p);
   S.bingo=lines().some(L=>L.every(q=>S.x.indexOf(q)>-1));renderGame();});}
}
function buildPrint(){const n=Math.max(1,Math.min(40,+($('#pn')?$('#pn').value:8)||8));let h='';
 for(let c=0;c<n;c++){const k=shuffle(BG.map((_,i)=>i)).slice(0,16);
  h+=`<div class="pbingo"><h3>🎱 ${esc(DATA.titel)} · Karte ${c+1}</h3><table>${[0,1,2,3].map(r=>'<tr>'+[0,1,2,3].map(q=>{const i=k[r*4+q];return `<td>${esc(BG[i].t.de)}${U(BG[i].t)}</td>`;}).join('')+'</tr>').join('')}</table></div>`;}
 h+='<div class="pbreak"><h3>Vorlese-Liste (Lehrkraft) – Erklärung vorlesen, Begriff abhaken</h3><ol>'+shuffle(BG.map((_,i)=>i)).map(i=>`<li style="margin:4px 0">☐ ${esc(BG[i].h.de)} <b>→ ${esc(BG[i].t.de)}</b></li>`).join('')+'</ol></div>';
 $('#print').innerHTML=h;$('#pinfo').textContent=n+' Bingo-Karten (2 pro Seite) + Vorlese-Liste';
}
'''

JS_LOOP2 = r'''
const K=DATA.karten,N=K.length,UI=DATA.ui;
function frageHtml(k){const c=K[k];return `<b>${esc(c.q.de)}</b>`+(lang!=='de'?`<span class="u"${lang==='ar'?' dir="rtl"':''}>${esc(c.q[lang])}</span>`:'');}
const S={i:0,fehler:0,last:null};
function renderGame(){const fertig=S.i>=N;const habe=S.i===0?'START':K[S.i-1].ans;
 const opts=fertig?[]:shuffle([S.i].concat(shuffle(K.map((_,j)=>j).filter(j=>j!==S.i)).slice(0,3)));
 $('#game').innerHTML=`<div class="row"><span class="tag">Karte ${Math.min(S.i+1,N)} / ${N}</span><span>Fehler: <b id="fz">${S.fehler}</b></span><button class="btn grey" id="neu" style="margin-left:auto">↺ Neu</button></div>
 ${S.last!=null?`<div class="rech">✅ ${esc(K[S.last].rech)}</div>`:''}
 ${fertig?`<div class="box" style="text-align:center;font-size:1.3em">🎉 <b>Der Loop ist geschlossen!</b> Fehler: ${S.fehler}</div>`:`
 <div class="loopcard"><div class="hab">${S.i===0?'<span class="tag">START</span>':esc(UI.habe.de)+': '+esc(habe)}</div><div class="wer">${frageHtml(S.i)}</div></div>
 <p>Wer hat das Ergebnis? Tippe auf die richtige Karte:</p>
 <div class="opts">${opts.map(j=>`<button class="opt" data-j="${j}" style="text-align:center;font-size:1.3em;font-weight:700">${esc(UI.habe.de)}: ${esc(K[j].ans)}</button>`).join('')}</div>`}`;
 $('#neu').onclick=()=>{S.i=0;S.fehler=0;S.last=null;renderGame();};
 document.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const j=+b.dataset.j;
  if(j===S.i){S.last=S.i;S.i++;renderGame();}else{S.fehler++;b.classList.remove('wrong');void b.offsetWidth;b.classList.add('wrong');$('#fz').textContent=S.fehler;}});
}
function buildPrint(){
 $('#print').innerHTML='<h3 style="margin:0 0 6px">'+esc(DATA.titel)+' – '+N+' Karten ausschneiden</h3><div class="pl">'+K.map((c,k)=>`<div class="plc">
  <div>${k===0?'<span class="st">START</span><br>':''}<span class="hab">${esc(UI.habe.de)}: ${esc(K[(k-1+N)%N].ans)}</span></div>
  <div class="wer">${frageHtml(k)}</div></div>`).join('')+'</div>';
 $('#pinfo').textContent=N+' Karten auf 1 Seite';
}
'''

JS_WERKSTATT = B.JS_TRIMINO + r'''
const WK='trimino-werkstatt:v1';
const FORMEN={d3:{n:3,form:'tri',k:9,name:'Dreieck – 9 Teile, 9 Kanten'},q3:{n:3,form:'sq',k:12,name:'Quadrat (Tarsia) – 9 Teile, 12 Kanten'},d4:{n:4,form:'tri',k:18,name:'großes Dreieck – 16 Teile, 18 Kanten'}};
const BEISPIEL=[['Brutto','Netto + Umsatzsteuer'],['Skonto','Nachlass für schnelle Zahlung'],['Rabatt','Nachlass z. B. für große Mengen'],['Inventur','Zählen, Messen, Wiegen'],['Meldebestand','Jetzt muss bestellt werden'],['Mindestbestand','eiserne Reserve'],['Kernsortiment','bringt den meisten Umsatz'],['Grundpreis','Preis je 1 kg oder 1 l'],['Kaufvertrag','Antrag + Annahme']];
let W=(function(){try{return JSON.parse(localStorage.getItem(WK))}catch(e){return null}})()||{titel:'Mein Trimino',f:'d3',rows:BEISPIEL.slice()};
function wSave(){try{localStorage.setItem(WK,JSON.stringify(W))}catch(e){}}
function wAnwenden(){const F=FORMEN[W.f];while(W.rows.length<F.k)W.rows.push(['','']);
 const rows=W.rows.slice(0,F.k);DATA.titel=W.titel||'Mein Trimino';DATA.form=F.form;DATA.n=F.n;
 DATA.paare=rows.map(r=>({a:{de:r[0]||'?'},b:{de:r[1]||'?'}}));
 const perm=shuffle(rows.map((_,i)=>i));DATA.kanten=perm.map(p=>({p:p,f:Math.random()<.5?1:0}));
 DATA.drehung=Array.from({length:F.n*F.n},()=>Math.floor(Math.random()*4));return rows;}
function renderGame(){const F=FORMEN[W.f];const rows=wAnwenden();const leer=rows.map((r,i)=>(!r[0].trim()||!r[1].trim())?i+1:0).filter(x=>x);
 $('#game').innerHTML=`<div class="box ws"><h3>🛠️ Eigenes Trimino bauen</h3>
 <p>Titel: <input type="text" id="wt" value="${esc(W.titel)}"></p>
 <p>Form: <select id="wf" style="font:inherit;padding:4px">${Object.keys(FORMEN).map(k=>`<option value="${k}" ${k===W.f?'selected':''}>${FORMEN[k].name}</option>`).join('')}</select></p>
 <p style="color:var(--mut)">Trage ${F.k} Paare ein: links ein Begriff, rechts das passende Gegenstück (Erklärung, Beispiel, Ergebnis). Kurz halten – höchstens ca. 45 Zeichen. Alles wird nur in diesem Browser gespeichert.</p>
 <table>${rows.map((r,i)=>`<tr><td style="width:2em">${i+1}.</td><td><input type="text" data-r="${i}" data-c="0" value="${esc(r[0])}" placeholder="Begriff"></td><td><input type="text" data-r="${i}" data-c="1" value="${esc(r[1])}" placeholder="Gegenstück"></td></tr>`).join('')}</table>
 <div class="row" style="margin-top:10px"><button class="btn" id="wv">🔄 Vorschau mischen</button><button class="btn ok" id="wd">🖨️ Drucken</button><button class="btn grey" id="wb">Beispiel laden</button><button class="btn grey" id="wl">Alles leeren</button></div>
 ${leer.length?`<div class="hint">Noch leer: Zeile ${leer.join(', ')}</div>`:''}</div>
 <div class="box tri-wrap"><h3>Lösungsbild (so passt alles zusammen)</h3>${loesungSvg(300,11)}</div>`;
 $('#wt').oninput=e=>{W.titel=e.target.value;wSave();};
 $('#wf').onchange=e=>{W.f=e.target.value;wSave();renderGame();};
 document.querySelectorAll('[data-r]').forEach(x=>x.oninput=()=>{W.rows[+x.dataset.r][+x.dataset.c]=x.value;wSave();});
 document.querySelectorAll('[data-r]').forEach(x=>x.onchange=()=>renderGame());
 $('#wv').onclick=()=>renderGame();
 $('#wd').onclick=()=>{if(leer.length&&!confirm('Es sind noch Zeilen leer. Trotzdem drucken?'))return;buildPrint();window.print();};
 $('#wb').onclick=()=>{W.rows=BEISPIEL.slice();W.f='d3';W.titel='Beispiel: Warenwirtschaft';wSave();renderGame();};
 $('#wl').onclick=()=>{if(confirm('Alle Einträge löschen?')){W.rows=[];wSave();renderGame();}};
}
'''

JS_FOTO = JS_MEMORY_CORE + r'''
/* Fotos bleiben im Browser: verkleinert und nur in localStorage gespeichert, nichts wird hochgeladen. */
const FK='foto-memory:v1';
let FP=(function(){try{return JSON.parse(localStorage.getItem(FK))||[]}catch(e){return []}})();
let FM='edit';
function fSave(){try{localStorage.setItem(FK,JSON.stringify(FP));return true}catch(e){alert('Der Speicher im Browser ist voll – bitte einige Fotos löschen.');return false}}
function klein(file,cb){const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const m=360,s=Math.min(1,m/Math.max(im.width,im.height));
 const c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',.72));};im.src=r.result;};r.readAsDataURL(file);}
function fDaten(){DATA.paare=FP.filter(p=>p.w.trim()).map(p=>({a:{img:p.img},b:{t:{de:p.w.trim()}}}));}
function renderGame(){fDaten();const ok=DATA.paare.length;
 let h=`<div class="tabs2"><button class="btn ${FM==='edit'?'':'off'}" id="m1">📷 Fotos und Wörter</button><button class="btn ${FM==='play'?'':'off'}" id="m2" ${ok<3?'disabled':''}>🃏 Memory spielen (${ok} Paare)</button></div>`;
 if(FM==='edit'){h+=`<div class="box"><p>📷 <b>Eigene Fotos</b> aus dem Laden, Lager oder Betrieb auswählen (z. B. Warenträger, Kasse, Etiketten) und unter jedes Foto den Fachbegriff schreiben. <b>Die Fotos bleiben nur auf diesem Gerät</b> – sie werden nicht hochgeladen. Keine Personen fotografieren!</p>
  <label class="btn" style="display:inline-block">➕ Fotos auswählen<input type="file" id="fi" accept="image/*" multiple style="display:none"></label>
  <button class="btn grey" id="fx" ${FP.length?'':'disabled'}>🗑️ Alle löschen</button> <span style="color:var(--mut)">${FP.length} / 16 Fotos</span></div>
  <div class="fotos">${FP.map((p,i)=>`<div class="foto"><img src="${p.img}" alt=""><input type="text" data-w="${i}" value="${esc(p.w)}" placeholder="Fachbegriff" style="font:inherit;width:100%;margin-top:6px;padding:5px;border:1px solid #c9d0dc;border-radius:8px"><button class="btn grey" data-d="${i}" style="padding:4px 10px;margin-top:6px">✕</button></div>`).join('')}</div>`;}
 else{h+=memHtml();}
 $('#game').innerHTML=h;
 $('#m1').onclick=()=>{FM='edit';renderGame();};$('#m2').onclick=()=>{if(DATA.paare.length>=3){FM='play';memNeu();renderGame();}};
 if(FM==='edit'){$('#fi').onchange=e=>{const fs=[...e.target.files].slice(0,16-FP.length);let n=fs.length;if(!n)return;
   fs.forEach(f=>klein(f,url=>{FP.push({img:url,w:''});if(--n===0){fSave();renderGame();}}));};
  const fx=$('#fx');if(fx)fx.onclick=()=>{if(confirm('Alle Fotos löschen?')){FP=[];fSave();renderGame();}};
  document.querySelectorAll('[data-w]').forEach(x=>{x.oninput=()=>{FP[+x.dataset.w].w=x.value;fSave();};x.onchange=()=>renderGame();});
  document.querySelectorAll('[data-d]').forEach(x=>x.onclick=()=>{FP.splice(+x.dataset.d,1);fSave();renderGame();});}
 else memBind(renderGame);
}
function buildPrint(){fDaten();$('#print').innerHTML=DATA.paare.length?'<h3 style="margin:0 0 6px">Foto-Memory – '+DATA.paare.length*2+' Karten</h3>'+memPrint():'<p>Noch keine Fotos mit Begriff.</p>';
 $('#pinfo').textContent=DATA.paare.length*2+' Karten';}
'''


# ------------------------------------------------------------------ Lehrkraft-Texte
def loes_liste(rows):
    return '<ol>' + ''.join('<li>%s</li>' % r for r in rows) + '</ol>'


DAZ2 = '<li><b>DaZ:</b> Sprache oben wählen – Übersetzung erscheint klein unter dem deutschen Text (VI · AR · TR), auch im Druck.</li>'
DAZ4 = '<li><b>DaZ:</b> Sprache oben wählen – Übersetzung erscheint klein unter dem deutschen Text (ES · PT · RU · VI · AR · TR), auch im Druck.</li>'

LK = {}
LK['puzzle'] = box('⏱️ Ablauf (ca. 20 Minuten)', ablauf([
    ('2 min', 'Einstieg', 'Satzbaukasten aus M 1 an die Tafel: <i>„Damit können Sie …“, „Wenn ich Sie richtig verstanden habe, …“, „Ich sehe sofort nach.“</i>'),
    ('10 min', 'Satzstreifen legen', 'Zweierteams, ein Umschlag mit den 8 zerschnittenen Sätzen (Buchstabe A–H zeigt, welche Teile zusammengehören). Fertige Sätze laut vorlesen.'),
    ('8 min', 'Fallen-Karten', 'Je Störer-Karte die Art (Befehl, Killerphrase, Überredung, Vorwurf, Erwartung dämpfen) und den besseren Satz legen. Digital: Reiter „Fallen-Karten“.')])) + \
    box('🎚️ Differenzierung', '<ul>' + DAZ2 + '<li><b>Leichter:</b> Den ersten Teil jedes Satzes vorgeben.</li><li><b>Stark:</b> Zu jedem Störer einen zweiten besseren Satz formulieren.</li></ul>') + VERTIEFUNG + \
    box('✅ Lösung', loes_liste([esc(' '.join(t)) for t, u in D.PUZZLE]) + '<p><b>Fallen:</b></p>' + loes_liste(['%s: %s → <b>%s</b>' % (esc(D.STOERER_TYPEN[ty]['de']), esc(s['de']), esc(b['de'])) for ty, s, b in D.FALLEN]))
LK['memory'] = box('⏱️ Ablauf (ca. 20 Minuten)', ablauf([
    ('3 min', 'Einstieg', 'Lehrkraft zeigt pantomimisch 2–3 Signale, die Klasse deutet. Merksatz: <i>Kein Signal ist eindeutig – immer im Zusammenhang sehen.</i>'),
    ('12 min', 'Memory', 'Gruppen mit 3–4 Personen (Druck, 24 Karten) oder zwei Teams am Beamer. Wer ein Paar findet, macht das Signal vor.'),
    ('5 min', 'Sicherung', 'Joker-Karte besprechen: Verschränkte Arme können Ablehnung bedeuten – oder Kälte, Bequemlichkeit, Gewohnheit. Im Verkaufsgespräch: nachfragen statt deuten.')])) + \
    box('🎚️ Differenzierung', '<ul>' + DAZ2 + '<li><b>Leichter:</b> Karten offen auslegen und nur zuordnen.</li><li><b>Stark:</b> Zu jedem Paar sagen, wie der Verkäufer reagieren sollte.</li></ul>') + VERTIEFUNG + \
    box('✅ Lösung', loes_liste(['%s %s – %s' % (ic, esc(a['de']), esc(b['de'])) for ic, a, b, j in D.KOERPER]))
LK['einwand'] = box('⏱️ Ablauf (ca. 20 Minuten)', ablauf([
    ('2 min', 'Steine austeilen', 'Ein Satz pro Gruppe (3–4 Personen) oder digital am Beamer.'),
    ('10 min', 'Kette legen', 'Kundensätze laut mit „Kundenstimme“ vorlesen, Antworten in „Verkäuferstimme“.'),
    ('8 min', 'Rollenspiel', 'Jede Gruppe zieht einen Einwand-Stein und antwortet mit einer selbst gewählten Methode. Die Klasse erkennt die Methode.')])) + \
    box('🎚️ Differenzierung', '<ul>' + DAZ2 + '<li><b>Merke:</b> Einwand ernst nehmen, nie widersprechen („Das stimmt nicht!“), sondern begründen.</li></ul>') + VERTIEFUNG + \
    box('✅ Lösung', loes_liste(['<b>%s</b> – %s' % (esc(b['de']), esc(e['de'])) for b, e in D.EINWAND_DOMINO]))
LK['bezug'] = box('⏱️ Ablauf (ca. 15–20 Minuten)', ablauf([
    ('3 min', 'Schema wiederholen', 'LEP − Rabatt = ZEP − Skonto = BEP + Bezugskosten = Bezugspreis. <b>Rabatt vom LEP, Skonto vom ZEP, Bezugskosten in €.</b>'),
    ('10 min', 'Kette legen', 'Begriffe und das Rechenbeispiel (800,00 € Listenpreis, 10 % Rabatt, 2 % Skonto, 25,00 € Fracht) sind gemischt.'),
    ('5 min', 'Sicherung', 'Rechenbeispiel als Schema an die Tafel. Wer schneller ist: dasselbe mit 15 % Rabatt und 3 % Skonto.')])) + \
    box('🎚️ Differenzierung', '<ul>' + DAZ2 + '<li><b>Taschenrechner</b> erlaubt.</li><li>Passt zum Bezugskalkulations-Sortierer in M 7.</li></ul>') + VERTIEFUNG + \
    box('✅ Lösung', loes_liste(['<b>%s</b> – %s' % (esc(b['de']), esc(e['de'])) for b, e in D.BEZUG_DOMINO]) + '<p>Schema: 800,00 € − 80,00 € = 720,00 € − 14,40 € = 705,60 € + 25,00 € = <b>730,60 €</b></p>')
LK['tarsia'] = box('⏱️ Ablauf (ca. 25 Minuten)', ablauf([
    ('3 min', 'Einstieg', 'Begriffe sammeln: Welche Fehler kann Ware haben? Welche Rechte hat der Kunde?'),
    ('15 min', 'Tarsia legen', 'Zweier- oder Dreiergruppen. Ein Satz = 1 Blatt (Querformat). Die ★-Kanten liegen außen.'),
    ('7 min', 'Sicherung', 'Lösungsbild zeigen. Merksatz: <i>Zuerst Nacherfüllung – erst wenn sie scheitert: Rücktritt, Minderung oder Schadensersatz.</i>')])) + \
    box('🎚️ Differenzierung', '<ul>' + DAZ2 + '<li><b>Leichter:</b> Zuerst digital die Paare zuordnen.</li><li><b>Stark:</b> Mit der Trimino-Werkstatt (Reiter Klassenspiele) ein eigenes Tarsia zu LF 10 bauen.</li></ul>') + VERTIEFUNG + \
    box('✅ Lösung: die 12 Kanten', loes_liste(['<b>%s</b> – %s' % (esc(a['de']), esc(b['de'])) for a, b in D.TARSIA]))
LK['sort'] = box('⏱️ Ablauf (ca. 15 Minuten)', ablauf([
    ('2 min', 'Einstieg', 'Zwei Fotos (Discounter / Feinkostladen) zeigen: Was fällt euch auf?'),
    ('8 min', 'Sortieren', 'Überschriften-Karten auf den Tisch, die 16 Karten darunter sortieren – oder digital am Beamer.'),
    ('5 min', 'Sicherung', 'Satzmuster: <i>„Der Discounter spart Kosten, deshalb …“ – „Das Erlebnisgeschäft will, dass Kunden länger bleiben, deshalb …“</i>')])) + \
    box('🎚️ Differenzierung', '<ul>' + DAZ4 + '<li><b>Stark:</b> Eine dritte Spalte „passt zu beiden“ ergänzen und begründen.</li></ul>') + VERTIEFUNG + \
    box('✅ Lösung', ''.join('<p><b>%s %s:</b> %s</p>' % (ic, esc(n['de']), ' · '.join(esc(t['de']) for k, i2, t in D.SORT if k == ki)) for ki, (n, col, ic) in enumerate(D.SORT_KAT)))
LK['kreislauf'] = box('⏱️ Ablauf (ca. 20 Minuten)', ablauf([
    ('3 min', 'Einstieg', 'Frage: Woher bekommt ihr euer Geld – und wohin geht es wieder?'),
    ('10 min', 'Strukturlegen', 'Zweierteams: Legebogen + Karten. Zwei Karten passen nicht (Staat, Banken) – wer findet sie?'),
    ('7 min', 'Erklären', 'Ein Team erklärt das Schaubild: <i>„Die Haushalte geben den Unternehmen ihre Arbeitskraft. Dafür …“</i>')])) + \
    box('🎚️ Differenzierung', '<ul>' + DAZ4 + '<li><b>Farben:</b> Blau = Güterstrom, Rot = Geldstrom.</li><li><b>Stark:</b> Staat und Banken als Erweiterung einzeichnen (Steuern, Sparen, Kredite).</li></ul>') + VERTIEFUNG + \
    box('✅ Lösung', '<p>Haushalte → Unternehmen: <b>Arbeitskraft</b> (Güterstrom) und <b>Konsumausgaben</b> (Geldstrom).<br>Unternehmen → Haushalte: <b>Einkommen</b> (Geldstrom) und <b>Waren und Dienstleistungen</b> (Güterstrom).<br>Staat und Banken fehlen im einfachen Modell.</p>')
LK['raum'] = box('⏱️ Ablauf (ca. 25 Minuten)', ablauf([
    ('3 min', 'Einstieg', 'Wie seid ihr im letzten Möbelhaus gelaufen? Konntet ihr den Weg selbst wählen?'),
    ('12 min', 'Strukturlegen', 'Zweierteams: Legebogen + Karten. Eine Karte passt nicht (Schaufenster gehört zur Außengestaltung).'),
    ('10 min', 'Übertragen', 'Jedes Team zeichnet den Grundriss seines Ausbildungsbetriebs und benennt die Wegeführung.')])) + \
    box('🎚️ Differenzierung', '<ul>' + DAZ4 + '<li><b>Stark:</b> Faszinationspunkt, Stopper und Arenaprinzip an passender Stelle ergänzen.</li></ul>') + VERTIEFUNG + \
    box('✅ Lösung', '<p><b>Raumaufteilung:</b> Warenfläche (Regale, Ständer, Gondeln) · Kundenfläche (Gänge, Eingang, Treppen) · übrige Verkaufsfläche (Kassen, Umkleiden, Sitzecke)</p><p><b>Wegeführung:</b> Zwangsumlauf (Möbelhaus) · Kreuzprinzip (Supermarkt) · Loop (Warenhaus) · Kojenprinzip (Buchhandlung)</p><p>Passt nicht: Schaufenster.</p>')
LK['bingo'] = box('⏱️ Ablauf (ca. 15–20 Minuten)', ablauf([
    ('2 min', 'Karten austeilen', 'Jede Karte ist anders gemischt (Anzahl beim Drucken einstellen) – oder Handy: „Meine Bingo-Karte“.'),
    ('10 min', 'Bingo', 'Lehrkraft liest am Beamer (Reiter „Lehrkraft“) oder von der Vorlese-Liste die Erklärung vor. Lernende kreuzen den Begriff an.'),
    ('5 min', 'Kontrolle', 'Wer „Bingo!“ ruft, erklärt die vier Begriffe der Reihe. Falsch erklärt = weiterspielen.')])) + \
    box('🎚️ Differenzierung', '<ul>' + DAZ4 + '<li><b>Stark:</b> Statt Ankreuzen jeweils ein Beispiel aus dem eigenen Betrieb nennen.</li></ul>') + VERTIEFUNG + \
    box('✅ Lösung', loes_liste(['<b>%s</b> – %s' % (esc(t['de']), esc(h['de'])) for t, h in D.BINGO]))
LK['ptri'] = box('⚠️ Hinweis zu den Inhalten', '<p>Alle 18 Kanten sind <b>selbst formulierte Fragen im Prüfungsstil</b> (Lehrbuchwissen aus LF 1–10 und WiSo). Es werden <b>keine originalen IHK-Prüfungsaufgaben</b> verwendet – das Material darf öffentlich auf GitHub liegen.</p>') + \
    box('⏱️ Ablauf (ca. 30 Minuten)', ablauf([
        ('2 min', 'Austeilen', 'Ein Bogen (Querformat, 16 Dreiecke) pro Zweier- oder Dreiergruppe.'),
        ('20 min', 'Legen', 'Großes Dreieck mit 4 Reihen. Tipp: Zuerst die Teile mit zwei ★ suchen – das sind die Ecken.'),
        ('8 min', 'Sicherung', 'Lösungsbild zeigen. Jede Gruppe wählt zwei Kanten und formuliert daraus eine eigene Prüfungsfrage mit Antwort.')])) + \
    box('🎚️ Differenzierung', '<ul>' + DAZ4 + '<li><b>Leichter:</b> Zuerst digital die Paare zuordnen.</li><li><b>Stark:</b> Mit der Trimino-Werkstatt ein eigenes Prüfungs-Trimino für die Klasse bauen.</li></ul>') + \
    box('✅ Lösung: die 18 Kanten', loes_liste(['<b>%s</b> – %s' % (esc(a['de']), esc(b['de'])) for a, b in D.PTRI]))
LK['werkstatt'] = box('🛠️ Wozu?', '<p>Die Werkstatt ist für <b>Verkürzer und Starke</b>: Sie bauen selbst ein Trimino zu einem Lernfeld – das ist Wiederholung auf hohem Niveau (Begriffe auswählen, Gegenstücke formulieren). Die anderen legen es danach als Übung.</p>') + \
    box('⏱️ Ablauf (ca. 30 Minuten)', ablauf([
        ('5 min', 'Thema wählen', 'Lernfeld und Modul festlegen, 9 (oder 12 / 18) wichtige Begriffe aus dem Arbeitsblatt heraussuchen.'),
        ('15 min', 'Paare eintragen', 'Gegenstück kurz halten (max. ca. 45 Zeichen). Jede Kante muss eindeutig sein – kein Gegenstück darf zu zwei Begriffen passen.'),
        ('10 min', 'Testen', 'Drucken, eine andere Gruppe legt. Fehler oder Doppeldeutigkeiten verbessern.')])) + \
    box('🔒 Datenschutz', '<p>Die Eingaben werden nur im Browser dieses Geräts gespeichert (localStorage), nicht im Internet.</p>')
LK['foto'] = box('📷 Idee', '<p>Lernende fotografieren im Ausbildungsbetrieb Dinge aus dem Unterricht (Warenträger, Etiketten, Kassenbereich, Lagerzonen) und schreiben den Fachbegriff dazu. Daraus entsteht ein Memory: <b>Foto ↔ Fachbegriff</b>.</p>') + \
    box('🔒 Datenschutz', '<ul><li>Die Fotos werden im Browser verkleinert und <b>nur auf diesem Gerät</b> gespeichert. Es wird nichts hochgeladen.</li><li><b>Keine Personen</b> fotografieren, keine Kundendaten, keine Preise von Konkurrenz-Aktionen ohne Erlaubnis.</li><li>Vorher im Betrieb fragen, ob fotografiert werden darf.</li></ul>') + \
    box('⏱️ Ablauf', ablauf([
        ('Hausaufgabe', 'Fotos machen', '3–4 Fotos pro Person im Betrieb (mit Erlaubnis).'),
        ('10 min', 'Memory bauen', 'Am Tafel-PC oder Handy: Fotos auswählen, Begriff eintragen (6–16 Paare).'),
        ('15 min', 'Spielen', 'Zwei Teams am Beamer. Wer ein Paar findet, erklärt den Begriff. Oder drucken und in Gruppen spielen.')]))


# ------------------------------------------------------------------ Daten aufbereiten
def kanten(n, seed):
    rng = random.Random(seed)
    perm = list(range(n)); rng.shuffle(perm)
    return [dict(p=perm[k], f=rng.randint(0, 1)) for k in range(n)]


def fmtn(x):
    x = Decimal(str(x)).quantize(Decimal('0.01'), ROUND_HALF_UP)
    s = ('%.2f' % x).replace('.', ',')
    return s[:-3] if s.endswith(',00') else s


def proz_karten():
    out = []
    for typ, p, W, G, e in D.PROZ:
        if typ == 'W':
            W = Decimal(G) * Decimal(p) / 100; ans = '%s %s' % (fmtn(W), e)
            rech = '%s · %s : 100 = %s %s' % (G, p, fmtn(W), e)
        elif typ == 'P':
            p = Decimal(W) * 100 / Decimal(G); ans = '%s %%' % fmtn(p)
            rech = '%s · 100 : %s = %s %%' % (W, G, fmtn(p))
        else:
            G = Decimal(W) * 100 / Decimal(p); ans = '%s %s' % (fmtn(G), e)
            rech = '%s · 100 : %s = %s %s' % (W, p, fmtn(G), e)
        werte = dict(p=fmtn(p), W='%s %s' % (fmtn(W), e), G='%s %s' % (fmtn(G), e))
        q = {l: t.format(**werte) for l, t in D.PROZ_UI[typ].items()}
        out.append(dict(q=q, ans=ans, rech=rech))
    a = [k['ans'] for k in out]
    assert len(set(a)) == len(a), a
    return out


def struktur_kreislauf():
    F = [dict(x=20, y=230, w=200, h=100, k=0), dict(x=780, y=230, w=200, h=100, k=1),
         dict(x=370, y=12, w=260, h=56, k=2), dict(x=370, y=112, w=260, h=56, k=3),
         dict(x=370, y=492, w=260, h=56, k=4), dict(x=370, y=392, w=260, h=56, k=5),
         dict(x=400, y=232, w=260, h=50, k=6), dict(x=400, y=292, w=260, h=50, k=7)]
    BL, RT = '#2c5aa0', '#c0392b'
    lin = [dict(pts=[[80, 230], [80, 40], [920, 40], [920, 228]], col=BL, pfeil=1),
           dict(pts=[[840, 230], [840, 140], [160, 140], [160, 228]], col=RT, pfeil=1),
           dict(pts=[[160, 330], [160, 420], [840, 420], [840, 332]], col=RT, pfeil=1),
           dict(pts=[[920, 330], [920, 520], [80, 520], [80, 332]], col=BL, pfeil=1),
           dict(pts=[[300, 257], [385, 257]], col=BL, pfeil=1), dict(pts=[[300, 317], [385, 317]], col=RT, pfeil=1)]
    return dict(W=1000, H=560, felder=F, linien=lin, fix=[], karten=D.KREISLAUF, falsch=D.KREISLAUF_FALSCH)


def struktur_raum():
    F = [dict(x=110, y=95, w=240, h=55, k=0), dict(x=620, y=95, w=260, h=55, k=1)]
    xs1 = [10, 160, 310]
    for i, x in enumerate(xs1):
        F.append(dict(x=x, y=200, w=140, h=70, k=2 + i)); F.append(dict(x=x, y=310, w=140, h=120, k=5 + i))
    xs2 = [475, 607, 739, 871]
    for i, x in enumerate(xs2):
        F.append(dict(x=x, y=200, w=124, h=70, k=8 + i)); F.append(dict(x=x, y=310, w=124, h=180, k=12 + i))
    lin = [dict(pts=[[500, 60], [500, 78], [230, 78], [230, 95]]), dict(pts=[[500, 60], [500, 78], [750, 78], [750, 95]])]
    for x in xs1:
        lin.append(dict(pts=[[230, 150], [230, 175], [x + 70, 175], [x + 70, 200]])); lin.append(dict(pts=[[x + 70, 270], [x + 70, 310]], sw=2))
    for x in xs2:
        lin.append(dict(pts=[[750, 150], [750, 175], [x + 62, 175], [x + 62, 200]])); lin.append(dict(pts=[[x + 62, 270], [x + 62, 310]], sw=2))
    return dict(W=1000, H=500, felder=F, linien=lin, fix=[dict(x=330, y=8, w=340, h=52, t=D.RAUM_WURZEL)], karten=D.RAUM,
                falsch=D.T4("Das Schaufenster gehört zur Außengestaltung, nicht zur Raumaufteilung oder Wegeführung.",
                            "El escaparate pertenece al diseño exterior, no a la distribución ni al recorrido.",
                            "A montra pertence ao design exterior, não à divisão do espaço nem ao percurso.",
                            "Витрина относится к внешнему оформлению, а не к распределению площади или маршруту.",
                            "መርኣዪ መስኮት ናይ ደገ ኣሰራርዓ እዩ፣ ናይ ምምቃል ቦታ ወይ ምምራሕ መንገዲ ኣይኮነን።",
                            "Tủ kính thuộc về thiết kế bên ngoài, không thuộc phân chia không gian hay dẫn lối đi.",
                            "واجهة العرض جزء من التصميم الخارجي، وليست من تقسيم المساحة أو توجيه المسارات.",
                            "Vitrin dış tasarıma aittir, alan bölümüne veya yol yönlendirmesine değil."))


def drehung(n, k, seed):
    rng = random.Random(seed)
    return [rng.randint(0, k - 1) for _ in range(n)]


PO_BINGO = '<p><label>Anzahl Bingo-Karten: <input type="number" id="pn" value="8" min="1" max="40" style="width:5em;font:inherit"></label> (2 Karten pro Seite, jede anders gemischt)</p>'
T_REG_DE = lambda *xs: [{'de': x} for x in xs]

SPIELE = [
    dict(datei='LF_02/LF2_M01_Legespiel_Puzzle-Satz.html', titel='Puzzle-Satz „Kundenorientiert sprechen“', ico='🧩', acc='#2c5aa0', acc2='#20437a',
         sub='Zerschnittene Verkäufersätze richtig zusammensetzen – und Gesprächsstörer entlarven.', chips=['LF 2', 'Modul 1', 'Legespiel'],
         langs=D.L2, js=JS_PUZZLE, lk=LK['puzzle'], printopts='',
         data=dict(regeln=D.PUZZLE_REGELN, saetze=[dict(t=t, u=dict(u, de=' '.join(t))) for t, u in D.PUZZLE],
                   fallen=[dict(typ=ty, s=s, b=b) for ty, s, b in D.FALLEN], typen=D.STOERER_TYPEN, pui=D.PUZZLE_UI)),
    dict(datei='LF_02/LF2_M02_Legespiel_Memory_Koerpersprache.html', titel='Memory „Körpersprache“', ico='🙆', acc='#7a3fb0', acc2='#5d2e88',
         sub='Signal und mögliche Bedeutung finden – mit Joker: Kein Signal ist eindeutig!', chips=['LF 2', 'Modul 2', 'Legespiel'],
         langs=D.L2, js=JS_MEMORY, lk=LK['memory'], printopts='',
         data=dict(regeln=D.MEMORY_REGELN, jokertext='Kein Signal ist eindeutig – im Zweifel nachfragen',
                   paare=[dict(a=dict(ic=ic, t=a), b=dict(t=b), joker=j) for ic, a, b, j in D.KOERPER])),
    dict(datei='LF_02/LF2_M11_Legespiel_Domino_Einwaende.html', titel='Domino „Einwände behandeln“', ico='🁫', acc='#b5651d', acc2='#8a4c15',
         sub='Einwandarten und Methoden der Einwandbehandlung mit passenden Kundensätzen verbinden.', chips=['LF 2', 'Modul 11', 'Legespiel'],
         langs=D.L2, js=B.JS_DOMINO, lk=LK['einwand'],
         printopts='<p><label><input type="checkbox" id="pue"> Erklärungen auch übersetzen (leichtere Fassung)</label></p>',
         data=dict(regeln=D.EINWAND_REGELN, steine=[dict(b=b, e=e) for b, e in D.EINWAND_DOMINO])),
    dict(datei='LF_06/LF6_M07_Legespiel_Domino_Bezugskalkulation.html', titel='Domino „Bezugskalkulation“', ico='🧮', acc='#1f7a6d', acc2='#165a50',
         sub='Begriffe des Kalkulationsschemas und ein Rechenbeispiel zu einer Kette legen.', chips=['LF 6', 'Modul 7', 'Legespiel'],
         langs=D.L2, js=B.JS_DOMINO, lk=LK['bezug'],
         printopts='<p><label><input type="checkbox" id="pue"> Erklärungen auch übersetzen (leichtere Fassung)</label></p>',
         data=dict(regeln=D.EINWAND_REGELN, steine=[dict(b=b, e=e) for b, e in D.BEZUG_DOMINO])),
    dict(datei='LF_10/LF10_M05_Legespiel_Tarsia_Maengel_und_Rechte.html', titel='Tarsia „Mängel und Rechte des Kunden“', ico='🟦', acc='#c0392b', acc2='#962d22',
         sub='9 Quadrate zu einem großen Quadrat legen: Mangelart ↔ Beispiel, Recht ↔ Erklärung.', chips=['LF 10', 'Modul 5', 'Legespiel'],
         langs=D.L2, js=B.JS_TRIMINO, lk=LK['tarsia'], printopts=PO_LOES,
         data=dict(regeln=D.TARSIA_REGELN, form='sq', n=3, paare=[dict(a=a, b=b) for a, b in D.TARSIA], kanten=kanten(12, 105), drehung=drehung(9, 4, 105))),
    dict(datei='LF_04/LF4_M01_Legespiel_Zuordnung_Discount_Erlebnis.html', titel='Zuordnung „Discounter oder Erlebnisgeschäft?“', ico='🏷️', acc='#c0392b', acc2='#962d22',
         sub='16 Merkmale der Ladengestaltung den beiden Konzepten zuordnen.', chips=['LF 4', 'Modul 1', 'Legespiel'],
         langs=D.L4, js=JS_SORT, lk=LK['sort'], printopts='',
         data=dict(regeln=D.SORT_REGELN, kat=[dict(n=n, col=c, ic=i) for n, c, i in D.SORT_KAT], items=[dict(k=k, ic=i, t=t) for k, i, t in D.SORT])),
    dict(datei='LF_04/LF4_M05_Legespiel_Strukturlegen_Verkaufsraum.html', titel='Strukturlegen „Raumaufteilung und Wegeführung“', ico='🗺️', acc='#1f7a6d', acc2='#165a50',
         sub='Ein Schaubild zur Gestaltung des Verkaufsraums mit Karten legen – eine Karte passt nicht.', chips=['LF 4', 'Modul 5', 'Legespiel'],
         langs=D.L4, js=JS_STRUKTUR, lk=LK['raum'], printopts=PO_LOES + PO_PLAK,
         data=dict(regeln=D.STRUKTUR_REGELN, **struktur_raum())),
    dict(datei='LF_04/LF4_M09_Legespiel_Bingo_Sortiment.html', titel='Bingo „Sortiment“', ico='🎱', acc='#7a3fb0', acc2='#5d2e88',
         sub='20 Begriffe rund um das Sortiment: Erklärung hören, Begriff ankreuzen, Bingo!', chips=['LF 4', 'Modul 9', 'Legespiel'],
         langs=D.L4, js=JS_BINGO, lk=LK['bingo'], printopts=PO_BINGO,
         data=dict(regeln=D.BINGO_REGELN, begriffe=[dict(t=t, h=h) for t, h in D.BINGO])),
    dict(datei='LF_01/LF1_M01_Legespiel_Strukturlegen_Wirtschaftskreislauf.html', titel='Strukturlegen „Wirtschaftskreislauf“', ico='🔄', acc='#2c5aa0', acc2='#20437a',
         sub='Haushalte, Unternehmen, Güter- und Geldströme richtig legen – zwei Karten passen nicht.', chips=['LF 1', 'Modul 1', 'Legespiel'],
         langs=D.L4, js=JS_STRUKTUR, lk=LK['kreislauf'], printopts=PO_LOES + PO_PLAK,
         data=dict(regeln=D.STRUKTUR_REGELN, **struktur_kreislauf())),
    dict(datei='FACH/Fachlager_Loop_Prozentrechnung.html', titel='Loop „Ich habe … wer hat …?“ – Prozentrechnung', ico='🔁', acc='#c0392b', acc2='#962d22',
         sub='Kettenspiel im Plenum: Prozentwert, Prozentsatz und Grundwert im Lager rechnen.', chips=['Fachlageristen', 'Mathe', 'Legespiel'],
         langs=D.L8, js=JS_LOOP2, printopts='',
         lk=box('⏱️ Ablauf (ca. 15 Minuten)', ablauf([
             ('3 min', 'Formeln wiederholen', 'Prozentwert = Grundwert · Prozentsatz : 100 · Prozentsatz = Prozentwert · 100 : Grundwert · Grundwert = Prozentwert · 100 : Prozentsatz'),
             ('10 min', 'Loop', '16 Karten verteilen (bei weniger Personen: einige bekommen zwei). Zeit stoppen – zweite Runde schneller?'),
             ('2 min', 'Sicherung', 'Welche Karte war schwer? Rechenweg an der Tafel.')])) +
            box('🎚️ Differenzierung', '<ul><li><b>Taschenrechner</b> erlaubt.</li><li><b>Digital:</b> allein am Handy – nach jeder Karte erscheint der Rechenweg.</li><li><b>Sprachen:</b> Fragen in 7 Sprachen (Sprache oben wählen).</li></ul>') + VERTIEFUNG,
         data=dict(regeln=D.PROZ_REGELN, karten=None, ui=dict(habe=D.PROZ_UI['habe']))),
    dict(datei='PRUEF/Pruefungs-Trimino.html', titel='Prüfungs-Trimino „Fit für die Zwischenprüfung“', ico='🔺', acc='#e08a00', acc2='#b36e00',
         sub='16 Dreiecke, 18 Kanten aus Verkauf, Warenwirtschaft und WiSo – selbst formuliert im Prüfungsstil.', chips=['Prüfung', 'LF 1–10 + WiSo', 'Legespiel'],
         langs=D.L4, js=B.JS_TRIMINO, lk=LK['ptri'], printopts=PO_LOES,
         data=dict(regeln=D.PTRI_REGELN, form='tri', n=4, paare=[dict(a=a, b=b) for a, b in D.PTRI], kanten=kanten(18, 2026), drehung=drehung(16, 3, 2026))),
    dict(datei='SPIELE/Trimino-Werkstatt.html', titel='Trimino-Werkstatt', ico='🛠️', acc='#1f7a6d', acc2='#165a50',
         sub='Eigene Triminos und Tarsias bauen: Paare eintragen – Lösungsbild und Druckbogen entstehen automatisch.', chips=['Für Verkürzer', 'alle Lernfelder', 'Werkzeug'],
         langs=[], js=JS_WERKSTATT, lk=LK['werkstatt'], printopts=PO_LOES,
         data=dict(regeln=T_REG_DE('Wähle eine Form und trage die Paare ein (Begriff | Gegenstück).', 'Prüfe im Lösungsbild, ob alles stimmt.', 'Drucke den Bogen und lass eine andere Gruppe legen.'),
                   form='tri', n=3, paare=[dict(a={'de': 'a'}, b={'de': 'b'})] * 9, kanten=kanten(9, 1), drehung=[0] * 9)),
    dict(datei='SPIELE/Foto-Memory.html', titel='Foto-Memory mit eigenen Fotos', ico='📷', acc='#2c5aa0', acc2='#20437a',
         sub='Fotos aus dem Ausbildungsbetrieb + Fachbegriff = Memory. Die Fotos bleiben auf dem Gerät.', chips=['alle Lernfelder', 'Werkzeug'],
         langs=[], js=JS_FOTO, lk=LK['foto'], printopts='',
         data=dict(regeln=T_REG_DE('Fotos auswählen und unter jedes Foto den Fachbegriff schreiben (mindestens 3).', 'Im Reiter „Memory spielen“ deckt ihr abwechselnd zwei Karten auf: Foto und Begriff.', 'Wer ein Paar findet, erklärt den Begriff und ist noch einmal dran.'),
                   paare=[])),
]
SPIELE[9]['data']['karten'] = proz_karten()

if __name__ == '__main__':
    for sub in ('FACH', 'PRUEF', 'SPIELE'):
        os.makedirs(os.path.join(B.ROOT, 'materials', 'bastelboegen', sub), exist_ok=True)
    B.bauen(SPIELE)
