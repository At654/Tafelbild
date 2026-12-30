/* Die Kundschaft hat gesprochen – Teams raten die häufigsten Antworten auf Fragen aus dem Verkauf.
   Zwei Arten: mit ausgedachter Spiel-Wertung oder mit den Stimmen, die die Klasse selbst abgibt. */
(function(){
"use strict";
const W=Kiste.W;
const L=z=>{const p=z.split('|');return W(p[0],p[1],p[2],p[3],p[4],p[5],p[6],p[7]);};

/* Je Frage: Zeile 1 Zeichen, Zeile 2 Frage, dann 8 Antworten. Die ersten 5 stehen (in dieser Reihenfolge) auf der Spiel-Tafel.
   Reihenfolge der Sprachen: de|vi|ar|es|pt|uk|ru|tr */
const FRAGEN=`🚪
Warum geht jemand ohne Einkauf aus dem Laden?|Vì sao có người rời cửa hàng mà không mua gì?|لماذا يخرج شخص من المحل دون أن يشتري؟|¿Por qué alguien sale de la tienda sin comprar?|Porque é que alguém sai da loja sem comprar?|Чому людина йде з магазину без покупки?|Почему человек уходит из магазина без покупки?|Biri neden alışveriş yapmadan mağazadan çıkar?
💶 Zu teuer|Quá đắt|الأسعار غالية|Demasiado caro|Demasiado caro|Занадто дорого|Слишком дорого|Çok pahalı
📭 Ware nicht da|Không có hàng|البضاعة غير موجودة|No hay el producto|Não há o produto|Товару немає|Товара нет|Ürün yok
🙈 Niemand hilft|Không ai giúp|لا أحد يساعد|Nadie ayuda|Ninguém ajuda|Ніхто не допомагає|Никто не помогает|Kimse yardım etmiyor
⏳ Schlange zu lang|Xếp hàng quá dài|الطابور طويل جداً|La cola es muy larga|A fila é muito longa|Занадто довга черга|Слишком длинная очередь|Kuyruk çok uzun
👕 Größe passt nicht|Không đúng cỡ|المقاس لا يناسب|No hay su talla|O tamanho não serve|Не той розмір|Не тот размер|Beden uymuyor
👀 Nur geschaut|Chỉ xem thôi|كان يتفرج فقط|Solo miraba|Só estava a ver|Лише дивився|Только смотрел|Sadece bakıyordu
💳 Geld vergessen|Quên mang tiền|نسي النقود|Olvidó el dinero|Esqueceu o dinheiro|Забув гроші|Забыл деньги|Parayı unuttu
🔊 Musik zu laut|Nhạc quá to|الموسيقى عالية جداً|La música está muy alta|A música está muito alta|Занадто гучна музика|Слишком громкая музыка|Müzik çok yüksek
🧾
Was ärgert die Kundschaft an der Kasse?|Điều gì làm khách bực ở quầy thu ngân?|ما الذي يزعج الزبائن عند الصندوق؟|¿Qué molesta a los clientes en la caja?|O que irrita os clientes na caixa?|Що дратує покупців на касі?|Что раздражает покупателей на кассе?|Kasada müşteriyi ne kızdırır?
⏳ Langes Warten|Chờ lâu|الانتظار الطويل|Esperar mucho|Esperar muito|Довге чекання|Долгое ожидание|Uzun bekleme
🏷️ Preis ist anders als am Regal|Giá khác với giá trên kệ|السعر يختلف عن سعر الرف|El precio no es el del estante|O preço é diferente do da prateleira|Ціна не така, як на полиці|Цена не такая, как на полке|Fiyat raftakinden farklı
🚧 Nur eine Kasse offen|Chỉ mở một quầy|صندوق واحد مفتوح فقط|Solo hay una caja abierta|Só há uma caixa aberta|Працює лише одна каса|Работает только одна касса|Sadece bir kasa açık
😐 Unfreundliches Personal|Nhân viên không thân thiện|موظفون غير لطفاء|Personal antipático|Pessoal antipático|Непривітний персонал|Неприветливый персонал|Asık suratlı personel
💳 Karte geht nicht|Thẻ không dùng được|البطاقة لا تعمل|La tarjeta no funciona|O cartão não funciona|Картка не працює|Карта не работает|Kart çalışmıyor
💶 Falsches Wechselgeld|Thối lại sai tiền|الباقي خطأ|El cambio está mal|O troco está errado|Неправильна решта|Неправильная сдача|Para üstü yanlış
🛍️ Zu schnell einpacken müssen|Phải bỏ đồ vào túi quá nhanh|يجب توضيب المشتريات بسرعة|Hay que guardar muy deprisa|Ter de arrumar as compras à pressa|Треба надто швидко складати|Надо слишком быстро складывать|Çok hızlı toplamak zorunda kalmak
📞 Personal telefoniert|Nhân viên gọi điện thoại|الموظف يتكلم في الهاتف|El personal habla por teléfono|O pessoal está ao telefone|Персонал говорить по телефону|Персонал говорит по телефону|Personel telefonla konuşuyor
🤝
Was wünscht sich die Kundschaft bei der Beratung?|Khách mong muốn gì khi được tư vấn?|ماذا يتمنى الزبائن عند تقديم المشورة؟|¿Qué desean los clientes al recibir asesoramiento?|O que desejam os clientes no atendimento?|Чого покупці хочуть від консультації?|Чего покупатели хотят от консультации?|Müşteri danışmanlıkta ne ister?
😊 Freundlichkeit|Sự thân thiện|اللطف|Amabilidad|Simpatia|Привітність|Приветливость|Güler yüz
🧠 Fachwissen|Kiến thức chuyên môn|المعرفة المهنية|Conocimiento del producto|Conhecimento dos produtos|Фахові знання|Знание товара|Ürün bilgisi
👂 Gut zuhören|Lắng nghe kỹ|الإصغاء الجيد|Escuchar bien|Ouvir bem|Уважно слухати|Внимательно слушать|İyi dinlemek
⚖️ Ehrliche Meinung|Ý kiến trung thực|رأي صادق|Una opinión sincera|Uma opinião sincera|Чесна думка|Честное мнение|Dürüst görüş
🕰️ Zeit nehmen|Dành thời gian cho khách|أخذ الوقت الكافي|Tomarse tiempo|Dar tempo|Приділити час|Уделить время|Zaman ayırmak
🔀 Mehrere Waren zeigen|Cho xem nhiều món|عرض عدة سلع|Enseñar varios productos|Mostrar vários produtos|Показати кілька товарів|Показать несколько товаров|Birkaç ürün göstermek
🗣️ Einfache Wörter|Dùng từ dễ hiểu|كلمات بسيطة|Palabras sencillas|Palavras simples|Прості слова|Простые слова|Basit kelimeler
🎁 Ein Geschenk dazu|Được tặng thêm quà|هدية إضافية|Un regalo de más|Um brinde|Подарунок на додачу|Подарок в придачу|Yanında hediye
💛
Warum kommt jemand gern wieder in den Laden?|Vì sao khách thích quay lại cửa hàng?|لماذا يعود الشخص إلى المحل بسرور؟|¿Por qué alguien vuelve con gusto a la tienda?|Porque é que alguém volta com gosto à loja?|Чому людина охоче повертається в магазин?|Почему человек охотно возвращается в магазин?|İnsan mağazaya neden severek geri gelir?
😊 Nettes Personal|Nhân viên dễ mến|موظفون لطفاء|Personal amable|Pessoal simpático|Приємний персонал|Приятный персонал|Cana yakın personel
💶 Gute Preise|Giá tốt|أسعار جيدة|Buenos precios|Bons preços|Хороші ціни|Хорошие цены|Uygun fiyatlar
⭐ Gute Qualität|Chất lượng tốt|جودة جيدة|Buena calidad|Boa qualidade|Добра якість|Хорошее качество|İyi kalite
📦 Große Auswahl|Nhiều lựa chọn|تشكيلة كبيرة|Mucha variedad|Grande variedade|Великий вибір|Большой выбор|Geniş çeşit
📍 Nah an der Wohnung|Gần nhà|قريب من البيت|Cerca de casa|Perto de casa|Близько до дому|Близко к дому|Eve yakın
🧽 Sauberer Laden|Cửa hàng sạch sẽ|محل نظيف|Tienda limpia|Loja limpa|Чистий магазин|Чистый магазин|Temiz mağaza
🅿️ Parkplatz|Chỗ đậu xe|موقف سيارات|Aparcamiento|Estacionamento|Парковка|Парковка|Otopark
💳 Kundenkarte|Thẻ khách hàng|بطاقة الزبون|Tarjeta de cliente|Cartão de cliente|Картка клієнта|Карта клиента|Müşteri kartı
↩️
Warum bringt jemand eine Ware zurück in den Laden?|Vì sao có người mang hàng trả lại cửa hàng?|لماذا يعيد شخص سلعة إلى المحل؟|¿Por qué alguien devuelve un producto a la tienda?|Porque é que alguém leva um produto de volta à loja?|Чому людина несе товар назад у магазин?|Почему человек несёт товар обратно в магазин?|Biri neden bir ürünü mağazaya geri getirir?
💥 Ware ist kaputt|Hàng bị hỏng|السلعة معطلة|El producto está roto|O produto está estragado|Товар зламаний|Товар сломан|Ürün bozuk
👕 Größe passt nicht|Không đúng cỡ|المقاس لا يناسب|La talla no sirve|O tamanho não serve|Не той розмір|Не тот размер|Beden uymuyor
😕 Gefällt doch nicht|Không còn thích nữa|لم تعد تعجبه|Ya no le gusta|Afinal não gosta|Все ж не подобається|Всё-таки не нравится|Sonradan beğenmedi
🎁 Geschenk passt nicht|Quà không hợp|الهدية لا تناسب|El regalo no sirve|O presente não serve|Подарунок не підійшов|Подарок не подошёл|Hediye uymadı
🧩 Ein Teil fehlt|Thiếu một bộ phận|قطعة ناقصة|Falta una pieza|Falta uma peça|Бракує деталі|Не хватает детали|Bir parçası eksik
🎨 Farbe sieht anders aus|Màu trông khác|اللون يبدو مختلفاً|El color se ve distinto|A cor parece diferente|Колір виглядає інакше|Цвет выглядит иначе|Rengi farklı görünüyor
💶 Woanders billiger|Chỗ khác rẻ hơn|أرخص في مكان آخر|Más barato en otro sitio|Mais barato noutro sítio|Деінде дешевше|В другом месте дешевле|Başka yerde daha ucuz
2️⃣ Doppelt gekauft|Mua trùng hai cái|اشتراها مرتين|Lo compró dos veces|Comprou em duplicado|Купив двічі|Купил дважды|İki kez almış
🛒
Warum kauft jemand mehr als geplant?|Vì sao có người mua nhiều hơn dự định?|لماذا يشتري شخص أكثر مما خطط؟|¿Por qué alguien compra más de lo previsto?|Porque é que alguém compra mais do que queria?|Чому людина купує більше, ніж планувала?|Почему человек покупает больше, чем планировал?|İnsan neden planladığından fazlasını alır?
🔻 Sonderangebot|Khuyến mãi|عرض خاص|Oferta|Promoção|Акція|Акция|İndirim
🤤 Hunger beim Einkaufen|Đang đói khi đi mua|الجوع أثناء التسوق|Tener hambre al comprar|Fazer compras com fome|Голод під час покупок|Голод во время покупок|Aç karnına alışveriş
🍬 Süßes an der Kasse|Đồ ngọt ở quầy thu ngân|حلويات عند الصندوق|Dulces junto a la caja|Doces junto à caixa|Солодощі біля каси|Сладости у кассы|Kasadaki şekerlemeler
✨ Schöne Präsentation|Trưng bày đẹp|عرض جميل للسلع|Bonita presentación|Boa apresentação|Гарна викладка|Красивая выкладка|Güzel sunum
💡 Guter Tipp vom Personal|Lời khuyên hay của nhân viên|نصيحة جيدة من الموظف|Buen consejo del personal|Boa dica do pessoal|Слушна порада персоналу|Хороший совет персонала|Personelin iyi önerisi
🛒 Großer Einkaufswagen|Xe đẩy to|عربة تسوق كبيرة|Carrito grande|Carrinho grande|Великий візок|Большая тележка|Büyük alışveriş arabası
🎵 Schöne Musik|Nhạc hay|موسيقى جميلة|Música agradable|Música agradável|Приємна музика|Приятная музыка|Güzel müzik
👃 Guter Duft|Mùi thơm|رائحة طيبة|Buen olor|Bom cheiro|Приємний запах|Приятный запах|Güzel koku
🖱️
Warum kauft jemand lieber im Internet?|Vì sao có người thích mua trên mạng hơn?|لماذا يفضل شخص الشراء عبر الإنترنت؟|¿Por qué alguien prefiere comprar por internet?|Porque é que alguém prefere comprar na internet?|Чому людина радше купує в інтернеті?|Почему человек охотнее покупает в интернете?|Biri neden internetten almayı tercih eder?
🌙 Immer offen|Mở cửa mọi lúc|مفتوح دائماً|Siempre abierto|Sempre aberto|Завжди відкрито|Всегда открыто|Her zaman açık
💶 Oft billiger|Thường rẻ hơn|أرخص غالباً|A menudo más barato|Muitas vezes mais barato|Часто дешевше|Часто дешевле|Çoğu zaman daha ucuz
📦 Kommt nach Hause|Giao tận nhà|تصل إلى البيت|Llega a casa|Chega a casa|Доставляють додому|Доставляют домой|Eve geliyor
📚 Mehr Auswahl|Nhiều lựa chọn hơn|تشكيلة أكبر|Más variedad|Mais variedade|Більший вибір|Больше выбор|Daha çok çeşit
🔍 Preise vergleichen|So sánh giá|مقارنة الأسعار|Comparar precios|Comparar preços|Порівняти ціни|Сравнить цены|Fiyat karşılaştırmak
⭐ Bewertungen lesen|Đọc đánh giá|قراءة التقييمات|Leer opiniones|Ler opiniões|Читати відгуки|Читать отзывы|Yorumları okumak
🚶 Keine Schlange|Không phải xếp hàng|لا يوجد طابور|No hay cola|Não há fila|Немає черги|Нет очереди|Kuyruk yok
🤫 Keine Leute|Không đông người|لا يوجد ناس|No hay gente|Não há gente|Немає людей|Нет людей|Kalabalık yok
🪟
Was fällt beim Betreten eines Ladens zuerst auf?|Khi vào cửa hàng, điều gì gây chú ý trước tiên?|ما أول ما تلاحظه عند دخول محل؟|¿Qué se nota primero al entrar en una tienda?|O que se nota primeiro ao entrar numa loja?|Що перше помічаєш, заходячи в магазин?|Что замечаешь первым, входя в магазин?|Mağazaya girince ilk ne göze çarpar?
🧽 Sauber oder schmutzig|Sạch hay bẩn|نظيف أم وسخ|Limpio o sucio|Limpo ou sujo|Чисто чи брудно|Чисто или грязно|Temiz mi kirli mi
👃 Der Geruch|Mùi trong cửa hàng|الرائحة|El olor|O cheiro|Запах|Запах|Koku
💡 Das Licht|Ánh sáng|الإضاءة|La luz|A luz|Світло|Свет|Işık
👋 Die Begrüßung|Lời chào|الترحيب|El saludo|A saudação|Привітання|Приветствие|Karşılama
🗂️ Ordnung in den Regalen|Kệ hàng ngăn nắp|ترتيب الرفوف|El orden en los estantes|A arrumação das prateleiras|Порядок на полицях|Порядок на полках|Rafların düzeni
🎵 Die Musik|Âm nhạc|الموسيقى|La música|A música|Музика|Музыка|Müzik
🌡️ Die Temperatur|Nhiệt độ|درجة الحرارة|La temperatura|A temperatura|Температура|Температура|Sıcaklık
🎨 Die Wandfarbe|Màu tường|لون الجدران|El color de las paredes|A cor das paredes|Колір стін|Цвет стен|Duvar rengi`.split('\n').reduce((l,z,i)=>{const k=i%10;
  if(k===0)l.push({z,a:[]});else if(k===1)l[l.length-1].f=L(z);
  else{const p=z.split('|'),x=p[0].indexOf(' ');l[l.length-1].a.push({z:p[0].slice(0,x),n:L([p[0].slice(x+1),...p.slice(1)].join('|'))});}
  return l;},[]);
const WERT=[40,25,15,12,8];

const U={
 wie:L('Wie wollt ihr spielen?|Các bạn muốn chơi kiểu nào?|كيف تريدون اللعب؟|¿Cómo queréis jugar?|Como querem jogar?|Як будемо грати?|Как будем играть?|Nasıl oynamak istersiniz?'),
 mSpiel:L('🎲 Sofort raten (Spiel-Wertung)|🎲 Đoán ngay (điểm của trò chơi)|🎲 التخمين مباشرة (تقييم اللعبة)|🎲 Adivinar ya (puntuación del juego)|🎲 Adivinhar já (pontuação do jogo)|🎲 Вгадувати одразу (ігрова оцінка)|🎲 Угадывать сразу (игровая оценка)|🎲 Hemen tahmin et (oyun puanı)'),
 mSelbst:L('🙋 Klasse sammelt selbst|🙋 Cả lớp tự bỏ phiếu|🙋 الصف يصوّت بنفسه|🙋 La clase vota primero|🙋 A turma vota primeiro|🙋 Клас голосує сам|🙋 Класс голосует сам|🙋 Sınıf kendi oylar'),
 mHinweis:L('Erst stimmen alle ab. Dann raten die Teams die Rangfolge.|Trước hết mọi người bỏ phiếu. Sau đó các đội đoán thứ hạng.|أولاً يصوّت الجميع. ثم تخمّن الفرق الترتيب.|Primero votan todos. Luego los equipos adivinan el orden.|Primeiro todos votam. Depois as equipas adivinham a ordem.|Спочатку всі голосують. Потім команди вгадують порядок.|Сначала все голосуют. Потом команды угадывают порядок.|Önce herkes oy verir. Sonra takımlar sıralamayı tahmin eder.'),
 erfunden:L('⚠️ Ausgedachte Spiel-Wertung. Keine echte Umfrage.|⚠️ Điểm do trò chơi tự đặt ra. Không phải khảo sát thật.|⚠️ تقييم مختلَق للعبة. ليس استطلاعاً حقيقياً.|⚠️ Puntuación inventada para el juego. No es una encuesta real.|⚠️ Pontuação inventada para o jogo. Não é um inquérito real.|⚠️ Вигадана ігрова оцінка. Це не справжнє опитування.|⚠️ Выдуманная игровая оценка. Это не настоящий опрос.|⚠️ Uydurma oyun puanı. Gerçek bir anket değil.'),
 eigen:L('🙋 Die Rangfolge kommt von euren Stimmen.|🙋 Thứ hạng dựa trên phiếu của các bạn.|🙋 الترتيب يأتي من أصواتكم.|🙋 El orden sale de vuestros votos.|🙋 A ordem vem dos vossos votos.|🙋 Порядок складено з ваших голосів.|🙋 Порядок составлен из ваших голосов.|🙋 Sıralama sizin oylarınızdan.'),
 runde:L('Frage {a} von {b}|Câu {a}/{b}|السؤال {a} من {b}|Pregunta {a} de {b}|Pergunta {a} de {b}|Запитання {a} з {b}|Вопрос {a} из {b}|Soru {a}/{b}'),
 zaehlen:L('Jede Person im Team stimmt ab: einmal tippen = eine Stimme.|Mỗi người trong đội bỏ phiếu: chạm một lần = một phiếu.|كل شخص في الفريق يصوّت: لمسة واحدة = صوت واحد.|Cada persona del equipo vota: un toque = un voto.|Cada pessoa da equipa vota: um toque = um voto.|Кожен у команді голосує: один дотик = один голос.|Каждый в команде голосует: одно нажатие = один голос.|Takımdaki herkes oy verir: bir dokunuş = bir oy.'),
 stimmen:L('Stimmen: {a}|Số phiếu: {a}|الأصوات: {a}|Votos: {a}|Votos: {a}|Голосів: {a}|Голосов: {a}|Oy: {a}'),
 zurueck:L('↺ Von vorn zählen|↺ Đếm lại|↺ عدّ من جديد|↺ Contar de nuevo|↺ Contar de novo|↺ Рахувати знову|↺ Считать заново|↺ Baştan say'),
 abgeben:L('Stimmen abgeben ✔|Gửi phiếu ✔|إرسال الأصوات ✔|Enviar votos ✔|Enviar votos ✔|Віддати голоси ✔|Отдать голоса ✔|Oyları gönder ✔'),
 warten:L('Die anderen Teams stimmen noch ab …|Các đội khác đang bỏ phiếu …|الفرق الأخرى ما زالت تصوّت …|Los otros equipos aún votan …|As outras equipas ainda votam …|Інші команди ще голосують …|Другие команды ещё голосуют …|Diğer takımlar hâlâ oyluyor …'),
 rate:L('Was steht auf der Tafel? Tippe auf eine Karte.|Đáp án nào có trên bảng? Chạm vào một thẻ.|ما الموجود على اللوحة؟ المس بطاقة.|¿Qué hay en el panel? Toca una carta.|O que está no painel? Toca numa carta.|Що є на дошці? Торкнися картки.|Что есть на доске? Нажми на карту.|Tahtada ne var? Bir karta dokun.'),
 fehler:L('Fehlversuche: {a}|Đoán sai: {a}|المحاولات الخاطئة: {a}|Fallos: {a}|Erros: {a}|Помилки: {a}|Ошибки: {a}|Yanlışlar: {a}'),
 treffer:L('✅ {n}: „{a}“ – Platz {p}, +{x}|✅ {n}: “{a}” – hạng {p}, +{x}|✅ {n}: «{a}» – المرتبة {p}، +{x}|✅ {n}: «{a}» – puesto {p}, +{x}|✅ {n}: «{a}» – lugar {p}, +{x}|✅ {n}: «{a}» – місце {p}, +{x}|✅ {n}: «{a}» – место {p}, +{x}|✅ {n}: “{a}” – {p}. sıra, +{x}'),
 daneben:L('❌ {n}: „{a}“ steht nicht auf der Tafel.|❌ {n}: “{a}” không có trên bảng.|❌ {n}: «{a}» ليست على اللوحة.|❌ {n}: «{a}» no está en el panel.|❌ {n}: «{a}» não está no painel.|❌ {n}: «{a}» на дошці немає.|❌ {n}: «{a}» на доске нет.|❌ {n}: “{a}” tahtada yok.'),
 doppelt:L('🎓 Fachfrage: nächster Treffer zählt doppelt|🎓 Câu hỏi: lần trúng sau được gấp đôi|🎓 سؤال: الإصابة القادمة مضاعفة|🎓 Pregunta: el próximo acierto vale doble|🎓 Pergunta: o próximo acerto vale a dobrar|🎓 Запитання: наступне влучання подвійне|🎓 Вопрос: следующее попадание вдвойне|🎓 Soru: sonraki isabet iki kat'),
 aktiv:L('✨ Dein nächster Treffer zählt doppelt.|✨ Lần trúng tiếp theo được gấp đôi.|✨ إصابتك القادمة مضاعفة.|✨ Tu próximo acierto vale doble.|✨ O teu próximo acerto vale a dobrar.|✨ Твоє наступне влучання подвійне.|✨ Твоё следующее попадание вдвойне.|✨ Sonraki isabetin iki kat.'),
 aufl:L('Auflösung|Đáp án|الحل|Solución|Solução|Відповіді|Ответы|Cevaplar'),
 sprich:L('Sprecht darüber: Was kann das Verkaufsteam tun?|Cùng trao đổi: đội bán hàng có thể làm gì?|ناقشوا: ماذا يمكن لفريق البيع أن يفعل؟|Hablad: ¿qué puede hacer el equipo de venta?|Conversem: o que pode fazer a equipa de vendas?|Обговоріть: що може зробити команда продавців?|Обсудите: что может сделать команда продавцов?|Konuşun: satış ekibi ne yapabilir?'),
 weiter:L('Weiter ➜|Tiếp ➜|متابعة ➜|Seguir ➜|Continuar ➜|Далі ➜|Дальше ➜|Devam ➜'),
 ende:L('Die meisten Punkte gewinnen.|Đội nhiều điểm nhất thắng.|الفوز لصاحب أكثر النقاط.|Ganan los que más puntos tienen.|Ganha quem tiver mais pontos.|Перемагає той, у кого найбільше балів.|Побеждает тот, у кого больше очков.|En çok puanı alan kazanır.'),
};

const css=document.createElement('style');
css.textContent=`.kd-kopf{display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;font-weight:700}
.kd-stand{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}
.kd-stand span{background:#19294f;border-radius:10px;padding:5px 10px;font-weight:700}
.kd-stand span.kd-an{outline:3px solid #ffd34d}
.kd-frage{background:#19294f;border-radius:16px;padding:14px;margin:8px 0;text-align:center;font-size:21px;font-weight:800}
.kd-frage i{display:block;font-style:normal;font-size:44px}
.kd-frage small,.kd-karte small,.kd-zeile small{display:block;font-size:13px;font-weight:400;opacity:.75}
.kd-note{color:#ffd34d;font-weight:700;font-size:14px;text-align:center;margin:6px 0}
.kd-tafel{list-style:none;padding:0;margin:8px 0}
.kd-zeile{display:flex;align-items:center;gap:10px;min-height:44px;padding:6px 10px;margin:5px 0;border-radius:10px;background:#19294f;border:2px solid #4a5d8f}
.kd-zeile.kd-auf{background:#ffd34d;color:#14264f;border-color:#ffd34d}
.kd-zeile.kd-rest{background:#cdd6ee;color:#14264f;border-color:#cdd6ee}
.kd-zeile b:first-child{min-width:22px}.kd-zeile>span{flex:1;min-width:0}
.kd-karten{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:8px}
.kd-karte{position:relative;min-height:100px;border:0;border-radius:14px;background:#fff;color:#14264f;font:700 16px system-ui,sans-serif;padding:8px;cursor:pointer;overflow-wrap:anywhere}
.kd-karte i{display:block;font-style:normal;font-size:32px}
.kd-karte em{position:absolute;top:4px;inset-inline-end:6px;background:#14264f;color:#fff;border-radius:12px;padding:1px 9px;font-style:normal}
.kd-karte:disabled{opacity:.35;cursor:default}
.kd-log{background:#19294f;border-radius:12px;padding:8px 12px;font-weight:700}`;
document.head.appendChild(css);

const zahl=x=>Number.isInteger(x);
const erster=s=>{const i=s.bots.indexOf(false);return i<0?0:i;};
const summe=v=>v.reduce((a,b)=>a+b,0);
function neueRunde(s,ctx){
  s.kacheln=ctx.misch([0,1,2,3,4,5,6,7]);s.offen=[];s.falsch=[];s.stimmen={};s.doppel={};s.gefragt={};s.log=null;s.dr=s.r%s.n;
  if(s.modus==='selbst'){s.phase='sammeln';s.tafel=[];}
  else{s.phase='tippen';s.tafel=WERT.map((p,k)=>({k,p}));}
}
function sammelTafel(s){
  const v=[0,0,0,0,0,0,0,0];for(const i in s.stimmen)s.stimmen[i].forEach((x,k)=>v[k]+=x);
  const l=s.kacheln.filter(k=>v[k]>0).sort((a,b)=>v[b]-v[a]);
  const grenze=l.length>5?v[l[4]]:1;
  s.tafel=l.filter(k=>v[k]>=grenze).map(k=>({k,p:v[k]}));
}

Kiste.spiel({
 icon:'🗣️',
 name:L('Die Kundschaft hat gesprochen|Khách hàng đã lên tiếng|الزبائن قالوا كلمتهم|La clientela ha hablado|A clientela falou|Покупці сказали своє слово|Покупатели сказали своё слово|Müşteriler konuştu'),
 kurz:L('Teams raten die häufigsten Antworten auf Fragen aus dem Verkauf. Zum Beispiel: Warum geht jemand ohne Einkauf aus dem Laden?|Các đội đoán những câu trả lời phổ biến nhất cho câu hỏi về bán hàng. Ví dụ: Vì sao khách rời cửa hàng mà không mua?|تخمّن الفرق أكثر الإجابات على أسئلة من عالم البيع. مثلاً: لماذا يخرج شخص من المحل دون شراء؟|Los equipos adivinan las respuestas más frecuentes a preguntas de venta. Por ejemplo: ¿por qué alguien se va sin comprar?|As equipas adivinham as respostas mais frequentes a perguntas de vendas. Por exemplo: porque é que alguém sai sem comprar?|Команди вгадують найчастіші відповіді на запитання з торгівлі. Наприклад: чому людина йде без покупки?|Команды угадывают самые частые ответы на вопросы о торговле. Например: почему человек уходит без покупки?|Takımlar satışla ilgili sorulara en sık verilen cevapları tahmin eder. Örneğin: Biri neden alışveriş yapmadan çıkar?'),
 regeln:W('<li>Oben steht eine Frage. Auf der Tafel sind die Antworten versteckt.</li><li>Die Teams wählen nacheinander eine Karte.</li><li>Steht die Antwort auf der Tafel, bekommt das Team Punkte. Weiter oben = mehr Punkte.</li><li>Nach 3 Fehlversuchen endet die Frage.</li><li>„Sofort raten“: Die Punkte sind ausgedacht, keine echte Umfrage.</li><li>„Klasse sammelt selbst“: Erst stimmen alle ab. Die Stimmen sind die Punkte. Computer stimmen nicht mit.</li>',
 '<li>Phía trên là một câu hỏi. Các đáp án trên bảng bị che.</li><li>Các đội lần lượt chọn một thẻ.</li><li>Nếu đáp án có trên bảng, đội được điểm. Hạng càng cao, điểm càng nhiều.</li><li>Sau 3 lần đoán sai, câu hỏi kết thúc.</li><li>“Đoán ngay”: điểm do trò chơi đặt ra, không phải khảo sát thật.</li><li>“Cả lớp tự bỏ phiếu”: mọi người bỏ phiếu trước. Số phiếu là điểm. Máy không bỏ phiếu.</li>',
 '<li>في الأعلى سؤال. الإجابات على اللوحة مخفية.</li><li>تختار الفرق بطاقة بالتناوب.</li><li>إذا كانت الإجابة على اللوحة يحصل الفريق على نقاط. المرتبة الأعلى = نقاط أكثر.</li><li>بعد 3 محاولات خاطئة ينتهي السؤال.</li><li>«التخمين مباشرة»: النقاط مختلَقة وليست استطلاعاً حقيقياً.</li><li>«الصف يصوّت»: يصوّت الجميع أولاً. الأصوات هي النقاط. الحاسوب لا يصوّت.</li>',
 '<li>Arriba hay una pregunta. Las respuestas del panel están ocultas.</li><li>Los equipos eligen una carta por turnos.</li><li>Si la respuesta está en el panel, el equipo gana puntos. Más arriba = más puntos.</li><li>Tras 3 fallos termina la pregunta.</li><li>«Adivinar ya»: los puntos son inventados, no es una encuesta real.</li><li>«La clase vota»: primero votan todos. Los votos son los puntos. El ordenador no vota.</li>',
 '<li>Em cima há uma pergunta. As respostas no painel estão escondidas.</li><li>As equipas escolhem uma carta à vez.</li><li>Se a resposta estiver no painel, a equipa ganha pontos. Mais acima = mais pontos.</li><li>Após 3 erros a pergunta termina.</li><li>«Adivinhar já»: os pontos são inventados, não é um inquérito real.</li><li>«A turma vota»: primeiro todos votam. Os votos são os pontos. O computador não vota.</li>',
 '<li>Угорі є запитання. Відповіді на дошці приховані.</li><li>Команди по черзі обирають картку.</li><li>Якщо відповідь є на дошці, команда отримує бали. Вище місце = більше балів.</li><li>Після 3 помилок запитання закінчується.</li><li>«Вгадувати одразу»: бали вигадані, це не справжнє опитування.</li><li>«Клас голосує»: спочатку всі голосують. Голоси – це бали. Комп’ютер не голосує.</li>',
 '<li>Вверху вопрос. Ответы на доске скрыты.</li><li>Команды по очереди выбирают карту.</li><li>Если ответ есть на доске, команда получает очки. Выше место = больше очков.</li><li>После 3 ошибок вопрос заканчивается.</li><li>«Угадывать сразу»: очки выдуманы, это не настоящий опрос.</li><li>«Класс голосует»: сначала все голосуют. Голоса – это очки. Компьютер не голосует.</li>',
 '<li>Yukarıda bir soru var. Tahtadaki cevaplar gizli.</li><li>Takımlar sırayla bir kart seçer.</li><li>Cevap tahtadaysa takım puan alır. Üst sıra = çok puan.</li><li>3 yanlıştan sonra soru biter.</li><li>“Hemen tahmin et”: puanlar uydurmadır, gerçek anket değildir.</li><li>“Sınıf oylar”: önce herkes oy verir. Oylar puandır. Bilgisayar oy vermez.</li>'),
 min:2,max:6,geheim:false,botPause:1400,
 start(n,ctx){
  const runden=n<4?3:4;
  return{n,bots:ctx.spieler.map(p=>!!p.bot),runden,r:0,fragen:ctx.misch(FRAGEN.map((_,i)=>i)).slice(0,runden),punkte:Array(n).fill(0),
   modus:'',phase:'modus',kacheln:[],tafel:[],offen:[],falsch:[],stimmen:{},doppel:{},gefragt:{},log:null,dr:0};
 },
 dran(s){
  if(s.phase==='modus'||s.phase==='aufl')return[erster(s)];
  if(s.phase==='sammeln'){const l=[];for(let i=0;i<s.n;i++)if(!s.stimmen[i])l.push(i);return l;}
  return s.phase==='tippen'?[s.dr]:[];
 },
 zug(s,i,a,ctx){
  if(!a||!this.dran(s).includes(i))return false;
  if(s.phase==='modus'){
   if(a.a!=='modus'||(a.m!=='spiel'&&a.m!=='selbst'))return false;
   s.modus=a.m;neueRunde(s,ctx);return true;
  }
  if(s.phase==='sammeln'){
   const v=a.v;
   if(a.a!=='stimmen'||!Array.isArray(v)||v.length!==8||!v.every(x=>zahl(x)&&x>=0&&x<=40))return false;
   const g=summe(v);if(g>40||(g===0&&!(ctx.spieler[i]&&ctx.spieler[i].bot)))return false;
   s.stimmen[i]=v.slice();
   if(!this.dran(s).length){sammelTafel(s);if(s.tafel.length)s.phase='tippen';else s.stimmen={};}
   return true;
  }
  if(s.phase==='aufl'){
   if(a.a!=='weiter')return false;
   s.r++;if(s.r<s.runden)neueRunde(s,ctx);else s.phase='fertig';return true;
  }
  if(a.a==='fach'){
   if(!ctx.klasse||s.gefragt[i])return false;
   s.gefragt[i]=true;if(a.ok===true)s.doppel[i]=true;return true;
  }
  if(a.a!=='tipp'||!zahl(a.k)||a.k<0||a.k>7||s.offen.includes(a.k)||s.falsch.includes(a.k))return false;
  const platz=s.tafel.findIndex(e=>e.k===a.k);
  if(platz>=0){
   const x=s.tafel[platz].p*(s.doppel[i]?2:1);delete s.doppel[i];
   s.offen.push(a.k);s.punkte[i]+=x;s.log={i,k:a.k,p:platz+1,x};
  }else{s.falsch.push(a.k);s.log={i,k:a.k,p:0,x:0};}
  if(s.offen.length===s.tafel.length||s.falsch.length>=3)s.phase='aufl';
  else s.dr=(s.dr+1)%s.n;
  return true;
 },
 sicht(s,i){
  const c=JSON.parse(JSON.stringify(s));
  for(const k in c.stimmen)if(+k!==i)c.stimmen[k]=[];
  if(c.phase==='tippen')c.tafel=c.tafel.map(e=>c.offen.includes(e.k)?e:{k:-1,p:0});
  return c;
 },
 bot(s,i,ctx){
  if(s.phase==='modus')return{a:'modus',m:ctx.rnd(2)?'spiel':'selbst'};
  if(s.phase==='sammeln'){
   const v=[0,0,0,0,0,0,0,0];
   if(!ctx.spieler.some(p=>!p.bot))for(let k=0;k<3;k++)v[Math.min(ctx.rnd(8),ctx.rnd(8))]++;
   return{a:'stimmen',v};
  }
  if(s.phase==='aufl')return{a:'weiter'};
  const frei=s.kacheln.filter(k=>!s.offen.includes(k)&&!s.falsch.includes(k));
  const gut=frei.filter(k=>s.tafel.some(e=>e.k===k));
  const l=gut.length&&ctx.rnd(100)<55?gut:frei;
  return{a:'tipp',k:l[ctx.rnd(l.length)]};
 },
 ende(s){
  if(s.phase!=='fertig')return null;
  const m=Math.max(...s.punkte);
  return{sieger:s.punkte.map((p,i)=>p===m?i:-1).filter(i=>i>=0),text:U.ende};
 },
 zeichne(el,s,api){
  const t=api.t,esc=api.esc,ich=api.ich;
  const name=i=>(api.spieler[i]||{}).name||'';
  const zwei=o=>esc(t(o))+(api.lang!=='de'&&o[api.lang]?'<small lang="de" dir="ltr">'+esc(o.de)+'</small>':'');
  const stand=`<div class="kd-stand">${s.punkte.map((p,i)=>`<span class="${s.phase==='tippen'&&s.dr===i?'kd-an':''}" dir="ltr"><bdi>${esc(name(i))}</bdi>: ${p}</span>`).join('')}</div>`;
  if(s.phase==='modus'){
   el.innerHTML=`<div class="kiKasten"><h2>${esc(t(U.wie))}</h2><button class="kiBtn" data-m="spiel" ${api.darf?'':'disabled'}>${esc(t(U.mSpiel))}</button><p class="kd-note">${esc(t(U.erfunden))}</p><button class="kiBtn kiHell" data-m="selbst" ${api.darf?'':'disabled'}>${esc(t(U.mSelbst))}</button><p>${esc(t(U.mHinweis))}</p></div>`;
   el.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>api.send({a:'modus',m:b.dataset.m}));return;
  }
  if(api.ende){el.innerHTML=stand;return;}
  /* Ergebnis der Fachfrage erst hier senden: der Spielstand kann sich während der Frage geändert haben. */
  const fe=api.lokal.fach;
  if(fe&&api.darf){delete api.lokal.fach;if(fe.r===s.r&&fe.ich===ich&&!s.gefragt[ich]){api.send({a:'fach',ok:fe.ok});return;}}
  const F=FRAGEN[s.fragen[s.r]];
  let h=`<div class="kd-kopf"><span>${esc(t(U.runde,{a:s.r+1,b:s.runden}))}</span></div>${stand}<div class="kd-frage"><i aria-hidden="true">${F.z}</i>${zwei(F.f)}</div><p class="kd-note">${esc(t(s.modus==='selbst'?U.eigen:U.erfunden))}</p>`;
  const karte=(k,attr,extra)=>`<button class="kd-karte" data-k="${k}" ${attr}>${extra||''}<i aria-hidden="true">${F.a[k].z}</i>${zwei(F.a[k].n)}</button>`;
  if(s.phase==='sammeln'){
   if(api.darf){
    const key='v'+s.r+'_'+ich,v=api.lokal[key]||(api.lokal[key]=[0,0,0,0,0,0,0,0]),g=summe(v);
    h+=`<p><b>${esc(t(U.zaehlen))}</b></p><div class="kd-karten">${s.kacheln.map(k=>karte(k,g>=40?'disabled':'',v[k]?`<em>${v[k]}</em>`:'')).join('')}</div><p class="kd-note">${esc(t(U.stimmen,{a:g}))}</p><button class="kiBtn" data-ab ${g?'':'disabled'}>${esc(t(U.abgeben))}</button><button class="kiBtn kiHell" data-null>${esc(t(U.zurueck))}</button>`;
    el.innerHTML=h;
    el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{v[+b.dataset.k]++;api.ton(520,.1);api.neu();});
    el.querySelector('[data-null]').onclick=()=>{v.fill(0);api.neu();};
    el.querySelector('[data-ab]').onclick=()=>api.send({a:'stimmen',v});
   }else el.innerHTML=h+`<p class="kiHinweis">${esc(t(U.warten))}</p>`;
   return;
  }
  const aufl=s.phase==='aufl';
  if(s.log)h+=`<p class="kd-log" aria-live="polite">${esc(t(s.log.p?U.treffer:U.daneben,{n:name(s.log.i),a:t(F.a[s.log.k].n),p:s.log.p,x:s.log.x}))}</p>`;
  if(aufl)h+=`<h3>${esc(t(U.aufl))}</h3>`;
  h+=`<ol class="kd-tafel">${s.tafel.map((e,p)=>{const auf=e.k>=0&&s.offen.includes(e.k),zeig=auf||(aufl&&e.k>=0);
    return`<li class="kd-zeile ${auf?'kd-auf':zeig?'kd-rest':''}"><b>${p+1}</b><span>${zeig?F.a[e.k].z+' '+zwei(F.a[e.k].n):'❓'}</span><b>${zeig?e.p:''}</b></li>`;}).join('')}</ol>`;
  if(aufl){
   h+=`<p class="kd-note">${esc(t(U.sprich))}</p>`+(api.darf?`<button class="kiBtn" data-weiter>${esc(t(U.weiter))}</button>`:'');
  }else{
   h+=`<p>❌ ${esc(t(U.fehler,{a:s.falsch.length+'/3'}))}</p>`;
   if(api.darf)h+=`<p><b>${esc(t(U.rate))}</b></p>`;
   if(s.doppel[ich])h+=`<p class="kd-note">${esc(t(U.aktiv))}</p>`;
   h+=`<div class="kd-karten">${s.kacheln.map(k=>{const weg=s.offen.includes(k)||s.falsch.includes(k);return karte(k,api.darf&&!weg?'':'disabled',s.falsch.includes(k)?'<em>❌</em>':s.offen.includes(k)?'<em>✅</em>':'');}).join('')}</div>`;
   if(api.darf&&api.klasse&&!s.gefragt[ich]&&Kiste._S&&Kiste._S.thema)h+=`<button class="kiBtn kiHell" data-fach>${esc(t(U.doppelt))}</button>`;
  }
  el.innerHTML=h;
  el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{api.ton(520,.15);api.send({a:'tipp',k:+b.dataset.k});});
  el.querySelectorAll('[data-weiter]').forEach(b=>b.onclick=()=>api.send({a:'weiter'}));
  el.querySelectorAll('[data-fach]').forEach(b=>b.onclick=()=>api.frage(ok=>{if(ok!==null){api.lokal.fach={r:s.r,ich,ok};api.neu();}}));
 },
});
})();
