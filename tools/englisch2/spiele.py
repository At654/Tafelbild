# -*- coding: utf-8 -*-
"""Baut 2 Live-Spiele und 2 Escape Rooms (HTML + Escape-Room-PDFs). Aufruf: python3 spiele.py <Arbeitsordner>"""
import json, sys
from pathlib import Path
from spiele_daten import SHOP, RACE, ESC
from daten import M, LANGS
from papier import *

ROOT = Path(__file__).resolve().parents[2]

LIVE = r"""<!DOCTYPE html>
<html lang="de"><head>
<script src="punkte_konto.js" data-pkk-live></script><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>__TITEL__</title>
<style>
*{box-sizing:border-box}[hidden]{display:none!important}body{margin:0;font:18px/1.4 Arial,Helvetica,sans-serif;background:#f4f6f9;color:#1b2428}
header{background:#1f4e79;color:#fff;padding:10px 16px;display:flex;gap:14px;flex-wrap:wrap;align-items:center}header h1{font-size:22px;margin:0;flex:1}
main{max-width:1100px;margin:0 auto;padding:16px}button,input,select{font:inherit}
button{border:2px solid #1f4e79;background:#fff;color:#1f4e79;border-radius:10px;padding:10px 18px;min-height:48px;cursor:pointer}button.haupt{background:#d9472b;border-color:#d9472b;color:#fff;font-weight:bold}
input{border:2px solid #9aa6b5;border-radius:8px;padding:10px;width:100%;margin:6px 0}.karte{background:#fff;border:1px solid #d5dbe3;border-radius:12px;padding:16px;margin:0 0 14px}
.frage{font-size:clamp(24px,3.4vw,42px);font-weight:bold;margin:0 0 6px}.hilfe{color:#555}.opt{display:block;width:100%;text-align:left;margin:8px 0;font-size:clamp(18px,2vw,26px)}
.opt.an{background:#1f4e79;color:#fff}.opt.ok{background:#237a4b;border-color:#237a4b;color:#fff}.opt.no{opacity:.45}
.zeile{display:flex;justify-content:space-between;gap:10px;padding:8px 12px;border-bottom:1px solid #e3e7ee;font-size:22px}
.bahn{position:relative;height:66px;background:#fff;border:1px solid #d5dbe3;border-radius:10px;margin:8px 0;overflow:hidden}
.bahn span{position:absolute;left:10px;top:6px;font-weight:bold}.lkw{position:absolute;bottom:4px;width:84px;transition:left .8s}
.chip{margin:4px;font-size:22px}.satz{min-height:64px;border:2px dashed #9aa6b5;border-radius:10px;padding:10px;font-size:22px;background:#fff}
canvas{max-width:100%;height:auto;background:#fff}
</style><link rel="stylesheet" href="ipad_touch.css"></head><body>
<header><h1>__TITEL__</h1><span id="info"></span></header><main id="app"></main>
<script src="qrlib.js"></script>
<script>window.LIVE_NS="__NS__";</script>
<script src="live_net.js"></script>
<script>
const D=__DATEN__;
const P=new URLSearchParams(location.search),CODE=(P.get("s")||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,4);
const app=document.getElementById("app"),info=document.getElementById("info");
const N=D.runden.length,FARBEN=["#d9472b","#1d5c70","#237a4b","#b07d00"],TEAMS=["Red","Blue","Green","Gold"];
function el(t,a,...k){const n=document.createElement(t);for(const x in a||{}){if(x.startsWith("on"))n[x]=a[x];else if(x==="style")n.style.cssText=a[x];else n.setAttribute(x,a[x])}n.append(...k.filter(k=>k!=null));return n}
function misch(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function lesen(k){try{return JSON.parse(sessionStorage.getItem(k))}catch(e){return null}}
function schreib(k,v){try{sessionStorage.setItem(k,JSON.stringify(v))}catch(e){}}
const clean=s=>String(s).replace(/[<>]/g,"").trim().slice(0,16);
function lkw(f){const d=el("div",{class:"lkw"});d.innerHTML='<svg viewBox="0 0 84 40" width="84" height="40" aria-hidden="true"><rect x="2" y="6" width="50" height="24" rx="3" fill="'+f+'"/><path d="M54 14h16l10 10v6H54z" fill="'+f+'"/><circle cx="18" cy="32" r="6" fill="#222"/><circle cx="66" cy="32" r="6" fill="#222"/></svg>';return d}

/* ---------------- Tafel ---------------- */
function tafel(){
  const KEY="__NS__-tafel";
  let T=lesen(KEY)||{code:Array.from({length:4},()=>"ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.floor(Math.random()*32)]).join(""),rid:LiveNet.rnd(6),ph:"lobby",i:0,sp:{},ant:{},opts:[],rest:0,nt:2};
  let net,auf=0;
  const save=()=>schreib(KEY,T);
  const link=()=>location.origin+location.pathname+"?s="+T.code+(window.PKK?PKK.q():"")+(LiveNet.broker?"&broker="+encodeURIComponent(LiveNet.broker):"");
  function punkte(){const t=[0,0,0,0];for(const p of Object.values(T.sp))t[p.team]+=p.score;return t}
  function pub(){const r=D.runden[T.i];net.pub(T.code+"/st",{rid:T.rid,ph:T.ph,i:T.i,opts:T.opts,hilfe:r.hilfe,frage:r.frage,cor:T.ph==="rev"?r.ok:null,
    sp:Object.fromEntries(Object.entries(T.sp).map(([k,v])=>[k,{team:v.team,score:v.score}])),da:Object.keys(T.ant)},true)}
  function frage(i){const r=D.runden[i];T.i=i;T.ph="q";T.ant={};T.rest=D.sek;T.opts=D.art==="wahl"?misch(r.opts):misch(r.ok.split(" "));if(D.art!=="wahl"&&T.opts.join(" ")===r.ok)T.opts.reverse();save();pub();zeige()}
  function aufloesen(){const r=D.runden[T.i];T.ph="rev";const tz=[0,0,0,0],tn=[0,0,0,0];
    for(const[pid,p]of Object.entries(T.sp)){const a=T.ant[pid];tn[p.team]++;if(a&&a.v===r.ok){const g=D.art==="wahl"?100+Math.round(a.rest*4):1;p.score+=g;tz[p.team]++}}
    if(D.art!=="wahl")T.weg=(T.weg||[0,0,0,0]).map((w,t)=>w+(tn[t]?tz[t]/tn[t]:0));save();pub();zeige()}
  function weiter(){if(T.i+1<N)frage(T.i+1);else{T.ph="end";save();pub();zeige()}}
  function neu(){if(!confirm("Neues Spiel starten? Alle Punkte werden gelöscht."))return;try{sessionStorage.removeItem(KEY)}catch(e){}location.reload()}
  function rang(n){return el("div",{class:"karte"},...Object.values(T.sp).sort((a,b)=>b.score-a.score).slice(0,n).map((p,i)=>el("div",{class:"zeile"},el("span",{},(i+1)+". "+p.name),el("b",{},p.score+(D.art==="wahl"?" €":" ✓")))))}
  function strecke(){const w=T.weg||[0,0,0,0];return el("div",{},...TEAMS.slice(0,T.nt).map((n,t)=>{const d=lkw(FARBEN[t]);d.style.left="calc("+Math.min(1,w[t]/(N*.75))+" * (100% - 90px))";return el("div",{class:"bahn"},el("span",{style:"color:"+FARBEN[t]},n+" team · "+Object.values(T.sp).filter(p=>p.team===t).map(p=>p.name).join(", ")),d)}))}
  function zeige(){
    app.innerHTML="";const anz=Object.keys(T.sp).length;info.textContent="Code "+T.code+" · "+anz+" Handys";
    if(T.ph==="lobby"){const c=el("canvas",{width:420,height:420});const k=el("div",{class:"karte",style:"text-align:center"},el("p",{class:"frage"},"Scan and join!"),c,el("p",{},link()),el("p",{},Object.values(T.sp).map(p=>p.name).join(" · ")));
      if(D.art!=="wahl"){const s=el("select",{onchange:e=>{T.nt=+e.target.value;Object.values(T.sp).forEach((p,i)=>p.team=i%T.nt);save();pub();zeige()}},...[2,3,4].map(n=>el("option",{value:n},n+" Teams")));s.value=T.nt;k.append(s," ")}
      k.append(el("button",{class:"haupt",onclick:()=>frage(0)},"Spiel starten"));app.append(k);
      const q=new QRLib.QRCode(-1,QRLib.ECL.M);q.addData(link());q.make();const x=c.getContext("2d"),m=q.getModuleCount(),z=Math.floor(420/(m+4)),o=(420-z*m)/2;x.fillStyle="#fff";x.fillRect(0,0,420,420);x.fillStyle="#000";for(let a=0;a<m;a++)for(let b=0;b<m;b++)if(q.isDark(a,b))x.fillRect(o+b*z,o+a*z,z,z);return}
    if(T.ph==="end"){app.append(el("p",{class:"frage"},D.art==="wahl"?"🏆 Shop bosses":"🏁 Delivery finished"));
      if(D.art!=="wahl"){app.append(strecke());const w=T.weg||[0,0,0,0],best=Math.max(...w.slice(0,T.nt));app.append(el("p",{class:"frage"},"Winner: "+TEAMS.filter((n,t)=>t<T.nt&&w[t]===best).join(" & ")+" team"))}
      app.append(rang(D.art==="wahl"?8:5),el("button",{onclick:neu},"Neues Spiel"));return}
    const r=D.runden[T.i];
    const k=el("div",{class:"karte"},el("div",{},"Round "+(T.i+1)+" / "+N+" · ",el("b",{id:"uhr"},T.ph==="q"?T.rest+" s":""),"  ·  "+Object.keys(T.ant).length+" / "+anz+" answers"),
      el("p",{class:"frage"},D.art==="wahl"?r.frage:"Build the sentence!"),el("p",{class:"hilfe"},r.hilfe));
    if(D.art==="wahl")T.opts.forEach(o=>k.append(el("div",{class:"opt "+(T.ph==="rev"?(o===r.ok?"ok":"no"):""),style:"border:2px solid #1f4e79;border-radius:10px;padding:10px"},o)));
    else k.append(el("p",{style:"font-size:26px"},T.ph==="rev"?"✔ "+r.ok:T.opts.join("  |  ")));
    app.append(k);
    if(D.art!=="wahl")app.append(strecke());else if(T.ph==="rev")app.append(rang(5));
    app.append(el("button",{class:"haupt",onclick:T.ph==="q"?aufloesen:weiter},T.ph==="q"?"Auflösen":(T.i+1<N?"Weiter":"Ergebnis"))," ",el("button",{onclick:neu},"Neu"));
  }
  net=new LiveNet.Net((t,m)=>{if(t!==T.code+"/in"||!m||typeof m.pid!=="string")return;const pid=m.pid.slice(0,12);
    if(m.t==="hi"&&!T.sp[pid]&&Object.keys(T.sp).length<40){const nr=Object.keys(T.sp).length;T.sp[pid]={name:clean(m.name)||"?",team:nr%T.nt,score:0};save();pub();zeige()}
    if(m.t==="a"&&T.ph==="q"&&m.i===T.i&&T.sp[pid]&&!T.ant[pid]&&typeof m.v==="string"){T.ant[pid]={v:m.v.slice(0,120),rest:T.rest};save();pub();zeige();if(Object.keys(T.ant).length===Object.keys(T.sp).length)aufloesen()}},
    ()=>{});
  net.sub(T.code+"/in");setInterval(pub,3000);
  setInterval(()=>{if(T.ph!=="q")return;T.rest--;const u=document.getElementById("uhr");if(u)u.textContent=Math.max(0,T.rest)+" s";if(T.rest<=0)aufloesen()},1000);
  zeige();
}

/* ---------------- Handy ---------------- */
function handy(){
  const KEY="__NS__-"+CODE+(P.get("t")||"");
  const ich=lesen(KEY)||{pid:LiveNet.rnd(9),name:"",ant:{},rid:""};
  let st=null,sig="",bau=[];
  const net=new LiveNet.Net((t,m)=>{if(t===CODE+"/st"){st=m;zeige()}},()=>{});
  net.sub(CODE+"/st");
  const hi=()=>{if(ich.name)net.pub(CODE+"/in",{t:"hi",pid:ich.pid,name:ich.name})};
  function sende(v){ich.ant[st.i]=v;schreib(KEY,ich);net.pub(CODE+"/in",{t:"a",pid:ich.pid,i:st.i,v});sig="";zeige()}
  setInterval(()=>{if(!ich.name)return;if(!st||!st.sp[ich.pid])hi();else if(st.ph==="q"&&ich.ant[st.i]!=null&&!st.da.includes(ich.pid))net.pub(CODE+"/in",{t:"a",pid:ich.pid,i:st.i,v:ich.ant[st.i]})},2500);
  function zeige(){
    if(!ich.name){if(sig==="name")return;sig="name";app.innerHTML="";const f=el("input",{placeholder:"Nickname (not your real name)",maxlength:16});
      app.append(el("div",{class:"karte"},el("p",{},"Your nickname:"),f,el("button",{class:"haupt",onclick:()=>{if(clean(f.value)){ich.name=clean(f.value);schreib(KEY,ich);hi();sig="";zeige()}}},"Join")));return}
    if(st&&ich.rid!==st.rid){ich.rid=st.rid;ich.ant={};schreib(KEY,ich)}
    const me=st&&st.sp[ich.pid];
    const s=!me?"warte":[st.ph,st.i,ich.ant[st.i]!=null].join();
    if(s===sig)return;sig=s;bau=[];app.innerHTML="";
    if(!me){app.append(el("div",{class:"karte"},"Connecting …"));return}
    info.textContent=ich.name+(D.art==="wahl"?" · "+me.score+" €":" · "+TEAMS[me.team]+" team");
    if(st.ph==="lobby"){app.append(el("div",{class:"karte"},"You are in! Look at the board."));return}
    if(window.PKK)for(const k in ich.ant){const i=+k;if(i<st.i||st.ph!=="q")PKK.urteil("q"+i,ich.ant[k]===D.runden[i].ok?1:0)}
    if(st.ph==="end"){if(window.PKK){for(let i=0;i<N;i++)PKK.urteil("q"+i,ich.ant[i]===D.runden[i].ok?1:0);PKK.fertig(N)}
      const r=D.runden.filter((x,i)=>ich.ant[i]===x.ok).length;app.append(el("div",{class:"karte"},el("p",{class:"frage"},"Finished!"),r+" of "+N+" correct"));return}
    const fertig=ich.ant[st.i]!=null,k=el("div",{class:"karte"},el("p",{},"Round "+(st.i+1)+" / "+N));
    if(st.ph==="rev"){const ok=ich.ant[st.i]===st.cor;k.append(el("p",{class:"frage"},ok?"✔ Correct!":"✘ Not quite"),el("p",{},"Right: "+st.cor))}
    else if(fertig)k.append(el("p",{class:"frage"},"Sent!"),el("p",{},"Wait for the others."));
    else if(D.art==="wahl"){k.append(el("p",{},el("b",{},st.frage)),el("p",{class:"hilfe"},st.hilfe));st.opts.forEach(o=>k.append(el("button",{class:"opt",onclick:()=>sende(o)},o)))}
    else{k.append(el("p",{class:"hilfe"},st.hilfe));const satz=el("div",{class:"satz"}),chips=el("div",{});
      const mal=()=>{satz.textContent=bau.map(i=>st.opts[i]).join(" ");chips.innerHTML="";st.opts.forEach((w,i)=>{if(!bau.includes(i))chips.append(el("button",{class:"chip",onclick:()=>{bau.push(i);mal()}},w))})};
      mal();k.append(satz,chips,el("button",{onclick:()=>{bau.pop();mal()}},"← Back")," ",el("button",{class:"haupt",onclick:()=>{if(bau.length===st.opts.length)sende(satz.textContent)}},"Send"))}
    app.append(k);
  }
  zeige();
}
if(CODE)handy();else tafel();
</script><script src="tafel_zoom.js"></script></body></html>
"""

