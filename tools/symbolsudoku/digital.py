"""Baut materials/klassenspiele/Symbole_Sudoku_digital.html (gleiche Rätsel wie das PDF). Aufruf im Repo-Stamm."""
import json
from bauen import SYM, leicht, l1, mittel, l2

# Bedeutung je Zeichen: VI, PT, AR, ES, UK (Reihenfolge wie SYM)
M=[
["Giặt tối đa ở 30 độ.","Lavar no máximo a 30 graus.","اغسل بدرجة ٣٠ كحد أقصى.","Lavar como máximo a 30 grados.","Прати максимум при 30 градусах."],
["Được là (1 chấm: không quá nóng).","Pode passar a ferro (1 ponto: pouco quente).","يمكن الكي (نقطة واحدة: حرارة منخفضة).","Se puede planchar (1 punto: poco calor).","Можна прасувати (1 крапка: не гаряче)."],
["Được cho vào máy sấy.","Pode ir à máquina de secar.","يمكن وضعه في المجفف.","Se puede meter en la secadora.","Можна сушити в сушильній машині."],
["Màng PE-LD: tái chế riêng theo loại.","Película PE-LD: reciclar separada por material.","غلاف PE-LD: يعاد تدويره مفروزًا حسب النوع.","Lámina PE-LD: reciclar separada por material.","Плівка PE-LD: переробляти окремо."],
["Cẩn thận, hàng dễ vỡ.","Cuidado, a mercadoria pode partir.","احذر، البضاعة قابلة للكسر.","Cuidado, la mercancía se puede romper.","Обережно, товар може розбитися."],
["Kiện hàng phải được giữ khô.","A embalagem tem de ficar seca.","يجب أن يبقى الطرد جافًا.","El paquete debe mantenerse seco.","Посилка має залишатися сухою."],
["Biển cứu hộ (xanh lá): ở đây có trợ giúp.","Sinal de emergência (verde): aqui há ajuda.","علامة إنقاذ (خضراء): هنا توجد المساعدة.","Señal de salvamento (verde): aquí hay ayuda.","Рятувальний знак (зелений): тут є допомога."],
["Biển cấm (đỏ): không hút thuốc.","Sinal de proibição (vermelho): não fumar.","علامة منع (حمراء): ممنوع التدخين.","Señal de prohibición (roja): no fumar.","Заборонний знак (червоний): не палити."],
["Biển cảnh báo (vàng): chú ý, nguy hiểm!","Sinal de aviso (amarelo): atenção, perigo!","علامة تحذير (صفراء): انتبه، خطر!","Señal de advertencia (amarilla): ¡atención, peligro!","Попереджувальний знак (жовтий): увага, небезпека!"],
]
data=[{"n":n,"e":e,"s":s,"t":[[a,b] for a,b in zip(t,M[i])]} for i,(n,s,e,t) in enumerate(SYM)]
cfg=json.dumps({"z":data,"r":[[leicht,l1],[mittel,l2]]},ensure_ascii=False)

