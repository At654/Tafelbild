# -*- coding: utf-8 -*-
"""Baut die Klassenspiele für den Reiter Verkäufer:
     materials/klassenspiele/Fachbegriff-Tabu.html
     materials/klassenspiele/Begriffs-Domino_Kasse.html
     materials/klassenspiele/Reklamations-Karten.html
     materials/klassenspiele/Wer-bin-ich_WiSo.html
   Jede Datei: Spielen (Beamer/Handy) · Karten drucken · Für die Lehrkraft,
   Sprachwahl DE + ES PT RU TI (V26/1) · VI AR TR (V26/2) · UK.
   Aufruf: python3 tools/klassenspiele/build.py   (aus dem Repo-Ordner)"""
import json, os, sys, html
sys.path.insert(0, os.path.dirname(__file__))
import daten as D

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
OUT = os.path.join(ROOT, 'materials', 'klassenspiele')
os.makedirs(OUT, exist_ok=True)
esc = lambda s: html.escape(s, quote=False)

CSS = r'''
*{box-sizing:border-box}
:root{--bg:#f6f3ec;--ink:#1d2433;--mut:#5b6474;--acc:__ACC__;--acc2:__ACC2__;--card:#fff;--ok:#1f9d55;--bad:#d64545}
html,body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,"Noto Sans","Noto Sans Ethiopic","Noto Sans Arabic",sans-serif}
header{background:var(--acc);color:#fff;padding:18px 22px 14px}
header .top{display:flex;align-items:center;gap:14px;flex-wrap:wrap}
header .ico{font-size:2.6em;line-height:1}
header h1{margin:0;font-size:1.7em;line-height:1.15}
header .sub{opacity:.9;margin:2px 0 0}
header .chip{display:inline-block;background:rgba(255,255,255,.2);border-radius:99px;padding:2px 10px;font-size:.8em;margin-right:6px}
.langbar{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:12px}
.langbar .grp{font-size:.75em;opacity:.85;margin:0 2px 0 8px}
.langbar button{border:0;border-radius:99px;padding:5px 11px;background:rgba(255,255,255,.18);color:#fff;font:inherit;font-size:.88em;cursor:pointer}
.langbar button.on{background:#fff;color:var(--acc);font-weight:700}
nav{display:flex;gap:4px;padding:0 16px;background:var(--acc2)}
nav button{border:0;background:none;color:#fff;font:inherit;font-weight:600;padding:11px 14px;cursor:pointer;opacity:.75;border-bottom:3px solid transparent}
nav button.on{opacity:1;border-bottom-color:#fff}
main{max-width:1100px;margin:0 auto;padding:18px 16px 80px}
.pane{display:none}.pane.on{display:block}
.box{background:var(--card);border-radius:14px;padding:16px 18px;box-shadow:0 1px 3px rgba(0,0,0,.08);margin-bottom:14px}
.box h3{margin:0 0 8px;font-size:1.05em}
.u{display:block;color:var(--mut);font-size:.88em;margin-top:2px}
.u:empty{display:none}
[dir=rtl].u{text-align:right}
.rules ol{margin:0;padding-left:1.3em}.rules li{margin:4px 0}
.btn{border:0;border-radius:12px;padding:12px 18px;font:inherit;font-weight:700;cursor:pointer;background:var(--acc);color:#fff}
.btn.ok{background:var(--ok)}.btn.bad{background:var(--bad)}.btn.grey{background:#8a93a3}
.btn:disabled{opacity:.4;cursor:default}
.row{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
.score{display:flex;gap:10px;flex-wrap:wrap}
.score .t{flex:1;min-width:140px;background:#fff;border-radius:12px;padding:8px 14px;border:3px solid transparent;display:flex;justify-content:space-between;align-items:center;font-weight:700}
.score .t.cur{border-color:var(--acc)}
.score .t b{font-size:1.7em}
.timer{font-size:2.2em;font-weight:800;font-variant-numeric:tabular-nums;min-width:3.2em;text-align:center}
.timer.low{color:var(--bad)}
.big{background:#fff;border-radius:18px;padding:22px;text-align:center;box-shadow:0 3px 10px rgba(0,0,0,.08);margin:14px 0}
.big .term{font-size:2.6em;font-weight:800;line-height:1.1;word-break:break-word;hyphens:auto}
.big .u{font-size:1.25em;margin-top:6px}
.tabu{margin-top:14px;display:flex;flex-direction:column;gap:6px;align-items:center}
.tabu span{background:#fde8e8;color:#9b1c1c;border-radius:8px;padding:5px 16px;font-weight:700;font-size:1.2em;text-decoration:line-through;text-decoration-thickness:2px}
.tag{display:inline-block;background:var(--acc);color:#fff;border-radius:99px;padding:2px 10px;font-size:.8em;font-weight:700}
.hide{display:none!important}
.help{display:flex;flex-wrap:wrap;gap:6px}.help span{background:#eef1f6;border-radius:8px;padding:4px 10px}
/* Domino */
.chain{display:flex;flex-wrap:wrap;gap:10px;margin:12px 0}
.stone{display:flex;border:3px solid var(--ink);border-radius:12px;background:#fff;min-height:96px;width:340px;max-width:100%;overflow:hidden}
.stone>div{flex:1;padding:8px 10px;display:flex;flex-direction:column;justify-content:center}
.stone .e{flex:1.5 1 0;min-width:0;border-right:3px dashed var(--ink);font-size:.92em}
.stone .b{flex:1 1 0;min-width:0;font-weight:800;font-size:1.15em;text-align:center;background:#fff7e0}
.stone .b .u{font-weight:400;font-size:.75em}
.stone.new{animation:pop .4s}
@keyframes pop{0%{transform:scale(.8)}60%{transform:scale(1.05)}100%{transform:scale(1)}}
.opts{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:10px}
.opt{background:#fff;border:2px solid #d5dae3;border-radius:12px;padding:12px;cursor:pointer;text-align:left;font:inherit}
.opt:hover{border-color:var(--acc)}
.opt.wrong{animation:shake .35s;border-color:var(--bad);background:#fff1f1}
@keyframes shake{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
.need{font-size:1.4em;font-weight:800}
/* Reklamation */
.cards2{display:grid;grid-template-columns:1fr 1fr;gap:14px}
@media(max-width:700px){.cards2{grid-template-columns:1fr}}
.kcard{border-radius:16px;padding:18px;color:#fff;min-height:170px}
.kcard .ic{font-size:2.4em}
.kcard h4{margin:4px 0;font-size:1.4em}
.kcard .u{color:rgba(255,255,255,.88)}
.kcard.k{background:#2f6fb3}.kcard.e{background:#d9822b}
.kcard .lbl{font-size:.75em;text-transform:uppercase;letter-spacing:.08em;opacity:.85}
.check label{display:flex;gap:10px;align-items:flex-start;padding:6px 0;border-bottom:1px solid #eee;cursor:pointer}
.check input{width:22px;height:22px;margin-top:2px}
.phr li{margin:6px 0}
.hint{background:#fff7e0;border-left:5px solid #e0a800;border-radius:8px;padding:10px 12px;margin-top:10px}
/* Wer bin ich */
.over{position:fixed;inset:0;background:var(--acc);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:20px;z-index:50}
.over .ic{font-size:5em}
.over .term{font-size:3.2em;font-weight:900;line-height:1.1}
.over .u{color:rgba(255,255,255,.9);font-size:1.5em}
.over .row{margin-top:24px;justify-content:center}
.over .btn{font-size:1.2em;padding:16px 26px;background:#fff;color:var(--acc)}
.over .btn.ok{background:var(--ok);color:#fff}
/* Lehrkraft */
.lk table{border-collapse:collapse;width:100%}.lk td,.lk th{border:1px solid #dde;padding:6px 8px;vertical-align:top;text-align:left}
.lk th{background:#f0f2f6}
/* Druck */
#print{display:none}
.pcards{display:grid;grid-template-columns:1fr 1fr;gap:0}
.pc{border:1.5px dashed #888;padding:12px 14px;min-height:6.4cm;break-inside:avoid;page-break-inside:avoid;display:flex;flex-direction:column;justify-content:center;text-align:center}
.pc .term{font-size:22pt;font-weight:800}
.pc .u{font-size:12pt;color:#333}
.pc .lf{font-size:9pt;color:#666;text-align:left}
.pc .verb{margin-top:8px;font-size:12pt}
.pc .verb b{color:#9b1c1c}
.pc.k{border-left:10px solid #2f6fb3}.pc.e{border-left:10px solid #d9822b}
.pstone{display:flex;border:2px solid #000;border-radius:8px;margin:0 0 6px;min-height:3.6cm;break-inside:avoid;page-break-inside:avoid}
.pstone>div{flex:1;padding:8px 10px;display:flex;flex-direction:column;justify-content:center}
.pstone .e{flex:1.6 1 0;border-right:2px dashed #000;font-size:12pt}
.pstone .b{flex:1 1 0;text-align:center;font-size:17pt;font-weight:800}
.pstone .u{font-size:10.5pt;font-weight:400}
.pbreak{break-before:page;page-break-before:always}
.psheet h2{margin:.2em 0}
@media print{
 @page{size:A4;margin:1cm}
 body{background:#fff;font-size:12pt}
 header,nav,main,#tzLeiste,#tzMini,.over{display:none!important}
 #print{display:block}
}
'''

