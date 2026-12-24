# -*- coding: utf-8 -*-
"""Digitale Arbeitsblätter (eine HTML-Datei je Termin, Sprachhilfe ES/PT/UK/AR/VI)."""
import json
from daten import LANGS, ANW
from papier import mische

VORLAGE = r"""<!DOCTYPE html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>__TITEL__</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#f4f6f9;color:#1b2428;font:18px/1.45 Arial,Helvetica,sans-serif}
header{background:#1f4e79;color:#fff;padding:14px 16px}header h1{margin:0;font-size:22px}header p{margin:2px 0 0;font-size:14px}
main{max-width:820px;margin:0 auto;padding:12px}section{background:#fff;border:1px solid #d5dbe3;border-radius:10px;padding:14px;margin:0 0 14px}
h2{font-size:19px;color:#1f4e79;margin:0 0 4px}.anw{margin:0 0 10px}.hilfe{color:#555;font-size:16px}
button,select,input,textarea{font:inherit}button{border:1px solid #1f4e79;background:#fff;color:#1f4e79;border-radius:8px;padding:8px 14px;cursor:pointer;min-height:44px}
button.an,button.haupt{background:#1f4e79;color:#fff}select,input,textarea{border:1px solid #9aa6b5;border-radius:6px;padding:6px;max-width:100%;min-height:42px;background:#fff;color:#1b2428}
textarea{width:100%}.z{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;padding:7px 0;border-bottom:1px solid #eee}
.ok{background:#ddf0e4}.no{background:#f8e1de}table{width:100%;border-collapse:collapse;font-size:16px}td{border:1px solid #d5dbe3;padding:6px}
#sprachen{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px}.erg{font-weight:bold;font-size:20px}
@media print{#sprachen,button{display:none}}
</style><link rel="stylesheet" href="ipad_touch.css"></head><body>
<header><h1>__TITEL__</h1><p>Englisch · English for Retail Sales · __LF__</p></header>
<main><div id="sprachen"></div><div id="inhalt"></div>
<section><button class="haupt" id="pruefen">Prüfen / Check</button> <button id="neu">Neu anfangen</button><p class="erg" id="ergebnis"></p></section></main>
<script>
const D=__DATEN__;
const KEY="eng2-"+D.id;let st={};try{st=JSON.parse(localStorage.getItem(KEY)||"{}")}catch(e){}
let lang=st.lang||"";
const $=(i)=>document.getElementById(i);
function el(t,a,...k){const n=document.createElement(t);for(const x in a||{}){if(x.startsWith("on"))n[x]=a[x];else n.setAttribute(x,a[x])}n.append(...k);return n}
function save(){try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}}
let pruef=[];
function anw(k){const w=el("div",{class:"anw"},D.anw[k][0]);if(lang){w.append(el("div",{class:"hilfe",dir:"auto"},D.anw[k][1+D.langs.findIndex(l=>l[0]===lang)]))}return w}
function sec(titel,k){const s=el("section",{},el("h2",{},titel));if(k)s.append(anw(k));$("inhalt").append(s);return s}
function wahl(id,opts,ok){const s=el("select",{"aria-label":"Antwort"},el("option",{value:""},"– ? –"),...opts.map(o=>el("option",{value:o},o)));s.value=st[id]||"";s.onchange=()=>{st[id]=s.value;s.className="";save()};pruef.push(()=>{const r=s.value===ok;s.className=r?"ok":"no";return r});return s}
function frei(id,zeilen){const t=el("textarea",{rows:zeilen,"aria-label":"Deine Antwort"});t.value=st[id]||"";t.oninput=()=>{st[id]=t.value;save()};return t}
function zeichne(){
  pruef=[];$("inhalt").innerHTML="";$("ergebnis").textContent="";
  const b=$("sprachen");b.innerHTML="";[["","Nur Deutsch"],...D.langs].forEach(([c,n])=>b.append(el("button",{class:c===lang?"an":"",onclick:()=>{lang=c;st.lang=c;save();zeichne()}},n)));
  const li=D.langs.findIndex(l=>l[0]===lang);
  if(D.voc){const s=sec("Words","voc");const t=el("table",{});D.voc.forEach(v=>{const tr=el("tr",{},el("td",{},v[0]),el("td",{},v[1]));if(li>=0)tr.append(el("td",{dir:"auto"},v[2+li]));t.append(tr)});s.append(t,el("p",{},D.merke))}
  if(D.match){const s=sec("1 · Match","match");D.match.forEach((m,i)=>s.append(el("div",{class:"z"},el("span",{},m[0]),wahl("m"+i,D.matchOpts,m[1]))))}
  if(D.gap){const s=sec("2 · Dialogue","gap");D.gap.forEach((g,i)=>{const[a,z]=g[1].split("___");s.append(el("p",{},el("b",{},g[0]+": "),a,wahl("g"+i,D.gapOpts,g[2]),z))})}
  if(D.lese){const s=sec("3 · "+D.lese[0],"read");s.append(el("p",{},D.lese[1]));D.lese[2].forEach((q,i)=>s.append(el("div",{class:"z"},el("span",{},q[0]),wahl("t"+i,["true","false"],q[1]?"true":"false"))));
    (D.fragen||[]).forEach((q,i)=>s.append(el("p",{},q[0]),frei("f"+i,2),el("details",{},el("summary",{},"Lösung"),q[1])))}
  if(D.order){const s=sec("4 · In order","order");const n=D.order.map((_,i)=>String(i+1));D.orderMix.forEach((q,i)=>s.append(el("div",{class:"z"},el("span",{},q),wahl("o"+i,n,String(D.order.indexOf(q)+1)))))}
  if(D.rollen){const s=sec("5 · Role play","role");D.rollen.forEach(r=>s.append(el("p",{},el("b",{},r[0]+": "),r[1])))}
  if(D.schreib){const s=sec("6 · Write","write");s.append(el("p",{},D.schreib),frei("w",7));s.append(el("p",{},el("b",{},"★★★ Profi: "),D.profi),frei("p",5))}
}
$("pruefen").onclick=()=>{const r=pruef.map(f=>f());const p=r.filter(Boolean).length;$("ergebnis").textContent=p+" von "+r.length+" richtig ("+Math.round(p/r.length*100)+" %)"};
$("neu").onclick=()=>{if(confirm("Alle Antworten löschen?")){st={lang};save();zeichne()}};
zeichne();
</script><script src="tafel_zoom.js"></script></body></html>
"""


