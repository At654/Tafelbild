/* Gemeinsamer Kern der Rundenspiele: Raum, Einladungslink, Verschlüsselung, Chat, Klassenlink, Punktekonto.
   Wer das Spiel eröffnet, ist Gastgeber:in – dieses Gerät führt das Spiel. Jedes Spiel setzt window.SPIEL (siehe LIESMICH.md). */
(function(){
"use strict";
const SP=window.SPIEL,$=id=>document.getElementById(id),app=$('app');
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const lies=k=>{try{return JSON.parse(localStorage.getItem(k));}catch(e){return null;}};
const schreib=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}};
const Q=new URLSearchParams(location.search);
const R=(location.hash.match(/r=([a-z0-9]{8,40})/)||[])[1]||null;
const KLASSE=window.RUNDE_MODUS==='klasse';
const K=SP.id+(KLASSE?'_klasse':'');
const SPR=['de','es','pt','ru','vi','ar','tr','uk'];
const SPRACHEN=[['','Deutsch'],['es','Español'],['pt','Português'],['ru','Русский'],['vi','Tiếng Việt'],['ar','العربية'],['tr','Türkçe'],['uk','Українська']];
let sprache=KLASSE?(lies('runde_sprache')||''):'';

/* ---------- Texte. Reihenfolge: de, es, pt, ru, vi, ar, tr, uk (maschinennah, bitte gegenlesen) ---------- */
const TEXTE={
los:['Leinen los!','¡Vamos!','Vamos!','Поехали!','Bắt đầu!','هيا بنا!','Başlayalım!','Поїхали!'],
name:['Wie heißt du?','¿Cómo te llamas?','Como te chamas?','Как тебя зовут?','Bạn tên là gì?','ما اسمك؟','Adın ne?','Як тебе звати?'],
mitspielen:['Mitspielen','Jugar','Jogar','Играть','Tham gia','العب','Katıl','Грати'],
warte:['Warte auf die anderen.','Espera a los demás.','Espera pelos outros.','Подожди остальных.','Hãy đợi những người khác.','انتظر الآخرين.','Diğerlerini bekle.','Зачекай на інших.'],
bord:['Wer ist dabei?','¿Quién juega?','Quem joga?','Кто играет?','Ai đang chơi?','من يلعب؟','Kimler oynuyor?','Хто грає?'],
start:['Spiel starten','Empezar','Começar','Начать игру','Bắt đầu chơi','ابدأ اللعبة','Oyunu başlat','Почати гру'],
nochmal:['Noch ein Spiel','Otra partida','Outro jogo','Ещё раз','Chơi lại','لعبة أخرى','Bir oyun daha','Ще раз'],
regeln:['So wird gespielt','Cómo se juega','Como se joga','Правила игры','Cách chơi','طريقة اللعب','Nasıl oynanır','Як грати'],
einladen:['Einladen: QR-Code scannen oder Link schicken.','Invitar: escanea el código QR o envía el enlace.','Convidar: lê o código QR ou envia o link.','Пригласить: отсканируй QR-код или отправь ссылку.','Mời bạn: quét mã QR hoặc gửi liên kết.','للدعوة: امسح رمز QR أو أرسل الرابط.','Davet et: QR kodu okut ya da linki gönder.','Запросити: відскануй QR-код або надішли посилання.'],
kopie:['Link kopieren','Copiar enlace','Copiar link','Копировать ссылку','Sao chép liên kết','انسخ الرابط','Linki kopyala','Копіювати посилання'],
zuwenig:['Es fehlen noch Personen.','Todavía faltan personas.','Ainda faltam pessoas.','Пока не хватает игроков.','Còn thiếu người chơi.','ما زال هناك لاعبون ناقصون.','Henüz yeterli kişi yok.','Ще бракує гравців.'],
gast:['Spielleitung','Dirige el juego','Dirige o jogo','Ведущий','Chủ trò','مدير اللعبة','Oyunu yöneten','Ведучий'],
suche:['Suche das Spiel …','Buscando la partida…','A procurar o jogo…','Ищу игру…','Đang tìm trò chơi…','جارٍ البحث عن اللعبة…','Oyun aranıyor…','Шукаю гру…'],
laeuft:['Das Spiel läuft schon. Du kannst noch einsteigen.','La partida ya ha empezado. Aún puedes entrar.','O jogo já começou. Ainda podes entrar.','Игра уже идёт. Можно присоединиться.','Trò chơi đã bắt đầu. Bạn vẫn vào được.','بدأت اللعبة. لا يزال بإمكانك الانضمام.','Oyun başladı. Hâlâ katılabilirsin.','Гра вже триває. Ще можна приєднатися.'],
dabei:['Schon dabei:','Ya juegan:','Já jogam:','Уже играют:','Đã tham gia:','المشاركون:','Katılanlar:','Вже грають:'],
erste:['Du bist die erste Person.','Eres la primera persona.','És a primeira pessoa.','Ты первый игрок.','Bạn là người đầu tiên.','أنت أول شخص.','İlk kişi sensin.','Ти перший гравець.'],
sendet:['Wird gesendet …','Enviando…','A enviar…','Отправка…','Đang gửi…','جارٍ الإرسال…','Gönderiliyor…','Надсилання…'],
weg:['Keine Verbindung. Das Spiel muss bei der Spielleitung geöffnet bleiben.','Sin conexión. El juego debe seguir abierto en quien lo dirige.','Sem ligação. O jogo tem de ficar aberto em quem o dirige.','Нет связи. Игра должна быть открыта у ведущего.','Mất kết nối. Chủ trò phải giữ trò chơi mở.','لا يوجد اتصال. يجب أن تبقى اللعبة مفتوحة عند مدير اللعبة.','Bağlantı yok. Oyun, yönetende açık kalmalı.','Немає зв’язку. Гра має бути відкрита у ведучого.']
};
const li=()=>SPR.indexOf(sprache);
const zusatz=a=>{const i=li();return i>0&&a&&a[i]?`<span class="tr" lang="${sprache}" dir="${sprache==='ar'?'rtl':'ltr'}">${esc(a[i])}</span>`:'';};
/* a: Schlüssel oder Liste [de,es,pt,ru,vi,ar,tr,uk] oder einfacher Text -> HTML */
const T=a=>{if(typeof a==='string')a=(SP.texte||{})[a]||TEXTE[a]||[a];return esc(a[0])+zusatz(a);};
const de=a=>Array.isArray(a)?a[0]:String(a);
const sprachwahl=()=>KLASSE?`<p style="text-align:center"><label>🌍 <select id="spr" aria-label="Sprache">${SPRACHEN.map(x=>`<option value="${x[0]}"${x[0]===sprache?' selected':''}>${x[1]}</option>`).join('')}</select></label></p>`:'';

