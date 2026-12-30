/* Spielekiste: gemeinsamer Kern (Start, Raum per Link/QR, Computer-Mitspieler, Sprachen, Fachfrage, Chat).
   Ein Spiel meldet sich mit Kiste.spiel({...}) an, siehe tools/kiste/ANLEITUNG.md. */
window.Kiste=(function(){
"use strict";
const LANGS={de:'Deutsch',vi:'Tiếng Việt',ar:'العربية',es:'Español',pt:'Português',uk:'Українська',ru:'Русский',tr:'Türkçe'};
const KLASSE=window.KISTE_MODUS==='klasse';
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const q=new URLSearchParams(location.search);
const hash=new URLSearchParams(location.hash.slice(1));
let G=null,app=null,lang='de';
function store(k,v){try{if(v===undefined)return localStorage.getItem('kiste_'+k);localStorage.setItem('kiste_'+k,v);}catch(e){return null;}}
/* Übersetzen: t({de,vi,..}, ersetzungen) */
function t(o,vars){if(o==null)return'';let s=typeof o==='string'?o:(o[G&&G.nurDeutsch?'de':lang]||o.de||'');
  if(vars)for(const k in vars)s=s.split('{'+k+'}').join(vars[k]);return s;}
const W=(de,vi,ar,es,pt,uk,ru,tr)=>({de,vi,ar,es,pt,uk,ru,tr});
const U={
 name:W('Dein Name','Tên của bạn','اسمك','Tu nombre','O teu nome','Твоє ім’я','Твоё имя','Adın'),
 neu:W('Raum eröffnen (eigene Geräte)','Mở phòng (mỗi người một máy)','افتح غرفة (كل لاعب بجهازه)','Abrir sala (cada uno con su móvil)','Abrir sala (cada um no seu telemóvel)','Відкрити кімнату (у кожного свій пристрій)','Открыть комнату (у каждого своё устройство)','Oda aç (herkes kendi cihazında)'),
 ein:W('An einem Gerät spielen','Chơi trên một máy','العب على جهاز واحد','Jugar en un solo dispositivo','Jogar num só aparelho','Грати на одному пристрої','Играть на одном устройстве','Tek cihazda oyna'),
 beitreten:W('Mitspielen','Tham gia','انضم','Unirse','Entrar','Приєднатися','Присоединиться','Katıl'),
 tafel:W('Ich bin nur die Tafel (spiele nicht mit)','Tôi chỉ là bảng (không chơi)','أنا الشاشة فقط (لا ألعب)','Solo soy la pizarra (no juego)','Sou só o quadro (não jogo)','Я лише дошка (не граю)','Я только доска (не играю)','Ben sadece tahtayım (oynamıyorum)'),
 computer:W('Computer-Mitspieler dazu','Thêm người chơi máy','أضف لاعباً حاسوبياً','Añadir jugador automático','Juntar jogador automático','Додати комп’ютерного гравця','Добавить компьютерного игрока','Bilgisayar oyuncusu ekle'),
 person:W('Person dazu','Thêm người','أضف شخصاً','Añadir persona','Juntar pessoa','Додати людину','Добавить человека','Kişi ekle'),
 start:W('Spiel starten','Bắt đầu chơi','ابدأ اللعبة','Empezar','Começar','Почати гру','Начать игру','Oyunu başlat'),
 wartet:W('Warte, bis das Spiel startet …','Chờ trò chơi bắt đầu …','انتظر حتى تبدأ اللعبة …','Espera a que empiece …','Espera que o jogo comece …','Зачекай на початок гри …','Подожди начала игры …','Oyunun başlamasını bekle …'),
 scan:W('Mit dem Handy scannen oder Link schicken:','Quét bằng điện thoại hoặc gửi liên kết:','امسح بالهاتف أو أرسل الرابط:','Escanea con el móvil o envía el enlace:','Lê com o telemóvel ou envia a ligação:','Відскануй телефоном або надішли посилання:','Отсканируй телефоном или отправь ссылку:','Telefonla tara veya bağlantıyı gönder:'),
 kopieren:W('Link kopieren','Sao chép liên kết','انسخ الرابط','Copiar enlace','Copiar ligação','Копіювати посилання','Копировать ссылку','Bağlantıyı kopyala'),
 kopiert:W('Kopiert','Đã sao chép','تم النسخ','Copiado','Copiado','Скопійовано','Скопировано','Kopyalandı'),
 regeln:W('Spielregeln','Luật chơi','قواعد اللعبة','Reglas','Regras','Правила гри','Правила игры','Oyun kuralları'),
 dran:W('{n} ist dran','Đến lượt {n}','دور {n}','Le toca a {n}','É a vez de {n}','Ходить {n}','Ходит {n}','Sıra: {n}'),
 du:W('Du bist dran!','Đến lượt bạn!','دورك الآن!','¡Te toca!','É a tua vez!','Твій хід!','Твой ход!','Sıra sende!'),
 weiter:W('Gib das Gerät an {n}','Đưa máy cho {n}','أعط الجهاز إلى {n}','Pasa el dispositivo a {n}','Passa o aparelho a {n}','Передай пристрій: {n}','Передай устройство: {n}','Cihazı ver: {n}'),
 bereit:W('Ich bin {n}','Tôi là {n}','أنا {n}','Soy {n}','Sou {n}','Я {n}','Я {n}','Ben {n}'),
 nochmal:W('Neue Runde','Ván mới','جولة جديدة','Otra partida','Nova partida','Нова гра','Новая игра','Yeni tur'),
 gewonnen:W('Gewonnen: {n}','Người thắng: {n}','الفائز: {n}','Gana: {n}','Ganhou: {n}','Переміг(ла): {n}','Победил(а): {n}','Kazanan: {n}'),
 geschafft:W('Zusammen geschafft!','Cả nhóm đã thành công!','نجحتم معاً!','¡Lo habéis logrado juntos!','Conseguiram juntos!','Разом впоралися!','Вместе справились!','Birlikte başardınız!'),
 verloren:W('Diesmal nicht geschafft. Noch einmal?','Lần này chưa được. Thử lại?','لم تنجحوا هذه المرة. مرة أخرى؟','Esta vez no. ¿Otra vez?','Desta vez não. Outra vez?','Цього разу не вийшло. Ще раз?','В этот раз не вышло. Ещё раз?','Bu sefer olmadı. Tekrar?'),
 remis:W('Unentschieden','Hòa','تعادل','Empate','Empate','Нічия','Ничья','Berabere'),
 frage:W('Fachfrage','Câu hỏi chuyên môn','سؤال في التخصص','Pregunta de la materia','Pergunta da matéria','Фахове запитання','Вопрос по теме','Meslek sorusu'),
 richtig:W('Richtig!','Đúng!','صحيح!','¡Correcto!','Certo!','Правильно!','Правильно!','Doğru!'),
 falsch:W('Leider falsch. Richtig ist: {n}','Sai rồi. Đáp án đúng: {n}','خطأ. الصحيح: {n}','Incorrecto. Lo correcto: {n}','Errado. O certo: {n}','Неправильно. Правильно: {n}','Неверно. Правильно: {n}','Yanlış. Doğrusu: {n}'),
 ok:W('Weiter','Tiếp','متابعة','Seguir','Continuar','Далі','Дальше','Devam'),
 fragen:W('Mit Fachfragen aus','Kèm câu hỏi từ','مع أسئلة من','Con preguntas de','Com perguntas de','Із запитаннями з','С вопросами из','Sorular'),
 ohne:W('ohne Fachfragen','không có câu hỏi','بدون أسئلة','sin preguntas','sem perguntas','без запитань','без вопросов','sorusuz'),
 ersatz:W('Computer übernimmt für {n}','Máy chơi thay {n}','الحاسوب يلعب بدل {n}','El ordenador juega por {n}','O computador joga por {n}','Комп’ютер грає за {n}','Компьютер играет за {n}','{n} yerine bilgisayar oynasın'),
 getrennt:W('Verbindung wird aufgebaut …','Đang kết nối …','جارٍ الاتصال …','Conectando …','A ligar …','З’єднання …','Подключение …','Bağlanıyor …'),
 voll:W('Das Spiel läuft schon oder ist voll.','Trò chơi đã bắt đầu hoặc đã đủ người.','اللعبة بدأت أو اكتملت.','La partida ya empezó o está llena.','O jogo já começou ou está cheio.','Гра вже йде або місць немає.','Игра уже идёт или мест нет.','Oyun başladı ya da dolu.'),
 zurueck:W('Zur Übersicht','Về trang chính','العودة','Volver','Voltar','Назад','Назад','Geri'),
 frageZahl:W('zu wenige Spieler','chưa đủ người chơi','عدد اللاعبين غير كافٍ','faltan jugadores','faltam jogadores','замало гравців','мало игроков','oyuncu az'),
};

/* ---------- Töne ---------- */
let ac=null;
function ton(f,d,typ,wann){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+(wann||0);
  o.type=typ||'sine';o.frequency.value=f;g.gain.setValueAtTime(.18,s);g.gain.exponentialRampToValueAtTime(.001,s+(d||.2));o.connect(g);g.connect(ac.destination);o.start(s);o.stop(s+(d||.2));}catch(e){}}

/* ---------- Fachfrage ---------- */
function thema(){const F=window.KISTE_FRAGEN||{};return S.thema&&F[S.thema]?S.thema:'';}
let letzte=[];
function frage(cb){
  const F=window.KISTE_FRAGEN||{},th=thema();
  if(!KLASSE||!th){cb(null);return;}
  const L=F[th].fragen;let i,n=0;do{i=Math.floor(Math.random()*L.length);}while(letzte.includes(i)&&++n<40);
  letzte.push(i);if(letzte.length>Math.min(15,L.length-1))letzte.shift();
  const f=L[i],perm=f.o.map((_,k)=>k).sort(()=>Math.random()-.5);
  const zwei=o=>lang==='de'||!o[lang]?esc(o.de):esc(o[lang])+'<small lang="de" dir="ltr">'+esc(o.de)+'</small>';
  const d=document.createElement('div');d.className='kiOverlay';
  d.innerHTML=`<div class="kiKarte" role="dialog" aria-modal="true"><p class="kiKopf">${esc(t(U.frage))} · ${esc(F[th].name)}</p><h3>${zwei(f.f)}</h3>${perm.map(k=>`<button class="kiBtn kiHell" data-k="${k}">${zwei(f.o[k])}</button>`).join('')}<div class="kiErg" aria-live="polite"></div></div>`;
  document.body.appendChild(d);
  d.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{
    const ok=+b.dataset.k===f.r;d.querySelectorAll('[data-k]').forEach(x=>{x.disabled=true;if(+x.dataset.k===f.r)x.classList.add('kiGut');});
    if(!ok)b.classList.add('kiSchlecht');
    ton(ok?660:200,.25);if(ok)ton(880,.3,'sine',.15);
    const e=d.querySelector('.kiErg');e.innerHTML=`<p><b>${ok?esc(t(U.richtig)):esc(t(U.falsch,{n:t(f.o[f.r])}))}</b></p>${f.e&&f.e.de?'<p>'+zwei(f.e)+'</p>':''}<button class="kiBtn">${esc(t(U.ok))}</button>`;
    e.querySelector('button').onclick=()=>{d.remove();cb(ok);};
    e.scrollIntoView({block:'nearest'});
  });
}

