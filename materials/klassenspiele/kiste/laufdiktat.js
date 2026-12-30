/* Merken und Flitzen: deutschen Fachsatz kurz ansehen, merken, aus dem Kopf schreiben (oder Wortkacheln ordnen). */
(function(){
"use strict";
const W=Kiste.W;
const SPR=['de','vi','ar','es','pt','uk','ru','tr'];
/* Zeile: de|vi|ar|es|pt|uk|ru|tr */
const DATEN={
LF1:`Der Einzelhandel verkauft Waren an die Endverbraucher.|Bán lẻ bán hàng cho người tiêu dùng cuối cùng.|تجارة التجزئة تبيع السلع للمستهلك النهائي.|El comercio minorista vende mercancías al consumidor final.|O comércio a retalho vende mercadorias ao consumidor final.|Роздрібна торгівля продає товари кінцевим споживачам.|Розничная торговля продаёт товары конечным потребителям.|Perakende ticaret malları son tüketiciye satar.
Das Sortiment ist alles, was ein Geschäft anbietet.|Danh mục hàng là tất cả những gì cửa hàng bán.|تشكيلة السلع هي كل ما يعرضه المتجر.|El surtido es todo lo que ofrece una tienda.|O sortido é tudo o que uma loja oferece.|Асортимент – це все, що пропонує крамниця.|Ассортимент – это всё, что предлагает магазин.|Ürün çeşidi, bir mağazanın sunduğu her şeydir.
Im Supermarkt bedienen sich die Kunden selbst.|Trong siêu thị, khách tự lấy hàng.|في السوبرماركت يخدم الزبائن أنفسهم.|En el supermercado los clientes se sirven solos.|No supermercado os clientes servem-se sozinhos.|У супермаркеті покупці обслуговують себе самі.|В супермаркете покупатели обслуживают себя сами.|Süpermarkette müşteriler kendi kendine alışveriş yapar.
Der Großhandel verkauft große Mengen an andere Betriebe.|Bán sỉ bán số lượng lớn cho các doanh nghiệp khác.|تجارة الجملة تبيع كميات كبيرة لشركات أخرى.|El comercio mayorista vende grandes cantidades a otras empresas.|O comércio por grosso vende grandes quantidades a outras empresas.|Оптова торгівля продає великі партії іншим підприємствам.|Оптовая торговля продаёт большие партии другим предприятиям.|Toptan ticaret büyük miktarları başka işletmelere satar.
Ein Discounter bietet wenige Sorten zu günstigen Preisen an.|Cửa hàng giá rẻ bán ít loại hàng với giá thấp.|متجر التخفيضات يعرض أصنافاً قليلة بأسعار رخيصة.|Un descuento ofrece pocas variedades a precios bajos.|Um discounter oferece poucas variedades a preços baixos.|Дискаунтер пропонує небагато видів товарів за низькими цінами.|Дискаунтер предлагает мало видов товаров по низким ценам.|İndirim marketi az çeşidi uygun fiyata sunar.
Ein Fachgeschäft berät seine Kunden besonders gut.|Cửa hàng chuyên doanh tư vấn khách rất tốt.|المتجر المتخصص يقدم لزبائنه استشارة جيدة جداً.|Una tienda especializada asesora muy bien a sus clientes.|Uma loja especializada aconselha muito bem os clientes.|Спеціалізована крамниця особливо добре консультує покупців.|Специализированный магазин особенно хорошо консультирует покупателей.|Uzman mağaza müşterilerine çok iyi danışmanlık yapar.
Ein Warenhaus führt viele verschiedene Warengruppen.|Cửa hàng bách hóa có nhiều nhóm hàng khác nhau.|المتجر الشامل لديه مجموعات سلع كثيرة ومختلفة.|Unos grandes almacenes tienen muchos grupos de productos.|Um grande armazém tem muitos grupos de mercadorias diferentes.|Універмаг має багато різних товарних груп.|Универмаг предлагает много разных товарных групп.|Büyük mağazada birçok farklı ürün grubu bulunur.
Freundliches Personal sorgt für zufriedene Kunden.|Nhân viên thân thiện làm khách hài lòng.|الموظفون اللطفاء يجعلون الزبائن راضين.|El personal amable deja clientes satisfechos.|Pessoal simpático deixa os clientes satisfeitos.|Привітний персонал робить покупців задоволеними.|Приветливый персонал делает покупателей довольными.|Güler yüzlü personel memnun müşteri demektir.`,
LF2:`Ich begrüße jede Kundin freundlich mit einem Lächeln.|Tôi chào mỗi khách hàng thân thiện bằng nụ cười.|أرحب بكل زبونة بلطف وبابتسامة.|Saludo a cada clienta amablemente con una sonrisa.|Cumprimento cada cliente com simpatia e um sorriso.|Я вітаю кожну клієнтку привітно й з усмішкою.|Я приветливо, с улыбкой здороваюсь с каждой клиенткой.|Her müşteriyi güler yüzle selamlarım.
Mit offenen Fragen erfahre ich die Wünsche der Kunden.|Bằng câu hỏi mở, tôi biết khách muốn gì.|بالأسئلة المفتوحة أعرف رغبات الزبائن.|Con preguntas abiertas descubro los deseos de los clientes.|Com perguntas abertas descubro os desejos dos clientes.|Відкритими запитаннями я дізнаюся бажання покупців.|С помощью открытых вопросов я узнаю желания покупателей.|Açık uçlu sorularla müşterilerin isteklerini öğrenirim.
Zuerst ermittle ich den Bedarf, dann zeige ich Ware.|Trước tiên tôi tìm hiểu nhu cầu, sau đó mới đưa hàng.|أولاً أعرف حاجة الزبون ثم أعرض السلعة.|Primero averiguo la necesidad y luego muestro el producto.|Primeiro descubro a necessidade, depois mostro o produto.|Спочатку я з’ясовую потребу, потім показую товар.|Сначала я выясняю потребность, потом показываю товар.|Önce ihtiyacı öğrenirim, sonra ürünü gösteririm.
Ich lege der Kundin nur wenige Artikel zur Auswahl vor.|Tôi chỉ đưa cho khách vài món để chọn.|أعرض على الزبونة عدداً قليلاً من القطع لتختار.|Muestro a la clienta solo pocos artículos para elegir.|Mostro à cliente apenas poucos artigos para escolher.|Я пропоную клієнтці на вибір лише кілька товарів.|Я предлагаю клиентке на выбор лишь несколько товаров.|Müşteriye seçmesi için yalnızca birkaç ürün sunarım.
Den Preis nenne ich zusammen mit einem Vorteil.|Tôi nói giá cùng với một lợi ích.|أذكر السعر مع ميزة للسلعة.|Digo el precio junto con una ventaja.|Digo o preço juntamente com uma vantagem.|Ціну я називаю разом із перевагою.|Цену я называю вместе с преимуществом.|Fiyatı bir avantajla birlikte söylerim.
Einen Einwand nehme ich ernst und bleibe ruhig.|Tôi coi trọng lời phản đối và giữ bình tĩnh.|آخذ اعتراض الزبون بجدية وأبقى هادئاً.|Me tomo en serio una objeción y mantengo la calma.|Levo uma objeção a sério e mantenho a calma.|Заперечення я сприймаю серйозно й зберігаю спокій.|Возражение я принимаю всерьёз и сохраняю спокойствие.|İtirazı ciddiye alırım ve sakin kalırım.
Zum Schluss bedanke ich mich und verabschiede die Kundin.|Cuối cùng tôi cảm ơn và chào tạm biệt khách.|في النهاية أشكر الزبونة وأودعها.|Al final doy las gracias y me despido de la clienta.|No fim agradeço e despeço-me da cliente.|Наприкінці я дякую й прощаюся з клієнткою.|В конце я благодарю клиентку и прощаюсь с ней.|Sonunda teşekkür eder ve müşteriyi uğurlarım.
Ein Zusatzartikel soll gut zum gekauften Artikel passen.|Món bán thêm nên hợp với món đã mua.|يجب أن يناسب المنتج الإضافي المنتج المشترى.|El artículo adicional debe combinar bien con la compra.|O artigo adicional deve combinar bem com a compra.|Додатковий товар має добре пасувати до купленого.|Дополнительный товар должен хорошо подходить к покупке.|Ek ürün, satın alınan ürüne iyi uymalıdır.`,
LF3:`Ich nenne der Kundin deutlich den Betrag.|Tôi nói rõ số tiền cho khách.|أذكر المبلغ للزبونة بوضوح.|Digo claramente el importe a la clienta.|Digo claramente o valor à cliente.|Я чітко називаю клієнтці суму.|Я чётко называю клиентке сумму.|Müşteriye tutarı açıkça söylerim.
Der Geldschein bleibt sichtbar, bis ich das Wechselgeld gegeben habe.|Tờ tiền để ở ngoài cho đến khi tôi thối xong tiền.|تبقى الورقة النقدية ظاهرة حتى أعطي الباقي.|El billete queda a la vista hasta que doy el cambio.|A nota fica à vista até eu dar o troco.|Купюра лежить на видноті, доки я не віддам решту.|Купюра остаётся на виду, пока я не отдам сдачу.|Para üstünü verene kadar banknot görünür durur.
Das Wechselgeld zähle ich laut in die Hand.|Tôi đếm to tiền thối vào tay khách.|أعد الباقي بصوت عال في يد الزبون.|Cuento el cambio en voz alta en la mano.|Conto o troco em voz alta na mão.|Решту я голосно відраховую в руку.|Сдачу я вслух отсчитываю в руку.|Para üstünü yüksek sesle ele sayarım.
Für jeden Verkauf erstellt die Kasse einen Beleg.|Máy tính tiền lập hóa đơn cho mỗi lần bán.|يصدر صندوق الدفع إيصالاً لكل عملية بيع.|La caja crea un tique para cada venta.|A caixa emite um talão para cada venda.|Каса створює чек на кожен продаж.|Касса создаёт чек на каждую продажу.|Kasa her satış için bir fiş düzenler.
Beim Kassensturz zähle ich das Geld in der Kasse.|Khi kiểm quỹ, tôi đếm tiền trong máy tính tiền.|عند جرد الصندوق أعد المال الموجود فيه.|En el arqueo cuento el dinero de la caja.|No fecho de caixa conto o dinheiro da caixa.|Під час перевірки каси я рахую гроші в ній.|При пересчёте кассы я считаю деньги в ней.|Kasa sayımında kasadaki parayı sayarım.
Bei Kartenzahlung gibt die Kundin ihre Geheimzahl selbst ein.|Khi trả bằng thẻ, khách tự nhập mã PIN.|عند الدفع بالبطاقة تدخل الزبونة رقمها السري بنفسها.|Al pagar con tarjeta, la clienta teclea ella misma su PIN.|No pagamento com cartão, a cliente insere o PIN ela própria.|При оплаті карткою клієнтка сама вводить свій PIN-код.|При оплате картой клиентка сама вводит свой ПИН-код.|Kartla ödemede müşteri şifresini kendisi girer.
Tabakwaren verkaufe ich nur an Erwachsene.|Tôi chỉ bán thuốc lá cho người lớn.|أبيع منتجات التبغ للبالغين فقط.|Vendo tabaco solo a adultos.|Vendo tabaco apenas a adultos.|Тютюнові вироби я продаю лише дорослим.|Табачные изделия я продаю только взрослым.|Tütün ürünlerini yalnızca yetişkinlere satarım.
Große Geldscheine prüfe ich besonders genau.|Tôi kiểm tra thật kỹ tờ tiền mệnh giá lớn.|أفحص الأوراق النقدية الكبيرة بدقة خاصة.|Reviso con especial cuidado los billetes grandes.|Verifico com especial cuidado as notas grandes.|Великі купюри я перевіряю особливо уважно.|Крупные купюры я проверяю особенно тщательно.|Büyük banknotları özellikle dikkatli kontrol ederim.`,
LF4:`Ware in Augenhöhe wird besonders oft gekauft.|Hàng để ngang tầm mắt được mua nhiều.|السلع على مستوى العين تُشترى كثيراً.|La mercancía a la altura de los ojos se compra mucho.|A mercadoria à altura dos olhos é muito comprada.|Товар на рівні очей купують особливо часто.|Товар на уровне глаз покупают особенно часто.|Göz hizasındaki ürün daha çok satın alınır.
Neue Ware stelle ich im Regal nach hinten.|Tôi xếp hàng mới ra phía sau kệ.|أضع البضاعة الجديدة في الخلف على الرف.|Coloco la mercancía nueva detrás en el estante.|Coloco a mercadoria nova atrás na prateleira.|Новий товар я ставлю на полиці назад.|Новый товар я ставлю на полке назад.|Yeni ürünü rafta arkaya koyarım.
Die Bückzone liegt ganz unten im Regal.|Vùng phải cúi nằm ở tầng dưới cùng của kệ.|منطقة الانحناء تقع في أسفل الرف.|La zona de agacharse está abajo del todo.|A zona de baixar fica no fundo da prateleira.|Зона нахиляння – у самому низу стелажа.|Зона наклона находится в самом низу стеллажа.|Eğilme bölgesi rafın en altındadır.
Jedes Preisschild muss gut lesbar sein.|Mỗi nhãn giá phải dễ đọc.|يجب أن تكون كل بطاقة سعر سهلة القراءة.|Cada etiqueta de precio debe leerse bien.|Cada etiqueta de preço deve ser bem legível.|Кожен цінник має добре читатися.|Каждый ценник должен хорошо читаться.|Her fiyat etiketi rahat okunmalıdır.
Gutes Licht lässt die Ware schön aussehen.|Ánh sáng tốt làm hàng trông đẹp.|الإضاءة الجيدة تجعل السلعة تبدو جميلة.|Una buena luz hace que la mercancía se vea bonita.|Boa luz faz a mercadoria parecer bonita.|Добре світло робить товар привабливим.|Хороший свет делает товар привлекательным.|İyi ışık ürünü güzel gösterir.
Impulsartikel liegen oft direkt an der Kasse.|Hàng mua tùy hứng thường để ngay quầy thu ngân.|سلع الشراء المفاجئ توضع غالباً عند صندوق الدفع.|Los artículos de impulso suelen estar junto a la caja.|Os artigos de impulso ficam muitas vezes junto à caixa.|Товари імпульсного попиту часто лежать біля каси.|Товары импульсного спроса часто лежат у кассы.|Anlık alınan ürünler çoğu zaman kasanın yanında durur.
Beschädigte Ware nehme ich sofort aus dem Regal.|Tôi lấy ngay hàng hỏng ra khỏi kệ.|أزيل البضاعة التالفة من الرف فوراً.|Retiro enseguida del estante la mercancía dañada.|Retiro logo da prateleira a mercadoria danificada.|Пошкоджений товар я одразу прибираю з полиці.|Повреждённый товар я сразу убираю с полки.|Hasarlı ürünü hemen raftan alırım.
Das Schaufenster soll Kunden in den Laden locken.|Cửa kính trưng bày phải thu hút khách vào tiệm.|يجب أن تجذب واجهة العرض الزبائن إلى المتجر.|El escaparate debe atraer clientes a la tienda.|A montra deve atrair clientes para a loja.|Вітрина має заманювати покупців у крамницю.|Витрина должна привлекать покупателей в магазин.|Vitrin müşterileri dükkâna çekmelidir.`,
LF5:`Werbung soll Kunden auf ein Angebot aufmerksam machen.|Quảng cáo phải làm khách chú ý đến ưu đãi.|يجب أن يلفت الإعلان انتباه الزبائن إلى العرض.|La publicidad debe llamar la atención sobre una oferta.|A publicidade deve chamar a atenção para uma oferta.|Реклама має привертати увагу покупців до пропозиції.|Реклама должна привлекать внимание покупателей к предложению.|Reklam müşterilerin dikkatini bir teklife çekmelidir.
AIDA bedeutet Aufmerksamkeit, Interesse, Wunsch und Handlung.|AIDA nghĩa là chú ý, quan tâm, mong muốn và hành động.|تعني AIDA الانتباه والاهتمام والرغبة والفعل.|AIDA significa atención, interés, deseo y acción.|AIDA significa atenção, interesse, desejo e ação.|AIDA означає увагу, інтерес, бажання і дію.|AIDA означает внимание, интерес, желание и действие.|AIDA; dikkat, ilgi, istek ve eylem demektir.
Ein Plakat braucht eine große und klare Überschrift.|Áp phích cần tiêu đề to và rõ.|يحتاج الملصق إلى عنوان كبير وواضح.|Un cartel necesita un título grande y claro.|Um cartaz precisa de um título grande e claro.|Плакату потрібен великий і чіткий заголовок.|Плакату нужен крупный и ясный заголовок.|Bir afişin büyük ve net bir başlığı olmalıdır.
Die Zielgruppe sind die Menschen, die wir erreichen wollen.|Nhóm mục tiêu là những người ta muốn tiếp cận.|الفئة المستهدفة هي الناس الذين نريد الوصول إليهم.|El público objetivo son las personas a las que queremos llegar.|O público-alvo são as pessoas que queremos alcançar.|Цільова група – це люди, яких ми хочемо охопити.|Целевая группа – это люди, которых мы хотим охватить.|Hedef kitle, ulaşmak istediğimiz insanlardır.
Irreführende Werbung ist in Deutschland verboten.|Quảng cáo gây nhầm lẫn bị cấm ở Đức.|الإعلان المضلل ممنوع في ألمانيا.|La publicidad engañosa está prohibida en Alemania.|A publicidade enganosa é proibida na Alemanha.|Реклама, що вводить в оману, у Німеччині заборонена.|Вводящая в заблуждение реклама в Германии запрещена.|Yanıltıcı reklam Almanya'da yasaktır.
Verbraucher sehen immer den Gesamtpreis mit Umsatzsteuer.|Người tiêu dùng luôn thấy giá tổng đã gồm thuế.|يرى المستهلك دائماً السعر الإجمالي مع ضريبة المبيعات.|El consumidor ve siempre el precio total con IVA.|O consumidor vê sempre o preço total com IVA.|Споживач завжди бачить повну ціну з ПДВ.|Потребитель всегда видит полную цену с НДС.|Tüketici her zaman KDV dahil toplam fiyatı görür.
Ein Handzettel ist günstig und schnell verteilt.|Tờ rơi thì rẻ và phát nhanh.|المنشور رخيص ويوزع بسرعة.|Un folleto es barato y se reparte rápido.|Um folheto é barato e distribui-se depressa.|Листівка дешева і швидко роздається.|Листовка дешёвая и быстро раздаётся.|El ilanı ucuzdur ve hızlı dağıtılır.
Nach der Aktion prüfen wir den Erfolg der Werbung.|Sau đợt khuyến mãi, ta kiểm tra hiệu quả quảng cáo.|بعد الحملة نفحص نجاح الإعلان.|Después de la campaña comprobamos el éxito de la publicidad.|Depois da ação verificamos o êxito da publicidade.|Після акції ми перевіряємо успіх реклами.|После акции мы проверяем успех рекламы.|Kampanyadan sonra reklamın başarısını kontrol ederiz.`,
WISO:`Die Probezeit dauert höchstens vier Monate.|Thời gian thử việc tối đa bốn tháng.|تستمر فترة التجربة أربعة أشهر على الأكثر.|El periodo de prueba dura como máximo cuatro meses.|O período experimental dura no máximo quatro meses.|Випробувальний термін триває щонайбільше чотири місяці.|Испытательный срок длится не более четырёх месяцев.|Deneme süresi en fazla dört ay sürer.
Nach der Probezeit ist eine Kündigung nur selten möglich.|Sau thử việc, hiếm khi được chấm dứt hợp đồng.|بعد فترة التجربة نادراً ما يمكن فسخ العقد.|Después de la prueba, el despido es pocas veces posible.|Depois do período experimental, raramente se pode rescindir.|Після випробувального терміну звільнення можливе рідко.|После испытательного срока увольнение возможно редко.|Deneme süresinden sonra fesih nadiren mümkündür.
Auszubildende müssen regelmäßig die Berufsschule besuchen.|Học viên học nghề phải đi học trường nghề đều đặn.|يجب على المتدربين حضور المدرسة المهنية بانتظام.|Los aprendices deben asistir regularmente a la escuela profesional.|Os formandos têm de frequentar regularmente a escola profissional.|Учні мають регулярно відвідувати профшколу.|Ученики должны регулярно посещать профшколу.|Çıraklar meslek okuluna düzenli gitmek zorundadır.
Wenn ich krank bin, informiere ich sofort den Betrieb.|Khi ốm, tôi báo ngay cho doanh nghiệp.|عندما أمرض أبلغ الشركة فوراً.|Si estoy enfermo, aviso enseguida a la empresa.|Quando estou doente, aviso logo a empresa.|Коли я хворію, я одразу повідомляю підприємство.|Если я болею, я сразу сообщаю на предприятие.|Hasta olduğumda işyerine hemen haber veririm.
Jugendliche dürfen meist nur acht Stunden am Tag arbeiten.|Người vị thành niên thường chỉ được làm tám tiếng một ngày.|لا يجوز للقاصرين عادة العمل أكثر من ثماني ساعات يومياً.|Los menores normalmente solo pueden trabajar ocho horas al día.|Os jovens só podem, em regra, trabalhar oito horas por dia.|Неповнолітні зазвичай можуть працювати лише вісім годин на день.|Несовершеннолетним обычно можно работать только восемь часов в день.|Gençler genellikle günde en fazla sekiz saat çalışabilir.
Der Betriebsrat vertritt die Interessen der Beschäftigten.|Hội đồng doanh nghiệp đại diện quyền lợi của nhân viên.|مجلس العمال يمثل مصالح العاملين.|El comité de empresa defiende los intereses de los empleados.|A comissão de trabalhadores representa os interesses dos empregados.|Рада підприємства представляє інтереси працівників.|Производственный совет представляет интересы работников.|İşyeri temsilciliği çalışanların çıkarlarını savunur.
Jeder Arbeitnehmer hat Anspruch auf bezahlten Urlaub.|Mọi người lao động đều có quyền nghỉ phép có lương.|لكل عامل الحق في إجازة مدفوعة الأجر.|Todo trabajador tiene derecho a vacaciones pagadas.|Todo o trabalhador tem direito a férias pagas.|Кожен працівник має право на оплачувану відпустку.|Каждый работник имеет право на оплачиваемый отпуск.|Her çalışanın ücretli izin hakkı vardır.
Die Sozialversicherung schützt bei Krankheit und im Alter.|Bảo hiểm xã hội bảo vệ khi ốm đau và tuổi già.|التأمين الاجتماعي يحمي عند المرض وفي الشيخوخة.|El seguro social protege en caso de enfermedad y vejez.|A segurança social protege na doença e na velhice.|Соціальне страхування захищає при хворобі та в старості.|Социальное страхование защищает при болезни и в старости.|Sosyal sigorta hastalıkta ve yaşlılıkta korur.`
};
const THEMEN=[['LF1','LF 1 Einzelhandel'],['LF2','LF 2 Verkaufsgespräch'],['LF3','LF 3 Kasse'],['LF4','LF 4 Warenpräsentation'],['LF5','LF 5 Werbung'],['WISO','WiSo Ausbildung']];
const SATZ=[];
for(const [k] of THEMEN)for(const z of DATEN[k].split('\n')){const p=z.split('|'),n={};SPR.forEach((l,i)=>n[l]=p[i]);SATZ.push({th:k,n});}

/* ---------- Vergleich ---------- */
const putz=w=>w.replace(/[.,!?;:"„“”'»«()…–-]/g,'');
const ZAHL={'4':'vier','8':'acht'};
const falten=w=>w.toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss');
function abstand1(a,b){if(Math.abs(a.length-b.length)>1)return false;let i=0;while(i<a.length&&a[i]===b[i])i++;
  return a.slice(i+1)===b.slice(i+1)||a.slice(i)===b.slice(i+1)||a.slice(i+1)===b.slice(i)||(a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2));}
const woerter=x=>String(x).split(/\s+/).map(putz).filter(Boolean);
function passt(soll,ist){ist=ZAHL[ist]||ist;if(soll===ist)return 1;const a=falten(soll),b=falten(ist);return a===b||(a.length>=4&&abstand1(a,b))?.5:0;}
/* Ergebnis: Liste {art:'ok'|'fast'|'falsch'|'fehlt', w, soll} und Anteil 0..1 */
function bewerte(satz,text){
  const s=woerter(satz),e=woerter(text),n=s.length,m=e.length;
  const d=Array.from({length:n+1},()=>new Array(m+1).fill(0));
  for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--){const p=passt(s[i],e[j]);d[i][j]=Math.max(d[i+1][j],d[i][j+1],p?d[i+1][j+1]+(p===1?1:.9):0);}
  const l=[];let i=0,j=0,treffer=0;
  while(i<n||j<m){
    const p=i<n&&j<m?passt(s[i],e[j]):0;
    if(p&&d[i][j]===d[i+1][j+1]+(p===1?1:.9)){l.push({art:p===1?'ok':'fast',w:e[j],soll:s[i]});treffer+=p;i++;j++;}
    else if(j<m&&(i>=n||d[i][j]===d[i][j+1])){l.push({art:'falsch',w:e[j]});j++;}
    else{l.push({art:'fehlt',w:s[i]});i++;}
  }
  return{l,anteil:treffer/Math.max(n,m,1)};
}
const punktFuer=(anteil,stufe,schau)=>Math.max(0,Math.round((stufe==='t'?10:6)*anteil)-2*schau);
const sekunden=satz=>Math.max(4,Math.round(woerter(satz).length*.8));

const U={
 thema:W('Welche Sätze?','Chọn chủ đề câu?','أي جمل؟','¿Qué frases?','Que frases?','Які речення?','Какие предложения?','Hangi cümleler?'),
 gemischt:W('Alles gemischt','Trộn tất cả','الكل مختلط','Todo mezclado','Tudo misturado','Усе разом','Всё вперемешку','Hepsi karışık'),
 wartet:W('Warte auf die anderen …','Chờ người khác …','انتظر الآخرين …','Espera a los demás …','Espera pelos outros …','Чекаємо на інших …','Ждём остальных …','Diğerlerini bekle …'),
 runde:W('Runde {a} von {b}','Vòng {a}/{b}','الجولة {a} من {b}','Ronda {a} de {b}','Ronda {a} de {b}','Раунд {a} з {b}','Раунд {a} из {b}','Tur {a}/{b}'),
 leicht:W('🧩 Leicht: Wörter ordnen (bis 6 Punkte)','🧩 Dễ: xếp từ (tối đa 6 điểm)','🧩 سهل: رتب الكلمات (حتى 6 نقاط)','🧩 Fácil: ordenar palabras (hasta 6 puntos)','🧩 Fácil: ordenar palavras (até 6 pontos)','🧩 Легко: скласти слова (до 6 балів)','🧩 Легко: расставить слова (до 6 очков)','🧩 Kolay: kelimeleri diz (en çok 6 puan)'),
 schwer:W('✍️ Schwer: selbst schreiben (bis 10 Punkte)','✍️ Khó: tự viết (tối đa 10 điểm)','✍️ صعب: اكتب بنفسك (حتى 10 نقاط)','✍️ Difícil: escribir (hasta 10 puntos)','✍️ Difícil: escrever (até 10 pontos)','✍️ Складно: писати самому (до 10 балів)','✍️ Сложно: писать самому (до 10 очков)','✍️ Zor: kendin yaz (en çok 10 puan)'),
 zeigen:W('👀 Satz zeigen ({s} Sekunden)','👀 Xem câu ({s} giây)','👀 أظهر الجملة ({s} ثوان)','👀 Ver la frase ({s} segundos)','👀 Ver a frase ({s} segundos)','👀 Показати речення ({s} с)','👀 Показать предложение ({s} с)','👀 Cümleyi göster ({s} saniye)'),
 merken:W('Merke dir den deutschen Satz!','Hãy nhớ câu tiếng Đức!','احفظ الجملة الألمانية!','¡Memoriza la frase en alemán!','Memoriza a frase em alemão!','Запам’ятай німецьке речення!','Запомни немецкое предложение!','Almanca cümleyi aklında tut!'),
 nochmal:W('👀 Noch einmal ansehen (−2 Punkte)','👀 Xem lại (−2 điểm)','👀 انظر مرة أخرى (−2 نقطة)','👀 Ver otra vez (−2 puntos)','👀 Ver outra vez (−2 pontos)','👀 Подивитися ще раз (−2 бали)','👀 Посмотреть ещё раз (−2 очка)','👀 Tekrar bak (−2 puan)'),
 gratis:W('👀 Noch einmal ansehen (gratis)','👀 Xem lại (miễn phí)','👀 انظر مرة أخرى (مجاناً)','👀 Ver otra vez (gratis)','👀 Ver outra vez (grátis)','👀 Подивитися ще раз (безкоштовно)','👀 Посмотреть ещё раз (бесплатно)','👀 Tekrar bak (ücretsiz)'),
 joker:W('🎓 Fachfrage: richtig = 1× gratis ansehen','🎓 Câu hỏi: đúng = xem lại miễn phí 1 lần','🎓 سؤال: الإجابة الصحيحة = نظرة مجانية','🎓 Pregunta: acierto = 1 mirada gratis','🎓 Pergunta: certo = 1 olhada grátis','🎓 Запитання: правильно = 1 перегляд безкоштовно','🎓 Вопрос: верно = 1 бесплатный просмотр','🎓 Soru: doğru = 1 kez ücretsiz bakış'),
 schreib:W('Schreib den Satz auf Deutsch:','Viết câu bằng tiếng Đức:','اكتب الجملة بالألمانية:','Escribe la frase en alemán:','Escreve a frase em alemão:','Напиши речення німецькою:','Напиши предложение по-немецки:','Cümleyi Almanca yaz:'),
 ordne:W('Tippe die Wörter in der richtigen Reihenfolge an:','Chạm các từ theo đúng thứ tự:','المس الكلمات بالترتيب الصحيح:','Toca las palabras en el orden correcto:','Toca nas palavras pela ordem certa:','Торкайся слів у правильному порядку:','Нажимай слова в правильном порядке:','Kelimelere doğru sırayla dokun:'),
 fertig:W('Fertig ✔','Xong ✔','انتهيت ✔','Listo ✔','Pronto ✔','Готово ✔','Готово ✔','Bitti ✔'),
 deins:W('Dein Satz:','Câu của bạn:','جملتك:','Tu frase:','A tua frase:','Твоє речення:','Твоё предложение:','Senin cümlen:'),
 soll:W('Richtig ist:','Câu đúng:','الصحيح:','Lo correcto:','O certo:','Правильно:','Правильно:','Doğrusu:'),
 farben:W('Grün = richtig · Orange = fast (groß/klein, Buchstabe) · Rot = falsch · gestrichelt = fehlt','Xanh = đúng · Cam = gần đúng (hoa/thường, chữ cái) · Đỏ = sai · viền đứt = thiếu','أخضر = صحيح · برتقالي = تقريباً (حرف كبير/صغير) · أحمر = خطأ · متقطع = ناقص','Verde = bien · Naranja = casi (mayúscula, letra) · Rojo = mal · discontinuo = falta','Verde = certo · Laranja = quase (maiúscula, letra) · Vermelho = errado · tracejado = falta','Зелений = правильно · Помаранчевий = майже (велика/мала, літера) · Червоний = помилка · пунктир = пропущено','Зелёный = верно · Оранжевый = почти (большая/малая, буква) · Красный = ошибка · пунктир = пропущено','Yeşil = doğru · Turuncu = neredeyse (büyük/küçük, harf) · Kırmızı = yanlış · kesik = eksik'),
 plus:W('+{p} Punkte','+{p} điểm','+{p} نقاط','+{p} puntos','+{p} pontos','+{p} балів','+{p} очков','+{p} puan'),
 weiter:W('Weiter ➜','Tiếp ➜','التالي ➜','Seguir ➜','Continuar ➜','Далі ➜','Дальше ➜','Devam ➜'),
 letzte:W('Letzte Runde:','Vòng trước:','الجولة السابقة:','Ronda anterior:','Ronda anterior:','Минулий раунд:','Прошлый раунд:','Önceki tur:'),
 stand:W('Punkte: {a} · Ziel: {b}','Điểm: {a} · Mục tiêu: {b}','النقاط: {a} · الهدف: {b}','Puntos: {a} · Meta: {b}','Pontos: {a} · Meta: {b}','Балів: {a} · Ціль: {b}','Очки: {a} · Цель: {b}','Puan: {a} · Hedef: {b}'),
};

const css=document.createElement('style');
css.textContent=`.ld-kopf{display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-weight:700}
.ld-kopf span{background:#19294f;border-radius:20px;padding:4px 10px}
.ld-box{background:#19294f;border-radius:16px;padding:14px;margin:10px 0}
.ld-satz{font-size:26px;font-weight:800;color:#ffd34d;line-height:1.35;text-align:center;overflow-wrap:anywhere;-webkit-user-select:none;user-select:none}
.ld-ueb{font-size:15px;opacity:.85;text-align:center;margin:8px 0}
.ld-balken{height:10px;background:#0e1a38;border-radius:6px;overflow:hidden;direction:ltr}
.ld-balken i{display:block;height:100%;background:#ffd34d;animation:ld-lauf linear forwards}
@keyframes ld-lauf{from{width:100%}to{width:0}}
.ld-feld{width:100%;min-height:96px;font:18px system-ui,sans-serif;padding:10px;border-radius:12px;border:2px solid #4a5d8f;background:#fff;color:#111}
.ld-umlaut{display:flex;flex-wrap:wrap;gap:6px;direction:ltr}
.ld-umlaut button,.ld-kachel{min-width:44px;min-height:44px;border:0;border-radius:10px;background:#e8edfb;color:#14264f;font:700 17px system-ui,sans-serif;padding:8px 12px;cursor:pointer}
.ld-reihe{display:flex;flex-wrap:wrap;gap:8px;direction:ltr;margin:8px 0}
.ld-ziel{min-height:64px;border:2px dashed #4a5d8f;border-radius:12px;padding:8px}
.ld-ziel .ld-kachel{background:#ffd34d}
.ld-kachel:disabled{opacity:.25;cursor:default}
.ld-w{display:inline-block;border-radius:8px;padding:3px 7px;margin:3px;font-weight:700;color:#10203f;direction:ltr}
.ld-ok{background:#8ee39a}.ld-fast{background:#ffc46b}.ld-falsch{background:#ffb1a8;text-decoration:line-through}.ld-fehlt{border:2px dashed #ff8a80;color:#ffb1a8}
.ld-klein{font-size:13px;opacity:.8}`;
document.head.appendChild(css);

const istInt=Number.isInteger;
function neueRunde(s,ctx){
  const alle=SATZ.map((_,i)=>i).filter(i=>s.thema==='mix'||SATZ[i].th===s.thema);
  s.satz=[];
  for(let i=0;i<s.n;i++){
    let frei=alle.filter(k=>!s.benutzt.includes(k));
    if(!frei.length){s.benutzt=s.satz.slice();frei=alle.filter(k=>!s.benutzt.includes(k));if(!frei.length)frei=alle;}
    const k=frei[ctx.rnd(frei.length)];s.satz.push(k);s.benutzt.push(k);
  }
  s.st=s.satz.map(()=>0);s.erg=s.satz.map(()=>null);
}
let uhr=null;

Kiste.spiel({
 icon:'🏃',
 name:W('Merken und Flitzen','Nhớ và viết nhanh','احفظ واكتب','Memoriza y corre','Memoriza e corre','Запам’ятай і пиши','Запомни и напиши','Aklında tut, yaz'),
 kurz:W('Sieh einen deutschen Fachsatz nur kurz an. Schreib ihn dann aus dem Kopf.','Xem nhanh một câu chuyên môn tiếng Đức. Sau đó viết lại theo trí nhớ.','انظر إلى جملة مهنية ألمانية لوقت قصير. ثم اكتبها من ذاكرتك.','Mira poco tiempo una frase profesional en alemán. Luego escríbela de memoria.','Vê por pouco tempo uma frase profissional em alemão. Depois escreve-a de memória.','Коротко поглянь на фахове речення німецькою. Потім напиши його з пам’яті.','Коротко посмотри на немецкое профессиональное предложение. Потом напиши его по памяти.','Almanca bir meslek cümlesine kısa süre bak. Sonra ezberden yaz.'),
 regeln:W('<li>Du siehst einen deutschen Satz nur wenige Sekunden.</li><li>Dann schreibst du ihn aus dem Kopf. Oder du ordnest die Wörter.</li><li>Noch einmal ansehen kostet 2 Punkte.</li><li>Fehler werden farbig gezeigt. Satzzeichen zählen nicht.</li><li>Wer die meisten Punkte hat, gewinnt.</li>',
 '<li>Bạn chỉ thấy câu tiếng Đức vài giây.</li><li>Sau đó viết lại theo trí nhớ, hoặc xếp các từ.</li><li>Xem lại mất 2 điểm.</li><li>Lỗi được tô màu. Dấu câu không tính.</li><li>Ai nhiều điểm nhất thì thắng.</li>',
 '<li>ترى الجملة الألمانية لثوان قليلة فقط.</li><li>ثم تكتبها من ذاكرتك أو ترتب الكلمات.</li><li>النظر مرة أخرى يكلف نقطتين.</li><li>تظهر الأخطاء بالألوان. علامات الترقيم لا تُحسب.</li><li>يفوز صاحب أكثر النقاط.</li>',
 '<li>Ves la frase en alemán solo unos segundos.</li><li>Luego la escribes de memoria u ordenas las palabras.</li><li>Mirar otra vez cuesta 2 puntos.</li><li>Los errores salen en color. La puntuación no cuenta.</li><li>Gana quien tenga más puntos.</li>',
 '<li>Vês a frase em alemão só alguns segundos.</li><li>Depois escreve-a de memória ou ordena as palavras.</li><li>Ver outra vez custa 2 pontos.</li><li>Os erros aparecem a cores. A pontuação não conta.</li><li>Ganha quem tiver mais pontos.</li>',
 '<li>Речення німецькою видно лише кілька секунд.</li><li>Потім напиши його з пам’яті або склади слова.</li><li>Подивитися ще раз коштує 2 бали.</li><li>Помилки показано кольором. Розділові знаки не рахуються.</li><li>Перемагає той, у кого найбільше балів.</li>',
 '<li>Немецкое предложение видно лишь несколько секунд.</li><li>Потом напиши его по памяти или расставь слова.</li><li>Посмотреть ещё раз стоит 2 очка.</li><li>Ошибки показаны цветом. Знаки препинания не считаются.</li><li>Побеждает набравший больше очков.</li>',
 '<li>Almanca cümleyi yalnızca birkaç saniye görürsün.</li><li>Sonra ezberden yazarsın ya da kelimeleri dizersin.</li><li>Tekrar bakmak 2 puan götürür.</li><li>Hatalar renkli gösterilir. Noktalama sayılmaz.</li><li>En çok puanı alan kazanır.</li>'),
 min:1,max:6,geheim:true,botPause:600,
 start(n,ctx){
  return{n,bots:ctx.spieler.map(p=>p.bot),phase:'wahl',thema:'',runde:0,runden:n<=3?4:3,punkte:new Array(n).fill(0),satz:[],st:[],erg:[],stufe:{},benutzt:[],letzte:null};
 },
 dran(s){
  if(s.phase==='wahl')return[0];
  if(s.phase!=='spiel')return[];
  const offen=s.st.map((v,i)=>v<2?i:-1).filter(i=>i>=0),menschen=offen.filter(i=>!s.bots[i]);
  return menschen.length?menschen:offen;
 },
 zug(s,i,a,ctx){
  if(!a||!this.dran(s).includes(i))return false;
  if(s.phase==='wahl'){
   if(a.a!=='thema'||!(a.k==='mix'||THEMEN.some(t=>t[0]===a.k)))return false;
   s.thema=a.k;s.phase='spiel';neueRunde(s,ctx);return true;
  }
  if(a.a==='antwort'){
   if(s.st[i]!==0||typeof a.t!=='string'||(a.stufe!=='k'&&a.stufe!=='t')||!istInt(a.schau)||a.schau<0)return false;
   const text=a.t.slice(0,240),p=punktFuer(bewerte(SATZ[s.satz[i]].n.de,text).anteil,a.stufe,Math.min(a.schau,20));
   s.erg[i]={t:text,p};s.punkte[i]+=p;s.st[i]=1;s.stufe[i]=a.stufe;return true;
  }
  if(a.a!=='weiter'||s.st[i]!==1)return false;
  s.st[i]=2;
  if(s.st.every(v=>v===2)){
   s.letzte=s.satz.map((k,j)=>({satz:k,p:s.erg[j].p}));s.runde++;
   if(s.runde>=s.runden)s.phase='ende';else neueRunde(s,ctx);
  }
  return true;
 },
 sicht(s,i){
  const c=JSON.parse(JSON.stringify(s));
  if(s.phase!=='spiel')return c;
  for(let k=0;k<s.n;k++)if(k!==i){c.satz[k]=-1;c.erg[k]=null;}
  c.benutzt=[];return c;
 },
 bot(s,i,ctx){
  if(s.phase==='wahl'){const l=THEMEN.map(t=>t[0]).concat('mix');return{a:'thema',k:l[ctx.rnd(l.length)]};}
  if(s.st[i]===1)return{a:'weiter'};
  const w=woerter(SATZ[s.satz[i]].n.de).filter(()=>ctx.rnd(100)<80);
  return{a:'antwort',stufe:ctx.rnd(2)?'t':'k',t:w.join(' '),schau:ctx.rnd(100)<25?1:0};
 },
 ende(s){
  if(s.phase!=='ende')return null;
  if(s.n===1){const z=s.runden*3;return{coop:true,gewonnen:s.punkte[0]>=z,text:U.stand,vars:{a:s.punkte[0],b:z}};}
  const m=Math.max(...s.punkte);return{sieger:s.punkte.map((p,i)=>p===m?i:-1).filter(i=>i>=0)};
 },
 zeichne(el,s,api){
  clearTimeout(uhr);
  const t=api.t,esc=api.esc,ich=api.ich,sp=api.spieler,L=api.lokal;
  const nam=i=>esc((sp[i]||{}).name||'?');
  const ueb=k=>api.lang!=='de'&&SATZ[k].n[api.lang]?`<div class="ld-ueb">${esc(SATZ[k].n[api.lang])}</div>`:'';
  const de=(k,klasse)=>`<div class="${klasse}" lang="de" dir="ltr">${esc(SATZ[k].n.de)}</div>`;
  if(s.phase==='wahl'){
   el.innerHTML=`<div class="ld-box"><b>${esc(t(U.thema))}</b>${api.darf?THEMEN.map(x=>`<button class="kiBtn kiHell" data-th="${x[0]}" lang="de" dir="ltr">${esc(x[1])}</button>`).join('')+`<button class="kiBtn" data-th="mix">${esc(t(U.gemischt))}</button>`:`<p class="kiHinweis">${esc(t(U.wartet))}</p>`}</div>`;
   el.querySelectorAll('[data-th]').forEach(b=>b.onclick=()=>api.send({a:'thema',k:b.dataset.th}));
   return;
  }
  const letzte=s.letzte?`<details class="ld-box" ${api.ende?'open':''}><summary><b>${esc(t(U.letzte))}</b></summary>${s.letzte.map((x,i)=>`<p><b>${nam(i)}</b> · ⭐ ${x.p}</p>${de(x.satz,'')}`).join('')}</details>`:'';
  const stand=`<div class="ld-kopf">${s.punkte.map((p,i)=>`<span>${s.phase==='spiel'&&s.st[i]===2?'✔ ':''}${nam(i)} ⭐ ${p}</span>`).join('')}</div>`;
  if(api.ende){el.innerHTML=stand+letzte;return;}
  const kopf=`<p><b>${esc(t(U.runde,{a:s.runde+1,b:s.runden}))}</b>${ich>=0&&ich<s.n?' · 👤 <bdi>'+nam(ich)+'</bdi>':''}</p>${stand}`;
  if(ich<0||ich>=s.n||s.st[ich]===2||s.satz[ich]<0||(!api.darf&&s.st[ich]===0)){el.innerHTML=kopf+`<p class="kiHinweis">${esc(t(U.wartet))}</p>`+letzte;return;}
  const nr=s.satz[ich],satz=SATZ[nr].n.de;
  if(s.st[ich]===1){
   const e=s.erg[ich],r=bewerte(satz,e.t);
   el.innerHTML=kopf+`<div class="ld-box"><b>${esc(t(U.deins))}</b><div dir="ltr" lang="de">${r.l.map(x=>`<span class="ld-w ld-${x.art}">${esc(x.w)}</span>`).join('')}</div><p class="ld-klein">${esc(t(U.farben))}</p><b>${esc(t(U.soll))}</b>${de(nr,'ld-satz')}${ueb(nr)}<h3>⭐ ${esc(t(U.plus,{p:e.p}))}</h3>${api.darf?`<button class="kiBtn" data-weiter>${esc(t(U.weiter))}</button>`:''}</div>`;
   el.querySelectorAll('[data-weiter]').forEach(b=>b.onclick=()=>api.send({a:'weiter'}));
   return;
  }
  const key=s.runde+':'+ich+':'+nr;
  if(L.key!==key){
   const mix=woerter(satz).map((_,i)=>i);for(let i=mix.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[mix[i],mix[j]]=[mix[j],mix[i]];}
   Object.assign(L,{key,stufe:s.stufe[ich]||'k',gesehen:false,bis:0,teuer:0,frei:0,gefragt:false,text:'',wahl:[],mix});
  }
  const sek=sekunden(satz),rest=L.bis-Date.now();
  const thema=api.klasse&&Kiste._S&&Kiste._S.thema;
  const joker=thema&&!L.gefragt?`<button class="kiBtn kiHell" data-joker>${esc(t(U.joker))}</button>`:'';
  let h=kopf+'<div class="ld-box">';
  if(!L.gesehen){
   h+=['k','t'].map(x=>`<button class="kiBtn ${L.stufe===x?'':'kiHell'}" data-stufe="${x}" aria-pressed="${L.stufe===x}">${L.stufe===x?'✔ ':''}${esc(t(x==='k'?U.leicht:U.schwer))}</button>`).join('')+`<hr><button class="kiBtn" data-zeig>${esc(t(U.zeigen,{s:sek}))}</button>`+joker;
  }else if(rest>0){
   h+=`<p class="ld-ueb"><b>${esc(t(U.merken))}</b></p>${de(nr,'ld-satz')}${ueb(nr)}<div class="ld-balken"><i style="animation-duration:${sek}s;animation-delay:-${(sek*1000-rest)/1000}s"></i></div>`;
  }else{
   const w=woerter(satz);
   h+=ueb(nr);
   if(L.stufe==='t')h+=`<p><b>${esc(t(U.schreib))}</b></p><textarea class="ld-feld" dir="ltr" lang="de" maxlength="240" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false">${esc(L.text)}</textarea><div class="ld-umlaut">${['ä','ö','ü','ß','Ä','Ö','Ü'].map(z=>`<button type="button" data-z="${z}">${z}</button>`).join('')}</div>`;
   else h+=`<p><b>${esc(t(U.ordne))}</b></p><div class="ld-reihe ld-ziel" lang="de">${L.wahl.map((k,p)=>`<button class="ld-kachel" data-raus="${p}">${esc(w[k])}</button>`).join('')}</div><div class="ld-reihe" lang="de">${L.mix.map(k=>`<button class="ld-kachel" data-rein="${k}" ${L.wahl.includes(k)?'disabled':''}>${esc(w[k])}</button>`).join('')}</div>`;
   h+=`<button class="kiBtn" data-fertig ${(L.stufe==='t'?L.text.trim():L.wahl.length)?'':'disabled'}>${esc(t(U.fertig))}</button><button class="kiBtn kiHell" data-nochmal>${esc(t(L.frei?U.gratis:U.nochmal))}</button>`+joker;
  }
  el.innerHTML=h+'</div>'+letzte;
  const an=(sel,f)=>el.querySelectorAll(sel).forEach(b=>b.onclick=()=>f(b));
  const zeig=()=>{L.gesehen=true;L.bis=Date.now()+sek*1000;api.ton(520,.15);api.neu();};
  if(L.gesehen&&rest>0)uhr=setTimeout(()=>api.neu(),rest+30);
  an('[data-stufe]',b=>{L.stufe=b.dataset.stufe;api.neu();});
  an('[data-zeig]',zeig);
  an('[data-nochmal]',()=>{if(L.frei)L.frei--;else L.teuer++;zeig();});
  an('[data-joker]',()=>api.frage(ok=>{if(ok===null)return;L.gefragt=true;if(ok)L.frei++;api.neu();}));
  an('[data-rein]',b=>{L.wahl.push(+b.dataset.rein);api.neu();});
  an('[data-raus]',b=>{L.wahl.splice(+b.dataset.raus,1);api.neu();});
  an('[data-fertig]',()=>{const w=woerter(satz);api.ton(660,.15);api.send({a:'antwort',stufe:L.stufe,t:L.stufe==='t'?L.text:L.wahl.map(k=>w[k]).join(' '),schau:L.teuer});});
  const f=el.querySelector('.ld-feld');
  if(f){
   const fertig=el.querySelector('[data-fertig]');
   f.oninput=()=>{L.text=f.value;L.pos=f.selectionStart;fertig.disabled=!f.value.trim();};
   f.onfocus=()=>{L.fokus=true;};f.onblur=()=>{if(f.isConnected)L.fokus=false;};
   if(L.fokus){f.focus();f.setSelectionRange(L.pos||f.value.length,L.pos||f.value.length);}
   el.querySelectorAll('[data-z]').forEach(b=>{b.onmousedown=e=>e.preventDefault();b.onclick=()=>{f.setRangeText(b.dataset.z,f.selectionStart,f.selectionEnd,'end');f.oninput();f.focus();};});
  }
 },
});
})();
