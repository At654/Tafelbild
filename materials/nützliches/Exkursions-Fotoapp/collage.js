// ===== Collage-Editor fürs Smartboard (nur Lehrermodus, wird erst beim Öffnen von index.html nachgeladen) =====
// Nutzt aus index.html: me, cfg, DATA, sb, teacher, toast, esc, $, lk_, safe, loadCfg, playShow, shows (let), ANON (let)
(function(){
if(window.COL) return;
const W=1600, M=30, G=20, FS=24, LH=30;                 // Brettbreite, Rand, Abstand, Schrift/Zeilenhöhe der Bildunterschrift
const COLORS=["#1d4ed8","#15803d","#b91c1c","#d97706","#7c3aed","#111827"];
const BGS=["","#fef08a","#ffffff","#bfdbfe"];
let col=null, sel=null, S=1, zf=1, zc=1, hist=[], drag=null, pres=false, trayF="", saveT=0;
const IMG=new Map(), IMGS=new Map();
const uid=()=>Math.random().toString(36).slice(2,9);
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const get=id=>col.items.find(i=>i.id===id);
const post=id=>DATA.posts.find(p=>p.id==id);
const POS=()=>DATA.posts.filter(p=>p.freigegeben!==false);
const KEY=()=>"fotoapp_collage_"+me.code;
const newCol=()=>({v:1,titel:"",items:[],caps:true,likes:false,anon:false,snap:true});

// ---------- Styles ----------
const css=document.createElement("style");
css.textContent=`
#col{display:flex;flex-direction:column;overflow:hidden;background:#cbd5e1;z-index:16}
#col .bar{position:static;flex:0 0 auto;gap:5px}
#col .bar button.on{background:#fff;color:#1d4ed8}
#col .bar .sp{flex:0 0 10px}
#cmain{flex:1;display:flex;min-height:0}
#ctray{flex:0 0 150px;overflow:auto;background:#f8fafc;padding:8px;border-right:1px solid #94a3b8}
#ctray .tt{position:relative;margin:6px 0;cursor:pointer;border-radius:8px;overflow:hidden;background:#fff;box-shadow:0 1px 3px #0003}
#ctray .tt img{width:100%;aspect-ratio:4/3;object-fit:cover;display:block}
#ctray .tt small{display:block;padding:2px 6px;font-size:12px}
#ctray .tt.u{opacity:.45}
#ctray .tt.u::after{content:"✓";position:absolute;top:4px;right:6px;color:#15803d;font-weight:700;font-size:18px;background:#fff;border-radius:50%;width:24px;height:24px;line-height:24px;text-align:center}
#ctray button,#ctray select{width:100%;margin:4px 0;padding:8px;font-size:14px;border-radius:8px}
#cscroll{flex:1;overflow:auto;-webkit-overflow-scrolling:touch}
#cbw{margin:12px auto;position:relative}
#cbd{position:absolute;left:0;top:0;width:${W}px;background:#fff;transform-origin:0 0;box-shadow:0 2px 12px #0005;overflow:hidden}
.ci{position:absolute;box-sizing:border-box;touch-action:none;user-select:none;-webkit-user-select:none;cursor:move}
.ci.f{background:#e5e7eb;box-shadow:0 2px 6px #0005}
.ci.f canvas{width:100%;height:100%;display:block;pointer-events:none}
.ci .cc{position:absolute;left:0;right:0;bottom:0;background:#000a;color:#fff;font-size:${FS}px;line-height:${LH}px;padding:6px 8px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;pointer-events:none}
.ci .cl{position:absolute;top:8px;right:8px;background:#fffe;border-radius:12px;padding:2px 10px;font:bold 22px/30px system-ui,sans-serif;pointer-events:none}
.ci .cr{position:absolute;top:8px;left:8px;background:#f59e0b;color:#fff;border-radius:50%;width:44px;height:44px;font:bold 26px/44px system-ui,sans-serif;text-align:center;pointer-events:none}
.ci.x{padding:8px 10px;line-height:1.25;white-space:pre-wrap;overflow:hidden;word-break:break-word}
.ci.b{border:4px solid;border-radius:12px}
.ci .bt{position:absolute;left:-4px;top:-4px;right:-4px;height:46px;color:#fff;font:bold 28px/46px system-ui,sans-serif;padding:0 14px;overflow:hidden;white-space:nowrap;border-radius:10px 10px 0 0;pointer-events:none}
.ci.s{display:flex;align-items:center;justify-content:center;line-height:1}
.ci.sel{outline:4px solid #f59e0b;outline-offset:2px}
.ci .rh{position:absolute;right:6px;bottom:6px;width:38px;height:38px;border-radius:50%;background:#f59e0b;border:3px solid #fff;cursor:nwse-resize;touch-action:none;z-index:5}
.ci:not(.sel) .rh{display:none}
#csvg{position:absolute;left:0;top:0;pointer-events:none;z-index:100000;overflow:visible}
#csvg .hit{pointer-events:stroke;touch-action:none;cursor:move}
#csvg .ph{pointer-events:all;touch-action:none;fill:#f59e0b;stroke:#fff;stroke-width:3;cursor:crosshair}
#csel{position:fixed;bottom:14px;left:50%;transform:translateX(-50%);display:none;gap:8px;background:#111d;padding:8px;border-radius:14px;z-index:6;flex-wrap:wrap;max-width:96vw;justify-content:center;align-items:center}
#csel button{background:#fff;border:0;border-radius:10px;padding:10px 14px;font-size:16px}
#csel small{color:#fff}
.cdot{display:inline-block;width:32px;height:32px;border-radius:50%;border:3px solid #fff;cursor:pointer}
#cexit{display:none;position:fixed;top:8px;right:8px;z-index:7;background:#0009;color:#fff;border:0;border-radius:10px;padding:10px 14px;font-size:16px}
#col.pres #cexit{display:block}
#col.pres #cbar,#col.pres #ctray,#col.pres #csel{display:none!important}
#col.pres .ci{cursor:zoom-in}#col.pres .ci.sel{outline:none}
.cdlg{position:fixed;inset:0;background:#0007;z-index:40;display:flex;align-items:center;justify-content:center;padding:12px}
.cdb{background:#fff;border-radius:14px;padding:14px;width:min(520px,100%);max-height:96vh;overflow:auto}
.cdb.wide{width:min(1060px,100%)}.cdb .row{margin:4px 0}.cdb button.b{padding:10px 8px;font-size:15px}
#est{position:relative;margin:8px auto;overflow:hidden;touch-action:none;background:#000}
#ecv{display:block;pointer-events:none}
#ecr{position:absolute;border:2px solid #fff;box-shadow:0 0 0 9999px #0008;cursor:move}
#ecr i{position:absolute;width:34px;height:34px;background:#f59e0b;border:3px solid #fff;border-radius:50%;touch-action:none}
#ecr i[data-k=nw]{left:-17px;top:-17px}#ecr i[data-k=ne]{right:-17px;top:-17px}#ecr i[data-k=sw]{left:-17px;bottom:-17px}#ecr i[data-k=se]{right:-17px;bottom:-17px}
.ptmp{position:absolute;border:2px dashed #f59e0b;background:#f59e0b55;pointer-events:none}
#cpr{display:none}
@media print{body.pc>*:not(#cpr){display:none!important}body.pc #cpr{display:block}#cpr img{display:block;margin:0 auto;max-width:100%;max-height:188mm}}
`;
document.head.appendChild(css);

// ---------- Zustand ----------
function loadDraft(){try{const d=JSON.parse(localStorage.getItem(KEY())||"null");if(d&&Array.isArray(d.items))return {...newCol(),...d}}catch(e){}return newCol()}
function persist(){clearTimeout(saveT);saveT=setTimeout(()=>{try{localStorage.setItem(KEY(),JSON.stringify(col))}catch(e){toast("Entwurf konnte nicht gespeichert werden")}},300)}
function pushHist(){hist.push(JSON.stringify(col));if(hist.length>40)hist.shift()}
function undo(){if(!hist.length)return toast("Nichts zum Rückgängigmachen");col=JSON.parse(hist.pop());ANON=!!col.anon;sel=null;full();persist()}

// ---------- Bilder ----------
function getImg(url){
  if(IMG.has(url)) return IMG.get(url);
  const p=new Promise(async res=>{
    let src=url;
    try{const r=await fetch(url,{mode:"cors"});if(r.ok)src=URL.createObjectURL(await r.blob())}catch(e){}
    const im=new Image();im.onload=()=>{IMGS.set(url,im);res(im)};im.onerror=()=>res(null);im.src=src;
  });
  IMG.set(url,p);return p;
}
const cropOf=it=>it.crop||{x:0,y:0,w:1,h:1};
function ar(it){
  const im=IMGS.get(it.src),c=cropOf(it),nw=im?im.naturalWidth:(it.nw||4),nh=im?im.naturalHeight:(it.nh||3);
  return (c.w*nw)/(c.h*nh);
}
function drawPhoto(ctx,im,it,x,y,w,h){
  if(!im){ctx.fillStyle="#d1d5db";ctx.fillRect(x,y,w,h);return}
  const c=cropOf(it),nw=im.naturalWidth,nh=im.naturalHeight;
  ctx.drawImage(im,c.x*nw,c.y*nh,c.w*nw,c.h*nh,x,y,w,h);
  for(const r of it.pix||[]){   // Verpixeln: Fläche auf 6 Blöcke herunterrechnen und grob wieder aufziehen
    const ax=Math.max(r.x,c.x),ay=Math.max(r.y,c.y),bx=Math.min(r.x+r.w,c.x+c.w),by=Math.min(r.y+r.h,c.y+c.h);
    if(bx<=ax||by<=ay) continue;
    const rsx=ax*nw,rsy=ay*nh,rsw=(bx-ax)*nw,rsh=(by-ay)*nh;
    const dx=x+(ax-c.x)/c.w*w,dy=y+(ay-c.y)/c.h*h,dw=(bx-ax)/c.w*w,dh=(by-ay)/c.h*h;
    const n=6,tw=rsw>=rsh?n:Math.max(2,Math.round(n*rsw/rsh)),th=rsh>=rsw?n:Math.max(2,Math.round(n*rsh/rsw));
    const t=document.createElement("canvas");t.width=tw;t.height=th;
    const tc=t.getContext("2d");tc.imageSmoothingQuality="high";tc.drawImage(im,rsx,rsy,rsw,rsh,0,0,tw,th);
    const old=ctx.imageSmoothingEnabled;ctx.imageSmoothingEnabled=false;ctx.drawImage(t,0,0,tw,th,dx,dy,dw,dh);ctx.imageSmoothingEnabled=old;
  }
}
function paintEl(it){
  const el=document.querySelector(`#cbd [data-id="${it.id}"] canvas`);if(!el)return;
  const w=clamp(Math.round(it.w*S*(devicePixelRatio||1)),40,1400),h=Math.max(30,Math.round(w*it.h/it.w));
  el.width=w;el.height=h;drawPhoto(el.getContext("2d"),IMGS.get(it.src),it,0,0,w,h);
}

// ---------- Hilfen für Beschriftung / Titel ----------
function capText(it){
  if(!col.caps) return "";
  const p=post(it.pid)||{},t=it.cap!=null?it.cap:(p.text||""),a=col.anon?"":(p.autor||"");
  return a&&t?a+": "+t:(a||t);
}
const btitle=it=>col.anon&&it.s?"Gruppe "+it.s:it.text;
function boardH(){let b=900;for(const it of col.items){const y=it.t==="a"?Math.max(it.y1,it.y2):it.y+it.h;b=Math.max(b,y+40)}return Math.ceil(b)}
function readOrder(){   // Leseordnung: Zeile für Zeile, von links nach rechts
  const ph=col.items.filter(i=>i.t==="f").sort((a,b)=>a.y-b.y),rows=[];
  for(const it of ph){const r=rows.find(r=>Math.abs(r.y-it.y)<it.h*.5);if(r)r.l.push(it);else rows.push({y:it.y,l:[it]})}
  return rows.flatMap(r=>r.l.sort((a,b)=>a.x-b.x));
}
function vis(){const sc=$("#cscroll");return{x:Math.round(Math.max(0,(sc.scrollLeft)/S)+120),y:Math.round(Math.max(0,sc.scrollTop/S)+80)}}

// ---------- Oberfläche ----------
function init(){
  if(!me||!teacher) return toast("Bitte zuerst den Lehrermodus (🔑) einschalten");
  col=loadDraft();sel=null;hist=[];pres=false;zf=1;trayF="";ANON=!!col.anon;
  zc=Math.max(1,...col.items.map(i=>i.z||0))+1;
  $("#col")?.remove();
  const d=document.createElement("div");d.id="col";d.className="ov";
  d.innerHTML=`<div class="bar" id="cbar"></div><div id="cmain"><div id="ctray"></div><div id="cscroll"><div id="cbw"><div id="cbd"></div></div></div></div><div id="csel"></div><button id="cexit" onclick="COL.pres(false)">✕ Bearbeiten</button>`;
  document.body.appendChild(d);
  const bd=$("#cbd");bd.addEventListener("pointerdown",down);bd.addEventListener("dblclick",e=>{const el=e.target.closest("[data-id]");if(el&&!pres){setSel(el.dataset.id);const it=get(el.dataset.id);it.t==="f"?cap():it.t==="s"||it.t==="a"||cap()}});
  full();
  if(!col.items.length) toast("Tippe links auf Fotos, um sie auf die Fläche zu legen – oder „＋ Alle“");
}
function full(){drawBar();fit();renderTray();syncSel()}
function fit(){const sc=$("#cscroll");if(!sc)return;S=Math.max(.15,(sc.clientWidth-24)/W*zf);renderBoard()}
function drawBar(){
  const tg=(on,k,t,ti)=>`<button class="${on?"on":""}" onclick="COL.tog('${k}')" title="${ti||""}">${t}</button>`;
  $("#cbar").innerHTML=`<b>🖼️ ${esc(me.code.toUpperCase())}</b>
  <button onclick="COL.undo()" title="Rückgängig">↶</button><span class="sp"></span>
  <button onclick="COL.addText()">＋ Text</button><button onclick="COL.addB()">＋ Bereich</button><button onclick="COL.addA()">➜ Pfeil</button><button onclick="COL.cmp()" title="Zwei Bereiche nebeneinander: gut / verbesserbar">⚖ Vergleich</button>
  ${["✅","⚠️","❌","⭐","❓","👍"].map(s=>`<button onclick="COL.stk('${s}')" title="Bewertungs-Sticker (am gewählten Foto)">${s}</button>`).join("")}<span class="sp"></span>
  <select onchange="COL.arr(this.value);this.value=''"><option value="">⚙ Ordnen …</option><option value="raster">Raster (in Leseordnung)</option><option value="zeit">Raster nach Uhrzeit</option><option value="auftrag">Nach Auftrag gruppieren</option><option value="schueler">Nach Schüler gruppieren</option><option value="rang">🏆 Rangliste nach ❤</option></select>
  ${tg(col.likes,"likes","❤ Stimmen","Anzahl der ❤ auf den Fotos zeigen")}${tg(col.anon,"anon","🕶 Anonym","Namen ausblenden")}${tg(col.caps,"caps","Aa Texte","Bildunterschriften ein/aus")}${tg(col.snap,"snap","▦ Raster","Einrasten")}
  <button onclick="COL.zoom(-1)">🔍−</button><button onclick="COL.zoom(1)">🔍+</button><span class="sp"></span>
  <button onclick="COL.pres(true)">▶ Präsentieren</button><button onclick="COL.send()">📤 An Klasse</button><button onclick="COL.png()">⬇ Bild</button><button onclick="COL.pdf()">🖨 PDF</button><button onclick="COL.share()">📲 Teilen</button><button onclick="COL.reset()" title="Neue, leere Collage">🆕</button><button onclick="COL.close()">✕</button>`;
}
function renderBoard(){
  const bd=$("#cbd");if(!bd)return;const H=boardH(),bw=$("#cbw");
  bw.style.width=W*S+"px";bw.style.height=H*S+"px";bd.style.height=H+"px";bd.style.transform=`scale(${S})`;
  let h="";const rh='<i class="rh" data-h="se"></i>';
  for(const it of col.items){
    if(it.t==="a")continue;
    const on=sel===it.id?" sel":"",pos=`left:${it.x}px;top:${it.y}px;width:${it.w}px;height:${it.h}px;z-index:${it.t==="b"?1:2+(it.z|0)};`;
    if(it.t==="f"){const ct=capText(it);
      h+=`<div class="ci f${on}" data-id="${it.id}" style="${pos}"><canvas></canvas>${ct?`<div class="cc" dir="auto">${esc(ct)}</div>`:""}${col.likes?`<div class="cl">❤ ${lk_(it.pid)}</div>`:""}${it.rank?`<div class="cr">${it.rank}</div>`:""}${rh}</div>`}
    else if(it.t==="x") h+=`<div class="ci x${on}" data-id="${it.id}" dir="auto" style="${pos}font-size:${it.size}px;color:${it.color};background:${it.bg||"transparent"}">${esc(it.text)}${rh}</div>`;
    else if(it.t==="b") h+=`<div class="ci b${on}" data-id="${it.id}" style="${pos}border-color:${it.color};background:${it.color}18"><div class="bt" style="background:${it.color}">${esc(btitle(it))}</div>${rh}</div>`;
    else if(it.t==="s") h+=`<div class="ci s${on}" data-id="${it.id}" style="${pos}font-size:${Math.round(it.w*.85)}px">${esc(it.text)}${rh}</div>`;
  }
  bd.innerHTML=h+`<svg id="csvg" width="${W}" height="${H}"></svg>`;
  renderSvg();
  for(const it of col.items) if(it.t==="f"){paintEl(it);getImg(it.src).then(()=>paintEl(it))}
}
function arrowGeom(it){
  const dx=it.x2-it.x1,dy=it.y2-it.y1,L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,hs=Math.min(36,L*.5);
  return{bx:it.x2-ux*hs,by:it.y2-uy*hs,px:-uy*hs*.45,py:ux*hs*.45};
}
function renderSvg(){
  const s=$("#csvg");if(!s)return;let h="";
  for(const it of col.items){
    if(it.t!=="a")continue;const g=arrowGeom(it),on=sel===it.id;
    h+=`<g data-id="${it.id}"><line x1="${it.x1}" y1="${it.y1}" x2="${g.bx}" y2="${g.by}" stroke="${it.color}" stroke-width="8" stroke-linecap="round"/>
    <polygon points="${it.x2},${it.y2} ${g.bx+g.px},${g.by+g.py} ${g.bx-g.px},${g.by-g.py}" fill="${it.color}"/>
    <line class="hit" x1="${it.x1}" y1="${it.y1}" x2="${it.x2}" y2="${it.y2}" stroke="transparent" stroke-width="44"/>
    ${on?`<circle class="ph" data-h="p1" cx="${it.x1}" cy="${it.y1}" r="18"/><circle class="ph" data-h="p2" cx="${it.x2}" cy="${it.y2}" r="18"/>`:""}</g>`;
  }
  s.innerHTML=h;
}
function place(it){
  const el=document.querySelector(`#cbd .ci[data-id="${it.id}"]`);if(!el)return;
  el.style.left=it.x+"px";el.style.top=it.y+"px";el.style.width=it.w+"px";el.style.height=it.h+"px";
  if(it.t==="s")el.style.fontSize=Math.round(it.w*.85)+"px";
}
function setSel(id){
  sel=id;document.querySelectorAll("#cbd .ci.sel").forEach(e=>e.classList.remove("sel"));
  if(id){const e=document.querySelector(`#cbd .ci[data-id="${id}"]`);e&&e.classList.add("sel")}
  renderSvg();syncSel();
}
function syncSel(){
  const b=$("#csel");if(!b)return;const it=sel&&get(sel);
  if(!it||pres){b.style.display="none";return}
  const cd=fn=>COLORS.map(c=>`<i class="cdot" style="background:${c}" onclick="COL.${fn}('${c}')"></i>`).join("");
  let h="";
  if(it.t==="f") h=`<button onclick="COL.edit()">✂ Zuschneiden / ▒ Verpixeln</button><button onclick="COL.cap()">✏ Beschriftung</button><button onclick="COL.big()">⤢ Groß zeigen</button>`;
  if(it.t==="x") h=`<button onclick="COL.cap()">✏ Text</button><button onclick="COL.sz(-4)">A−</button><button onclick="COL.sz(4)">A+</button>${cd("clr")}<button onclick="COL.tbg()">▭ Hintergrund</button>`;
  if(it.t==="b") h=`<button onclick="COL.cap()">✏ Titel</button>${cd("clr")}`;
  if(it.t==="a") h=cd("clr");
  if(it.t==="s") h=`<small>Ecke ziehen = Größe</small>`;
  b.innerHTML=h+`<button onclick="COL.del()" title="Entfernen">🗑</button>`;b.style.display="flex";
}
function renderTray(){
  const t=$("#ctray");if(!t)return;
  let ps=POS().slice().sort((a,b)=>a.created_at<b.created_at?-1:1);
  if(trayF)ps=ps.filter(p=>p.aufgabe===trayF);
  const used=new Set(col.items.filter(i=>i.t==="f").map(i=>i.pid));
  const flt=cfg.aufgaben_an&&(cfg.aufgaben||[]).length?`<select onchange="COL.flt(this.value)"><option value="">Alle Aufträge</option>${cfg.aufgaben.map(a=>`<option ${a===trayF?"selected":""}>${esc(a)}</option>`).join("")}</select>`:"";
  t.innerHTML=`<b>Fotos (${ps.length})</b>${flt}<button onclick="COL.all()">＋ Alle auflegen</button>`+
    (ps.map(p=>`<div class="tt${used.has(p.id)?" u":""}" onclick="COL.tray('${p.id}')"><img src="${esc(p.bild)}" loading="lazy"><small>${col.anon?"":esc(p.autor)+" · "}${esc((p.text||"").slice(0,24))}</small></div>`).join("")||`<p style="font-size:13px;color:#666">Noch keine freigegebenen Fotos.</p>`);
}

// ---------- Ziehen / Skalieren ----------
function down(e){
  if(e.button>0)return;
  const el=e.target.closest("[data-id]");
  if(pres){if(el){const it=get(el.dataset.id);if(it&&it.t==="f")openShow(it.id)}return}
  if(!el){setSel(null);return}
  const it=get(el.dataset.id);if(!it)return;
  const hd=e.target.closest("[data-h]");
  const snap=JSON.stringify(col);
  setSel(it.id);
  if(it.t!=="b"&&it.t!=="a"){it.z=++zc;el.style.zIndex=2+it.z}
  drag={id:it.id,mode:hd?hd.dataset.h:"move",sx:e.clientX,sy:e.clientY,o:JSON.parse(JSON.stringify(it)),moved:false,snap,kids:[]};
  if(it.t==="b"&&!hd) drag.kids=col.items.filter(k=>k!==it&&k.t!=="b"&&k.t!=="a"&&k.x+k.w/2>it.x&&k.x+k.w/2<it.x+it.w&&k.y+k.h/2>it.y&&k.y+k.h/2<it.y+it.h).map(k=>({id:k.id,x:k.x,y:k.y}));
  e.preventDefault();
}
function move(e){
  if(!drag)return;const it=get(drag.id);if(!it){drag=null;return}
  const dx=(e.clientX-drag.sx)/S,dy=(e.clientY-drag.sy)/S;
  if(!drag.moved){if(Math.hypot(dx,dy)*S<4)return;drag.moved=true;hist.push(drag.snap);if(hist.length>40)hist.shift()}
  const g=col.snap?10:1,r=v=>Math.round(v/g)*g,o=drag.o;
  if(it.t==="a"){
    if(drag.mode==="p1"){it.x1=clamp(r(o.x1+dx),0,W);it.y1=Math.max(0,r(o.y1+dy))}
    else if(drag.mode==="p2"){it.x2=clamp(r(o.x2+dx),0,W);it.y2=Math.max(0,r(o.y2+dy))}
    else{const a=r(dx),b=r(dy);it.x1=clamp(o.x1+a,0,W);it.x2=clamp(o.x2+a,0,W);it.y1=Math.max(0,o.y1+b);it.y2=Math.max(0,o.y2+b)}
    renderSvg();return;
  }
  if(drag.mode==="se"){
    if(it.t==="f"){it.w=clamp(r(o.w+dx),80,W-it.x);it.h=Math.round(it.w/ar(it))}
    else if(it.t==="s"){it.w=it.h=clamp(r(o.w+dx),30,400)}
    else{it.w=clamp(r(o.w+dx),60,W-it.x);it.h=Math.max(40,r(o.h+dy))}
  }else{
    it.x=clamp(r(o.x+dx),0,W-it.w);it.y=Math.max(0,r(o.y+dy));
    for(const k of drag.kids){const t=get(k.id);if(t){t.x=clamp(k.x+(it.x-o.x),0,W-t.w);t.y=Math.max(0,k.y+(it.y-o.y));place(t)}}
  }
  place(it);
}
function up(){
  if(!drag)return;const d=drag;drag=null;if(!d.moved)return;
  persist();renderBoard();syncSel();
}

// ---------- Elemente hinzufügen ----------
function mkPhoto(p){
  const n=col.items.filter(i=>i.t==="f").length;
  const it={id:uid(),t:"f",pid:p.id,src:p.bild,x:M+(n%4)*390,y:M+Math.floor(n/4)*300,w:360,h:270,z:++zc};
  col.items.push(it);
  getImg(p.bild).then(im=>{if(!im)return;it.nw=im.naturalWidth;it.nh=im.naturalHeight;
    const a=ar(it);let w=360,h=w/a;if(h>270){h=270;w=h*a}it.w=Math.round(w);it.h=Math.round(h);place(it);paintEl(it);persist()});
  return it;
}
function trayClick(id){
  const used=col.items.find(i=>i.t==="f"&&i.pid==id);
  if(used){setSel(used.id);$("#cscroll").scrollTo({top:Math.max(0,used.y*S-80),behavior:"smooth"});return}
  const p=post(id);if(!p)return;pushHist();const it=mkPhoto(p);renderBoard();setSel(it.id);renderTray();persist();
}
async function addAll(){
  let ps=POS().slice().sort((a,b)=>a.created_at<b.created_at?-1:1);if(trayF)ps=ps.filter(p=>p.aufgabe===trayF);
  const have=new Set(col.items.filter(i=>i.t==="f").map(i=>i.pid)),neu=ps.filter(p=>!have.has(p.id));
  if(!neu.length)return toast("Alle Fotos liegen schon auf der Fläche");
  const empty=!col.items.some(i=>i.t==="f");pushHist();neu.forEach(mkPhoto);
  if(empty){await Promise.all(col.items.filter(i=>i.t==="f").map(i=>getImg(i.src)));await arrange("raster",true)}else renderBoard();
  renderTray();persist();
}
async function addText(){
  const t=await ask("Text eingeben","",{rows:3});if(!t)return;pushHist();const p=vis();
  const size=40,lines=t.split("\n").reduce((a,l)=>a+Math.max(1,Math.ceil(l.length*size*.55/500)),0);
  const it={id:uid(),t:"x",text:t,size,color:"#111827",bg:"",x:p.x,y:p.y,w:520,h:Math.round(lines*size*1.25+20),z:++zc};
  col.items.push(it);renderBoard();setSel(it.id);persist();
}
async function addB(){
  const t=await ask("Titel des Bereichs","",{note:"Fotos, die du in den Bereich schiebst, wandern beim Verschieben des Bereichs mit."});if(t===null)return;
  pushHist();const p=vis(),n=col.items.filter(i=>i.t==="b").length;
  const it={id:uid(),t:"b",text:t||"Bereich",color:COLORS[n%5],x:p.x,y:p.y,w:640,h:420};
  col.items.push(it);renderBoard();setSel(it.id);persist();
}
function addA(){pushHist();const p=vis();const it={id:uid(),t:"a",x1:p.x,y1:p.y+120,x2:p.x+240,y2:p.y,color:"#b91c1c"};col.items.push(it);renderBoard();setSel(it.id);persist()}
function stk(s){
  pushHist();const ph=sel&&get(sel);let x,y;
  if(ph&&ph.t==="f"){x=ph.x+ph.w-90;y=ph.y+8}else{const p=vis();x=p.x;y=p.y}
  const it={id:uid(),t:"s",text:s,x:Math.max(0,x),y,w:80,h:80,z:++zc};col.items.push(it);renderBoard();setSel(it.id);persist();
}
function cmp(){
  pushHist();const y=col.items.length?boardH()-40+G:M;
  col.items.push({id:uid(),t:"b",text:"👍 Gut gelöst",color:COLORS[1],x:M,y,w:745,h:520},{id:uid(),t:"b",text:"🔧 Verbesserbar",color:COLORS[3],x:W-M-745,y,w:745,h:520});
  renderBoard();persist();$("#cscroll").scrollTo({top:Math.max(0,y*S-40),behavior:"smooth"});
}

// ---------- Anordnen ----------
function gridPlace(list,x0,y0,wid,cols,cwMax){
  const cw=Math.min(cwMax,(wid-(cols-1)*G)/cols),ch=Math.round(cw*.75);
  list.forEach((it,i)=>{
    const c=i%cols,r=Math.floor(i/cols),a=ar(it);let w=cw,h=w/a;if(h>ch){h=ch;w=h*a}
    it.w=Math.round(w);it.h=Math.round(h);it.x=Math.round(x0+c*(cw+G)+(cw-w)/2);it.y=Math.round(y0+r*(ch+G)+(ch-h)/2);it.z=++zc;
  });
  return Math.round(y0+Math.ceil(list.length/cols)*(ch+G)-G);
}
async function arrange(mode,quiet){
  if(!mode)return;
  const ph0=col.items.filter(i=>i.t==="f");if(!ph0.length)return toast("Erst Fotos auflegen");
  await Promise.all(ph0.map(i=>getImg(i.src).then(im=>{if(im){i.nw=im.naturalWidth;i.nh=im.naturalHeight}})));
  if(!quiet)pushHist();
  const order=readOrder(),P=it=>post(it.pid)||{};
  col.items=col.items.filter(i=>i.t!=="b");order.forEach(i=>delete i.rank);
  if(mode==="zeit")order.sort((a,b)=>(P(a).created_at||"")<(P(b).created_at||"")?-1:1);
  if(mode==="rang"){order.sort((a,b)=>lk_(b.pid)-lk_(a.pid));order.forEach((it,i)=>it.rank=i+1);col.likes=true;drawBar()}
  if(mode==="auftrag"||mode==="schueler"){
    const m=new Map();
    order.forEach(it=>{const k=mode==="auftrag"?(P(it).aufgabe||"Ohne Auftrag"):(P(it).autor||"?");if(!m.has(k))m.set(k,[]);m.get(k).push(it)});
    const gs=[...m.entries()];
    if(mode==="auftrag"){const o=cfg.aufgaben||[];gs.sort((a,b)=>{const ia=o.indexOf(a[0]),ib=o.indexOf(b[0]);return(ia<0?999:ia)-(ib<0?999:ib)})}
    else gs.sort((a,b)=>a[0].localeCompare(b[0],"de"));
    let Y=M;
    gs.forEach(([k,l],gi)=>{
      const top=Y,by=gridPlace(l,M+20,top+46+16,W-2*M-40,Math.min(l.length,4),360);
      col.items.unshift({id:uid(),t:"b",x:M,y:top,w:W-2*M,h:by-top+20,text:k,color:COLORS[gi%5],s:mode==="schueler"?gi+1:0});
      Y=by+20+G*1.5;
    });
  }else{const n=order.length,cols=n<=2?Math.max(1,n):n<=4?2:n<=9?3:n<=16?4:5;gridPlace(order,M,M,W-2*M,cols,700)}
  renderBoard();persist();$("#cscroll").scrollTop=0;
}

// ---------- Texte / Farben / Löschen ----------
async function cap(){
  const it=sel&&get(sel);if(!it)return;
  if(it.t==="f"){const p=post(it.pid)||{};const v=await ask("Beschriftung des Fotos",it.cap!=null?it.cap:(p.text||""),{rows:3,note:"Leer lassen = nur Name. Die Namen blendest du mit „🕶 Anonym“ aus."});if(v===null)return;pushHist();it.cap=v}
  else if(it.t==="x"){const v=await ask("Text",it.text,{rows:4});if(!v)return;pushHist();it.text=v}
  else if(it.t==="b"){const v=await ask("Titel des Bereichs",it.text);if(v===null)return;pushHist();it.text=v||"Bereich";it.s=0}
  else return;
  renderBoard();persist();
}
function clr(c){const it=sel&&get(sel);if(!it)return;pushHist();it.color=c;renderBoard();persist()}
function sz(d){const it=sel&&get(sel);if(!it||it.t!=="x")return;pushHist();it.size=clamp(it.size+d,16,140);renderBoard();persist()}
function tbg(){const it=sel&&get(sel);if(!it||it.t!=="x")return;pushHist();it.bg=BGS[(BGS.indexOf(it.bg||"")+1)%BGS.length];renderBoard();persist()}
function del(){if(!sel)return;pushHist();col.items=col.items.filter(i=>i.id!==sel);sel=null;renderBoard();syncSel();renderTray();persist()}
function tog(k){pushHist();col[k]=!col[k];if(k==="anon")ANON=col.anon;drawBar();renderBoard();renderTray();persist()}

// ---------- Dialoge ----------
function ask(title,val,o={}){
  return new Promise(res=>{
    const d=document.createElement("div");d.className="cdlg";
    d.innerHTML=`<div class="cdb"><b>${esc(title)}</b>${o.note?`<small style="display:block;color:#555;margin:4px 0">${esc(o.note)}</small>`:""}<textarea rows="${o.rows||2}" style="font-size:20px"></textarea><div class="row"><button class="b s">Abbrechen</button><button class="b">OK</button></div></div>`;
    document.body.appendChild(d);
    const ta=d.querySelector("textarea"),[bn,bo]=d.querySelectorAll("button");ta.value=val||"";
    const fin=v=>{d.remove();res(v)};bn.onclick=()=>fin(null);bo.onclick=()=>fin(ta.value.trim());
    ta.focus();ta.setSelectionRange(ta.value.length,ta.value.length);
  });
}
async function edit(){
  const it=sel&&get(sel);if(!it||it.t!=="f")return;
  const im=await getImg(it.src);if(!im)return toast("Foto ist noch nicht geladen");
  const nw=im.naturalWidth,nh=im.naturalHeight;
  let c={...cropOf(it)},px=(it.pix||[]).map(r=>({...r})),tool="crop",ratio=0;
  const sc=Math.min(Math.min(innerWidth*.9,1000)/nw,(innerHeight*.55)/nh),dw=Math.round(nw*sc),dh=Math.round(nh*sc);
  const d=document.createElement("div");d.className="cdlg";
  d.innerHTML=`<div class="cdb wide"><div class="row"><button class="b" data-tool="crop">✂ Zuschneiden</button><button class="b s" data-tool="pix">▒ Verpixeln (z. B. Gesichter)</button></div>
  <div class="row ra">${[["frei",0],["1:1",1],["4:3",4/3],["3:4",3/4],["16:9",16/9]].map(([t,v])=>`<button class="b s" data-r="${v}">${t}</button>`).join("")}</div>
  <div id="est" style="width:${dw}px;height:${dh}px"><canvas id="ecv" width="${dw}" height="${dh}"></canvas><div id="ecr"><i data-k="nw"></i><i data-k="ne"></i><i data-k="sw"></i><i data-k="se"></i></div></div>
  <small id="eh" style="display:block;text-align:center;color:#555"></small>
  <div class="row"><button class="b s" id="eres">Zurücksetzen</button><button class="b s" id="eund">↶ Letzte Fläche</button><button class="b s" id="ecan">Abbrechen</button><button class="b" id="eok">✔ Fertig</button></div></div>`;
  document.body.appendChild(d);
  const q=s=>d.querySelector(s),ecv=q("#ecv"),est=q("#est"),ecr=q("#ecr");
  const draw=()=>{const x=ecv.getContext("2d");x.clearRect(0,0,dw,dh);drawPhoto(x,im,{pix:px},0,0,dw,dh)};
  const box=()=>{ecr.style.display=tool==="crop"?"block":"none";Object.assign(ecr.style,{left:c.x*dw+"px",top:c.y*dh+"px",width:c.w*dw+"px",height:c.h*dh+"px"})};
  const setTool=t=>{tool=t;d.querySelectorAll("[data-tool]").forEach(b=>b.classList.toggle("s",b.dataset.tool!==t));
    q(".ra").style.display=t==="crop"?"flex":"none";q("#eund").style.display=t==="pix"?"":"none";
    q("#eh").textContent=t==="crop"?"Rahmen verschieben oder an den orangen Ecken ziehen.":"Mit dem Finger Flächen aufziehen, die unkenntlich werden sollen.";box()};
  d.querySelectorAll("[data-tool]").forEach(b=>b.onclick=()=>setTool(b.dataset.tool));
  const pt=e=>{const r=est.getBoundingClientRect();return{x:clamp((e.clientX-r.left)/r.width,0,1),y:clamp((e.clientY-r.top)/r.height,0,1)}};
  const resize=(ax,ay,p)=>{
    const sx=p.x>=ax?1:-1,sy=p.y>=ay?1:-1,mw=sx>0?1-ax:ax,mh=sy>0?1-ay:ay;
    let w=Math.min(Math.abs(p.x-ax),mw),h=Math.min(Math.abs(p.y-ay),mh);
    if(ratio){const k=ratio*nh/nw;h=Math.max(h,1e-4);if(w/h>k)w=h*k;else h=w/k;if(w>mw){w=mw;h=w/k}if(h>mh){h=mh;w=h*k}}
    if(w<.04||h<.04)return;c={x:sx>0?ax:ax-w,y:sy>0?ay:ay-h,w,h};
  };
  d.querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>{
    ratio=+b.dataset.r;
    if(ratio){const k=ratio*nh/nw;let w=c.w,h=w/k;if(c.y+h>1){h=1-c.y;w=h*k}if(c.x+w>1){w=1-c.x;h=w/k}c={...c,w,h}}
    box();
  });
  let g=null;
  est.addEventListener("pointerdown",e=>{
    const p=pt(e);
    if(tool==="pix"){g={m:"pix",a:p,tmp:document.createElement("div")};g.tmp.className="ptmp";est.appendChild(g.tmp);est.setPointerCapture(e.pointerId);return}
    const k=e.target.dataset&&e.target.dataset.k;
    if(k){g={m:"rs",k,o:{...c}};est.setPointerCapture(e.pointerId)}
    else if(e.target.closest("#ecr")){g={m:"mv",a:p,o:{...c}};est.setPointerCapture(e.pointerId)}
  });
  est.addEventListener("pointermove",e=>{
    if(!g)return;const p=pt(e);
    if(g.m==="pix"){const x=Math.min(g.a.x,p.x),y=Math.min(g.a.y,p.y),w=Math.abs(p.x-g.a.x),h=Math.abs(p.y-g.a.y);g.r={x,y,w,h};Object.assign(g.tmp.style,{left:x*dw+"px",top:y*dh+"px",width:w*dw+"px",height:h*dh+"px"})}
    else if(g.m==="mv"){c={...c,x:clamp(g.o.x+p.x-g.a.x,0,1-c.w),y:clamp(g.o.y+p.y-g.a.y,0,1-c.h)};box()}
    else{const o=g.o;resize(g.k.includes("w")?o.x+o.w:o.x,g.k.includes("n")?o.y+o.h:o.y,p);box()}
  });
  const end=()=>{if(!g)return;if(g.m==="pix"){g.tmp.remove();if(g.r&&g.r.w>.015&&g.r.h>.015){px.push(g.r);draw()}}g=null};
  est.addEventListener("pointerup",end);est.addEventListener("pointercancel",end);
  q("#eres").onclick=()=>{c={x:0,y:0,w:1,h:1};px=[];ratio=0;draw();box()};
  q("#eund").onclick=()=>{px.pop();draw()};
  q("#ecan").onclick=()=>d.remove();
  q("#eok").onclick=()=>{
    pushHist();const full=c.x<.002&&c.y<.002&&c.w>.996&&c.h>.996;
    it.crop=full?null:{...c};it.pix=px;it.h=Math.round(it.w/ar(it));
    d.remove();renderBoard();persist();syncSel();
  };
  setTool("crop");draw();
}

// ---------- Präsentieren / Groß zeigen ----------
function openShow(id){
  const ord=readOrder();if(!ord.length)return;
  shows=ord.map(it=>{
    const p=post(it.pid)||{};let cache=null;
    return{id:p.id,autor:p.autor||"",aufgabe:p.aufgabe||"",text:it.cap!=null?it.cap:(p.text||""),
      get bild(){   // bearbeitete Fotos (Zuschnitt/Verpixeln) werden fertig gerendert gezeigt, nie das Original
        if(cache)return cache;const im=IMGS.get(it.src);
        if(!im||(!it.crop&&!(it.pix&&it.pix.length)))return cache=it.src;
        const c=cropOf(it),sw=c.w*im.naturalWidth,sh=c.h*im.naturalHeight,r=Math.min(1,1600/Math.max(sw,sh)),cv=document.createElement("canvas");
        cv.width=Math.round(sw*r);cv.height=Math.round(sh*r);drawPhoto(cv.getContext("2d"),im,it,0,0,cv.width,cv.height);
        return cache=cv.toDataURL("image/jpeg",.9);
      }};
  });
  playShow(Math.max(0,ord.findIndex(i=>i.id===id)));
}
function setPres(on){pres=on;$("#col").classList.toggle("pres",on);if(on)sel=null;fit();syncSel();if(on)toast("Tippe ein Foto an, um es groß zu zeigen")}

// ---------- Export ----------
function wrap(ctx,text,maxW,maxLines){
  const out=[];
  for(const para of String(text).split("\n")){let line="";for(const word of para.split(/\s+/)){const t=line?line+" "+word:word;if(line&&ctx.measureText(t).width>maxW){out.push(line);line=word}else line=t}out.push(line)}
  if(maxLines&&out.length>maxLines){out.length=maxLines;out[maxLines-1]=out[maxLines-1].replace(/.{0,2}$/,"…")}
  return out;
}
function rrect(x,c,px,py,w,h,r){x.beginPath();x.moveTo(px+r,py);x.arcTo(px+w,py,px+w,py+h,r);x.arcTo(px+w,py+h,px,py+h,r);x.arcTo(px,py+h,px,py,r);x.arcTo(px,py,px+w,py,r);x.closePath();x.fillStyle=c;x.fill()}
async function renderCanvas(scale){
  await Promise.all(col.items.filter(i=>i.t==="f").map(i=>getImg(i.src)));
  const H=boardH(),c=document.createElement("canvas");c.width=Math.round(W*scale);c.height=Math.round(H*scale);
  const x=c.getContext("2d");x.scale(scale,scale);x.fillStyle="#fff";x.fillRect(0,0,W,H);x.textBaseline="top";x.textAlign="left";
  const SF="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif";
  const order=col.items.filter(i=>i.t!=="a").sort((a,b)=>(a.t==="b"?0:1)-(b.t==="b"?0:1)||(a.z||0)-(b.z||0));
  for(const it of order){
    if(it.t==="b"){
      x.fillStyle=it.color+"18";x.fillRect(it.x,it.y,it.w,it.h);x.strokeStyle=it.color;x.lineWidth=4;x.strokeRect(it.x+2,it.y+2,it.w-4,it.h-4);
      x.save();x.beginPath();x.rect(it.x,it.y,it.w,46);x.clip();x.fillStyle=it.color;x.fillRect(it.x,it.y,it.w,46);
      x.fillStyle="#fff";x.font=`bold 28px ${SF}`;x.textBaseline="middle";x.fillText(btitle(it),it.x+14,it.y+24);x.restore();x.textBaseline="top";
    }else if(it.t==="f"){
      drawPhoto(x,IMGS.get(it.src),it,it.x,it.y,it.w,it.h);
      const ct=capText(it);
      if(ct){x.font=`${FS}px ${SF}`;const ls=wrap(x,ct,it.w-16,2),bh=ls.length*LH+12;x.fillStyle="rgba(0,0,0,.65)";x.fillRect(it.x,it.y+it.h-bh,it.w,bh);x.fillStyle="#fff";ls.forEach((l,i)=>x.fillText(l,it.x+8,it.y+it.h-bh+6+i*LH+(LH-FS)/2))}
      x.font=`bold 22px ${SF}`;
      if(col.likes){const t="❤ "+lk_(it.pid),w=x.measureText(t).width+20;rrect(x,"rgba(255,255,255,.93)",it.x+it.w-8-w,it.y+8,w,30,12);x.fillStyle="#111";x.fillText(t,it.x+it.w-8-w+10,it.y+12)}
      if(it.rank){x.beginPath();x.arc(it.x+30,it.y+30,22,0,7);x.fillStyle="#f59e0b";x.fill();x.fillStyle="#fff";x.font=`bold 26px ${SF}`;x.textAlign="center";x.textBaseline="middle";x.fillText(it.rank,it.x+30,it.y+31);x.textAlign="left";x.textBaseline="top"}
    }else if(it.t==="x"){
      x.save();x.beginPath();x.rect(it.x,it.y,it.w,it.h);x.clip();
      if(it.bg){x.fillStyle=it.bg;x.fillRect(it.x,it.y,it.w,it.h)}
      x.fillStyle=it.color;x.font=`${it.size}px ${SF}`;
      wrap(x,it.text,it.w-20,0).forEach((l,i)=>x.fillText(l,it.x+10,it.y+8+i*it.size*1.25+it.size*.1));x.restore();
    }else if(it.t==="s"){
      const fs=Math.round(it.w*.85);x.font=`${fs}px ${SF},"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji"`;x.textAlign="center";x.textBaseline="middle";x.fillStyle="#000";x.fillText(it.text,it.x+it.w/2,it.y+it.h/2+fs*.05);x.textAlign="left";x.textBaseline="top";
    }
  }
  for(const it of col.items){
    if(it.t!=="a")continue;const g=arrowGeom(it);
    x.strokeStyle=it.color;x.lineWidth=8;x.lineCap="round";x.beginPath();x.moveTo(it.x1,it.y1);x.lineTo(g.bx,g.by);x.stroke();
    x.fillStyle=it.color;x.beginPath();x.moveTo(it.x2,it.y2);x.lineTo(g.bx+g.px,g.by+g.py);x.lineTo(g.bx-g.px,g.by-g.py);x.closePath();x.fill();
  }
  return c;
}
const fname=ext=>`Collage_${safe(me.code)}_${new Date().toISOString().slice(0,10)}.${ext}`;
function dl(b,name){const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
const blobOf=(c,type,q)=>new Promise(r=>c.toBlob(r,type,q));
const maxScale=s=>Math.min(s,5000/boardH());
function needPhotos(){if(!col.items.some(i=>i.t==="f")){toast("Die Collage ist noch leer");return true}}
async function png(){
  if(needPhotos())return;toast("Bild wird erstellt …");
  try{dl(await blobOf(await renderCanvas(maxScale(2)),"image/png"),fname("png"));toast("Bild gespeichert ✔")}catch(e){toast("Export nicht möglich: "+(e.message||e))}
}
async function pdf(){
  if(needPhotos())return;toast("Druckansicht wird erstellt …");
  try{
    const url=(await renderCanvas(maxScale(1.5))).toDataURL("image/jpeg",.92);
    const d=document.createElement("div");d.id="cpr";d.innerHTML=`<img src="${url}">`;document.body.appendChild(d);
    const st=document.createElement("style");st.id="cprs";st.textContent="@page{size:A4 landscape;margin:8mm}";document.head.appendChild(st);
    document.body.classList.add("pc");
    addEventListener("afterprint",()=>{d.remove();st.remove();document.body.classList.remove("pc")},{once:true});
    setTimeout(()=>window.print(),200);
  }catch(e){toast("Export nicht möglich: "+(e.message||e))}
}
async function share(){
  if(needPhotos())return;toast("Bild wird erstellt …");
  try{
    const b=await blobOf(await renderCanvas(maxScale(1.5)),"image/jpeg",.9),f=new File([b],fname("jpg"),{type:"image/jpeg"});
    if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:col.titel||"Collage"});return}catch(e){if(e.name==="AbortError")return}}
    dl(b,fname("jpg"));toast("Teilen geht hier nicht – die Datei wurde stattdessen gespeichert");
  }catch(e){toast("Export nicht möglich: "+(e.message||e))}
}
async function send(){
  if(needPhotos())return;
  const titel=await ask("Titel der Collage",col.titel||("Auswertung "+new Date().toLocaleDateString("de-DE")),{note:`Die Collage wird für alle Schüler der Klasse ${me.code.toUpperCase()} oben in der App sichtbar (zum Vergrößern und Speichern).`});
  if(titel===null)return;col.titel=titel;persist();toast("Wird an die Klasse gesendet …");
  try{
    const b=await blobOf(await renderCanvas(maxScale(1.5)),"image/jpeg",.85);
    const pfad=`${me.code}/collage_${Date.now()}.jpg`;
    const up=await sb.storage.from("fotos").upload(pfad,b,{contentType:"image/jpeg"});if(up.error)throw up.error;
    const bild=sb.storage.from("fotos").getPublicUrl(pfad).data.publicUrl;
    await loadCfg();
    const all=[{bild,pfad,titel,ts:new Date().toISOString()},...(cfg.collagen||[])],alt=all.slice(6);
    const n={...cfg,collagen:all.slice(0,6)};
    const r=await sb.from("einstellungen").upsert({klasse:me.code,daten:n,updated_at:new Date().toISOString()});if(r.error)throw r.error;
    cfg=n;if(alt.length)sb.storage.from("fotos").remove(alt.map(x=>x.pfad));
    toast("An die Klasse gesendet ✔ Die Schüler sehen sie oben im Feed");
  }catch(e){toast("Senden nicht möglich: "+(e.message||e))}
}