ESCAPE = r"""<!DOCTYPE html>
<html lang="de"><head>
<script src="punkte_konto.js"></script><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>__TITEL__</title>
<style>
*{box-sizing:border-box}[hidden]{display:none!important}body{margin:0;font:18px/1.45 Arial,Helvetica,sans-serif;background:#f4f6f9;color:#1b2428}
header{background:#1f4e79;color:#fff;padding:12px 16px;display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap}header h1{font-size:21px;margin:0}
main{max-width:820px;margin:0 auto;padding:12px}section{background:#fff;border:1px solid #d5dbe3;border-radius:10px;padding:14px;margin:0 0 14px}
button,input{font:inherit}button{border:2px solid #1f4e79;background:#fff;color:#1f4e79;border-radius:8px;padding:8px 14px;min-height:46px;cursor:pointer}button.an,button.haupt{background:#1f4e79;color:#fff}
.opt{display:block;width:100%;text-align:left;margin:6px 0}.opt.ok{background:#237a4b;border-color:#237a4b;color:#fff}.opt.no{background:#f8e1de;border-color:#b3261e}
input{border:2px solid #9aa6b5;border-radius:8px;padding:8px;text-transform:uppercase;width:9em}.zu{opacity:.5}.wort{font-size:30px;font-weight:bold;letter-spacing:.3em;color:#237a4b}
table{border-collapse:collapse;width:100%;font-size:16px}td{border:1px solid #d5dbe3;padding:5px}#sprachen{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}
</style><link rel="stylesheet" href="ipad_touch.css"></head><body>
<header><h1>__TITEL__</h1><b id="uhr">30:00</b></header><main><div id="sprachen"></div><div id="app"></div></main>
<script>
const D=__DATEN__;
const KEY="__KEY__";let S;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!S||!S.seed)S={seed:Math.random(),start:0,off:0,ok:{},lang:"",frei:false,strafe:0};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const app=document.getElementById("app");
function el(t,a,...k){const n=document.createElement(t);for(const x in a||{}){if(x.startsWith("on"))n[x]=a[x];else n.setAttribute(x,a[x])}n.append(...k.filter(k=>k!=null));return n}
function misch(a,s){a=a.slice();let x=Math.floor(S.seed*1e6)+s*97;for(let i=a.length-1;i>0;i--){x=(x*9301+49297)%233280;const j=x%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
const offen=()=>{let n=0;while(n<D.st.length&&D.st[n].q.every((_,j)=>S.ok[n+"_"+j]))n++;return n};
function zeit(){const u=document.getElementById("uhr");if(!S.start){u.textContent="30:00";return}const r=1800-Math.floor(((S.off||Date.now())-S.start)/1000)-S.strafe;const a=Math.abs(r);u.textContent=(r<0?"+":"")+Math.floor(a/60)+":"+String(a%60).padStart(2,"0")}
function zeige(){
  const sp=document.getElementById("sprachen");sp.innerHTML="";[["","Deutsch"],...D.langs].forEach(([c,n])=>sp.append(el("button",{class:c===S.lang?"an":"",onclick:()=>{S.lang=c;save();zeige()}},n)));
  app.innerHTML="";const li=D.langs.findIndex(l=>l[0]===S.lang),n=offen();
  if(!S.start){app.append(el("section",{},el("p",{},D.start),el("p",{},"Du hast 30 Minuten. Eine falsche Antwort kostet 30 Sekunden. Allein oder zu zweit."),el("button",{class:"haupt",onclick:()=>{S.start=Date.now();save();zeige()}},"Start")));zeit();return}
  D.st.forEach((st,i)=>{
    const s=el("section",{},el("h2",{},(i<n?"🔓 ":"🔒 ")+(i+1)+" · "+st.t));app.append(s);
    if(i>n){s.className="zu";return}
    if(i<n){s.append(el("p",{},"Code word: ",el("span",{class:"wort"},st.w)));return}
    s.append(el("p",{},st.story));
    const hilfe=el("details",{},el("summary",{},"Wörterhilfe"));const t=el("table",{});D.voc[i].forEach(v=>t.append(el("tr",{},el("td",{},v[0]),el("td",{},v[1]),li>=0?el("td",{dir:"auto"},v[2+li]):null)));hilfe.append(t);s.append(hilfe);
    st.q.forEach((q,j)=>{const id=i+"_"+j;s.append(el("p",{},el("b",{},(j+1)+". "+q[0])));
      misch([1,2,3],i*4+j).forEach(k=>{const b=el("button",{class:"opt"+(S.ok[id]&&k===1?" ok":"")},q[k]);
        b.onclick=()=>{if(S.ok[id])return;if(window.PKK)PKK.urteil(id,k===1?1:0);if(k===1){S.ok[id]=1;save();if(st.q.every((_,x)=>S.ok[i+"_"+x]))zeige();else{b.classList.add("ok");s.querySelector(".stand").textContent=stand(i)}}else{b.classList.add("no");b.disabled=true;S.strafe+=30;save()}};s.append(b)})});
    const stand=i=>"Code word: "+D.st[i].q.map((_,x)=>S.ok[i+"_"+x]?D.st[i].w[x]:"_").join(" ");s.append(el("p",{class:"stand wort"},stand(i)));
  });
  if(n===D.st.length){
    if(!S.frei){const f=D.st.map((_,i)=>el("input",{maxlength:4,"aria-label":"Code word "+(i+1),placeholder:"Word "+(i+1)}));const m=el("p",{});
      app.append(el("section",{},el("h2",{},"Final lock"),el("p",{},"Type the four code words in the right order."),...f,el("button",{class:"haupt",onclick:()=>{if(f.every((x,i)=>x.value.trim().toUpperCase()===D.st[i].w)){S.frei=true;S.off=Date.now();save();zeige()}else m.textContent="Not yet. Check your words."}},"Open"),m))}
    else{if(window.PKK)PKK.fertig(D.st.length*4);app.append(el("section",{},el("h2",{},"🎉 "+D.ende),el("p",{},"Zeit: "+Math.floor(((S.off-S.start)/1000+S.strafe)/60)+" Minuten. Zeige diesen Bildschirm deiner Lehrerin.")))}
  }
  app.append(el("button",{onclick:()=>{if(confirm("Neu anfangen?")){localStorage.removeItem(KEY);if(window.PKK)PKK.neu();location.reload()}}},"Neu anfangen"));zeit();
}
setInterval(zeit,1000);zeige();
</script><script src="tafel_zoom.js"></script></body></html>
"""

