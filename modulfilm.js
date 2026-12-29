/* Modulfilm: kurzer vertonter Erklärfilm vor einem Modul.
   Tafel: LF…_Film.html  ·  Handy (per QR): …?r=CODE – folgt der Tafel in der eigenen Sprache.
   Daten: film/<name>_daten.js (erzeugt von tools/film/bauen.py), Ton: audio/film/<name>/. */
(function(){"use strict";
const F=window.FILM,SZ=F.szenen,P=new URLSearchParams(location.search);
const SPRACHEN={de:"Deutsch",vi:"Tiếng Việt",ar:"العربية",tr:"Türkçe",es:"Español",pt:"Português",uk:"Українська",ru:"Русский"};
const UI={
 warte:{de:"Gleich geht es los. Schau zur Tafel.",vi:"Sắp bắt đầu. Hãy nhìn lên bảng.",ar:"سنبدأ بعد قليل. انظر إلى السبورة.",tr:"Birazdan başlıyor. Tahtaya bak.",es:"Enseguida empieza. Mira la pizarra.",pt:"Vai começar. Olha para o quadro.",uk:"Зараз почнемо. Подивись на дошку.",ru:"Сейчас начнём. Посмотри на доску."},
 kopf:{de:"Kopfhörer benutzen",vi:"Dùng tai nghe",ar:"استخدم سماعات الأذن",tr:"Kulaklık kullan",es:"Usa auriculares",pt:"Usa auscultadores",uk:"Використовуй навушники",ru:"Используй наушники"},
 allein:{de:"Allein ansehen",vi:"Xem một mình",ar:"المشاهدة بمفردك",tr:"Tek başına izle",es:"Ver solo",pt:"Ver sozinho",uk:"Дивитися самостійно",ru:"Смотреть самому"},
 rate:{de:"Ratet! Danach weiter mit ▶",vi:"Hãy đoán! Sau đó bấm ▶",ar:"خمّنوا! ثم تابعوا بـ ▶",tr:"Tahmin edin! Sonra ▶",es:"¡Adivinad! Luego seguimos con ▶",pt:"Adivinhem! Depois continuamos com ▶",uk:"Вгадайте! Потім далі ▶",ru:"Угадайте! Потом дальше ▶"},
 ton:{de:"Für Ton hier tippen",vi:"Chạm để bật tiếng",ar:"اضغط لتشغيل الصوت",tr:"Ses için dokun",es:"Toca para oír",pt:"Toca para ouvir",uk:"Натисни, щоб увімкнути звук",ru:"Нажми, чтобы включить звук"}};
const app=document.getElementById("app");
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;};
const knopf=(text,fn,cls)=>{const b=el("button",cls,text);b.type="button";b.onclick=fn;return b;};
const gast=P.get("r");
let bildBox=null,rateBox=null,bildAlt="",allein=false,sprache="de",i=0,laeuft=false,t=0,zuletzt=performance.now(),tonAn=true,netz=null,raum=gast,gesendet=0;
const ton=new Audio();ton.preload="auto";
const url=n=>"audio/film/"+F.name+"/"+sprache+"_"+n+".mp3";

const stage=el("div","stage"),balken=el("div","balken"),fill=el("i"),leiste=el("div","leiste"),nr=el("span","nr"),tonHinweis=knopf("",()=>spiele(),"haupt");
balken.appendChild(fill);tonHinweis.hidden=true;
function rtl(e){if(sprache==="ar")e.dir="rtl";e.lang=sprache;return e;}
function zeichne(){
 const s=SZ[i];stage.textContent="";stage.style.background=s.bg;
 bildBox=s.bild&&window.FILMBILD?el("div","bild"):null;bildAlt="";
 if(!bildBox)stage.append(el("div","icon",s.icon));
 stage.append(rtl(el("h1",null,s.titel[sprache])));
 if(sprache!=="de")stage.append(el("div","unter",s.titel.de));
 if(bildBox)stage.append(bildBox);
 if(s.items.length){const box=el("div","items");
  s.items.forEach(x=>{const k=el("div","item");k.append(el("b",null,x.e),el("span",null,x.l.de));if(sprache!=="de")k.append(rtl(el("small",null,x.l[sprache])));box.append(k);});
  stage.append(box);}
 stage.append(rtl(el("div","text",s.text[sprache])));
 rateBox=s.stopp?rtl(el("div","hinweis rate",UI.rate[sprache])):null;if(rateBox)stage.append(rateBox);
 nr.textContent=(i+1)+" / "+SZ.length;zeige();
}
function zeige(){
 const d=SZ[i].dauer,k=stage.querySelectorAll(".item");
 k.forEach((e,n)=>e.classList.toggle("da",t>=1+n*(d*.6/k.length)||(!laeuft&&t===0&&i>0)));
 fill.style.width=Math.min(100,t/d*100)+"%";
 if(rateBox)rateBox.style.visibility=t>=d?"visible":"hidden";
 male();
}
/* Grafik zur Szene: zwischen den Takten weiterrechnen, damit die Bewegung flüssig bleibt */
function male(){
 if(!bildBox)return;
 const s=SZ[i],sek=laeuft?Math.min(s.dauer,t+(performance.now()-zuletzt)/1000):t;
 const svg=FILMBILD[s.bild](!laeuft&&t===0&&i>0?1:sek/s.dauer,sek);
 if(svg!==bildAlt){bildBox.innerHTML=svg;bildAlt=svg;}
}
function spiele(){
 if(!laeuft||!tonAn){ton.pause();return;}
 const u=url(i);if(ton.getAttribute("src")!==u){ton.src=u;}
 const setze=()=>{if(Math.abs(ton.currentTime-t)>.8&&t<(ton.duration||1e9))ton.currentTime=t;};
 if(ton.readyState>0)setze();else ton.onloadedmetadata=setze;
 if(ton.duration&&t>=ton.duration){ton.pause();return;}
 ton.play().then(()=>{tonHinweis.hidden=true;},e=>{if(e.name==="NotAllowedError"){tonHinweis.textContent="🔊 "+UI.ton[sprache];tonHinweis.hidden=false;}});
}
function sende(){if(netz&&!gast){gesendet=performance.now();netz.pub(raum,{i,p:laeuft,t:Math.round(t*100)/100},true);}}
function gehe(n,weiter){i=Math.max(0,Math.min(SZ.length-1,n));t=0;if(weiter!=null)laeuft=weiter;ton.pause();zeichne();spiele();knoepfe();sende();}
function start(an){laeuft=an;if(an&&t>=SZ[i].dauer&&(i===SZ.length-1||SZ[i].stopp)){gehe(i===SZ.length-1?0:i+1,true);return;}spiele();knoepfe();sende();}

function tick(){
 const jetzt=performance.now(),dt=(jetzt-zuletzt)/1000;zuletzt=jetzt;
 if(laeuft){t+=dt;
  if(t>=SZ[i].dauer){
   if(gast&&!allein)t=SZ[i].dauer;          /* Handy wartet auf die Tafel */
   else if(i<SZ.length-1&&!SZ[i].stopp)gehe(i+1);
   else{t=SZ[i].dauer;start(false);}}
  zeige();}
 if(netz&&!gast&&jetzt-gesendet>2000)sende();
}
let bPlay=null;
function knoepfe(){if(bPlay)bPlay.textContent=laeuft?"⏸ Pause":"▶ Start";}

function steuerung(){
 bPlay=knopf("▶ Start",()=>start(!laeuft),"haupt");
 leiste.append(knopf("⏮",()=>gehe(0,false)),knopf("◀",()=>gehe(i-1)),bPlay,knopf("▶▶",()=>gehe(i+1)),nr);
}
function wahl(){
 const s=el("select");s.setAttribute("aria-label","Sprache");
 for(const k in SPRACHEN){const o=el("option",null,SPRACHEN[k]);o.value=k;s.append(o);}
 s.value=sprache;s.onchange=()=>{sprache=s.value;ton.pause();zeichne();spiele();};return s;
}
function tonKnopf(){const b=knopf("🔊",()=>{tonAn=!tonAn;b.textContent=tonAn?"🔊":"🔇";spiele();});b.setAttribute("aria-label","Ton an oder aus");return b;}
function aufbau(){app.textContent="";app.append(stage,balken,leiste);zeichne();setInterval(tick,100);(function bild(){male();requestAnimationFrame(bild);})();}

/* ---------- Tafel ---------- */
function qr(){
 const link=location.href.split(/[?#]/)[0]+"?r="+raum+(window.LiveNet&&LiveNet.broker?"&broker="+encodeURIComponent(LiveNet.broker):"");
 const ov=el("div","tafel"),c=el("canvas");c.width=c.height=600;
 ov.append(el("h1",null,"📱 Scannen und deine Sprache wählen"),c,el("p",null,/^file:/.test(link)?"Die Datei ist nur lokal geöffnet. Der QR-Code funktioniert erst auf der Online-Seite (GitHub Pages).":link),knopf("Zum Film",()=>ov.remove(),"haupt"));
 document.body.append(ov);
 const q=new QRLib.QRCode(-1,QRLib.ECL.M);q.addData(link);q.make();
 const x=c.getContext("2d"),n=q.getModuleCount(),z=Math.floor(c.width/(n+6)),o=Math.floor((c.width-z*n)/2);
 x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.fillStyle="#000";
 for(let r=0;r<n;r++)for(let k=0;k<n;k++)if(q.isDark(r,k))x.fillRect(o+k*z,o+r*z,z,z);
}
function tafel(){
 raum=LiveNet.rnd(6);
 netz=new LiveNet.Net(()=>{},()=>sende());netz.sub(raum+"/hallo");
 steuerung();leiste.append(tonKnopf(),wahl(),knopf("📱 QR",qr));
 aufbau();qr();
 document.addEventListener("keydown",e=>{if(e.target.tagName==="SELECT"||e.target.tagName==="BUTTON")return;
  if(e.key===" "){e.preventDefault();start(!laeuft);}else if(e.key==="ArrowRight")gehe(i+1);else if(e.key==="ArrowLeft")gehe(i-1);});
}

/* ---------- Handy ---------- */
function handy(){
 const ov=el("div","tafel"),g=el("div","sprachen");
 ov.append(el("h1",null,"🌍"),g);document.body.append(ov);
 for(const k in SPRACHEN)g.append(knopf(SPRACHEN[k],()=>{
  sprache=k;ov.remove();
  /* Ton im Antipp-Moment freischalten (iPhone) */
  ton.src=url(0);ton.play().then(()=>{if(!laeuft)ton.pause();},()=>{});
  folgen();}));
}
function folgen(){
 const warte=el("div","hinweis",UI.warte[sprache]+"  🎧 "+UI.kopf[sprache]);rtl(warte);
 const selbst=knopf(UI.allein[sprache],()=>{allein=true;warte.remove();selbst.remove();leiste.textContent="";steuerung();leiste.append(tonKnopf(),wahl());gehe(0,true);});
 leiste.append(warte,tonHinweis,selbst,wahl());
 aufbau();
 netz=new LiveNet.Net((topic,m)=>{
  if(allein||topic!==raum||typeof m.i!=="number"||!SZ[m.i])return;
  warte.hidden=!!m.p||m.t>0||m.i>0;
  const neu=m.i!==i,wechsel=m.p!==laeuft;
  laeuft=!!m.p;
  if(neu){i=m.i;t=m.t;ton.pause();zeichne();spiele();}
  else if(wechsel||Math.abs(t-m.t)>1){t=m.t;zeige();spiele();}
 },()=>{});
 netz.sub(raum);
}
if(gast)handy();else tafel();
})();