TPL = r'''<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>__TITLE__</title>
<style>__CSS__</style>
</head>
<body>
<header>
 <div class="top"><div class="ico">__ICO__</div>
  <div><h1>__TITLE__</h1><p class="sub">__SUB__</p>
   <div>__CHIPS__</div></div></div>
 <div class="langbar" id="langbar"></div>
</header>
<nav id="nav">
 <button data-p="spiel" class="on">▶ Spielen</button>
 <button data-p="druck">🖨️ Karten drucken</button>
 <button data-p="lk">👩‍🏫 Für die Lehrkraft</button>
</nav>
<main>
 <section class="pane on" id="p-spiel">
  <div class="box rules"><h3 id="rh"></h3><ol id="rules"></ol></div>
  <div id="game"></div>
 </section>
 <section class="pane" id="p-druck">
  <div class="box">
   <h3>Karten drucken</h3>
   <p>Gedruckt wird in der oben gewählten Sprache (Deutsch + Übersetzung). Für eine gemischte Klasse: einen Satz pro Sprache drucken oder „Deutsch“ wählen.</p>
   __PRINTOPTS__
   <div class="row"><button class="btn" onclick="buildPrint();window.print()">🖨️ Jetzt drucken</button><span id="pinfo" style="color:var(--mut)"></span></div>
  </div>
 </section>
 <section class="pane lk" id="p-lk">__LK__</section>
</main>
<div id="print"></div>
<script>
const DATA=__DATA__;
const GAME='__GAME__';
const LANGS=[['de','🇩🇪 Deutsch',''],['es','🇪🇸 ES','V26/1'],['pt','🇵🇹 PT','V26/1'],['ru','🇷🇺 RU','V26/1'],['ti','🇪🇷 TI','V26/1'],['vi','🇻🇳 VI','V26/2'],['ar','🇸🇦 AR','V26/2'],['tr','🇹🇷 TR','V26/2'],['uk','🇺🇦 UK','weitere']];
const KEY='klassenspiele:lang';
let lang=new URLSearchParams(location.search).get('lang')||(function(){try{return localStorage.getItem(KEY)}catch(e){return null}})()||'de';
if(!LANGS.some(l=>l[0]===lang))lang='de';
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* zweisprachige Ausgabe: Deutsch + (falls gewählt) Übersetzung darunter */
function U(o){if(!o||lang==='de')return '';return '<span class="u" lang="'+lang+'"'+(lang==='ar'?' dir="rtl"':'')+'>'+esc(o[lang])+'</span>';}
function B(o,tag){tag=tag||'span';return '<'+tag+' class="de">'+esc(o.de)+'</'+tag+'>'+U(o);}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function langbar(){let h='',g='';LANGS.forEach(l=>{if(l[2]&&l[2]!==g){g=l[2];h+='<span class="grp">'+g+'</span>';}h+='<button data-l="'+l[0]+'"'+(l[0]===lang?' class="on"':'')+'>'+l[1]+'</button>';});
 $('#langbar').innerHTML=h;$('#langbar').querySelectorAll('button').forEach(b=>b.onclick=()=>{lang=b.dataset.l;try{localStorage.setItem(KEY,lang)}catch(e){}langbar();render();});}
document.querySelectorAll('#nav button').forEach(b=>b.onclick=()=>{document.querySelectorAll('#nav button').forEach(x=>x.classList.toggle('on',x===b));document.querySelectorAll('.pane').forEach(p=>p.classList.toggle('on',p.id==='p-'+b.dataset.p));});
function rules(){$('#rh').innerHTML=B(DATA.ui.regeln);$('#rules').innerHTML=DATA.regeln.map(r=>'<li>'+B(r)+'</li>').join('');}
let timerId=null,TT=null;
function showT(){const el=$('#tm');if(!el||TT==null)return;el.textContent=TT<=0?'Stopp!':Math.floor(TT/60)+':'+('0'+TT%60).slice(-2);el.classList.toggle('low',TT<=10);}
function startTimer(sec,done){clearInterval(timerId);TT=sec;showT();
 timerId=setInterval(()=>{TT--;showT();if(TT<=0){clearInterval(timerId);timerId=null;done&&done();}},1000);}
function stopTimer(){clearInterval(timerId);timerId=null;TT=null;}
__JS__
function render(){rules();renderGame();}
langbar();render();
</script>
<script src="../../tafel_zoom.js"></script>
</body>
</html>
'''