def _seite(titel, lf, daten):
    daten.update(anw=ANW, langs=LANGS)
    js = json.dumps(daten, ensure_ascii=False).replace("</", "<\\/")
    return VORLAGE.replace("__TITEL__", titel).replace("__LF__", lf).replace("__DATEN__", js)


def modul(m):
    n = m["n"]
    return _seite(f"Termin {n}: {m['titel']}", m["lf"], dict(
        id=n, voc=m["voc"], merke=m["merke"], match=m["match"], matchOpts=mische([a for _, a in m["match"]], n),
        gap=m["gap"]["zeilen"], gapOpts=m["gap"]["woerter"], lese=m["lese"], order=m["order"], orderMix=mische(m["order"], n),
        rollen=m["rollen"], schreib=ANW["write"][0], profi=m["profi"]))


def uebung(k):
    voc_opts = mische([d for _, d in k["voc"]] + k["voc_extra"], "d")
    titel, text, tf, fragen = k["lese"]
    return _seite("Termin 19: Übungsklausur 3 (digital)", "Termin 13–18", dict(
        id=19, match=k["voc"], matchOpts=voc_opts, gap=k["gap"], gapOpts=mische([g[2] for g in k["gap"]] + [k["gap_extra"]], "g"),
        lese=[titel, text, tf], fragen=fragen, order=k["order"], orderMix=mische(k["order"], 19),
        schreib=k["write"]["situation"] + " (" + k["write"]["hilfen"] + ")", profi=k["profi"]["frage"]))
