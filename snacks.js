/* Kranich-Häppchen: Lernen im Chat-Format. Genutzt von LF1_Snacks.html und LF2_Snacks.html. */
(function(){'use strict';
const chat=document.getElementById('chat'), LF=document.body.dataset.lf;
/* Modultitel aus der Übersicht (fehlt sie, steht nur die Nummer da) */
const lf2=window.UEB&&window.UEB.groups.find(g=>g.id==='LF'+LF);
const namen={};if(lf2)lf2.sections.forEach(s=>s.modules.forEach(x=>{namen[x.id]=x.title;}));
const name=m=>'Modul '+m+(namen['M'+m]?': '+namen['M'+m]:'');
if(!window.KV_DATA||!window.SNACK){chat.textContent='⚠️ Die Datendateien fehlen.';return;}
const {TERMS,MC,PH}=window.KV_DATA, {T,DIA,W,MT,MQ}=window.SNACK;
/* Modulnummern ergänzen, wo die Klausurtrainer-Daten sie nicht haben (LF 1) */
TERMS.forEach(t=>{if(MT)t.m=MT[t.i];});MC.forEach(q=>{if(MQ){q.m=MQ[q.i];q.profi=q.i>100;}});PH.forEach(p=>{if(p.m===undefined)p.m=p.id;});
const SPR=['de','vi','ar','tr','es','pt','uk'];
/* Oberflächentexte in der Reihenfolge von SPR */
const txt=s=>Object.fromEntries(s.split('¦').map((x,i)=>[SPR[i],x]));
const UI={
 hallo:txt('Hallo! Ich bin Kim. Such dir ein Modul aus.¦Xin chào! Mình là Kim. Hãy chọn một bài.¦مرحبًا! أنا كيم. اختر وحدة.¦Merhaba! Ben Kim. Bir modül seç.¦¡Hola! Soy Kim. Elige un módulo.¦Olá! Sou Kim. Escolhe um módulo.¦Привіт! Я Кім. Обери модуль.'),
 tipp:txt('Unterstrichene Wörter kannst du antippen.¦Bạn có thể chạm vào các từ gạch chân.¦يمكنك لمس الكلمات المسطّرة.¦Altı çizili kelimelere dokunabilirsin.¦Puedes tocar las palabras subrayadas.¦Podes tocar nas palavras sublinhadas.¦Підкреслені слова можна торкнути.'),
 weiter:txt('Verstanden 👍¦Đã hiểu¦فهمت¦Anladım¦Entendido¦Percebi¦Зрозуміло'),
 richtig:txt('Richtig! ✅¦Đúng rồi!¦صحيح!¦Doğru!¦¡Correcto!¦Certo!¦Правильно!'),
 falsch:txt('Noch nicht. Richtig ist:¦Chưa đúng. Đáp án đúng là:¦ليس بعد. الإجابة الصحيحة:¦Henüz değil. Doğrusu:¦Todavía no. Lo correcto es:¦Ainda não. O certo é:¦Ще ні. Правильно:'),
 nochmal:txt('Diese Fragen üben wir jetzt noch einmal.¦Bây giờ mình luyện lại các câu này.¦سنتدرّب على هذه الأسئلة مرة أخرى.¦Bu soruları şimdi bir daha çalışalım.¦Vamos a repasar estas preguntas.¦Vamos treinar estas perguntas outra vez.¦Тепер повторимо ці запитання.'),
 kunde:txt('Jetzt kommt Kundschaft! Was machst oder sagst du?¦Có khách đến! Bạn làm gì hoặc nói gì?¦جاء زبون! ماذا تفعل أو تقول؟¦Müşteri geldi! Ne yaparsın, ne dersin?¦¡Llega un cliente! ¿Qué haces o dices?¦Chega um cliente! O que fazes ou dizes?¦Прийшов клієнт! Що ти зробиш або скажеш?'),
 eigen:txt('Schreib zuerst deine eigene Antwort auf Deutsch.¦Trước hết hãy tự viết câu trả lời bằng tiếng Đức.¦اكتب أولًا إجابتك بالألمانية.¦Önce kendi cevabını Almanca yaz.¦Primero escribe tu propia respuesta en alemán.¦Primeiro escreve a tua resposta em alemão.¦Спершу напиши власну відповідь німецькою.'),
 senden:txt('Abschicken ➤¦Gửi¦إرسال¦Gönder¦Enviar¦Enviar¦Надіслати'),
 vergleich:txt('Vergleiche mit deiner Antwort. Welche ist am besten?¦So với câu của bạn. Câu nào tốt nhất?¦قارن بإجابتك. أيها الأفضل؟¦Cevabınla karşılaştır. En iyisi hangisi?¦Compara con tu respuesta. ¿Cuál es la mejor?¦Compara com a tua resposta. Qual é a melhor?¦Порівняй зі своєю відповіддю. Яка найкраща?'),
 nochEinmal:txt('Probier es noch einmal.¦Thử lại nhé.¦حاول مرة أخرى.¦Bir daha dene.¦Inténtalo otra vez.¦Tenta outra vez.¦Спробуй ще раз.'),
 fertig:txt('Geschafft! Zeig diesen Bildschirm deiner Lehrerin.¦Xong rồi! Hãy cho cô giáo xem màn hình này.¦أحسنت! أرِ هذه الشاشة لمعلمتك.¦Başardın! Bu ekranı öğretmenine göster.¦¡Lo lograste! Enseña esta pantalla a tu profesora.¦Conseguiste! Mostra este ecrã à tua professora.¦Готово! Покажи цей екран учительці.')
};
const merk=(k,v)=>{try{if(v===undefined)return localStorage.getItem('snack_'+k);localStorage.setItem('snack_'+k,v);}catch(e){return null;}};
let lang=SPR.includes(merk('lang'))?merk('lang'):'de', profi=merk('profi')==='1', lauf=0;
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
 if(q.e){await pause();blase(q.e,'','💡 ');}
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

async function start(m){
 const nr=++lauf;
 chat.replaceChildren();balken(0);
 document.getElementById('titel').textContent=name(m)+(profi?' · ⭐ Profi':' · 🙂 Basis');
 history.replaceState(null,'','?m='+m);
 const d=DIA[m];
 const infos=TERMS.filter(t=>t.m===m);
 let fragen=mix(MC.filter(q=>q.m===m&&(profi||!q.profi)));if(!profi)fragen=fragen.slice(0,4);
 PH.filter(p=>p.m===m).forEach(p=>infos.push({ic:'🗣️',t:{de:'So klingt das',vi:'Ví dụ',ar:'مثال',tr:'Örnek',es:'Así suena',pt:'É assim que soa',uk:'Приклад'},d:p.ex}));
 blase(UI.tipp,'','👆 ');await pause();
 /* Häppchen: abwechselnd erklären und fragen */
 const schritte=[];
 for(let i=0;i<Math.max(infos.length,fragen.length);i++){if(infos[i])schritte.push({info:infos[i]});if(fragen[i])schritte.push({q:fragen[i]});}
 const alle=schritte.length+1;let punkte=0,fertig=0;const offen=[];
 for(const s of schritte){
  if(s.info){
   blase(s.info.t,'',s.info.ic+' ');await pause();blase(s.info.d);
   await frage([UI.weiter]);
  }else{
   if(await quiz(s.q))punkte++;else offen.push(s.q);
  }
  if(nr!==lauf)return;
  balken(++fertig/alle*100);await pause();
 }
 const g=await gespraech(d);if(nr!==lauf)return;
 balken(100);
 if(offen.length){
  await pause();blase(UI.nochmal,'','🔁 ');
  while(offen.length){await pause();const q=offen.shift();if(!await quiz(q))offen.push(q);if(nr!==lauf)return;}
 }
 await pause();
 blase(UI.fertig,'ok','🎉 ');
 blase({de:name(m)+' ('+(profi?'Profi':'Basis')+'): '+punkte+' von '+fragen.length+' Fragen beim ersten Versuch richtig · Kundengespräch '+(g.erstes?'sofort richtig':'im zweiten Anlauf')+' · '+new Date().toLocaleString('de-DE',{dateStyle:'short',timeStyle:'short'})},'ok');
 if(window.PKK&&PKK.an()){const pk=el('div');zeig(pk);PKK.zeige(pk,punkte,fragen.length);}
 if(g.eigen)zeig(el('div','b ok','✍️ Meine Antwort: '+g.eigen));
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
 wahlreihe([['de','Deutsch'],['vi','+ Tiếng Việt'],['ar','+ العربية'],['tr','+ Türkçe'],['es','+ Español'],['pt','+ Português'],['uk','+ Українська']],lang,c=>{lang=c;merk('lang',c);});
 wahlreihe([[false,'🙂 Basis'],[true,'⭐ Profi']],profi,c=>{profi=c;merk('profi',c?'1':'0');});
 blase(UI.hallo,'','👋 ');
 const l=el('div','liste');
 [...new Set(MC.map(q=>q.m))].sort((a,b)=>a-b).forEach(m=>{
  const k=el('button');k.append(el('span','ico',DIA[m].ware),el('span','',name(m)));
  if(m===modul)k.setAttribute('aria-pressed','true');k.onclick=()=>start(m);l.append(k);
 });
 chat.append(l);
 window.scrollTo(0,0);
}
document.getElementById('zurueck').onclick=menue;
menue();
})();
