/* „Mein Stand“: letzte Seite im Tagesplan. Am Smartboard ein großer QR-Code, am Handy die eigene Übersicht
   (erledigt / fehlt noch, auch aus früheren Stunden) mit Motivationsspruch. Speichern über den Punktekonto-Code
   (Punktekonto/update_9.sql). Nutzt die Helfer aus tagesplan.html (PLAN, LANG, el, T, groupWs …). */
const ST_URL='https://ujbeugydrnmgawdubmts.supabase.co/rest/v1/rpc/';
const ST_KEY='sb_publishable_GVxSlGG1oK5aZL2A18goWw_eHBh526H';
/* 0 Titel · 1 Anleitung am Smartboard · 2 Auf diesem Gerät ansehen · 3 Dein Code · 4 Speichern · 5 Gib deinen Code ein · 6 Gespeichert für
   7 Nicht du? Abmelden · 8 Als Nächstes · 9 Heute · 10 Noch offen aus früheren Stunden · 11 Tippe auf ✓, wenn du fertig bist
   12 Code nicht gefunden · 13 Speichern geht gerade nicht · 14 automatisch abgehakt */
const STX={
 de:['Mein Stand','Am Ende der Stunde: Scanne den Code. Du siehst, was du geschafft hast und was noch fehlt.','Auf diesem Gerät ansehen','Dein Code','Speichern','Gib deinen Punktekonto-Code ein. Dann bleibt dein Stand gespeichert.','Gespeichert für','Nicht du? Abmelden','Als Nächstes','Heute','Noch offen aus früheren Stunden','Tippe auf ✓, wenn du fertig bist.','Code nicht gefunden. Prüfe Buchstaben und Zahlen.','Speichern geht gerade nicht. Deine Haken bleiben auf diesem Handy.','automatisch abgehakt'],
 vi:['Tiến độ của tôi','Cuối giờ học: hãy quét mã. Bạn sẽ thấy mình đã làm xong gì và còn thiếu gì.','Xem trên thiết bị này','Mã của bạn','Lưu','Nhập mã tài khoản điểm của bạn để lưu tiến độ.','Đã lưu cho','Không phải bạn? Đăng xuất','Tiếp theo','Hôm nay','Còn lại từ các buổi trước','Bấm ✓ khi bạn làm xong.','Không tìm thấy mã. Hãy kiểm tra chữ cái và số.','Hiện chưa lưu được. Dấu ✓ vẫn còn trên điện thoại này.','được đánh dấu tự động'],
 ar:['تقدّمي','في نهاية الحصة: امسح الرمز. سترى ما أنجزته وما بقي.','عرض على هذا الجهاز','رمزك','حفظ','أدخل رمز رصيد النقاط ليبقى تقدّمك محفوظًا.','محفوظ باسم','لست أنت؟ تسجيل الخروج','التالي','اليوم','المتبقي من الحصص السابقة','اضغط ✓ عندما تنتهي.','لم يتم العثور على الرمز. تحقق من الحروف والأرقام.','الحفظ غير ممكن الآن. تبقى العلامات على هذا الهاتف.','تم التأشير تلقائيًا'],
 uk:['Мій прогрес','Наприкінці уроку: відскануй код. Ти побачиш, що зроблено і чого ще бракує.','Переглянути на цьому пристрої','Твій код','Зберегти','Введи свій код рахунку балів, щоб прогрес зберігся.','Збережено для','Це не ти? Вийти','Далі','Сьогодні','Не виконано з минулих занять','Натисни ✓, коли закінчиш.','Код не знайдено. Перевір літери й цифри.','Зараз зберегти не вдається. Позначки залишаються на цьому телефоні.','позначено автоматично'],
 pt:['O meu progresso','No fim da aula: lê o código. Vês o que já fizeste e o que ainda falta.','Ver neste aparelho','O teu código','Guardar','Escreve o teu código da conta de pontos para guardar o teu progresso.','Guardado para','Não és tu? Sair','A seguir','Hoje','Em aberto de aulas anteriores','Toca em ✓ quando terminares.','Código não encontrado. Verifica as letras e os números.','Não é possível guardar agora. As marcas ficam neste telemóvel.','marcado automaticamente'],
 es:['Mi progreso','Al final de la clase: escanea el código. Verás lo que has hecho y lo que falta.','Ver en este dispositivo','Tu código','Guardar','Escribe tu código de la cuenta de puntos para guardar tu progreso.','Guardado para','¿No eres tú? Salir','Lo siguiente','Hoy','Pendiente de clases anteriores','Toca ✓ cuando termines.','Código no encontrado. Revisa las letras y los números.','Ahora no se puede guardar. Las marcas se quedan en este móvil.','marcado automáticamente'],
 ru:['Мой прогресс','В конце урока: отсканируй код. Ты увидишь, что сделано и чего ещё не хватает.','Посмотреть на этом устройстве','Твой код','Сохранить','Введи свой код счёта баллов, чтобы прогресс сохранился.','Сохранено для','Это не ты? Выйти','Дальше','Сегодня','Не выполнено с прошлых занятий','Нажми ✓, когда закончишь.','Код не найден. Проверь буквы и цифры.','Сейчас сохранить не получается. Отметки остаются на этом телефоне.','отмечено автоматически'],
 tr:['Benim durumum','Dersin sonunda: kodu tara. Neyi bitirdiğini ve neyin eksik olduğunu görürsün.','Bu cihazda göster','Kodun','Kaydet','Durumunun kaydedilmesi için puan hesabı kodunu yaz.','Kaydedildi:','Sen değil misin? Çıkış','Sıradaki','Bugün','Önceki derslerden kalanlar','Bitirince ✓ işaretine dokun.','Kod bulunamadı. Harfleri ve sayıları kontrol et.','Şu anda kaydedilemiyor. İşaretler bu telefonda kalır.','otomatik işaretlendi']
};
/* Motivationssprüche: [noch nichts, weniger als die Hälfte, mindestens die Hälfte, alles] – je zwei, sie wechseln täglich */
const SPRUCH={
 de:[['Jeder Anfang zählt. Starte mit einer Aufgabe!','Du kannst das. Fang klein an!'],['Gut gestartet! Bleib dran.','Schritt für Schritt kommst du ans Ziel.'],['Mehr als die Hälfte – stark!','Du bist auf einem richtig guten Weg.'],['Alles geschafft! Sei stolz auf dich. 🎉','Spitze! Heute hast du alles erledigt. 🌟']],
 vi:[['Mọi khởi đầu đều đáng quý. Hãy bắt đầu với một bài!','Bạn làm được. Bắt đầu từ việc nhỏ nhé!'],['Khởi đầu tốt! Cố lên nhé.','Từng bước một, bạn sẽ đến đích.'],['Hơn một nửa rồi – giỏi lắm!','Bạn đang đi rất đúng hướng.'],['Xong hết rồi! Hãy tự hào về mình. 🎉','Tuyệt vời! Hôm nay bạn đã làm xong tất cả. 🌟']],
 ar:[['كل بداية مهمة. ابدأ بمهمة واحدة!','أنت تستطيع. ابدأ بخطوة صغيرة!'],['بداية جيدة! استمر.','خطوة بخطوة ستصل إلى هدفك.'],['أكثر من النصف – رائع!','أنت على الطريق الصحيح.'],['أنجزت كل شيء! افتخر بنفسك. 🎉','ممتاز! أنهيت كل مهام اليوم. 🌟']],
 uk:[['Кожен початок важливий. Почни з одного завдання!','Ти зможеш. Почни з малого!'],['Добрий початок! Продовжуй.','Крок за кроком ти дійдеш до мети.'],['Більше половини – чудово!','Ти на правильному шляху.'],['Все зроблено! Пишайся собою. 🎉','Супер! Сьогодні ти виконав усе. 🌟']],
 pt:[['Todo o começo conta. Começa com uma tarefa!','Tu consegues. Começa devagar!'],['Bom começo! Continua.','Passo a passo chegas lá.'],['Mais de metade – muito bem!','Estás no bom caminho.'],['Tudo feito! Tem orgulho em ti. 🎉','Excelente! Hoje fizeste tudo. 🌟']],
 es:[['Todo comienzo cuenta. ¡Empieza con una tarea!','Tú puedes. ¡Empieza poco a poco!'],['¡Buen comienzo! Sigue así.','Paso a paso llegarás a la meta.'],['Más de la mitad, ¡muy bien!','Vas por muy buen camino.'],['¡Todo hecho! Siéntete orgulloso de ti. 🎉','¡Genial! Hoy lo has terminado todo. 🌟']],
 ru:[['Каждое начало важно. Начни с одного задания!','У тебя получится. Начни с малого!'],['Хорошее начало! Продолжай.','Шаг за шагом ты дойдёшь до цели.'],['Больше половины – здорово!','Ты на верном пути.'],['Всё сделано! Гордись собой. 🎉','Отлично! Сегодня всё выполнено. 🌟']],
 tr:[['Her başlangıç önemlidir. Bir görevle başla!','Yapabilirsin. Küçük bir adımla başla!'],['İyi başladın! Devam et.','Adım adım hedefe ulaşacaksın.'],['Yarıdan fazlası tamam – harika!','Çok iyi gidiyorsun.'],['Hepsi tamam! Kendinle gurur duy. 🎉','Süper! Bugün her şeyi bitirdin. 🌟']]
};
let ST_SRV=null,ST_MSG=0,ST_HIER=false,ST_LAEUFT=false;

