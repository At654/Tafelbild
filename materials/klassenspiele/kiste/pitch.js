/* Gründer-Bühne – Teams stellen ein Zufallsprodukt mit Merkmal, Vorteil, Nutzen und Preis vor, die anderen investieren Spielgeld. */
(function(){
"use strict";
const W=Kiste.W;
const L=z=>{const p=z.split('|');return W(p[0],p[1],p[2],p[3],p[4],p[5],p[6],p[7]);};

/* Je Produkt 8 Zeilen: Zeichen und Selbstkosten, Name, zweimal Merkmal / Vorteil / Nutzen (gehören zusammen).
   Reihenfolge der Sprachen: de|vi|ar|es|pt|uk|ru|tr */
const WAREN=`🥤 4
Leucht-Trinkflasche|Bình nước phát sáng|قارورة ماء مضيئة|Botella luminosa|Garrafa luminosa|Пляшка, що світиться|Светящаяся бутылка|Işıklı matara
eine Lampe im Deckel|có đèn ở nắp|مصباح في الغطاء|una lámpara en la tapa|uma luz na tampa|лампу в кришці|лампу в крышке|kapağında bir lamba
Die Flasche leuchtet im Dunkeln.|Bình phát sáng trong bóng tối.|القارورة تضيء في الظلام.|La botella brilla en la oscuridad.|A garrafa brilha no escuro.|Пляшка світиться в темряві.|Бутылка светится в темноте.|Matara karanlıkta parlar.
Sie finden sie nachts sofort.|Ban đêm bạn tìm thấy ngay.|تجدها فوراً في الليل.|La encuentra enseguida por la noche.|Encontra-a logo à noite.|Ви одразу знайдете її вночі.|Вы сразу найдёте её ночью.|Gece onu hemen bulursunuz.
eine doppelte Wand|có hai lớp vỏ|جدار مزدوج|una pared doble|uma parede dupla|подвійну стінку|двойную стенку|çift katlı bir duvar
Getränke bleiben lange kalt.|Đồ uống giữ lạnh lâu.|تبقى المشروبات باردة طويلاً.|Las bebidas siguen frías mucho tiempo.|As bebidas ficam frescas muito tempo.|Напої довго залишаються холодними.|Напитки долго остаются холодными.|İçecekler uzun süre soğuk kalır.
Sie haben auch am Nachmittag ein kühles Getränk.|Buổi chiều bạn vẫn có đồ uống mát.|لديك مشروب بارد حتى بعد الظهر.|Por la tarde aún tiene una bebida fresca.|À tarde ainda tem uma bebida fresca.|І по обіді у вас прохолодний напій.|И после обеда у вас прохладный напиток.|Öğleden sonra da serin içeceğiniz olur.
🎒 12
Lade-Rucksack|Ba lô sạc điện|حقيبة ظهر شاحنة|Mochila cargadora|Mochila carregadora|Рюкзак-зарядка|Рюкзак-зарядка|Şarjlı sırt çantası
ein Solarfeld außen|có tấm pin mặt trời bên ngoài|لوح شمسي من الخارج|un panel solar por fuera|um painel solar por fora|сонячну панель зовні|солнечную панель снаружи|dışında güneş paneli
Der Rucksack lädt mit Sonne.|Ba lô sạc bằng ánh nắng.|الحقيبة تشحن بالشمس.|La mochila carga con el sol.|A mochila carrega com o sol.|Рюкзак заряджається від сонця.|Рюкзак заряжается от солнца.|Çanta güneşle şarj eder.
Ihr Handy ist unterwegs nie leer.|Trên đường điện thoại không bị hết pin.|لا يفرغ هاتفك وأنت في الطريق.|Su móvil no se queda sin batería fuera de casa.|O seu telemóvel não fica sem bateria na rua.|Ваш телефон не розрядиться в дорозі.|Ваш телефон не разрядится в пути.|Yolda telefonunuzun şarjı bitmez.
breite, weiche Gurte|có quai rộng và êm|أحزمة عريضة وناعمة|correas anchas y blandas|alças largas e macias|широкі м’які лямки|широкие мягкие лямки|geniş, yumuşak askılar
Das Gewicht verteilt sich gut.|Sức nặng được chia đều.|يتوزع الوزن جيداً.|El peso se reparte bien.|O peso distribui-se bem.|Вага добре розподіляється.|Вес хорошо распределяется.|Ağırlık iyi dağılır.
Ihr Rücken tut nicht weh.|Lưng bạn không bị đau.|لا يؤلمك ظهرك.|No le duele la espalda.|As suas costas não doem.|Ваша спина не болить.|Ваша спина не болит.|Sırtınız ağrımaz.
☂️ 6
Sturm-Schirm|Ô chống bão|مظلة العواصف|Paraguas antitormenta|Guarda-chuva antitempestade|Штормова парасоля|Штормовой зонт|Fırtına şemsiyesi
starke, biegsame Streben|có nan chắc và dẻo|أضلاع قوية ومرنة|varillas fuertes y flexibles|varetas fortes e flexíveis|міцні гнучкі спиці|прочные гибкие спицы|sağlam, esnek teller
Der Schirm hält starken Wind aus.|Ô chịu được gió mạnh.|المظلة تتحمل الرياح القوية.|El paraguas aguanta viento fuerte.|O guarda-chuva aguenta vento forte.|Парасоля витримує сильний вітер.|Зонт выдерживает сильный ветер.|Şemsiye sert rüzgâra dayanır.
Sie bleiben auch bei Sturm trocken.|Trời bão bạn vẫn khô ráo.|تبقى جافاً حتى في العاصفة.|No se moja ni con tormenta.|Fica seco mesmo com temporal.|Ви залишитеся сухими навіть у шторм.|Вы останетесь сухими даже в шторм.|Fırtınada bile kuru kalırsınız.
eine Länge von nur 25 Zentimetern|chỉ dài 25 xăng-ti-mét|طول 25 سنتيمتراً فقط|solo 25 centímetros de largo|apenas 25 centímetros de comprimento|довжину лише 25 сантиметрів|длину всего 25 сантиметров|sadece 25 santimetre uzunluk
Er passt in jede Tasche.|Ô bỏ vừa mọi túi.|تتسع لها أي حقيبة.|Cabe en cualquier bolso.|Cabe em qualquer mala.|Вона вміститься в будь-яку сумку.|Он помещается в любую сумку.|Her çantaya sığar.
Sie haben ihn immer dabei.|Bạn luôn mang theo được.|تكون معك دائماً.|Siempre lo lleva consigo.|Tem-no sempre consigo.|Вона завжди з вами.|Он всегда с вами.|Her zaman yanınızda olur.
🧦 3
Socken-Wärmer|Tất giữ ấm|جوارب مدفِّئة|Calcetines calentitos|Meias quentinhas|Теплі шкарпетки|Тёплые носки|Isıtan çoraplar
viel weiche Wolle|có nhiều len mềm|كثير من الصوف الناعم|mucha lana suave|muita lã macia|багато м’якої вовни|много мягкой шерсти|bol yumuşak yün
Die Socken halten sehr warm.|Tất giữ rất ấm.|الجوارب تدفئ جيداً.|Los calcetines abrigan mucho.|As meias aquecem muito.|Шкарпетки дуже гріють.|Носки очень хорошо греют.|Çoraplar çok sıcak tutar.
Sie haben im Winter keine kalten Füße.|Mùa đông chân bạn không lạnh.|لا تبرد قدماك في الشتاء.|En invierno no tiene los pies fríos.|No inverno não tem os pés frios.|Узимку у вас не мерзнуть ноги.|Зимой у вас не мёрзнут ноги.|Kışın ayaklarınız üşümez.
eine verstärkte Ferse|có gót được gia cố|كعب مقوّى|el talón reforzado|o calcanhar reforçado|посилену п’яту|усиленную пятку|güçlendirilmiş topuk
Die Socken gehen nicht so schnell kaputt.|Tất lâu bị rách.|لا تتمزق الجوارب بسرعة.|Tardan mucho en romperse.|Não se estragam tão depressa.|Шкарпетки не так швидко рвуться.|Носки не так быстро рвутся.|Çoraplar çabuk yırtılmaz.
Sie müssen seltener neue kaufen und sparen Geld.|Bạn ít phải mua mới và tiết kiệm tiền.|تشتري جديدة أقل وتوفّر المال.|Compra menos y ahorra dinero.|Compra menos vezes e poupa dinheiro.|Ви рідше купуєте нові й заощаджуєте.|Вы реже покупаете новые и экономите.|Daha seyrek alır, para biriktirirsiniz.
🍱 5
Klick-Brotdose|Hộp cơm khóa cài|علبة طعام بقفل|Fiambrera clic|Lancheira clique|Ланч-бокс із клацанням|Ланч-бокс с защёлкой|Klipsli yemek kutusu
einen dichten Deckel|có nắp kín|غطاء محكم|una tapa hermética|uma tampa estanque|щільну кришку|плотную крышку|sızdırmaz bir kapak
Nichts läuft aus.|Không bị rò rỉ.|لا يتسرب شيء.|No se sale nada.|Nada verte.|Нічого не витікає.|Ничего не проливается.|Hiçbir şey akmaz.
Ihre Tasche bleibt sauber.|Túi của bạn luôn sạch.|تبقى حقيبتك نظيفة.|Su bolso sigue limpio.|A sua mala fica limpa.|Ваша сумка залишається чистою.|Ваша сумка остаётся чистой.|Çantanız temiz kalır.
drei getrennte Fächer|có ba ngăn riêng|ثلاثة أقسام منفصلة|tres compartimentos separados|três compartimentos separados|три окремі відділення|три отдельных отделения|üç ayrı bölme
Das Essen vermischt sich nicht.|Thức ăn không bị trộn lẫn.|لا يختلط الطعام.|La comida no se mezcla.|A comida não se mistura.|Їжа не змішується.|Еда не смешивается.|Yemekler karışmaz.
Ihr Mittagessen sieht auch später noch lecker aus.|Bữa trưa của bạn lúc sau vẫn ngon mắt.|يبقى غداؤك شهياً فيما بعد.|Su comida sigue apetecible más tarde.|O seu almoço continua apetitoso mais tarde.|Ваш обід і пізніше виглядає апетитно.|Ваш обед и позже выглядит аппетитно.|Öğle yemeğiniz sonra da iştah açıcı görünür.
👟 25
Blitz-Turnschuhe|Giày thể thao tia chớp|حذاء البرق الرياضي|Zapatillas relámpago|Sapatilhas relâmpago|Кросівки-блискавка|Кроссовки-молния|Şimşek spor ayakkabı
einen Klettverschluss|có khóa dán|شريط لاصق للإغلاق|cierre de velcro|fecho de velcro|застібку-липучку|застёжку-липучку|cırt cırtlı bağlantı
Man muss keine Schleife binden.|Không cần buộc dây.|لا حاجة إلى ربط الرباط.|No hay que atar cordones.|Não é preciso atar atacadores.|Не треба зав’язувати шнурки.|Не нужно завязывать шнурки.|Bağcık bağlamak gerekmez.
Sie sind morgens schneller fertig.|Buổi sáng bạn chuẩn bị nhanh hơn.|تجهز أسرع في الصباح.|Por la mañana está listo antes.|De manhã fica pronto mais depressa.|Зранку ви збираєтеся швидше.|Утром вы собираетесь быстрее.|Sabah daha çabuk hazır olursunuz.
eine Sohle mit Profil|có đế nhiều rãnh|نعل ذو نقوش|una suela con relieve|uma sola com relevo|рельєфну підошву|рельефную подошву|dişli bir taban
Die Schuhe rutschen weniger.|Giày ít bị trơn.|يقل انزلاق الحذاء.|Las zapatillas resbalan menos.|As sapatilhas escorregam menos.|Кросівки менше ковзають.|Кроссовки меньше скользят.|Ayakkabı daha az kayar.
Sie laufen auch bei Regen sicherer.|Trời mưa bạn đi vững hơn.|تمشي بأمان أكثر حتى في المطر.|Camina más seguro incluso con lluvia.|Anda mais seguro mesmo à chuva.|Ви ходите безпечніше навіть у дощ.|Вы ходите увереннее даже в дождь.|Yağmurda da daha güvenli yürürsünüz.
⏰ 7
Lauf-weg-Wecker|Đồng hồ báo thức biết chạy|منبّه هارب|Despertador fugitivo|Despertador fujão|Будильник-утікач|Убегающий будильник|Kaçan çalar saat
zwei kleine Räder|có hai bánh xe nhỏ|عجلتان صغيرتان|dos ruedas pequeñas|duas rodas pequenas|два маленькі колеса|два маленьких колеса|iki küçük tekerlek
Der Wecker fährt beim Klingeln weg.|Đồng hồ chạy đi khi reo.|المنبّه يبتعد عندما يرن.|El despertador se aleja al sonar.|O despertador foge quando toca.|Будильник тікає, коли дзвонить.|Будильник уезжает, когда звонит.|Saat çalarken kaçar.
Sie verschlafen nicht mehr.|Bạn không ngủ quên nữa.|لن تفوتك اليقظة بعد الآن.|Ya no se queda dormido.|Nunca mais adormece.|Ви більше не проспите.|Вы больше не проспите.|Artık uyuyakalmazsınız.
ein sanftes Licht|có ánh sáng dịu|ضوء هادئ|una luz suave|uma luz suave|м’яке світло|мягкий свет|yumuşak bir ışık
Es wird vor dem Klingeln langsam hell.|Trời sáng dần trước khi chuông reo.|يزداد الضوء تدريجياً قبل الرنين.|La luz sube poco a poco antes de sonar.|A luz aumenta devagar antes de tocar.|Перед дзвінком поволі світлішає.|Перед звонком постепенно светлеет.|Çalmadan önce ortam yavaşça aydınlanır.
Sie wachen entspannt auf.|Bạn thức dậy thoải mái.|تستيقظ بهدوء.|Se despierta relajado.|Acorda descansado.|Ви прокидаєтеся спокійно.|Вы просыпаетесь спокойно.|Rahat uyanırsınız.
🧢 8
Sonnen-Mütze|Mũ chống nắng|قبعة الشمس|Gorra para el sol|Boné de sol|Сонячна кепка|Солнечная кепка|Güneş şapkası
einen Stoff mit UV-Schutz|làm bằng vải chống tia UV|قماش يحمي من الأشعة فوق البنفسجية|tela con protección UV|tecido com proteção UV|тканину із захистом від УФ|ткань с защитой от УФ|UV korumalı kumaş
Weniger Sonnenstrahlen kommen auf die Haut.|Ít tia nắng tới da hơn.|تصل أشعة أقل إلى الجلد.|Llegan menos rayos a la piel.|Chegam menos raios à pele.|На шкіру потрапляє менше променів.|На кожу попадает меньше лучей.|Cilde daha az güneş ışını gelir.
Ihre Kopfhaut ist besser geschützt.|Da đầu bạn được bảo vệ tốt hơn.|تكون فروة رأسك محمية أفضل.|Su cuero cabelludo está más protegido.|O seu couro cabeludo fica mais protegido.|Шкіра голови краще захищена.|Кожа головы лучше защищена.|Saç deriniz daha iyi korunur.
ein Band zum Verstellen|có dây điều chỉnh|شريط لضبط المقاس|una cinta ajustable|uma fita ajustável|ремінець для регулювання|регулируемый ремешок|ayar bandı
Die Mütze passt zu jeder Kopfgröße.|Mũ vừa mọi cỡ đầu.|القبعة تناسب كل مقاس رأس.|La gorra sirve para cualquier cabeza.|O boné serve em qualquer cabeça.|Кепка підходить на будь-яку голову.|Кепка подходит на любую голову.|Şapka her başa uyar.
Sie können die Mütze auch in der Familie teilen.|Cả nhà có thể dùng chung mũ.|يمكن لأفراد العائلة تبادلها.|Puede compartirla en la familia.|Pode partilhá-lo em família.|Кепку можна носити по черзі всією родиною.|Кепку можно носить по очереди всей семьёй.|Şapkayı ailece kullanabilirsiniz.`.split('\n').reduce((l,z,i)=>{const k=i%8;
  if(k===0){const p=z.split(' ');l.push({z:p[0],k:+p[1],c:[{},{}]});}
  else if(k===1)l[l.length-1].n=L(z);
  else l[l.length-1].c[k<5?0:1]['mvu'[(k-2)%3]]=L(z);
  return l;},[]);
/* Preise zur Wahl: unter den Selbstkosten, mittel, sehr hoch */
const preise=p=>{const k=WAREN[p].k;return[k-1,k*2,k*5];};

const U={
 runde:L('Runde {a} von {b}|Vòng {a}/{b}|الجولة {a} من {b}|Ronda {a} de {b}|Ronda {a} de {b}|Раунд {a} з {b}|Раунд {a} из {b}|Tur {a}/{b}'),
 ware:L('Euer Produkt:|Sản phẩm của đội:|منتجكم:|Vuestro producto:|O vosso produto:|Ваш товар:|Ваш товар:|Ürününüz:'),
 bauen:L('Baut eure Vorstellung. Wählt in jedem Feld eine Karte.|Chuẩn bị phần giới thiệu. Mỗi ô chọn một thẻ.|حضّروا عرضكم. اختاروا بطاقة في كل خانة.|Preparad la presentación. Elegid una tarjeta en cada campo.|Preparem a apresentação. Escolham um cartão em cada campo.|Складіть презентацію. Оберіть картку в кожному полі.|Составьте презентацию. Выберите карту в каждом поле.|Sunumunuzu hazırlayın. Her alanda bir kart seçin.'),
 a1:L('Unser Produkt hat …|Sản phẩm của chúng tôi …|منتجنا فيه …|Nuestro producto tiene …|O nosso produto tem …|Наш товар має …|У нашего товара есть …|Ürünümüzde … var'),
 a2:L('Das bedeutet: …|Nghĩa là: …|وهذا يعني: …|Eso significa: …|Isso significa: …|Це означає: …|Это значит: …|Bunun anlamı: …'),
 a3:L('Für Sie heißt das: …|Với quý khách, điều đó là: …|وبالنسبة لك: …|Para usted esto significa: …|Para si isto significa: …|Для вас це означає: …|Для вас это значит: …|Sizin için anlamı: …'),
 a4:L('Es kostet nur … Euro.|Giá chỉ … euro.|ثمنه … يورو فقط.|Cuesta solo … euros.|Custa apenas … euros.|Коштує лише … євро.|Стоит всего … евро.|Sadece … avro.'),
 kosten:L('Der Laden zahlt selbst {x} € für jedes Stück (Einkauf und alle Kosten).|Cửa hàng tốn {x} € cho mỗi cái (tiền nhập và mọi chi phí).|كل قطعة تكلّف المحل {x} € (الشراء وكل التكاليف).|A la tienda cada unidad le cuesta {x} € (compra y todos los gastos).|Cada unidade custa à loja {x} € (compra e todos os custos).|Кожна штука коштує магазину {x} € (закупівля й усі витрати).|Каждая штука обходится магазину в {x} € (закупка и все расходы).|Her ürün mağazaya {x} € mal oluyor (alış ve tüm giderler).'),
 eigen:L('Eigener Satz (wenn ihr wollt)|Câu của riêng bạn (nếu muốn)|جملة من عندكم (إن أردتم)|Frase propia (si queréis)|Frase própria (se quiserem)|Власне речення (за бажанням)|Своё предложение (по желанию)|Kendi cümleniz (isterseniz)'),
 fertig:L('Vorstellung ist fertig ✔|Đã chuẩn bị xong ✔|العرض جاهز ✔|Presentación lista ✔|Apresentação pronta ✔|Презентація готова ✔|Презентация готова ✔|Sunum hazır ✔'),
 warten:L('Die anderen Teams bereiten noch vor …|Các đội khác đang chuẩn bị …|الفرق الأخرى ما زالت تحضّر …|Los otros equipos aún preparan …|As outras equipas ainda preparam …|Інші команди ще готуються …|Другие команды ещё готовятся …|Diğer takımlar hâlâ hazırlanıyor …'),
 buehne:L('🎤 Auf der Bühne: {n}|🎤 Trên sân khấu: {n}|🎤 على المسرح: {n}|🎤 En el escenario: {n}|🎤 No palco: {n}|🎤 На сцені: {n}|🎤 На сцене: {n}|🎤 Sahnede: {n}'),
 lies:L('Lest die Sätze laut auf Deutsch vor.|Hãy đọc to các câu bằng tiếng Đức.|اقرؤوا الجمل بصوت عالٍ بالألمانية.|Leed las frases en voz alta en alemán.|Leiam as frases em voz alta em alemão.|Прочитайте речення вголос німецькою.|Прочитайте предложения вслух по-немецки.|Cümleleri Almanca yüksek sesle okuyun.'),
 vorbei:L('Fertig vorgestellt 👏|Đã giới thiệu xong 👏|انتهى العرض 👏|Presentación terminada 👏|Apresentação feita 👏|Виступ закінчено 👏|Выступление окончено 👏|Sunum bitti 👏'),
 invest:L('Du hast 100 € Spielgeld. In welches Team investierst du? Nicht ins eigene Team.|Bạn có 100 € tiền chơi. Bạn đầu tư vào đội nào? Không được đầu tư vào đội mình.|لديك 100 € من مال اللعب. في أي فريق تستثمر؟ ليس في فريقك.|Tienes 100 € de juguete. ¿En qué equipo inviertes? En el tuyo no.|Tens 100 € a fingir. Em que equipa investes? Na tua não.|У тебе 100 € ігрових грошей. У яку команду вкладеш? Не у свою.|У тебя 100 € игровых денег. В какую команду вложишь? Не в свою.|100 € oyun paran var. Hangi takıma yatırırsın? Kendi takımına olmaz.'),
 rest:L('Noch übrig: {x} €|Còn lại: {x} €|المتبقي: {x} €|Quedan: {x} €|Restam: {x} €|Залишилось: {x} €|Осталось: {x} €|Kalan: {x} €'),
 investieren:L('Investieren 💶|Đầu tư 💶|استثمر 💶|Invertir 💶|Investir 💶|Вкласти 💶|Вложить 💶|Yatır 💶'),
 warteInv:L('Die anderen investieren noch …|Các đội khác đang đầu tư …|الآخرون ما زالوا يستثمرون …|Los demás aún invierten …|Os outros ainda investem …|Інші ще вкладають …|Остальные ещё вкладывают …|Diğerleri hâlâ yatırım yapıyor …'),
 ergebnis:L('Ergebnis der Runde|Kết quả vòng này|نتيجة الجولة|Resultado de la ronda|Resultado da ronda|Підсумок раунду|Итог раунда|Tur sonucu'),
 inv:L('Investiert|Được đầu tư|استثمارات|Inversión|Investimento|Інвестиції|Инвестиции|Yatırım'),
 mv:L('Vorteil passt zum Merkmal|Ưu điểm khớp với đặc điểm|الميزة تناسب الخاصية|La ventaja va con la característica|A vantagem combina com a característica|Перевага відповідає властивості|Преимущество соответствует признаку|Avantaj özelliğe uyuyor'),
 vn:L('Nutzen passt|Lợi ích khớp|المنفعة مناسبة|El beneficio encaja|O benefício encaixa|Користь відповідає|Выгода соответствует|Fayda uyuyor'),
 pr:L('Preis deckt die Kosten|Giá đủ bù chi phí|السعر يغطي التكاليف|El precio cubre los costes|O preço cobre os custos|Ціна покриває витрати|Цена покрывает расходы|Fiyat maliyeti karşılıyor'),
 richtig:L('So passt es zusammen:|Ghép đúng là:|هكذا تتناسب:|Así encaja:|Assim combina:|Так правильно:|Так правильно:|Doğrusu şöyle:'),
 fachbtn:L('🎓 Fachfrage: richtig = +10 € für euer Team|🎓 Câu hỏi: đúng = +10 € cho đội|🎓 سؤال: الإجابة الصحيحة = +10 € لفريقكم|🎓 Pregunta: acierto = +10 € para el equipo|🎓 Pergunta: certa = +10 € para a equipa|🎓 Запитання: правильно = +10 € команді|🎓 Вопрос: верно = +10 € команде|🎓 Soru: doğru = takıma +10 €'),
 fach:L('Fachfrage|Câu hỏi chuyên môn|سؤال التخصص|Pregunta de la materia|Pergunta da matéria|Фахове запитання|Вопрос по теме|Meslek sorusu'),
 weiter:L('Weiter ➜|Tiếp ➜|متابعة ➜|Seguir ➜|Continuar ➜|Далі ➜|Дальше ➜|Devam ➜'),
 ende:L('Das meiste Spielgeld gewinnt.|Đội có nhiều tiền chơi nhất thắng.|الفوز لصاحب أكبر مبلغ.|Gana quien tenga más dinero.|Ganha quem tiver mais dinheiro.|Перемагає той, у кого найбільше грошей.|Побеждает тот, у кого больше денег.|En çok parayı toplayan kazanır.'),
};

const css=document.createElement('style');
css.textContent=`.gb-kopf{display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;font-weight:700}
.gb-stand{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}
.gb-stand span{background:#19294f;border-radius:10px;padding:5px 10px;font-weight:700}
.gb-box{background:#19294f;border-radius:16px;padding:12px;margin:10px 0;overflow-wrap:anywhere}
.gb-box h3{margin:4px 0 8px}
.gb-ware{text-align:center;font-size:23px;font-weight:800;color:#ffd34d}.gb-ware i{display:block;font-style:normal;font-size:56px}
.gb-ware small,.gb-wahl small,.gb-satz small,.gb-titel small{display:block;font-size:13px;font-weight:400;opacity:.75}
.gb-titel{font-weight:800;margin:12px 0 4px}
.gb-wahl{display:block;width:100%;min-height:48px;margin:6px 0;padding:8px 10px;border:3px solid transparent;border-radius:12px;background:#fff;color:#14264f;font:700 16px system-ui,sans-serif;text-align:start;cursor:pointer}
.gb-wahl.gb-an{border-color:#ffd34d;background:#fff3c4}
.gb-preise{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.gb-preise .gb-wahl{text-align:center;font-size:20px}
.gb-satz{margin:8px 0;font-size:19px;font-weight:700}.gb-satz em{font-style:normal;color:#ffd34d}
.gb-inv{display:grid;grid-template-columns:1fr auto auto auto;gap:8px;align-items:center}
.gb-inv button{min-width:48px;min-height:48px;border:0;border-radius:12px;background:#ffd34d;color:#14264f;font:800 24px system-ui,sans-serif;cursor:pointer}
.gb-inv button:disabled{opacity:.4;cursor:default}.gb-inv b{min-width:56px;text-align:center}
.gb-box input{width:100%}`;
document.head.appendChild(css);

const zahl=x=>Number.isInteger(x);
const inBereich=(x,n)=>zahl(x)&&x>=0&&x<n;
const erster=s=>{const i=s.bots.indexOf(false);return i<0?0:i;};
function neueRunde(s,ctx){
  s.phase='bauen';s.vor=0;
  let frei=WAREN.map((_,i)=>i).filter(i=>!s.benutzt.includes(i));
  if(frei.length<s.n){s.benutzt=[];frei=WAREN.map((_,i)=>i);}
  const l=ctx.misch(frei).slice(0,s.n);s.benutzt.push(...l);
  s.teams=l.map(p=>{
    /* zur Wahl: beide passenden Sätze des Produkts und ein fremder */
    const fremd=()=>{const a=WAREN.map((_,i)=>i).filter(i=>i!==p);return[a[ctx.rnd(a.length)],ctx.rnd(2)];};
    return{p,mf:ctx.misch([0,1]),v:ctx.misch([[p,0],[p,1],fremd()]),u:ctx.misch([[p,0],[p,1],fremd()]),pf:ctx.misch([0,1,2]),wahl:null,inv:null,fach:0,gefragt:false};
  });
}
function wertung(s,i){
  const c=s.teams[i],w=c.wahl,gleich=(a,m)=>a[0]===c.p&&a[1]===m;
  const inv=s.teams.reduce((g,x)=>g+(x.inv?x.inv[i]:0),0);
  const mv=gleich(c.v[w.v],w.m),vn=gleich(c.u[w.u],w.m),pr=preise(c.p)[w.pr]>WAREN[c.p].k;
  return{inv,mv,vn,pr,fach:c.fach,summe:inv+(mv?10:0)+(vn?10:0)+(pr?10:0)+c.fach};
}

Kiste.spiel({
 icon:'🎤',
 name:L('Gründer-Bühne|Sân khấu khởi nghiệp|منصة المؤسسين|Escenario emprendedor|Palco dos empreendedores|Сцена засновників|Сцена основателей|Girişimci sahnesi'),
 kurz:L('Teams stellen ein Zufallsprodukt vor: Merkmal, Vorteil, Nutzen und Preis. Die anderen investieren Spielgeld.|Các đội giới thiệu một sản phẩm ngẫu nhiên: đặc điểm, ưu điểm, lợi ích và giá. Đội khác đầu tư tiền chơi.|تعرض الفرق منتجاً عشوائياً: الخاصية والميزة والمنفعة والسعر. ويستثمر الآخرون مال اللعب.|Los equipos presentan un producto al azar: característica, ventaja, beneficio y precio. Los demás invierten dinero de juguete.|As equipas apresentam um produto ao acaso: característica, vantagem, benefício e preço. Os outros investem dinheiro a fingir.|Команди представляють випадковий товар: властивість, перевагу, користь і ціну. Інші вкладають ігрові гроші.|Команды представляют случайный товар: признак, преимущество, выгоду и цену. Остальные вкладывают игровые деньги.|Takımlar rastgele bir ürünü tanıtır: özellik, avantaj, fayda ve fiyat. Diğerleri oyun parası yatırır.'),
 regeln:W('<li>Jedes Team bekommt ein Produkt.</li><li>Wählt: Merkmal (Was hat die Ware?), Vorteil (Was kann sie dadurch?), Nutzen (Was bringt das der Kundin oder dem Kunden?) und den Preis.</li><li>Dann liest jedes Team seine Sätze laut vor.</li><li>Danach hat jedes Team 100 € Spielgeld. Ihr investiert in andere Teams, nie ins eigene.</li><li>Extra: je 10 € für passenden Vorteil, passenden Nutzen und einen Preis, der die Kosten deckt.</li><li>Das meiste Geld gewinnt.</li>',
 '<li>Mỗi đội nhận một sản phẩm.</li><li>Chọn: đặc điểm (Merkmal: hàng có gì?), ưu điểm (Vorteil: nhờ đó làm được gì?), lợi ích (Nutzen: khách được gì?) và giá.</li><li>Sau đó mỗi đội đọc to các câu của mình.</li><li>Rồi mỗi đội có 100 € tiền chơi. Đầu tư vào đội khác, không vào đội mình.</li><li>Thưởng: thêm 10 € cho ưu điểm đúng, lợi ích đúng và giá đủ bù chi phí.</li><li>Nhiều tiền nhất thắng.</li>',
 '<li>يحصل كل فريق على منتج.</li><li>اختاروا: الخاصية (Merkmal: ماذا في السلعة؟)، الميزة (Vorteil: ماذا تستطيع بفضلها؟)، المنفعة (Nutzen: ماذا يستفيد الزبون؟) والسعر.</li><li>ثم يقرأ كل فريق جمله بصوت عالٍ.</li><li>بعدها لكل فريق 100 € من مال اللعب. استثمروا في الفرق الأخرى، وليس في فريقكم أبداً.</li><li>إضافة: 10 € لكل من الميزة الصحيحة والمنفعة الصحيحة وسعر يغطي التكاليف.</li><li>صاحب أكبر مبلغ يفوز.</li>',
 '<li>Cada equipo recibe un producto.</li><li>Elegid: característica (Merkmal: ¿qué tiene?), ventaja (Vorteil: ¿qué puede gracias a eso?), beneficio (Nutzen: ¿qué gana el cliente?) y precio.</li><li>Después cada equipo lee sus frases en voz alta.</li><li>Luego cada equipo tiene 100 € de juguete. Invertid en otros equipos, nunca en el vuestro.</li><li>Extra: 10 € por la ventaja correcta, el beneficio correcto y un precio que cubra los costes.</li><li>Gana quien más dinero tenga.</li>',
 '<li>Cada equipa recebe um produto.</li><li>Escolham: característica (Merkmal: o que tem?), vantagem (Vorteil: o que consegue fazer assim?), benefício (Nutzen: o que ganha o cliente?) e preço.</li><li>Depois cada equipa lê as frases em voz alta.</li><li>Em seguida cada equipa tem 100 € a fingir. Invistam noutras equipas, nunca na vossa.</li><li>Extra: 10 € pela vantagem certa, pelo benefício certo e por um preço que cubra os custos.</li><li>Ganha quem tiver mais dinheiro.</li>',
 '<li>Кожна команда отримує товар.</li><li>Оберіть: властивість (Merkmal: що є в товарі?), перевагу (Vorteil: що він завдяки цьому вміє?), користь (Nutzen: що це дає покупцеві?) і ціну.</li><li>Потім кожна команда читає свої речення вголос.</li><li>Далі в кожної команди 100 € ігрових грошей. Вкладайте в інші команди, ніколи у свою.</li><li>Бонус: по 10 € за правильну перевагу, правильну користь і ціну, що покриває витрати.</li><li>Перемагає той, у кого найбільше грошей.</li>',
 '<li>Каждая команда получает товар.</li><li>Выберите: признак (Merkmal: что есть у товара?), преимущество (Vorteil: что он благодаря этому умеет?), выгоду (Nutzen: что это даёт покупателю?) и цену.</li><li>Затем каждая команда читает свои предложения вслух.</li><li>Потом у каждой команды 100 € игровых денег. Вкладывайте в другие команды, никогда в свою.</li><li>Бонус: по 10 € за верное преимущество, верную выгоду и цену, покрывающую расходы.</li><li>Побеждает тот, у кого больше денег.</li>',
 '<li>Her takım bir ürün alır.</li><li>Seçin: özellik (Merkmal: üründe ne var?), avantaj (Vorteil: bununla ne yapabilir?), fayda (Nutzen: müşteriye ne kazandırır?) ve fiyat.</li><li>Sonra her takım cümlelerini yüksek sesle okur.</li><li>Ardından her takımın 100 € oyun parası olur. Başka takımlara yatırın, kendinize asla.</li><li>Ek: doğru avantaj, doğru fayda ve maliyeti karşılayan fiyat için 10’ar €.</li><li>En çok parayı toplayan kazanır.</li>'),
 min:2,max:6,geheim:false,botPause:1600,
 start(n,ctx){
  const s={n,bots:ctx.spieler.map(p=>!!p.bot),r:0,runden:n<=3?2:1,geld:Array(n).fill(0),benutzt:[],teams:[],phase:'',vor:0};
  neueRunde(s,ctx);return s;
 },
 dran(s){
  const offen=k=>s.teams.map((c,i)=>c[k]?-1:i).filter(i=>i>=0);
  if(s.phase==='bauen')return offen('wahl');
  if(s.phase==='buehne')return[s.vor];
  if(s.phase==='invest')return offen('inv');
  return s.phase==='ergebnis'?[erster(s)]:[];
 },
 zug(s,i,a,ctx){
  if(!a||!this.dran(s).includes(i))return false;
  const c=s.teams[i];
  if(s.phase==='bauen'){
   if(a.a==='fach'){if(!ctx.klasse||c.gefragt)return false;c.gefragt=true;c.fach=a.ok===true?10:0;return true;}
   if(a.a!=='bau'||!inBereich(a.m,2)||!inBereich(a.v,3)||!inBereich(a.u,3)||!inBereich(a.pr,3))return false;
   c.wahl={m:a.m,v:a.v,u:a.u,pr:a.pr,satz:String(a.satz||'').slice(0,120)};
   if(!this.dran(s).length){s.phase='buehne';s.vor=0;}
   return true;
  }
  if(s.phase==='buehne'){
   if(a.a!=='fertig')return false;
   if(s.vor+1<s.n)s.vor++;else s.phase='invest';
   return true;
  }
  if(s.phase==='invest'){
   const g=a.g;
   if(a.a!=='invest'||!Array.isArray(g)||g.length!==s.n||!g.every(x=>zahl(x)&&x>=0&&x<=100&&x%10===0)||g[i]!==0||g.reduce((x,y)=>x+y,0)>100)return false;
   c.inv=g.slice();
   if(!this.dran(s).length){s.teams.forEach((_,k)=>s.geld[k]+=wertung(s,k).summe);s.phase='ergebnis';}
   return true;
  }
  if(a.a!=='weiter')return false;
  s.r++;if(s.r<s.runden)neueRunde(s,ctx);else s.phase='fertig';
  return true;
 },
 sicht(s,i){
  const c=JSON.parse(JSON.stringify(s));
  c.teams.forEach((x,k)=>{
   if(k===i)return;
   if(c.phase==='bauen'&&x.wahl)x.wahl={m:0,v:0,u:0,pr:0,satz:''};
   if(c.phase==='invest'&&x.inv)x.inv=x.inv.map(()=>0);
  });
  return c;
 },
 bot(s,i,ctx){
  if(s.phase==='bauen'){
   const c=s.teams[i],m=ctx.rnd(2);
   const nimm=l=>ctx.rnd(100)<60?l.findIndex(a=>a[0]===c.p&&a[1]===m):ctx.rnd(3);
   return{a:'bau',m,v:nimm(c.v),u:nimm(c.u),pr:ctx.rnd(100)<70?1:ctx.rnd(3),satz:''};
  }
  if(s.phase==='buehne')return{a:'fertig'};
  if(s.phase==='invest'){
   const g=Array(s.n).fill(0),andere=g.map((_,k)=>k).filter(k=>k!==i);
   for(let k=ctx.rnd(5)+5;k>0;k--)g[andere[ctx.rnd(andere.length)]]+=10;
   return{a:'invest',g};
  }
  return{a:'weiter'};
 },
 ende(s){
  if(s.phase!=='fertig')return null;
  const m=Math.max(...s.geld);
  return{sieger:s.geld.map((g,i)=>g===m?i:-1).filter(i=>i>=0),text:U.ende};
 },
 zeichne(el,s,api){
  const t=api.t,esc=api.esc,ich=api.ich;
  const name=i=>(api.spieler[i]||{}).name||'';
  const klein=o=>api.lang!=='de'&&o[api.lang]?'<small lang="de" dir="ltr">'+esc(o.de)+'</small>':'';
  const zwei=o=>esc(t(o))+klein(o);
  const ware=p=>`<div class="gb-ware"><i aria-hidden="true">${WAREN[p].z}</i>${zwei(WAREN[p].n)}</div>`;
  const stand=`<div class="gb-stand">${s.geld.map((g,i)=>`<span dir="ltr"><bdi>${esc(name(i))}</bdi>: ${g} €</span>`).join('')}</div>`;
  /* Vorstellung: Deutsch groß (wird vorgelesen), Übersetzung klein darunter */
  const satz=(anfang,o)=>`<p class="gb-satz"><span lang="de" dir="ltr" style="display:block">${esc(anfang.de.replace(/\s*…\.?$/,''))} <em>${esc(o.de)}</em></span>${api.lang!=='de'&&o[api.lang]?`<small>${esc(t(anfang).replace('…',()=>t(o).replace(/\.$/,'')))}</small>`:''}</p>`;
  const karte=i=>{
   const c=s.teams[i],w=c.wahl,v=c.v[w.v],u=c.u[w.u],preis=preise(c.p)[w.pr];
   return ware(c.p)+satz(U.a1,WAREN[c.p].c[w.m].m)+satz(U.a2,WAREN[v[0]].c[v[1]].v)+satz(U.a3,WAREN[u[0]].c[u[1]].u)
    +`<p class="gb-satz"><span lang="de" dir="ltr" style="display:block">Es kostet nur <em>${preis}</em> Euro.</span>${api.lang!=='de'?`<small>${esc(t(U.a4).replace('…',preis))}</small>`:''}</p>`
    +(w.satz?`<p class="gb-satz"><bdi>${esc(w.satz)}</bdi></p>`:'');
  };
  if(api.ende){el.innerHTML=stand;return;}
  const fe=api.lokal.fach;
  if(fe&&api.darf){delete api.lokal.fach;if(fe.r===s.r&&fe.ich===ich&&s.phase==='bauen'&&!s.teams[ich].gefragt){api.send({a:'fach',ok:fe.ok});return;}}
  let h=`<div class="gb-kopf"><span>${esc(t(U.runde,{a:s.r+1,b:s.runden}))}</span></div>${stand}`;
  if(s.phase==='bauen'){
   if(!api.darf){el.innerHTML=h+`<p class="kiHinweis">${esc(t(U.warten))}</p>`;return;}
   const c=s.teams[ich],W0=WAREN[c.p],key='b'+s.r+'_'+ich,w=api.lokal[key]||(api.lokal[key]={satz:''});
   const wahl=(feld,k,inhalt)=>`<button class="gb-wahl ${w[feld]===k?'gb-an':''}" data-f="${feld}" data-k="${k}" aria-pressed="${w[feld]===k}">${inhalt}</button>`;
   const titel=(n,wort,anfang)=>`<p class="gb-titel">${n}. <span lang="de" dir="ltr">${wort}</span>: ${zwei(anfang)}</p>`;
   h+=`<p><b>${esc(t(U.ware))}</b></p>${ware(c.p)}<p>${esc(t(U.bauen))}</p><div class="gb-box">`
    +titel(1,'Merkmal',U.a1)+c.mf.map(m=>wahl('m',m,zwei(W0.c[m].m))).join('')
    +titel(2,'Vorteil',U.a2)+c.v.map((a,k)=>wahl('v',k,zwei(WAREN[a[0]].c[a[1]].v))).join('')
    +titel(3,'Nutzen',U.a3)+c.u.map((a,k)=>wahl('u',k,zwei(WAREN[a[0]].c[a[1]].u))).join('')
    +titel(4,'Preis',U.a4)+`<p>${esc(t(U.kosten,{x:W0.k}))}</p><div class="gb-preise" dir="ltr">${c.pf.map(k=>wahl('pr',k,preise(c.p)[k]+' €')).join('')}</div>`
    +`<p class="gb-titel">${esc(t(U.eigen))}</p><input type="text" maxlength="120" value="${esc(w.satz)}" aria-label="${esc(t(U.eigen))}" autocomplete="off"></div>`;
   if(api.klasse&&!c.gefragt&&Kiste._S&&Kiste._S.thema)h+=`<button class="kiBtn kiHell" data-fach>${esc(t(U.fachbtn))}</button>`;
   const voll=['m','v','u','pr'].every(f=>w[f]!==undefined);
   h+=`<button class="kiBtn" data-fertig ${voll?'':'disabled'}>${esc(t(U.fertig))}</button>`;
   el.innerHTML=h;
   el.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{w[b.dataset.f]=+b.dataset.k;api.ton(520,.1);api.neu();});
   el.querySelector('input').oninput=e=>{w.satz=e.target.value;};
   el.querySelector('[data-fertig]').onclick=()=>api.send({a:'bau',m:w.m,v:w.v,u:w.u,pr:w.pr,satz:w.satz});
   el.querySelectorAll('[data-fach]').forEach(b=>b.onclick=()=>api.frage(ok=>{if(ok!==null){api.lokal.fach={r:s.r,ich,ok};api.neu();}}));
   return;
  }
  if(s.phase==='buehne'){
   h+=`<h2>${esc(t(U.buehne,{n:name(s.vor)}))}</h2>${api.darf?`<p>${esc(t(U.lies))}</p>`:''}<div class="gb-box">${karte(s.vor)}</div>${api.darf?`<button class="kiBtn" data-vorbei>${esc(t(U.vorbei))}</button>`:''}`;
   el.innerHTML=h;
   el.querySelectorAll('[data-vorbei]').forEach(b=>b.onclick=()=>api.send({a:'fertig'}));return;
  }
  if(s.phase==='invest'){
   if(api.darf){
    const key='g'+s.r+'_'+ich,g=api.lokal[key]||(api.lokal[key]=Array(s.n).fill(0)),rest=100-g.reduce((x,y)=>x+y,0);
    h+=`<p><b>${esc(t(U.invest))}</b></p><p class="kiHinweis">${esc(t(U.rest,{x:rest}))}</p>`+s.teams.map((c,i)=>i===ich?'':
     `<div class="gb-box"><h3>${esc(name(i))}</h3>${karte(i)}<div class="gb-inv" dir="ltr"><span></span><button data-i="${i}" data-d="-10" aria-label="− ${esc(name(i))}" ${g[i]?'':'disabled'}>−</button><b>${g[i]} €</b><button data-i="${i}" data-d="10" aria-label="+ ${esc(name(i))}" ${rest?'':'disabled'}>+</button></div></div>`).join('')
     +`<button class="kiBtn" data-inv>${esc(t(U.investieren))} (${100-rest} €)</button>`;
    el.innerHTML=h;
    el.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{g[+b.dataset.i]+=+b.dataset.d;api.ton(520,.1);api.neu();});
    el.querySelector('[data-inv]').onclick=()=>api.send({a:'invest',g});
   }else el.innerHTML=h+`<p class="kiHinweis">${esc(t(U.warteInv))}</p>`+s.teams.map((c,i)=>`<div class="gb-box"><h3>${esc(name(i))}</h3>${karte(i)}</div>`).join('');
   return;
  }
  const ja=b=>b?'✅ +10 €':'❌';
  h+=`<h2>${esc(t(U.ergebnis))}</h2>`+s.teams.map((c,i)=>{
   const w=wertung(s,i),r=WAREN[c.p].c[c.wahl.m];
   return`<div class="gb-box"><h3>${WAREN[c.p].z} ${esc(name(i))}: +${w.summe} €</h3><div>💶 ${esc(t(U.inv))}: ${w.inv} €</div><div>${ja(w.mv)} ${esc(t(U.mv))}</div><div>${ja(w.vn)} ${esc(t(U.vn))}</div><div>${ja(w.pr)} ${esc(t(U.pr))}</div>${w.fach?`<div>🎓 ${esc(t(U.fach))}: +${w.fach} €</div>`:''}
    ${w.mv&&w.vn?'':`<p><b>${esc(t(U.richtig))}</b></p><p class="gb-satz">${zwei(r.m)}</p><p class="gb-satz">→ ${zwei(r.v)}</p><p class="gb-satz">→ ${zwei(r.u)}</p>`}</div>`;
  }).join('')+(api.darf?`<button class="kiBtn" data-weiter>${esc(t(U.weiter))}</button>`:'');
  el.innerHTML=h;
  el.querySelectorAll('[data-weiter]').forEach(b=>b.onclick=()=>api.send({a:'weiter'}));
 },
});
})();