/* ---------- Zustand ---------- */
const S={rolle:null,raum:null,key:null,sp:[],ich:-1,tafel:false,s:null,sicht:null,lauf:0,thema:'',lokal:{},zeigt:-1,chat:[],net:null,cid:null,offen:false,botT:null};
const zufall=n=>Math.floor(Math.random()*n);
/* Stärke der Computer-Mitspieler – nur privat wählbar; im Unterricht bleiben beide Werte false */
const stufe=()=>KLASSE||!G.stufen?'':(store('stufe')==='profi'?'profi':'anfaenger');
const ctx=()=>({rnd:zufall,klasse:KLASSE,profi:stufe()==='profi',anfaenger:stufe()==='anfaenger',misch:a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=zufall(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;},spieler:S.sp.map(p=>({name:p.name,bot:!!p.bot}))});

/* ---------- Netz (verschlüsselt, Schlüssel steht nur im Link) ---------- */
const enc=new TextEncoder(),dec=new TextDecoder();
const b64=u=>{let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(s);};
const unb64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
let aes=null,kette=Promise.resolve(),sendeKette=Promise.resolve();
async function schluessel(){const h=await crypto.subtle.digest('SHA-256',enc.encode('kiste:'+S.key));aes=await crypto.subtle.importKey('raw',h,'AES-GCM',false,['encrypt','decrypt']);}
function sende(topic,obj){sendeKette=sendeKette.then(async()=>{const iv=crypto.getRandomValues(new Uint8Array(12));
  const c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},aes,enc.encode(JSON.stringify(obj))));
  S.net.pub(S.raum+'/'+topic,{iv:b64(iv),c:b64(c)});}).catch(e=>console.error(e));}