HTML=r'''<!DOCTYPE html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Zeichen-Sudoku</title>
<script src="../../punkte_konto.js"></script>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,Arial,sans-serif;background:#eef1f7;color:#111}
main{max-width:620px;margin:0 auto;padding:10px 10px 80px}
h1{margin:4px 0;font-size:22px;text-align:center;color:#13275a}
.bar{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin:6px 0}
button,select{font:700 15px system-ui,Arial,sans-serif;min-height:44px;padding:8px 14px;border:2px solid #13275a;border-radius:10px;background:#fff;color:#13275a;cursor:pointer}
button.on{background:#13275a;color:#fff}
#hilfe,#info{text-align:center;margin:6px 0}
#info{background:#fff3b0;border:2px solid #d9a400;border-radius:10px;padding:8px;min-height:62px}
#info b{display:block}
#grid{display:grid;grid-template-columns:repeat(9,1fr);border:3px solid #000;background:#fff;user-select:none;-webkit-user-select:none}
.c{aspect-ratio:1;border:1px solid #888;padding:6%;display:flex;align-items:center;justify-content:center;touch-action:manipulation;cursor:pointer;min-width:0}
.c.fix{background:#e4e4e4}.c:nth-child(3n){border-right:3px solid #000}.c:nth-child(9n){border-right:0}
.c.u{border-bottom:3px solid #000}.c.sel{background:#ffe27a}.c.ok{background:#bdecc4}.c.no{background:#ffb4ae}.c.mine{touch-action:none}
svg{width:100%;height:100%;pointer-events:none}
#pal{position:sticky;bottom:0;background:#eef1f7;display:grid;grid-template-columns:repeat(5,1fr);gap:5px;padding:8px 0}
.p{touch-action:none;background:#fff;border:2px solid #13275a;border-radius:10px;min-height:60px;padding:4px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:12px;line-height:1.2;text-align:center;user-select:none;-webkit-user-select:none;cursor:grab}
.p svg{width:42px;height:42px}.p.sel{background:#ffe27a}
#pal.text{position:static;grid-template-columns:repeat(2,1fr)}#pal.text .p{min-height:46px;font-size:13px}
#ghost{position:fixed;width:56px;height:56px;margin:-70px 0 0 -28px;background:#ffe27a;border:2px solid #000;border-radius:8px;padding:4px;pointer-events:none;z-index:50;display:none}
#mem{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.k{min-height:104px;border-radius:12px;border:2px solid #13275a;background:#13275a;color:#fff;font-size:30px;padding:4px;touch-action:manipulation}
.k.auf{background:#fff;color:#111;font-size:13px;line-height:1.25}.k.weg{background:#bdecc4;color:#111;font-size:13px}
.k svg{width:70px;height:70px}
[hidden]{display:none!important}
</style>
<link rel="stylesheet" href="../../ipad_touch.css">
</head><body><main>
<h1>🔎 Zeichen-Sudoku</h1>
<div class="bar" id="modi"><button data-m="0">1 · Bilder</button><button data-m="1">2 · Bedeutung</button><button data-m="2">3 · Memory</button></div>
<div class="bar"><span id="stufen"><button data-s="0">Stufe 1</button> <button data-s="1">Stufe 2</button></span>
<select id="sprache" aria-label="Sprache"><option value="">Nur Deutsch</option><option value="0">Tiếng Việt</option><option value="1">Português</option><option value="2">العربية</option><option value="3">Español</option><option value="4">Українська</option></select></div>
<div id="hilfe"></div>
<div id="info" aria-live="polite"></div>
<div id="spiel"><div id="grid"></div>
<div class="bar"><button id="pruef" class="on">✔ Prüfen</button><button id="weg">⌫ Löschen</button><button id="neu">↺ Neu anfangen</button></div>
<div id="pal"></div></div>
<div id="mem" hidden></div>
<div class="bar" id="membar" hidden><button id="mneu">↺ Neu mischen</button></div>
</main><div id="ghost"></div>
<script>
const CFG=__CFG__, Z=CFG.z, $=id=>document.getElementById(id);
const bild=v=>'<svg viewBox="0 0 100 100" role="img" aria-label="'+Z[v-1].n+'">'+Z[v-1].s+'</svg>';
const KEY='zeichensudoku';
let st;try{st=JSON.parse(localStorage.getItem(KEY))}catch(e){}
st=st||{m:0,s:0,l:'',g:[null,null],f:[[],[]]};
let zelle=null,wahl=null,marken={},meldung=null;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
const fest=()=>CFG.r[st.s][0], brett=()=>st.g[st.s]||(st.g[st.s]=fest().slice());
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
function fremd(v,i){return st.l===''?'':'<br><span dir="auto" lang="'+['vi','pt','ar','es','uk'][st.l]+'">'+esc(Z[v-1].t[st.l][i])+'</span>'}
function info(v,vorne){$('info').innerHTML=(vorne||'')+(v?'<b>'+esc(Z[v-1].n)+fremd(v,0)+'</b>'+esc(Z[v-1].e)+fremd(v,1):'')}

function zeichne(){
  const m=st.m;
  document.querySelectorAll('[data-m]').forEach(b=>b.classList.toggle('on',+b.dataset.m===m));
  document.querySelectorAll('[data-s]').forEach(b=>b.classList.toggle('on',+b.dataset.s===st.s));
  $('spiel').hidden=m===2;$('stufen').hidden=m===2;$('mem').hidden=$('membar').hidden=m!==2;
  $('hilfe').textContent=['Tippe ein Zeichen und dann ein Feld – oder schiebe es hin. In jeder Reihe, Spalte und jedem 3×3-Feld kommt jedes Zeichen genau einmal vor.',
    'Unten steht nur die Bedeutung. Welches Zeichen fehlt? Wähle die passende Bedeutung.',
    'Finde die Paare: Zeichen und Bedeutung.'][m];
  if(m===2)return;
  const g=brett();
  $('grid').innerHTML=g.map((v,i)=>'<div class="c'+(fest()[i]?' fix':v?' mine':'')+((i/9|0)%3===2&&i<72?' u':'')+(zelle===i?' sel':'')+(marken[i]?' '+marken[i]:'')+'" data-i="'+i+'">'+(v?bild(v):'')+'</div>').join('');
  $('pal').className=m===1?'text':'';
  $('pal').innerHTML=Z.map((z,i)=>'<div class="p'+(wahl===i+1?' sel':'')+'" data-v="'+(i+1)+'" role="button" tabindex="0">'+(m===1?'<span>'+esc(z.e)+fremd(i+1,1)+'</span>':bild(i+1))+'</div>').join('');
}
function setze(i,v){
  if(fest()[i])return;
  brett()[i]=v;delete marken[i];save();zeichne();
  if(v)info(v);
}
function antippen(i){
  const v=brett()[i];
  if(fest()[i]){zelle=null;info(v);zeichne();return}
  if(wahl!==null){setze(i,wahl);return}
  zelle=zelle===i?null:i;if(v)info(v);zeichne();
}
function waehle(v){
  if(zelle!==null){const i=zelle;zelle=null;wahl=null;setze(i,v);return}
  wahl=wahl===v?null:v;info(v);zeichne();
}
/* Tippen und Schieben */
let zug=null;
document.addEventListener('pointerdown',e=>{
  const p=e.target.closest('.p'),c=e.target.closest('.c');
  if(p)zug={v:+p.dataset.v,von:null};
  else if(c){const i=+c.dataset.i;zug={v:brett()[i],von:i,fix:!!fest()[i]};}
  else return;
  zug.x=e.clientX;zug.y=e.clientY;zug.id=e.pointerId;
});
document.addEventListener('pointermove',e=>{
  if(!zug||e.pointerId!==zug.id||!zug.v||zug.fix)return;
  if(!zug.an&&Math.hypot(e.clientX-zug.x,e.clientY-zug.y)<10)return;
  zug.an=true;const g=$('ghost');
  if(g.style.display!=='block'){g.innerHTML=bild(zug.v);g.style.display='block';if(st.m===1&&zug.von===null)g.innerHTML='❓';}
  g.style.left=e.clientX+'px';g.style.top=e.clientY+'px';
});
document.addEventListener('pointerup',e=>{
  if(!zug||e.pointerId!==zug.id)return;
  const z=zug;zug=null;$('ghost').style.display='none';
  if(!z.an){z.von===null?waehle(z.v):antippen(z.von);return}
  // Ziel: Feld unter dem Zeichen (über dem Finger) oder direkt unter dem Finger
  const feld=y=>{const el=document.elementFromPoint(e.clientX,y);return el&&el.closest('.c')};
  const c=feld(e.clientY-(e.pointerType==='mouse'?0:42))||feld(e.clientY);
  wahl=zelle=null;
  if(z.von!==null){
    const i=c?+c.dataset.i:null;if(i===z.von||(i!==null&&fest()[i])){zeichne();return}
    brett()[z.von]=0;delete marken[z.von];
    if(c)setze(i,z.v);else{save();zeichne()}
  }else if(c)setze(+c.dataset.i,z.v);else zeichne();
});
document.addEventListener('pointercancel',()=>{zug=null;$('ghost').style.display='none'});
$('pal').addEventListener('keydown',e=>{if(e.key==='Enter'){const p=e.target.closest('.p');if(p)waehle(+p.dataset.v)}});

$('pruef').onclick=()=>{
  const g=brett(),lsg=CFG.r[st.s][1],f=st.f[st.s];let ok=0,no=0,leer=0;marken={};zelle=wahl=null;
  g.forEach((v,i)=>{if(fest()[i])return;if(!v)leer++;else if(v===lsg[i]){ok++;marken[i]='ok'}else{no++;marken[i]='no';if(!f.includes(i))f.push(i)}});
  const fertig=!no&&!leer;
  if(fertig)meldung={r:Math.max(0,ok-f.length),n:ok,ende:true};
  save();zeichne();
  info(0,'<b>'+(fertig?'🎉 Super! Alles richtig. Spiele jetzt „3 · Memory“!':'✅ '+ok+' richtig · ❌ '+no+' falsch · ⬜ '+leer+' leer')+'</b>');
};
$('weg').onclick=()=>{if(zelle!==null){const i=zelle;zelle=null;setze(i,0)}else info(0,'Tippe zuerst auf dein Feld und dann auf „Löschen“. Oder schiebe das Zeichen aus dem Raster.')};
$('neu').onclick=()=>{if(!confirm('Wirklich alles löschen?'))return;st.g[st.s]=null;marken={};zelle=wahl=null;save();zeichne();info(0)};

/* Memory */
let karten=[],offen=[],paare=0,zuege=0;
function mischen(){
  karten=Z.flatMap((z,i)=>[{v:i+1,b:1},{v:i+1,b:0}]);
  for(let i=karten.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[karten[i],karten[j]]=[karten[j],karten[i]]}
  offen=[];paare=zuege=0;memo();
}
function memo(){
  $('mem').innerHTML=karten.map((k,i)=>{const auf=k.weg||offen.includes(i);
    return '<button class="k'+(k.weg?' weg':auf?' auf':'')+'" data-k="'+i+'">'+(!auf?'?':k.b?bild(k.v):esc(Z[k.v-1].e)+fremd(k.v,1))+'</button>'}).join('');
}
$('mem').onclick=e=>{
  const b=e.target.closest('.k');if(!b)return;const i=+b.dataset.k;
  if(karten[i].weg||offen.includes(i))return;
  if(offen.length===2)offen=[];
  offen.push(i);
  if(offen.length===2){zuege++;const [a,c]=offen.map(n=>karten[n]);
    if(a.v===c.v){a.weg=c.weg=true;paare++;offen=[];info(a.v,paare===9?'<b>🎉 Alle Paare in '+zuege+' Zügen!</b>':'')}}
  memo();
};
$('mneu').onclick=()=>{mischen();info(0)};

$('modi').onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;st.m=+b.dataset.m;zelle=wahl=null;save();zeichne();info(0)};
$('stufen').onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;st.s=+b.dataset.s;marken={};zelle=wahl=null;save();zeichne();info(0)};
$('sprache').value=st.l;
$('sprache').onchange=e=>{st.l=e.target.value;save();zeichne();memo();info(0)};
if(window.PKK)PKK.melde(()=>meldung);
mischen();zeichne();info(0,'Tippe auf ein Zeichen: Hier steht, was es bedeutet.');
</script></body></html>
'''
open("materials/klassenspiele/Symbole_Sudoku_digital.html","w",encoding="utf-8").write(HTML.replace("__CFG__",cfg))