# ---------------------------------------------------------------- Spiel-Logik (JS)
JS_TABU = r'''
const S={teams:[{n:'Team A',p:0},{n:'Team B',p:0}],cur:0,deck:shuffle(DATA.karten.map((_,i)=>i)),i:0,run:false,sh:false};
function card(){return DATA.karten[S.deck[S.i%S.deck.length]];}
function renderGame(){
 const c=card();
 $('#game').innerHTML=`
 <div class="score">${S.teams.map((t,k)=>`<div class="t ${k===S.cur?'cur':''}"><span>${t.n}</span><b>${t.p}</b></div>`).join('')}</div>
 <div class="row" style="margin-top:12px">
  <div class="timer" id="tm">1:00</div>
  <button class="btn" id="go" ${S.run?'disabled':''}>▶ Runde starten (60 s)</button>
  <span style="color:var(--mut)">dran: <b>${S.teams[S.cur].n}</b></span>
 </div>
 <div class="big" id="card">${S.run||S.sh?`
   <span class="tag">${esc(c.lf)}</span>
   <div class="term" style="margin-top:8px">${esc(c.b.de)}</div>${U(c.b)}
   <div class="tabu">${c.v.map(w=>'<span>'+esc(w)+'</span>').join('')}</div>`
  :`<div style="font-size:1.3em;color:var(--mut)">Karte verdeckt – nur die erklärende Person schaut hin.<br><br><button class="btn grey" id="peek">👁 Karte zeigen (ohne Zeit)</button></div>`}
 </div>
 <div class="row" style="justify-content:center">
  <button class="btn ok" id="ok" ${S.run?'':'disabled'}>✓ Erraten (+1)</button>
  <button class="btn bad" id="tb" ${S.run?'':'disabled'}>✗ Tabu-Wort gesagt</button>
  <button class="btn grey" id="sk" ${S.run||S.sh?'':'disabled'}>↷ Überspringen</button>
 </div>
 <div class="box" style="margin-top:16px"><h3>🧱 Satzanfänge (Wortgeländer)</h3><div class="help">${DATA.satz.map(s=>'<span>'+esc(s)+'</span>').join('')}</div></div>
 <div class="row"><button class="btn grey" id="rs">↺ Punkte zurücksetzen</button>
  <label>Team-Namen: <input id="n0" value="${esc(S.teams[0].n)}" size="10"> <input id="n1" value="${esc(S.teams[1].n)}" size="10"></label></div>`;
 const next=()=>{S.i++;S.sh=false;renderGame();};
 $('#go').onclick=()=>{S.run=true;S.sh=false;renderGame();startTimer(60,()=>{S.run=false;S.cur=1-S.cur;S.i++;renderGame();});};
 $('#ok').onclick=()=>{S.teams[S.cur].p++;next();};
 $('#tb').onclick=()=>{next();};
 $('#sk').onclick=()=>{next();};
 const pk=$('#peek');if(pk)pk.onclick=()=>{S.sh=true;renderGame();};
 $('#rs').onclick=()=>{S.teams.forEach(t=>t.p=0);renderGame();};
 $('#n0').onchange=e=>{S.teams[0].n=e.target.value||'Team A';renderGame();};
 $('#n1').onchange=e=>{S.teams[1].n=e.target.value||'Team B';renderGame();};
 showT();
}
function buildPrint(){
 $('#print').innerHTML='<div class="pcards">'+DATA.karten.map(c=>`<div class="pc"><div class="lf">Fachbegriff-Tabu · ${esc(c.lf)}</div>
  <div class="term">${esc(c.b.de)}</div>${U(c.b)}
  <div class="verb"><b>Verboten:</b> ${c.v.map(esc).join(' · ')}</div></div>`).join('')+'</div>';
 $('#pinfo').textContent=DATA.karten.length+' Karten · 8 pro Seite';
}
'''