function empfang(topic,p){kette=kette.then(async()=>{let m;try{m=JSON.parse(dec.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:unb64(p.iv)},aes,unb64(p.c))));}catch(e){return;}
  const art=topic.split('/')[1];
  if(art==='z'&&S.rolle==='host')vomGast(m);else if(art==='h'&&S.rolle==='gast')vomHost(m);else if(art==='c'){if(m.von!==S.cid)chatDazu(m);}
}).catch(e=>console.error(e));}
async function verbinde(){await schluessel();S.net=new LiveNet.Net(empfang,()=>{const b=document.getElementById('kiNetz');if(b)b.textContent=S.net.count().up?'':t(U.getrennt);
    if(S.net&&S.net.count().up&&S.rolle==='gast')hallo();});
  if(S.rolle==='host')S.net.sub(S.raum+'/z');else S.net.sub(S.raum+'/h');S.net.sub(S.raum+'/c');}
function hallo(){sende('z',{art:'hallo',cid:S.cid,name:S.name});}

/* ---------- Host ---------- */
function vomGast(m){
  let i=S.sp.findIndex(p=>p.cid===m.cid);
  if(m.art==='hallo'){
    if(i<0&&!S.s&&S.sp.length<G.max){S.sp.push({name:String(m.name||'?').slice(0,16),cid:m.cid,bot:false});i=S.sp.length-1;ton(520,.15);}
    verteile();if(!S.s)zeichne();return;
  }
  if(m.art==='zug'&&i>=0&&S.s&&m.lauf===S.lauf)ziehe(i,m.a);
}
function sichtFuer(i){return G.sicht?G.sicht(S.s,i):S.s;}
function verteile(){
  if(S.rolle!=='host'||!S.net)return;
  const sp=S.sp.map(p=>({name:p.name,bot:p.bot,cid:p.cid}));
  if(!S.s){sende('h',{art:'lobby',sp,thema:S.thema});return;}
  S.sp.forEach((p,i)=>{if(p.cid&&p.cid!==S.cid&&!p.bot)sende('h',{art:'stand',an:p.cid,sp,ich:i,lauf:S.lauf,v:S.v,thema:S.thema,s:sichtFuer(i)});});
  if(S.sp.length<G.max)sende('h',{art:'zu',sp});
}
function vomHost(m){
  if(m.sp&&m.art!=='stand'&&!S.s){S.sp=m.sp;S.ich=S.sp.findIndex(p=>p.cid===S.cid);S.thema=m.thema||'';
    S.voll=S.ich<0&&(m.art==='zu'||S.sp.length>=G.max);zeichne();return;}
  if(m.art==='stand'&&m.an===S.cid){
    if(m.lauf===S.lauf&&m.v<S.v)return;
    if(m.lauf!==S.lauf)S.lokal={};
    S.sp=m.sp;S.ich=m.ich;S.lauf=m.lauf;S.v=m.v;S.thema=m.thema;S.s=m.s;zeichne();}
}
function starte(){
  if(S.sp.length<G.min)return;
  S.lauf=Date.now();S.v=0;S.lokal={};S.zeigt=-1;S.s=G.start(S.sp.length,ctx());verteile();zeichne();botLauf();
}
function ziehe(i,a){
  if(!S.s||G.ende(S.s))return false;
  if(!G.dran(S.s).includes(i))return false;
  if(G.zug(S.s,i,a,ctx())===false)return false;
  S.v++;verteile();zeichne();botLauf();return true;
}
function botLauf(){
  clearTimeout(S.botT);
  if(S.rolle==='gast'||!S.s||G.ende(S.s))return;
  const i=G.dran(S.s).find(k=>S.sp[k]&&S.sp[k].bot);
  if(i===undefined)return;
  S.botT=setTimeout(()=>{if(!S.s)return;const a=G.bot(S.s,i,ctx());if(a==null||!ziehe(i,a))console.warn('Computerzug nicht möglich',a);},q.get('schnell')?20:(G.botPause||1100));
}
function send(i,a){
  if(S.rolle==='gast'){sende('z',{art:'zug',cid:S.cid,lauf:S.lauf,a});return;}
  ziehe(i,a);
}
/* An einem Gerät: die Person, die gerade dran ist. Sonst: ich. */
function werBinIch(){
  if(S.rolle!=='lokal')return S.ich;
  const d=G.dran(S.s).filter(k=>!S.sp[k].bot);
  if(d.includes(S.zeigt))return S.zeigt;
  return d.length?d[0]:S.zeigt;
}

