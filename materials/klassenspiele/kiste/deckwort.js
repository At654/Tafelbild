/* Deckwort: zwei Teams finden mit Ein-Wort-Hinweisen ihre Wörter. */
(function(){
const W=Kiste.W,L=['de','vi','ar','es','pt','uk','ru','tr'];
const wort=z=>{const a=z.split('|');return W.apply(null,a);};
/* Je Thema: erste Zeile = Themenwort, danach die Wörter. de|vi|ar|es|pt|uk|ru|tr */
const THEMEN=`Obst|Trái cây|فاكهة|Fruta|Fruta|Фрукти|Фрукты|Meyve
Apfel|Táo|تفاح|Manzana|Maçã|Яблуко|Яблоко|Elma
Banane|Chuối|موز|Plátano|Banana|Банан|Банан|Muz
Birne|Lê|إجاص|Pera|Pera|Груша|Груша|Armut
Orange|Cam|برتقال|Naranja|Laranja|Апельсин|Апельсин|Portakal
Zitrone|Chanh|ليمون|Limón|Limão|Лимон|Лимон|Limon
Kirsche|Anh đào|كرز|Cereza|Cereja|Вишня|Вишня|Kiraz
Erdbeere|Dâu tây|فراولة|Fresa|Morango|Полуниця|Клубника|Çilek
Melone|Dưa|شمام|Melón|Melão|Диня|Дыня|Kavun
Ananas|Dứa|أناناس|Piña|Ananás|Ананас|Ананас|Ananas
#Gemüse|Rau củ|خضار|Verdura|Legumes|Овочі|Овощи|Sebze
Tomate|Cà chua|طماطم|Tomate|Tomate|Помідор|Помидор|Domates
Gurke|Dưa chuột|خيار|Pepino|Pepino|Огірок|Огурец|Salatalık
Kartoffel|Khoai tây|بطاطا|Patata|Batata|Картопля|Картофель|Patates
Zwiebel|Hành tây|بصل|Cebolla|Cebola|Цибуля|Лук|Soğan
Karotte|Cà rốt|جزر|Zanahoria|Cenoura|Морква|Морковь|Havuç
Salat|Xà lách|خس|Lechuga|Alface|Салат|Салат|Marul
Paprika|Ớt chuông|فلفل|Pimiento|Pimento|Перець|Перец|Biber
Knoblauch|Tỏi|ثوم|Ajo|Alho|Часник|Чеснок|Sarımsak
Kürbis|Bí ngô|يقطين|Calabaza|Abóbora|Гарбуз|Тыква|Balkabağı
#Getränk|Đồ uống|مشروب|Bebida|Bebida|Напій|Напиток|İçecek
Wasser|Nước|ماء|Agua|Água|Вода|Вода|Su
Saft|Nước ép|عصير|Zumo|Sumo|Сік|Сок|Meyve suyu
Kaffee|Cà phê|قهوة|Café|Café|Кава|Кофе|Kahve
Tee|Trà|شاي|Té|Chá|Чай|Чай|Çay
Milch|Sữa|حليب|Leche|Leite|Молоко|Молоко|Süt
Limonade|Nước ngọt|ليموناضة|Limonada|Limonada|Лимонад|Лимонад|Limonata
Kakao|Ca cao|كاكاو|Cacao|Cacau|Какао|Какао|Kakao
Sirup|Xi-rô|شراب مركز|Sirope|Xarope|Сироп|Сироп|Şurup
Eistee|Trà đá|شاي مثلج|Té helado|Chá gelado|Холодний чай|Холодный чай|Buzlu çay
#Bäckerei|Tiệm bánh|مخبز|Panadería|Padaria|Пекарня|Пекарня|Fırın
Brot|Bánh mì|خبز|Pan|Pão|Хліб|Хлеб|Ekmek
Brötchen|Bánh mì nhỏ|صمون|Panecillo|Pãozinho|Булочка|Булочка|Küçük ekmek
Kuchen|Bánh ngọt|كعك|Pastel|Bolo|Пиріг|Пирог|Kek
Torte|Bánh kem|تورتة|Tarta|Tarte|Торт|Торт|Pasta
Keks|Bánh quy|بسكويت|Galleta|Bolacha|Печиво|Печенье|Bisküvi
Brezel|Bánh quẩy xoắn|بريتزل|Lazo salado|Pretzel|Крендель|Крендель|Simit
Croissant|Bánh sừng bò|كرواسون|Cruasán|Croissant|Круасан|Круассан|Kruvasan
Mehl|Bột mì|طحين|Harina|Farinha|Борошно|Мука|Un
Waffel|Bánh quế|وافل|Gofre|Waffle|Вафля|Вафля|Gofret
#Kleidung|Quần áo|ملابس|Ropa|Roupa|Одяг|Одежда|Giyim
Hose|Quần|بنطال|Pantalón|Calças|Штани|Брюки|Pantolon
Hemd|Áo sơ mi|قميص|Camisa|Camisa|Сорочка|Рубашка|Gömlek
Jacke|Áo khoác|سترة|Chaqueta|Casaco|Куртка|Куртка|Ceket
Kleid|Váy liền|فستان|Vestido|Vestido|Сукня|Платье|Elbise
Schuh|Giày|حذاء|Zapato|Sapato|Черевик|Ботинок|Ayakkabı
Mütze|Mũ len|طاقية|Gorro|Gorro|Шапка|Шапка|Bere
Socke|Tất|جورب|Calcetín|Meia|Шкарпетка|Носок|Çorap
Schal|Khăn quàng|وشاح|Bufanda|Cachecol|Шарф|Шарф|Atkı
Gürtel|Thắt lưng|حزام|Cinturón|Cinto|Ремінь|Ремень|Kemer
#Elektronik|Đồ điện tử|إلكترونيات|Electrónica|Eletrónica|Електроніка|Электроника|Elektronik
Handy|Điện thoại|هاتف|Móvil|Telemóvel|Телефон|Телефон|Telefon
Laptop|Máy tính xách tay|حاسوب محمول|Portátil|Portátil|Ноутбук|Ноутбук|Dizüstü
Kopfhörer|Tai nghe|سماعات|Auriculares|Auscultadores|Навушники|Наушники|Kulaklık
Fernseher|Ti vi|تلفاز|Televisor|Televisor|Телевізор|Телевизор|Televizyon
Kabel|Dây cáp|كابل|Cable|Cabo|Кабель|Кабель|Kablo
Akku|Pin sạc|بطارية|Batería|Bateria|Акумулятор|Аккумулятор|Batarya
Drucker|Máy in|طابعة|Impresora|Impressora|Принтер|Принтер|Yazıcı
Kamera|Máy ảnh|كاميرا|Cámara|Câmara|Камера|Камера|Kamera
Radio|Đài radio|راديو|Radio|Rádio|Радіо|Радио|Radyo
#Haushalt|Đồ gia dụng|أدوات منزلية|Hogar|Casa|Дім|Дом|Ev eşyası
Topf|Cái nồi|قدر|Olla|Panela|Каструля|Кастрюля|Tencere
Pfanne|Cái chảo|مقلاة|Sartén|Frigideira|Сковорода|Сковорода|Tava
Tasse|Cái tách|فنجان|Taza|Chávena|Чашка|Чашка|Fincan
Teller|Cái đĩa|صحن|Plato|Prato|Тарілка|Тарелка|Tabak
Messer|Con dao|سكين|Cuchillo|Faca|Ніж|Нож|Bıçak
Löffel|Cái thìa|ملعقة|Cuchara|Colher|Ложка|Ложка|Kaşık
Besen|Cái chổi|مكنسة|Escoba|Vassoura|Мітла|Метла|Süpürge
Eimer|Cái xô|دلو|Cubo|Balde|Відро|Ведро|Kova
Kerze|Cây nến|شمعة|Vela|Vela|Свічка|Свеча|Mum
#Drogerie|Hóa mỹ phẩm|عناية شخصية|Droguería|Drogaria|Гігієна|Гигиена|Kişisel bakım
Seife|Xà phòng|صابون|Jabón|Sabão|Мило|Мыло|Sabun
Shampoo|Dầu gội|شامبو|Champú|Champô|Шампунь|Шампунь|Şampuan
Zahnbürste|Bàn chải đánh răng|فرشاة أسنان|Cepillo|Escova de dentes|Зубна щітка|Зубная щётка|Diş fırçası
Kamm|Cái lược|مشط|Peine|Pente|Гребінець|Расчёска|Tarak
Creme|Kem dưỡng|مرهم|Crema|Creme|Крем|Крем|Krem
Parfüm|Nước hoa|عطر|Perfume|Perfume|Парфуми|Духи|Parfüm
Windel|Tã|حفاضة|Pañal|Fralda|Підгузок|Подгузник|Bebek bezi
Schwamm|Miếng bọt biển|إسفنجة|Esponja|Esponja|Губка|Губка|Sünger
Handtuch|Khăn tắm|منشفة|Toalla|Toalha|Рушник|Полотенце|Havlu
#Möbel|Đồ nội thất|أثاث|Muebles|Móveis|Меблі|Мебель|Mobilya
Tisch|Cái bàn|طاولة|Mesa|Mesa|Стіл|Стол|Masa
Stuhl|Cái ghế|كرسي|Silla|Cadeira|Стілець|Стул|Sandalye
Bett|Cái giường|سرير|Cama|Cama|Ліжко|Кровать|Yatak
Schrank|Cái tủ|خزانة|Armario|Armário|Шафа|Шкаф|Dolap
Sofa|Ghế sofa|أريكة|Sofá|Sofá|Диван|Диван|Kanepe
Lampe|Cái đèn|مصباح|Lámpara|Candeeiro|Лампа|Лампа|Lamba
Spiegel|Cái gương|مرآة|Espejo|Espelho|Дзеркало|Зеркало|Ayna
Teppich|Tấm thảm|سجادة|Alfombra|Tapete|Килим|Ковёр|Halı
Regal|Kệ hàng|رف|Estantería|Prateleira|Полиця|Полка|Raf
#Büro|Văn phòng|مكتب|Oficina|Escritório|Офіс|Офис|Ofis
Stift|Cây bút|قلم|Bolígrafo|Caneta|Ручка|Ручка|Kalem
Heft|Quyển vở|دفتر|Cuaderno|Caderno|Зошит|Тетрадь|Defter
Schere|Cái kéo|مقص|Tijeras|Tesoura|Ножиці|Ножницы|Makas
Kleber|Keo dán|صمغ|Pegamento|Cola|Клей|Клей|Yapıştırıcı
Lineal|Thước kẻ|مسطرة|Regla|Régua|Лінійка|Линейка|Cetvel
Ordner|Bìa hồ sơ|ملف|Archivador|Dossiê|Папка|Папка|Klasör
Brief|Lá thư|رسالة|Carta|Carta|Лист|Письмо|Mektup
Stempel|Con dấu|ختم|Sello|Carimbo|Печатка|Печать|Damga
Kalender|Lịch|تقويم|Calendario|Calendário|Календар|Календарь|Takvim
#Kasse|Quầy thu ngân|صندوق الدفع|Caja|Caixa|Каса|Касса|Kasa
Geld|Tiền|نقود|Dinero|Dinheiro|Гроші|Деньги|Para
Münze|Đồng xu|قطعة نقدية|Moneda|Moeda|Монета|Монета|Madeni para
Bon|Hóa đơn|إيصال|Tique|Talão|Чек|Чек|Fiş
Karte|Cái thẻ|بطاقة|Tarjeta|Cartão|Картка|Карта|Kart
Preis|Giá|سعر|Precio|Preço|Ціна|Цена|Fiyat
Rabatt|Giảm giá|خصم|Descuento|Desconto|Знижка|Скидка|İndirim
Gutschein|Phiếu quà tặng|قسيمة|Vale|Vale-presente|Сертифікат|Сертификат|Hediye çeki
Pfand|Tiền cọc vỏ|رهن العبوة|Depósito|Depósito|Застава|Залог|Depozito
Scanner|Máy quét|ماسح ضوئي|Escáner|Leitor|Сканер|Сканер|Tarayıcı
#Lager|Kho hàng|مستودع|Almacén|Armazém|Склад|Склад|Depo
Karton|Thùng các-tông|كرتونة|Caja de cartón|Caixa de cartão|Коробка|Коробка|Koli
Palette|Pa-lét|منصة تحميل|Palé|Palete|Піддон|Поддон|Palet
Lkw|Xe tải|شاحنة|Camión|Camião|Вантажівка|Грузовик|Kamyon
Kiste|Cái thùng|صندوق خشبي|Cajón|Caixote|Ящик|Ящик|Sandık
Sack|Cái bao|كيس كبير|Saco|Saco|Мішок|Мешок|Çuval
Fass|Thùng phuy|برميل|Barril|Barril|Бочка|Бочка|Fıçı
Leiter|Cái thang|سلم|Escalera|Escada|Драбина|Лестница|Merdiven
Waage|Cái cân|ميزان|Balanza|Balança|Ваги|Весы|Terazi
Etikett|Nhãn|ملصق|Etiqueta|Etiqueta|Етикетка|Этикетка|Etiket
#Süßes|Đồ ngọt|حلويات|Dulces|Doces|Солодощі|Сладости|Tatlı
Schokolade|Sô-cô-la|شوكولاتة|Chocolate|Chocolate|Шоколад|Шоколад|Çikolata
Bonbon|Kẹo|سكاكر|Caramelo|Rebuçado|Цукерка|Конфета|Şeker
Kaugummi|Kẹo cao su|علكة|Chicle|Pastilha|Жуйка|Жвачка|Sakız
Lakritz|Kẹo cam thảo|عرق السوس|Regaliz|Alcaçuz|Лакриця|Лакрица|Meyan şekeri
Honig|Mật ong|عسل|Miel|Mel|Мед|Мёд|Bal
Marmelade|Mứt|مربى|Mermelada|Compota|Джем|Джем|Reçel
Pudding|Bánh pút-đinh|مهلبية|Flan|Pudim|Пудинг|Пудинг|Puding
Marzipan|Kẹo hạnh nhân|مرزبان|Mazapán|Maçapão|Марципан|Марципан|Badem ezmesi
Lutscher|Kẹo mút|مصاصة|Piruleta|Chupa-chupa|Льодяник|Леденец|Lolipop
#Tier|Con vật|حيوان|Animal|Animal|Тварина|Животное|Hayvan
Möwe|Chim hải âu|نورس|Gaviota|Gaivota|Чайка|Чайка|Martı
Robbe|Hải cẩu|فقمة|Foca|Foca|Тюлень|Тюлень|Fok
Fisch|Con cá|سمكة|Pez|Peixe|Риба|Рыба|Balık
Hund|Con chó|كلب|Perro|Cão|Собака|Собака|Köpek
Katze|Con mèo|قطة|Gato|Gato|Кіт|Кошка|Kedi
Maus|Con chuột|فأر|Ratón|Rato|Миша|Мышь|Fare
Pferd|Con ngựa|حصان|Caballo|Cavalo|Кінь|Лошадь|At
Kuh|Con bò|بقرة|Vaca|Vaca|Корова|Корова|İnek
Biene|Con ong|نحلة|Abeja|Abelha|Бджола|Пчела|Arı
#Hafen|Bến cảng|ميناء|Puerto|Porto|Порт|Порт|Liman
Schiff|Con tàu|سفينة|Barco|Navio|Корабель|Корабль|Gemi
Anker|Mỏ neo|مرساة|Ancla|Âncora|Якір|Якорь|Çapa
Kran|Cần cẩu|رافعة|Grúa|Grua|Кран|Кран|Vinç
Deich|Con đê|سد ترابي|Dique|Dique|Дамба|Дамба|Set
Leuchtturm|Hải đăng|منارة|Faro|Farol|Маяк|Маяк|Deniz feneri
Container|Công-ten-nơ|حاوية|Contenedor|Contentor|Контейнер|Контейнер|Konteyner
Welle|Con sóng|موجة|Ola|Onda|Хвиля|Волна|Dalga
Segel|Cánh buồm|شراع|Vela de barco|Vela náutica|Вітрило|Парус|Yelken
Strand|Bãi biển|شاطئ|Playa|Praia|Пляж|Пляж|Plaj`.split('#').map(b=>{const z=b.trim().split('\n');return {name:wort(z[0]),w:z.slice(1).map(wort)};});
const WOERTER=[];THEMEN.forEach((th,k)=>th.w.forEach(w=>WOERTER.push({w,k})));

const TEAM=[W('Team Möwe','Đội Hải Âu','فريق النورس','Equipo Gaviota','Equipa Gaivota','Команда «Чайка»','Команда «Чайка»','Martı Takımı'),
  W('Team Robbe','Đội Hải Cẩu','فريق الفقمة','Equipo Foca','Equipa Foca','Команда «Тюлень»','Команда «Тюлень»','Fok Takımı')];
const ZEICHEN={0:'🐦',1:'🦭',n:'🛒',d:'🥷'};
const T={
 gewinnt:W('{t} gewinnt.','{t} thắng.','{t} يفوز.','Gana {t}.','Ganha {t}.','{t} перемагає.','{t} побеждает.','{t} kazandı.'),
 dieb:W('Ladendieb erwischt!','Trúng tên trộm!','ظهر لص المتجر!','¡Era el ladrón!','Era o ladrão!','Це крадій!','Это вор!','Hırsız çıktı!'),
 diebName:W('Ladendieb','Tên trộm','لص المتجر','Ladrón','Ladrão','Крадій','Вор','Hırsız'),
 kunde:W('Kunde (gehört niemandem)','Khách (không của đội nào)','زبون (ليس لأحد)','Cliente (de nadie)','Cliente (de ninguém)','Покупець (нічий)','Покупатель (ничей)','Müşteri (kimsenin değil)'),
 aus:W('Keine Hinweise mehr übrig.','Hết lượt gợi ý.','انتهت التلميحات.','No quedan pistas.','Acabaram as pistas.','Підказок більше немає.','Подсказок больше нет.','İpucu kalmadı.'),
 alle:W('Alle Wörter gefunden.','Đã tìm hết từ.','وجدتم كل الكلمات.','Todas las palabras encontradas.','Todas as palavras encontradas.','Усі слова знайдено.','Все слова найдены.','Tüm kelimeler bulundu.'),
 nochW:W('{t}: noch {n}','{t}: còn {n}','{t}: بقي {n}','{t}: faltan {n}','{t}: faltam {n}','{t}: ще {n}','{t}: ещё {n}','{t}: {n} kaldı'),
 runden:W('Noch {n} Hinweise','Còn {n} gợi ý','بقي {n} تلميحات','Quedan {n} pistas','Restam {n} pistas','Залишилось підказок: {n}','Осталось подсказок: {n}','{n} ipucu kaldı'),
 duGibst:W('Du gibst den Hinweis. Nur du siehst die Farben.','Bạn đưa gợi ý. Chỉ bạn thấy màu.','أنت تعطي التلميح. أنت فقط ترى الألوان.','Tú das la pista. Solo tú ves los colores.','Tu dás a pista. Só tu vês as cores.','Ти даєш підказку. Кольори бачиш тільки ти.','Ты даёшь подсказку. Цвета видишь только ты.','İpucunu sen veriyorsun. Renkleri yalnız sen görüyorsun.'),
 duRaetst:W('Tippe ein Wort an und decke es auf.','Chạm vào một từ rồi lật.','المس كلمة ثم اكشفها.','Toca una palabra y descúbrela.','Toca numa palavra e revela-a.','Торкнися слова й відкрий його.','Нажми на слово и открой его.','Bir kelimeye dokun ve aç.'),
 ein:W('Dein Hinweis (ein Wort)','Gợi ý của bạn (một từ)','تلميحك (كلمة واحدة)','Tu pista (una palabra)','A tua pista (uma palavra)','Твоя підказка (одне слово)','Твоя подсказка (одно слово)','İpucun (tek kelime)'),
 thema:W('Oder ein Themenwort antippen:','Hoặc chọn một chủ đề:','أو اختر كلمة موضوع:','O toca un tema:','Ou toca num tema:','Або вибери тему:','Или выбери тему:','Ya da bir konu seç:'),
 zahl:W('Wie viele Wörter passen?','Có mấy từ phù hợp?','كم كلمة تناسب؟','¿Cuántas palabras encajan?','Quantas palavras combinam?','Скільки слів підходить?','Сколько слов подходит?','Kaç kelime uyuyor?'),
 geben:W('Hinweis geben','Đưa gợi ý','أعطِ التلميح','Dar la pista','Dar a pista','Дати підказку','Дать подсказку','İpucu ver'),
 schlecht:W('Nur ein Wort, und kein Wort vom Spielfeld.','Chỉ một từ, không dùng từ trên bàn.','كلمة واحدة فقط، وليست من اللوحة.','Solo una palabra que no esté en el tablero.','Só uma palavra que não esteja no tabuleiro.','Лише одне слово, не з поля.','Только одно слово, не с поля.','Tek kelime yaz, tahtadaki kelime olmasın.'),
 hinweis:W('Hinweis','Gợi ý','التلميح','Pista','Pista','Підказка','Подсказка','İpucu'),
 tipps:W('Noch {n} Versuche','Còn {n} lần đoán','بقي {n} محاولات','Quedan {n} intentos','Restam {n} tentativas','Залишилось спроб: {n}','Осталось попыток: {n}','{n} hak kaldı'),
 auf:W('Aufdecken: {w}','Lật: {w}','اكشف: {w}','Descubrir: {w}','Revelar: {w}','Відкрити: {w}','Открыть: {w}','Aç: {w}'),
 stop:W('Aufhören','Dừng lại','توقّف','Terminar','Parar','Досить','Хватит','Dur'),
 bonus:W('Fachfrage richtig: ein Versuch extra!','Trả lời đúng: thêm một lần đoán!','إجابة صحيحة: محاولة إضافية!','¡Respuesta correcta: un intento extra!','Resposta certa: mais uma tentativa!','Правильна відповідь: ще одна спроба!','Верный ответ: ещё одна попытка!','Doğru cevap: bir hak daha!'),
 rater:W('Du rätst gleich. Warte auf den Hinweis.','Bạn sẽ đoán. Chờ gợi ý.','ستخمّن قريباً. انتظر التلميح.','Vas a adivinar. Espera la pista.','Vais adivinhar. Espera a pista.','Ти будеш вгадувати. Чекай підказку.','Ты будешь угадывать. Жди подсказку.','Tahmin edeceksin. İpucunu bekle.'),
};

const norm=x=>String(x).toLocaleLowerCase('de').replace(/[\u064B-\u065F\s.\-!?]/g,'');
function erlaubt(s,x){
  if(typeof x!=='string')return false;x=x.trim();
  if(!x||x.length>24||/\s/.test(x))return false;
  const n=norm(x);if(n.length<2)return false;
  return !s.feld.some((f,p)=>!s.auf[p]&&L.some(l=>{const w=norm(WOERTER[f].w[l]);return w===n||(n.length>2&&w.includes(n))||(w.length>2&&n.includes(w));}));
}
const offen=(s,farbe)=>s.farbe.reduce((a,f,p)=>a+(f===farbe&&!s.auf[p]?1:0),0);
const raterVon=(s,t)=>{const alle=s.team.map((x,i)=>i).filter(i=>s.team[i]===t&&i!==s.geber[t]);
  const m=alle.filter(i=>!s.bots[i]);return m.length?m:alle;};
const freiTeile=(s)=>s.feld.map((_,p)=>p).filter(p=>!s.auf[p]);

function start(n,ctx){
  const coop=n<4,teams=coop?1:2;
  const team=[],geber=[];
  for(let i=0;i<n;i++)team.push(coop?0:i%2);
  for(let t=0;t<teams;t++){const m=ctx.misch(team.map((x,i)=>i).filter(i=>team[i]===t));
    const mensch=m.find(i=>!ctx.spieler[i].bot);geber[t]=mensch===undefined?m[0]:mensch;}
  /* 8 Themen mit je 3 Wörtern + 1 weiteres Thema mit 1 Wort: so gibt es gemeinsame Hinweise */
  const themen=ctx.misch(THEMEN.map((_,k)=>k));
  let feld=[];
  themen.slice(0,9).forEach((k,j)=>{const idx=WOERTER.map((w,i)=>i).filter(i=>WOERTER[i].k===k);feld=feld.concat(ctx.misch(idx).slice(0,j<8?3:1));});
  feld=ctx.misch(feld);
  const farben=coop?[].concat(Array(8).fill(0),Array(16).fill('n'),['d']):[].concat(Array(9).fill(0),Array(8).fill(1),Array(7).fill('n'),['d']);
  return {coop,team,geber,bots:ctx.spieler.map(p=>!!p.bot),feld,farbe:ctx.misch(farben),auf:Array(25).fill(false),
    am:0,phase:'hinweis',hin:null,rest:0,getippt:0,runden:coop?6:0,aus:null,bonus:false};
}
function dran(s){
  if(s.aus)return [];
  return s.phase==='hinweis'?[s.geber[s.am]]:raterVon(s,s.am);
}
function wechsel(s){
  if(s.coop){s.runden--;if(s.runden<=0){s.aus={gewonnen:false,grund:'aus'};return;}}
  else s.am=1-s.am;
  s.phase='hinweis';s.rest=0;s.getippt=0;
}
function zug(s,i,a){
  if(!a||typeof a!=='object'||s.aus||!dran(s).includes(i))return false;
  if(s.phase==='hinweis'){
    if(a.art!=='hinweis'||!Number.isInteger(a.zahl)||a.zahl<1||a.zahl>4)return false;
    let kat=null,text=null;
    if(Number.isInteger(a.kat)&&THEMEN[a.kat])kat=a.kat;else if(erlaubt(s,a.text))text=a.text.trim();else return false;
    s.hin={kat,text,zahl:a.zahl,team:s.am};s.bonus=a.bonus===true;s.rest=a.zahl+(s.bonus?1:0);s.getippt=0;s.phase='raten';return;
  }
  if(a.art==='stop'){if(!s.getippt)return false;wechsel(s);return;}
  if(a.art!=='tipp'||!Number.isInteger(a.p)||a.p<0||a.p>24||s.auf[a.p])return false;
  s.auf[a.p]=true;s.getippt++;s.rest--;
  const f=s.farbe[a.p];
  if(f==='d'){s.aus={gewonnen:false,grund:'dieb',sieger:s.coop?null:1-s.am};return;}
  if(!s.coop){for(const t of [s.am,1-s.am])if(!offen(s,t)){s.aus={grund:'alle',sieger:t,gewonnen:true};return;}}
  else if(!offen(s,0)){s.aus={gewonnen:true,grund:'alle'};return;}
  if(f!==s.am||s.rest<=0)wechsel(s);
}
function sicht(s,i){
  if(s.aus||s.geber.includes(i))return s;
  return Object.assign({},s,{farbe:s.farbe.map((f,p)=>s.auf[p]?f:null)});
}
/* Passt der Hinweis zu einem Thema? (auch eingetippte Themenwörter) */
function thema(h){
  if(h.kat!==null)return h.kat;
  const n=norm(h.text),k=THEMEN.findIndex(th=>L.some(l=>norm(th.name[l])===n));
  return k<0?null:k;
}
function bot(s,i,ctx){
  if(s.phase==='hinweis'){
    /* Geber sieht den Schlüssel: Thema mit den meisten eigenen, aber ohne Dieb und wenig fremden Wörtern */
    let best=null;
    THEMEN.forEach((_,k)=>{const p=freiTeile(s).filter(p=>WOERTER[s.feld[p]].k===k);
      const gut=p.filter(p=>s.farbe[p]===s.am).length;if(!gut)return;
      const wert=gut*10-p.reduce((a,q)=>a+(s.farbe[q]==='d'?15:s.farbe[q]===s.am?0:s.farbe[q]==='n'?2:4),0);
      if(!best||wert>best.wert)best={k,wert,gut};});
    /* Anfänger: irgendein passendes Thema, nur für ein Wort */
    if(ctx.anfaenger&&best){const l=freiTeile(s).filter(p=>s.farbe[p]===s.am&&WOERTER[s.feld[p]].k!==null);
      return {art:'hinweis',kat:WOERTER[s.feld[l[ctx.rnd(l.length)]]].k,zahl:1,bonus:false};}
    return {art:'hinweis',kat:best?best.k:0,zahl:best?Math.min(4,best.gut):1,bonus:ctx.klasse&&ctx.rnd(3)===0};
  }
  /* Rater: kennt nur Wörter und Hinweis, nicht die Farben */
  const k=thema(s.hin),frei=freiTeile(s);
  let p=k===null?[]:frei.filter(p=>WOERTER[s.feld[p]].k===k);
  if(s.getippt>=s.hin.zahl||(!p.length&&s.getippt))return {art:'stop'};
  if(!p.length||(ctx.anfaenger&&ctx.rnd(3)===0))p=frei;
  return {art:'tipp',p:p[ctx.rnd(p.length)]};
}
function ende(s){
  if(!s.aus)return null;
  const grund=s.aus.grund==='dieb'?T.dieb:s.aus.grund==='aus'?T.aus:T.alle;
  if(s.coop)return {coop:true,gewonnen:s.aus.gewonnen,text:grund};
  const sieger=s.team.map((_,i)=>i).filter(i=>s.team[i]===s.aus.sieger);
  const text={};
  for(const l of L)text[l]=grund[l]+' '+T.gewinnt[l].split('{t}').join(TEAM[s.aus.sieger][l]);
  return {sieger,text};
}

const CSS=`.dw-stand{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:6px 0}
.dw-stand span{border-radius:10px;padding:6px 10px;font-weight:800;background:#19294f;border:3px solid transparent}
.dw-stand .dw-am{border-color:#ffd34d}
.dw-t0{background:#1f6fb8!important}.dw-t1{background:#c4501b!important}.dw-tn{background:#8a826f!important}.dw-td{background:#111!important}
.dw-feld{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px;direction:ltr}
.dw-k{position:relative;min-height:62px;border-radius:9px;border:3px solid #4a5d8f;background:#f4f1e8;color:#14264f;padding:2px 1px;font:700 13px/1.15 system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;overflow-wrap:anywhere;hyphens:auto;cursor:pointer;min-width:0}
.dw-k small{font-weight:400;font-size:10px;opacity:.75;max-width:100%}
.dw-k b{max-width:100%;font-weight:700}
.dw-k:disabled{cursor:default;opacity:1}
.dw-k.dw-s0{border-color:#1f6fb8;background:#cfe6fb}.dw-k.dw-s1{border-color:#c4501b;background:#ffdcc9}.dw-k.dw-sn{border-color:#8a826f}.dw-k.dw-sd{border-color:#000;background:#555;color:#fff}
.dw-k.dw-t0,.dw-k.dw-t1,.dw-k.dw-tn,.dw-k.dw-td{color:#fff;border-color:#fff8}
.dw-k i{font-style:normal;position:absolute;top:-3px;right:-1px;font-size:12px}
.dw-k.dw-sel{outline:4px solid #ffd34d;outline-offset:-1px}
.dw-box{background:#19294f;border-radius:14px;padding:12px;margin:10px 0;text-align:center}
.dw-hin{font-size:24px;font-weight:900;color:#ffd34d;overflow-wrap:anywhere}
.dw-hin small{display:block;font-size:14px;font-weight:400;color:#cdd6ee}
.dw-box input{width:100%}
.dw-chips{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:8px 0}
.dw-chips button{min-height:44px;min-width:44px;border-radius:10px;border:2px solid #4a5d8f;background:#e8edfb;color:#14264f;font:700 15px system-ui,sans-serif;padding:6px 10px;cursor:pointer}
.dw-chips button.dw-sel{background:#ffd34d;border-color:#ffd34d}
.dw-fehler{color:#ff9d94;font-weight:700}`;

function zeichne(el,s,api){
  if(document.getElementById&&!document.getElementById('dwStil')){const st=document.createElement('style');st.id='dwStil';st.textContent=CSS;document.head.appendChild(st);}
  const {t,esc,lokal}=api;
  /* An einem Gerät mit mehreren Menschen: Schlüssel verstecken, während geraten wird */
  const offenesGeraet=s.phase==='raten'&&!api.spieler.some(p=>p.cid)&&api.spieler.filter(p=>!p.bot).length>1;
  const binGeber=!s.aus&&s.geber.includes(api.ich)&&!offenesGeraet;
  const geben=api.darf&&s.phase==='hinweis',raten=api.darf&&s.phase==='raten';
  const de=w=>api.lang!=='de'&&w[api.lang]?`<small lang="de" dir="ltr">${esc(w.de)}</small>`:'';
  if(lokal.phase!==s.phase+s.am+s.getippt){lokal.phase=s.phase+s.am+s.getippt;lokal.sel=null;}
  /* Restzahl aus den aufgedeckten Karten (auch ohne Schlüssel bekannt) */
  const gesamt=s.coop?[8]:[9,8];
  const stand=s.coop?`<span class="dw-t0">🐦 ${esc(t(T.nochW,{t:t(TEAM[0]),n:gesamt[0]-s.farbe.filter((f,p)=>f===0&&s.auf[p]).length}))}</span><span>${esc(t(T.runden,{n:s.runden}))}</span>`
    :[0,1].map(k=>`<span class="dw-t${k} ${s.am===k&&!s.aus?'dw-am':''}">${ZEICHEN[k]} ${esc(t(T.nochW,{t:t(TEAM[k]),n:gesamt[k]-s.farbe.filter((f,p)=>f===k&&s.auf[p]).length}))}</span>`).join('');
  const feld=s.feld.map((w,p)=>{const x=WOERTER[w].w,f=s.farbe[p];
    const kl=s.auf[p]?'dw-t'+f:(f!==null&&(binGeber||s.aus)?'dw-s'+f:'');
    const z=f!==null&&(s.auf[p]||binGeber||s.aus)?`<i aria-hidden="true">${ZEICHEN[f]}</i>`:'';
    return `<button class="dw-k ${kl} ${lokal.sel===p?'dw-sel':''}" data-p="${p}" lang="${api.lang}" ${raten&&!s.auf[p]?'':'disabled'}>${z}<b dir="auto">${esc(t(x))}</b>${de(x)}</button>`;}).join('');
  const hintext=h=>h.kat!==null?esc(t(THEMEN[h.kat].name))+de(THEMEN[h.kat].name):'<bdi>'+esc(h.text)+'</bdi>';
  let unten='';
  if(s.hin&&(s.phase==='raten'||s.aus||!geben))unten+=`<div class="dw-box"><div>${ZEICHEN[s.hin.team]} ${esc(t(T.hinweis))}</div><div class="dw-hin">${hintext(s.hin)} · ${s.hin.zahl}</div>${s.phase==='raten'&&!s.aus?`<div>${esc(t(T.tipps,{n:s.rest}))}</div>${s.bonus?`<div>⭐ ${esc(t(T.bonus))}</div>`:''}`:''}</div>`;
  if(raten)unten=unten+`<p>${esc(t(T.duRaetst))}</p>${lokal.sel!=null?`<button class="kiBtn" id="dwAuf">${esc(t(T.auf,{w:t(WOERTER[s.feld[lokal.sel]].w)}))}</button>`:''}${s.getippt?`<button class="kiBtn kiHell" id="dwStop">${esc(t(T.stop))}</button>`:''}`;
  if(geben){
    const themen=[...new Set(s.feld.filter((w,p)=>!s.auf[p]).map(w=>WOERTER[w].k))].sort((a,b)=>a-b);
    unten=`<div class="dw-box"><p><b>${esc(t(T.duGibst))}</b></p><input id="dwText" type="text" maxlength="24" autocomplete="off" aria-label="${esc(t(T.ein))}" placeholder="${esc(t(T.ein))}" value="${esc(lokal.text||'')}">
    <p>${esc(t(T.thema))}</p><div class="dw-chips">${themen.map(k=>`<button data-kat="${k}" class="${lokal.kat===k?'dw-sel':''}">${esc(t(THEMEN[k].name))}</button>`).join('')}</div>
    <p>${esc(t(T.zahl))}</p><div class="dw-chips">${[1,2,3,4].map(z=>`<button data-zahl="${z}" class="${(lokal.zahl||2)===z?'dw-sel':''}">${z}</button>`).join('')}</div>
    <p class="dw-fehler" id="dwFehler" aria-live="polite"></p><button class="kiBtn" id="dwGeben">${esc(t(T.geben))}</button></div>`;
  }else if(!s.aus&&s.phase==='hinweis'&&api.ich>=0&&!binGeber&&s.team[api.ich]===s.am)unten+=`<p>${esc(t(T.rater))}</p>`;
  const legende=binGeber||s.aus?`<p style="text-align:center;font-size:13px">${s.coop?'':ZEICHEN[1]+' '+esc(t(TEAM[1]))+' · '}${ZEICHEN[0]} ${esc(t(TEAM[0]))} · 🛒 ${esc(t(T.kunde))} · 🥷 ${esc(t(T.diebName))}</p>`:'';
  const teams=s.coop?'':`<p style="text-align:center;font-size:13px">${[0,1].map(k=>ZEICHEN[k]+' '+s.team.map((x,i)=>i).filter(i=>s.team[i]===k).map(i=>(i===s.geber[k]?'🗣️ ':'')+esc(api.spieler[i].name)).join(', ')).join('<br>')}</p>`;
  el.innerHTML=`<div class="dw-stand">${stand}</div><div class="dw-feld">${feld}</div>${unten}${legende}${teams}`;
  el.querySelectorAll('.dw-k').forEach(b=>b.onclick=()=>{lokal.sel=+b.dataset.p;api.neu();});
  const g=id=>el.querySelector('#'+id);
  if(g('dwAuf'))g('dwAuf').onclick=()=>{const p=lokal.sel;lokal.sel=null;api.ton(s.farbe[p]===s.am?700:420,.2);api.send({art:'tipp',p});};
  if(g('dwStop'))g('dwStop').onclick=()=>api.send({art:'stop'});
  if(!geben)return;
  g('dwText').oninput=e=>{lokal.text=e.target.value;if(lokal.kat!=null){lokal.kat=null;el.querySelectorAll('[data-kat]').forEach(x=>x.classList.remove('dw-sel'));}};
  el.querySelectorAll('[data-kat]').forEach(b=>b.onclick=()=>{lokal.kat=+b.dataset.kat;lokal.text='';api.neu();});
  el.querySelectorAll('[data-zahl]').forEach(b=>b.onclick=()=>{lokal.zahl=+b.dataset.zahl;api.neu();});
  g('dwGeben').onclick=()=>{
    const a={art:'hinweis',zahl:lokal.zahl||2};
    if(lokal.kat!=null)a.kat=lokal.kat;
    else{a.text=(lokal.text||'').trim();if(!erlaubt(s,a.text)){g('dwFehler').textContent=t(T.schlecht);return;}}
    const los=()=>{lokal.text='';lokal.kat=null;api.send(a);};
    if(api.klasse)api.frage(ok=>{a.bonus=ok===true;los();});else los();
  };
}

Kiste.spiel({
 icon:'🕵️',
 name:W('Deckwort','Từ Mật','الكلمة السرية','Palabra Clave','Palavra-Chave','Таємне слово','Тайное слово','Gizli Kelime'),
 kurz:W('Zwei Teams suchen ihre Wörter. Ein Hinweis, eine Zahl, und Vorsicht vor dem Ladendieb!','Hai đội tìm từ của mình. Một gợi ý, một con số, coi chừng tên trộm!','فريقان يبحثان عن كلماتهما. تلميح ورقم، واحذروا لص المتجر!','Dos equipos buscan sus palabras. Una pista, un número, ¡y cuidado con el ladrón!','Duas equipas procuram as suas palavras. Uma pista, um número, e cuidado com o ladrão!','Дві команди шукають свої слова. Підказка, число, і стережіться крадія!','Две команды ищут свои слова. Подсказка, число, и берегитесь вора!','İki takım kelimelerini arıyor. Bir ipucu, bir sayı, hırsıza dikkat!'),
 regeln:W(
  '<li>25 Wörter liegen auf dem Tisch.</li><li>Pro Team gibt eine Person Hinweise. Nur sie sieht die Farben.</li><li>Hinweis: ein Wort und eine Zahl. So oft darf das Team tippen.</li><li>Richtig: weiter tippen. Falsch: die andere Seite ist dran.</li><li>Der Ladendieb beendet das Spiel sofort.</li><li>2 oder 3 Personen: alle zusammen, 8 Wörter mit 6 Hinweisen finden.</li><li>Fachfrage richtig: ein Versuch extra.</li>',
  '<li>Có 25 từ trên bàn.</li><li>Mỗi đội có một người đưa gợi ý. Chỉ người đó thấy màu.</li><li>Gợi ý: một từ và một số. Đội được đoán bấy nhiêu lần.</li><li>Đúng: đoán tiếp. Sai: đến lượt bên kia.</li><li>Trúng tên trộm: hết trò chơi ngay.</li><li>2 hoặc 3 người: chơi chung, tìm 8 từ với 6 gợi ý.</li><li>Trả lời đúng câu hỏi: thêm một lần đoán.</li>',
  '<li>هناك 25 كلمة على الطاولة.</li><li>في كل فريق شخص يعطي التلميحات، وهو وحده يرى الألوان.</li><li>التلميح: كلمة ورقم. بهذا العدد يخمّن الفريق.</li><li>صحيح: تابعوا. خطأ: دور الطرف الآخر.</li><li>لص المتجر ينهي اللعبة فوراً.</li><li>لاعبان أو ثلاثة: العبوا معاً وجدوا 8 كلمات بستة تلميحات.</li><li>إجابة صحيحة على السؤال: محاولة إضافية.</li>',
  '<li>Hay 25 palabras en la mesa.</li><li>En cada equipo una persona da las pistas. Solo ella ve los colores.</li><li>Pista: una palabra y un número. Esas veces puede probar el equipo.</li><li>Acierto: seguís. Fallo: le toca al otro lado.</li><li>El ladrón termina la partida enseguida.</li><li>2 o 3 personas: todos juntos, 8 palabras con 6 pistas.</li><li>Pregunta acertada: un intento extra.</li>',
  '<li>Há 25 palavras na mesa.</li><li>Em cada equipa uma pessoa dá as pistas. Só ela vê as cores.</li><li>Pista: uma palavra e um número. A equipa pode tentar esse número de vezes.</li><li>Certo: continuam. Errado: é a vez do outro lado.</li><li>O ladrão acaba o jogo logo.</li><li>2 ou 3 pessoas: todos juntos, 8 palavras com 6 pistas.</li><li>Pergunta certa: mais uma tentativa.</li>',
  '<li>На столі 25 слів.</li><li>У кожній команді одна людина дає підказки. Тільки вона бачить кольори.</li><li>Підказка: слово і число. Стільки разів команда може вгадувати.</li><li>Правильно: вгадуйте далі. Ні: хід іншої сторони.</li><li>Крадій одразу закінчує гру.</li><li>2 або 3 гравці: грайте разом, 8 слів за 6 підказок.</li><li>Правильна відповідь на запитання: ще одна спроба.</li>',
  '<li>На столе 25 слов.</li><li>В каждой команде один человек даёт подсказки. Только он видит цвета.</li><li>Подсказка: слово и число. Столько раз команда может угадывать.</li><li>Верно: угадывайте дальше. Нет: ходит другая сторона.</li><li>Вор сразу заканчивает игру.</li><li>2 или 3 игрока: играйте вместе, 8 слов за 6 подсказок.</li><li>Верный ответ на вопрос: ещё одна попытка.</li>',
  '<li>Masada 25 kelime var.</li><li>Her takımda bir kişi ipucu verir. Renkleri yalnız o görür.</li><li>İpucu: bir kelime ve bir sayı. Takım o kadar tahmin yapabilir.</li><li>Doğru: devam. Yanlış: sıra diğer tarafta.</li><li>Hırsız oyunu hemen bitirir.</li><li>2 ya da 3 kişi: birlikte oynayın, 6 ipucuyla 8 kelime bulun.</li><li>Soruyu doğru bilirsen: bir hak daha.</li>'),
 min:2,max:8,geheim:true,botPause:1600,
 stufen:true,start,dran,zug,sicht,bot,ende,zeichne
});
})();