LIVE_SPIELE = [
    ("Englisch_Live-Quiz_Shop_Boss.html", "Shop Boss – Live-Spiel", "engboss1",
     dict(art="wahl", sek=30, runden=[dict(frage=q, ok=a, opts=[a, b, c], hilfe=h) for q, a, b, c, h in SHOP])),
    ("Englisch_Team_Spiel_Delivery_Race.html", "Delivery Race – Team-Spiel", "engrace1",
     dict(art="satz", sek=60, runden=[dict(frage="", ok=s, hilfe=h) for s, h in RACE])),
]


def datei_escape(e):
    return f"Englisch_Escape_Room_{e['nr']}_{e['titel'].replace(' ', '_')}.html"


def voc_fuer(e, i):
    termine = {1: [13, 14, 15, 15], 2: [16, 17, 18, 18]}[e["nr"]]
    return next(m for m in M if m["n"] == termine[i])["voc"]


def escape_html(e):
    d = dict(start=e["start"], ende=e["ende"], langs=LANGS, voc=[voc_fuer(e, i) for i in range(4)],
             st=[dict(t=t, story=s, w=w, q=q) for t, s, w, q in e["stationen"]])
    js = json.dumps(d, ensure_ascii=False).replace("</", "<\\/")
    return (ESCAPE.replace("__TITEL__", f"Escape Room: {e['titel']}").replace("__KEY__", f"eng-escape-{e['nr']}")
            .replace("__DATEN__", js))