JS_DOMINO = r'''
/* Stein i = [Erklärung von Begriff i | Begriff i+1]  → Kette schließt sich zum Kreis */
const N=DATA.steine.length;
const S={chain:[],fehler:0,ue:false};
function stone(i,cls){const a=DATA.steine[i],b=DATA.steine[(i+1)%N];
 return `<div class="stone ${cls||''}"><div class="e">${esc(a.e.de)}${S.ue?U(a.e):''}</div><div class="b">${esc(b.b.de)}${U(b.b)}</div></div>`;}
function newGame(){S.chain=[Math.floor(Math.random()*N)];S.fehler=0;}
newGame();
function renderGame(){
 const last=S.chain[S.chain.length-1];const need=(last+1)%N;const fertig=S.chain.length===N;
 const rest=shuffle(DATA.steine.map((_,i)=>i).filter(i=>S.chain.indexOf(i)<0));
 $('#game').innerHTML=`
 <div class="row"><span class="tag">${S.chain.length} / ${N} Steine</span><span>Fehler: <b>${S.fehler}</b></span>
  <label style="margin-left:auto"><input type="checkbox" id="ue" ${S.ue?'checked':''}> Erklärungen übersetzen</label>
  <button class="btn grey" id="neu">↺ Neu starten</button></div>
 <div class="chain">${S.chain.map((i,k)=>stone(i,k===S.chain.length-1?'new':'')).join('')}</div>
 ${fertig?`<div class="box" style="text-align:center;font-size:1.3em">🎉 <b>Kreis geschlossen!</b> Der letzte Begriff „${esc(DATA.steine[S.chain[0]].b.de)}“ passt zur Erklärung auf dem ersten Stein.<br>Fehler: ${S.fehler}</div>`:`
 <div class="box"><div>Welche Erklärung passt zu</div><div class="need">${esc(DATA.steine[need].b.de)}</div>${U(DATA.steine[need].b)}</div>
 <div class="opts">${rest.map(i=>`<button class="opt" data-i="${i}">${esc(DATA.steine[i].e.de)}${S.ue?U(DATA.steine[i].e):''}</button>`).join('')}</div>`}`;
 $('#ue').onchange=e=>{S.ue=e.target.checked;renderGame();};
 $('#neu').onclick=()=>{newGame();renderGame();};
 document.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;
  if(i===need){S.chain.push(i);renderGame();}else{S.fehler++;b.classList.remove('wrong');void b.offsetWidth;b.classList.add('wrong');document.querySelector('.tag+span b').textContent=S.fehler;}});
}
function buildPrint(){
 const ue=$('#pue')&&$('#pue').checked;
 const order=shuffle(DATA.steine.map((_,i)=>i));
 $('#print').innerHTML='<h3 style="margin:0 0 6px">Begriffs-Domino „Rund um die Kasse“ – ausschneiden und mischen</h3>'+order.map(i=>{const a=DATA.steine[i],b=DATA.steine[(i+1)%N];
  return `<div class="pstone"><div class="e">${esc(a.e.de)}${ue?U(a.e):''}</div><div class="b">${esc(b.b.de)}${U(b.b)}</div></div>`;}).join('');
 $('#pinfo').textContent=N+' Steine (gemischt)';
}
'''