/* ---------- Schalter ---------- */
const FEST=KLASSE&&Q.get('set')==='1';
const CHATS={frei:'frei schreiben',schnell:'nur Schnellantworten',aus:'aus'};
const chatWahl=()=>KLASSE?['schnell','aus','frei']:['frei','schnell','aus'];
function standard(){
  const o={chat:KLASSE?'schnell':'frei'};
  (SP.schalter||[]).forEach(s=>o[s.k]=s.std);
  if(SP.themen)o.themen=SP.themen.std.slice();
  return o;
}
function vorgabe(){
  const o=standard();if(!FEST)return o;
  (SP.schalter||[]).forEach(s=>{const v=Q.get(s.k);if(v===null)return;o[s.k]=s.werte?wert(s,v):v==='1';});
  if(SP.themen&&Q.get('th')!==null)o.themen=Q.get('th').split(',').filter(x=>SP.themen.liste.some(t=>t[0]===x));
  if(CHATS[Q.get('chat')])o.chat=Q.get('chat');
  return o;
}
const wert=(s,v)=>{const w=s.werte.find(w=>String(w[0])===String(v));return w?w[0]:s.std;};
function schalterHtml(o){
  const s=(SP.schalter||[]).map(s=>s.werte?`<label>${esc(s.name)} <select data-o="${s.k}">${s.werte.map(w=>`<option value="${esc(w[0])}"${o[s.k]===w[0]?' selected':''}>${esc(w[1])}</option>`).join('')}</select></label>`:`<label><input type="checkbox" data-o="${s.k}"${o[s.k]?' checked':''}>${esc(s.name)}</label>`).join('');
  const th=SP.themen?`<div><small>${esc(SP.themen.name)}:</small><div class="module">${SP.themen.liste.map(t=>`<label><input type="checkbox" data-th="${esc(t[0])}"${o.themen.includes(t[0])?' checked':''}>${esc(t[1])}</label>`).join('')}</div></div>`:'';
  return `<div class="schalter">${s}<label>💬 Chat <select data-o="chat">${chatWahl().map(c=>`<option value="${c}"${o.chat===c?' selected':''}>${CHATS[c]}</option>`).join('')}</select></label>${th}</div>`;
}
function schalterLesen(f){
  const o={};
  f.querySelectorAll('[data-o]').forEach(x=>{const k=x.dataset.o,s=(SP.schalter||[]).find(s=>s.k===k);o[k]=x.type==='checkbox'?x.checked:s&&s.werte?wert(s,x.value):x.value;});
  if(SP.themen)o.themen=[...f.querySelectorAll('[data-th]:checked')].map(x=>x.dataset.th);
  return o;
}
function klassenlink(){
  const o=schalterLesen($('lk')),p=new URLSearchParams({set:'1',join:'1'});
  Object.keys(o).forEach(k=>{if(k==='themen')p.set('th',o[k].join(','));else p.set(k,typeof o[k]==='boolean'?(o[k]?'1':'0'):o[k]);});
  return location.origin+location.pathname+'?'+p+(window.PKK?PKK.q():'');
}
function qrMalen(cv,text){
  const x=cv.getContext('2d'),q=new QRLib.QRCode(-1,QRLib.ECL.M);q.addData(text);q.make();
  const n=q.getModuleCount(),z=Math.floor(cv.width/(n+4)),o=Math.floor((cv.width-z*n)/2);
  x.fillStyle='#fff';x.fillRect(0,0,cv.width,cv.height);x.fillStyle='#000';
  for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(q.isDark(r,c))x.fillRect(o+c*z,o+r*z,z,z);
}

