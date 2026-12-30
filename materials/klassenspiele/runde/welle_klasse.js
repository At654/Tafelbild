/* Gleiche Welle – Kategorien der Schülerversion. Je Zeile: de|es|pt|ru|vi|ar|tr|uk (maschinennah, bitte gegenlesen) */
(function(){
"use strict";
const L=t=>t.trim().split('\n').map(z=>z.split('|'));
window.INHALT={std:['lf1','alltag'],themen:[
{id:'lf1',name:'LF 1',kat:L(`
Ein Geschäft, das alle kennen|Una tienda que todos conocen|Uma loja que todos conhecem|Магазин, который знают все|Một cửa hàng ai cũng biết|متجر يعرفه الجميع|Herkesin bildiği bir mağaza|Магазин, який знають усі
Etwas, das man im Supermarkt kauft|Algo que se compra en el supermercado|Algo que se compra no supermercado|То, что покупают в супермаркете|Thứ người ta mua ở siêu thị|شيء نشتريه من السوبرماركت|Süpermarketten alınan bir şey|Те, що купують у супермаркеті
Ein Beruf in einem Geschäft|Un trabajo en una tienda|Uma profissão numa loja|Профессия в магазине|Một nghề trong cửa hàng|مهنة في متجر|Mağazadaki bir meslek|Професія в магазині
Etwas, das jeder Mensch zum Leben braucht|Algo que toda persona necesita para vivir|Algo que todos precisam para viver|То, что нужно каждому для жизни|Thứ ai cũng cần để sống|شيء يحتاجه كل إنسان ليعيش|Herkesin yaşamak için ihtiyaç duyduğu bir şey|Те, що кожному потрібно для життя
Ein Luxus-Gut|Un artículo de lujo|Um bem de luxo|Предмет роскоши|Một món đồ xa xỉ|سلعة فاخرة|Lüks bir mal|Предмет розкоші
Eine Abteilung in einem Kaufhaus|Una sección de unos grandes almacenes|Uma secção de um grande armazém|Отдел в универмаге|Một gian hàng trong trung tâm bách hóa|قسم في متجر كبير|Büyük mağazada bir reyon|Відділ в універмазі
Etwas, das gut für die Umwelt ist|Algo que es bueno para el medio ambiente|Algo que é bom para o ambiente|То, что полезно для природы|Điều tốt cho môi trường|شيء مفيد للبيئة|Çevre için iyi olan bir şey|Те, що корисне для довкілля
Ein Ort, an dem man etwas kaufen kann|Un lugar donde se puede comprar algo|Um lugar onde se pode comprar algo|Место, где можно что-то купить|Nơi có thể mua đồ|مكان يمكنك فيه شراء شيء|Bir şey satın alınabilen bir yer|Місце, де можна щось купити
`)},
{id:'lf2',name:'LF 2',kat:L(`
Etwas, das man zur Begrüßung sagt|Algo que se dice al saludar|Algo que se diz ao cumprimentar|Что говорят при приветствии|Câu người ta nói khi chào|شيء نقوله عند التحية|Selamlarken söylenen bir şey|Те, що кажуть під час привітання
Etwas, das eine gute Verkäuferin macht|Algo que hace un buen vendedor|Algo que um bom vendedor faz|Что делает хороший продавец|Việc một người bán hàng giỏi làm|شيء يفعله البائع الجيد|İyi bir satış elemanının yaptığı bir şey|Те, що робить добрий продавець
Etwas, das Kunden oft fragen|Algo que los clientes preguntan a menudo|Algo que os clientes perguntam muitas vezes|Что часто спрашивают клиенты|Điều khách hay hỏi|شيء يسأله الزبائن كثيرًا|Müşterilerin sık sorduğu bir şey|Те, що клієнти часто питають
Warum jemand etwas kauft|Por qué alguien compra algo|Porque é que alguém compra algo|Почему человек что-то покупает|Lý do người ta mua hàng|لماذا يشتري شخص ما شيئًا|Birinin bir şeyi neden satın aldığı|Чому людина щось купує
Ein Wort für gute Qualität|Una palabra para buena calidad|Uma palavra para boa qualidade|Слово о хорошем качестве|Một từ chỉ chất lượng tốt|كلمة تعني جودة عالية|İyi kalite için bir kelime|Слово про добру якість
Etwas, das man als Zusatz verkauft|Algo que se vende como complemento|Algo que se vende como extra|Что продают как дополнение|Món bán kèm thêm|شيء يُباع كإضافة|Ek satış olarak satılan bir şey|Те, що продають як додаток
Körpersprache: So wirkt man freundlich|Lenguaje corporal: así se parece amable|Linguagem corporal: assim se parece simpático|Язык тела: так выглядишь приветливо|Ngôn ngữ cơ thể: cách trông thân thiện|لغة الجسد: هكذا تبدو ودودًا|Beden dili: böyle dostça görünürsün|Мова тіла: так виглядаєш привітно
Ein Grund, warum ein Kunde Nein sagt|Una razón por la que un cliente dice que no|Uma razão para um cliente dizer não|Почему клиент говорит «нет»|Lý do khách nói không|سبب يجعل الزبون يقول لا|Müşterinin hayır demesinin bir nedeni|Чому клієнт каже «ні»
`)},
{id:'lf3',name:'LF 3',kat:L(`
Etwas, das an jeder Kasse liegt|Algo que hay en todas las cajas|Algo que há em todas as caixas|То, что лежит у каждой кассы|Thứ quầy thu ngân nào cũng có|شيء يوجد عند كل صندوق دفع|Her kasada bulunan bir şey|Те, що лежить біля кожної каси
Womit kann man bezahlen?|¿Con qué se puede pagar?|Com que se pode pagar?|Чем можно платить?|Có thể trả tiền bằng gì?|بماذا يمكن الدفع؟|Neyle ödeme yapılabilir?|Чим можна платити?
Etwas, das auf dem Kassenbon steht|Algo que aparece en el tique|Algo que está no talão|Что написано на чеке|Thứ ghi trên hóa đơn|شيء مكتوب على إيصال الدفع|Fişte yazan bir şey|Що написано на чеку
Ein Satz, den man an der Kasse sagt|Una frase que se dice en la caja|Uma frase que se diz na caixa|Фраза, которую говорят на кассе|Câu nói ở quầy thu ngân|جملة نقولها عند الصندوق|Kasada söylenen bir cümle|Фраза, яку кажуть на касі
Ein Problem an der Kasse|Un problema en la caja|Um problema na caixa|Проблема на кассе|Một sự cố ở quầy thu ngân|مشكلة عند صندوق الدفع|Kasada bir sorun|Проблема на касі
Woran erkennt man echtes Geld?|¿Cómo se reconoce el dinero auténtico?|Como se reconhece dinheiro verdadeiro?|Как узнать настоящие деньги?|Làm sao nhận ra tiền thật?|كيف تعرف أن النقود حقيقية؟|Gerçek para nasıl anlaşılır?|Як розпізнати справжні гроші?
Etwas, das Kinder nicht kaufen dürfen|Algo que los niños no pueden comprar|Algo que as crianças não podem comprar|Что детям нельзя покупать|Thứ trẻ em không được mua|شيء لا يُسمح للأطفال بشرائه|Çocukların satın alamadığı bir şey|Що дітям не можна купувати
Eine Süßigkeit an der Kasse|Una golosina junto a la caja|Um doce junto à caixa|Сладость у кассы|Một loại kẹo ở quầy thu ngân|حلوى عند صندوق الدفع|Kasada bir tatlı|Солодощі біля каси
`)},
{id:'lf4',name:'LF 4',kat:L(`
Etwas, das im Schaufenster steht|Algo que hay en el escaparate|Algo que está na montra|То, что стоит в витрине|Thứ đặt trong tủ kính|شيء في واجهة المحل|Vitrinde duran bir şey|Те, що стоїть у вітрині
Worauf kann man Ware stellen?|¿Sobre qué se puede poner la mercancía?|Onde se pode pôr a mercadoria?|На что можно поставить товар?|Có thể bày hàng trên cái gì?|على ماذا يمكن وضع البضاعة؟|Ürün neyin üstüne konabilir?|На що можна поставити товар?
Ein Produkt in Augenhöhe|Un producto a la altura de los ojos|Um produto à altura dos olhos|Товар на уровне глаз|Sản phẩm ở tầm mắt|منتج على مستوى العين|Göz hizasında bir ürün|Товар на рівні очей
Etwas, das auf einem Preisschild steht|Algo que pone en la etiqueta del precio|Algo que está na etiqueta de preço|Что написано на ценнике|Thứ ghi trên bảng giá|شيء مكتوب على بطاقة السعر|Fiyat etiketinde yazan bir şey|Що написано на ціннику
Etwas, das den Laden schön macht|Algo que hace bonita la tienda|Algo que torna a loja bonita|Что делает магазин красивым|Thứ làm cửa hàng đẹp hơn|شيء يجعل المتجر جميلًا|Mağazayı güzelleştiren bir şey|Те, що робить магазин гарним
Ein Geruch, der zum Kaufen einlädt|Un olor que invita a comprar|Um cheiro que convida a comprar|Запах, который побуждает купить|Mùi hương khiến muốn mua|رائحة تشجع على الشراء|Satın almaya davet eden bir koku|Запах, що спонукає купити
Etwas, das weit hinten im Laden steht|Algo que está al fondo de la tienda|Algo que está ao fundo da loja|То, что стоит в глубине магазина|Thứ để tít phía trong cửa hàng|شيء في آخر المتجر|Mağazanın en arkasında duran bir şey|Те, що стоїть у глибині магазину
Eine Farbe für ein Sonderangebot|Un color para una oferta especial|Uma cor para uma promoção|Цвет для спецпредложения|Một màu dành cho hàng khuyến mãi|لون للعرض الخاص|Kampanya için bir renk|Колір для спеціальної пропозиції
`)},
{id:'lf5',name:'LF 5',kat:L(`
Wo sieht man Werbung?|¿Dónde se ve publicidad?|Onde se vê publicidade?|Где видят рекламу?|Thấy quảng cáo ở đâu?|أين نرى الإعلانات؟|Reklam nerede görülür?|Де бачать рекламу?
Eine Marke aus der Werbung|Una marca de los anuncios|Uma marca da publicidade|Бренд из рекламы|Một thương hiệu trong quảng cáo|ماركة من الإعلانات|Reklamlardan bir marka|Бренд із реклами
Ein Wort, das oft in der Werbung steht|Una palabra frecuente en la publicidad|Uma palavra comum na publicidade|Слово, частое в рекламе|Từ hay gặp trong quảng cáo|كلمة تتكرر في الإعلانات|Reklamlarda sık geçen bir kelime|Слово, часте в рекламі
Eine Aktion, die Kunden in den Laden bringt|Una acción que atrae clientes a la tienda|Uma ação que traz clientes à loja|Акция, которая приводит клиентов|Hoạt động kéo khách đến cửa hàng|فعالية تجذب الزبائن إلى المتجر|Müşteriyi mağazaya çeken bir etkinlik|Акція, що приводить клієнтів
Ein Geschenk für Kunden|Un regalo para los clientes|Uma oferta para os clientes|Подарок для клиентов|Quà tặng cho khách|هدية للزبائن|Müşterilere bir hediye|Подарунок для клієнтів
Eine Verpackung aus dem Laden|Un envase de la tienda|Uma embalagem da loja|Упаковка из магазина|Một loại bao bì trong cửa hàng|نوع تغليف من المتجر|Mağazadan bir ambalaj|Упаковка з магазину
Ein Fest, für das Geschäfte werben|Una fiesta para la que las tiendas hacen publicidad|Uma festa para a qual as lojas fazem publicidade|Праздник, к которому магазины дают рекламу|Dịp lễ cửa hàng hay quảng cáo|مناسبة تعلن لها المتاجر|Mağazaların reklam yaptığı bir bayram|Свято, до якого магазини дають рекламу
Womit bringt man Ware nach Hause zum Kunden?|¿Cómo se lleva la mercancía a casa del cliente?|Como se leva a mercadoria a casa do cliente?|Чем доставляют товар клиенту домой?|Giao hàng đến nhà khách bằng gì?|بماذا تُوصَّل البضاعة إلى بيت الزبون؟|Ürün müşterinin evine neyle götürülür?|Чим доставляють товар клієнту додому?
`)},
{id:'lf6',name:'LF 6',kat:L(`
Etwas, das ein Laden bestellen muss|Algo que una tienda tiene que pedir|Algo que uma loja tem de encomendar|Что магазину нужно заказать|Thứ cửa hàng phải đặt mua|شيء يجب على المتجر طلبه|Bir mağazanın sipariş etmesi gereken bir şey|Що магазину треба замовити
Etwas, das in einem Angebot steht|Algo que aparece en una oferta|Algo que consta numa proposta|Что указано в предложении поставщика|Nội dung có trong bản chào hàng|شيء مذكور في عرض المورّد|Bir teklifte yazan bir şey|Що вказано в пропозиції постачальника
Wo findet man Lieferanten?|¿Dónde se encuentran proveedores?|Onde se encontram fornecedores?|Где найти поставщиков?|Tìm nhà cung cấp ở đâu?|أين تجد المورّدين؟|Tedarikçi nerede bulunur?|Де знайти постачальників?
Was ist bei einem Lieferanten wichtig?|¿Qué es importante en un proveedor?|O que é importante num fornecedor?|Что важно в поставщике?|Điều gì quan trọng ở nhà cung cấp?|ما المهم في المورّد؟|Tedarikçide ne önemlidir?|Що важливо в постачальнику?
Womit bestellt man Ware?|¿Cómo se pide la mercancía?|Como se encomenda mercadoria?|Как заказывают товар?|Đặt hàng bằng cách nào?|كيف تُطلب البضاعة؟|Ürün neyle sipariş edilir?|Як замовляють товар?
Ware, die man nur im Sommer viel braucht|Mercancía muy pedida solo en verano|Mercadoria muito procurada só no verão|Товар, нужный в основном летом|Hàng chỉ cần nhiều vào mùa hè|بضاعة نحتاجها كثيرًا في الصيف فقط|Sadece yazın çok gereken bir ürün|Товар, потрібний переважно влітку
Ware, die schnell schlecht wird|Mercancía que se estropea rápido|Mercadoria que se estraga depressa|Товар, который быстро портится|Hàng nhanh hỏng|بضاعة تفسد بسرعة|Çabuk bozulan bir ürün|Товар, що швидко псується
Womit fährt die Ware zum Laden?|¿En qué viaja la mercancía a la tienda?|Em que vai a mercadoria para a loja?|На чём товар едет в магазин?|Hàng đến cửa hàng bằng gì?|بماذا تصل البضاعة إلى المتجر؟|Ürün mağazaya neyle gelir?|Чим товар їде до магазину?
`)},
{id:'lf7',name:'LF 7',kat:L(`
Etwas, das man im Lager findet|Algo que se encuentra en el almacén|Algo que se encontra no armazém|То, что есть на складе|Thứ có trong kho|شيء تجده في المستودع|Depoda bulunan bir şey|Те, що є на складі
Was prüft man bei einer Lieferung?|¿Qué se revisa al recibir un pedido?|O que se verifica numa entrega?|Что проверяют при поставке?|Kiểm tra gì khi nhận hàng?|ماذا نفحص عند استلام البضاعة؟|Teslimatta ne kontrol edilir?|Що перевіряють під час поставки?
Ein Fehler an gelieferter Ware|Un defecto en la mercancía recibida|Um defeito na mercadoria entregue|Дефект доставленного товара|Một lỗi của hàng giao đến|عيب في البضاعة المستلمة|Teslim edilen üründe bir kusur|Дефект доставленого товару
Etwas, womit man schwere Kisten bewegt|Algo para mover cajas pesadas|Algo para mover caixas pesadas|Чем перемещают тяжёлые коробки|Dụng cụ chuyển thùng nặng|شيء ننقل به الصناديق الثقيلة|Ağır kolileri taşımaya yarayan bir şey|Чим переміщують важкі коробки
Etwas, das kalt gelagert wird|Algo que se guarda en frío|Algo que se guarda no frio|Что хранят в холоде|Thứ phải bảo quản lạnh|شيء يُخزَّن باردًا|Soğukta saklanan bir şey|Що зберігають у холоді
Eine Gefahr im Lager|Un peligro en el almacén|Um perigo no armazém|Опасность на складе|Mối nguy trong kho|خطر في المستودع|Depoda bir tehlike|Небезпека на складі
Schutzkleidung bei der Arbeit|Ropa de protección en el trabajo|Vestuário de proteção no trabalho|Защитная одежда на работе|Đồ bảo hộ lao động|ملابس وقاية في العمل|İş yerinde koruyucu giysi|Захисний одяг на роботі
Wie pflegt man Ware?|¿Cómo se cuida la mercancía?|Como se cuida da mercadoria?|Как ухаживают за товаром?|Chăm sóc hàng hóa thế nào?|كيف نعتني بالبضاعة؟|Ürünün bakımı nasıl yapılır?|Як доглядають за товаром?
`)},
{id:'lf8',name:'LF 8',kat:L(`
Etwas, das man bei der Inventur zählt|Algo que se cuenta en el inventario|Algo que se conta no inventário|Что считают при инвентаризации|Thứ được đếm khi kiểm kê|شيء نعدّه أثناء الجرد|Envanterde sayılan bir şey|Що рахують під час інвентаризації
Warum fehlt Ware?|¿Por qué falta mercancía?|Porque falta mercadoria?|Почему не хватает товара?|Vì sao hàng bị thiếu?|لماذا تنقص البضاعة؟|Ürün neden eksik çıkar?|Чому бракує товару?
Womit zählt man Ware?|¿Con qué se cuenta la mercancía?|Com que se conta a mercadoria?|Чем считают товар?|Đếm hàng bằng gì?|بماذا نعدّ البضاعة؟|Ürün neyle sayılır?|Чим рахують товар?
Etwas, das dem Laden gehört|Algo que pertenece a la tienda|Algo que pertence à loja|Что принадлежит магазину|Thứ thuộc về cửa hàng|شيء يملكه المتجر|Mağazaya ait bir şey|Що належить магазину
Ein Laden muss Geld bezahlen für …|Una tienda tiene que pagar dinero por …|Uma loja tem de pagar dinheiro por …|Магазин платит деньги за …|Cửa hàng phải trả tiền cho …|يدفع المتجر المال مقابل …|Mağaza şunun için para öder: …|Магазин платить гроші за …
Womit verdient ein Laden Geld?|¿Con qué gana dinero una tienda?|Como ganha dinheiro uma loja?|На чём магазин зарабатывает?|Cửa hàng kiếm tiền nhờ gì?|من ماذا يربح المتجر المال؟|Mağaza neyden para kazanır?|На чому магазин заробляє?
Ein Papier mit Zahlen im Büro|Un papel con números en la oficina|Um papel com números no escritório|Бумага с цифрами в офисе|Giấy tờ có con số ở văn phòng|ورقة فيها أرقام في المكتب|Ofiste rakamlı bir kâğıt|Папір із цифрами в офісі
Etwas, das man zum Rechnen braucht|Algo que se necesita para calcular|Algo que se precisa para calcular|Что нужно для расчётов|Thứ cần để tính toán|شيء نحتاجه للحساب|Hesap yapmak için gereken bir şey|Що потрібно для обчислень
`)},
{id:'lf9',name:'LF 9',kat:L(`
Etwas, das oft billiger wird|Algo que a menudo baja de precio|Algo que muitas vezes fica mais barato|Что часто дешевеет|Thứ hay được giảm giá|شيء يُخفَّض سعره كثيرًا|Sık sık ucuzlayan bir şey|Що часто дешевшає
Etwas, das sehr teuer ist|Algo que es muy caro|Algo que é muito caro|Что-то очень дорогое|Thứ rất đắt|شيء غالٍ جدًا|Çok pahalı bir şey|Щось дуже дороге
Etwas unter 1 Euro|Algo por menos de 1 euro|Algo abaixo de 1 euro|Что-то дешевле 1 евро|Thứ dưới 1 euro|شيء بأقل من يورو واحد|1 eurodan ucuz bir şey|Щось дешевше 1 євро
Ein Wort für eine Preisaktion|Una palabra para una oferta de precio|Uma palavra para uma promoção de preço|Слово для ценовой акции|Một từ chỉ đợt giảm giá|كلمة تعني تخفيض الأسعار|İndirim kampanyası için bir kelime|Слово для цінової акції
Kosten, die in einem Preis stecken|Costes incluidos en un precio|Custos incluídos num preço|Расходы, заложенные в цену|Chi phí nằm trong giá bán|تكاليف داخلة في السعر|Fiyatın içindeki bir maliyet|Витрати, закладені в ціну
Wann werden Sachen billiger?|¿Cuándo bajan los precios?|Quando ficam as coisas mais baratas?|Когда вещи дешевеют?|Khi nào đồ rẻ đi?|متى تصبح الأشياء أرخص؟|Eşyalar ne zaman ucuzlar?|Коли речі дешевшають?
Etwas, das man nach Gewicht bezahlt|Algo que se paga por peso|Algo que se paga ao peso|Что продают на вес|Thứ tính tiền theo cân|شيء ندفع ثمنه حسب الوزن|Ağırlığa göre ödenen bir şey|Що продають на вагу
Warum ist ein Preis hoch?|¿Por qué un precio es alto?|Porque é um preço alto?|Почему цена высокая?|Vì sao giá cao?|لماذا يكون السعر مرتفعًا؟|Fiyat neden yüksek olur?|Чому ціна висока?
`)},
{id:'lf10',name:'LF 10',kat:L(`
Ein Grund für eine Reklamation|Un motivo de reclamación|Um motivo de reclamação|Причина рекламации|Lý do khiếu nại|سبب للشكوى|Bir şikâyet nedeni|Причина рекламації
Etwas, das Kunden oft umtauschen|Algo que los clientes suelen cambiar|Algo que os clientes trocam muitas vezes|Что клиенты часто обменивают|Thứ khách hay đổi lại|شيء يستبدله الزبائن كثيرًا|Müşterilerin sık değiştirdiği bir şey|Що клієнти часто обмінюють
Was sagt man zu einem wütenden Kunden?|¿Qué se le dice a un cliente enfadado?|O que se diz a um cliente zangado?|Что сказать сердитому клиенту?|Nói gì với khách đang giận?|ماذا تقول لزبون غاضب؟|Kızgın müşteriye ne denir?|Що сказати сердитому клієнтові?
Etwas, das oft gestohlen wird|Algo que se roba a menudo|Algo que é muitas vezes roubado|Что часто воруют|Thứ hay bị lấy cắp|شيء يُسرق كثيرًا|Sık çalınan bir şey|Що часто крадуть
Ein Typ von Kunde|Un tipo de cliente|Um tipo de cliente|Тип клиента|Một kiểu khách hàng|نوع من الزبائن|Bir müşteri tipi|Тип клієнта
Wann ist der Laden sehr voll?|¿Cuándo está la tienda muy llena?|Quando está a loja muito cheia?|Когда в магазине очень людно?|Khi nào cửa hàng rất đông?|متى يكون المتجر مزدحمًا جدًا؟|Mağaza ne zaman çok kalabalık olur?|Коли в магазині дуже людно?
Ein Geschenk, das man einpacken lässt|Un regalo que se pide envolver|Um presente que se manda embrulhar|Подарок, который просят упаковать|Món quà được nhờ gói|هدية نطلب تغليفها|Paketletilen bir hediye|Подарунок, який просять запакувати
Wer hilft bei Ärger im Laden?|¿Quién ayuda si hay problemas en la tienda?|Quem ajuda em caso de problemas na loja?|Кто поможет при конфликте в магазине?|Ai giúp khi có rắc rối ở cửa hàng?|من يساعد عند حدوث مشكلة في المتجر؟|Mağazada sorun olunca kim yardım eder?|Хто допоможе в разі конфлікту в магазині?
`)},
{id:'alltag',name:'Alltag',kat:L(`
Etwas zum Frühstück|Algo para desayunar|Algo para o pequeno-almoço|Что едят на завтрак|Món ăn sáng|شيء للفطور|Kahvaltılık bir şey|Щось на сніданок
Ein Tier|Un animal|Um animal|Животное|Một con vật|حيوان|Bir hayvan|Тварина
Etwas in deiner Tasche|Algo en tu bolso|Algo no teu saco|Что лежит в твоей сумке|Thứ trong túi của bạn|شيء في حقيبتك|Çantandaki bir şey|Що лежить у твоїй сумці
Etwas, das man am Meer sieht|Algo que se ve en el mar|Algo que se vê no mar|Что видно на море|Thứ thấy ở biển|شيء تراه عند البحر|Denizde görülen bir şey|Що видно на морі
Ein Getränk|Una bebida|Uma bebida|Напиток|Một loại đồ uống|مشروب|Bir içecek|Напій
Etwas, das man am Wochenende macht|Algo que se hace el fin de semana|Algo que se faz ao fim de semana|Что делают на выходных|Việc làm vào cuối tuần|شيء نفعله في عطلة نهاية الأسبوع|Hafta sonu yapılan bir şey|Що роблять на вихідних
Eine Obstsorte|Una fruta|Uma fruta|Фрукт|Một loại trái cây|نوع من الفاكهة|Bir meyve|Фрукт
Etwas, das man oft verliert|Algo que se pierde a menudo|Algo que se perde muitas vezes|Что часто теряют|Thứ hay bị mất|شيء نضيّعه كثيرًا|Sık kaybedilen bir şey|Що часто гублять
`)}
]};
})();
