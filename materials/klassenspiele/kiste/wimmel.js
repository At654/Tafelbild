/* Stolperfalle – selbst gezeichnete Laden- und Lagerbilder: Unfallgefahren und Fehler antippen. */
(function(){
"use strict";
const W=Kiste.W;

/* ---------- Zeichen-Helfer (Bildfläche 360 x 360) ---------- */
const R=(x,y,w,h,f,r,extra)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r||0}" fill="${f}" ${extra||''}/>`;
const C=(x,y,r,f,extra)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${extra||''}/>`;
const P=(d,f,s,sw)=>`<path d="${d}" fill="${f||'none'}" ${s?`stroke="${s}" stroke-width="${sw||3}" stroke-linecap="round" stroke-linejoin="round"`:''}/>`;
const T=(x,y,txt,sz,f)=>`<text x="${x}" y="${y}" font-size="${sz||12}" font-weight="700" font-family="system-ui,sans-serif" text-anchor="middle" fill="${f||'#14264f'}">${txt}</text>`;
const karton=(x,y,w,h,dreh)=>`<g ${dreh?`transform="rotate(${dreh} ${x+w/2} ${y+h/2})"`:''}>${R(x,y,w,h,'#c8955a',2,'stroke="#7d5527" stroke-width="2"')}${R(x+w/2-4,y,8,h,'#e3c08c')}</g>`;
const raum=(wand,boden)=>R(0,0,360,200,wand)+R(0,200,360,160,boden)+R(0,196,360,6,'#00000022');
const person=(x,y,shirt)=>C(x,y,11,'#e8b58c')+P(`M${x-11} ${y-3}q11 -16 22 0`,'#5a3a22')+R(x-13,y+12,26,36,shirt,8)+R(x-11,y+46,9,30,'#33415f',3)+R(x+2,y+46,9,30,'#33415f',3);

function laden(){
  let g=raum('#f3ead8','#cfc4b0');
  for(let y=230;y<360;y+=40)g+=P(`M0 ${y}H360`,'',"#bfb39d",1);
  /* Regal links */
  g+=R(10,66,140,136,'#8a6b4a',3);
  for(let y=78;y<200;y+=42){g+=R(16,y,128,34,'#f7f1e6');for(let i=0;i<7;i++)g+=R(20+i*18,y+8+(i%2)*4,13,26-(i%2)*4,['#d9534f','#4a90d9','#5cb85c','#f0ad4e'][(i+y)%4],3);}
  /* schwere Kiste ganz oben, ragt über */
  g+=R(36,28,92,40,'#4b5563',5,'transform="rotate(-7 82 48)"')+T(82,53,'25 kg',15,'#fff')+P('M132 40l12 6M132 58l12 2','',"#c0392b",3);
  /* Feuerlöscher mit Kleiderständer davor */
  g+=R(178,112,36,30,'#c62828',3)+P('M196 119q-7 8 0 16q7-8 0-16','#fff');
  g+=R(186,146,20,46,'#d32f2f',8)+R(191,138,10,10,'#222')+P('M201 142q12 2 8 20','',"#222",3);
  g+=P('M164 134H228M168 134v72M224 134v72M160 206h18M214 206h18','',"#555",4);
  [['#3b7a57',166],['#7b4fa0',181],['#c77b30',203]].forEach(([f,x])=>{g+=P(`M${x+9} 134v8l-10 8l4 8l5-3v34h14v-34l5 3l4-8l-12-8v-8`,f);});
  /* Notausgang mit Kartons davor */
  g+=R(268,68,70,132,'#7d8da3',3,'stroke="#445" stroke-width="3"')+R(322,130,8,16,'#ddd',3);
  g+=R(274,40,58,24,'#1b8a4b',3)+C(290,47,3,'#fff')+P('M290 50l-4 8M290 52l7 3M287 57l6 6M286 58l-6 3M305 52h18M317 47l7 5l-7 5','',"#fff",2.5);
  g+=karton(258,168,48,40)+karton(304,172,46,36)+karton(276,134,48,36,-4);
  /* Kabel quer durch den Gang */
  g+=R(0,228,10,16,'#eee',2)+P('M8 236C60 232 90 262 140 250S200 232 236 254S280 250 292 236','',"#222",5);
  g+=R(290,214,30,30,'#888',15)+C(305,229,10,'#ddd')+P('M305 244v10M292 256h26','',"#666",4);
  /* Pfütze mit umgefallener Flasche */
  g+=P('M34 292q-6-20 28-18q18-10 34 6q22 8 6 22q-14 16-36 6q-28 8-32-16z','#7fc4ee')+P('M50 285q14-6 24 0','',"#fff",3);
  g+=R(78,268,38,15,'#2e9d67',6,'transform="rotate(22 97 275)"')+R(70,263,10,8,'#14532d',2,'transform="rotate(22 75 267)"');
  /* Scherben */
  g+=P('M250 316l14-16l6 18zM272 296l18 10l-16 8zM284 322l20-6l-8 16zM258 328l12-4l2 12z','#dff4ff',"#3b82a0",1.5)+P('M292 300l10-6l-2 14z','#dff4ff',"#3b82a0",1.5);
  /* Wühlkorb mit falschem Preis */
  g+=R(146,318,62,34,'#a5793f',4)+[0,1,2,3].map(i=>C(156+i*15,318,8,['#f0ad4e','#4a90d9','#d9534f','#5cb85c'][i])).join('');
  g+=R(150,284,54,22,'#ffd34d',3,'stroke="#b38600"')+T(177,300,'nur 1 €',13)+P('M177 306v8','',"#555",2)+R(160,328,34,17,'#fff',2)+T(177,341,'3 €',13,'#b00');
  return g;
}
function lager(){
  let g=raum('#d9dde3','#a9a49c');
  g+=P('M0 262L360 252M0 350H360','',"#e8c84a",4);
  /* Rauchverbot (Schild) */
  g+=C(24,40,16,'#fff','stroke="#c62828" stroke-width="4"')+R(15,38,18,5,'#333')+P('M13 29l22 22','',"#c62828",4);
  /* Drehstuhl als Leiter */
  g+=R(20,62,90,8,'#6b5a45')+karton(24,36,32,26)+karton(60,42,28,20);
  g+=P('M80 204v22M80 226l-22 10M80 226l22 10M80 226v14','',"#333",5)+C(58,238,5,'#222')+C(102,238,5,'#222')+C(80,242,5,'#222')+R(60,196,42,9,'#37474f',4)+R(96,158,8,42,'#37474f',3);
  g+=person(80,120,'#e07b39').replace(/$/,'')+P('M72 138L58 98L62 66M90 138l12-30','',"#e8b58c",7)+P('M112 190q8 6 2 14M46 190q-8 6-2 14','',"#c0392b",3);
  /* schiefer Kartonturm */
  g+=karton(150,168,56,36)+karton(158,134,50,34,6)+karton(150,101,52,33,-9)+karton(164,70,48,32,12)+karton(154,42,46,30,-14);
  g+=P('M220 60q10 12 4 28M230 52q14 18 6 40','',"#c0392b",3);
  /* Regal mit durchgebogenem Boden */
  g+=R(232,40,7,170,'#4a5d8f')+R(345,40,7,170,'#4a5d8f')+R(232,84,120,7,'#4a5d8f')+karton(246,56,34,28)+karton(288,60,30,24);
  g+=P('M236 140Q292 178 348 140','',"#4a5d8f",7)+karton(242,112,32,34,12)+karton(276,124,34,34)+karton(312,112,32,34,-12)+P('M290 154l6 8l-7 5l6 9','',"#c0392b",3);
  g+=R(232,200,120,7,'#4a5d8f')+karton(250,174,40,26)+karton(298,176,38,24);
  /* offenes Cuttermesser */
  g+=karton(146,262,66,38)+P('M156 262l36-8l4 9l-36 9z','#f2b705',"#333",1.5)+P('M192 254l22-7l-3 10l-15 5z','#e8eef5',"#333",1.5)+C(172,263,3,'#333');
  /* falsches Heben */
  g+=karton(236,292,50,40)+P('M318 340v-52M318 288Q300 250 268 268','',"#33415f",13)+P('M306 268Q288 262 268 272','',"#2a7ab0",15)+C(256,264,11,'#e8b58c')+P('M266 274l-6 24','',"#e8b58c",7)+P('M306 342h20','',"#222",7)+P('M298 242l4 12M312 240l-2 12M326 250l-10 8','',"#c0392b",3);
  /* Zigarette auf Karton */
  g+=karton(34,296,58,36)+P('M44 292l34 -6','',"#fff",7)+P('M76 286l8 -2','',"#e67e22",7)+P('M86 278q-8-10 2-18t0-18','',"#777",3);
  /* Hubwagen quer im Weg */
  g+=P('M108 338h72M108 352h72','',"#d35400",8)+R(180,332,16,26,'#d35400',3)+P('M190 334l20-28M202 300l16 10','',"#333",5)+C(112,356,4,'#222')+C(188,356,4,'#222');
  return g;
}
function kasse(){
  let g=raum('#e6eef5','#b9a98f');
  /* Girlande und Regal hinten */
  g+=P('M0 14q45 30 90 0t90 0t90 0t90 0','',"#2e7d4f",9)+[45,135,225,315].map(x=>C(x,30,6,'#c62828')).join('');
  g+=R(196,62,70,7,'#8a6b4a')+[0,1,2].map(i=>R(202+i*20,42,14,20,['#4a90d9','#f0ad4e','#7b4fa0'][i],3)).join('');
  /* Theke */
  g+=R(6,200,348,70,'#8a6b4a',4)+R(6,196,348,12,'#5d4632',3);
  /* Bildschirm mit Passwort-Zettel */
  g+=R(56,128,74,52,'#263238',4)+R(62,134,62,40,'#80cbc4')+R(88,180,10,16,'#263238')+R(108,112,46,38,'#fff59d',1,'transform="rotate(6 131 131)"')+T(131,128,'PIN',11)+T(131,142,'4711',13);
  /* offene Kassenschublade */
  g+=R(46,208,100,38,'#546e7a',4)+R(52,214,88,26,'#263238')+[0,1,2,3].map(i=>R(56+i*21,217,17,20,['#81c784','#ef9a9a','#90caf9','#ffcc80'][i],2)).join('')+T(96,232,'€ € €',11);
  /* kippender Kaffee neben der Kasse */
  g+=P('M168 168l28 6l-8 28l-22-6z','#fff',"#555",2)+P('M196 178q14 4 2 16','',"#555",3)+P('M168 170q-10 10-8 30q-18 2-14 8h30q6-10-4-12q0-14 8-22z','#6d4c33');
  /* Kerze neben Papierdeko */
  g+=R(296,158,16,38,'#f5f5dc',2)+P('M304 158q-10-12 0-24q10 12 0 24','#ff9800')+P('M304 156q-4-6 0-12q4 6 0 12','#ffeb3b');
  g+=P('M262 196l6-40l12 14l8-30l12 20l-10 36z','#fff',"#c62828",2)+P('M314 196l4-30l12 10l8-18l2 38z','#fff',"#2e7d4f",2);
  /* Steckdosenleisten hintereinander */
  const leiste=(x,y)=>R(x,y,56,16,'#eee',3,'stroke="#666"')+[0,1,2].map(i=>C(x+11+i*17,y+8,5,'#777')).join('');
  g+=leiste(18,292)+leiste(56,322)+leiste(22,342)+P('M74 300q26 8-4 24M112 330q14 18-34 20M32 300v-28M42 292q10-20 30-6M52 342q-8-14 10-16','',"#222",3);
  /* kaputtes Kabel */
  g+=P('M160 276Q150 320 190 312','',"#222",6)+P('M190 312l10-6M190 312l12 2M190 312l8 8','',"#e67e22",2)+P('M226 312Q262 310 250 350','',"#222",6)+P('M226 312l-10-6M226 312l-12 2M226 312l-8 8','',"#e67e22",2)+P('M208 292l-5 12h10l-6 14','',"#f9d500",4);
  /* Rucksack im Laufweg */
  g+=R(280,298,48,52,'#1565c0',16)+R(290,322,28,22,'#0d47a1',7)+P('M294 298q10-18 20 0M282 340q-20 14-30 4','',"#0d47a1",5);
  return g;
}

/* Gefahr: [x,y,Breite,Höhe], Name (was), Tipp (was tun) */
const H=(x,y,w,h,n,tip)=>({r:[x,y,w,h],n,tip});
const BILDER=[
 {n:W('Verkaufsraum','Gian bán hàng','صالة البيع','Sala de ventas','Sala de vendas','Торговий зал','Торговый зал','Satış alanı'),svg:laden,h:[
  H(32,20,112,52,W('Schwere Ware ganz oben','Hàng nặng để trên cao nhất','بضاعة ثقيلة في الأعلى','Mercancía pesada arriba del todo','Mercadoria pesada no topo','Важкий товар на самому верху','Тяжёлый товар на самом верху','Ağır mal en üstte'),
   W('Schwere Ware gehört nach unten oder in die Mitte.','Hàng nặng phải để ở dưới hoặc ở giữa.','البضاعة الثقيلة توضع في الأسفل أو الوسط.','Lo pesado va abajo o en el medio.','O que é pesado fica em baixo ou ao meio.','Важке ставлять унизу або посередині.','Тяжёлое ставят внизу или посередине.','Ağır mallar alta ya da ortaya konur.')),
  H(160,108,72,98,W('Feuerlöscher zugestellt','Bình chữa cháy bị chắn','طفاية الحريق محجوبة','Extintor tapado','Extintor tapado','Вогнегасник заставлений','Огнетушитель заставлен','Yangın tüpünün önü kapalı'),
   W('Der Feuerlöscher muss immer sichtbar und erreichbar sein.','Bình chữa cháy luôn phải nhìn thấy và lấy được ngay.','يجب أن تبقى الطفاية ظاهرة ويمكن الوصول إليها دائماً.','El extintor debe estar siempre visible y accesible.','O extintor tem de estar sempre visível e acessível.','Вогнегасник завжди має бути видимим і доступним.','Огнетушитель всегда должен быть виден и доступен.','Yangın tüpü her zaman görünür ve ulaşılabilir olmalı.')),
  H(258,132,94,78,W('Notausgang versperrt','Lối thoát hiểm bị chặn','مخرج الطوارئ مسدود','Salida de emergencia bloqueada','Saída de emergência bloqueada','Аварійний вихід заблокований','Аварийный выход загорожен','Acil çıkış kapalı'),
   W('Fluchtwege und Notausgänge müssen immer frei sein.','Đường thoát và cửa thoát hiểm luôn phải thông thoáng.','طرق الإخلاء ومخارج الطوارئ يجب أن تبقى خالية دائماً.','Las vías de evacuación deben estar siempre libres.','As vias de evacuação têm de estar sempre livres.','Шляхи евакуації завжди мають бути вільні.','Пути эвакуации всегда должны быть свободны.','Kaçış yolları ve acil çıkışlar her zaman açık olmalı.')),
  H(10,222,272,42,W('Kabel quer im Gang','Dây điện nằm ngang lối đi','كابل عبر الممر','Cable cruzando el pasillo','Cabo atravessado no corredor','Кабель через прохід','Кабель через проход','Yolun ortasında kablo'),
   W('Stolpergefahr. Kabel anders verlegen oder mit Kabelbrücke abdecken.','Dễ vấp ngã. Đi dây chỗ khác hoặc che bằng máng cáp.','خطر التعثر. غيّر مسار الكابل أو غطِّه بجسر كابلات.','Peligro de tropiezo. Cambia el cable de sitio o pon un pasacables.','Perigo de tropeçar. Muda o cabo de sítio ou usa uma calha.','Можна спіткнутися. Проклади інакше або накрий кабель-каналом.','Можно споткнуться. Проложи иначе или накрой кабель-каналом.','Takılıp düşme tehlikesi. Kabloyu başka yerden geçir ya da kablo köprüsü kullan.')),
  H(30,262,90,52,W('Nasser Boden ohne Warnschild','Sàn ướt không có biển cảnh báo','أرضية مبللة دون لافتة تحذير','Suelo mojado sin señal','Chão molhado sem aviso','Мокра підлога без знака','Мокрый пол без таблички','Uyarısız ıslak zemin'),
   W('Sofort aufwischen und Warnschild aufstellen.','Lau ngay và đặt biển cảnh báo.','امسحها فوراً وضع لافتة تحذير.','Friega enseguida y pon la señal.','Limpa logo e coloca o aviso.','Одразу витри й постав знак.','Сразу вытри и поставь табличку.','Hemen sil ve uyarı levhası koy.')),
  H(246,288,62,54,W('Scherben auf dem Boden','Mảnh thủy tinh vỡ trên sàn','زجاج مكسور على الأرض','Cristales rotos en el suelo','Vidros partidos no chão','Уламки скла на підлозі','Осколки стекла на полу','Yerde cam kırıkları'),
   W('Mit Besen und Kehrblech aufkehren, nicht mit der Hand.','Quét bằng chổi và đồ hốt, không nhặt bằng tay.','اكنسها بالمكنسة والمجرود، لا بيدك.','Recoger con escoba y recogedor, no con la mano.','Apanhar com vassoura e pá, não com a mão.','Прибирати щіткою й совком, не руками.','Убрать щёткой и совком, не руками.','Süpürge ve faraşla topla, elle değil.')),
  H(140,280,72,72,W('Preisfehler: Schild 1 €, Etikett 3 €','Sai giá: biển 1 €, nhãn 3 €','خطأ في السعر: اللافتة 1€ والبطاقة 3€','Error de precio: cartel 1 €, etiqueta 3 €','Erro de preço: cartaz 1 €, etiqueta 3 €','Помилка ціни: табличка 1 €, цінник 3 €','Ошибка цены: табличка 1 €, ценник 3 €','Fiyat hatası: levha 1 €, etiket 3 €'),
   W('Preise müssen richtig und eindeutig sein (Preisangabe). Sofort korrigieren.','Giá phải đúng và rõ ràng (Preisangabe). Sửa ngay.','يجب أن تكون الأسعار صحيحة وواضحة (Preisangabe). صحّحها فوراً.','Los precios deben ser correctos y claros (Preisangabe). Corrígelo ya.','Os preços têm de ser certos e claros (Preisangabe). Corrige já.','Ціни мають бути правильні й однозначні (Preisangabe). Одразу виправ.','Цены должны быть верными и понятными (Preisangabe). Сразу исправь.','Fiyatlar doğru ve açık olmalı (Preisangabe). Hemen düzelt.')),
 ]},
 {n:W('Lager','Kho','المستودع','Almacén','Armazém','Склад','Склад','Depo'),svg:lager,h:[
  H(46,96,74,140,W('Auf dem Drehstuhl klettern','Trèo lên ghế xoay','التسلق على كرسي دوّار','Subirse a una silla giratoria','Subir para uma cadeira giratória','Залазити на крісло на коліщатах','Залезать на крутящийся стул','Döner sandalyeye çıkmak'),
   W('Nie auf Stühle oder Kisten steigen. Nimm eine Leiter oder einen Tritt.','Không trèo lên ghế hay thùng. Hãy dùng thang hoặc bục.','لا تصعد على كرسي أو صندوق. استخدم سلّماً.','No te subas a sillas ni cajas. Usa escalera o taburete de peldaños.','Nunca subas a cadeiras ou caixas. Usa um escadote.','Не ставай на стільці чи ящики. Бери драбину.','Не вставай на стулья и ящики. Бери стремянку.','Sandalye ya da kutuya çıkma. Merdiven kullan.')),
  H(148,40,72,132,W('Schiefer Kartonstapel','Chồng thùng bị nghiêng','كومة صناديق مائلة','Pila de cajas torcida','Pilha de caixas torta','Крива стопка коробок','Кривая стопка коробок','Eğri koli yığını'),
   W('Gerade und nicht zu hoch stapeln. Schwere Kartons nach unten.','Xếp thẳng, không quá cao. Thùng nặng để dưới.','رتّب باستقامة ولا ترفع كثيراً. الثقيل في الأسفل.','Apilar recto y no muy alto. Lo pesado abajo.','Empilhar direito e não muito alto. O pesado em baixo.','Складай рівно й не надто високо. Важке – вниз.','Складывай ровно и не слишком высоко. Тяжёлое – вниз.','Düz ve çok yüksek olmadan istifle. Ağırlar alta.')),
  H(236,110,116,66,W('Regalboden überladen','Kệ bị chất quá tải','رفّ محمّل فوق طاقته','Estante sobrecargado','Prateleira sobrecarregada','Перевантажена полиця','Перегруженная полка','Aşırı yüklü raf'),
   W('Traglast beachten. Regal entladen und den Schaden melden.','Chú ý tải trọng (Traglast). Dỡ hàng và báo hỏng.','انتبه للحمولة القصوى (Traglast). أفرغ الرف وأبلغ عن الضرر.','Respeta la carga máxima (Traglast). Descarga y avisa del daño.','Respeita a carga máxima (Traglast). Descarrega e comunica o dano.','Зважай на Traglast (навантаження). Розвантаж і повідом про пошкодження.','Соблюдай Traglast (нагрузку). Разгрузи и сообщи о повреждении.','Taşıma sınırına (Traglast) uy. Rafı boşalt, hasarı bildir.')),
  H(150,240,68,48,W('Offenes Cuttermesser','Dao rọc giấy để hở lưỡi','مشرط مفتوح','Cúter abierto','X-ato aberto','Відкритий канцелярський ніж','Открытый канцелярский нож','Ağzı açık maket bıçağı'),
   W('Klinge nach dem Schneiden sofort einfahren. Messer wegräumen.','Cắt xong phải thu lưỡi dao ngay và cất đi.','أدخِل الشفرة فوراً بعد القص وأبعد المشرط.','Guarda la cuchilla nada más cortar y recoge el cúter.','Recolhe a lâmina logo a seguir e arruma o x-ato.','Після різання одразу сховай лезо й прибери ніж.','После резки сразу убери лезвие и нож.','Kestikten sonra bıçağı hemen içeri al ve kaldır.')),
  H(228,240,106,104,W('Falsch heben: krummer Rücken','Nâng sai cách: cúi lưng','رفع خاطئ: ظهر منحنٍ','Levantar mal: espalda doblada','Levantar mal: costas curvadas','Неправильний підйом: зігнута спина','Неправильный подъём: согнутая спина','Yanlış kaldırma: bükük sırt'),
   W('In die Knie gehen, Rücken gerade, Last nah am Körper.','Khuỵu gối, giữ lưng thẳng, ôm vật sát người.','اثنِ ركبتيك، أبقِ ظهرك مستقيماً والحمل قريباً من الجسم.','Dobla las rodillas, espalda recta, carga pegada al cuerpo.','Dobra os joelhos, costas direitas, carga junto ao corpo.','Присядь, спина рівна, вантаж ближче до тіла.','Присядь, спина прямая, груз ближе к телу.','Dizlerini bük, sırtın düz, yük vücuda yakın.')),
  H(34,240,64,94,W('Zigarette auf dem Karton','Thuốc lá cháy trên thùng giấy','سيجارة على الكرتون','Cigarrillo sobre una caja','Cigarro em cima do cartão','Сигарета на коробці','Сигарета на коробке','Kolinin üstünde sigara'),
   W('Im Lager ist Rauchen verboten. Brandgefahr!','Cấm hút thuốc trong kho. Nguy cơ cháy!','التدخين ممنوع في المستودع. خطر حريق!','Prohibido fumar en el almacén. ¡Peligro de incendio!','Proibido fumar no armazém. Perigo de incêndio!','На складі курити заборонено. Небезпека пожежі!','На складе курить запрещено. Опасность пожара!','Depoda sigara yasak. Yangın tehlikesi!')),
  H(104,298,118,62,W('Hubwagen im Weg','Xe nâng tay để chắn lối','عربة الرفع في الطريق','Transpaleta en medio del paso','Porta-paletes no caminho','Візок-рокла на проході','Тележка-рохля на проходе','Yolda bırakılmış transpalet'),
   W('Hubwagen am festen Platz abstellen, Gabel unten.','Để xe nâng đúng chỗ quy định, hạ càng xuống.','اركن العربة في مكانها مع إنزال الشوكة.','Aparca la transpaleta en su sitio, con las horquillas bajadas.','Estaciona o porta-paletes no lugar, com os garfos em baixo.','Став роклу на місце, вила опущені.','Ставь рохлю на место, вилы опущены.','Transpaleti yerine koy, çatallar aşağıda olsun.')),
 ]},
 {n:W('Kassenbereich','Khu thu ngân','منطقة الصندوق','Zona de caja','Zona de caixa','Касова зона','Кассовая зона','Kasa alanı'),svg:kasse,h:[
  H(46,206,100,48,W('Kasse steht offen','Két tiền để mở','الصندوق مفتوح','Caja abierta','Caixa aberta','Каса відчинена','Касса открыта','Kasa açık'),
   W('Kassenlade immer schließen. Die Kasse nie offen allein lassen.','Luôn đóng ngăn kéo tiền. Không để két mở khi vắng người.','أغلق درج النقود دائماً. لا تترك الصندوق مفتوحاً.','Cierra siempre el cajón. Nunca dejes la caja abierta y sola.','Fecha sempre a gaveta. Nunca deixes a caixa aberta e sozinha.','Завжди зачиняй касу. Не лишай її відчиненою.','Всегда закрывай кассу. Не оставляй открытой.','Çekmeceyi hep kapat. Kasayı açık bırakıp gitme.')),
  H(102,106,58,50,W('PIN auf einem Zettel','Mã PIN ghi trên giấy nhớ','الرقم السري على ورقة','PIN apuntado en un papel','PIN num papelinho','PIN-код на папірці','PIN-код на бумажке','Kâğıda yazılmış şifre'),
   W('Passwörter und PIN nie sichtbar aufschreiben. Datenschutz!','Không ghi mật khẩu, mã PIN ở nơi nhìn thấy. Bảo vệ dữ liệu!','لا تكتب كلمات السر في مكان ظاهر. حماية البيانات!','Nunca dejes claves ni PIN a la vista. ¡Protección de datos!','Nunca deixes palavras-passe à vista. Proteção de dados!','Не тримай паролі й PIN на видноті. Захист даних!','Не держи пароли и PIN на виду. Защита данных!','Şifreleri görünür yere yazma. Veri koruma!')),
  H(148,160,58,48,W('Kaffee neben der Kasse','Cà phê cạnh máy tính tiền','قهوة بجانب الصندوق','Café junto a la caja','Café ao lado da caixa','Кава біля каси','Кофе возле кассы','Kasanın yanında kahve'),
   W('Keine Getränke an Elektrogeräten. Gefahr von Kurzschluss.','Không để đồ uống cạnh thiết bị điện. Nguy cơ chập điện.','لا مشروبات قرب الأجهزة الكهربائية. خطر تماس كهربائي.','Nada de bebidas junto a aparatos eléctricos. Riesgo de cortocircuito.','Nada de bebidas junto a aparelhos elétricos. Risco de curto-circuito.','Жодних напоїв біля електроприладів. Коротке замикання!','Никаких напитков у электроприборов. Замыкание!','Elektrikli cihazların yanında içecek olmaz. Kısa devre tehlikesi.')),
  H(258,132,94,64,W('Kerze neben Papierdeko','Nến cạnh đồ trang trí bằng giấy','شمعة قرب زينة ورقية','Vela junto a adornos de papel','Vela ao lado de enfeites de papel','Свічка біля паперового декору','Свеча рядом с бумажным декором','Kâğıt süslerin yanında mum'),
   W('Keine offene Flamme im Laden. LED-Kerzen benutzen.','Không dùng lửa trần trong cửa hàng. Hãy dùng nến LED.','لا لهب مكشوف في المحل. استخدم شموع LED.','Sin llamas en la tienda. Usa velas LED.','Sem chamas na loja. Usa velas LED.','Жодного відкритого вогню. Бери LED-свічки.','Никакого открытого огня. Бери LED-свечи.','Mağazada açık alev olmaz. LED mum kullan.')),
  H(14,284,108,74,W('Steckdosenleisten hintereinander','Ổ cắm nối tiếp nhau','مشتركات كهرباء موصولة ببعضها','Regletas enchufadas en cadena','Extensões ligadas em cadeia','Подовжувачі один в одному','Удлинители друг в друге','Zincirleme bağlı uzatma prizleri'),
   W('Nie Mehrfachsteckdosen zusammenstecken. Sie können überhitzen.','Không cắm nối các ổ cắm với nhau. Có thể quá nhiệt.','لا توصل المشتركات ببعضها. قد تسخن كثيراً.','No conectes regletas entre sí. Pueden sobrecalentarse.','Não ligues extensões entre si. Podem sobreaquecer.','Не вмикай подовжувач у подовжувач. Перегрів!','Не включай удлинитель в удлинитель. Перегрев!','Uzatma prizlerini birbirine takma. Aşırı ısınır.')),
  H(148,276,112,76,W('Kaputtes Kabel','Dây điện bị đứt, hở lõi','كابل تالف','Cable roto','Cabo danificado','Пошкоджений кабель','Повреждённый кабель','Hasarlı kablo'),
   W('Nicht anfassen, nicht benutzen. Strom aus und sofort melden.','Không chạm, không dùng. Ngắt điện và báo ngay.','لا تلمسه ولا تستخدمه. اقطع الكهرباء وأبلغ فوراً.','No lo toques ni lo uses. Corta la corriente y avisa.','Não toques nem uses. Desliga a corrente e avisa já.','Не чіпай і не користуйся. Вимкни струм і повідом.','Не трогай и не используй. Отключи ток и сообщи.','Dokunma, kullanma. Elektriği kes ve hemen bildir.')),
  H(264,290,76,66,W('Rucksack im Laufweg','Ba lô để trên lối đi','حقيبة ظهر في طريق المشي','Mochila en el paso','Mochila no caminho','Рюкзак на проході','Рюкзак на проходе','Yürüme yolunda sırt çantası'),
   W('Taschen gehören in den Spind. Sonst stolpert jemand.','Túi xách phải cất vào tủ cá nhân, kẻo người khác vấp.','الحقائب مكانها خزانة الموظفين، وإلا يتعثر أحد.','Las mochilas van a la taquilla. Si no, alguien tropieza.','As mochilas vão para o cacifo. Senão alguém tropeça.','Сумки – у шафку. Інакше хтось спіткнеться.','Сумки – в шкафчик. Иначе кто-то споткнётся.','Çantalar dolaba. Yoksa biri takılır.')),
 ]},
];
const GESAMT=BILDER.reduce((a,b)=>a+b.h.length,0),FEHL=8;
const FARBEN=['#0a7d32','#1d4ed8','#7e22ce','#c2410c','#0e7490','#be185d'];

const U={
 bild:W('Bild {a} von {b}: {n}','Hình {a}/{b}: {n}','الصورة {a} من {b}: {n}','Imagen {a} de {b}: {n}','Imagem {a} de {b}: {n}','Картинка {a} з {b}: {n}','Картинка {a} из {b}: {n}','Resim {a}/{b}: {n}'),
 stand:W('🔎 {a} von {b} gefunden · ❌ {c} von {d} daneben','🔎 Đã tìm {a}/{b} · ❌ trượt {c}/{d}','🔎 وُجد {a} من {b} · ❌ خطأ {c} من {d}','🔎 {a} de {b} encontrados · ❌ {c} de {d} fallos','🔎 {a} de {b} encontrados · ❌ {c} de {d} falhas','🔎 Знайдено {a} з {b} · ❌ мимо {c} з {d}','🔎 Найдено {a} из {b} · ❌ мимо {c} из {d}','🔎 {a}/{b} bulundu · ❌ {c}/{d} ıska'),
 such:W('Wo ist eine Gefahr oder ein Fehler? Tippe darauf.','Chỗ nào nguy hiểm hoặc sai? Chạm vào đó.','أين الخطر أو الخطأ؟ المسه.','¿Dónde hay un peligro o un error? Tócalo.','Onde há um perigo ou um erro? Toca.','Де небезпека або помилка? Торкнися.','Где опасность или ошибка? Нажми.','Tehlike ya da hata nerede? Dokun.'),
 gross:W('🔍 Größer','🔍 Phóng to','🔍 تكبير','🔍 Ampliar','🔍 Ampliar','🔍 Збільшити','🔍 Увеличить','🔍 Büyüt'),
 klein:W('🔍 Kleiner','🔍 Thu nhỏ','🔍 تصغير','🔍 Reducir','🔍 Reduzir','🔍 Зменшити','🔍 Уменьшить','🔍 Küçült'),
 schieben:W('Mit dem Finger verschieben.','Dùng ngón tay kéo để xem.','حرّك الصورة بإصبعك.','Desliza con el dedo.','Arrasta com o dedo.','Пересувай пальцем.','Двигай пальцем.','Parmağınla kaydır.'),
 fund:W('Gefunden von {n}!','{n} đã tìm thấy!','وجده {n}!','¡Encontrado por {n}!','Encontrado por {n}!','Знайшов(ла) {n}!','Нашёл(ла) {n}!','{n} buldu!'),
 daneben:W('{n}: Da ist kein Fehler.','{n}: Chỗ đó không sai.','{n}: لا يوجد خطأ هناك.','{n}: ahí no hay error.','{n}: aí não há erro.','{n}: тут помилки немає.','{n}: тут ошибки нет.','{n}: orada hata yok.'),
 alle:W('Alles gefunden!','Đã tìm hết!','وجدتم كل شيء!','¡Todo encontrado!','Tudo encontrado!','Усе знайдено!','Всё найдено!','Hepsi bulundu!'),
 rest:W('Keine Versuche mehr. Rot = nicht gefunden.','Hết lượt thử. Màu đỏ = chưa tìm thấy.','انتهت المحاولات. الأحمر = لم يُعثر عليه.','No quedan intentos. Rojo = no encontrado.','Sem mais tentativas. Vermelho = não encontrado.','Спроби скінчилися. Червоне = не знайдено.','Попытки кончились. Красное = не найдено.','Deneme hakkı bitti. Kırmızı = bulunamadı.'),
 weiter:W('Nächstes Bild ➜','Hình tiếp theo ➜','الصورة التالية ➜','Siguiente imagen ➜','Próxima imagem ➜','Наступна картинка ➜','Следующая картинка ➜','Sıradaki resim ➜'),
 ergebnis:W('Ergebnis ➜','Kết quả ➜','النتيجة ➜','Resultado ➜','Resultado ➜','Результат ➜','Результат ➜','Sonuç ➜'),
 hilfe:W('🎓 Fachfrage: Tipp-Kreis im Bild','🎓 Câu hỏi: hiện vòng gợi ý','🎓 سؤال: دائرة تلميح في الصورة','🎓 Pregunta: círculo de pista','🎓 Pergunta: círculo de pista','🎓 Запитання: коло-підказка','🎓 Вопрос: круг-подсказка','🎓 Soru: resimde ipucu dairesi'),
 liste:W('Das war in diesem Bild:','Trong hình này có:','ما كان في هذه الصورة:','Esto había en la imagen:','Isto estava na imagem:','Що було на картинці:','Что было на картинке:','Bu resimde bunlar vardı:'),
 summe:W('Gefunden: {a} von {b}','Đã tìm: {a}/{b}','المعثور عليه: {a} من {b}','Encontrados: {a} de {b}','Encontrados: {a} de {b}','Знайдено: {a} з {b}','Найдено: {a} из {b}','Bulunan: {a}/{b}'),
};

const css=document.createElement('style');
css.textContent=`.wi-kopf{font-weight:800;margin:4px 0}
.wi-leiste{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}
.wi-zoom{min-height:44px;border:0;border-radius:10px;background:#e8edfb;color:#14264f;font:800 15px system-ui,sans-serif;padding:6px 12px;cursor:pointer}
.wi-fenster{overflow:auto;direction:ltr;width:100%;max-width:560px;aspect-ratio:1;margin:8px auto;border-radius:14px;background:#fff;-webkit-overflow-scrolling:touch}
#kiBrett .wi-fenster svg{display:block;width:100%;height:auto;max-width:none;cursor:crosshair;touch-action:pan-x pan-y}
#kiBrett .wi-fenster.wi-gross svg{width:200%}
.wi-box{background:#19294f;border-radius:14px;padding:12px;margin:8px 0;min-height:60px}
.wi-box b{font-size:18px}.wi-box p{margin:6px 0}
.wi-box small,.wi-liste small{display:block;font-size:14px;opacity:.75}
.wi-ok{background:#1f6b45}.wi-nein{background:#7a2e2a}
.wi-liste{padding-inline-start:20px}.wi-liste li{margin-bottom:10px}
.wi-punkte{display:flex;flex-wrap:wrap;gap:6px}.wi-punkte span{background:#19294f;border-radius:10px;padding:6px 10px;border-inline-start:8px solid}`;
document.head.appendChild(css);

const mitte=r=>[r[0]+r[2]/2,r[1]+r[3]/2];
function treffer(bild,x,y){
  let best=-1,d=1e9;
  BILDER[bild].h.forEach((h,k)=>{const r=h.r;if(x>=r[0]&&x<=r[0]+r[2]&&y>=r[1]&&y<=r[1]+r[3]){const m=mitte(r),e=Math.hypot((x-m[0])/r[2],(y-m[1])/r[3]);if(e<d){d=e;best=k;}}});
  return best;
}
function neuesBild(s){s.phase='such';s.funde={};s.fehl=[];s.letzter=null;s.tipp=-1;s.gefragt=false;}
const mensch=s=>{for(let k=0;k<s.n;k++){const i=(s.am+k)%s.n;if(!s.bot[i])return i;}return s.am;};

Kiste.spiel({
 icon:'⚠️',
 name:W('Stolperfalle','Bẫy vấp ngã','فخ التعثر','La trampa','A armadilha','Пастка','Ловушка','Tuzak'),
 kurz:W('Laden und Lager: Finde Unfallgefahren und Fehler im Bild und tippe darauf.','Cửa hàng và kho: tìm chỗ nguy hiểm và lỗi sai trong hình rồi chạm vào.','المحل والمستودع: ابحث عن المخاطر والأخطاء في الصورة والمسها.','Tienda y almacén: busca peligros y errores en la imagen y tócalos.','Loja e armazém: procura perigos e erros na imagem e toca neles.','Крамниця і склад: знайди небезпеки й помилки на картинці та торкнися їх.','Магазин и склад: найди опасности и ошибки на картинке и нажми на них.','Mağaza ve depo: resimdeki tehlikeleri ve hataları bul, dokun.'),
 regeln:W('<li>Es gibt 3 Bilder mit je 7 Fehlern.</li><li>Ihr seid nacheinander dran. Jeder tippt einmal.</li><li>Richtig getippt = 1 Punkt.</li><li>8-mal daneben: Das Bild ist vorbei.</li><li>Lies zu jedem Fund die Erklärung.</li>',
 '<li>Có 3 hình, mỗi hình 7 lỗi.</li><li>Chơi lần lượt. Mỗi người chạm một lần.</li><li>Chạm đúng = 1 điểm.</li><li>Trượt 8 lần: hết hình đó.</li><li>Đọc lời giải thích cho mỗi lỗi tìm được.</li>',
 '<li>هناك 3 صور في كل منها 7 أخطاء.</li><li>تلعبون بالدور. كل واحد يلمس مرة.</li><li>اللمس الصحيح = نقطة.</li><li>8 مرات خطأ: تنتهي الصورة.</li><li>اقرأ شرح كل ما يُعثر عليه.</li>',
 '<li>Hay 3 imágenes con 7 errores cada una.</li><li>Jugáis por turnos. Cada uno toca una vez.</li><li>Acierto = 1 punto.</li><li>8 fallos: se acaba la imagen.</li><li>Lee la explicación de cada hallazgo.</li>',
 '<li>Há 3 imagens com 7 erros cada.</li><li>Jogam à vez. Cada um toca uma vez.</li><li>Acertar = 1 ponto.</li><li>8 falhas: a imagem acaba.</li><li>Lê a explicação de cada achado.</li>',
 '<li>3 картинки, на кожній 7 помилок.</li><li>Грайте по черзі. Кожен торкається раз.</li><li>Влучив = 1 бал.</li><li>8 промахів: картинка закінчується.</li><li>Читай пояснення до кожної знахідки.</li>',
 '<li>3 картинки, на каждой 7 ошибок.</li><li>Ходите по очереди. Каждый нажимает один раз.</li><li>Попал = 1 очко.</li><li>8 промахов: картинка окончена.</li><li>Читай объяснение к каждой находке.</li>',
 '<li>3 resim var, her birinde 7 hata.</li><li>Sırayla oynanır. Herkes bir kez dokunur.</li><li>Doğru dokunuş = 1 puan.</li><li>8 ıska: resim biter.</li><li>Her bulgunun açıklamasını oku.</li>'),
 min:1,max:6,geheim:false,botPause:2200,
 start(n,ctx){
  const s={n,bot:Array.from({length:n},(_,i)=>!!(ctx.spieler[i]&&ctx.spieler[i].bot)),bild:0,am:0,punkte:Array(n).fill(0),gefunden:0};
  neuesBild(s);return s;
 },
 dran(s){return s.bild>=BILDER.length?[]:[s.phase==='zeig'?mensch(s):s.am];},
 zug(s,i,a,ctx){
  if(!a||s.bild>=BILDER.length||!this.dran(s).includes(i))return false;
  if(s.phase==='zeig'){
   if(a.a!=='weiter')return false;
   s.bild++;if(s.bild<BILDER.length)neuesBild(s);return true;
  }
  if(a.a==='hilfe'){
   if(!ctx.klasse||s.gefragt)return false;
   s.gefragt=true;
   if(a.ok===true){const frei=BILDER[s.bild].h.map((_,k)=>k).filter(k=>s.funde[k]===undefined);s.tipp=frei[ctx.rnd(frei.length)];}
   return true;
  }
  if(a.a!=='tipp'||!Number.isFinite(a.x)||!Number.isFinite(a.y)||a.x<0||a.x>360||a.y<0||a.y>360)return false;
  const k=treffer(s.bild,a.x,a.y);
  if(k>=0){
   if(s.funde[k]!==undefined)return false;
   s.funde[k]=i;s.punkte[i]++;s.gefunden++;s.letzter={k,i};if(s.tipp===k)s.tipp=-1;
  }else{s.fehl.push([Math.round(a.x),Math.round(a.y)]);s.letzter={k:-1,i};}
  s.am=(s.am+1)%s.n;s.gefragt=false;
  if(Object.keys(s.funde).length===BILDER[s.bild].h.length||s.fehl.length>=FEHL){s.phase='zeig';s.tipp=-1;}
  return true;
 },
 bot(s,i,ctx){
  if(s.phase==='zeig')return{a:'weiter'};
  const frei=BILDER[s.bild].h.map((_,k)=>k).filter(k=>s.funde[k]===undefined);
  if(ctx.rnd(100)<60){const k=frei[ctx.rnd(frei.length)],m=mitte(BILDER[s.bild].h[k].r);if(treffer(s.bild,m[0],m[1])===k)return{a:'tipp',x:m[0],y:m[1]};}
  for(let v=0;v<200;v++){const x=10+ctx.rnd(340),y=10+ctx.rnd(340);if(treffer(s.bild,x,y)<0)return{a:'tipp',x,y};}
  return{a:'tipp',x:1,y:1};
 },
 ende(s){
  if(s.bild<BILDER.length)return null;
  const vars={a:s.gefunden,b:GESAMT};
  if(s.n===1)return{coop:true,gewonnen:s.gefunden>=Math.ceil(GESAMT*.7),text:U.summe,vars};
  const max=Math.max(...s.punkte);
  return{sieger:s.punkte.map((p,i)=>p===max?i:-1).filter(i=>i>=0),text:U.summe,vars};
 },
 zeichne(el,s,api){
  const t=api.t,esc=api.esc,L=api.lokal;
  const zwei=o=>esc(t(o))+(api.lang!=='de'?'<small lang="de" dir="ltr">'+esc(o.de)+'</small>':'');
  const name=i=>(api.spieler[i]||{}).name||'';
  const punkte=`<div class="wi-punkte">${api.spieler.map((p,i)=>`<span style="border-color:${FARBEN[i%6]}">${p.bot?'🤖':'🙂'} ${esc(p.name)}: <b>${s.punkte[i]}</b></span>`).join('')}</div>`;
  if(api.ende){el.innerHTML=punkte;return;}
  /* Ergebnis der Fachfrage erst beim nächsten Zeichnen senden (Spielstand kann sich geändert haben). */
  const marke=s.bild+':'+Object.keys(s.funde).length+':'+s.fehl.length;
  const q=L.hilfe;
  if(q&&api.darf){delete L.hilfe;if(q.marke===marke&&!s.gefragt){api.send({a:'hilfe',ok:q.ok});return;}}
  const B=BILDER[s.bild],zeig=s.phase==='zeig';
  if(L.bild!==s.bild){L.bild=s.bild;L.sx=0;L.sy=0;L.info=-1;}
  if(L.marke!==marke){L.marke=marke;L.info=-1;const l=s.letzter;if(l){if(l.k>=0){api.ton(660,.15);}else api.ton(180,.2);}}
  let svg=B.svg();
  B.h.forEach((h,k)=>{
   const m=mitte(h.r),r=Math.max(24,Math.min(h.r[2],h.r[3])/2+4),wer=s.funde[k];
   if(wer!==undefined)svg+=C(m[0],m[1],r,'none',`stroke="#fff" stroke-width="7"`)+C(m[0],m[1],r,'none',`stroke="${FARBEN[wer%6]}" stroke-width="4"`)+C(m[0]+r*.7,m[1]-r*.7,11,FARBEN[wer%6])+T(m[0]+r*.7,m[1]-r*.7+4,k+1,12,'#fff');
   else if(zeig)svg+=C(m[0],m[1],r,'none',`stroke="#d32f2f" stroke-width="4" stroke-dasharray="8 6"`)+C(m[0]+r*.7,m[1]-r*.7,11,'#d32f2f')+T(m[0]+r*.7,m[1]-r*.7+4,k+1,12,'#fff');
   else if(s.tipp===k)svg+=C(m[0],m[1],r+14,'rgba(255,211,77,.18)',`stroke="#e6a800" stroke-width="4" stroke-dasharray="3 5"`);
  });
  if(!zeig)s.fehl.forEach(p=>{svg+=P(`M${p[0]-6} ${p[1]-6}l12 12M${p[0]+6} ${p[1]-6}l-12 12`,'',"#d32f2f",3);});
  let box='';
  const fundBox=(k,titel,cls)=>`<div class="wi-box ${cls}" role="status">${titel?'<p>'+titel+'</p>':''}<b>${k+1}. ${zwei(B.h[k].n)}</b><p>💡 ${zwei(B.h[k].tip)}</p></div>`;
  const l=s.letzter;
  if(L.info>=0)box=fundBox(L.info,'','');
  else if(l&&l.k>=0)box=fundBox(l.k,'✅ '+esc(t(U.fund,{n:name(l.i)})),'wi-ok');
  else if(l)box=`<div class="wi-box wi-nein" role="status">❌ ${esc(t(U.daneben,{n:name(l.i)}))}</div>`;
  else box=`<div class="wi-box">${esc(t(U.such))}</div>`;
  let h=`<div class="wi-kopf">${esc(t(U.bild,{a:s.bild+1,b:BILDER.length,n:t(B.n)}))}</div><div class="wi-leiste"><span>${esc(t(U.stand,{a:Object.keys(s.funde).length,b:B.h.length,c:s.fehl.length,d:FEHL}))}</span><button class="wi-zoom" data-zoom>${esc(t(L.gross?U.klein:U.gross))}</button></div>`;
  h+=`<div class="wi-fenster ${L.gross?'wi-gross':''}"><svg viewBox="0 0 360 360" role="img" aria-label="${esc(t(B.n))}">${svg}</svg></div>${L.gross?'<p class="kiHinweis">'+esc(t(U.schieben))+'</p>':''}`;
  if(zeig){
   h+=`<p class="kiHinweis">${esc(t(Object.keys(s.funde).length===B.h.length?U.alle:U.rest))}</p>`;
   if(api.darf)h+=`<button class="kiBtn" data-weiter>${esc(t(s.bild+1<BILDER.length?U.weiter:U.ergebnis))}</button>`;
   h+=`<div class="wi-box"><p>${esc(t(U.liste))}</p><ol class="wi-liste">${B.h.map((g,k)=>`<li>${s.funde[k]!==undefined?'✅':'❌'} <b>${zwei(g.n)}</b><div>${zwei(g.tip)}</div></li>`).join('')}</ol></div>`;
  }else{
   h+=box;
   if(api.klasse&&api.darf&&!s.gefragt&&Kiste._S&&Kiste._S.thema)h+=`<button class="kiBtn kiHell" data-hilfe>${esc(t(U.hilfe))}</button>`;
  }
  el.innerHTML=h+punkte;
  const fenster=el.querySelector('.wi-fenster'),bildEl=fenster.querySelector('svg');
  fenster.scrollLeft=L.sx||0;fenster.scrollTop=L.sy||0;
  fenster.onscroll=()=>{L.sx=fenster.scrollLeft;L.sy=fenster.scrollTop;};
  bildEl.onclick=e=>{
   const r=bildEl.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*360,y=(e.clientY-r.top)/r.height*360;
   const k=treffer(s.bild,x,y);
   if(k>=0&&(s.funde[k]!==undefined||zeig)){L.info=k;if(!zeig)api.neu();return;}
   if(api.darf&&!zeig)api.send({a:'tipp',x:Math.round(x*10)/10,y:Math.round(y*10)/10});
  };
  el.querySelector('[data-zoom]').onclick=()=>{L.gross=!L.gross;L.sx=0;L.sy=0;api.neu();};
  el.querySelectorAll('[data-weiter]').forEach(x=>x.onclick=()=>api.send({a:'weiter'}));
  el.querySelectorAll('[data-hilfe]').forEach(x=>x.onclick=()=>api.frage(ok=>{if(ok!==null){L.hilfe={marke,ok};api.neu();}}));
 },
});
})();