/* ---------- Seite ohne Raum ---------- */
function titel(inhalt){
  app.innerHTML=`<div class="mitte"><h1>${esc(SP.name)}</h1><p class="unter">${T(SP.unter)}</p>${SP.titelbild||''}${inhalt}</div>`;
}
const regeln=()=>`<details class="box"><summary>${T('regeln')}</summary><ul>${SP.regeln.map(r=>`<li>${T(r)}</li>`).join('')}</ul></details>`;
const neuesSpiel=()=>{
  const r=LiveNet.rnd(16);
  schreib('runde_host_'+r,{G:{phase:'lobby',players:[],opt:vorgabe(),s:{},runde:0},seq:0,chat:[]});schreib('runde_letzter_'+K,r);
  location.hash='r='+r;location.reload();
};
if(!R){
  const zeig=()=>{
    if(!KLASSE&&!Zugang.ok()){titel(`<div class="box"><p>Zum Mitspielen brauchst du den <b>Einladungslink</b>. Frag die Person, die das Spiel eröffnet.</p><p><a href="index.html">Ich bin die Gastgeberin →</a></p></div>`);return;}
    const alt=lies('runde_letzter_'+K);
    titel(`${sprachwahl()}<button class="gelb breit" id="neu">Neues Spiel für die Gruppe</button>${alt&&lies('runde_host_'+alt)?'<button class="breit" id="weiterspielen">Letztes Spiel fortsetzen</button>':''}${regeln()}${KLASSE&&!FEST?`<details class="box" id="lk"><summary>Für die Lehrkraft: Schalter und Klassenlink</summary>${schalterHtml(standard())}<button class="gelb breit" id="lkKopie">Klassenlink kopieren</button><canvas id="lkQr" width="330" height="330"></canvas><p class="link" id="lkLink"></p></details>`:''}${KLASSE?'':'<p><a href="index.html">← zum Spieleabend</a></p>'}`);
    $('neu').onclick=neuesSpiel;
    if($('weiterspielen'))$('weiterspielen').onclick=()=>{location.hash='r='+alt;location.reload();};
    if($('spr'))$('spr').onchange=e=>{sprache=e.target.value;schreib('runde_sprache',sprache);zeig();};
    const f=$('lk');
    if(f){
      const neu=()=>{const l=klassenlink();$('lkLink').textContent=l;qrMalen($('lkQr'),l);};
      f.addEventListener('change',neu);f.addEventListener('toggle',neu);
      $('lkKopie').onclick=()=>{neu();const l=klassenlink();navigator.clipboard.writeText(l).then(()=>{$('lkKopie').textContent='Kopiert ✓';},()=>prompt('Link kopieren:',l));};
    }
  };
  zeig();
  window.addEventListener('hashchange',()=>location.reload());
  return;
}
window.addEventListener('hashchange',()=>location.reload());

