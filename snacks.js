/* Kranich-Häppchen: Lernen im Chat-Format. Genutzt von allen *_Snacks.html; Daten in snacks/. */
(function(){'use strict';
const chat=document.getElementById('chat');
if(!window.SNACK){chat.textContent='⚠️ Die Datendatei fehlt.';return;}
const {fach,sprachen,M,T,W}=window.SNACK;
const name=m=>'Modul '+m+(M[m].titel?': '+M[m].titel:'');
const SPR=['de','vi','ar','tr','es','pt','uk','ru'];
const SPRNAME={de:'Deutsch',vi:'+ Tiếng Việt',ar:'+ العربية',tr:'+ Türkçe',es:'+ Español',pt:'+ Português',uk:'+ Українська',ru:'+ Русский'};
/* Oberflächentexte in der Reihenfolge von SPR */
const txt=s=>Object.fromEntries(s.split('¦').map((x,i)=>[SPR[i],x]));
const UI={
 hallo:txt('Hallo! Ich bin Kim. Such dir ein Modul aus.¦Xin chào! Mình là Kim. Hãy chọn một bài.¦مرحبًا! أنا كيم. اختر وحدة.¦Merhaba! Ben Kim. Bir modül seç.¦¡Hola! Soy Kim. Elige un módulo.¦Olá! Sou Kim. Escolhe um módulo.¦Привіт! Я Кім. Обери модуль.¦Привет! Я Ким. Выбери модуль.'),
 tipp:txt('Unterstrichene Wörter kannst du antippen.¦Bạn có thể chạm vào các từ gạch chân.¦يمكنك لمس الكلمات المسطّرة.¦Altı çizili kelimelere dokunabilirsin.¦Puedes tocar las palabras subrayadas.¦Podes tocar nas palavras sublinhadas.¦Підкреслені слова можна торкнути.¦Подчёркнутые слова можно нажать.'),
 weiter:txt('Verstanden 👍¦Đã hiểu¦فهمت¦Anladım¦Entendido¦Percebi¦Зрозуміло¦Понятно'),
 richtig:txt('Richtig! ✅¦Đúng rồi!¦صحيح!¦Doğru!¦¡Correcto!¦Certo!¦Правильно!¦Правильно!'),
 falsch:txt('Noch nicht. Richtig ist:¦Chưa đúng. Đáp án đúng là:¦ليس بعد. الإجابة الصحيحة:¦Henüz değil. Doğrusu:¦Todavía no. Lo correcto es:¦Ainda não. O certo é:¦Ще ні. Правильно:¦Пока нет. Правильно:'),
 nochmal:txt('Diese Fragen üben wir jetzt noch einmal.¦Bây giờ mình luyện lại các câu này.¦سنتدرّب على هذه الأسئلة مرة أخرى.¦Bu soruları şimdi bir daha çalışalım.¦Vamos a repasar estas preguntas.¦Vamos treinar estas perguntas outra vez.¦Тепер повторимо ці запитання.¦Теперь повторим эти вопросы.'),
 kunde:txt('Jetzt kommt Kundschaft! Was machst oder sagst du?¦Có khách đến! Bạn làm gì hoặc nói gì?¦جاء زبون! ماذا تفعل أو تقول؟¦Müşteri geldi! Ne yaparsın, ne dersin?¦¡Llega un cliente! ¿Qué haces o dices?¦Chega um cliente! O que fazes ou dizes?¦Прийшов клієнт! Що ти зробиш або скажеш?¦Пришёл клиент! Что ты сделаешь или скажешь?'),
 eigen:txt('Schreib zuerst deine eigene Antwort auf Deutsch.¦Trước hết hãy tự viết câu trả lời bằng tiếng Đức.¦اكتب أولًا إجابتك بالألمانية.¦Önce kendi cevabını Almanca yaz.¦Primero escribe tu propia respuesta en alemán.¦Primeiro escreve a tua resposta em alemão.¦Спершу напиши власну відповідь німецькою.¦Сначала напиши свой ответ по-немецки.'),
 senden:txt('Abschicken ➤¦Gửi¦إرسال¦Gönder¦Enviar¦Enviar¦Надіслати¦Отправить'),
 vergleich:txt('Vergleiche mit deiner Antwort. Welche ist am besten?¦So với câu của bạn. Câu nào tốt nhất?¦قارن بإجابتك. أيها الأفضل؟¦Cevabınla karşılaştır. En iyisi hangisi?¦Compara con tu respuesta. ¿Cuál es la mejor?¦Compara com a tua resposta. Qual é a melhor?¦Порівняй зі своєю відповіддю. Яка найкраща?¦Сравни со своим ответом. Какой лучше?'),
 nochEinmal:txt('Probier es noch einmal.¦Thử lại nhé.¦حاول مرة أخرى.¦Bir daha dene.¦Inténtalo otra vez.¦Tenta outra vez.¦Спробуй ще раз.¦Попробуй ещё раз.'),
 fertig:txt('Geschafft! Zeig diesen Bildschirm deiner Lehrerin.¦Xong rồi! Hãy cho cô giáo xem màn hình này.¦أحسنت! أرِ هذه الشاشة لمعلمتك.¦Başardın! Bu ekranı öğretmenine göster.¦¡Lo lograste! Enseña esta pantalla a tu profesora.¦Conseguiste! Mostra este ecrã à tua professora.¦Готово! Покажи цей екран учительці.¦Готово! Покажи этот экран учительнице.')
,
 situation:txt('Jetzt kommt eine Situation aus dem Alltag.¦Bây giờ là một tình huống thực tế.¦والآن موقف من الحياة العملية.¦Şimdi günlük hayattan bir durum.¦Ahora viene una situación real.¦Agora vem uma situação real.¦Тепер ситуація з життя.¦Теперь ситуация из жизни.'),
 code:txt('Dein Punktekonto-Code (dann werden Punkte automatisch gebucht)¦Mã tài khoản điểm của bạn (điểm sẽ tự động được ghi)¦رمز رصيد نقاطك (تُسجَّل النقاط تلقائيًا)¦Puan hesabı kodun (puanlar otomatik yazılır)¦Tu código de la cuenta de puntos (los puntos se anotan solos)¦O teu código da conta de pontos (os pontos são registados automaticamente)¦Твій код рахунку балів (бали запишуться самі)¦Твой код счёта баллов (баллы запишутся сами)'),
 ok:txt('Code prüfen¦Kiểm tra mã¦تحقق من الرمز¦Kodu kontrol et¦Comprobar código¦Verificar código¦Перевірити код¦Проверить код'),
 falschCode:txt('Code nicht gefunden.¦Không tìm thấy mã.¦لم يتم العثور على الرمز.¦Kod bulunamadı.¦Código no encontrado.¦Código não encontrado.¦Код не знайдено.¦Код не найден.'),
 netz:txt('Keine Verbindung. Versuche es noch einmal.¦Không có kết nối. Hãy thử lại.¦لا يوجد اتصال. حاول مرة أخرى.¦Bağlantı yok. Tekrar dene.¦Sin conexión. Inténtalo de nuevo.¦Sem ligação. Tenta outra vez.¦Немає з’єднання. Спробуй ще раз.¦Нет соединения. Попробуй ещё раз.'),
 gebucht:txt('Punkte im Punktekonto eingetragen.¦Đã ghi điểm vào tài khoản.¦تم تسجيل النقاط في رصيدك.¦Puanlar hesabına yazıldı.¦Puntos anotados en tu cuenta.¦Pontos registados na tua conta.¦Бали записано в рахунок.¦Баллы записаны в счёт.'),
 schon:txt('Schon gebucht. Jedes Spiel und jeder Test zählt nur einmal.¦Đã ghi rồi. Mỗi trò chơi và bài kiểm tra chỉ tính một lần.¦تم التسجيل من قبل. كل لعبة وكل اختبار يُحتسب مرة واحدة فقط.¦Zaten yazıldı. Her oyun ve test yalnızca bir kez sayılır.¦Ya está anotado. Cada juego y cada test solo cuenta una vez.¦Já registado. Cada jogo e cada teste só conta uma vez.¦Уже записано. Кожна гра й кожен тест враховуються лише один раз.¦Уже записано. Каждая игра и каждый тест засчитываются только один раз.'),
 vorhanden:txt('Deine Lehrerin hat hier schon Punkte eingetragen.¦Cô giáo đã ghi điểm cho phần này rồi.¦سجّلت معلّمتك نقاطًا هنا بالفعل.¦Öğretmenin burada zaten puan girmiş.¦Tu profesora ya ha anotado puntos aquí.¦A tua professora já registou pontos aqui.¦Вчителька вже записала тут бали.¦Учительница уже записала здесь баллы.')
};
/* ===== Punktekonto (dieselbe Datenbank wie punktekonto_buchen.js) ===== */
const SB_URL='https://ujbeugydrnmgawdubmts.supabase.co', SB_KEY='sb_publishable_GVxSlGG1oK5aZL2A18goWw_eHBh526H', PUNKTE=3;
function rpc(fn,daten){
 return fetch(SB_URL+'/rest/v1/rpc/'+fn,{method:'POST',headers:{apikey:SB_KEY,'Content-Type':'application/json'},body:JSON.stringify(daten)}).then(r=>{if(!r.ok)throw 0;return r.json();});
}
const lager=(k,v)=>{try{if(v===undefined)return sessionStorage.getItem(k)||localStorage.getItem(k);if(v===null){sessionStorage.removeItem(k);localStorage.removeItem(k);}else{sessionStorage.setItem(k,v);}}catch(e){return null;}};
let konto=null;try{konto=JSON.parse(lager('snack_konto'));}catch(e){}
function kontoFeld(danach){
 if(!window.PKK||!PKK.an())return;   // Lehrkraft schaltet das Buchen ein (punkte_konto.js)
 const box=el('div','b konto');
 if(konto){
  box.append(el('span','','👤 '+konto.name+' · Punkte werden automatisch gebucht '));
  const k=el('button','','Nicht du?');k.type='button';k.onclick=()=>{konto=null;lager('snack_konto',null);menue();};box.append(k);
 }else{
  fill(box,UI.code,'🏅 ');
  const f=el('input'),k=el('button'),merken=el('label'),h=el('input'),msg=el('div');
  f.maxLength=12;f.autocomplete='off';f.setAttribute('autocapitalize','characters');f.setAttribute('aria-label','Punktekonto-Code');f.placeholder='Code';
  h.type='checkbox';merken.append(h,' Eigenes Handy: Code merken');fill(k,UI.ok);k.type='button';
  const los=()=>{
   const c=f.value.toUpperCase().replace(/[^A-Z0-9]/g,'');msg.textContent='';if(!c){f.focus();return;}
   k.disabled=true;
   rpc('pk_konto',{p_code:c}).then(r=>{
    k.disabled=false;
    if(!r){fill(msg,UI.falschCode,'⚠️ ');return;}
    konto={code:c,name:r.kuerzel};lager('snack_konto',JSON.stringify(konto));
    if(h.checked)try{localStorage.setItem('snack_konto',JSON.stringify(konto));}catch(e){}
    if(danach){box.remove();danach();}else menue();
   }).catch(()=>{k.disabled=false;msg.textContent='';fill(msg,UI.netz,'⚠️ ');});
  };
  k.onclick=los;f.onkeydown=e=>{if(e.key==='Enter')los();};
  box.append(el('br'),f,k,merken,msg);
 }
 chat.append(box);
}
/* Punkte nach Anteil der beim ersten Versuch richtigen Antworten: über 92 % = 3, über 80 % = 2, über 67 % = 1 */
function buchen(m,anteil){
 if(!window.PKK||!PKK.an())return;
 if(!konto){kontoFeld(()=>buchen(m,anteil));return;}   // Code erst am Ende eingeben geht auch
 const pp=PKK.punkte(anteil), box=el('div','b ok');zeig(box);
 const los=()=>{
  box.replaceChildren('🏅 …');
  const titel=(fach==='LFX'?'WPF-Datenschutz':fach)+' M'+m+' · Häppchen';
  if(!pp){box.replaceChildren('🏅 0 / '+PUNKTE);return;}
  rpc('pk_konto',{p_code:konto.code}).then(k=>((k&&k.eintraege)||[]).some(e=>e.titel===titel&&e.quelle==='auto')?'schon':rpc('pk_auto_buchen',{p_code:konto.code,p_titel:titel,p_kategorie:'spiel',p_punkte:pp,p_max:PUNKTE})).then(r=>{
   box.replaceChildren();
   if(r==='ok'){fill(box,UI.gebucht,'🏅 '+String(pp).replace('.',',')+' / '+PUNKTE+' · '+konto.name+' · ');}
   else if(r==='schon')fill(box,UI.schon,'🏅 ');
   else if(r==='vorhanden')fill(box,UI.vorhanden,'🏅 ');
   else fill(box,UI.falschCode,'⚠️ ');
  }).catch(()=>{box.replaceChildren();fill(box,UI.netz,'⚠️ ');const k=el('button','','🔁');k.type='button';k.onclick=los;box.append(k);});
 };
 los();
}
const merk=(k,v)=>{try{if(v===undefined)return localStorage.getItem('snack_'+k);localStorage.setItem('snack_'+k,v);}catch(e){return null;}};
let lang=sprachen.includes(merk('lang'))?merk('lang'):'de', profi=merk('profi')==='1', lauf=0;
const modul=parseInt(new URLSearchParams(location.search).get('m'),10);
const mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}return a;};
const el=(tag,cls,t)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(t!=null)e.textContent=t;return e;};
const uebers=t=>lang==='de'?'':t[lang]||(T[lang]||{})[t.de]||'';
/* Schwere Wörter antippbar machen */
const reW=new RegExp('(?<![\\p{L}])('+Object.keys(W).sort((a,b)=>b.length-a.length).join('|')+')(\\p{Ll}{0,3})(?!\\p{L})','gu');
function woerter(box,text){
 let zuletzt=0;
 for(const m of text.matchAll(reW)){
  box.append(text.slice(zuletzt,m.index));
  const k=el('button','wort',m[0]);k.type='button';
  k.onclick=()=>{const alt=box.querySelector('.erkl'),gleich=alt&&alt.dataset.w===m[1];if(alt)alt.remove();if(!gleich){const e=el('span','erkl','💬 '+m[1]+': '+W[m[1]]);e.dataset.w=m[1];box.append(e);}};
  box.append(k);zuletzt=m.index+m[0].length;
 }
 box.append(text.slice(zuletzt));
}
/* Deutsch, darunter die gewählte Sprache */
function fill(box,t,vor,tippbar){
 if(vor)box.append(vor);
 if(tippbar)woerter(box,t.de);else box.append(t.de);
 const x=uebers(t);
 if(x){const s=el('span','tr',x);s.lang=lang;if(lang==='ar')s.dir='rtl';box.append(s);}
}
function zeig(e){chat.append(e);e.scrollIntoView({behavior:'smooth',block:'nearest'});}
/* Vorlesen: aufgenommene Stimme (snacks_audio.js), sonst die Stimme des Geräts */
const AUDIO=window.SNACK_AUDIO||{}, ton=new Audio();
function geraet(text){
 if(!('speechSynthesis' in window))return;
 const u=new SpeechSynthesisUtterance(text);u.lang='de-DE';u.rate=.85;speechSynthesis.speak(u);
}
function still(){ton.pause();if('speechSynthesis' in window)speechSynthesis.cancel();}
function vorlesen(text){
 still();
 if(!AUDIO[text])return geraet(text);
 ton.src='audio/snacks/'+AUDIO[text]+'.mp3';
 ton.play().catch(e=>{if(e.name!=='AbortError')geraet(text);});
}
function blase(t,cls,vor){
 const b=el('div','b '+(cls||''));fill(b,t,vor,cls!=='ich');
 if(cls!=='ich'&&(AUDIO[t.de]||'speechSynthesis' in window)){
  const l=el('button','lesen','🔊');l.type='button';l.setAttribute('aria-label','Vorlesen');
  l.onclick=()=>vorlesen(t.de);
  b.append(l);
 }
 zeig(b);
}
function frage(optionen){
 return new Promise(res=>{
  const w=el('div','wahl');
  optionen.forEach((t,i)=>{const k=el('button');fill(k,t);k.onclick=()=>{w.remove();blase(t,'ich');res(i);};w.append(k);});
  zeig(w);
 });
}
function freitext(){
 return new Promise(res=>{
  const w=el('div','wahl'),f=el('textarea'),k=el('button');f.lang='de';f.setAttribute('aria-label','Deine Antwort');fill(k,UI.senden);
  k.onclick=()=>{const v=f.value.trim();if(!v){f.focus();return;}w.remove();zeig(el('div','b ich',v));res(v);};
  w.append(f,k);zeig(w);
 });
}
const pause=()=>new Promise(r=>setTimeout(r,450));
const balken=p=>{document.querySelector('#bar i').style.width=p+'%';};