// ---------- Steuerung ----------
function reset(){if(!confirm("Neue, leere Collage beginnen? (Mit ↶ holst du die alte zurück.)"))return;pushHist();col.items=[];sel=null;full();persist()}
function close(){clearTimeout(saveT);try{localStorage.setItem(KEY(),JSON.stringify(col))}catch(e){}document.removeEventListener("keydown",key);$("#col")?.remove();ANON=false;col=null}
function key(e){
  if(!col||!$("#col"))return;
  if(/^(TEXTAREA|INPUT|SELECT)$/.test(e.target.tagName))return;
  if((e.key==="Delete"||e.key==="Backspace")&&sel&&!$(".cdlg")){e.preventDefault();del()}
  if((e.ctrlKey||e.metaKey)&&e.key==="z"){e.preventDefault();undo()}
}
addEventListener("pointermove",move);addEventListener("pointerup",up);addEventListener("pointercancel",up);
addEventListener("resize",()=>{if(col&&$("#col"))fit()});
function start(){document.addEventListener("keydown",key);init()}

window.COL={undo,addText,addB,addA,stk,cmp,arr:arrange,tog,zoom:d=>{zf=clamp(zf*(d>0?1.25:.8),.4,2.5);fit()},pres:setPres,
  send,png,pdf,share,reset,close,edit,cap,clr,sz,tbg,del,big:()=>sel&&openShow(sel),
  tray:trayClick,all:addAll,flt:v=>{trayF=v;renderTray()},
  refresh(){if(!col)return;renderTray();if(col.likes&&!drag)renderBoard()}};
window.colInit=start;
})();