JS_REKLA = r'''
const S={k:null,e:null,hint:false};
function draw(){S.k=Math.floor(Math.random()*DATA.kunden.length);S.e=Math.floor(Math.random()*DATA.ereignisse.length);S.hint=false;}
function renderGame(){
 const k=S.k!=null?DATA.kunden[S.k]:null,e=S.e!=null?DATA.ereignisse[S.e]:null;
 $('#game').innerHTML=`
 <div class="row"><button class="btn" id="draw">🎴 Karten ziehen</button>
  <div class="timer" id="tm">3:00</div><button class="btn grey" id="go" ${k?'':'disabled'}>▶ 3 Minuten</button></div>
 ${k?`<div class="cards2" style="margin-top:14px">
  <div class="kcard k"><div class="lbl">Kundenkarte</div><div class="ic">${k.ic}</div><h4>${esc(k.n.de)}</h4>${U(k.n)}<p>${esc(k.t.de)}${U(k.t)}</p></div>
  <div class="kcard e"><div class="lbl">Ereigniskarte</div><div class="ic">${e.ic}</div><h4 style="font-size:1.2em">${esc(e.t.de)}</h4>${U(e.t)}</div>
 </div>
 <div class="row" style="margin-top:8px"><button class="btn grey" id="hb">💡 Lösungshinweis ${S.hint?'ausblenden':'zeigen'}</button></div>
 ${S.hint?`<div class="hint">${esc(e.h)}</div>`:''}`:`<div class="big" style="color:var(--mut)">Klicke auf „Karten ziehen“.</div>`}
 <div class="cards2" style="margin-top:14px">
  <div class="box phr"><h3>🗣️ Sätze für den Verkäufer</h3><ul>${DATA.saetze.map(s=>'<li>'+B(s)+'</li>').join('')}</ul></div>
  <div class="box check"><h3>👀 Checkliste für die Beobachter</h3>${DATA.check.map(c=>'<label><input type="checkbox"><span>'+B(c)+'</span></label>').join('')}</div>
 </div>`;
 $('#draw').onclick=()=>{stopTimer();draw();renderGame();};
 $('#go').onclick=()=>startTimer(180);
 showT();
 const hb=$('#hb');if(hb)hb.onclick=()=>{S.hint=!S.hint;stopTimer();renderGame();};
}
function buildPrint(){
 let h='<div class="pcards">'+DATA.kunden.map(k=>`<div class="pc k"><div class="lf">Reklamations-Karten · Kundenkarte</div><div style="font-size:26pt">${k.ic}</div><div class="term" style="font-size:18pt">${esc(k.n.de)}</div>${U(k.n)}<div class="verb">${esc(k.t.de)}${U(k.t)}</div></div>`).join('')+'</div>';
 h+='<div class="pcards pbreak">'+DATA.ereignisse.map(e=>`<div class="pc e"><div class="lf">Reklamations-Karten · Ereigniskarte</div><div style="font-size:26pt">${e.ic}</div><div class="term" style="font-size:15pt">${esc(e.t.de)}</div>${U(e.t)}</div>`).join('')+'</div>';
 h+='<div class="psheet pbreak"><h2>Sätze für den Verkäufer</h2><ol>'+DATA.saetze.map(s=>'<li style="margin:6px 0">'+B(s)+'</li>').join('')+'</ol><h2>Checkliste für die Beobachter</h2><ul style="list-style:none;padding:0">'+DATA.check.map(c=>'<li style="margin:8px 0">☐ '+B(c)+'</li>').join('')+'</ul></div>';
 $('#print').innerHTML=h;$('#pinfo').textContent=DATA.kunden.length+' Kundenkarten · '+DATA.ereignisse.length+' Ereigniskarten · Satz- und Checkliste';
}
'''