async function quiz(q){
 let reihe=q.o.map((_,i)=>i);
 if(!profi)reihe=[q.r,...mix(reihe.filter(i=>i!==q.r)).slice(0,2)];
 reihe=mix(reihe);
 blase(q.q,'',(q.ic||'❓')+' ');
 const wahl=reihe[await frage(reihe.map(i=>q.o[i]))];
 await pause();
 const ok=wahl===q.r;
 if(ok)blase(UI.richtig,'ok');else{blase(UI.falsch,'no');blase(q.o[q.r],'no');}
 if(q.e&&q.e.de){await pause();blase(q.e,'','💡 ');}
 return ok;
}

function szene(d){
 const s=el('div','szene');
 [[d.wer,'Kundschaft'],[d.ware,''],['🧑‍💼','Du']].forEach(([i,n])=>{const f=el('figure');f.setAttribute('role','img');f.setAttribute('aria-label',n||'Ware');f.append(el('div','',i),el('figcaption','',n));s.append(f);});
 zeig(s);
}
async function gespraech(d){
 blase(UI.kunde,'','🛎️ ');szene(d);await pause();
 blase(d.k,'',d.wer+' ');await pause();
 let eigen='';
 if(profi){blase(UI.eigen,'','✍️ ');eigen=await freitext();await pause();blase(UI.vergleich);}
 let offen=mix(d.a.map((_,i)=>i)),erstes=true;
 for(;;){
  const nr=offen.splice(await frage(offen.map(i=>d.a[i].t)),1)[0];
  await pause();blase(d.a[nr].r,nr?'no':'ok',d.wer+' ');await pause();
  if(!nr)return {erstes,eigen};
  erstes=false;blase(UI.nochEinmal);
 }
}