/* ---------- Chat ---------- */
const SCHNELL=['👍','👏','😂','😮','🤔','🙈','🔥','⏳'];
function chatDazu(m){S.chat.push({n:String(m.n).slice(0,16),x:String(m.x).slice(0,200)});if(S.chat.length>40)S.chat.shift();if(!S.offen)S.neu=(S.neu||0)+1;chatMalen();ton(900,.08);}
function chatSenden(x){x=x.trim();if(!x)return;const m={von:S.cid,n:S.name||'Tafel',x};sende('c',m);chatDazu(m);S.neu=0;chatMalen();}
function chatBauen(){
  if(document.getElementById('kiChatKnopf'))return;
  const k=document.createElement('button');k.id='kiChatKnopf';k.setAttribute('aria-label','Chat');
  const c=document.createElement('section');c.id='kiChat';c.hidden=true;
  c.innerHTML=`<div id="kiVerlauf" aria-live="polite"></div><div class="kiSchnell">${SCHNELL.map(e=>`<button type="button">${e}</button>`).join('')}</div>${KLASSE?'':'<form><input maxlength="200" aria-label="Nachricht" placeholder="…" autocomplete="off"><button>➤</button></form>'}`;
  document.body.append(k,c);
  k.onclick=()=>{S.offen=!S.offen;S.neu=0;c.hidden=!S.offen;chatMalen();};
  c.querySelectorAll('.kiSchnell button').forEach(b=>b.onclick=()=>chatSenden(b.textContent));
  const f=c.querySelector('form');if(f)f.onsubmit=e=>{e.preventDefault();const i=f.querySelector('input');chatSenden(i.value);i.value='';};
  chatMalen();
}
function chatMalen(){const k=document.getElementById('kiChatKnopf');if(!k)return;k.innerHTML='💬'+(S.neu?`<span>${S.neu}</span>`:'');
  const v=document.getElementById('kiVerlauf');v.innerHTML=S.chat.map(m=>`<p><b>${esc(m.n)}:</b> <bdi>${esc(m.x)}</bdi></p>`).join('');v.scrollTop=v.scrollHeight;}