/* ---------- Identität, Schlüssel, Netz ---------- */
const P=Q.get('p')||''; /* nur zum Testen: mehrere Personen in einem Browser */
let ICH=lies('runde_ich_'+R+P);
if(!ICH){ICH={pid:'p'+LiveNet.rnd(10),name:''};schreib('runde_ich_'+R+P,ICH);}
const HOST=P?null:lies('runde_host_'+R);
const einladung=()=>location.origin+location.pathname+(KLASSE?'?join=1'+(window.PKK?PKK.q():''):'')+'#r='+R;
let schluessel=null,raum='',net=null,S=null,letzterStand=0,offen=null,bild='',start=!!HOST;
/* Merkzettel dieses Geräts für diesen Raum (z. B. eigene Eingaben) */
const lokal=lies('runde_lokal_'+R+P)||{};
const merke=()=>schreib('runde_lokal_'+R+P,lokal);
const b64=u=>{let s='';for(const x of u)s+=String.fromCharCode(x);return btoa(s);};
const unb64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const hash=t=>crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));
async function sende(topic,obj,retain){
  const iv=crypto.getRandomValues(new Uint8Array(12));
  const d=await crypto.subtle.encrypt({name:'AES-GCM',iv},schluessel,new TextEncoder().encode(JSON.stringify(obj)));
  return net.pub(raum+'/'+topic,{i:b64(iv),d:b64(new Uint8Array(d))},retain);
}
async function empfang(topic,p){
  let m;try{m=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:unb64(p.i)},schluessel,unb64(p.d))));}catch(e){return;}
  const t=topic.split('/')[1];
  if(t==='c')chatRein(m);
  else if(t==='a'&&HOST)hostAktion(m);
  else if(t==='s'&&!HOST)zustandRein(m);
}

/* ---------- Gastgeber:in ---------- */
const gesehen={},erledigt=(HOST&&HOST.acks)||[];
const sicht=G=>Object.assign({},G,{s:SP.sicht&&G.phase!=='lobby'?SP.sicht(G):G.s});
function online(){const t=Date.now();return HOST.G.players.map(p=>p.pid).filter(id=>id===ICH.pid||t-(gesehen[id]||0)<16000);}
function hostStand(){
  HOST.seq=Math.max(HOST.seq+1,Date.now());HOST.acks=erledigt.slice(-80);schreib('runde_host_'+R,HOST);
  const m={seq:HOST.seq,G:sicht(HOST.G),acks:HOST.acks,online:online(),host:ICH.pid};
  S=JSON.parse(JSON.stringify(m));sende('s',m,true);zeichne();
}
function pokalPruefen(vorher){
  if(KLASSE||HOST.G.phase!=='ende'||vorher==='ende'||!window.Pokal||!SP.sieger)return;
  Pokal.sieg(SP.sieger(HOST.G)||[]);
}
function spielStart(G){G.phase='spiel';G.runde=0;G.s={};SP.start(G);}
function hostAktion(m){
  if(!m||!m.pid||!m.a)return;
  const G=HOST.G,a=m.a,war=online().includes(m.pid);gesehen[m.pid]=Date.now();
  if(a.t==='ping'){if(!war&&G.players.some(p=>p.pid===m.pid))hostStand();return;}
  if(a.t==='hallo'){hostStand();return;}
  if(erledigt.includes(m.aid)){hostStand();return;}
  erledigt.push(m.aid);if(erledigt.length>300)erledigt.splice(0,150);
  const chef=m.pid===ICH.pid,vorher=G.phase;
  if(a.t==='join'){
    const name=String(a.name||'').trim().slice(0,16);if(!name)return;
    const alt=G.players.find(p=>p.pid===m.pid)||G.players.find(p=>p.name.toLowerCase()===name.toLowerCase());
    if(alt&&alt.pid===m.pid){}
    else if(alt){ /* Wiederkommen mit neuem Gerät: nur wenn das alte nicht mehr da ist */
      if(online().includes(alt.pid)){hostStand();return;}
      const neu=m.pid,weg=alt.pid;
      /* überall im Spielstand die alte Kennung ersetzen */
      HOST.G=JSON.parse(JSON.stringify(G).split(weg).join(neu));
    }else if(G.players.length<(SP.max||12)){
      G.players.push({pid:m.pid,name,punkte:0});
      if(G.phase!=='lobby'&&SP.neuDabei)SP.neuDabei(G,m.pid);
    }
  }else if(a.t==='opt'){if(chef&&G.phase==='lobby')Object.assign(G.opt,a.opt);}
  else if(a.t==='raus'){if(chef&&G.phase==='lobby')G.players=G.players.filter(p=>p.pid!==a.wer||p.pid===ICH.pid);}
  else if(a.t==='start'){if(chef&&G.phase==='lobby'&&G.players.length>=SP.min)spielStart(G);}
  else if(a.t==='nochmal'){if(chef&&G.phase==='ende'){G.players.forEach(p=>p.punkte=0);G.phase='lobby';G.s={};G.partie=(G.partie||0)+1;}}
  else if(G.phase==='spiel'&&G.players.some(p=>p.pid===m.pid)){
    if(m.zug!=null&&m.zug!==G.runde){hostStand();return;} /* verspätet aus einer früheren Runde */
    SP.aktion(G,m.pid,a,{chef,online:online()});
  }
  pokalPruefen(vorher);
  hostStand();
}