async function situationen(sit,d){
 let richtig=0,eigen='';
 blase(UI.situation,'','🛎️ ');szene(d);
 for(const q of sit){
  await pause();blase(q.s,'','📍 ');
  if(profi&&!eigen){blase(q.q,'','❓ ');blase(UI.eigen,'','✍️ ');eigen=await freitext();await pause();blase(UI.vergleich);}
  if(await quiz(q))richtig++;
 }
 return {richtig,eigen};
}
async function start(m){
 const nr=++lauf;
 chat.replaceChildren();balken(0);
 document.getElementById('titel').textContent=name(m)+(profi?' · ⭐ Profi':' · 🙂 Basis');
 history.replaceState(null,'','?m='+m);
 const d=M[m];
 const infos=d.info;
 let fragen=mix(d.fragen.filter(q=>profi||!q.profi));if(!profi)fragen=fragen.slice(0,4);
 const sit=profi?d.sit||[]:(d.sit||[]).slice(0,1);
 blase(UI.tipp,'','👆 ');await pause();
 /* Häppchen: abwechselnd erklären und fragen */
 const schritte=[];
 for(let i=0;i<Math.max(infos.length,fragen.length);i++){if(infos[i])schritte.push({info:infos[i]});if(fragen[i])schritte.push({q:fragen[i]});}
 const alle=schritte.length+1;let punkte=0,fertig=0;const offen=[];
 for(const s of schritte){
  if(s.info){
   blase(s.info.t,'',(s.info.ic||'✨')+' ');await pause();blase(s.info.d);
   await frage([UI.weiter]);
  }else{
   if(await quiz(s.q))punkte++;else offen.push(s.q);
  }
  if(nr!==lauf)return;
  balken(++fertig/alle*100);await pause();
 }
 let zusatz='',eigen='',richtig=punkte,gesamt=fragen.length+1;
 if(d.dia){
  const g=await gespraech(d.dia);if(nr!==lauf)return;
  if(g.erstes)richtig++;eigen=g.eigen;zusatz=' · Kundengespräch '+(g.erstes?'sofort richtig':'im zweiten Anlauf');
 }else{
  gesamt=fragen.length+sit.length;
  if(sit.length){const g=await situationen(sit,d);if(nr!==lauf)return;richtig+=g.richtig;eigen=g.eigen;zusatz=' · Situationen '+g.richtig+' von '+sit.length;}
 }
 balken(100);
 if(offen.length){
  await pause();blase(UI.nochmal,'','🔁 ');
  while(offen.length){await pause();const q=offen.shift();if(!await quiz(q))offen.push(q);if(nr!==lauf)return;}
 }
 await pause();
 blase(UI.fertig,'ok','🎉 ');
 blase({de:name(m)+' ('+(profi?'Profi':'Basis')+'): '+punkte+' von '+fragen.length+' Fragen beim ersten Versuch richtig'+zusatz+' · '+new Date().toLocaleString('de-DE',{dateStyle:'short',timeStyle:'short'})},'ok');
 if(eigen)zeig(el('div','b ok','✍️ Meine Antwort: '+eigen));
 buchen(m,richtig/gesamt);
 const w=el('div','wahl'),k=el('button','', '⬅️ Anderes Modul');k.onclick=menue;w.append(k);zeig(w);
}

function wahlreihe(liste,aktiv,setze){
 const s=el('div','sprachen');
 liste.forEach(([c,n])=>{const k=el('button','',n);k.setAttribute('aria-pressed',c===aktiv);k.onclick=()=>{setze(c);menue();};s.append(k);});
 chat.append(s);
}
function menue(){
 lauf++;still();
 chat.replaceChildren();balken(0);document.getElementById('titel').textContent='Lernen wie im Chat';
 wahlreihe(['de',...sprachen].map(c=>[c,SPRNAME[c]]),lang,c=>{lang=c;merk('lang',c);});
 wahlreihe([[false,'🙂 Basis'],[true,'⭐ Profi']],profi,c=>{profi=c;merk('profi',c?'1':'0');});
 blase(UI.hallo,'','👋 ');
 kontoFeld();
 const l=el('div','liste');
 Object.keys(M).map(Number).sort((a,b)=>a-b).forEach(m=>{
  const k=el('button');k.append(el('span','ico',M[m].ware),el('span','',name(m)));
  if(m===modul)k.setAttribute('aria-pressed','true');k.onclick=()=>start(m);l.append(k);
 });
 chat.append(l);
 window.scrollTo(0,0);
}
document.getElementById('zurueck').onclick=menue;
menue();
})();
