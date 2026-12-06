# -*- coding: utf-8 -*-
"""Gemeinsame Vorlage (CSS + HTML-Gerüst) für Klassenspiele und Legespiele."""
import json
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
.pc .term{font-size:22pt;font-weight:800;hyphens:auto;overflow-wrap:anywhere}
.pcards.c3{grid-template-columns:1fr 1fr 1fr}
.pc.sm{min-height:4.25cm;padding:7px 9px}
.pc.sm .term{font-size:16pt}.pc.sm .u{font-size:10pt}.pc.sm .verb{font-size:10pt;margin-top:5px}
.pdom{display:grid;grid-template-columns:1fr 1fr;column-gap:8px}
.pc .u{font-size:12pt;color:#333}
.pc .lf{font-size:9pt;color:#666;text-align:left}
.pc .verb{margin-top:8px;font-size:12pt}
.pc .verb b{color:#9b1c1c}
.pc.k{border-left:10px solid #2f6fb3}.pc.e{border-left:10px solid #d9822b}
.pstone{display:flex;border:2px solid #000;border-radius:8px;margin:0 0 6px;min-height:3.4cm;break-inside:avoid;page-break-inside:avoid}
.pstone>div{flex:1;padding:8px 10px;display:flex;flex-direction:column;justify-content:center}
.pstone .e{flex:1.6 1 0;min-width:0;border-right:2px dashed #000;font-size:10.5pt}
.pstone .b{flex:1 1 0;min-width:0;text-align:center;font-size:14pt;font-weight:800;hyphens:auto;overflow-wrap:anywhere}
.pstone .u{font-size:9.5pt;font-weight:400}
.pbreak{break-before:page;page-break-before:always}
.pgap{margin-top:10px}
.psheet h2{margin:.2em 0;break-after:avoid;page-break-after:avoid}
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
const LANGS=__LANGS__;
const KEY='klassenspiele:lang';
const SPR=LANGS.map(l=>l[0]);
let lang=new URLSearchParams(location.search).get('lang')||(function(){try{return localStorage.getItem(KEY)}catch(e){return null}})()||'de';
if(SPR.indexOf(lang)<0)lang='de';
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


FLAG = {'de': '🇩🇪 Deutsch', 'es': '🇪🇸 ES', 'pt': '🇵🇹 PT', 'ru': '🇷🇺 RU', 'ti': '🇪🇷 TI', 'vi': '🇻🇳 VI', 'ar': '🇸🇦 AR', 'tr': '🇹🇷 TR', 'uk': '🇺🇦 UK'}
GRP = {'es': 'V26/1', 'pt': 'V26/1', 'ru': 'V26/1', 'ti': 'V26/1', 'vi': 'V26/2', 'ar': 'V26/2', 'tr': 'V26/2', 'uk': 'weitere'}


OHNE = {'ti'}  # Tigrinya wird nicht mehr gebraucht (Stand 12/2026)


def langs_js(codes):
    codes = [c for c in codes if c not in OHNE]
    return json.dumps([['de', FLAG['de'], '']] + [[c, FLAG[c], GRP[c]] for c in codes], ensure_ascii=False)
