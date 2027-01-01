/* Möwen-Duell: Schluss-Effekte, Chat (mit Lehrkraft-Schalter), Handy-Icon. Wird von duell.js benutzt. */
(function(){
const L=['de','vi','ar','es','pt','uk','ru','tr'];
const W={
 naechstes:['Kopf hoch! Beim nächsten Mal klappt es. 💪','Cố lên! Lần sau sẽ được. 💪','لا بأس! ستنجح في المرة القادمة. 💪','¡Ánimo! La próxima vez lo consigues. 💪','Força! Para a próxima consegues. 💪','Не журися! Наступного разу вийде. 💪','Не расстраивайся! В следующий раз получится. 💪','Üzülme! Bir dahaki sefere olur. 💪'],
 dran:['Du bist dran!','Đến lượt bạn!','دورك الآن!','¡Te toca!','É a tua vez!','Твій хід!','Твой ход!','Sıra sende!'],
 chat:['Chat','Trò chuyện','الدردشة','Chat','Conversa','Чат','Чат','Sohbet'],
 mit:['Sei fair und freundlich. Viel Spaß! 😊','Hãy chơi đẹp và thân thiện. Chúc vui! 😊','كن منصفًا ولطيفًا. استمتع! 😊','Juega limpio y sé amable. ¡Diviértete! 😊','Joga limpo e sê simpático. Diverte-te! 😊','Грай чесно й будь привітним. Гарної гри! 😊','Играй честно и будь дружелюбным. Приятной игры! 😊','Adil ve nazik ol. İyi eğlenceler! 😊'],
 senden:['Senden','Gửi','إرسال','Enviar','Enviar','Надіслати','Отправить','Gönder'],
 icon:['Als Icon aufs Handy','Thêm biểu tượng vào điện thoại','أضف أيقونة على الهاتف','Añadir icono al móvil','Adicionar ícone ao telemóvel','Додати значок на телефон','Добавить значок на телефон','Telefona simge ekle'],
 ios:['Tippe unten in Safari auf „Teilen“ (Viereck mit Pfeil), dann auf „Zum Home-Bildschirm“.','Trong Safari, chạm “Chia sẻ”, rồi “Thêm vào MH chính”.','في Safari اضغط «مشاركة» ثم «إضافة إلى الشاشة الرئيسية».','En Safari toca “Compartir” y luego “Añadir a pantalla de inicio”.','No Safari toca em “Partilhar” e depois “Adicionar ao ecrã principal”.','У Safari натисни «Поділитися», потім «На початковий екран».','В Safari нажми «Поделиться», затем «На экран „Домой“».','Safari’de “Paylaş”a, sonra “Ana Ekrana Ekle”ye dokun.'],
 android:['Tippe oben rechts im Browser auf ⋮ und dann auf „Zum Startbildschirm hinzufügen“.','Chạm ⋮ trong trình duyệt, rồi “Thêm vào màn hình chính”.','اضغط ⋮ في المتصفح ثم «إضافة إلى الشاشة الرئيسية».','Toca ⋮ en el navegador y luego “Añadir a pantalla de inicio”.','Toca em ⋮ no navegador e depois “Adicionar ao ecrã principal”.','Натисни ⋮ у браузері, потім «Додати на головний екран».','Нажми ⋮ в браузере, затем «Добавить на главный экран».','Tarayıcıda ⋮, sonra “Ana ekrana ekle”ye dokun.']
};
const ios=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
/* Auf dem iPhone bewusst ohne Manifest: nur so behält das Icon die Adresse mit den gespeicherten Duellen. */
if(!ios){const m=document.createElement('link');m.rel='manifest';m.href='duell/duell.webmanifest';document.head.appendChild(m);}

/* ---------- Schluss: Konfetti für den Gewinner, Regenwolke mit Möwe für die anderen ---------- */
function regen(zeichen,farben,anzahl){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const box=document.createElement('div');box.className='fest';box.setAttribute('aria-hidden','true');
  for(let i=0;i<anzahl;i++){const s=document.createElement('i');
    if(zeichen)s.textContent=zeichen[i%zeichen.length];else s.style.background=farben[i%farben.length];
    s.style.left=Math.random()*100+'%';s.style.animationDelay=Math.random()*1.2+'s';s.style.animationDuration=2.2+Math.random()*1.8+'s';box.appendChild(s);}
  document.body.appendChild(box);setTimeout(()=>box.remove(),5500);
}
function schluss(code,wie){
  const k='md_fest_'+code;try{if(localStorage.getItem(k))return;localStorage.setItem(k,'1');}catch(e){}
  if(wie>0)regen(null,['#ffd34d','#e5534b','#3fbf6a','#4aa3ff','#ff7ad9','#fff'],120);
  else if(wie<0)regen(['🌧️','💧','💧','🪶'],null,30);
  else regen(['🤝','⭐'],null,24);
}
const trost=()=>'<div class="trost" aria-hidden="true">🌧️<br>🐦</div>';

/* ---------- Chat ---------- */
let uhr=0,entwurf='',entwurfCode='';
function stopp(){clearTimeout(uhr);}
/* o: {box, rpc, e:{code,token}, ich, T} */
function chat(o){
  stopp();
  if(entwurfCode!==o.e.code){entwurf='';entwurfCode=o.e.code;}
  const daten={p_code:o.e.code,p_token:o.e.token};
  const male=d=>{
    if(!o.box.isConnected)return false;
    if(!d||!d.an){o.box.innerHTML='';return true;}
    if(!o.box.firstChild){
      o.box.innerHTML='<div class="karte"><h2>💬 '+o.T('chat')+'</h2><div class="verlauf" role="log"></div><p class="klein">'+o.T('mit')+'</p><form><input maxlength="200" autocomplete="off" aria-label="Chat"><button class="gelb">'+o.T('senden')+'</button></form></div>';
      const inp=o.box.querySelector('input'),f=o.box.querySelector('form');inp.value=entwurf;inp.oninput=()=>{entwurf=inp.value;};
      f.onsubmit=async ev=>{ev.preventDefault();const t=inp.value.trim();if(!t)return;const b=f.querySelector('button');b.disabled=true;
        try{const n=await o.rpc('md_chat_senden',Object.assign({p_text:t},daten));inp.value=entwurf='';male(n);}catch(x){}b.disabled=false;};
    }
    const v=o.box.querySelector('.verlauf'),html=d.zeilen.map(z=>'<p class="'+(z.ich===o.ich?'ich':'du')+'"><b></b> <span dir="auto"></span></p>').join('');
    const stand=JSON.stringify(d.zeilen);if(v.dataset.stand===stand)return true;v.dataset.stand=stand;v.innerHTML=html;
    [...v.children].forEach((p,i)=>{p.firstChild.textContent=d.zeilen[i].name+':';p.lastChild.textContent=d.zeilen[i].text;});
    v.scrollTop=v.scrollHeight;return true;
  };
  const hole=async()=>{
    if(!o.box.isConnected)return;
    if(!document.hidden){try{if(!male(await o.rpc('md_chat_holen',daten)))return;}catch(x){if(x==='nichtfrei')return;}}
    uhr=setTimeout(hole,6000);
  };
  hole();
}

/* ---------- Icon auf dem Handy ---------- */
const pack=o=>btoa(unescape(encodeURIComponent(JSON.stringify(o))));
/* Aus dem Icon gestartet: Name und Duelle aus der Adresse übernehmen, Vorhandenes bleibt. */
function uebernehmen(merk){
  const m=location.hash.match(/^#icon=(.+)$/);if(!m)return;
  let d;try{d=JSON.parse(decodeURIComponent(escape(atob(m[1]))));}catch(e){return;}
  ['name','klasse','lang'].forEach(k=>{if(d[k]&&!merk('md_'+k))merk('md_'+k,d[k]);});
  const da=merk('md_duelle')||[];
  (d.duelle||[]).forEach(e=>{if(e&&e.code&&e.token&&!da.some(x=>x.code===e.code))da.push(e);});
  merk('md_duelle',da.slice(0,40));
}
function iconHilfe(o){
  if(ios)history.replaceState(null,'',location.pathname+'#icon='+pack({name:o.merk('md_name'),klasse:o.merk('md_klasse'),lang:o.merk('md_lang'),
    duelle:(o.merk('md_duelle')||[]).filter(e=>e.token!=='bot').slice(0,15).map(e=>({code:e.code,token:e.token,art:e.art}))}));
  o.ziel.innerHTML='<p class="mitte">'+o.T(ios?'ios':'android')+'</p>';
}
window.DUELLX={W,L,schluss,trost,chat,stopp,uebernehmen,iconHilfe};
})();