/* ---------- Mitspielen ---------- */
function tu(a){
  const m={pid:ICH.pid,aid:LiveNet.rnd(10),a,zug:S&&S.G&&S.G.phase==='spiel'?S.G.runde:null};
  if(HOST){hostAktion(m);return;}
  offen={m,n:0};sende('a',m);zeichne();
}
function zustandRein(m){
  if(S&&m.seq<S.seq)return;
  S=m;letzterStand=Date.now();
  if(offen&&m.acks.includes(offen.m.aid))offen=null;
  zeichne();
}

/* ---------- Chat ---------- */
const SCHNELL=KLASSE?['👍','😂','😮','👏','Gut gemacht!','Noch einmal?','Warte kurz!']:['👍','😂','😮','👏','Gut gemacht!','Noch eine Runde!','Warte kurz!','Ha!'];
const chatArt=()=>(S&&S.G&&S.G.opt.chat)||'aus';
let neuZahl=0;const gehabt=new Set();
function chatRein(n){
  if(!n||!n.mid2||gehabt.has(n.mid2)||chatArt()==='aus')return;gehabt.add(n.mid2);
  if(chatArt()==='schnell'&&!SCHNELL.includes(n.text))return;
  if(HOST){HOST.chat=(HOST.chat||[]).concat(n).slice(-40);schreib('runde_host_'+R,HOST);}
  const d=document.createElement('div');d.className='m'+(n.pid===ICH.pid?' ich2':'');
  const b=document.createElement('b');b.textContent=n.name;d.appendChild(b);d.appendChild(document.createTextNode(String(n.text).slice(0,240)));
  $('verlauf').appendChild(d);$('verlauf').scrollTop=1e9;
  if($('chat').hidden&&n.pid!==ICH.pid){neuZahl++;$('neuZahl').textContent=neuZahl;$('neuZahl').hidden=false;}
}
function chatSenden(text){
  const p=S&&S.G.players.find(p=>p.pid===ICH.pid);if(!p||!text.trim())return;
  const n={mid2:LiveNet.rnd(10),pid:ICH.pid,name:p.name,text:text.trim().slice(0,240)};
  chatRein(n);sende('c',n);
}
$('schnell').innerHTML=SCHNELL.map(t=>`<button type="button">${esc(t)}</button>`).join('');
$('schnell').onclick=e=>{const b=e.target.closest('button');if(b)chatSenden(b.textContent);};
$('chatForm').onsubmit=e=>{e.preventDefault();if(chatArt()==='frei')chatSenden($('chatText').value);$('chatText').value='';};
$('knopfChat').onclick=()=>{$('chat').hidden=!$('chat').hidden;neuZahl=0;$('neuZahl').hidden=true;$('verlauf').scrollTop=1e9;};
$('chatZu').onclick=()=>{$('chat').hidden=true;};