JS_WER = r'''
const S={deck:shuffle(DATA.rollen.map((_,i)=>i)),i:0,ok:0,sk:0,show:false,solved:null};
function renderGame(){
 $('#game').innerHTML=`
 <div class="row"><button class="btn" id="go">📱 Rolle ziehen (Handy an die Stirn)</button>
  <span class="tag">erraten: ${S.ok}</span><span class="tag" style="background:#8a93a3">übersprungen: ${S.sk}</span></div>
 ${S.solved!=null?`<div class="big"><div style="font-size:2.2em">${DATA.rollen[S.solved].ic}</div><div class="term" style="font-size:1.9em">${esc(DATA.rollen[S.solved].n.de)}</div>${U(DATA.rollen[S.solved].n)}
  <p style="font-size:1.15em">${esc(DATA.rollen[S.solved].h.de)}${U(DATA.rollen[S.solved].h)}</p></div>`:''}
 <div class="box"><h3>❓ Fragen-Hilfe für die ratende Person</h3><ol>${DATA.fragen.map(f=>'<li style="margin:5px 0">'+B(f)+'</li>').join('')}</ol></div>
 <div class="box"><h3>🗂️ Alle Rollen im Spiel</h3><div class="help">${DATA.rollen.map(r=>'<span>'+r.ic+' '+esc(r.n.de)+'</span>').join('')}</div></div>
 ${S.show?over():''}`;
 $('#go').onclick=()=>{S.show=true;renderGame();};
 if(S.show){
  $('#ja').onclick=()=>{S.ok++;S.solved=cur();S.i++;S.show=false;renderGame();};
  $('#nein').onclick=()=>{S.sk++;S.solved=cur();S.i++;S.show=false;renderGame();};
  $('#zu').onclick=()=>{S.show=false;renderGame();};
 }
}
function cur(){return S.deck[S.i%S.deck.length];}
function over(){const r=DATA.rollen[cur()];
 return `<div class="over"><div class="ic">${r.ic}</div><div class="term">${esc(r.n.de)}</div>${U(r.n)}
  <p style="font-size:1.2em;max-width:700px;opacity:.9">Tipp für die anderen: ${esc(r.h.de)}</p>
  <div class="row"><button class="btn ok" id="ja">✓ Erraten</button><button class="btn" id="nein">↷ Aufgeben</button><button class="btn" id="zu">✕</button></div></div>`;}
function buildPrint(){
 $('#print').innerHTML='<div class="pcards">'+DATA.rollen.map(r=>`<div class="pc"><div class="lf">Wer bin ich? · WiSo · Stirnkarte (oben knicken)</div><div style="font-size:28pt">${r.ic}</div>
  <div class="term" style="font-size:19pt">${esc(r.n.de)}</div>${U(r.n)}<div class="verb" style="font-size:10.5pt;color:#444">${esc(r.h.de)}${U(r.h)}</div></div>`).join('')+'</div>'
  +'<div class="psheet pbreak"><h2>Fragen-Hilfe</h2><ol>'+DATA.fragen.map(f=>'<li style="margin:8px 0">'+B(f)+'</li>').join('')+'</ol></div>';
 $('#pinfo').textContent=DATA.rollen.length+' Stirnkarten + Fragen-Hilfe';
}
'''

# ---------------------------------------------------------------- Lehrkraft-Seiten
def lk_box(titel, inhalt):
    return '<div class="box"><h3>%s</h3>%s</div>' % (titel, inhalt)

