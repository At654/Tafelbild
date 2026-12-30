/* Pssst! Nur Geräusche – gemeinsames Ratespiel: eine Person macht Geräusche und Gesten, die anderen raten. */
(function(){
"use strict";
const W=Kiste.W;
/* [Zeichen, Hinweis-Zeichen (Computer), Klänge (Computer), de, vi, ar, es, pt, uk] */
const WORTE=`🧾|🖨️👋|0,3|Kassenbon|Hóa đơn|إيصال الدفع|Tique de caja|Talão|Чек
🛒|🚶🛞|5,2|Einkaufswagen|Xe đẩy hàng|عربة التسوق|Carrito de la compra|Carrinho de compras|Візок для покупок
🧺|✊🚶|2,3|Einkaufskorb|Giỏ hàng|سلة التسوق|Cesta de la compra|Cesto de compras|Кошик
🔫|👉📦|0,0|Scanner|Máy quét mã|الماسح الضوئي|Escáner|Leitor de códigos|Сканер
💶|🤲🔢|1,3|Wechselgeld|Tiền thối lại|باقي النقود|Cambio (vuelta)|Troco|Решта
💳|👇🔢|0|Kartenzahlung|Trả bằng thẻ|الدفع بالبطاقة|Pago con tarjeta|Pagamento com cartão|Оплата карткою
🪙|👆💫|1,1|Münze|Đồng xu|قطعة نقدية|Moneda|Moeda|Монета
🗄️|🤜💶|1,2|Kasse öffnen|Mở ngăn kéo tiền|فتح صندوق النقود|Abrir la caja|Abrir a caixa|Відкрити касу
🛍️|🤲👕|3,3|Einkaufstüte|Túi mua hàng|كيس التسوق|Bolsa de compras|Saco de compras|Пакет
🎁|✂️🎀|3,3,2|Geschenk einpacken|Gói quà|تغليف هدية|Envolver un regalo|Embrulhar um presente|Пакувати подарунок
🍎|✊😋|2|Apfel|Quả táo|تفاحة|Manzana|Maçã|Яблуко
🍌|👐👄|3|Banane|Quả chuối|موزة|Plátano|Banana|Банан
🍋|😖💦|4|Zitrone|Quả chanh|ليمونة|Limón|Limão|Лимон
🥚|🤏🐔|2,4|Ei|Quả trứng|بيضة|Huevo|Ovo|Яйце
🥛|🐄🥄|4,4|Milch|Sữa|حليب|Leche|Leite|Молоко
🧀|🐭👃|3|Käse|Phô mai|جبن|Queso|Queijo|Сир
🍞|🔪🌅|3,2|Brot|Bánh mì|خبز|Pan|Pão|Хліб
🍦|👅🥶|7|Eis|Kem|مثلجات|Helado|Gelado|Морозиво
☕|🌅🔥|4,5|Kaffee|Cà phê|قهوة|Café|Café|Кава
🧃|🥤👄|4,3|Saft|Nước ép|عصير|Zumo|Sumo|Сік
💧|🫙👄|4,4,4|Wasserflasche|Chai nước|قارورة ماء|Botella de agua|Garrafa de água|Пляшка води
🍫|🤏😋|2,3|Schokolade|Sô-cô-la|شوكولاتة|Chocolate|Chocolate|Шоколад
🍟|🔥🧂|3,7|Chips|Khoai tây lát giòn|رقائق البطاطس|Patatas fritas de bolsa|Batatas fritas de pacote|Чипси
🧅|😢🔪|2,2|Zwiebel|Củ hành|بصلة|Cebolla|Cebola|Цибуля
🥕|🐰🦷|2,2|Karotte|Cà rốt|جزرة|Zanahoria|Cenoura|Морква
🐟|🌊👃|4,7|Fisch|Cá|سمكة|Pescado|Peixe|Риба
👕|🙆📏|3|T-Shirt|Áo thun|قميص|Camiseta|T-shirt|Футболка
👖|🦵🦵|3,7|Hose|Quần|بنطلون|Pantalón|Calças|Штани
🧥|🥶🤗|7,3|Jacke|Áo khoác|معطف|Chaqueta|Casaco|Куртка
👟|🏃👣|2,2|Turnschuhe|Giày thể thao|حذاء رياضي|Zapatillas|Ténis|Кросівки
🧢|🙆☀️|7|Mütze|Mũ|قبعة|Gorra|Boné|Кепка
🧦|🦶👃|3|Socken|Tất|جوارب|Calcetines|Meias|Шкарпетки
👓|👀🔍|2|Brille|Kính mắt|نظارة|Gafas|Óculos|Окуляри
⌚|✋👀|2,2,2|Armbanduhr|Đồng hồ đeo tay|ساعة يد|Reloj|Relógio|Годинник
🧴|✊🫱|4,3|Shampoo|Dầu gội|شامبو|Champú|Champô|Шампунь
🪥|😁↔️|3,3,3|Zahnbürste|Bàn chải đánh răng|فرشاة أسنان|Cepillo de dientes|Escova de dentes|Зубна щітка
🧼|👐🫧|4|Seife|Xà phòng|صابون|Jabón|Sabão|Мило
🧻|🔄🚽|3,3|Toilettenpapier|Giấy vệ sinh|ورق التواليت|Papel higiénico|Papel higiénico|Туалетний папір
💄|👄🪞|7|Lippenstift|Son môi|أحمر الشفاه|Pintalabios|Batom|Помада
🧹|↔️🍂|3,7,3|Besen|Cái chổi|مكنسة|Escoba|Vassoura|Мітла
📱|👆👂|6,0|Handy|Điện thoại|هاتف محمول|Móvil|Telemóvel|Телефон
🎧|🙉🎵|5,6|Kopfhörer|Tai nghe|سماعات|Auriculares|Auscultadores|Навушники
🔦|🌑👉|2,7|Taschenlampe|Đèn pin|مصباح يدوي|Linterna|Lanterna|Ліхтарик
🔋|🪫⚡|5,0|Batterie|Pin|بطارية|Pila|Pilha|Батарейка
✂️|✌️📄|2,3|Schere|Cái kéo|مقص|Tijeras|Tesoura|Ножиці
📏|↔️👀|2|Lineal|Thước kẻ|مسطرة|Regla|Régua|Лінійка
🖊️|✍️📄|2,3|Kugelschreiber|Bút bi|قلم|Bolígrafo|Caneta|Ручка
🏷️|🤏💶|3,0|Preisschild|Nhãn giá|بطاقة السعر|Etiqueta de precio|Etiqueta de preço|Цінник
📦|🏋️🚚|2,2,3|Paket liefern|Giao thùng hàng|توصيل طرد|Entregar un paquete|Entregar uma encomenda|Доставити посилку
🪜|🧗📦|2,2|Regal auffüllen|Xếp hàng lên kệ|ملء الرفوف|Reponer la estantería|Repor a prateleira|Поповнити полицю
👗|🚪🪞|3,7|Umkleidekabine|Phòng thử đồ|غرفة تغيير الملابس|Probador|Provador|Примірочна
🚪|🚶↔️|7,6|Automatische Tür|Cửa tự động|باب أوتوماتيكي|Puerta automática|Porta automática|Автоматичні двері
🔔|👂🙋|6,6|Ladenklingel|Chuông cửa hàng|جرس المحل|Campanilla de la tienda|Campainha da loja|Дзвіночок у крамниці
📢|🎤🗣️|6,5|Durchsage|Thông báo qua loa|إعلان بمكبر الصوت|Aviso por megafonía|Aviso pelos altifalantes|Оголошення
🤝|🙂👋|6|Kundin begrüßen|Chào khách|الترحيب بالزبونة|Saludar a una clienta|Cumprimentar uma cliente|Привітати клієнтку
😠|🗯️🧾|2,2,5|Reklamation|Khiếu nại|شكوى|Reclamación|Reclamação|Скарга
⏳|🧍🧍|2,5|Warteschlange|Xếp hàng chờ|طابور|Cola de espera|Fila de espera|Черга
🔑|🔄🚪|1,2|Laden abschließen|Khóa cửa hàng|إقفال المحل|Cerrar la tienda con llave|Fechar a loja à chave|Замкнути крамницю
🧽|🔄✨|3,4|Kasse putzen|Lau quầy thu ngân|تنظيف الكاشير|Limpiar la caja|Limpar a caixa|Протерти касу`
.split('\n').map(z=>{const p=z.split('|');return{z:p[0],h:p[1],k:p[2].split(',').map(Number),n:{de:p[3],vi:p[4],ar:p[5],es:p[6],pt:p[7],uk:p[8]}};});

/* ---------- Klänge (selbst erzeugt) ---------- */
const KLANG=[
 ['📟',[[1400,.12,'square']]],
 ['🛎️',[[1568,.15,'triangle'],[2093,.4,'triangle',.1]]],
 ['✊',[[110,.08,'square'],[110,.08,'square',.18],[110,.08,'square',.36]]],
 ['🍃',[[0,.5]]],
 ['💧',[[900,.09,'sine'],[500,.12,'sine',.12],[1100,.09,'sine',.34]]],
 ['🐝',[[95,.7,'sawtooth']]],
 ['🔔',[[784,.4,'sine'],[587,.6,'sine',.35]]],
 ['💨',[[0,.9,'weich']]],
];
let ac=null;
function klang(nr,ab){
  try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.resume)ac.resume();
    for(const [f,d,typ,w] of KLANG[nr][1]){const t0=ac.currentTime+(ab||0)+(w||0),g=ac.createGain();let q;
      if(f){q=ac.createOscillator();q.type=typ;q.frequency.value=f;g.gain.setValueAtTime(.16,t0);g.gain.exponentialRampToValueAtTime(.001,t0+d);q.connect(g);}
      else{const b=ac.createBuffer(1,Math.ceil(ac.sampleRate*d),ac.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;
        q=ac.createBufferSource();q.buffer=b;const fi=ac.createBiquadFilter();fi.type=typ?'lowpass':'highpass';fi.frequency.value=typ?700:2500;
        if(typ){g.gain.setValueAtTime(.001,t0);g.gain.exponentialRampToValueAtTime(.3,t0+d/2);}else g.gain.setValueAtTime(.12,t0);
        g.gain.exponentialRampToValueAtTime(.001,t0+d);q.connect(fi);fi.connect(g);}
      g.connect(ac.destination);q.start(t0);q.stop(t0+d);}
  }catch(e){}
}

const U={
 runde:W('Runde {a} von {b}','Vòng {a}/{b}','الجولة {a} من {b}','Ronda {a} de {b}','Ronda {a} de {b}','Раунд {a} з {b}','Раунд {a} из {b}','Tur {a}/{b}'),
 punkte:W('⭐ {a} Punkte · Ziel: {b}','⭐ {a} điểm · Mục tiêu: {b}','⭐ النقاط: {a} · الهدف: {b}','⭐ {a} puntos · Meta: {b}','⭐ {a} pontos · Meta: {b}','⭐ Балів: {a} · Ціль: {b}','⭐ Очки: {a} · Цель: {b}','⭐ {a} puan · Hedef: {b}'),
 geheim:W('Dein geheimer Begriff:','Từ bí mật của bạn:','كلمتك السرية:','Tu palabra secreta:','A tua palavra secreta:','Твоє таємне слово:','Твоё секретное слово:','Gizli kelimen:'),
 pssst:W('Pssst! Nicht reden. Nur Geräusche und Gesten.','Suỵt! Không nói. Chỉ dùng âm thanh và cử chỉ.','هس! لا تتكلم. أصوات وحركات فقط.','¡Chsss! No hables. Solo sonidos y gestos.','Chiu! Não fales. Só sons e gestos.','Тсс! Не говори. Лише звуки й жести.','Тсс! Не говори. Только звуки и жесты.','Şşt! Konuşma. Sadece ses ve hareket.'),
 knoepfe:W('Klang-Knöpfe (wenn du willst):','Nút âm thanh (nếu muốn):','أزرار الأصوات (إن أردت):','Botones de sonido (si quieres):','Botões de som (se quiseres):','Кнопки звуків (за бажанням):','Кнопки звуков (по желанию):','Ses düğmeleri (istersen):'),
 los:W('Jetzt dürfen die anderen raten ➜','Bây giờ để mọi người đoán ➜','الآن دور الآخرين في التخمين ➜','Ahora que adivinen ➜','Agora os outros adivinham ➜','Тепер хай інші вгадують ➜','Теперь пусть угадывают ➜','Şimdi diğerleri tahmin etsin ➜'),
 schau:W('{n} macht Geräusche und Gesten. Schau und hör gut hin!','{n} đang làm âm thanh và cử chỉ. Hãy xem và nghe kỹ!','{n} يقدم أصواتاً وحركات. انظر واستمع جيداً!','{n} hace sonidos y gestos. ¡Mira y escucha bien!','{n} faz sons e gestos. Vê e ouve bem!','{n} показує звуками й жестами. Дивись і слухай!','{n} показывает звуками и жестами. Смотри и слушай!','{n} ses ve hareket yapıyor. İyi bak ve dinle!'),
 rate:W('Was ist es? Tippe auf eine Karte.','Đó là gì? Chạm vào một thẻ.','ما هو؟ المس بطاقة.','¿Qué es? Toca una carta.','O que é? Toca numa carta.','Що це? Торкнися картки.','Что это? Нажми на карту.','Bu ne? Bir karta dokun.'),
 nochmal:W('🔁 Klänge noch einmal','🔁 Nghe lại','🔁 أعد الأصوات','🔁 Oír otra vez','🔁 Ouvir outra vez','🔁 Послухати ще раз','🔁 Ещё раз','🔁 Tekrar dinle'),
 zeichen:W('Gesten:','Cử chỉ:','الحركات:','Gestos:','Gestos:','Жести:','Жесты:','Hareketler:'),
 hilfe:W('🎓 Fachfrage: 2 falsche Karten weg','🎓 Câu hỏi: bỏ 2 thẻ sai','🎓 سؤال: احذف بطاقتين خاطئتين','🎓 Pregunta: quitar 2 cartas falsas','🎓 Pergunta: tirar 2 cartas erradas','🎓 Запитання: прибрати 2 хибні картки','🎓 Вопрос: убрать 2 неверные карты','🎓 Soru: 2 yanlış kartı kaldır'),
 war:W('Letzte Runde: {w} – {a} von {b} richtig.','Vòng trước: {w} – {a}/{b} đoán đúng.','الجولة السابقة: {w} – {a} من {b} صحيح.','Ronda anterior: {w}: {a} de {b} acertaron.','Ronda anterior: {w} – {a} de {b} acertaram.','Минулий раунд: {w} – {a} з {b} вгадали.','Прошлый раунд: {w} – {a} из {b} угадали.','Önceki tur: {w} – {a}/{b} doğru.'),
 wartet:W('Die anderen raten …','Mọi người đang đoán …','الآخرون يخمنون …','Los demás adivinan …','Os outros estão a adivinhar …','Інші вгадують …','Остальные угадывают …','Diğerleri tahmin ediyor …'),
};

const css=document.createElement('style');
css.textContent=`.ps-kopf{display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;font-weight:700}
.ps-box{background:#19294f;border-radius:16px;padding:14px;margin:10px 0;text-align:center}
.ps-gross{font-size:64px;line-height:1.2}.ps-wort{font-size:26px;font-weight:800;color:#ffd34d}
.ps-box small,.ps-karte small{display:block;font-size:13px;font-weight:400;opacity:.75}
.ps-klaenge{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.ps-klaenge button{min-height:56px;font-size:28px;border:0;border-radius:12px;background:#e8edfb;cursor:pointer}
.ps-karten{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:8px}
.ps-karte{min-height:104px;border:0;border-radius:14px;background:#fff;color:#14264f;font:700 16px system-ui,sans-serif;padding:8px;cursor:pointer}
.ps-karte span{display:block;font-size:40px}.ps-karte:disabled{opacity:.35;cursor:default}
.ps-zeichen{font-size:52px}`;
document.head.appendChild(css);

const zahl=x=>Number.isInteger(x);
function neueRunde(s,ctx){
  s.dar=s.runde%s.n;s.phase='zeigen';s.klang=[];s.gesten='';s.tipps={};s.weg={};
  let frei=WORTE.map((_,i)=>i).filter(i=>!s.benutzt.includes(i));
  s.wort=frei[ctx.rnd(frei.length)];s.benutzt.push(s.wort);
  const andere=ctx.misch(WORTE.map((_,i)=>i).filter(i=>i!==s.wort)).slice(0,5);
  s.karten=ctx.misch([s.wort,...andere]);
}
Kiste.spiel({
 icon:'🤫',
 name:W('Pssst! Nur Geräusche','Suỵt! Chỉ có âm thanh','هس! أصوات فقط','¡Chsss! Solo sonidos','Chiu! Só sons','Тсс! Лише звуки','Тсс! Только звуки','Şşt! Sadece sesler'),
 kurz:W('Eine Person zeigt mit Geräuschen und Gesten eine Ware oder Situation. Alle anderen raten. Ihr sammelt gemeinsam Punkte.','Một người diễn tả một món hàng hoặc tình huống bằng âm thanh và cử chỉ. Những người khác đoán. Cả nhóm cùng ghi điểm.','شخص يمثّل سلعة أو موقفاً بالأصوات والحركات. الآخرون يخمنون. تجمعون النقاط معاً.','Una persona representa un producto o situación con sonidos y gestos. Los demás adivinan. Sumáis puntos juntos.','Uma pessoa representa um produto ou situação com sons e gestos. Os outros adivinham. Juntam pontos em conjunto.','Одна людина показує товар або ситуацію звуками й жестами. Інші вгадують. Ви разом набираєте бали.','Один человек показывает товар или ситуацию звуками и жестами. Остальные угадывают. Очки общие.','Bir kişi ses ve hareketlerle bir ürünü ya da durumu anlatır. Diğerleri tahmin eder. Puanlar ortaktır.'),
 regeln:W('<li>Eine Person bekommt einen geheimen Begriff.</li><li>Sie darf nicht reden. Nur Geräusche und Gesten.</li><li>Die anderen wählen eine von 6 Karten.</li><li>Jede richtige Karte gibt 1 Punkt für alle.</li><li>Erreicht ihr das Ziel, gewinnt ihr zusammen.</li>',
 '<li>Một người nhận một từ bí mật.</li><li>Người đó không được nói. Chỉ dùng âm thanh và cử chỉ.</li><li>Những người khác chọn 1 trong 6 thẻ.</li><li>Mỗi thẻ đúng được 1 điểm cho cả nhóm.</li><li>Đạt mục tiêu thì cả nhóm thắng.</li>',
 '<li>يحصل شخص على كلمة سرية.</li><li>لا يجوز له الكلام. أصوات وحركات فقط.</li><li>يختار الآخرون بطاقة من 6 بطاقات.</li><li>كل بطاقة صحيحة تعطي نقطة للجميع.</li><li>إذا وصلتم إلى الهدف فزتم معاً.</li>',
 '<li>Una persona recibe una palabra secreta.</li><li>No puede hablar. Solo sonidos y gestos.</li><li>Los demás eligen 1 de 6 cartas.</li><li>Cada carta correcta da 1 punto al grupo.</li><li>Si llegáis a la meta, ganáis juntos.</li>',
 '<li>Uma pessoa recebe uma palavra secreta.</li><li>Não pode falar. Só sons e gestos.</li><li>Os outros escolhem 1 de 6 cartas.</li><li>Cada carta certa dá 1 ponto ao grupo.</li><li>Se chegarem à meta, ganham juntos.</li>',
 '<li>Одна людина отримує таємне слово.</li><li>Говорити не можна. Лише звуки й жести.</li><li>Інші обирають 1 з 6 карток.</li><li>Кожна правильна картка дає 1 бал усім.</li><li>Досягнете цілі – перемагаєте разом.</li>',
 '<li>Один получает секретное слово.</li><li>Говорить нельзя. Только звуки и жесты.</li><li>Остальные выбирают 1 из 6 карт.</li><li>Каждая верная карта даёт 1 очко всем.</li><li>Достигли цели – победили вместе.</li>',
 '<li>Bir kişi gizli bir kelime alır.</li><li>Konuşamaz. Sadece ses ve hareket.</li><li>Diğerleri 6 karttan birini seçer.</li><li>Her doğru kart herkese 1 puan verir.</li><li>Hedefe ulaşırsanız birlikte kazanırsınız.</li>'),
 min:2,max:6,geheim:true,botPause:1500,
 start(n,ctx){
  const runden=n<=3?n*2:n;
  const s={n,runde:0,runden,punkte:0,ziel:Math.ceil(runden*(n-1)*.5),benutzt:[],letzte:null};
  neueRunde(s,ctx);return s;
 },
 dran(s){
  if(s.runde>=s.runden)return[];
  if(s.phase==='zeigen')return[s.dar];
  const l=[];for(let i=0;i<s.n;i++)if(i!==s.dar&&s.tipps[i]===undefined)l.push(i);return l;
 },
 zug(s,i,a,ctx){
  if(!a||s.runde>=s.runden||!this.dran(s).includes(i))return false;
  if(s.phase==='zeigen'){
   if(a.a==='klang'&&zahl(a.k)&&KLANG[a.k]){if(ctx.spieler[i]&&ctx.spieler[i].bot)s.gesten=WORTE[s.wort].h;s.klang.push(a.k);if(s.klang.length>6)s.klang.shift();s.nr=(s.nr||0)+1;return true;}
   if(a.a==='fertig'){s.phase='raten';return true;}
   return false;
  }
  if(a.a==='hilfe'){
   if(!ctx.klasse||s.weg[i])return false;
   s.weg[i]=a.ok===true?ctx.misch(s.karten.filter(k=>k!==s.wort)).slice(0,2):[];return true;
  }
  if(a.a!=='rate'||!s.karten.includes(a.k)||(s.weg[i]||[]).includes(a.k))return false;
  s.tipps[i]=a.k;if(a.k===s.wort)s.punkte++;
  if(!this.dran(s).length){
   s.letzte={wort:s.wort,richtig:Object.values(s.tipps).filter(k=>k===s.wort).length,von:s.n-1};
   s.runde++;if(s.runde<s.runden)neueRunde(s,ctx);
  }
  return true;
 },
 sicht(s,i){
  const c=JSON.parse(JSON.stringify(s));
  if(s.runde>=s.runden)return c;
  if(i!==s.dar)c.wort=-1;
  for(const k in c.tipps)if(+k!==i)c.tipps[k]=-1;
  for(const k in c.weg)if(+k!==i)delete c.weg[k];
  c.benutzt=[];return c;
 },
 bot(s,i,ctx){
  if(s.phase==='zeigen'){
   const k=WORTE[s.wort].k;
   return s.klang.length<k.length?{a:'klang',k:k[s.klang.length]}:{a:'fertig'};
  }
  const weg=s.weg[i]||[],falsch=s.karten.filter(k=>k!==s.wort&&!weg.includes(k));
  return{a:'rate',k:ctx.rnd(100)<55?s.wort:falsch[ctx.rnd(falsch.length)]};
 },
 ende(s){
  return s.runde<s.runden?null:{coop:true,gewonnen:s.punkte>=s.ziel,text:U.punkte,vars:{a:s.punkte,b:s.ziel}};
 },
 zeichne(el,s,api){
  const t=api.t,esc=api.esc;
  const wort=k=>esc(t(WORTE[k].n));
  const zwei=k=>wort(k)+(api.lang!=='de'&&WORTE[k].n[api.lang]?'<small lang="de" dir="ltr">'+esc(WORTE[k].n.de)+'</small>':'');
  const letzte=s.letzte?`<p class="ps-box">${WORTE[s.letzte.wort].z} ${esc(t(U.war,{w:t(WORTE[s.letzte.wort].n),a:s.letzte.richtig,b:s.letzte.von}))}</p>`:'';
  if(api.ende){el.innerHTML=letzte;return;}
  const ich=api.ich,darsteller=ich===s.dar,name=(api.spieler[s.dar]||{}).name||'';
  /* Ergebnis der Fachfrage erst hier senden: der Spielstand kann sich während der Frage geändert haben. */
  const b=api.lokal.hilfe;
  if(b&&api.darf){delete api.lokal.hilfe;if(b.runde===s.runde&&b.ich===ich&&!s.weg[ich]){api.send({a:'hilfe',ok:b.ok});return;}}
  let h=`<div class="ps-kopf"><span>${esc(t(U.runde,{a:s.runde+1,b:s.runden}))}</span><span>${esc(t(U.punkte,{a:s.punkte,b:s.ziel}))}</span></div>${letzte}`;
  const computer=api.spieler[s.dar]&&api.spieler[s.dar].bot;
  if(darsteller&&s.wort>=0){
   h+=`<div class="ps-box">${esc(t(U.geheim))}<div class="ps-gross">${WORTE[s.wort].z}</div><div class="ps-wort">${zwei(s.wort)}</div><p>🤫 ${esc(t(U.pssst))}</p></div>`;
   if(s.phase==='zeigen'&&api.darf)h+=`<p>${esc(t(U.knoepfe))}</p><div class="ps-klaenge" dir="ltr">${KLANG.map((k,i)=>`<button data-k="${i}" aria-label="${i+1}">${k[0]}</button>`).join('')}</div><button class="kiBtn" data-fertig>${esc(t(U.los))}</button>`;
   else h+=`<p class="kiHinweis">${esc(t(U.wartet))}</p>`;
  }else{
   h+=`<div class="ps-box"><div>${esc(t(U.schau,{n:name}))}</div>${computer&&s.gesten?`<p>${esc(t(U.zeichen))}</p><div class="ps-zeichen">${s.gesten}</div>`:''}<div class="ps-zeichen" dir="ltr">${s.klang.map(k=>KLANG[k][0]).join(' ')}</div>${s.klang.length?`<button class="kiBtn kiKlein" data-nochmal>${esc(t(U.nochmal))}</button>`:''}</div>`;
   const weg=s.weg[ich]||[],raten=s.phase==='raten'&&api.darf;
   if(s.phase==='raten'){
    h+=`<p><b>${esc(t(raten?U.rate:U.wartet))}</b></p><div class="ps-karten">${s.karten.map(k=>`<button class="ps-karte" data-w="${k}" ${raten&&!weg.includes(k)?'':'disabled'}><span>${WORTE[k].z}</span>${zwei(k)}</button>`).join('')}</div>`;
    if(raten&&api.klasse&&!s.weg[ich]&&Kiste._S&&Kiste._S.thema)h+=`<button class="kiBtn kiHell" data-hilfe>${esc(t(U.hilfe))}</button>`;
   }
  }
  el.innerHTML=h;
  /* neuen Klang abspielen */
  const marke=s.runde+':'+(s.nr||0);
  if(api.lokal.marke!==marke){api.lokal.marke=marke;if(s.klang.length)klang(s.klang[s.klang.length-1]);}
  el.querySelectorAll('[data-k]').forEach(x=>x.onclick=()=>api.send({a:'klang',k:+x.dataset.k}));
  el.querySelectorAll('[data-fertig]').forEach(x=>x.onclick=()=>api.send({a:'fertig'}));
  el.querySelectorAll('[data-nochmal]').forEach(x=>x.onclick=()=>s.klang.forEach((k,i)=>klang(k,i*.9)));
  el.querySelectorAll('[data-w]').forEach(x=>x.onclick=()=>{const k=+x.dataset.w;api.ton(520,.15);api.send({a:'rate',k});});
  el.querySelectorAll('[data-hilfe]').forEach(x=>x.onclick=()=>api.frage(ok=>{if(ok!==null){api.lokal.hilfe={runde:s.runde,ich,ok};api.neu();}}));
 },
});
})();
