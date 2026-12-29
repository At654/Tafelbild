/* Modulfilm: kurzer vertonter Erklärfilm vor einem Modul.
   Szenen mit „frage“ halten am Ende an: Alle antworten am Handy, dann wird aufgelöst. Buchung über punkte_konto.js.
   ?solo=1 – allein ansehen und antworten.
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
 loesen:{de:"Auflösen",vi:"Xem đáp án",ar:"إظهار الحل",tr:"Cevabı göster",es:"Ver solución",pt:"Ver solução",uk:"Показати відповідь",ru:"Показать ответ"},
 weiter:{de:"Weiter",vi:"Tiếp",ar:"التالي",tr:"Devam",es:"Seguir",pt:"Continuar",uk:"Далі",ru:"Дальше"},
 gewaehlt:{de:"Gespeichert. Warte auf die anderen.",vi:"Đã lưu. Chờ các bạn khác.",ar:"تم الحفظ. انتظر الآخرين.",tr:"Kaydedildi. Diğerlerini bekle.",es:"Guardado. Espera a los demás.",pt:"Guardado. Espera pelos outros.",uk:"Збережено. Зачекай на інших.",ru:"Сохранено. Подожди остальных."},
 antworten:{de:"haben geantwortet",vi:"đã trả lời",ar:"أجابوا",tr:"cevapladı",es:"han contestado",pt:"responderam",uk:"відповіли",ru:"ответили"},
 dabei:{de:"Handys dabei",vi:"điện thoại đã vào",ar:"هواتف متصلة",tr:"telefon bağlı",es:"móviles conectados",pt:"telemóveis ligados",uk:"телефонів під’єднано",ru:"телефонов подключено"},
 richtig:{de:"✅ Richtig!",vi:"✅ Đúng!",ar:"✅ صحيح!",tr:"✅ Doğru!",es:"✅ ¡Correcto!",pt:"✅ Certo!",uk:"✅ Правильно!",ru:"✅ Верно!"},
 falsch:{de:"❌ Leider falsch.",vi:"❌ Tiếc quá, sai rồi.",ar:"❌ للأسف خطأ.",tr:"❌ Maalesef yanlış.",es:"❌ No es correcto.",pt:"❌ Não está certo.",uk:"❌ На жаль, неправильно.",ru:"❌ К сожалению, неверно."},
 spaeter:{de:"Die Auflösung kommt im Film.",vi:"Lời giải có trong phim.",ar:"الحل سيأتي في الفيلم.",tr:"Cevap filmde gelecek.",es:"La solución sale en el vídeo.",pt:"A solução aparece no filme.",uk:"Відповідь буде у фільмі.",ru:"Ответ будет в фильме."},
 ton:{de:"Für Ton hier tippen",vi:"Chạm để bật tiếng",ar:"اضغط لتشغيل الصوت",tr:"Ses için dokun",es:"Toca para oír",pt:"Toca para ouvir",uk:"Натисни, щоб увімкнути звук",ru:"Нажми, чтобы включить звук"}};
const app=document.getElementById("app");
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;};
const knopf=(text,fn,cls)=>{const b=el("button",cls,text);b.type="button";b.onclick=fn;return b;};
const gast=P.get("r");
const SOLO=P.has("solo");
/* ph: 0 Film läuft · 1 Frage offen · 3 wird geschlossen · 2 aufgelöst */
let ph=0,frageSig="",hatTon=true;
const meine={},spieler=new Map(),stimmen=[],ich=Math.random().toString(36).slice(2,10);
let bildBox=null,rateBox=null,bildAlt="",allein=false,sprache="de",i=0,laeuft=false,t=0,zuletzt=performance.now(),tonAn=true,netz=null,raum=gast,gesendet=0;
const ton=new Audio();ton.preload="auto";
const url=n=>SZ[n].ton?SZ[n].ton.replace("{l}",sprache):"audio/film/"+F.name+"/"+sprache+"_"+n+".mp3";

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
 nr.textContent=(i+1)+" / "+SZ.length;document.documentElement.lang=sprache;frageSig="";zeige();frageZeigen();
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
 const svg=FILMBILD[s.bild](!laeuft&&t===0&&i>0?1:sek/s.dauer,sek,s);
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
function sende(){if(netz&&!gast){gesendet=performance.now();netz.pub(raum,{i,p:laeuft,t:Math.round(t*100)/100,ph},true);}}
function gehe(n,weiter){i=Math.max(0,Math.min(SZ.length-1,n));t=0;ph=0;if(weiter!=null)laeuft=weiter;ton.pause();zeichne();spiele();knoepfe();sende();}
function start(an){
 if(an&&ph===1){aufloesen();return;}
 if(ph===3)return;
 if(an&&ph===2){if(i<SZ.length-1)gehe(i+1,true);else{ph=0;gehe(0,true);}return;}
 laeuft=an;if(an&&t>=SZ[i].dauer&&(i===SZ.length-1||SZ[i].stopp)){gehe(i===SZ.length-1?0:i+1,true);return;}spiele();knoepfe();sende();}