LK_TABU = lk_box('⏱️ Ablauf (ca. 20 Minuten)', '''<table>
<tr><th>Zeit</th><th>Phase</th><th>Hinweis</th></tr>
<tr><td>3 min</td><td>Regeln, Teams bilden</td><td>2 Teams. Die Satzanfänge an die Tafel – sie sind das Wortgeländer.</td></tr>
<tr><td>12 min</td><td>Spielrunden à 60 s</td><td>Erklärende Person steht mit dem Rücken zur Tafel oder nutzt das Handy. Teams wechseln automatisch nach Ablauf der Zeit.</td></tr>
<tr><td>5 min</td><td>Sicherung</td><td>Drei schwierige Begriffe gemeinsam als Satz an die Tafel: „Ein … ist …, wenn …“.</td></tr></table>''') + \
 lk_box('🎚️ Differenzierung', '''<ul>
<li><b>Einstieg / DaZ:</b> Sprache wählen – die Übersetzung steht klein unter dem Begriff. Die erklärende Person darf die Übersetzung lesen, muss aber auf Deutsch erklären.</li>
<li><b>Stark / Verkürzer:</b> ohne Übersetzung und zusätzlich mit der Regel „kein Satz unter 6 Wörtern“ oder Fachbegriff mit Beispiel aus dem eigenen Betrieb erklären.</li>
<li><b>Ruhige Variante:</b> Zweierteams ziehen gedruckte Karten am Tisch.</li></ul>''') + \
 lk_box('📚 Begriffe in diesem Satz', '<p>' + ' · '.join('%s (%s)' % (esc(b['de']), lf) for b, v, lf in D.TABU) + '</p>')

LK_DOMINO = lk_box('⏱️ Ablauf (ca. 15–20 Minuten)', '''<table>
<tr><th>Zeit</th><th>Phase</th><th>Hinweis</th></tr>
<tr><td>2 min</td><td>Steine austeilen</td><td>Gedruckt: ein Satz pro Gruppe (3–4 Personen), oder digital am Beamer gemeinsam.</td></tr>
<tr><td>10 min</td><td>Kette legen</td><td>Jede Erklärung wird vorgelesen, bevor der Stein liegt (Sprechanlass!).</td></tr>
<tr><td>5 min</td><td>Kontrolle</td><td>Die Kette ist richtig, wenn sie sich zum Kreis schließt. Gruppen lesen sich die Kette gegenseitig vor.</td></tr></table>''') + \
 lk_box('🎚️ Differenzierung', '''<ul>
<li><b>Zweisprachig:</b> Begriffe stehen immer mit Übersetzung. Für schwächere Lernende beim Druck „Erklärungen übersetzen“ anhaken.</li>
<li><b>Stark / Verkürzer:</b> Nach dem Legen zu drei Begriffen einen Kundendialog an der Kasse schreiben.</li>
<li><b>Wettbewerb:</b> Welche Gruppe schließt den Kreis zuerst mit den wenigsten Fehlern?</li></ul>''') + \
 lk_box('✅ Lösung (Kette)', '<ol>' + ''.join('<li><b>%s</b> – %s</li>' % (esc(b['de']), esc(e['de'])) for b, e in D.DOMINO) + '</ol>')

LK_REKLA = lk_box('⏱️ Ablauf (ca. 30 Minuten)', '''<table>
<tr><th>Zeit</th><th>Phase</th><th>Hinweis</th></tr>
<tr><td>5 min</td><td>Sätze üben</td><td>Die Sätze für den Verkäufer laut im Chor sprechen, in der eigenen Sprache nachlesen.</td></tr>
<tr><td>3 × 7 min</td><td>Rollenspiel-Runden</td><td>Dreiergruppen: Kunde, Verkäufer, Beobachter. Karten ziehen, 3 min spielen, 2 min Feedback mit der Checkliste, Rollen tauschen.</td></tr>
<tr><td>5 min</td><td>Auswertung</td><td>Ein Paar spielt vor. Klasse klärt mit dem Lösungshinweis: Mangel – ja oder nein? Welches Recht hat der Kunde?</td></tr></table>''') + \
 lk_box('🎚️ Differenzierung', '''<ul>
<li><b>DaZ:</b> Satzliste in der eigenen Sprache neben sich legen; zuerst die Kundin „mit wenig Deutsch“ spielen lassen.</li>
<li><b>Stark / Verkürzer:</b> „Der Besserwisser“ + Gewährleistungsfall (Schuhe, Pullover) – Rechtslage korrekt erklären (§ 437, § 477 BGB).</li></ul>''') + \
 lk_box('💡 Lösungshinweise zu den Ereigniskarten', '<table><tr><th>Ereignis</th><th>Hinweis</th></tr>' + ''.join('<tr><td>%s %s</td><td>%s</td></tr>' % (ic, esc(t['de']), esc(h)) for t, h, ic in D.EREIGNISSE) + '</table>')