def escape_pdf(e, tmp):
    d = doc(fuss=f"Englisch · Escape Room {e['nr']}")
    kopf_blatt(d, e["titel"], f"Passt zu: {e['termine']} · allein oder zu zweit · 30 Minuten", f"Escape Room {e['nr']}")
    kasten(d, "Die Lage", [e["start"], "Kreuze die richtige Antwort an. Die 4 Buchstaben der richtigen Antworten ergeben das Code-Wort der Station."])
    loesung = []
    for i, (titel, story, wort, fragen) in enumerate(e["stationen"]):
        aufgabe(d, f"Station {i+1} · {titel}", story)
        zeilen = [["Question", "Answers"]]
        pos = []
        for j, q in enumerate(fragen):
            r = random.Random(f"{e['nr']}{i}{j}")
            antw = r.sample(q[1:], 3)
            falsch = r.sample([c for c in "BFGIKMNORSTUV" if c != wort[j]], 2)
            buchst = [wort[j] if a == q[1] else falsch.pop() for a in antw]
            zeilen.append([q[0], "\n".join(f"☐ {a}  ({b})" for a, b in zip(antw, buchst))])
            pos.append(f"{j+1}: {q[1]} ({wort[j]})")
        tabelle(d, zeilen, [84, 90], groesse=10)
        absatz(d, "Code word:   ___   ___   ___   ___", fett=True, groesse=12, vor=4)
        loesung.append(f"Station {i+1} – {wort} · " + " · ".join(pos))
    kasten(d, "Final lock", ["Schreibe die 4 Code-Wörter der Reihe nach: ______  ______  ______  ______", "Zeige sie der Lehrkraft: Dann geht die Tür auf."])
    pdf(d, ROOT / datei_escape(e).replace(".html", ".pdf"), tmp)
    d = doc()
    absatz(d, f"Escape Room {e['nr']} · {e['titel']} – Lösungen", fett=True, groesse=14, farbe=BLAU, nach=8)
    for z in loesung:
        absatz(d, z, nach=8)
    absatz(d, "Schluss: " + e["ende"])
    pdf(d, ROOT / datei_escape(e).replace(".html", "_Loesungen.pdf"), tmp)


if __name__ == "__main__":
    import random
    tmp = Path(sys.argv[1])
    for datei, titel, ns, daten in LIVE_SPIELE:
        js = json.dumps(daten, ensure_ascii=False).replace("</", "<\\/")
        (ROOT / datei).write_text(LIVE.replace("__TITEL__", titel).replace("__NS__", ns).replace("__DATEN__", js), encoding="utf-8")
    for e in ESC:
        (ROOT / datei_escape(e)).write_text(escape_html(e), encoding="utf-8")
        escape_pdf(e, tmp)
    print("fertig")