const stLangCls=(e)=>{e.dir=RTL[LANG]?'rtl':'ltr';e.lang=LANG;return e;};
function stText(parent,tag,cls,i){ /* Deutsch, darunter die gewählte Sprache */
 const e=el(tag,cls,STX.de[i]);
 if(LANG!=='de'&&STX[LANG])e.appendChild(stLangCls(el('small','stu',STX[LANG][i])));
 parent.appendChild(e);return e;
}
const stCode=()=>lsGet('pkCode')||'';
function stDatum(){if(/^\d{4}-\d{2}-\d{2}$/.test(PLAN.d||''))return PLAN.d;const d=new Date();return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);}
function stAbs(u){const s=safeUrl(u);if(!s)return null;const x=new URL(s);x.searchParams.delete('pk');x.searchParams.delete('lang');return x;}
function stKey(label,u,datum){const x=stAbs(u);return x?(x.pathname+x.search).slice(-300):(label+'@'+datum).slice(0,300);}
function stFertig(u,datum){ /* Selbsttest oder Spiel auf diesem Handy beendet? (merken punkte_konto.js und selbsttest_senden.js) */
 const x=stAbs(u);if(!x)return false;
 let n='';try{n=decodeURIComponent(x.pathname.split('/').pop());}catch(e){return false;}
 n=n.replace(/\.html?$/i,'').replace(/(_(mehrsprachig|uebersetzt|ES|PT))+$/i,'');
 if(!n||n==='index')return false;
 let m={};try{m=JSON.parse(lsGet('tp_fertig')||'{}')||{};}catch(e){}
 return !!m[n]&&m[n]>=datum;
}
function stHeute(){ /* Aufträge dieses Plans (ohne Tafel-Links, Lösungen und Lehrerhandreichungen) */
 const out=[],seen=new Set(),datum=stDatum();
 [['o',PLAN.o,'o|'],['i',PLAN.i,''],['r',PLAN.ri,'r|']].forEach(([art,liste,pre])=>{
  const items=(liste||[]).filter(it=>it&&it[0]&&!/handreichung|l[öo]e?sung|musterl/i.test(it[0]+' '+(it[1]||''))&&!TAFEL_ONLY(it));
  groupWs(items).forEach(({it,g})=>{
   const label=g?'Arbeitsblatt':it[0],u=(g?g[0][1]:it[1])||'',ab=art==='o'&&PLAN.od?PLAN.od:datum,k=stKey(label,u,ab);
   if(seen.has(k))return;seen.add(k);
   const x=stAbs(u),auto=(g||[it]).some(y=>stFertig(y[1],ab));
   out.push({k,t:label,u:x?x.href:'',datum,dk:pre+itemKey(it),auto});
  });
 });
 return out;
}
function stListen(){
 const heute=stHeute(),srv=(ST_SRV&&ST_SRV.items)||[],fertig=new Set(srv.filter(x=>x.d).map(x=>x.k)),da=new Set(heute.map(x=>x.k));
 heute.forEach(x=>{x.d=x.auto||DONE.has(x.dk)||fertig.has(x.k);});
 const frueher=[];
 srv.forEach(x=>{if(da.has(x.k)||x.datum>stDatum())return;da.add(x.k);if(fertig.has(x.k))return;
  const auto=stFertig(x.u,x.datum),lokal=DONE.has('s|'+x.k);
  frueher.push({k:x.k,t:x.t,u:x.u,datum:x.datum,dk:'s|'+x.k,auto,d:auto||lokal});});
 return {heute,frueher};
}
async function stRpc(fn,daten){
 const r=await fetch(ST_URL+fn,{method:'POST',headers:{'apikey':ST_KEY,'Content-Type':'application/json'},body:JSON.stringify(daten)});
 if(!r.ok)throw 0;return r.json();
}
/* ---------- Ergänzungen: Profi-Aufgabe, Smiley-Frage, Klassenbalken ---------- */
/* 0 Profi-Aufgabe · 1 freiwillig · 2 Wie gut hast du das heute verstanden? · 3 sehr gut · 4 gut · 5 noch unsicher · 6 gar nicht · 7 Danke!
   8 Wir haben zusammen {p} % geschafft! · 9 Der Klassenbalken erscheint, sobald 3 gespeichert haben. */
