/* Regalprofi – Ware in Reck-, Sicht-, Griff- und Bückzone einräumen und bei MHD-Ware auf FIFO achten. */
(function(){
"use strict";
const W=Kiste.W;
/* Zonen von oben nach unten */
const ZONEN=[
 {z:'🙆',n:W('Reckzone','Tầng trên cùng (phải với)','منطقة التمدد (الأعلى)','Zona alta (estirarse)','Zona alta (esticar-se)','Верхня зона (тягнутися)','Верхняя зона (тянуться)','Uzanma bölgesi (en üst)'),
  o:W('ganz oben','trên cùng','في الأعلى','arriba del todo','mesmo em cima','зовсім угорі','в самом верху','en üstte')},
 {z:'👀',n:W('Sichtzone','Tầng ngang tầm mắt','منطقة النظر','Zona de los ojos','Zona dos olhos','Зона очей','Зона глаз','Göz hizası'),
  o:W('Augenhöhe','ngang tầm mắt','بمستوى العين','a la altura de los ojos','à altura dos olhos','на рівні очей','на уровне глаз','göz seviyesi')},
 {z:'✋',n:W('Griffzone','Tầng vừa tầm tay','منطقة اليد','Zona de las manos','Zona das mãos','Зона рук','Зона рук','El hizası'),
  o:W('gut zu greifen','dễ lấy bằng tay','سهل الأخذ باليد','fácil de coger','fácil de agarrar','зручно взяти','удобно взять','kolay alınır')},
 {z:'🙇',n:W('Bückzone','Tầng dưới cùng (phải cúi)','منطقة الانحناء (الأسفل)','Zona baja (agacharse)','Zona baixa (baixar-se)','Нижня зона (нахилятися)','Нижняя зона (наклоняться)','Eğilme bölgesi (en alt)'),
  o:W('ganz unten','dưới cùng','في الأسفل','abajo del todo','mesmo em baixo','зовсім унизу','в самом низу','en altta')},
];
/* Eigenschaft bestimmt die Zone */
const ART={
 r:[0,W('leicht und selten gekauft','nhẹ và ít người mua','خفيف ونادراً ما يُشترى','ligero y se compra poco','leve e pouco comprado','легке, купують рідко','лёгкое, покупают редко','hafif ve az satılır')],
 g:[1,W('viel Gewinn für den Laden','cửa hàng lãi nhiều','ربح كبير للمحل','mucha ganancia para la tienda','muito lucro para a loja','великий прибуток для крамниці','большая прибыль для магазина','mağazaya çok kâr')],
 n:[1,W('neu – alle sollen es sehen','hàng mới – cần mọi người thấy','جديد – يجب أن يراه الجميع','nuevo: todos deben verlo','novo – todos devem ver','новинка – всі мають бачити','новинка – все должны видеть','yeni – herkes görmeli')],
 o:[2,W('wird sehr oft gekauft','được mua rất thường xuyên','يُشترى كثيراً جداً','se compra muy a menudo','compra-se muitas vezes','купують дуже часто','покупают очень часто','çok sık satılır')],
 s:[3,W('schwer und groß','nặng và to','ثقيل وكبير','pesado y grande','pesado e grande','важке й велике','тяжёлое и большое','ağır ve büyük')],
 b:[3,W('sehr billig – Kunden suchen es selbst','rất rẻ – khách tự tìm','رخيص جداً – يبحث عنه الزبون بنفسه','muy barato: el cliente lo busca','muito barato – o cliente procura-o','дуже дешеве – покупець сам шукає','очень дешёвое – покупатель сам ищет','çok ucuz – müşteri kendisi arar')],
};
/* Zeichen|Art|MHD(1)|de|vi|ar|es|pt|uk|ru|tr */
const WARE=`🕯️|r|0|Kerzen|Nến|شموع|Velas|Velas|Свічки|Свечи|Mum
🎂|r|0|Tortendeko|Đồ trang trí bánh|زينة الكعك|Adornos para tartas|Decoração de bolos|Прикраси для торта|Украшения для торта|Pasta süsü
🥤|r|0|Pappbecher|Cốc giấy|أكواب ورقية|Vasos de papel|Copos de papel|Паперові стакани|Бумажные стаканы|Karton bardak
🎈|r|0|Luftballons|Bóng bay|بالونات|Globos|Balões|Повітряні кульки|Воздушные шары|Balon
🎁|r|0|Geschenkpapier|Giấy gói quà|ورق الهدايا|Papel de regalo|Papel de embrulho|Подарунковий папір|Подарочная бумага|Hediye kâğıdı
🥢|r|0|Zahnstocher|Tăm|عيدان الأسنان|Palillos|Palitos|Зубочистки|Зубочистки|Kürdan
🪅|r|0|Partyhüte|Mũ dự tiệc|قبعات الحفلات|Gorros de fiesta|Chapéus de festa|Святкові ковпаки|Праздничные колпаки|Parti şapkası
🍫|g|1|Feine Pralinen|Sô-cô-la hảo hạng|شوكولاتة فاخرة|Bombones finos|Bombons finos|Вишукані цукерки|Изысканные конфеты|Kaliteli çikolata
☕|g|1|Premium-Kaffee|Cà phê cao cấp|قهوة ممتازة|Café premium|Café premium|Кава преміум|Кофе премиум|Premium kahve
🧴|g|0|Gesichtscreme|Kem dưỡng da mặt|كريم الوجه|Crema facial|Creme de rosto|Крем для обличчя|Крем для лица|Yüz kremi
🫒|g|1|Feines Olivenöl|Dầu ô liu ngon|زيت زيتون فاخر|Aceite de oliva fino|Azeite fino|Добра оливкова олія|Хорошее оливковое масло|Kaliteli zeytinyağı
🥣|n|1|Neues Bio-Müsli|Ngũ cốc hữu cơ mới|موسلي عضوي جديد|Muesli bio nuevo|Muesli bio novo|Нові біо-мюслі|Новые био-мюсли|Yeni organik müsli
🧃|n|1|Neuer Smoothie|Sinh tố mới|عصير سموذي جديد|Batido nuevo|Batido novo|Новий смузі|Новый смузи|Yeni smoothie
🌶️|n|1|Neue Chilisoße|Tương ớt mới|صلصة حارة جديدة|Salsa picante nueva|Molho picante novo|Новий соус чилі|Новый соус чили|Yeni acı sos
🍝|o|1|Nudeln|Mì ống|معكرونة|Pasta|Massa|Макарони|Макароны|Makarna
🪥|o|0|Zahnpasta|Kem đánh răng|معجون أسنان|Pasta de dientes|Pasta de dentes|Зубна паста|Зубная паста|Diş macunu
🍅|o|1|Tomatensoße|Xốt cà chua|صلصة الطماطم|Salsa de tomate|Molho de tomate|Томатний соус|Томатный соус|Domates sosu
🥛|o|1|H-Milch|Sữa tiệt trùng|حليب طويل الأمد|Leche UHT|Leite UHT|Молоко тривалого зберігання|Молоко долгого хранения|Uzun ömürlü süt
🍪|o|1|Butterkekse|Bánh quy bơ|بسكويت بالزبدة|Galletas de mantequilla|Bolachas de manteiga|Масляне печиво|Масляное печенье|Tereyağlı bisküvi
🥫|o|1|Dosengemüse|Rau đóng hộp|خضار معلبة|Verdura en lata|Legumes em lata|Овочеві консерви|Овощные консервы|Konserve sebze
🧼|o|0|Seife|Xà phòng|صابون|Jabón|Sabão|Мило|Мыло|Sabun
🌾|s|1|Mehl 5 kg|Bột mì 5 kg|طحين 5 كغ|Harina 5 kg|Farinha 5 kg|Борошно 5 кг|Мука 5 кг|Un 5 kg
💧|s|1|Wasserkasten|Két nước|صندوق ماء|Caja de agua|Grade de água|Ящик води|Ящик воды|Su kasası
🐕|s|1|Hundefutter 15 kg|Thức ăn cho chó 15 kg|طعام كلاب 15 كغ|Comida para perros 15 kg|Ração para cão 15 kg|Корм для собак 15 кг|Корм для собак 15 кг|Köpek maması 15 kg
🧺|s|0|Waschmittel 10 kg|Bột giặt 10 kg|مسحوق غسيل 10 كغ|Detergente 10 kg|Detergente 10 kg|Пральний порошок 10 кг|Стиральный порошок 10 кг|Deterjan 10 kg
🥔|s|0|Kartoffelsack 10 kg|Bao khoai tây 10 kg|كيس بطاطس 10 كغ|Saco de patatas 10 kg|Saco de batatas 10 kg|Мішок картоплі 10 кг|Мешок картошки 10 кг|Patates çuvalı 10 kg
🧂|b|1|Einfaches Salz|Muối thường|ملح عادي|Sal sencilla|Sal simples|Звичайна сіль|Обычная соль|Sade tuz
🍚|b|1|Billiger Reis|Gạo giá rẻ|أرز رخيص|Arroz barato|Arroz barato|Дешевий рис|Дешёвый рис|Ucuz pirinç`
.split('\n').map(z=>{const p=z.split('|');return{z:p[0],a:p[1],m:+p[2],n:W(...p.slice(3))};});

const U={
 karte:W('Ware {a} von {b}','Hàng {a}/{b}','السلعة {a} من {b}','Producto {a} de {b}','Produto {a} de {b}','Товар {a} з {b}','Товар {a} из {b}','Ürün {a}/{b}'),
 wohin:W('Wohin? Tippe auf eine Zone.','Đặt ở đâu? Chạm vào một tầng.','أين؟ المس منطقة.','¿Dónde? Toca una zona.','Onde? Toca numa zona.','Куди? Торкнися зони.','Куда? Нажми на зону.','Nereye? Bir bölgeye dokun.'),
 vorne:W('Was kommt nach vorne?','Cái nào để phía trước?','ما الذي يوضع في الأمام؟','¿Qué va delante?','O que fica à frente?','Що поставити вперед?','Что поставить вперёд?','Hangisi öne konur?'),
 alt:W('Im Regal','Đang trên kệ','على الرف','En la estantería','Na prateleira','На полиці','На полке','Rafta'),
 neu:W('Neu geliefert','Mới giao đến','وصل حديثاً','Recién llegado','Acabado de chegar','Щойно привезли','Только привезли','Yeni geldi'),
 andere:W('↩ andere Zone','↩ chọn tầng khác','↩ منطقة أخرى','↩ otra zona','↩ outra zona','↩ інша зона','↩ другая зона','↩ başka bölge'),
 richtig:W('Richtige Zone','Đúng tầng','منطقة صحيحة','Zona correcta','Zona certa','Правильна зона','Верная зона','Doğru bölge'),
 falsch:W('Falsche Zone. Richtig:','Sai tầng. Đúng là:','منطقة خاطئة. الصحيح:','Zona incorrecta. Correcto:','Zona errada. Certo:','Неправильна зона. Правильно:','Неверная зона. Верно:','Yanlış bölge. Doğrusu:'),
 fifoGut:W('FIFO richtig: Das frühere MHD steht vorne.','FIFO đúng: hàng hết hạn trước để phía trước.','FIFO صحيح: الأقدم تاريخاً في الأمام.','FIFO bien: lo que caduca antes, delante.','FIFO certo: o que vence antes fica à frente.','FIFO правильно: що раніше псується – вперед.','FIFO верно: что раньше истекает – вперёд.','FIFO doğru: tarihi önce biten öne.'),
 fifoSchlecht:W('FIFO falsch: Das frühere MHD muss nach vorne.','FIFO sai: hạn sử dụng sớm hơn phải để phía trước.','FIFO خطأ: التاريخ الأقرب يجب أن يكون في الأمام.','FIFO mal: la fecha más próxima va delante.','FIFO errado: a data mais próxima fica à frente.','FIFO неправильно: ранішу дату треба вперед.','FIFO неверно: более ранняя дата – вперёд.','FIFO yanlış: erken tarihli öne konmalı.'),
 punkte:W('{a} Punkte','{a} điểm','{a} نقطة','{a} puntos','{a} pontos','{a} балів','{a} очков','{a} puan'),
 team:W('Du hast {a} von {b} Punkten. Ziel: {c}','Bạn được {a}/{b} điểm. Mục tiêu: {c}','حصلت على {a} من {b}. الهدف: {c}','Tienes {a} de {b} puntos. Meta: {c}','Tens {a} de {b} pontos. Meta: {c}','У тебе {a} з {b} балів. Ціль: {c}','У тебя {a} из {b} очков. Цель: {c}','{b} puandan {a} puan aldın. Hedef: {c}'),
 sieg:W('Dein Regal-Ergebnis: {a} Punkte.','Kết quả của người thắng: {a} điểm.','نتيجة الفائز: {a} نقطة.','Resultado del ganador: {a} puntos.','Resultado do vencedor: {a} pontos.','Результат переможця: {a} балів.','Результат победителя: {a} очков.','Kazananın sonucu: {a} puan.'),
 hilfe:W('Merkhilfe','Ghi nhớ','للتذكّر','Para recordar','Para lembrar','Підказка','Подсказка','Hatırlatma'),
 fifo:W('FIFO = zuerst rein, zuerst raus. Prüfe das Datum: Das frühere MHD steht vorne.','FIFO = vào trước, ra trước. Hạn sớm hơn để phía trước.','FIFO = الداخل أولاً يخرج أولاً. التاريخ الأقرب في الأمام.','FIFO = primero en entrar, primero en salir. La fecha más próxima, delante.','FIFO = primeiro a entrar, primeiro a sair. A data mais próxima à frente.','FIFO = першим прийшов – першим пішов. Раніша дата спереду.','FIFO = первым пришёл – первым ушёл. Ранняя дата впереди.','FIFO = ilk giren ilk çıkar. Erken tarih öndedir.'),
};

const css=document.createElement('style');
css.textContent=`.rg-kopf{display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;font-weight:700}
.rg-stand{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}
.rg-stand span{background:#19294f;border-radius:10px;padding:4px 10px;font-size:14px}
.rg-stand .rg-an{background:#ffd34d;color:#14264f;font-weight:800}
.rg-ware{background:#fff;color:#14264f;border-radius:16px;padding:10px;text-align:center;margin:8px 0}
.rg-ware .rg-z{font-size:52px;line-height:1.15}.rg-ware b{font-size:22px;display:block}
.rg-art{display:inline-block;background:#ffe9a6;border-radius:8px;padding:4px 10px;margin-top:6px;font-weight:700}
.rg-ware small,.rg-reihe small,.rg-info small,.rg-mhd small{display:block;font-size:13px;font-weight:400;opacity:.75}
.rg-regal{border:6px solid #8a6b45;border-radius:10px;background:#b8905f;margin:8px 0}
.rg-reihe{display:grid;grid-template-columns:42px minmax(0,1fr);gap:6px;align-items:center;width:100%;min-height:68px;border:0;border-bottom:8px solid #8a6b45;background:#f3e6cf;color:#14264f;font:800 17px system-ui,sans-serif;text-align:start;padding:6px;cursor:pointer}
.rg-reihe:last-child{border-bottom:0}.rg-reihe:disabled{cursor:default}
.rg-reihe:not(:disabled){background:#fff7d6}
.rg-wahl{outline:4px solid #2557d6;outline-offset:-4px}
.rg-fig{font-size:30px;text-align:center}
.rg-inhalt{display:flex;flex-wrap:wrap;gap:4px;margin-top:2px;font-size:26px;font-weight:400}
.rg-inhalt i{font-style:normal}.rg-inhalt sup{font-size:11px}
.rg-mhd{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.rg-mhd button{min-height:96px;border:3px solid #4a5d8f;border-radius:14px;background:#fff;color:#14264f;font:700 15px system-ui,sans-serif;padding:8px;cursor:pointer}
.rg-mhd button b{display:block;font-size:17px;margin-top:4px}
.rg-info{border-radius:12px;padding:8px 10px;margin:6px 0;background:#19294f}
.rg-gut{border-inline-start:8px solid #5fd07a}.rg-schlecht{border-inline-start:8px solid #ff7d70}
.rg-hilfe{background:#19294f;border-radius:12px;padding:10px 14px;margin:8px 0}
.rg-hilfe summary{cursor:pointer;font-weight:700;min-height:28px}`;
document.head.appendChild(css);

const zone=k=>ART[WARE[k].a][0];
const tag=d=>{const x=new Date(Date.UTC(2027,1,1)+d*864e5),z=n=>String(n).padStart(2,'0');return z(x.getUTCDate())+'.'+z(x.getUTCMonth()+1)+'.'+x.getUTCFullYear();};
function neueKarte(s,ctx){
 const k=s.deck[s.nr];s.mhd=null;
 if(k!==undefined&&WARE[k].m){
  const a=20+ctx.rnd(150),ab=10+ctx.rnd(60);
  /* meistens ist die neue Lieferung länger haltbar, manchmal aber nicht */
  s.mhd=ctx.rnd(100)<30?{alt:a+ab,neu:a}:{alt:a,neu:a+ab};
 }
}
const vorneRichtig=m=>m.alt<m.neu?'alt':'neu';
const fragenDran=(s,i)=>s.zahl[i]%2===1;

Kiste.spiel({
 icon:'📦',
 name:W('Regalprofi','Chuyên gia xếp kệ','خبير الرفوف','Experto en estanterías','Craque das prateleiras','Профі полиць','Профи полок','Raf ustası'),
 kurz:W('Räume die Ware in die richtige Regalzone. Bei Lebensmitteln gilt: Das frühere MHD kommt nach vorne.','Xếp hàng vào đúng tầng kệ. Với thực phẩm: hạn sớm hơn để phía trước.','ضع السلع في منطقة الرف الصحيحة. في المواد الغذائية: التاريخ الأقرب في الأمام.','Coloca cada producto en su zona. En alimentos, la fecha más próxima va delante.','Arruma cada produto na zona certa. Nos alimentos, a data mais próxima fica à frente.','Постав товар у правильну зону. Для продуктів: раніша дата – вперед.','Поставь товар в правильную зону. Для продуктов: ранняя дата – вперёд.','Ürünü doğru raf bölgesine koy. Gıdada erken tarih öne gelir.'),
 regeln:W(
 '<li>Eine Ware kommt. Lies: Wie ist die Ware?</li><li>Tippe auf die richtige Zone: 2 Punkte.</li><li><b>Sichtzone:</b> viel Gewinn oder neu.</li><li><b>Griffzone:</b> wird oft gekauft.</li><li><b>Bückzone:</b> schwer, groß oder sehr billig.</li><li><b>Reckzone:</b> leicht und selten gekauft.</li><li>Mit MHD: Das frühere Datum kommt nach vorne (FIFO): 1 Punkt.</li>',
 '<li>Có một món hàng. Đọc: món hàng thế nào?</li><li>Chạm đúng tầng: 2 điểm.</li><li><b>Sichtzone</b> (ngang mắt): lãi nhiều hoặc hàng mới.</li><li><b>Griffzone</b> (vừa tay): được mua thường xuyên.</li><li><b>Bückzone</b> (dưới): nặng, to hoặc rất rẻ.</li><li><b>Reckzone</b> (trên): nhẹ và ít người mua.</li><li>Có MHD: hạn sớm hơn để trước (FIFO): 1 điểm.</li>',
 '<li>تأتي سلعة. اقرأ: كيف هي؟</li><li>المس المنطقة الصحيحة: نقطتان.</li><li><b>Sichtzone</b> (النظر): ربح كبير أو جديد.</li><li><b>Griffzone</b> (اليد): تُشترى كثيراً.</li><li><b>Bückzone</b> (الأسفل): ثقيل أو كبير أو رخيص جداً.</li><li><b>Reckzone</b> (الأعلى): خفيف ونادر الشراء.</li><li>مع MHD: التاريخ الأقرب في الأمام (FIFO): نقطة.</li>',
 '<li>Llega un producto. Lee: ¿cómo es?</li><li>Toca la zona correcta: 2 puntos.</li><li><b>Sichtzone</b> (ojos): mucha ganancia o nuevo.</li><li><b>Griffzone</b> (manos): se compra a menudo.</li><li><b>Bückzone</b> (abajo): pesado, grande o muy barato.</li><li><b>Reckzone</b> (arriba): ligero y se compra poco.</li><li>Con MHD: la fecha más próxima delante (FIFO): 1 punto.</li>',
 '<li>Chega um produto. Lê: como é?</li><li>Toca na zona certa: 2 pontos.</li><li><b>Sichtzone</b> (olhos): muito lucro ou novo.</li><li><b>Griffzone</b> (mãos): compra-se muitas vezes.</li><li><b>Bückzone</b> (em baixo): pesado, grande ou muito barato.</li><li><b>Reckzone</b> (em cima): leve e pouco comprado.</li><li>Com MHD: a data mais próxima à frente (FIFO): 1 ponto.</li>',
 '<li>Приходить товар. Прочитай: який він?</li><li>Торкнися правильної зони: 2 бали.</li><li><b>Sichtzone</b> (очі): великий прибуток або новинка.</li><li><b>Griffzone</b> (руки): купують часто.</li><li><b>Bückzone</b> (внизу): важке, велике або дуже дешеве.</li><li><b>Reckzone</b> (вгорі): легке, купують рідко.</li><li>З MHD: раніша дата – вперед (FIFO): 1 бал.</li>',
 '<li>Приходит товар. Прочитай: какой он?</li><li>Нажми на верную зону: 2 очка.</li><li><b>Sichtzone</b> (глаза): большая прибыль или новинка.</li><li><b>Griffzone</b> (руки): покупают часто.</li><li><b>Bückzone</b> (внизу): тяжёлое, большое или очень дешёвое.</li><li><b>Reckzone</b> (вверху): лёгкое, покупают редко.</li><li>С MHD: ранняя дата – вперёд (FIFO): 1 очко.</li>',
 '<li>Bir ürün gelir. Oku: ürün nasıl?</li><li>Doğru bölgeye dokun: 2 puan.</li><li><b>Sichtzone</b> (göz): çok kâr veya yeni.</li><li><b>Griffzone</b> (el): sık satılır.</li><li><b>Bückzone</b> (alt): ağır, büyük veya çok ucuz.</li><li><b>Reckzone</b> (üst): hafif ve az satılır.</li><li>MHD varsa: erken tarih öne (FIFO): 1 puan.</li>'),
 min:1,max:6,botPause:2200,
 start(n,ctx){
  const je=n===1?10:n===2?6:4;
  const s={n,nr:0,dar:0,deck:ctx.misch(WARE.map((_,i)=>i)).slice(0,je*n),punkte:Array(n).fill(0),zahl:Array(n).fill(0),max:Array(n).fill(0),regal:[[],[],[],[]],log:[],mhd:null};
  neueKarte(s,ctx);return s;
 },
 dran(s){return s.nr<s.deck.length?[s.dar]:[];},
 zug(s,i,a,ctx){
  if(!a||a.a!=='leg'||s.nr>=s.deck.length||i!==s.dar)return false;
  if(!Number.isInteger(a.z)||a.z<0||a.z>3)return false;
  if(s.mhd&&a.v!=='alt'&&a.v!=='neu')return false;
  const k=s.deck[s.nr],soll=zone(k),ok=a.z===soll,vok=s.mhd?a.v===vorneRichtig(s.mhd):null,bonus=a.bonus===true&&ctx.klasse;
  s.punkte[i]+=(ok?2:0)+(vok?1:0)+(bonus?1:0);s.max[i]+=s.mhd?3:2;s.zahl[i]++;
  s.regal[soll].push([k,ok&&vok!==false]);
  s.log.unshift({i,k,ok,vok});s.log=s.log.slice(0,3);
  s.nr++;s.dar=(s.dar+1)%s.n;neueKarte(s,ctx);
  return true;
 },
 sicht(s){const c=JSON.parse(JSON.stringify(s));c.deck=c.deck.map((k,j)=>j>s.nr?-1:k);return c;},
 bot(s,i,ctx){
  const soll=zone(s.deck[s.nr]);
  const a={a:'leg',z:ctx.rnd(100)<70?soll:(soll+1+ctx.rnd(3))%4};
  if(s.mhd){const r=vorneRichtig(s.mhd);a.v=ctx.rnd(100)<75?r:(r==='alt'?'neu':'alt');}
  return a;
 },
 ende(s){
  if(s.nr<s.deck.length)return null;
  if(s.n===1){const ziel=Math.ceil(s.max[0]*.65);return{coop:true,gewonnen:s.punkte[0]>=ziel,text:U.team,vars:{a:s.punkte[0],b:s.max[0],c:ziel}};}
  const m=Math.max(...s.punkte);
  return{sieger:s.punkte.map((p,i)=>p===m?i:-1).filter(i=>i>=0),text:U.sieg,vars:{a:m}};
 },
 zeichne(el,s,api){
  const t=api.t,esc=api.esc,fremd=api.lang!=='de';
  const zwei=o=>fremd?'<span lang="de" dir="ltr">'+esc(o.de)+'</span><small>'+esc(t(o))+'</small>':esc(o.de);
  const warenName=k=>fremd?esc(t(WARE[k].n))+'<small lang="de" dir="ltr">'+esc(WARE[k].n.de)+'</small>':esc(WARE[k].n.de);
  const l=api.lokal;
  if(l.nr!==s.nr){l.nr=s.nr;l.z=null;l.v=null;l.gesendet=false;}
  /* ausführlich: der letzte Zug eines Menschen, damit die Erklärung nicht sofort vom Computer verdrängt wird */
  const haupt=Math.max(0,s.log.findIndex(e=>api.spieler[e.i]&&!api.spieler[e.i].bot));
  const karten=s.log.map((e,j)=>{
   const w=WARE[e.k],z=zone(e.k),name=(api.spieler[e.i]||{}).name||'';
   if(j!==haupt)return `<div class="rg-info ${e.ok&&e.vok!==false?'rg-gut':'rg-schlecht'}"><bdi>${esc(name)}</bdi>: ${w.z} → <span lang="de" dir="ltr">${ZONEN[z].n.de}</span> ${e.ok?'✅':'❌'}${e.vok===null?'':e.vok?' · FIFO ✅':' · FIFO ❌'}</div>`;
   return `<div class="rg-info ${e.ok&&e.vok!==false?'rg-gut':'rg-schlecht'}" aria-live="polite"><b><bdi>${esc(name)}</bdi> · ${w.z} ${warenName(e.k)}</b><div>${e.ok?'✅ '+esc(t(U.richtig)):'❌ '+esc(t(U.falsch))} ${ZONEN[z].z} <b lang="de">${ZONEN[z].n.de}</b></div><div>➜ ${esc(t(ART[w.a][1]))}</div>${e.vok===null?'':`<div>${e.vok?'✅':'❌'} ${esc(t(e.vok?U.fifoGut:U.fifoSchlecht))}</div>`}</div>`;
  });
  const erklaerung=karten[haupt]||'',info=karten.filter((_,j)=>j!==haupt).join('');
  const aktiv=!api.ende&&api.darf&&!l.gesendet;
  const regal=`<div class="rg-regal">${ZONEN.map((z,j)=>`<button class="rg-reihe ${l.z===j?'rg-wahl':''}" data-z="${j}" ${aktiv?'':'disabled'}><span class="rg-fig" aria-hidden="true">${z.z}</span><span>${zwei(z.n)}<small>${esc(t(z.o))}</small><span class="rg-inhalt" dir="ltr">${s.regal[j].map(([k,gut])=>`<i>${WARE[k].z}${gut?'':'<sup>❗</sup>'}</i>`).join('')}</span></span></button>`).join('')}</div>`;
  const stand=`<div class="rg-stand">${api.spieler.map((p,i)=>`<span class="${!api.ende&&i===s.dar?'rg-an':''}">${p.bot?'🤖':'🙂'} <bdi>${esc(p.name)}</bdi>: ${esc(t(U.punkte,{a:s.punkte[i]||0}))}</span>`).join('')}</div>`;
  if(api.ende){el.innerHTML=stand+regal+erklaerung+info;return;}
  const k=s.deck[s.nr],w=WARE[k];
  let h=`<div class="rg-kopf"><span>${esc(t(U.karte,{a:s.nr+1,b:s.deck.length}))}</span></div>${stand}${erklaerung}
   <div class="rg-ware"><div class="rg-z">${w.z}</div><b>${warenName(k)}</b><div class="rg-art">${esc(t(ART[w.a][1]))}${fremd?'<small lang="de" dir="ltr">'+esc(ART[w.a][1].de)+'</small>':''}</div></div>`;
  if(aktiv&&s.mhd&&l.z!==null){
   const pack=(key,icon,d)=>`<button data-v="${key}">${icon} ${esc(t(U[key]))}<b dir="ltr">MHD ${tag(d)}</b></button>`;
   h+=`<p><b>${ZONEN[l.z].z} <span lang="de">${ZONEN[l.z].n.de}</span> → ${esc(t(U.vorne))}</b></p><div class="rg-mhd">${pack('alt','🗄️',s.mhd.alt)}${pack('neu','🚚',s.mhd.neu)}</div><button class="kiBtn kiKlein" data-zurueck>${esc(t(U.andere))}</button>`;
  }else{
   if(aktiv)h+=`<p><b>${esc(t(U.wohin))}</b></p>`;
   h+=regal;
  }
  h+=info+`<details class="rg-hilfe" ${api.lokal.hilfe?'open':''}><summary>💡 ${esc(t(U.hilfe))}</summary><p>👀 <b lang="de">Sichtzone</b>: ${esc(t(ART.g[1]))} / ${esc(t(ART.n[1]))}</p><p>✋ <b lang="de">Griffzone</b>: ${esc(t(ART.o[1]))}</p><p>🙇 <b lang="de">Bückzone</b>: ${esc(t(ART.s[1]))} / ${esc(t(ART.b[1]))}</p><p>🙆 <b lang="de">Reckzone</b>: ${esc(t(ART.r[1]))}</p><p>📅 ${esc(t(U.fifo))}</p></details>`;
  el.innerHTML=h;
  el.querySelector('.rg-hilfe').ontoggle=e=>{l.hilfe=e.target.open;};
  const fertig=()=>{
   const a={a:'leg',z:l.z};if(s.mhd)a.v=l.v;
   const los=ok=>{l.gesendet=true;if(ok===true)a.bonus=true;api.ton(520,.15);api.send(a);};
   if(api.klasse&&fragenDran(s,api.ich))api.frage(los);else los(null);
  };
  el.querySelectorAll('[data-z]').forEach(x=>x.onclick=()=>{l.z=+x.dataset.z;if(s.mhd)api.neu();else fertig();});
  el.querySelectorAll('[data-v]').forEach(x=>x.onclick=()=>{l.v=x.dataset.v;fertig();});
  el.querySelectorAll('[data-zurueck]').forEach(x=>x.onclick=()=>{l.z=null;api.neu();});
 },
});
})();