/* ---------- Zeichnen ---------- */
/* Ersetzt die Seite nur bei Änderungen; getippte Eingaben und der Cursor bleiben erhalten. */
function setze(html){
  if(html===bild)return false;
  const werte={},akt=document.activeElement,fid=akt&&app.contains(akt)?akt.id:'';
  let pos=null;try{pos=akt.selectionStart;}catch(e){}
  app.querySelectorAll('input[type=text][id],textarea[id]').forEach(x=>werte[x.id]=[x.value,x.dataset.runde]);
  app.innerHTML=html;bild=html;
  Object.keys(werte).forEach(id=>{const x=$(id);if(x&&x.dataset.runde===werte[id][1])x.value=werte[id][0];});
  if(fid&&$(fid)){$(fid).focus({preventScroll:true});try{if(pos!=null)$(fid).setSelectionRange(pos,pos);}catch(e){}}
  return true;
}
function kontext(){
  const G=S.G,ich=G.players.find(p=>p.pid===ICH.pid);
  return {G,s:G.s,opt:G.opt,ich,chef:!!HOST,online:S.online,lokal,merke,tu,T,de,esc,klasse:KLASSE,sprache,warten:!!offen,neu:()=>zeichne(),
    spieler:pid=>G.players.find(p=>p.pid===pid),name:pid=>{const p=G.players.find(p=>p.pid===pid);return p?p.name:'?';}};
}
function zeichne(){
  const G=S&&S.G,ich=G&&G.players.find(p=>p.pid===ICH.pid);
  $('knopfChat').hidden=!(ich&&start&&chatArt()!=='aus');
  if(chatArt()==='aus')$('chat').hidden=true;
  $('chatForm').hidden=chatArt()!=='frei';
  if(!start){
    if($('los'))return;
    titel(`${sprachwahl()}<button class="gelb breit" id="los">${T('los')}</button>${regeln()}`);
    $('los').onclick=()=>{start=true;bild='';zeichne();};
    if($('spr'))$('spr').onchange=e=>{sprache=e.target.value;schreib('runde_sprache',sprache);app.innerHTML='';zeichne();};
    return;
  }
  if(!ich){
    const laeuft=G&&G.phase!=='lobby';
    const status=!G?T('suche'):laeuft?T('laeuft'):G.players.length?T('dabei')+' '+esc(G.players.map(p=>p.name).join(', ')):T('erste');
    if($('nameForm')){$('status').innerHTML=status;return;}
    titel(`<form id="nameForm" class="box"><label for="name"><b>${T('name')}</b></label><input type="text" id="name" maxlength="16" autocomplete="nickname" value="${esc(ICH.name||lies('runde_name')||'')}" placeholder="Vorname oder Spitzname" required><button class="gelb breit">${T('mitspielen')}</button><p id="status" role="status">${status}</p></form>`);
    bild='';
    $('nameForm').onsubmit=e=>{e.preventDefault();const n=$('name').value.trim();if(!n)return;ICH.name=n;schreib('runde_ich_'+R+P,ICH);schreib('runde_name',n);tu({t:'join',name:n});};
    return;
  }
  const chef=!!HOST,gast=G.players.find(p=>p.pid===S.host);
  const weg=!chef&&Date.now()-letzterStand>13000;
  const wegText=weg?`<div class="hinweis">⚠️ ${T('weg')}${gast?' ('+esc(gast.name)+')':''}</div>`:'';
  if(G.phase==='lobby'){
    const neu=setze(`${wegText}<div class="mitte"><h2>${T('bord')}</h2><ul class="namen">${G.players.map(p=>`<li>${esc(p.name)}${p.pid===ICH.pid?' (du)':''}<span>${p.pid===S.host?'⚓ '+T('gast'):chef?`<button data-raus="${p.pid}" aria-label="${esc(p.name)} entfernen">✕</button>`:S.online.includes(p.pid)?'✓':'⚪'}</span></li>`).join('')}</ul>
    <div class="box"><p><b>${T('einladen')}</b></p><canvas id="qr" width="330" height="330"></canvas><p class="link">${esc(einladung())}</p><button id="kopie" class="breit">${T('kopie')}</button></div>
    ${chef?(FEST?'<p><small>Die Schalter sind durch den Klassenlink festgelegt.</small></p>':`<details class="box" id="opt"${HOST.auf?' open':''}><summary>Schalter</summary>${schalterHtml(G.opt)}</details>`)+`<button class="gelb breit" id="startK" ${G.players.length<SP.min?'disabled':''}>${G.players.length<SP.min?`${T('zuwenig')} (${G.players.length}/${SP.min})`:T('start')}</button>`:`<div class="hinweis warte">${T('warte')}</div>`}${regeln()}</div>`);
    if(neu){
      qrMalen($('qr'),einladung());
      $('kopie').onclick=()=>navigator.clipboard.writeText(einladung()).then(()=>{$('kopie').textContent='Kopiert ✓';},()=>prompt('Link kopieren:',einladung()));
      if($('startK'))$('startK').onclick=()=>tu({t:'start'});
      app.querySelectorAll('[data-raus]').forEach(b=>b.onclick=()=>tu({t:'raus',wer:b.dataset.raus}));
      const d=$('opt');
      if(d){d.ontoggle=()=>{HOST.auf=d.open;};d.onchange=()=>tu({t:'opt',opt:schalterLesen(d)});}
    }
    return;
  }
  const c=kontext();
  const extra=G.phase==='ende'?(chef?`<div class="mitte"><button class="gelb breit" id="nochmalK">${T('nochmal')}</button></div>`:`<div class="hinweis warte">${T('warte')}</div>`):'';
  const html=wegText+(offen?`<div class="hinweis warte">${T('sendet')}</div>`:'')+SP.zeige(c)+extra;
  if(setze(html)){
    if($('nochmalK'))$('nochmalK').onclick=()=>tu({t:'nochmal'});
    if(SP.binden)SP.binden(c,app);
  }
}
/* Knöpfe mit data-tu='{"t":"…"}' schicken die Aktion direkt ab. */
app.addEventListener('click',e=>{
  const b=e.target.closest('[data-tu]');if(!b||b.disabled||!S||offen)return;
  tu(JSON.parse(b.dataset.tu));
});