/* ---------- Oberfläche ---------- */
function kopf(){
  const sprachen=G.nurDeutsch?'':`<select id="kiLang" aria-label="Sprache">${Object.keys(LANGS).map(l=>`<option value="${l}" ${l===lang?'selected':''}>${LANGS[l]}</option>`).join('')}</select>`;
  return `<header class="kiOben"><h1><span aria-hidden="true">${G.icon}</span> ${esc(t(G.name))}</h1>${sprachen}</header>`;
}
const regeln=()=>`<details class="kiRegeln" ${S.regelnAuf?'open':''}><summary>${esc(t(U.regeln))}</summary><ul>${t(G.regeln)}</ul></details>`;
function einladung(){const u=new URL(location.href);u.hash='r='+S.raum+'.'+S.key;u.searchParams.delete('join');
  if(KLASSE){u.searchParams.set('join','1');if(window.PKK){const p=new URLSearchParams(PKK.q().slice(1));if(p.get('pk'))u.searchParams.set('pk',p.get('pk'));}}return u.href;}
function rahmen(html){
  app.dir=lang==='ar'&&!G.nurDeutsch?'rtl':'ltr';document.documentElement.lang=G.nurDeutsch?'de':lang;
  app.innerHTML=kopf()+html;
  const l=document.getElementById('kiLang');if(l)l.onchange=()=>{lang=l.value;store('lang',lang);zeichne();};
  const d=app.querySelector('.kiRegeln');if(d)d.ontoggle=()=>{S.regelnAuf=d.open;};
}
function themaWahl(){
  const F=window.KISTE_FRAGEN;if(!KLASSE||!F||G.ohneThema)return'';
  return `<label class="kiZeile">${esc(t(U.fragen))} <select id="kiThema"><option value="">${esc(t(U.ohne))}</option>${Object.keys(F).map(k=>`<option value="${k}" ${k===S.thema?'selected':''}>${esc(F[k].name)}</option>`).join('')}</select></label>`;
}
function startSeite(){
  const beitritt=S.rolle==='gast';
  rahmen(`<div class="kiKasten"><p class="kiKurz">${esc(t(G.kurz))}</p>${regeln()}
   <label class="kiZeile">${esc(t(U.name))} <input id="kiName" maxlength="16" value="${esc(store('name')||'')}" autocomplete="off"></label>
   ${beitritt?`<button class="kiBtn" id="kiBei">${esc(t(U.beitreten))}</button>`:
   `<button class="kiBtn" id="kiNeu">${esc(t(U.neu))}</button><button class="kiBtn kiHell" id="kiEin">${esc(t(U.ein))}</button>
    <label class="kiZeile"><input type="checkbox" id="kiTafel"> ${esc(t(U.tafel))}</label>`}
   ${!KLASSE?'<p><a href="index.html">← '+esc(t(U.zurueck))+'</a></p>':''}</div>`);
  const name=()=>{const n=document.getElementById('kiName').value.trim()||(LANGS[lang]?'Spieler '+(10+zufall(90)):'?');store('name',n);return n;};
  const g=id=>document.getElementById(id);
  if(beitritt){g('kiBei').onclick=async()=>{S.name=name();S.beigetreten=true;zeichne();chatBauen();await verbinde();};return;}
  g('kiNeu').onclick=async()=>{S.rolle='host';S.tafel=g('kiTafel').checked;S.name=name();S.raum=LiveNet.rnd(8);S.key=LiveNet.rnd(16);
    S.sp=S.tafel?[]:[{name:S.name,cid:S.cid,bot:false}];S.ich=S.tafel?-1:0;zeichne();chatBauen();await verbinde();};
  g('kiEin').onclick=()=>{S.rolle='lokal';S.name=name();S.sp=[{name:S.name,bot:false}];S.ich=0;zeichne();};
}
function lobby(){
  const host=S.rolle!=='gast',online=S.rolle!=='lokal';
  rahmen(`<div class="kiKasten">${online&&host?`<p>${esc(t(U.scan))}</p><div id="kiQr"></div><p class="kiLink" dir="ltr">${esc(einladung())}</p><button class="kiBtn kiHell" id="kiKopie">${esc(t(U.kopieren))}</button>`:''}
   <p id="kiNetz" class="kiHinweis">${online&&(!S.net||!S.net.count().up)?esc(t(U.getrennt)):''}</p>
   <ol class="kiListe">${S.sp.map((p,i)=>`<li>${p.bot?'🤖':'🙂'} ${esc(p.name)} ${host&&(i>0||S.tafel)?`<button class="kiWeg" data-i="${i}" aria-label="entfernen">✕</button>`:''}</li>`).join('')}</ol>
   ${host?`${S.sp.length<G.max?(S.rolle==='lokal'?`<div class="kiZeile"><input id="kiMehr" maxlength="16" aria-label="${esc(t(U.name))}" placeholder="${esc(t(U.name))}"><button class="kiBtn kiHell" id="kiPerson">${esc(t(U.person))}</button></div>`:'')+`<button class="kiBtn kiHell" id="kiBot">${esc(t(U.computer))}</button>`:''}
   ${stufe()&&S.sp.some(p=>p.bot)?`<label class="kiZeile">🤖 Computer-Stärke <select id="kiStufe"><option value="anfaenger"${stufe()==='anfaenger'?' selected':''}>Anfänger</option><option value="profi"${stufe()==='profi'?' selected':''}>Profi</option></select></label>`:''}
   ${themaWahl()}<button class="kiBtn" id="kiStart" ${S.sp.length<G.min?'disabled':''}>${esc(t(U.start))} (${S.sp.length}/${G.max})</button>${S.sp.length<G.min?`<p class="kiHinweis">${esc(t(U.frageZahl))} (min. ${G.min})</p>`:''}`
   :`<p class="kiHinweis">${esc(t(S.voll?U.voll:U.wartet))}</p>`}${regeln()}</div>`);
  const g=id=>document.getElementById(id);
  if(!host)return;
  const qr=g('kiQr');if(qr&&window.qrcode){const c=qrcode(0,'M');c.addData(einladung());c.make();qr.innerHTML=c.createSvgTag({cellSize:5,margin:4,scalable:true});}
  if(g('kiKopie'))g('kiKopie').onclick=e=>{navigator.clipboard.writeText(einladung()).then(()=>{e.target.textContent=t(U.kopiert);});};
  if(g('kiBot'))g('kiBot').onclick=()=>{const N=['Robo-Möwe','Robo-Robbe','Robo-Krabbe','Robo-Frosch','Robo-Igel','Robo-Eule'];S.sp.push({name:N.find(n=>!S.sp.some(p=>p.name===n))||'Robo '+S.sp.length,bot:true});verteile();zeichne();};
  if(g('kiPerson'))g('kiPerson').onclick=()=>{const n=g('kiMehr').value.trim()||'Spieler '+(S.sp.length+1);S.sp.push({name:n,bot:false});zeichne();};
  app.querySelectorAll('.kiWeg').forEach(b=>b.onclick=()=>{S.sp.splice(+b.dataset.i,1);verteile();zeichne();});
  if(g('kiStufe'))g('kiStufe').onchange=e=>{store('stufe',e.target.value);zeichne();};
  if(g('kiThema'))g('kiThema').onchange=e=>{S.thema=e.target.value;store('thema',S.thema);verteile();};
  g('kiStart').onclick=starte;
}
function spielSeite(){
  const lokal=S.rolle==='lokal',s=S.s;
  const ende=G.ende(s),dran=ende?[]:G.dran(s);
  let ich=lokal?werBinIch():S.ich;
  const menschen=S.sp.filter(p=>!p.bot).length;
  if(lokal&&G.geheim&&menschen>1&&!ende&&dran.includes(ich)&&!S.sp[ich].bot&&S.zeigt!==ich){
    rahmen(`<div class="kiKasten kiMitte"><h2>${esc(t(U.weiter,{n:S.sp[ich].name}))}</h2><button class="kiBtn" id="kiIch">${esc(t(U.bereit,{n:S.sp[ich].name}))}</button></div>`);
    document.getElementById('kiIch').onclick=()=>{S.zeigt=ich;S.lokal={};zeichne();};return;
  }
  if(lokal){if(!G.geheim)S.zeigt=ich;else if(S.zeigt<0&&menschen===1)S.zeigt=S.sp.findIndex(p=>!p.bot);}
  const darf=!ende&&dran.includes(ich)&&ich>=0&&!(S.sp[ich]&&S.sp[ich].bot);
  /* Computer am Zug und mehrere Menschen an einem Gerät: nichts Geheimes zeigen */
  const sichtIch=lokal?(G.geheim?(menschen>1&&dran.some(i=>S.sp[i].bot)&&!darf?-1:S.zeigt):ich):ich;
  const sicht=S.rolle==='gast'?s:sichtFuer(G.geheim&&menschen>1&&!lokal&&S.tafel?-1:sichtIch);
  let status='';
  if(ende){const wer=(ende.sieger||[]).map(i=>S.sp[i]&&S.sp[i].name).filter(Boolean).join(', ');
    status=`<div class="kiEnde"><h2>${ende.remis?'🤝 '+esc(t(U.remis)):ende.coop?esc(t(ende.gewonnen?U.geschafft:U.verloren)):'🏆 '+esc(t(U.gewonnen,{n:wer}))}</h2>${ende.text?'<p>'+esc(t(ende.text,ende.vars))+'</p>':''}${S.rolle!=='gast'?`<button class="kiBtn" id="kiNochmal">${esc(t(U.nochmal))}</button>`:''}</div>`;}
  else status=`<p class="kiDran ${darf?'kiJetzt':''}" aria-live="polite">${darf&&!(lokal&&menschen>1)?esc(t(U.du)):esc(t(U.dran,{n:dran.map(i=>S.sp[i]&&S.sp[i].name).join(', ')}))}</p>`;
  const offline=S.rolle==='host'&&!ende?dran.filter(i=>!S.sp[i].bot&&S.sp[i].cid&&S.sp[i].cid!==S.cid):[];
  rahmen(`${status}<p id="kiNetz" class="kiHinweis"></p><div id="kiBrett"></div>${offline.length?offline.map(i=>`<button class="kiBtn kiKlein" data-ersatz="${i}">🤖 ${esc(t(U.ersatz,{n:S.sp[i].name}))}</button>`).join(''):''}${regeln()}`);
  app.querySelectorAll('[data-ersatz]').forEach(b=>b.onclick=()=>{const i=+b.dataset.ersatz;S.sp[i].bot=true;S.sp[i].cid=null;verteile();zeichne();botLauf();});
  const n=document.getElementById('kiNochmal');if(n)n.onclick=starte;
  const lauf=S.lauf;
  G.zeichne(document.getElementById('kiBrett'),sicht,{ich:sichtIch,darf,spieler:S.sp,lokal:S.lokal,t,esc,ton,ende,klasse:KLASSE,lang,
    send:a=>{if(lauf===S.lauf)send(ich,a);},
    frage:cb=>{if(document.querySelector('.kiOverlay'))return;frage(ok=>{if(lauf===S.lauf)cb(ok);});},
    neu:zeichne});
}
function zeichne(){
  if(S.s){spielSeite();}
  else if(!S.rolle||(S.rolle==='gast'&&!S.beigetreten))startSeite();
  else lobby();
}
function spiel(def){
  G=def;app=document.getElementById('app');
  const w=store('lang')||(navigator.language||'de').slice(0,2);lang=LANGS[w]&&!def.nurDeutsch?w:'de';
  document.title=def.name.de+(KLASSE?'':' (privat)');
  S.cid=LiveNet.rnd(10);S.thema=store('thema')||'';
  const r=(hash.get('r')||'').split('.');
  if(r.length===2){S.rolle='gast';S.raum=r[0];S.key=r[1];}
  if(!KLASSE&&S.rolle!=='gast'&&window.Zugang&&!Zugang.ok()){location.replace('index.html');return;}
  /* Punktekonto: Titel beginnt mit dem Lernfeld der gewählten Fragen, sonst zählt der Punkt in keinem Lernfeld */
  if(KLASSE)window.PKK_TITEL=()=>{const th=thema();return th?th.replace('WISO','WiSo')+' · '+def.name.de:'';};
  if(KLASSE&&window.PKK){PKK.sieger(()=>{const e=S.s&&def.ende(S.s);if(!e)return null;
    const wer=e.coop?(e.gewonnen?S.sp.map((_,i)=>i):[]):(e.sieger||[]);
    const l=wer.filter(i=>!S.sp[i].bot&&(S.rolle==='lokal'||i===S.ich||S.rolle==='host'&&S.tafel)).map(i=>S.sp[i].name);return l.length?l:null;});}
  zeichne();
}
return {spiel,t,W,esc,LANGS,_S:S};
})();