LK_WER = lk_box('⏱️ Ablauf (ca. 15–20 Minuten)', '''<table>
<tr><th>Zeit</th><th>Phase</th><th>Hinweis</th></tr>
<tr><td>3 min</td><td>Fragen-Hilfe besprechen</td><td>Die Fragen gemeinsam lesen. Wichtig: nur Ja/Nein-Fragen.</td></tr>
<tr><td>12 min</td><td>Spiel in Kleingruppen</td><td>Handy an die Stirn (Knopf „Rolle ziehen“) oder gedruckte Stirnkarten (oben knicken, mit Klammer oder Stirnband). Die anderen dürfen den Tipp vorlesen, wenn es nach 10 Fragen nicht klappt.</td></tr>
<tr><td>5 min</td><td>Sicherung</td><td>Tafelbild: Wer gehört <i>in</i> den Betrieb (Azubi, Ausbilder, Betriebsrat, JAV) – wer steht <i>außerhalb</i> (IHK, Berufsschule, Gewerkschaft, Arbeitgeberverband, Ämter, Gericht)?</td></tr></table>''') + \
 lk_box('🎚️ Differenzierung', '''<ul>
<li><b>DaZ:</b> Die Fragen-Hilfe in der eigenen Sprache nutzen; Rollen vorher als Liste an der Tafel.</li>
<li><b>Stark / Verkürzer:</b> Nach dem Erraten in einem Satz erklären, welches Gesetz zur Rolle passt (BBiG, BetrVG, JArbSchG, Tarifvertragsgesetz).</li></ul>''')


# ---------------------------------------------------------------- Seiten bauen
def regeln(lst):
    return lst


SPIELE = [
    dict(datei='Fachbegriff-Tabu.html', titel='Fachbegriff-Tabu', ico='🚫', acc='#c0392b', acc2='#962d22',
         sub='Fachbegriffe erklären, ohne die verbotenen Wörter zu sagen – Sprachförderung für alle Lernfelder.',
         chips=['Alle LF', 'Sprachförderung', '16 Karten'], js=JS_TABU, lk=LK_TABU, printopts='',
         data=dict(regeln=D.TABU_REGELN, satz=D.SATZANFAENGE,
                   karten=[dict(b=b, v=v, lf=lf) for b, v, lf in D.TABU])),
    dict(datei='Begriffs-Domino_Kasse.html', titel='Begriffs-Domino „Rund um die Kasse“', ico='🁫', acc='#1f7a6d', acc2='#165a50',
         sub='Begriff passt an Erklärung – zweisprachig. Die Kette schließt sich zum Kreis.',
         chips=['LF 3', 'Wiederholung', 'DaZ', '12 Steine'], js=JS_DOMINO, lk=LK_DOMINO,
         printopts='<p><label><input type="checkbox" id="pue"> Erklärungen auch übersetzen (leichtere Fassung)</label></p>',
         data=dict(regeln=D.DOMINO_REGELN, steine=[dict(b=b, e=e) for b, e in D.DOMINO])),
    dict(datei='Reklamations-Karten.html', titel='Reklamations-Karten', ico='🎭', acc='#7a3fb0', acc2='#5d2e88',
         sub='Kunden- und Ereigniskarte ziehen und das Reklamationsgespräch spielen.',
         chips=['LF 10', 'LF 2', 'Rollenspiel', '6 + 8 Karten'], js=JS_REKLA, lk=LK_REKLA, printopts='',
         data=dict(regeln=D.REKLA_REGELN, saetze=D.SAETZE, check=D.CHECKLISTE,
                   kunden=[dict(n=n, t=t, ic=ic) for n, t, ic in D.KUNDEN],
                   ereignisse=[dict(t=t, h=h, ic=ic) for t, h, ic in D.EREIGNISSE])),
    dict(datei='Wer-bin-ich_WiSo.html', titel='Wer bin ich? – Rollen in der Ausbildung', ico='🤔', acc='#2c5aa0', acc2='#20437a',
         sub='Stirnkarte mit Rolle (Ausbilder, Betriebsrat, IHK …) – mit Ja/Nein-Fragen erraten.',
         chips=['WiSo', 'Duales System', '12 Rollen'], js=JS_WER, lk=LK_WER, printopts='',
         data=dict(regeln=D.WER_REGELN, fragen=D.FRAGEN,
                   rollen=[dict(n=n, h=h, ic=ic) for n, h, ic in D.ROLLEN])),
]

for sp in SPIELE:
    sp['data']['ui'] = D.UI
    css = CSS.replace('__ACC__', sp['acc']).replace('__ACC2__', sp['acc2'])
    out = (TPL.replace('__CSS__', css).replace('__TITLE__', esc(sp['titel'])).replace('__ICO__', sp['ico'])
           .replace('__SUB__', esc(sp['sub'])).replace('__CHIPS__', ''.join('<span class="chip">%s</span>' % esc(c) for c in sp['chips']))
           .replace('__PRINTOPTS__', sp['printopts']).replace('__LK__', sp['lk']).replace('__GAME__', sp['datei'])
           .replace('__JS__', sp['js']).replace('__DATA__', json.dumps(sp['data'], ensure_ascii=False)))
    assert '__' not in out.replace('__tzBar', ''), [x for x in ['__CSS__', '__JS__', '__DATA__'] if x in out]
    open(os.path.join(OUT, sp['datei']), 'w', encoding='utf-8').write(out)
    print('gebaut:', sp['datei'], len(out) // 1024, 'KB')