(async function(){
  const h=[...new Uint8Array(await hash('raum:'+R))].map(x=>x.toString(16).padStart(2,'0')).join('');
  raum=h.slice(0,20);
  schluessel=await crypto.subtle.importKey('raw',await hash('schluessel:'+R),'AES-GCM',false,['encrypt','decrypt']);
  let an=false;
  net=new LiveNet.Net(empfang,c=>{
    const jetzt=c.up>0;
    if(jetzt&&!an){if(HOST)hostStand();else sende('a',{pid:ICH.pid,a:{t:'hallo'}});}
    an=jetzt;
  });
  net.sub(raum+'/c');net.sub(raum+(HOST?'/a':'/s'));
  if(HOST){S={seq:HOST.seq,G:sicht(HOST.G),acks:[],online:online(),host:ICH.pid};(HOST.chat||[]).forEach(chatRein);}
  if(LiveNet.broker==='bc'){if(HOST)hostStand();else sende('a',{pid:ICH.pid,a:{t:'hallo'}});}
  zeichne();
  if(KLASSE&&window.PKK&&SP.sieger)PKK.sieger(()=>{
    const G=S&&S.G,ich=G&&G.players.find(p=>p.pid===ICH.pid);
    if(!G||G.phase!=='ende'||!ich)return null;
    return (SP.sieger(G)||[]).includes(ich.name)?[ich.name]:null;
  });
  if(HOST&&SP.takt)setInterval(()=>{const v=HOST.G.phase;if(v==='spiel'&&SP.takt(HOST.G,Date.now())){pokalPruefen(v);hostStand();}},1000);
  let n=0;
  setInterval(()=>{n++;
    if(HOST){if(n%2===0)hostStand();}
    else{sende('a',offen&&offen.n++<20?offen.m:{pid:ICH.pid,a:{t:S?'ping':'hallo'}});zeichne();}
  },3000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden){if(HOST)hostStand();else sende('a',{pid:ICH.pid,a:{t:'hallo'}});}});
})();
})();