function tick(){
 const jetzt=performance.now(),dt=(jetzt-zuletzt)/1000;zuletzt=jetzt;
 if(laeuft){t+=dt;
  if(t>=SZ[i].dauer){
   if(gast&&!allein)t=SZ[i].dauer;          /* Handy wartet auf die Tafel */
   else if(SZ[i].frage){t=SZ[i].dauer;if(!ph){laeuft=false;ph=1;knoepfe();sende();frageZeigen();}}
   else if(i<SZ.length-1&&!SZ[i].stopp)gehe(i+1);
   else{t=SZ[i].dauer;start(false);}}
  zeige();}
 if(netz&&!gast&&jetzt-gesendet>2000)sende();
}
let bPlay=null;
function knoepfe(){if(bPlay)bPlay.textContent=ph===1||ph===3?"✔ "+UI.loesen[sprache]:ph===2?"▶ "+UI.weiter[sprache]:laeuft?"⏸ Pause":"▶ Start";}

/* ---------- Stopp-Fragen ---------- */
/* Kurz warten, bevor die Lösung erscheint: so zählt auch die letzte Antwort fürs Punktekonto. */
function aufloesen(){
 if(ph!==1)return;ph=3;sende();frageZeigen();
 const szene=i;setTimeout(()=>{if(ph===3&&i===szene){ph=2;knoepfe();sende();frageZeigen();}},1300);
}
function anwesend(){const j=Date.now();return [...spieler.keys()].filter(c=>j-spieler.get(c)<15000);}
function antworte(k){
 if(ph!==1||meine[i]!==undefined)return;meine[i]=k;
 if(netz&&gast&&!allein)netz.pub(raum+"/a",{c:ich,i,a:k});
 frageZeigen();if(allein)aufloesen();
}
function frageZeigen(){
 const s=SZ[i],f=s.frage;let box=stage.querySelector(".frage");
 if(!f||!ph){if(box)box.remove();frageSig="";return;}
 const tafelAnsicht=!gast&&!allein,da=tafelAnsicht?anwesend():[],st=stimmen[i]||new Map();
 const n=da.filter(c=>st.has(c)).length;
 if(tafelAnsicht&&ph===1&&da.length&&n===da.length){aufloesen();return;}
 const sig=[i,ph,sprache,meine[i],n,da.length,st.size].join("|");
 if(box&&sig===frageSig)return;frageSig=sig;
 if(!box){box=el("div","frage");stage.append(box);}
 box.textContent="";
 const zwei=(obj,tag,cls)=>{const e=el(tag,cls);if(tafelAnsicht){e.append(el("span",null,obj.de));if(sprache!=="de")e.append(rtl(el("small",null,obj[sprache])));}
  else{e.append(rtl(el("span",null,obj[sprache])));if(sprache!=="de")e.append(el("small",null,obj.de));}return e;};
 box.append(zwei(f.q,"h2"));
 f.o.forEach((o,k)=>{
  const b=zwei(o,"button","opt");b.type="button";
  if(meine[i]===k)b.classList.add("meine");
  if(ph===2&&f.ok===k)b.classList.add("ok");
  if(ph===2&&f.ok!=null&&meine[i]===k&&f.ok!==k)b.classList.add("nein");
  if(tafelAnsicht&&ph===2)b.append(el("b","zahl",String([...st.values()].filter(v=>v===k).length)));
  b.disabled=tafelAnsicht||ph!==1||meine[i]!==undefined;b.onclick=()=>antworte(k);box.append(b);});
 if(tafelAnsicht){
  box.append(el("p","zaehler",ph===1?(da.length?"✋ "+n+" / "+da.length+" "+UI.antworten[sprache]:"📱 0 "+UI.dabei[sprache]):"📱 "+da.length+" "+UI.dabei[sprache]));
  box.append(knopf(ph===2?"▶ "+UI.weiter[sprache]:"✔ "+UI.loesen[sprache],()=>start(true),"haupt"));
 }else{
  if(ph===2){box.append(rtl(el("p","zaehler",f.ok==null?UI.spaeter[sprache]:UI[meine[i]===f.ok?"richtig":"falsch"][sprache])));
   if(allein&&i<SZ.length-1)box.append(knopf("▶ "+UI.weiter[sprache],()=>start(true),"haupt"));}
  else if(meine[i]!==undefined)box.append(rtl(el("p","zaehler",UI.gewaehlt[sprache])));
 }
 if(ph===2&&f.erkl)box.append(zwei(f.erkl,"p","erkl"));
}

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
 const link=location.href.split(/[?#]/)[0]+"?r="+raum+(window.LiveNet&&LiveNet.broker?"&broker="+encodeURIComponent(LiveNet.broker):"")+(window.PKK?PKK.q():"");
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
 netz=new LiveNet.Net((topic,m)=>{
  if(topic!==raum+"/a"||!m.c)return;spieler.set(m.c,Date.now());
  if(SZ[m.i]&&SZ[m.i].frage&&typeof m.a==="number"){const st=stimmen[m.i]||(stimmen[m.i]=new Map());
   if(!st.has(m.c)&&(m.i!==i||ph<2))st.set(m.c,m.a);}
  frageZeigen();
 },()=>sende());netz.sub(raum+"/a");
 setInterval(frageZeigen,1000);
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
 if(SOLO){allein=true;steuerung();leiste.append(tonKnopf(),wahl());aufbau();gehe(0,true);return;}
 leiste.append(warte,tonHinweis,selbst,wahl());
 aufbau();
 netz=new LiveNet.Net((topic,m)=>{
  if(allein||topic!==raum||typeof m.i!=="number"||!SZ[m.i])return;
  warte.hidden=!!m.p||m.t>0||m.i>0;
  const neu=m.i!==i,wechsel=m.p!==laeuft,phNeu=(m.ph||0)!==ph;
  laeuft=!!m.p;ph=m.ph||0;
  if(neu){i=m.i;t=m.t;ton.pause();zeichne();spiele();}
  else{if(wechsel||Math.abs(t-m.t)>1){t=m.t;zeige();spiele();}if(phNeu)frageZeigen();}
 },()=>{});
 netz.sub(raum);
 /* Anwesenheit melden; die letzte Antwort mitschicken, falls sie verloren ging */
 const da=()=>{if(!allein)netz.pub(raum+"/a",{c:ich,i,a:meine[i]});};
 setTimeout(da,1500);setInterval(da,4000);
}
/* Punktekonto: nur auf den Handys, ein Punkt je richtig beantworteter Frage zählt in die Wertung */
/* Allein angesehen (Link aus der Übersicht): Die Schüler buchen selbst, ohne Schalter der Lehrkraft. */
if(SOLO&&!gast)window.PKK_ALLEIN=true;
if((gast||SOLO)&&window.PKK&&SZ.some(s=>s.frage&&s.frage.ok!=null))PKK.runden({anzahl:SZ.length,stand:()=>({rid:gast||"solo",cur:i,rev:ph===2}),
 antwort:k=>meine[k],wert:(k,v)=>{const f=SZ[k].frage;return !f||f.ok==null?null:(v===f.ok?1:0);}});
if(gast||SOLO)handy();else tafel();
})();