const STY={
 de:['Profi-Aufgabe','Alles geschafft? Dann kannst du noch mehr – freiwillig.','Wie gut hast du das heute verstanden?','sehr gut','gut','noch unsicher','gar nicht','Danke!','Wir haben zusammen {p} % geschafft!','Der Klassenbalken erscheint, sobald 3 gespeichert haben.'],
 vi:['Bài nâng cao','Xong hết rồi? Bạn có thể làm thêm – tự nguyện.','Hôm nay bạn hiểu bài đến đâu?','rất tốt','tốt','chưa chắc','không hiểu','Cảm ơn!','Cả lớp đã cùng hoàn thành {p} %!','Thanh tiến độ của lớp hiện ra khi có 3 bạn đã lưu.'],
 ar:['مهمة للمتقدمين','أنجزت كل شيء؟ يمكنك المزيد – اختياري.','إلى أي حد فهمت درس اليوم؟','جيد جدًا','جيد','لست متأكدًا','لم أفهم','شكرًا!','أنجزنا معًا {p} %!','يظهر شريط الصف عندما يحفظ 3 طلاب.'],
 uk:['Завдання для профі','Все зроблено? Можеш ще більше – за бажанням.','Наскільки добре ти сьогодні все зрозумів?','дуже добре','добре','ще не впевнений','зовсім ні','Дякую!','Разом ми виконали {p} %!','Смужка класу з’явиться, коли збережуть 3 учні.'],
 pt:['Tarefa extra','Tudo feito? Podes fazer mais – é voluntário.','Quão bem percebeste a aula de hoje?','muito bem','bem','ainda inseguro','nada','Obrigado!','Juntos fizemos {p} %!','A barra da turma aparece quando 3 tiverem guardado.'],
 es:['Tarea extra','¿Todo hecho? Puedes hacer más: es voluntario.','¿Qué tal has entendido la clase de hoy?','muy bien','bien','aún con dudas','nada','¡Gracias!','¡Juntos hemos hecho el {p} %!','La barra de la clase aparece cuando 3 hayan guardado.'],
 ru:['Задание для профи','Всё сделано? Можешь ещё – по желанию.','Насколько хорошо ты сегодня всё понял?','очень хорошо','хорошо','пока не уверен','совсем нет','Спасибо!','Вместе мы выполнили {p} %!','Шкала класса появится, когда сохранят 3 ученика.'],
 tr:['Ekstra görev','Hepsi tamam mı? Daha fazlasını yapabilirsin – isteğe bağlı.','Bugünkü dersi ne kadar anladın?','çok iyi','iyi','emin değilim','hiç','Teşekkürler!','Birlikte %{p} tamamladık!','Sınıf çubuğu 3 kişi kaydedince görünür.']
};
function stText2(parent,tag,cls,i){
 const e=el(tag,cls,STY.de[i]);
 if(LANG!=='de'&&STY[LANG])e.appendChild(stLangCls(el('small','stu',STY[LANG][i])));
 parent.appendChild(e);return e;
}
function stProfi(){ /* bis zu zwei Spiele oder Selbsttests zu den Modulen des Plans, die nicht schon im Plan stehen */
 const U=window.UEB;if(!U)return [];
 const imPlan=new Set([...(PLAN.i||[]),...(PLAN.o||[]),...(PLAN.ri||[])].map(it=>{const x=stAbs(it&&it[1]);return x?x.pathname:'';}));
 const out=[];
 for(const art of ['lernspiel','selbsttest'])for(const key of [...(PLAN.m||[]),...(PLAN.rm||[])]){
  const [lf,id]=key.split('.');
  U.groups.forEach(g=>(g.sections||[]).forEach(sec=>{if(sec.id!==lf)return;(sec.modules||[]).forEach(mo=>{if(mo.id!==id)return;
   (mo.mats||[]).forEach(a=>{
    if(a.c!==art||a.t!=='web'||/blitz|teams|tafel|live|beamer|drucken|🖨|lehr/i.test(a.label+' '+a.u))return;
    const x=stAbs(a.u);if(!x||imPlan.has(x.pathname)||out.length>=2||stFertig(a.u,stDatum()))return;
    imPlan.add(x.pathname);out.push({t:a.label.replace(/\s*\([^)]*\)\s*$/,'').replace(/ mehrsprachig/i,''),u:x.href});
   });});}));
 }
 return out;
}
function stSmiley(s){
 if(!stCode()||!ST_SRV)return;
 const k='tp_smiley:'+stDatum()+':'+stCode(),box=el('div','stsm');stText2(box,'p',null,2);
 const row=el('div','reihe');
 [['😀',4,3],['🙂',3,4],['😐',2,5],['🙁',1,6]].forEach(([bild,wert,i])=>{
  const b=el('button',lsGet(k)===String(wert)?'on':'');b.type='button';b.setAttribute('aria-pressed',lsGet(k)===String(wert));
  b.appendChild(el('span','sm',bild));stText2(b,'span',null,i);
  b.onclick=async()=>{try{if(await stRpc('pk_stimmung_senden',{p_code:stCode(),p_datum:stDatum(),p_wert:wert})!=='ok')throw 0;lsSet(k,String(wert));ST_MSG=0;}catch(e){ST_MSG=13;}stZeigen();};
  row.appendChild(b);
 });
 box.appendChild(row);if(lsGet(k))stText2(box,'p','hint',7);s.appendChild(box);
}
let ST_KL=null,ST_KLT=0;
function stBalkenFuellen(box){
 box.textContent='';const j=ST_KL;if(!j)return; /* noch nicht eingerichtet oder kein Netz: nichts zeigen */
 if(!j.gesamt){stText2(box,'p','hint',9);return;}
 const p=Math.round(j.erledigt*100/j.gesamt),satz=el('b',null,STY.de[8].replace('{p}',p));
 if(LANG!=='de'&&STY[LANG])satz.appendChild(stLangCls(el('small','stu',STY[LANG][8].replace('{p}',p))));
 const pb=el('div','pb'),i=el('i');i.style.width=p+'%';pb.appendChild(i);box.append(satz,pb);
}
async function stKlasseLaden(){
 if(!PLAN||!PLAN.k||PGS[PAGE]!=='stand'||document.hidden||!$('stkl'))return;
 try{ST_KL=await stRpc('pk_stand_klasse',{p_klasse:PLAN.k,p_datum:stDatum()});}catch(e){ST_KL=null;}
 const box=$('stkl');if(box)stBalkenFuellen(box);
}
function stKlasse(s){
 const box=el('div','stkl');box.id='stkl';s.appendChild(box);stBalkenFuellen(box);
 if(!ST_KLT)ST_KLT=setInterval(stKlasseLaden,15000);
 setTimeout(stKlasseLaden,0);
}

