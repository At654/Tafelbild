/* Nebelhorn – kooperatives Hinweisspiel auf dem Rundenkern. Inhalte: nebel_klasse.js / nebel_privat.js (window.INHALT).
   Texte: de, es, pt, ru, vi, ar, tr, uk (maschinennah, bitte gegenlesen). */
(function(){
"use strict";
const IN=window.INHALT,KLASSE=window.RUNDE_MODUS==='klasse';

/* ---------- Wortvergleich (Groß/Klein, Umlaute, Plural, Wortteile) ---------- */
const norm=w=>String(w).toLowerCase().replace(/ß/g,'ss').replace(/ä|ae/g,'a').replace(/ö|oe/g,'o').replace(/ü|ue/g,'u').replace(/[^\p{L}\p{M}\p{N}]/gu,'');
const ENDEN=['e','n','en','er','ern','s','es','se','nen','in','innen'];
const gleich=(a,b)=>{
  if(a===b)return true;
  if(a.length>b.length){const x=a;a=b;b=x;}
  if(a.length<3)return false;
  if(b.startsWith(a)&&ENDEN.includes(b.slice(a.length)))return true;
  /* gleicher Stamm mit verschiedenen Endungen: lachen / lachte */
  const s=w=>w.replace(/(en|er|es|e|n|s)$/,'');
  return s(a).length>=4&&s(a)===s(b);
};
const ohneArtikel=w=>String(w).trim().replace(/^(der|die|das|ein|eine)\s+/i,'');
/* Verrät der Hinweis den Begriff? (auch Übersetzung des Begriffs, Wortteil) */
function verraet(h,begriff){
  const n=norm(h),teil=t=>{const m=norm(t);return m&&(gleich(n,m)||(m.length>=3&&n.includes(m))||(n.length>=3&&m.includes(n)));};
  const de=String(begriff[0]);
  return [de,...de.split(/[\s-]+/)].some(teil)||begriff.slice(1).some(t=>gleich(n,norm(t)));
}
const stimmt=(tipp,wort)=>gleich(norm(ohneArtikel(tipp)),norm(wort));

/* ---------- Spielablauf (nur Gastgeber) ---------- */
const eintrag=k=>{const [th,i]=k.split(':');return IN.begriffe[th][+i];};
function vorrat(opt){
  let th=(opt.themen||[]).filter(t=>IN.begriffe[t]);
  if(!th.length)th=Object.keys(IN.begriffe);
  return th.flatMap(t=>IN.begriffe[t].map((x,i)=>t+':'+i));
}
function neuesWort(G){
  const s=G.s;let frei=vorrat(G.opt).filter(k=>!s.benutzt.includes(k));
  if(!frei.length){s.benutzt=[];frei=vorrat(G.opt);}
  s.wort=frei[Math.floor(Math.random()*frei.length)];s.benutzt.push(s.wort);
}
const zeitAb=G=>G.opt.zeit?Date.now()+G.opt.zeit*1000:0;
function naechsterKap(G,online){
  const p=G.players,i=p.findIndex(x=>x.pid===G.s.kap);
  for(let n=1;n<=p.length;n++){const q=p[(i+n+p.length)%p.length];if(!online||online.includes(q.pid))return q.pid;}
  return p[(i+1)%p.length].pid;
}
function neueRunde(G,online){
  const s=G.s;G.runde++;
  s.kap=naechsterKap(G,online);
  s.phase='hinweis';s.hin={};s.liste=[];s.tipp=null;s.erg=null;s.pruefer=null;
  s.anzahl=G.players.length<=3?2:1;
  neuesWort(G);s.bis=zeitAb(G);
}
function pruefer(G,online){
  const s=G.s;
  if(s.gast&&s.gast!==s.kap&&(!online||online.includes(s.gast)))return s.gast;
  const p=G.players,i=p.findIndex(x=>x.pid===s.kap),r=p.slice(i+1).concat(p.slice(0,i));
  return (r.find(x=>!online||online.includes(x.pid))||r[0]).pid;
}
function zurPruefung(G,online){
  const s=G.s,begriff=eintrag(s.wort)[0],alle=[];
  G.players.forEach(p=>(s.hin[p.pid]||[]).forEach(t=>alle.push({pid:p.pid,t,weg:''})));
  alle.forEach(h=>{
    if(verraet(h.t,begriff))h.weg='begriff';
    else if(alle.some(o=>o!==h&&gleich(norm(o.t),norm(h.t))))h.weg='doppelt';
  });
  s.liste=alle;s.hin={};s.phase='pruefen';s.pruefer=pruefer(G,online);s.bis=0;
}
function aufloesen(G,erg,tipp){
  const s=G.s;s.vorher=s.licht;s.erg=erg;s.tipp=tipp||null;s.phase='aufl';s.bis=0;
  if(erg==='richtig')s.licht++;else if(erg==='falsch')s.licht=Math.max(0,s.licht-1);
}
const wortOk=w=>typeof w==='string'&&w.trim().length>0&&w.trim().length<=24&&w.trim().split(/\s+/).length<=(KLASSE?2:1)&&norm(w).length>0;

function aktion(G,pid,a,{chef,online}){
  const s=G.s,kap=pid===s.kap,darf=chef||pid===s.pruefer;
  if(chef)s.gast=pid;
  if(a.t==='gast'){if(chef&&s.phase==='pruefen'&&s.pruefer!==pid&&s.kap!==pid)s.pruefer=pid;return;}
  if(a.t==='hinweis'){
    if(s.phase!=='hinweis'||kap||s.hin[pid]||!Array.isArray(a.w))return;
    const w=a.w.slice(0,s.anzahl).filter(wortOk).map(x=>x.trim());
    if(w.length!==s.anzahl)return;
    s.hin[pid]=w;
    if(G.players.every(p=>p.pid===s.kap||s.hin[p.pid]||!online.includes(p.pid)))zurPruefung(G,online);
  }else if(a.t==='zu'){ /* auf Fehlende nicht warten */
    if(s.phase==='hinweis'&&(chef||s.hin[pid]))zurPruefung(G,online);
  }else if(a.t==='pruefe'){ /* prüfende Person ist weg */
    if(s.phase==='pruefen'&&!kap&&!online.includes(s.pruefer))s.pruefer=pid;
  }else if(a.t==='streich'){
    const h=s.liste[a.i];
    if(s.phase==='pruefen'&&darf&&!kap&&h)h.weg=h.weg?'':'hand';
  }else if(a.t==='frei'){
    if(s.phase==='pruefen'&&darf&&!kap){s.phase='raten';s.bis=zeitAb(G);}
  }else if(a.t==='tipp'){
    const w=String(a.w||'').trim().slice(0,40);
    if(s.phase==='raten'&&kap&&w)aufloesen(G,stimmt(w,eintrag(s.wort)[0][0])?'richtig':'falsch',w);
  }else if(a.t==='passen'){
    if(s.phase==='raten'&&kap)aufloesen(G,'passe');
  }else if(a.t==='doch'){
    if(s.phase==='aufl'&&s.erg==='falsch'){s.erg='richtig';s.licht=s.vorher+1;}
  }else if(a.t==='kapweg'){
    if(s.phase!=='aufl'&&!kap&&(chef||!online.includes(s.kap)))neueRunde(G,online);
  }else if(a.t==='weiter'){
    if(s.phase!=='aufl')return;
    if(s.nr>=G.opt.runden){G.phase='ende';return;}
    s.nr++;neueRunde(G,online);
  }
}
function takt(G,jetzt){
  const s=G.s;if(!s.bis||jetzt<s.bis)return false;
  if(s.phase==='hinweis'){zurPruefung(G,null);return true;}
  if(s.phase==='raten'){aufloesen(G,'passe');return true;}
  return false;
}
function sicht(G){
  const s=Object.assign({},G.s);
  delete s.benutzt;
  s.da=Object.keys(s.hin||{});delete s.hin;
  if(s.phase==='hinweis')s.liste=[];
  if(s.phase==='raten'){s.verschluckt=s.liste.filter(h=>h.weg).length;s.liste=s.liste.filter(h=>!h.weg);}
  return s;
}
const ziel=G=>Math.ceil(G.opt.runden*6/10);

/* ---------- Oberfläche ---------- */
const texte={
runde:['Runde','Ronda','Ronda','Раунд','Vòng','الجولة','Tur','Раунд'],
licht:['Lichter','Luces','Luzes','Огни','Đèn','أنوار','Işık','Вогні'],
ziel:['Ziel','Meta','Meta','Цель','Mục tiêu','الهدف','Hedef','Мета'],
kap:['Kapitän im Nebel','Capitán en la niebla','Capitão no nevoeiro','Капитан в тумане','Thuyền trưởng trong sương mù','القبطان في الضباب','Sisteki kaptan','Капітан у тумані'],
duKap:['Du bist Kapitän. Du siehst das Wort nicht.','Eres el capitán. No ves la palabra.','És o capitão. Não vês a palavra.','Ты капитан. Ты не видишь слово.','Bạn là thuyền trưởng. Bạn không thấy từ.','أنت القبطان. لا ترى الكلمة.','Kaptan sensin. Kelimeyi görmüyorsun.','Ти капітан. Ти не бачиш слова.'],
gesucht:['Gesuchtes Wort','Palabra buscada','Palavra procurada','Загаданное слово','Từ cần đoán','الكلمة المطلوبة','Aranan kelime','Загадане слово'],
gib1:['Schreib ein Hinweiswort auf Deutsch.','Escribe una palabra de pista en alemán.','Escreve uma palavra-pista em alemão.','Напиши одно слово-подсказку по-немецки.','Viết một từ gợi ý bằng tiếng Đức.','اكتب كلمة تلميح واحدة بالألمانية.','Almanca bir ipucu kelimesi yaz.','Напиши одне слово-підказку німецькою.'],
gib2:['Schreib zwei Hinweiswörter auf Deutsch.','Escribe dos palabras de pista en alemán.','Escreve duas palavras-pista em alemão.','Напиши два слова-подсказки по-немецки.','Viết hai từ gợi ý bằng tiếng Đức.','اكتب كلمتي تلميح بالألمانية.','Almanca iki ipucu kelimesi yaz.','Напиши два слова-підказки німецькою.'],
gleichWeg:['Geheim! Gleiche Wörter verschluckt der Nebel.','¡En secreto! La niebla se traga las palabras iguales.','Em segredo! O nevoeiro engole palavras iguais.','Тайно! Одинаковые слова глотает туман.','Bí mật! Từ trùng nhau bị sương nuốt.','سرًا! الضباب يبتلع الكلمات المتشابهة.','Gizli! Aynı kelimeleri sis yutar.','Таємно! Однакові слова ковтає туман.'],
hinweis:['Hinweis','Pista','Pista','Подсказка','Gợi ý','تلميح','İpucu','Підказка'],
senden:['Senden','Enviar','Enviar','Отправить','Gửi','أرسل','Gönder','Надіслати'],
einWort:['Bitte nur ein Wort (höchstens 24 Zeichen).','Solo una palabra (máx. 24 letras).','Só uma palavra (máx. 24 letras).','Только одно слово (до 24 букв).','Chỉ một từ (tối đa 24 chữ).','كلمة واحدة فقط (24 حرفًا كحد أقصى).','Sadece bir kelime (en çok 24 harf).','Лише одне слово (до 24 літер).'],
dein:['Gesendet:','Enviado:','Enviado:','Отправлено:','Đã gửi:','أُرسل:','Gönderildi:','Надіслано:'],
fertig:['Fertig','Listos','Prontos','Готовы','Đã xong','جاهزون','Hazır','Готові'],
ohne:['Ohne die Fehlenden weiter','Seguir sin los que faltan','Continuar sem os que faltam','Дальше без остальных','Tiếp tục, không chờ','المتابعة دون انتظار الباقين','Eksikler olmadan devam','Далі без решти'],
ueber:['Kapitän überspringen','Saltar al capitán','Saltar o capitão','Пропустить капитана','Bỏ qua thuyền trưởng','تخطَّ القبطان','Kaptanı atla','Пропустити капітана'],
pruef:['Du prüfst. Der Kapitän darf nicht mitschauen! Tippe zum Streichen oder Zurückholen.','Tú revisas. ¡El capitán no puede mirar! Toca para tachar o recuperar.','Tu verificas. O capitão não pode ver! Toca para riscar ou recuperar.','Ты проверяешь. Капитану не подглядывать! Нажми, чтобы зачеркнуть или вернуть.','Bạn kiểm tra. Thuyền trưởng không được xem! Chạm để gạch hoặc lấy lại.','أنت تراجع. ممنوع على القبطان النظر! اضغط للشطب أو الإرجاع.','Sen kontrol ediyorsun. Kaptan bakmasın! Silmek veya geri almak için dokun.','Ти перевіряєш. Капітану не підглядати! Торкнись, щоб викреслити або повернути.'],
wirdGeprueft:['Die Hinweise werden geprüft:','Se revisan las pistas:','As pistas estão a ser verificadas:','Подсказки проверяет:','Đang kiểm tra gợi ý:','تتم مراجعة التلميحات:','İpuçları kontrol ediliyor:','Підказки перевіряє:'],
ichPruefe:['Ich prüfe jetzt','Reviso yo','Eu verifico','Проверю я','Để tôi kiểm tra','سأراجع أنا','Ben kontrol edeyim','Перевірю я'],
freigeben:['Für den Kapitän freigeben','Mostrar al capitán','Mostrar ao capitão','Показать капитану','Cho thuyền trưởng xem','أظهرها للقبطان','Kaptana göster','Показати капітану'],
keine:['Kein Hinweis ist übrig.','No queda ninguna pista.','Não sobra nenhuma pista.','Не осталось ни одной подсказки.','Không còn gợi ý nào.','لم يبقَ أي تلميح.','Hiç ipucu kalmadı.','Не лишилося жодної підказки.'],
doppelt:['doppelt','repetida','repetida','повтор','trùng','مكرر','tekrar','повтор'],
begriff:['verrät das Wort','delata la palabra','revela a palavra','выдаёт слово','lộ từ','يكشف الكلمة','kelimeyi ele veriyor','видає слово'],
hand:['gestrichen','tachada','riscada','вычеркнуто','đã gạch','مشطوب','silindi','викреслено'],
verschluckt:['vom Nebel verschluckt','tragadas por la niebla','engolidas pelo nevoeiro','проглочено туманом','bị sương nuốt','ابتلعها الضباب','sis yuttu','проковтнув туман'],
rate:['Rate! Du hast einen Versuch.','¡Adivina! Tienes un intento.','Adivinha! Tens uma tentativa.','Угадай! У тебя одна попытка.','Đoán đi! Bạn có một lần.','خمّن! لديك محاولة واحدة.','Tahmin et! Tek hakkın var.','Вгадуй! У тебе одна спроба.'],
tipp:['Deine Antwort','Tu respuesta','A tua resposta','Твой ответ','Câu trả lời','إجابتك','Cevabın','Твоя відповідь'],
raten:['Raten','Adivinar','Adivinhar','Угадать','Đoán','خمّن','Tahmin et','Вгадати'],
passen:['Passen','Pasar','Passar','Пас','Bỏ lượt','تمرير','Pas','Пас'],
ratet:['Der Kapitän rät …','El capitán adivina…','O capitão está a adivinhar…','Капитан угадывает…','Thuyền trưởng đang đoán…','القبطان يخمّن…','Kaptan tahmin ediyor…','Капітан вгадує…'],
richtig:['Richtig! Ein Licht mehr.','¡Correcto! Una luz más.','Certo! Mais uma luz.','Верно! На один огонь больше.','Đúng! Thêm một đèn.','صحيح! نور إضافي.','Doğru! Bir ışık daha.','Правильно! На один вогонь більше.'],
falsch:['Falsch. Ein Licht geht aus.','Mal. Se apaga una luz.','Errado. Apaga-se uma luz.','Неверно. Один огонь гаснет.','Sai. Một đèn tắt.','خطأ. ينطفئ نور.','Yanlış. Bir ışık söndü.','Неправильно. Один вогонь гасне.'],
passe:['Gepasst. Die Lichter bleiben.','Pasado. Las luces se quedan.','Passou. As luzes ficam.','Пас. Огни остаются.','Bỏ lượt. Đèn giữ nguyên.','تم التمرير. تبقى الأنوار.','Pas geçildi. Işıklar kaldı.','Пас. Вогні лишаються.'],
antwort:['Antwort:','Respuesta:','Resposta:','Ответ:','Trả lời:','الإجابة:','Cevap:','Відповідь:'],
doch:['Nur Tippfehler? Als richtig werten','¿Solo una errata? Contar como correcto','Só um erro de escrita? Contar como certo','Просто опечатка? Засчитать','Chỉ gõ nhầm? Tính là đúng','مجرد خطأ كتابة؟ احسبها صحيحة','Sadece yazım hatası mı? Doğru say','Лише описка? Зарахувати'],
weiter:['Nächste Runde','Siguiente ronda','Próxima ronda','Следующий раунд','Vòng tiếp','الجولة التالية','Sonraki tur','Наступний раунд'],
ergebnis:['Ergebnis ansehen','Ver resultado','Ver resultado','Посмотреть итог','Xem kết quả','عرض النتيجة','Sonucu gör','Переглянути підсумок'],
sieg:['Gemeinsam gewonnen! Das Schiff ist im Hafen.','¡Ganamos juntos! El barco está en el puerto.','Ganhámos juntos! O navio está no porto.','Победили вместе! Корабль в порту.','Cả đội thắng! Tàu đã vào cảng.','فزنا معًا! وصلت السفينة إلى الميناء.','Birlikte kazandık! Gemi limanda.','Перемогли разом! Корабель у порту.'],
knapp:['Noch im Nebel. Versucht es noch einmal!','Aún en la niebla. ¡Probad otra vez!','Ainda no nevoeiro. Tentem outra vez!','Всё ещё в тумане. Попробуйте ещё!','Vẫn trong sương. Thử lại nhé!','ما زلتم في الضباب. حاولوا مرة أخرى!','Hâlâ sisteyiz. Tekrar deneyin!','Ще в тумані. Спробуйте ще!']
};

const CSS=`.nh-wort{background:#fff;color:#14264f;border-radius:16px;padding:14px;text-align:center;margin:10px 0}
.nh-wort b{font-size:30px;display:block;overflow-wrap:anywhere}.nh-wort .erk{margin-top:8px;font-size:16px}
.nh-h{display:flex;justify-content:space-between;align-items:center;gap:8px;width:100%;min-height:56px;margin:8px 0;text-align:left;background:#fff;color:#14264f;border-radius:12px;padding:10px 14px;font-size:21px;font-weight:800;overflow-wrap:anywhere}
.nh-h small{font-size:13px;font-weight:600;text-align:right;color:#4a5578}
.nh-h.weg{background:#2b3f70;color:#cdd6ee}.nh-h.weg>span{text-decoration:line-through}.nh-h.weg small{color:#cdd6ee}
.nh-licht{display:flex;flex-wrap:wrap;gap:4px;justify-content:center;margin:6px 0}
.nh-licht i{width:18px;height:18px;border-radius:50%;background:#2b3f70;border:2px solid #4a5d8f}
.nh-licht i.an{background:#ffd34d;border-color:#ffe9a8;box-shadow:0 0 10px #ffd34d}
.nh-licht i.z{outline:2px solid #fff;outline-offset:1px}
.nh-zahl{display:flex;justify-content:center;gap:28px;text-align:center;margin:4px 0}.nh-zahl b{display:block;font-size:22px}
.nh form label{display:block;margin:8px 0 4px;font-weight:700}
.nh .warn{color:#ffd34d;font-weight:800}`;
document.head.insertAdjacentHTML('beforeend','<style>'+CSS+'</style>');

const titelbild=(function(){
  const nebel=(y,o,d)=>`<path d="M${-40+d} ${y} q30 -18 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 v14 q-30 16 -60 0 t-60 0 t-60 0 t-60 0 t-60 0 t-60 0 t-60 0 t-60 0 Z" fill="#dfe6f4" opacity="${o}"/>`;
  return `<svg viewBox="0 0 400 300" role="img" aria-label="Ein Leuchtturm leuchtet durch den Nebel, davor fährt ein Schiff">
<rect width="400" height="300" rx="22" fill="#14264f"/>
<path d="M78 86 L400 30 L400 150 Z" fill="#ffe9a8" opacity=".28"/><path d="M78 86 L0 58 L0 116 Z" fill="#ffe9a8" opacity=".22"/>
<path d="M46 240 L63 102 H93 L110 240 Z" fill="#fff"/><path d="M59 135 H97 L101 167 H55 Z M51 200 H105 L108 228 H48 Z" fill="#e0453a"/>
<rect x="63" y="74" width="30" height="28" fill="#ffd34d"/><path d="M58 74 L78 54 L98 74 Z" fill="#e0453a"/><rect x="56" y="100" width="44" height="7" fill="#27365e"/>
<ellipse cx="78" cy="242" rx="62" ry="14" fill="#4a4f5e"/>
${nebel(122,.22,0)}
<g class="moewe"><path d="M188 220 H352 L330 252 H212 Z" fill="#e0453a"/><path d="M188 220 H352 L347 228 H193 Z" fill="#fff"/>
<rect x="232" y="190" width="74" height="30" rx="4" fill="#fff"/><rect x="242" y="198" width="12" height="11" fill="#1f6fb2"/><rect x="264" y="198" width="12" height="11" fill="#1f6fb2"/><rect x="286" y="198" width="12" height="11" fill="#1f6fb2"/>
<rect x="262" y="160" width="22" height="30" fill="#ffd34d"/><rect x="262" y="160" width="22" height="8" fill="#14264f"/>
<circle cx="278" cy="146" r="9" fill="#dfe6f4" opacity=".8"/><circle cx="295" cy="133" r="13" fill="#dfe6f4" opacity=".6"/><circle cx="320" cy="122" r="17" fill="#dfe6f4" opacity=".4"/></g>
<path d="M0 248 q25 -14 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 V278 q0 22 -22 22 H22 q-22 0 -22 -22 Z" fill="#1f6fb2"/>
${nebel(232,.3,-20)}${nebel(180,.16,-35)}
<text x="338" y="88" text-anchor="middle" font-size="24" font-weight="900" fill="#ffd34d" font-family="system-ui,sans-serif">TUUUT!</text></svg>`;})();

const wortKarte=(c,w,titel)=>`<div class="nh-wort">${titel?`<div>${c.T('gesucht')}</div>`:''}<b>${c.T(w[0])}</b>${w[1]?`<div class="erk">${c.T(w[1])}</div>`:''}</div>`;
const hinweise=(c,liste)=>liste.map(h=>`<div class="nh-h${h.weg?' weg':''}"><span lang="de" dir="auto">${c.esc(h.t)}</span><small>${c.esc(c.name(h.pid))}${h.weg?'<br>'+c.T(h.weg):''}</small></div>`).join('');
const knopf=(c,a,text,gelb)=>`<button class="breit${gelb?' gelb':''}" data-tu='${c.esc(JSON.stringify(a))}'>${c.T(text)}</button>`;
function lichter(c){
  const n=c.opt.runden,z=ziel(c.G);
  let h='';for(let i=0;i<n;i++)h+=`<i class="${i<c.s.licht?'an':''}${i===z-1?' z':''}"></i>`;
  return `<div class="nh-licht" role="img" aria-label="${c.s.licht} von ${n} Lichtern, Ziel ${z}">${h}</div>`;
}

function zeige(c){
  const s=c.s,G=c.G;
  if(!s.phase)return '';
  const stand=`<div class="nh-zahl"><div><b>💡 ${s.licht}</b>${c.T('licht')}</div><div><b>🎯 ${ziel(G)}</b>${c.T('ziel')}</div></div>${lichter(c)}`;
  if(G.phase==='ende'){
    const sieg=s.licht>=ziel(G);
    return `<div class="mitte nh">${sieg?titelbild:''}<div class="hinweis" role="status">${c.T(sieg?'sieg':'knapp')}</div>${stand}</div>`;
  }
  const kap=c.ich.pid===s.kap,w=eintrag(s.wort),online=c.online.includes(s.kap);
  let h=`<div class="kopf"><span><b>${s.nr}/${c.opt.runden}</b> ${c.T('runde')}</span><span>${s.bis?`⏱ <b id="nhZeit" data-bis="${s.bis}"></b> s`:''}</span></div>${stand}
  <p style="text-align:center">🧢 <b>${c.esc(c.name(s.kap))}</b><br>${c.T('kap')}</p>`;
  const kapweg=s.phase!=='aufl'&&!kap&&(c.chef||!online)?knopf(c,{t:'kapweg'},'ueber'):'';
  if(s.phase==='hinweis'){
    const geber=G.players.filter(p=>p.pid!==s.kap);
    const stehen=`<div class="reihe" aria-live="polite">${geber.map(p=>`<span class="chip">${c.esc(p.name)} ${s.da.includes(p.pid)?'✓':c.online.includes(p.pid)?'…':'⚪'}</span>`).join('')}</div>`;
    if(kap)h+=`<div class="hinweis warte">🌫️ ${c.T('duKap')}</div>`;
    else{
      h+=wortKarte(c,w,true);
      if(s.da.includes(c.ich.pid)){
        const m=c.lokal.mein&&c.lokal.mein.r===G.runde?c.lokal.mein.w:[];
        h+=`<div class="hinweis warte">${c.T('dein')} ${c.esc(m.join(', '))} ✓</div>`;
      }else{
        let f='';for(let i=0;i<s.anzahl;i++)f+=`<label for="nhW${i}">${c.T('hinweis')}${s.anzahl>1?' '+(i+1):''}</label><input type="text" id="nhW${i}" data-runde="${G.runde}" maxlength="24" autocomplete="off" lang="de" dir="auto" enterkeyhint="send">`;
        h+=`<p><b>${c.T(s.anzahl>1?'gib2':'gib1')}</b><br>${c.T('gleichWeg')}</p><form id="nhHin">${f}<p class="warn" id="nhWarn" role="alert" hidden>${c.T('einWort')}</p><button class="gelb breit">${c.T('senden')}</button></form>`;
      }
    }
    h+=`<p style="text-align:center"><b>${geber.filter(p=>s.da.includes(p.pid)).length}/${geber.length}</b> ${c.T('fertig')}</p>${stehen}`;
    if(s.da.length&&(c.chef||s.da.includes(c.ich.pid)))h+=knopf(c,{t:'zu'},'ohne');
  }else if(s.phase==='pruefen'){
    const ich=c.ich.pid===s.pruefer&&!kap;
    if(ich){
      h+=wortKarte(c,w,true)+`<div class="hinweis">${c.T('pruef')}</div>`;
      h+=s.liste.map((x,i)=>`<button class="nh-h${x.weg?' weg':''}" aria-pressed="${x.weg?'true':'false'}" data-tu='{"t":"streich","i":${i}}'><span dir="auto">${x.weg?'✕':'✓'} ${c.esc(x.t)}</span><small>${c.esc(c.name(x.pid))}${x.weg?'<br>'+c.T(x.weg):''}</small></button>`).join('')||`<p>${c.T('keine')}</p>`;
      h+=knopf(c,{t:'frei'},'freigeben',true);
    }else{
      h+=(kap?`<div class="hinweis warte">🌫️ ${c.T('duKap')}</div>`:wortKarte(c,w,true))+`<div class="hinweis warte">${c.T('wirdGeprueft')} ${c.esc(c.name(s.pruefer))}</div>`;
      if(!kap&&!c.online.includes(s.pruefer))h+=knopf(c,{t:'pruefe'},'ichPruefe');
    }
  }else if(s.phase==='raten'){
    if(!kap)h+=wortKarte(c,w,true);
    h+=(hinweise(c,s.liste)||`<div class="hinweis warte">${c.T('keine')}</div>`);
    if(s.verschluckt)h+=`<p style="text-align:center">🌫️ ${s.verschluckt} × ${c.T('verschluckt')}</p>`;
    if(kap)h+=`<form id="nhTipp"><label for="nhT"><b>${c.T('rate')}</b></label><input type="text" id="nhT" data-runde="${G.runde}" maxlength="40" autocomplete="off" lang="de" dir="auto" aria-label="Deine Antwort" enterkeyhint="send"><button class="gelb breit">${c.T('raten')}</button></form>${knopf(c,{t:'passen'},'passen')}`;
    else h+=`<div class="hinweis warte">${c.T('ratet')}</div>`;
  }else{
    h+=`<div class="hinweis" role="status">${s.erg==='richtig'?'💡':s.erg==='falsch'?'🌫️':'⏭️'} ${c.T(s.erg)}</div>`;
    if(s.tipp)h+=`<p style="text-align:center">${c.T('antwort')} <b dir="auto">${c.esc(s.tipp)}</b></p>`;
    h+=wortKarte(c,w,false)+hinweise(c,s.liste);
    if(s.erg==='falsch')h+=knopf(c,{t:'doch'},'doch');
    h+=knopf(c,{t:'weiter'},s.nr>=c.opt.runden?'ergebnis':'weiter',true);
  }
  return `<div class="mitte nh">${h}${kapweg}</div>`;
}

let uhr=0;
const tick=()=>{const e=document.getElementById('nhZeit');if(e)e.textContent=Math.max(0,Math.ceil((+e.dataset.bis-Date.now())/1000));};
function binden(c,app){
  const s=c.s;
  if(!uhr)uhr=setInterval(tick,500);
  tick();
  /* Der Kern sagt dem Spiel nicht, wer Gastgeber:in ist: dieses Gerät meldet sich selbst zum Prüfen. */
  if(c.chef&&c.G.phase==='spiel'&&s.phase==='pruefen'&&s.pruefer!==c.ich.pid&&s.kap!==c.ich.pid&&s.gast!==c.ich.pid)setTimeout(()=>c.tu({t:'gast'}),0);
  const hin=app.querySelector('#nhHin');
  if(hin)hin.onsubmit=e=>{
    e.preventDefault();
    const w=[...hin.querySelectorAll('input')].map(x=>x.value.trim());
    if(!w.every(wortOk)){hin.querySelector('#nhWarn').hidden=false;return;}
    c.lokal.mein={r:c.G.runde,w};c.merke();c.tu({t:'hinweis',w});
  };
  const tipp=app.querySelector('#nhTipp');
  if(tipp)tipp.onsubmit=e=>{e.preventDefault();const w=tipp.querySelector('input').value.trim();if(w)c.tu({t:'tipp',w});};
}

window.SPIEL={
  id:'nebel',name:'Nebelhorn',
  unter:['Ein Wort als Hinweis – gleiche Wörter verschluckt der Nebel.','Una palabra como pista: la niebla se traga las repetidas.','Uma palavra como pista: o nevoeiro engole as repetidas.','Одно слово-подсказка: одинаковые глотает туман.','Mỗi người một từ gợi ý – từ trùng bị sương nuốt.','كلمة واحدة للتلميح، والمكررة يبتلعها الضباب.','Tek kelimelik ipucu: aynı olanları sis yutar.','Одне слово-підказка: однакові ковтає туман.'],
  titelbild,texte,min:3,max:8,
  regeln:[
  ['Alle spielen zusammen. Reihum ist eine Person Kapitän und sieht das Wort nicht.','Todos juegan juntos. Por turnos, una persona es capitán y no ve la palabra.','Todos jogam juntos. À vez, uma pessoa é o capitão e não vê a palavra.','Все играют вместе. По очереди один — капитан и не видит слово.','Cả nhóm cùng chơi. Lần lượt một người làm thuyền trưởng và không thấy từ.','الجميع يلعب معًا. بالدور يصبح شخص قبطانًا ولا يرى الكلمة.','Herkes birlikte oynar. Sırayla biri kaptan olur ve kelimeyi görmez.','Усі грають разом. По черзі хтось капітан і не бачить слова.'],
  ['Alle anderen schreiben geheim ein Hinweiswort (bei 3 Personen: zwei).','Los demás escriben en secreto una palabra de pista (con 3 personas: dos).','Os outros escrevem em segredo uma palavra-pista (com 3 pessoas: duas).','Остальные тайно пишут по слову-подсказке (втроём — по два).','Những người khác bí mật viết một từ gợi ý (3 người: hai từ).','الآخرون يكتبون سرًا كلمة تلميح (مع 3 أشخاص: كلمتين).','Diğerleri gizlice bir ipucu yazar (3 kişide: iki).','Інші таємно пишуть слово-підказку (утрьох — по два).'],
  ['Gleiche oder verwandte Wörter verschwinden im Nebel. Eine Person prüft.','Las palabras iguales o parecidas desaparecen. Una persona revisa.','Palavras iguais ou parecidas desaparecem. Uma pessoa verifica.','Одинаковые и родственные слова исчезают. Один человек проверяет.','Từ giống hoặc cùng gốc bị xóa. Một người kiểm tra.','الكلمات المتشابهة تختفي. شخص واحد يراجع.','Aynı veya akraba kelimeler silinir. Bir kişi kontrol eder.','Однакові та споріднені слова зникають. Одна людина перевіряє.'],
  ['Der Kapitän rät einmal oder passt. Richtig: +1 Licht. Falsch: −1 Licht.','El capitán adivina una vez o pasa. Bien: +1 luz. Mal: −1 luz.','O capitão tenta uma vez ou passa. Certo: +1 luz. Errado: −1 luz.','Капитан угадывает один раз или пасует. Верно: +1 огонь. Неверно: −1.','Thuyền trưởng đoán một lần hoặc bỏ. Đúng: +1 đèn. Sai: −1 đèn.','القبطان يخمّن مرة أو يمرر. صحيح: +1 نور. خطأ: −1.','Kaptan bir kez tahmin eder veya pas der. Doğru: +1 ışık. Yanlış: −1.','Капітан вгадує один раз або пасує. Правильно: +1 вогонь. Неправильно: −1.'],
  ['Ihr gewinnt zusammen, wenn am Ende genug Lichter brennen (6 von 10 Runden).','Ganáis juntos si al final hay suficientes luces (6 de 10 rondas).','Ganham juntos se no fim houver luzes suficientes (6 em 10 rondas).','Вы побеждаете вместе, если в конце горит достаточно огней (6 из 10).','Cả nhóm thắng nếu cuối cùng đủ đèn sáng (6 trên 10 vòng).','تفوزون معًا إذا بقيت أنوار كافية (6 من 10).','Sonda yeterince ışık yanarsa birlikte kazanırsınız (10 turda 6).','Ви перемагаєте разом, якщо наприкінці досить вогнів (6 із 10).']
  ],
  schalter:[{k:'runden',name:'Runden',std:10,werte:[[8,'8'],[10,'10'],[13,'13']]},{k:'zeit',name:'Zeitlimit',std:0,werte:[[0,'aus'],[60,'60 s'],[90,'90 s']]}],
  themen:IN.themen?{name:'Themen',liste:IN.themen,std:IN.std}:undefined,
  start(G){G.s={nr:1,licht:0,benutzt:[],kap:null,gast:null};neueRunde(G,null);},
  aktion,takt,sicht,zeige,binden,
  sieger:G=>G.s.licht>=ziel(G)?G.players.map(p=>p.name):[]
};
})();