async function stSenden(datum,items){
 const code=stCode();if(!code)return;
 try{
  const j=await stRpc('pk_stand_sync',{p_code:code,p_datum:datum,p_items:items});
  if(j.status==='code'){try{localStorage.removeItem('pkCode');}catch(e){}ST_SRV=null;ST_MSG=12;}
  else{ST_SRV=j;ST_MSG=0;}
 }catch(e){ST_MSG=13;}
}
async function stSync(){ /* lokale und automatische Haken melden, gemeinsamen Stand holen */
 if(!stCode()||ST_LAEUFT)return;ST_LAEUFT=true;
 await stSenden(stDatum(),stHeute().map(x=>({k:x.k,t:x.t,u:x.u,d:x.auto||DONE.has(x.dk)?true:null})));
 const spaet=stListen().frueher.filter(x=>x.d); /* früher Offenes, das inzwischen von selbst fertig wurde */
 for(const x of spaet)await stSenden(x.datum,[{k:x.k,t:x.t,u:x.u,d:true}]);
 ST_LAEUFT=false;stZeigen();
}
/* Haken auf den Planseiten ebenfalls speichern */
function stPlanHaken(dk,an){
 if(!stCode())return;const x=stHeute().find(y=>y.dk===dk);
 if(x)stSenden(x.datum,[{k:x.k,t:x.t,u:x.u,d:an}]);
}
function stZeigen(){if(PGS[PAGE]==='stand'){const y=window.scrollY;render();window.scrollTo(0,y);}}
function stZeile(x,naechst){
 const li=el('li',x.d?'done':'');if(naechst)li.classList.add('naechst');
 const box=el('div','lab');
 if(naechst)stText(box,'div','stn',8);
 const a=el(x.u&&safeUrl(x.u)?'a':'span',null,x.t);if(a.tagName==='A'){a.href=safeUrl(x.u);a.target='_blank';a.rel='noopener';}
 box.appendChild(a);
 if(x.auto)stText(box,'div','hint',14);
 li.appendChild(box);
 const cb=el('button','chk','✓');cb.type='button';cb.setAttribute('role','checkbox');cb.setAttribute('aria-checked',x.d);cb.setAttribute('aria-label',STX.de[11]+' '+x.t);
 cb.disabled=x.auto;
 cb.onclick=()=>{const an=!x.d;if(an)DONE.add(x.dk);else DONE.delete(x.dk);saveDone();
  if(!an&&ST_SRV)ST_SRV.items.forEach(y=>{if(y.k===x.k)y.d=false;});
  if(an&&ST_SRV&&x.dk.startsWith('s|'))ST_SRV.items.forEach(y=>{if(y.k===x.k)y.d=true;});
  stZeigen();stSenden(x.datum,[{k:x.k,t:x.t,u:x.u,d:an}]).then(stZeigen);};
 li.appendChild(cb);return li;
}
function stAbmelden(){ /* gemeinsam benutzte Geräte: nichts vom Vorgänger stehen lassen */
 try{['pkCode','tp_fertig',DK()].forEach(k=>localStorage.removeItem(k));}catch(e){}
 DONE=new Set();ST_SRV=null;ST_MSG=0;render();
}
function pageStand(){
 const s=el('section','slide');s.id='s-stand';
 const h=el('h1',null,'📊 '+STX.de[0]);s.appendChild(h);
 if(LANG!=='de'&&STX[LANG])s.appendChild(stLangCls(el('p','sub',STX[LANG][0])));
 const q=new URLSearchParams(location.search);
 if(!ST_HIER&&q.get('seite')!=='stand'&&window.innerWidth>700){ /* Smartboard: nur der QR-Code */
  let u=location.href;try{const x=new URL(u);x.searchParams.set('seite','stand');u=x.href;}catch(e){}
  const box=el('div','kpqr'),cv=el('canvas'),tx=el('div','tx');cv.width=cv.height=420;cv.setAttribute('role','img');cv.setAttribute('aria-label','QR-Code: '+STX.de[0]);
  if(drawQr(cv,u))box.appendChild(cv);box.appendChild(tx);stText(tx,'b',null,1);s.appendChild(box);
  stKlasse(s);
  const b=el('button','btn',STX.de[2]);b.type='button';b.onclick=()=>{ST_HIER=true;render();stSync();};s.appendChild(b);
  return s;
 }
 const {heute,frueher}=stListen(),alle=heute.concat(frueher),n=alle.filter(x=>x.d).length,m=alle.length;
 if(!stCode()){
  const f=el('div','stcode');stText(f,'p',null,5);
  const inp=el('input');inp.maxLength=12;inp.autocomplete='off';inp.autocapitalize='characters';inp.spellcheck=false;inp.setAttribute('aria-label',STX.de[3]);inp.placeholder=STX.de[3];
  const b=el('button','btn',STX.de[4]+(LANG!=='de'&&STX[LANG]?' · '+STX[LANG][4]:''));b.type='button';
  const los=()=>{const c=inp.value.toUpperCase().replace(/[^A-Z0-9]/g,'');if(!c)return;lsSet('pkCode',c);ST_MSG=0;stSync();};
  b.onclick=los;inp.onkeydown=e=>{if(e.key==='Enter')los();};
  f.append(inp,b);s.appendChild(f);
 }else if(ST_SRV){
  const w=el('p','meta','✔ '+STX.de[6]+' '+ST_SRV.kuerzel+' ');const b=el('button','btn',STX.de[7]+(LANG!=='de'&&STX[LANG]?' · '+STX[LANG][7]:''));b.type='button';b.onclick=stAbmelden;w.appendChild(b);s.appendChild(w);
 }
 if(ST_MSG){const e=el('div','err');stText(e,'span',null,ST_MSG);s.appendChild(e);}
 if(!m)return s;
 const stufe=n===m?3:n===0?0:n/m<.5?1:2,welche=+stDatum().slice(-2)%2;
 const sp=el('div','leit',SPRUCH.de[stufe][welche]);
 if(SPRUCH[LANG]&&LANG!=='de')sp.appendChild(stLangCls(el('span','tt',SPRUCH[LANG][stufe][welche])));
 s.appendChild(sp);
 const pg=el('div','prog'),pb=el('div','pb'),i=el('i');i.style.width=(n*100/m)+'%';pb.appendChild(i);
 pg.append(el('span','pt',UI.de.prog.replace('{n}',n).replace('{m}',m)),pb);
 if(LANG!=='de')pg.appendChild(stLangCls(el('small',null,T('prog').replace('{n}',n).replace('{m}',m))));
 s.appendChild(pg);
 /* „Als Nächstes“: der erste offene Auftrag, Älteres zuerst */
 const next=frueher.concat(heute).find(x=>!x.d);
 [[10,frueher],[9,heute]].forEach(([titel,l])=>{
  if(!l.length)return;stText(s,'h2','modh',titel);
  const ol=el('ol','auf stand');l.slice().sort((a,b)=>(a===next?-1:b===next?1:a.d-b.d)).forEach(x=>ol.appendChild(stZeile(x,x===next)));s.appendChild(ol);
 });
 stText(s,'p','hint',11);
 const profi=n===m?stProfi():[];
 if(profi.length){
  const box=el('div','stprofi');stText2(box,'h2','modh',0);stText2(box,'p',null,1);
  profi.forEach(x=>{const a=el('a','btn','⭐ '+x.t);a.href=x.u;a.target='_blank';a.rel='noopener';box.appendChild(a);});s.appendChild(box);
 }
 stSmiley(s);
 return s;
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&PLAN&&PGS[PAGE]==='stand'){stZeigen();stSync();}});
