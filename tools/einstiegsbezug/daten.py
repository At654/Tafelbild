# -*- coding: utf-8 -*-
"""Einstiegsbezug der Arbeitsblätter: Papier- oder Digital-Einstieg.

Jedes Arbeitsblatt enthält eine Aufgabe, die sich auf den Einstieg der Stunde
bezieht. Die Originaldateien passen zum Papier-Einstieg. Für die Module unten
erzeugt build.py zusätzlich eine Fassung „Einstieg digital“:

  <Modul>_Einstieg-digital.pdf                 (Arbeitsblatt als PDF)
  <Arbeitsblatt>_Einstieg-digital.html         (digitale/interaktive/Online-Arbeitsblätter)

Aufbau eines Eintrags:
  dig   – Name des digitalen Einstiegs (für Stundenplan und Übersicht)
  datei – Datei des digitalen Einstiegs
  r     – Ersetzungen (alt, neu, Übersetzungen). „alt“ steht wörtlich im
          Arbeitsblatt (PDF-Zeilen mit Leerzeichen verbunden). Die Antwortfelder
          (Tabellen, Linien) bleiben gleich, damit beide Fassungen dieselbe
          Lösung haben.
Übersetzungen: ar vi uk pt es ru tr (Tigrinya wird nicht mehr gebraucht,
dort steht dann der deutsche Text).
"""

M = {}

# ───────────────────────────── LF 1 ─────────────────────────────
M['LF1_M_1'] = dict(dig='Live-App „Wer gibt wem was?“', datei='LF1_M_1_Live-App.html', r=[
 ('Das Wollknäuel-Spiel', 'Die Live-App: Wer gibt wem was?', dict(
   ar='التطبيق المباشر: من يعطي ماذا لمن؟', vi='Ứng dụng trực tiếp: Ai cho ai cái gì?', uk='Live-додаток: хто кому що дає?',
   pt='A app ao vivo: quem dá o quê a quem?', es='La app en vivo: ¿quién da qué a quién?', ru='Live-приложение: кто кому что даёт?', tr='Canlı uygulama: Kim kime ne veriyor?')),
 ('Eure Klasse spielt die Wirtschaft nach: Eine Hälfte sind private Haushalte, die andere Hälfte Unternehmen. Wer etwas gibt, wirft das Wollknäuel weiter und sagt, was er gibt.',
  'Eure Klasse hat die Wirtschaft mit der Live-App nachgespielt: Jede Person hatte am Handy eine Rolle als Haushalt oder Unternehmen. Die Tafel hat gezeigt, wer wem etwas gibt.', dict(
   ar='مثّل صفّكم الاقتصاد باستخدام التطبيق المباشر: كان لكل شخص على الهاتف دور أسرة أو شركة. وأظهرت السبورة من يعطي ماذا لمن.',
   vi='Lớp các bạn đã đóng vai nền kinh tế bằng ứng dụng trực tiếp: Mỗi người có một vai trên điện thoại là hộ gia đình hoặc doanh nghiệp. Bảng đã cho thấy ai cho ai cái gì.',
   uk='Ваш клас відтворив економіку за допомогою live-додатка: кожен мав на телефоні роль домогосподарства або підприємства. Дошка показувала, хто кому що дає.',
   pt='A vossa turma representou a economia com a app ao vivo: cada pessoa tinha no telemóvel o papel de família ou de empresa. O quadro mostrou quem dá o quê a quem.',
   es='Vuestra clase representó la economía con la app en vivo: cada persona tenía en el móvil el papel de hogar o de empresa. La pizarra mostró quién da qué a quién.',
   ru='Ваш класс разыграл экономику с помощью live-приложения: у каждого на телефоне была роль домохозяйства или предприятия. Доска показывала, кто кому что даёт.',
   tr='Sınıfınız ekonomiyi canlı uygulamayla canlandırdı: Herkesin telefonda hane ya da işletme rolü vardı. Tahta kimin kime ne verdiğini gösterdi.')),
 ('2.1 Was ist durch das Wollknäuel entstanden? Beschreibe das Bild in einem Satz.',
  '2.1 Was ist an der Tafel entstanden? Beschreibe das Bild in einem Satz.', dict(
   ar='2.1 ماذا ظهر على السبورة؟ صِف الصورة في جملة واحدة.', vi='2.1 Trên bảng đã hiện ra hình gì? Hãy mô tả hình đó trong một câu.',
   uk='2.1 Що з’явилося на дошці? Опиши картинку одним реченням.', pt='2.1 O que apareceu no quadro? Descreve a imagem numa frase.',
   es='2.1 ¿Qué apareció en la pizarra? Describe la imagen en una frase.', ru='2.1 Что появилось на доске? Опиши картинку одним предложением.',
   tr='2.1 Tahtada ne oluştu? Resmi bir cümleyle anlat.')),
])

M['LF1_M_2'] = dict(dig='Einstieg live „Die Weltreise der Jeans“', datei='LF1_M_2_Einstieg_live.html', r=[
 ('Der Weg der Jeans', 'Die Weltreise der Jeans', dict(
   ar='رحلة الجينز حول العالم', vi='Chuyến du lịch vòng quanh thế giới của chiếc quần jeans', uk='Навколосвітня подорож джинсів',
   pt='A volta ao mundo das calças de ganga', es='La vuelta al mundo de los vaqueros', ru='Кругосветное путешествие джинсов', tr='Kotun dünya turu')),
 ('Legt mit den Bildkarten den Weg einer Jeans – von der Baumwolle bis in deinen Kleiderschrank. Schreib danach die Stationen in der richtigen Reihenfolge auf.',
  'Im Live-Einstieg habt ihr die Weltreise einer Jeans verfolgt – vom Baumwollfeld bis in deinen Kleiderschrank. Schreib die Stationen in der richtigen Reihenfolge auf.', dict(
   ar='في المدخل المباشر تابعتم رحلة الجينز حول العالم، من حقل القطن حتى خزانة ملابسك. اكتب المراحل بالترتيب الصحيح.',
   vi='Trong phần mở đầu trực tiếp, các bạn đã theo dõi chuyến du lịch của chiếc quần jeans – từ cánh đồng bông đến tủ quần áo của bạn. Hãy viết các chặng theo đúng thứ tự.',
   uk='У live-вступі ви простежили навколосвітню подорож джинсів – від бавовняного поля до твоєї шафи. Запиши етапи в правильному порядку.',
   pt='Na introdução ao vivo seguiram a volta ao mundo de umas calças de ganga – do campo de algodão até ao teu armário. Escreve as etapas pela ordem certa.',
   es='En la introducción en vivo seguisteis la vuelta al mundo de unos vaqueros, desde el campo de algodón hasta tu armario. Escribe las etapas en el orden correcto.',
   ru='Во вступлении в live-формате вы проследили кругосветное путешествие джинсов – от хлопкового поля до твоего шкафа. Запиши этапы в правильном порядке.',
   tr='Canlı girişte bir kotun dünya turunu takip ettiniz – pamuk tarlasından dolabına kadar. Durakları doğru sırayla yaz.')),
])

M['LF1_M_3'] = dict(dig='Einstieg live „Wünsch dir was!“', datei='LF1_M_3_Einstieg_live.html', r=[
 ('Trimino der Bedürfnisse', 'Wünsch dir was!', dict(
   ar='تمنَّ ما تشاء!', vi='Hãy ước điều gì đó!', uk='Загадай бажання!', pt='Pede um desejo!', es='¡Pide un deseo!', ru='Загадай желание!', tr='Bir dilek tut!')),
 ('Legt zu zweit das Trimino: Jedes Beispiel muss an seinem Oberbegriff liegen. Tipp: Kanten ohne Wörter kommen nach außen, am Ende entsteht ein großes Dreieck. Auf dem Blatt mit Hilfe sind diese Kanten dick markiert. Schreibt danach zu jeder Bedürfnisart ein Beispiel aus eurem eigenen Leben auf.',
  'Im Live-Einstieg habt ihr gesammelt, was ihr euch für 1.000 Euro kaufen würdet, und die Wünsche nach Dringlichkeit geordnet. Schau dir die Wortwolke noch einmal an. Schreibt danach zu jeder Bedürfnisart ein Beispiel aus eurem eigenen Leben auf.', dict(
   ar='في المدخل المباشر جمعتم ما ستشترونه بـ 1000 يورو، ورتّبتم الرغبات حسب أهميتها. انظر إلى سحابة الكلمات مرة أخرى. ثم اكتبوا لكل نوع من الحاجات مثالاً من حياتكم.',
   vi='Trong phần mở đầu trực tiếp, các bạn đã thu thập những gì mình sẽ mua với 1.000 euro và sắp xếp mong muốn theo mức độ cấp thiết. Hãy xem lại đám mây từ. Sau đó viết cho mỗi loại nhu cầu một ví dụ từ cuộc sống của các bạn.',
   uk='У live-вступі ви зібрали, що купили б за 1 000 євро, і впорядкували бажання за терміновістю. Ще раз подивись на хмару слів. Потім запишіть до кожного виду потреб приклад із власного життя.',
   pt='Na introdução ao vivo juntaram o que comprariam com 1000 euros e ordenaram os desejos pela urgência. Volta a ver a nuvem de palavras. Depois escrevam um exemplo da vossa vida para cada tipo de necessidade.',
   es='En la introducción en vivo reunisteis lo que compraríais con 1.000 euros y ordenasteis los deseos por urgencia. Vuelve a mirar la nube de palabras. Después escribid un ejemplo de vuestra vida para cada tipo de necesidad.',
   ru='Во вступлении в live-формате вы собрали, что купили бы на 1 000 евро, и упорядочили желания по срочности. Ещё раз посмотри на облако слов. Затем запишите для каждого вида потребностей пример из своей жизни.',
   tr='Canlı girişte 1.000 euroyla ne alacağınızı topladınız ve dilekleri aciliyete göre sıraladınız. Kelime bulutuna bir kez daha bak. Sonra her ihtiyaç türü için kendi hayatınızdan bir örnek yazın.')),
])

M['LF1_M_5'] = dict(dig='Popcorn-Börse (Live-App)', datei='LF1_M_5_Popcornborse.html', r=[
 ('Die Popcorn-Börse', 'Die Popcorn-Börse am Handy', dict(
   ar='بورصة الفشار على الهاتف', vi='Sàn giao dịch bỏng ngô trên điện thoại', uk='Біржа попкорну в телефоні', pt='A bolsa de pipocas no telemóvel',
   es='La bolsa de palomitas en el móvil', ru='Биржа попкорна в телефоне', tr='Telefonda patlamış mısır borsası')),
 ('Ihr seid Käufer und Verkäufer auf einem Popcorn-Markt. Jeder hat eine Karte mit seinem Höchstpreis (Käufer) oder Mindestpreis (Verkäufer). Handelt drei Runden lang. Jeder Abschluss kommt an die Tafel.',
  'Ihr wart Käufer und Verkäufer auf dem Popcorn-Markt am Handy. Jeder hatte einen Höchstpreis (Käufer) oder Mindestpreis (Verkäufer). Die App hat jeden Abschluss an der Tafel gezeigt. Trag drei Runden ein.', dict(
   ar='كنتم مشترين وبائعين في سوق الفشار على الهاتف. كان لكل شخص سعر أقصى (المشتري) أو سعر أدنى (البائع). عرض التطبيق كل صفقة على السبورة. سجّل ثلاث جولات.',
   vi='Các bạn là người mua và người bán ở chợ bỏng ngô trên điện thoại. Mỗi người có giá cao nhất (người mua) hoặc giá thấp nhất (người bán). Ứng dụng đã hiện mọi giao dịch lên bảng. Hãy ghi ba vòng.',
   uk='Ви були покупцями й продавцями на ринку попкорну в телефоні. Кожен мав найвищу ціну (покупець) або найнижчу ціну (продавець). Додаток показував кожну угоду на дошці. Запиши три раунди.',
   pt='Foram compradores e vendedores no mercado de pipocas no telemóvel. Cada um tinha um preço máximo (comprador) ou mínimo (vendedor). A app mostrou cada negócio no quadro. Regista três rondas.',
   es='Erais compradores y vendedores en el mercado de palomitas en el móvil. Cada uno tenía un precio máximo (comprador) o mínimo (vendedor). La app mostró cada trato en la pizarra. Anota tres rondas.',
   ru='Вы были покупателями и продавцами на рынке попкорна в телефоне. У каждого была максимальная (покупатель) или минимальная цена (продавец). Приложение показывало каждую сделку на доске. Запиши три раунда.',
   tr='Telefondaki patlamış mısır pazarında alıcı ve satıcıydınız. Herkesin bir en yüksek fiyatı (alıcı) ya da en düşük fiyatı (satıcı) vardı. Uygulama her anlaşmayı tahtada gösterdi. Üç turu yaz.')),
])

M['LF1_M_7'] = dict(dig='Live-App „Outlet-Tour“', datei='LF1_M_7_Live-App_Outlet-Tour.html', r=[
 ('Die Outlet-Tour', 'Die Outlet-Tour am Handy', dict(
   ar='جولة المتجر المخفّض على الهاتف', vi='Chuyến tham quan outlet trên điện thoại', uk='Тур аутлетом у телефоні', pt='O passeio ao outlet no telemóvel',
   es='El recorrido por el outlet en el móvil', ru='Тур по аутлету в телефоне', tr='Telefonda outlet turu')),
 ('Lies die drei Stationskarten. Was muss Lena im Outlet selbst erledigen, was der Modeladen für Tom übernimmt? Sammle mindestens vier Unterschiede.',
  'Denk an die drei Stationen der Outlet-Tour am Handy. Was muss Lena im Outlet selbst erledigen, was der Modeladen für Tom übernimmt? Sammle mindestens vier Unterschiede.', dict(
   ar='تذكّر المحطات الثلاث لجولة المتجر المخفّض على الهاتف. ماذا يجب على لينا أن تفعل بنفسها في المتجر، وماذا يتولى متجر الأزياء عن توم؟ اجمع أربعة فروق على الأقل.',
   vi='Hãy nhớ lại ba trạm của chuyến tham quan outlet trên điện thoại. Lena phải tự làm gì ở outlet, còn cửa hàng thời trang làm gì giúp Tom? Hãy tìm ít nhất bốn điểm khác nhau.',
   uk='Згадай три станції туру аутлетом у телефоні. Що Лена мусить робити в аутлеті сама, а що магазин одягу робить для Тома? Збери щонайменше чотири відмінності.',
   pt='Lembra-te das três estações do passeio ao outlet no telemóvel. O que tem a Lena de fazer sozinha no outlet e o que faz a loja de moda pelo Tom? Junta pelo menos quatro diferenças.',
   es='Piensa en las tres estaciones del recorrido por el outlet en el móvil. ¿Qué tiene que hacer Lena sola en el outlet y qué hace la tienda de moda por Tom? Reúne al menos cuatro diferencias.',
   ru='Вспомни три станции тура по аутлету в телефоне. Что Лена должна делать в аутлете сама, а что магазин одежды делает для Тома? Найди не менее четырёх различий.',
   tr='Telefondaki outlet turunun üç durağını düşün. Lena outlette neyi kendisi yapmak zorunda, moda mağazası Tom için neyi üstleniyor? En az dört fark topla.')),
])

M['LF1_M_8'] = dict(dig='Live-App „Sortiments-Detektive“', datei='LF1_M_8_Live-App.html', r=[
 ('Tütenrätsel und Sortiments-Kreuz', 'Sortiments-Detektive und Sortiments-Kreuz', dict(
   ar='محققو التشكيلة وصليب التشكيلة', vi='Thám tử hàng hóa và chữ thập danh mục hàng', uk='Детективи асортименту і хрест асортименту',
   pt='Detetives do sortido e cruz do sortido', es='Detectives del surtido y cruz del surtido', ru='Детективы ассортимента и крест ассортимента', tr='Ürün çeşidi dedektifleri ve çeşit haçı')),
 ('Eure Tüte kommt aus einem Geschäft. Haltet euer Ergebnis fest und klebt das Schildchen ins Sortiments-Kreuz an der Tafel.',
  'In der Live-App habt ihr Geschäfte untersucht und ins Sortiments-Kreuz an der Tafel eingeordnet. Haltet euer Ergebnis fest.', dict(
   ar='في التطبيق المباشر فحصتم متاجر ورتّبتموها في صليب التشكيلة على السبورة. سجّلوا نتيجتكم.',
   vi='Trong ứng dụng trực tiếp, các bạn đã xem xét các cửa hàng và xếp chúng vào chữ thập danh mục hàng trên bảng. Hãy ghi lại kết quả.',
   uk='У live-додатку ви досліджували магазини й розміщували їх на хресті асортименту на дошці. Запишіть свій результат.',
   pt='Na app ao vivo analisaram lojas e colocaram-nas na cruz do sortido no quadro. Registem o vosso resultado.',
   es='En la app en vivo analizasteis tiendas y las colocasteis en la cruz del surtido de la pizarra. Anotad vuestro resultado.',
   ru='В live-приложении вы исследовали магазины и расположили их на кресте ассортимента на доске. Запишите свой результат.',
   tr='Canlı uygulamada mağazaları incelediniz ve tahtadaki çeşit haçına yerleştirdiniz. Sonucunuzu yazın.')),
 ('Unsere Tüte', 'Unser Fall', dict(ar='حالتنا', vi='Trường hợp của chúng tôi', uk='Наш випадок', pt='O nosso caso', es='Nuestro caso', ru='Наш случай', tr='Bizim durumumuz')),
 ('Tüte ___', 'Fall ___', dict(ar='الحالة ___', vi='Trường hợp ___', uk='Випадок ___', pt='Caso ___', es='Caso ___', ru='Случай ___', tr='Durum ___')),
])

M['LF1_M_9'] = dict(dig='Einstieg live „Wo eröffnen wir?“', datei='LF1_M_9_Einstieg_live_uebersetzt.html', r=[
 ('Wo würdest du deinen Laden eröffnen?', 'Wo eröffnen wir?', dict(
   ar='أين نفتتح المتجر؟', vi='Chúng ta mở cửa hàng ở đâu?', uk='Де ми відкриємо магазин?', pt='Onde abrimos a loja?', es='¿Dónde abrimos la tienda?', ru='Где мы откроем магазин?', tr='Mağazayı nerede açıyoruz?')),
 ('Eure Gruppe bekommt zwei Geschäftskarten. Wählt für jedes Geschäft einen der vier Standorte A bis D und begründet eure Wahl.',
  'Im Live-Einstieg habt ihr einen neuen Laden in Bremerhaven geplant. Nennt zwei Geschäfte, wählt jeweils Innenstadt oder Stadtrand und begründet eure Wahl.', dict(
   ar='في المدخل المباشر خططتم لمتجر جديد في بريمرهافن. اذكروا متجرين، واختاروا لكل منهما وسط المدينة أو أطراف المدينة، وعلّلوا اختياركم.',
   vi='Trong phần mở đầu trực tiếp, các bạn đã lên kế hoạch cho một cửa hàng mới ở Bremerhaven. Hãy nêu hai cửa hàng, chọn trung tâm thành phố hoặc ngoại ô cho mỗi cửa hàng và giải thích lựa chọn.',
   uk='У live-вступі ви планували новий магазин у Бремергафені. Назвіть два магазини, оберіть для кожного центр міста або околицю й обґрунтуйте вибір.',
   pt='Na introdução ao vivo planearam uma nova loja em Bremerhaven. Indiquem duas lojas, escolham para cada uma o centro ou a periferia e justifiquem a escolha.',
   es='En la introducción en vivo planificasteis una tienda nueva en Bremerhaven. Nombrad dos tiendas, elegid para cada una el centro o las afueras y justificad la elección.',
   ru='Во вступлении в live-формате вы планировали новый магазин в Бремерхафене. Назовите два магазина, выберите для каждого центр или окраину и обоснуйте выбор.',
   tr='Canlı girişte Bremerhaven’da yeni bir mağaza planladınız. İki mağaza söyleyin, her biri için şehir merkezini ya da şehir kenarını seçin ve seçiminizi gerekçelendirin.')),
])

M['LF1_M_10'] = dict(dig='Einstieg live „Der große Umbau“', datei='LF1_M_10_Einstieg_live.html', r=[
 ('Drei Ecken, drei Verkaufsformen', 'Der große Umbau', dict(
   ar='إعادة البناء الكبيرة', vi='Cuộc cải tạo lớn', uk='Велика перебудова', pt='A grande remodelação', es='La gran reforma', ru='Большая перестройка', tr='Büyük tadilat')),
 ('Deine Lehrkraft nennt Waren. Geh in die Ecke, in der du die Ware verkaufen würdest. Notiere zu jeder Ecke zwei Waren und warum sie dort hingehören.',
  'Im Live-Einstieg habt ihr beim Umbau des Schuhhauses Waren den Verkaufsformen zugeordnet. Notiere zu jeder Form zwei Waren und warum sie dort hingehören.', dict(
   ar='في المدخل المباشر، أثناء إعادة بناء متجر الأحذية، ربطتم السلع بأشكال البيع. اكتب لكل شكل سلعتين ولماذا تنتميان إليه.',
   vi='Trong phần mở đầu trực tiếp, khi cải tạo cửa hàng giày, các bạn đã xếp hàng hóa vào các hình thức bán hàng. Hãy ghi cho mỗi hình thức hai món hàng và lý do.',
   uk='У live-вступі під час перебудови взуттєвого магазину ви розподіляли товари за формами продажу. Запиши до кожної форми два товари і чому вони туди належать.',
   pt='Na introdução ao vivo, na remodelação da sapataria, associaram produtos às formas de venda. Anota para cada forma dois produtos e porque pertencem lá.',
   es='En la introducción en vivo, en la reforma de la zapatería, asignasteis productos a las formas de venta. Anota para cada forma dos productos y por qué van ahí.',
   ru='Во вступлении в live-формате при перестройке обувного магазина вы распределяли товары по формам продажи. Запиши для каждой формы два товара и почему они туда относятся.',
   tr='Canlı girişte ayakkabı mağazasının tadilatında ürünleri satış şekillerine atadınız. Her şekil için iki ürün ve neden oraya ait olduklarını yaz.')),
 ('Ecke 1: Die Verkäuferin gibt mir die Ware.', 'Form 1: Die Verkäuferin gibt mir die Ware.', dict(
   ar='الشكل 1: البائعة تعطيني السلعة.', vi='Hình thức 1: Nhân viên bán hàng đưa hàng cho tôi.', uk='Форма 1: Продавчиня дає мені товар.', pt='Forma 1: A vendedora dá-me o produto.',
   es='Forma 1: La vendedora me da el producto.', ru='Форма 1: Продавщица даёт мне товар.', tr='Şekil 1: Satıcı ürünü bana verir.')),
 ('Ecke 2: Ich schaue mir die Ware selbst an und frage bei Bedarf.', 'Form 2: Ich schaue mir die Ware selbst an und frage bei Bedarf.', dict(
   ar='الشكل 2: أنظر إلى السلعة بنفسي وأسأل عند الحاجة.', vi='Hình thức 2: Tôi tự xem hàng và hỏi khi cần.', uk='Форма 2: Я сам(а) роздивляюся товар і питаю за потреби.',
   pt='Forma 2: Vejo o produto sozinho e pergunto se precisar.', es='Forma 2: Miro el producto yo mismo y pregunto si lo necesito.', ru='Форма 2: Я сам(а) смотрю товар и спрашиваю при необходимости.',
   tr='Şekil 2: Ürüne kendim bakarım, gerekirse sorarım.')),
 ('Ecke 3: Ich nehme die Ware selbst und gehe zur Kasse.', 'Form 3: Ich nehme die Ware selbst und gehe zur Kasse.', dict(
   ar='الشكل 3: آخذ السلعة بنفسي وأذهب إلى الصندوق.', vi='Hình thức 3: Tôi tự lấy hàng và đi ra quầy thu ngân.', uk='Форма 3: Я сам(а) беру товар і йду до каси.',
   pt='Forma 3: Pego no produto sozinho e vou à caixa.', es='Forma 3: Cojo el producto yo mismo y voy a la caja.', ru='Форма 3: Я сам(а) беру товар и иду на кассу.',
   tr='Şekil 3: Ürünü kendim alır ve kasaya giderim.')),
 ('Ecke', 'Form', dict(ar='الشكل', vi='Hình thức', uk='Форма', pt='Forma', es='Forma', ru='Форма', tr='Şekil')),
])

M['LF1_M_11'] = dict(dig='Einstieg live „Ziel-Tauziehen“', datei='LF1_M_11_Einstieg_live.html', r=[
 ('Was will mein Betrieb?', 'Ziel-Tauziehen: Was will mein Betrieb?', dict(
   ar='شدّ الحبل بين الأهداف: ماذا تريد شركتي؟', vi='Kéo co mục tiêu: Doanh nghiệp của tôi muốn gì?', uk='Перетягування цілей: чого хоче моє підприємство?',
   pt='Cabo de guerra dos objetivos: o que quer a minha empresa?', es='Tira y afloja de objetivos: ¿qué quiere mi empresa?', ru='Перетягивание целей: чего хочет моё предприятие?',
   tr='Hedef halat çekme: İşletmem ne istiyor?')),
 ('Deine Lehrkraft zeigt acht Zielkarten. Welche drei Ziele sind deinem Betrieb am wichtigsten? Welche sind dir selbst am wichtigsten? Vergleicht in der Klasse.',
  'Denk an die Wortwolke aus dem Live-Einstieg. Welche drei Ziele sind deinem Betrieb am wichtigsten? Welche sind dir selbst am wichtigsten? Vergleicht in der Klasse.', dict(
   ar='تذكّر سحابة الكلمات من المدخل المباشر. ما الأهداف الثلاثة الأهم لشركتك؟ وما الأهم بالنسبة لك؟ قارنوا في الصف.',
   vi='Hãy nhớ lại đám mây từ trong phần mở đầu trực tiếp. Ba mục tiêu nào quan trọng nhất với doanh nghiệp của bạn? Mục tiêu nào quan trọng nhất với chính bạn? Hãy so sánh trong lớp.',
   uk='Згадай хмару слів із live-вступу. Які три цілі найважливіші для твого підприємства? Які найважливіші для тебе? Порівняйте в класі.',
   pt='Lembra-te da nuvem de palavras da introdução ao vivo. Quais são os três objetivos mais importantes para a tua empresa? E para ti? Comparem na turma.',
   es='Piensa en la nube de palabras de la introducción en vivo. ¿Qué tres objetivos son los más importantes para tu empresa? ¿Y para ti? Comparad en clase.',
   ru='Вспомни облако слов из вступления в live-формате. Какие три цели важнее всего для твоего предприятия? А для тебя? Сравните в классе.',
   tr='Canlı girişteki kelime bulutunu düşün. İşletmen için en önemli üç hedef hangileri? Senin için hangileri en önemli? Sınıfta karşılaştırın.')),
])

M['LF1_M_12'] = dict(dig='Organisations-Arena (Einstieg live)', datei='LF1_M_12_Einstieg_live_uebersetzt.html', r=[
 ('Wer macht was im Central-Supermarkt?', 'Wer macht was? Die Organisations-Arena', dict(
   ar='من يفعل ماذا؟ ساحة التنظيم', vi='Ai làm gì? Đấu trường tổ chức', uk='Хто що робить? Арена організації', pt='Quem faz o quê? A arena da organização',
   es='¿Quién hace qué? La arena de la organización', ru='Кто что делает? Арена организации', tr='Kim ne yapıyor? Organizasyon arenası')),
 ('Ordne die Aufgabenkarten den Abteilungen zu. Trage in jede Abteilung mindestens eine Aufgabe ein.',
  'Ordne die Aufgaben aus der Organisations-Arena den Abteilungen zu. Trage in jede Abteilung mindestens eine Aufgabe ein.', dict(
   ar='اربط المهام من ساحة التنظيم بالأقسام. اكتب في كل قسم مهمة واحدة على الأقل.',
   vi='Hãy xếp các nhiệm vụ trong đấu trường tổ chức vào các bộ phận. Ghi ít nhất một nhiệm vụ vào mỗi bộ phận.',
   uk='Розподіли завдання з арени організації між відділами. Запиши в кожен відділ щонайменше одне завдання.',
   pt='Associa as tarefas da arena da organização aos departamentos. Escreve pelo menos uma tarefa em cada departamento.',
   es='Asigna las tareas de la arena de la organización a los departamentos. Escribe al menos una tarea en cada departamento.',
   ru='Распредели задачи из арены организации по отделам. Впиши в каждый отдел хотя бы одну задачу.',
   tr='Organizasyon arenasındaki görevleri bölümlere ata. Her bölüme en az bir görev yaz.')),
])

M['LF1_M_13'] = dict(dig='Einstieg live „Folien-Fails“', datei='LF1_M_13_Einstieg_live.html', r=[
 ('Die schlechteste Präsentation der Welt', 'Folien-Fails', dict(
   ar='أخطاء الشرائح', vi='Những lỗi trên slide', uk='Провали слайдів', pt='Falhas nos diapositivos', es='Fallos en las diapositivas', ru='Провалы слайдов', tr='Slayt hataları')),
 ('Deine Lehrkraft hält eine Präsentation – absichtlich schlecht. Notiere alle Fehler, die du siehst, und mache daraus eine Regel.',
  'Im Live-Einstieg habt ihr eine missglückte Folie untersucht. Notiere alle Fehler, die ihr gefunden habt, und mache daraus eine Regel.', dict(
   ar='في المدخل المباشر فحصتم شريحة فاشلة. اكتب كل الأخطاء التي وجدتموها، واجعل منها قاعدة.',
   vi='Trong phần mở đầu trực tiếp, các bạn đã xem xét một slide bị làm hỏng. Hãy ghi lại mọi lỗi đã tìm thấy và rút ra một quy tắc.',
   uk='У live-вступі ви розглядали невдалий слайд. Запиши всі помилки, які ви знайшли, і зроби з них правило.',
   pt='Na introdução ao vivo analisaram um diapositivo falhado. Anota todos os erros que encontraram e transforma-os numa regra.',
   es='En la introducción en vivo analizasteis una diapositiva fallida. Anota todos los errores que encontrasteis y conviértelos en una regla.',
   ru='Во вступлении в live-формате вы разбирали неудачный слайд. Запиши все найденные ошибки и сделай из них правило.',
   tr='Canlı girişte başarısız bir slaytı incelediniz. Bulduğunuz tüm hataları yaz ve bunlardan bir kural çıkar.')),
])

# ───────────────────────────── LF 3 ─────────────────────────────
M['LF3_M_1'] = dict(dig='Einstieg live „Bon-Röntgen“', datei='LF3_M_1_Einstieg_live.html', r=[
 ('Bon-Detektive: Was steht auf dem Kassenbon?', 'Bon-Röntgen: Was steht auf dem Kassenbon?', dict(
   ar='أشعة الإيصال: ماذا يوجد على إيصال الصندوق؟', vi='Chụp X-quang hóa đơn: Trên hóa đơn có gì?', uk='Рентген чека: що написано на касовому чеку?',
   pt='Raio-X do talão: o que está no talão de compra?', es='Radiografía del tique: ¿qué pone en el tique de caja?', ru='Рентген чека: что написано на кассовом чеке?', tr='Fiş röntgeni: Kasa fişinde ne yazıyor?')),
 ('Sieh dir den Kassenbon genau an. Was bedeuten die markierten Stellen?',
  'Wie beim Bon-Röntgen im Live-Einstieg: Sieh dir den Kassenbon genau an. Was bedeuten die markierten Stellen?', dict(
   ar='كما في أشعة الإيصال في المدخل المباشر: انظر إلى الإيصال جيدًا. ماذا تعني الأماكن المعلَّمة؟',
   vi='Giống như chụp X-quang hóa đơn trong phần mở đầu trực tiếp: Hãy xem kỹ hóa đơn. Những chỗ được đánh dấu có nghĩa là gì?',
   uk='Як під час рентгену чека в live-вступі: уважно роздивись чек. Що означають позначені місця?',
   pt='Como no raio-X do talão da introdução ao vivo: observa bem o talão. O que significam os sítios marcados?',
   es='Como en la radiografía del tique de la introducción en vivo: mira bien el tique. ¿Qué significan los puntos marcados?',
   ru='Как при рентгене чека во вступлении в live-формате: внимательно посмотри на чек. Что означают отмеченные места?',
   tr='Canlı girişteki fiş röntgeninde olduğu gibi: Fişe dikkatlice bak. İşaretli yerler ne anlama geliyor?')),
])

M['LF3_M_2'] = dict(dig='Einstieg live „Der Schein bleibt draußen“', datei='LF3_M_2_Einstieg_live.html', r=[
 ('Kasse im Klassenraum: Was fällt euch auf?', 'Der Schein bleibt draußen: Was fällt euch auf?', dict(
   ar='الورقة النقدية تبقى في الخارج: ماذا تلاحظون؟', vi='Tờ tiền để bên ngoài: Các bạn nhận thấy điều gì?', uk='Купюра залишається зовні: що ви помічаєте?',
   pt='A nota fica de fora: o que vos chama a atenção?', es='El billete se queda fuera: ¿qué os llama la atención?', ru='Купюра остаётся снаружи: что вы замечаете?', tr='Banknot dışarıda kalır: Neler dikkatinizi çekiyor?')),
 ('Zwei Personen spielen Kassiererin und Kunde (Kundenkarte von der Lehrkraft), die anderen beobachten. Notiert: Was hat gut geklappt? Was hat die Kassiererin vergessen?',
  'Im Live-Einstieg habt ihr Lina beim Kassieren geholfen. Notiert: Was macht eine gute Kassiererin richtig? Was wird an der Kasse oft vergessen?', dict(
   ar='في المدخل المباشر ساعدتم لينا في المحاسبة على الصندوق. اكتبوا: ماذا تفعل أمينة الصندوق الجيدة بشكل صحيح؟ وماذا يُنسى كثيرًا عند الصندوق؟',
   vi='Trong phần mở đầu trực tiếp, các bạn đã giúp Lina thu ngân. Hãy ghi lại: Một nhân viên thu ngân giỏi làm đúng điều gì? Điều gì hay bị quên ở quầy?',
   uk='У live-вступі ви допомагали Ліні на касі. Запишіть: що добра касирка робить правильно? Що на касі часто забувають?',
   pt='Na introdução ao vivo ajudaram a Lina na caixa. Anotem: o que faz bem uma boa operadora de caixa? O que se esquece muitas vezes na caixa?',
   es='En la introducción en vivo ayudasteis a Lina a cobrar. Anotad: ¿qué hace bien una buena cajera? ¿Qué se olvida a menudo en la caja?',
   ru='Во вступлении в live-формате вы помогали Лине на кассе. Запишите: что хорошая кассирша делает правильно? Что на кассе часто забывают?',
   tr='Canlı girişte Lina’ya kasada yardım ettiniz. Not edin: İyi bir kasiyer neyi doğru yapar? Kasada sık sık ne unutulur?')),
])

M['LF3_M_3'] = dict(dig='Einstieg live „Fühlen – Sehen – Kippen“', datei='LF3_M_3_Einstieg_live.html', r=[
 ('Echt oder falsch? Die Prüfstation', 'Echt oder falsch? Fühlen – Sehen – Kippen', dict(
   ar='حقيقي أم مزيّف؟ المس – انظر – أمِل', vi='Thật hay giả? Sờ – Nhìn – Nghiêng', uk='Справжня чи фальшива? Помацати – подивитися – нахилити',
   pt='Verdadeira ou falsa? Tocar – ver – inclinar', es='¿Auténtico o falso? Tocar – mirar – inclinar', ru='Настоящая или фальшивая? Пощупать – посмотреть – наклонить', tr='Gerçek mi sahte mi? Dokun – bak – eğ')),
 ('Untersucht an der Station einen echten Geldschein mit Fühlen – Sehen – Kippen. Notiert, was ihr bemerkt.',
  'Im Live-Einstieg habt ihr die Sicherheitsmerkmale den Prüfschritten zugeordnet. Notiert, was man bei jedem Schritt bemerkt.', dict(
   ar='في المدخل المباشر ربطتم علامات الأمان بخطوات الفحص. اكتبوا ماذا يلاحظ المرء في كل خطوة.',
   vi='Trong phần mở đầu trực tiếp, các bạn đã xếp các đặc điểm bảo an vào từng bước kiểm tra. Hãy ghi lại những gì nhận thấy ở mỗi bước.',
   uk='У live-вступі ви розподілили захисні ознаки за кроками перевірки. Запишіть, що помічаєш на кожному кроці.',
   pt='Na introdução ao vivo associaram os elementos de segurança aos passos de verificação. Anotem o que se nota em cada passo.',
   es='En la introducción en vivo asignasteis los elementos de seguridad a los pasos de comprobación. Anotad qué se nota en cada paso.',
   ru='Во вступлении в live-формате вы распределили защитные признаки по шагам проверки. Запишите, что замечаешь на каждом шаге.',
   tr='Canlı girişte güvenlik özelliklerini kontrol adımlarına atadınız. Her adımda neyin fark edildiğini yazın.')),
])

M['LF3_M_4'] = dict(dig='Einstieg live „Bar, Karte oder Handy?“', datei='LF3_M_4_Einstieg_live.html', r=[
 ('Umfrage: Wie bezahlt unsere Klasse?', 'Live-Umfrage: Wie bezahlt unsere Klasse?', dict(
   ar='استطلاع مباشر: كيف يدفع صفّنا؟', vi='Khảo sát trực tiếp: Lớp chúng ta thanh toán thế nào?', uk='Live-опитування: як платить наш клас?',
   pt='Inquérito ao vivo: como paga a nossa turma?', es='Encuesta en vivo: ¿cómo paga nuestra clase?', ru='Live-опрос: как платит наш класс?', tr='Canlı anket: Sınıfımız nasıl ödüyor?')),
 ('Wie hast du bei deinen letzten drei Einkäufen bezahlt? Die Lehrkraft sammelt die Ergebnisse an der Tafel.',
  'Wie hast du zuletzt bezahlt? Übertrage das Ergebnis der Live-Umfrage von der Tafel.', dict(
   ar='كيف دفعت آخر مرة؟ انقل نتيجة الاستطلاع المباشر من السبورة.', vi='Lần gần nhất bạn đã thanh toán thế nào? Hãy chép kết quả khảo sát trực tiếp từ bảng.',
   uk='Як ти платив(-ла) востаннє? Перепиши результат live-опитування з дошки.', pt='Como pagaste da última vez? Copia o resultado do inquérito ao vivo do quadro.',
   es='¿Cómo pagaste la última vez? Copia el resultado de la encuesta en vivo de la pizarra.', ru='Как ты платил(а) в последний раз? Перепиши результат live-опроса с доски.',
   tr='En son nasıl ödedin? Canlı anketin sonucunu tahtadan aktar.')),
])

M['LF3_M_5'] = dict(dig='Einstieg live „Kassen-Notfall“', datei='LF3_M_5_Einstieg_live.html', r=[
 ('Freie Übung: Situationskarten', 'Freie Übung: Kassen-Notfälle', dict(
   ar='تمرين حر: حالات طارئة عند الصندوق', vi='Luyện tập tự do: Tình huống khẩn cấp ở quầy thu ngân', uk='Вільна вправа: надзвичайні ситуації на касі',
   pt='Exercício livre: emergências na caixa', es='Ejercicio libre: emergencias en la caja', ru='Свободное упражнение: чрезвычайные ситуации на кассе', tr='Serbest alıştırma: Kasa acil durumları')),
 ('Zieht zu zweit eine Situationskarte. Eine Person spielt den Kunden, die andere antwortet. Schreibt danach die beste Antwort auf. Bearbeitet zwei Karten.',
  'Wählt zu zweit einen Notfall aus dem Live-Einstieg. Eine Person spielt den Kunden, die andere antwortet. Schreibt danach die beste Antwort auf. Bearbeitet zwei Notfälle.', dict(
   ar='اختارا معًا حالة طارئة من المدخل المباشر. يمثّل أحدكما دور الزبون، ويجيب الآخر. ثم اكتبا أفضل إجابة. اعملا على حالتين.',
   vi='Hai bạn chọn một tình huống khẩn cấp từ phần mở đầu trực tiếp. Một người đóng vai khách hàng, người kia trả lời. Sau đó viết câu trả lời tốt nhất. Làm hai tình huống.',
   uk='Оберіть удвох надзвичайну ситуацію з live-вступу. Одна особа грає клієнта, інша відповідає. Потім запишіть найкращу відповідь. Опрацюйте дві ситуації.',
   pt='Escolham a dois uma emergência da introdução ao vivo. Uma pessoa faz de cliente, a outra responde. Depois escrevam a melhor resposta. Façam duas emergências.',
   es='Elegid en parejas una emergencia de la introducción en vivo. Una persona hace de cliente y la otra responde. Después escribid la mejor respuesta. Haced dos emergencias.',
   ru='Выберите вдвоём чрезвычайную ситуацию из вступления в live-формате. Один играет клиента, другой отвечает. Затем запишите лучший ответ. Разберите две ситуации.',
   tr='İkili olarak canlı girişten bir acil durum seçin. Biri müşteriyi oynar, diğeri cevap verir. Sonra en iyi cevabı yazın. İki acil durum çalışın.')),
 ('Karte', 'Notfall', dict(ar='الحالة الطارئة', vi='Tình huống', uk='Ситуація', pt='Emergência', es='Emergencia', ru='Ситуация', tr='Acil durum')),
])

M['LF3_M_7'] = dict(dig='Einstieg live „Ampel-Alarm“', datei='LF3_M_7_Einstieg_live.html', r=[
 ('Freie Übung: Fallkarten „Darf der das?“', 'Freie Übung: Ampel-Alarm „Darf der das?“', dict(
   ar='تمرين حر: إنذار الإشارة «هل يحق له ذلك؟»', vi='Luyện tập tự do: Báo động đèn giao thông „Người đó có được phép không?“', uk='Вільна вправа: світлофор-тривога «Чи можна йому так?»',
   pt='Exercício livre: alarme do semáforo «Ele pode fazer isso?»', es='Ejercicio libre: alarma del semáforo «¿Puede hacer eso?»', ru='Свободное упражнение: тревога-светофор «Можно ли ему так?»',
   tr='Serbest alıştırma: Trafik ışığı alarmı „Bunu yapabilir mi?“')),
 ('Zieht zu zweit vier Fallkarten. Entscheidet mit der Ampel und schreibt einen ganzen Satz mit Begründung – so, wie ihr es einer Kollegin an der Kasse erklären würdet.',
  'Wählt zu zweit vier Fälle aus dem Ampel-Alarm. Entscheidet mit der Ampel und schreibt einen ganzen Satz mit Begründung – so, wie ihr es einer Kollegin an der Kasse erklären würdet.', dict(
   ar='اختارا معًا أربع حالات من إنذار الإشارة. قرّرا باستخدام الإشارة، واكتبا جملة كاملة مع التعليل، كما لو كنتما تشرحان ذلك لزميلة عند الصندوق.',
   vi='Hai bạn chọn bốn trường hợp trong trò báo động đèn giao thông. Quyết định bằng đèn và viết một câu hoàn chỉnh có lý do – như khi giải thích cho một đồng nghiệp ở quầy.',
   uk='Оберіть удвох чотири випадки зі світлофора-тривоги. Вирішіть за світлофором і напишіть повне речення з обґрунтуванням – так, як пояснили б колезі на касі.',
   pt='Escolham a dois quatro casos do alarme do semáforo. Decidam com o semáforo e escrevam uma frase completa com justificação – como explicariam a uma colega na caixa.',
   es='Elegid en parejas cuatro casos de la alarma del semáforo. Decidid con el semáforo y escribid una frase completa con justificación, como se lo explicaríais a una compañera en la caja.',
   ru='Выберите вдвоём четыре случая из тревоги-светофора. Решите по светофору и напишите полное предложение с обоснованием – так, как объяснили бы коллеге на кассе.',
   tr='İkili olarak trafik ışığı alarmından dört durum seçin. Işıkla karar verin ve gerekçesiyle tam bir cümle yazın – kasadaki bir iş arkadaşınıza anlatır gibi.')),
 ('Karte', 'Fall', dict(ar='الحالة', vi='Trường hợp', uk='Випадок', pt='Caso', es='Caso', ru='Случай', tr='Durum')),
])

M['LF3_M_9'] = dict(dig='Einstieg live „Wann macht es Klick?“', datei='LF3_M_9_Einstieg_live.html', r=[
 ('Ihr bekommt einen Umschlag mit sieben Karten einer Bestellung. Legt sie in die richtige Reihenfolge und übertragt sie in den Zeitstrahl. Schreibt die rechtliche Bedeutung dazu und kreist den Tag des Kaufvertrags ein.',
  'Denkt an Deniz und seine Jacke aus dem Live-Einstieg. Schreibt die Schritte seiner Online-Bestellung der Reihe nach in den Zeitstrahl. Schreibt die rechtliche Bedeutung dazu und kreist den Schritt ein, an dem der Kaufvertrag entsteht.', dict(
   ar='تذكّروا دينيز وسترته من المدخل المباشر. اكتبوا خطوات طلبه عبر الإنترنت بالترتيب في الخط الزمني. اكتبوا المعنى القانوني بجانبها، وضعوا دائرة حول الخطوة التي ينشأ فيها عقد البيع.',
   vi='Hãy nhớ lại Deniz và chiếc áo khoác trong phần mở đầu trực tiếp. Viết các bước đặt hàng trực tuyến của cậu ấy theo thứ tự vào trục thời gian. Ghi ý nghĩa pháp lý bên cạnh và khoanh tròn bước hợp đồng mua bán được hình thành.',
   uk='Згадайте Деніза і його куртку з live-вступу. Запишіть кроки його онлайн-замовлення по черзі на часову шкалу. Допишіть юридичне значення й обведіть крок, на якому виникає договір купівлі-продажу.',
   pt='Lembrem-se do Deniz e do casaco da introdução ao vivo. Escrevam os passos da encomenda online por ordem na linha do tempo. Acrescentem o significado jurídico e circundem o passo em que nasce o contrato de compra.',
   es='Pensad en Deniz y su chaqueta de la introducción en vivo. Escribid los pasos de su pedido en línea por orden en la línea del tiempo. Añadid el significado jurídico y rodead el paso en el que nace el contrato de compraventa.',
   ru='Вспомните Дениза и его куртку из вступления в live-формате. Запишите шаги его онлайн-заказа по порядку на шкалу времени. Допишите юридическое значение и обведите шаг, на котором возникает договор купли-продажи.',
   tr='Canlı girişteki Deniz’i ve ceketini düşünün. Online siparişinin adımlarını sırayla zaman çizelgesine yazın. Hukuki anlamını yanına yazın ve satış sözleşmesinin oluştuğu adımı daire içine alın.')),
 ('Datum', 'Schritt', dict(ar='الخطوة', vi='Bước', uk='Крок', pt='Passo', es='Paso', ru='Шаг', tr='Adım')),
])

M['LF3_M_13'] = dict(dig='Einstieg live „Ein Prozent zuerst“', datei='LF3_M_13_Einstieg_live.html', r=[
 ('Der Prozent-Streifen', 'Ein Prozent zuerst', dict(
   ar='واحد بالمئة أولاً', vi='Một phần trăm trước tiên', uk='Спочатку один відсоток', pt='Primeiro um por cento', es='Primero el uno por ciento', ru='Сначала один процент', tr='Önce yüzde bir')),
 ('Ihr bekommt einen Streifen mit 100 Kästchen. Der ganze Streifen ist eine Jacke für 80 €. Die Jacke ist um 25 % reduziert.',
  'Wie im Live-Einstieg: Eine Jacke kostet 80 €. Stell dir die Jacke als Streifen mit 100 Kästchen vor. Die Jacke ist um 25 % reduziert.', dict(
   ar='كما في المدخل المباشر: سعر السترة 80 يورو. تخيّل السترة شريطًا من 100 مربع. السترة مخفّضة بنسبة 25 %.',
   vi='Giống như trong phần mở đầu trực tiếp: Một chiếc áo khoác giá 80 €. Hãy tưởng tượng chiếc áo là một dải có 100 ô. Áo được giảm giá 25 %.',
   uk='Як у live-вступі: куртка коштує 80 €. Уяви куртку як смужку зі 100 клітинок. Куртку знижено на 25 %.',
   pt='Como na introdução ao vivo: um casaco custa 80 €. Imagina o casaco como uma tira com 100 quadradinhos. O casaco tem 25 % de desconto.',
   es='Como en la introducción en vivo: una chaqueta cuesta 80 €. Imagina la chaqueta como una tira de 100 casillas. La chaqueta tiene un 25 % de descuento.',
   ru='Как во вступлении в live-формате: куртка стоит 80 €. Представь куртку как полоску из 100 клеточек. Куртка уценена на 25 %.',
   tr='Canlı girişte olduğu gibi: Bir ceket 80 € tutuyor. Ceketi 100 kutucuklu bir şerit olarak düşün. Cekette %25 indirim var.')),
])

M['LF3_M_16'] = dict(dig='Einstieg live „Die Durchschnitts-Falle“', datei='LF3_M_16_Einstieg_live.html', r=[
 ('Jede Person nennt, wie viele Minuten ihr Weg zur Schule dauert. Schreibt die Zahlen an die Tafel.',
  'Im Live-Einstieg hat jede Person ihren Schulweg in Minuten eingestellt. Übertragt die Zahlen von der Tafel.', dict(
   ar='في المدخل المباشر أدخل كل شخص مدة طريقه إلى المدرسة بالدقائق. انقلوا الأرقام من السبورة.',
   vi='Trong phần mở đầu trực tiếp, mỗi người đã nhập thời gian đến trường tính bằng phút. Hãy chép các con số từ bảng.',
   uk='У live-вступі кожен вказав, скільки хвилин триває його дорога до школи. Перепишіть числа з дошки.',
   pt='Na introdução ao vivo cada pessoa indicou em minutos o caminho para a escola. Copiem os números do quadro.',
   es='En la introducción en vivo cada persona indicó en minutos su camino a la escuela. Copiad los números de la pizarra.',
   ru='Во вступлении в live-формате каждый указал, сколько минут длится его дорога в школу. Перепишите числа с доски.',
   tr='Canlı girişte herkes okul yolunu dakika olarak girdi. Sayıları tahtadan aktarın.')),
])

M['LF3_M_18'] = dict(dig='Einstieg live „Countdown Kassenschluss“', datei='LF3_M_18_Einstieg_live.html', r=[
 ('Stationen: Kassenschluss um 20 Uhr', 'Countdown Kassenschluss', dict(
   ar='العدّ التنازلي لإغلاق الصندوق', vi='Đếm ngược đóng quầy thu ngân', uk='Зворотний відлік до закриття каси', pt='Contagem decrescente para o fecho da caixa',
   es='Cuenta atrás para el cierre de caja', ru='Обратный отсчёт до закрытия кассы', tr='Kasa kapanışına geri sayım')),
 ('An sechs Stationen liegt je eine Aufgabe (siehe Karten). Bearbeite mindestens vier Stationen. Trage Rezept, Rechnung und Ergebnis ein und kontrolliere an der Lösungsstation.',
  'Im Live-Countdown hast du Aufgaben zum Kassenschluss gelöst. Trage für mindestens vier Aufgaben Rezept, Rechnung und Ergebnis ein und vergleiche mit der Auflösung an der Tafel.', dict(
   ar='في العدّ التنازلي المباشر حللت مهام حول إغلاق الصندوق. اكتب لأربع مهام على الأقل الطريقة والحساب والنتيجة، وقارن مع الحل على السبورة.',
   vi='Trong phần đếm ngược trực tiếp, bạn đã giải các bài về đóng quầy. Hãy ghi công thức, phép tính và kết quả cho ít nhất bốn bài và so sánh với lời giải trên bảng.',
   uk='Під час live-відліку ти розв’язував(-ла) завдання про закриття каси. Запиши для щонайменше чотирьох завдань схему, обчислення й результат і порівняй із розв’язком на дошці.',
   pt='Na contagem decrescente ao vivo resolveste tarefas sobre o fecho da caixa. Escreve para pelo menos quatro tarefas a regra, o cálculo e o resultado e compara com a solução no quadro.',
   es='En la cuenta atrás en vivo resolviste tareas sobre el cierre de caja. Escribe para al menos cuatro tareas la regla, el cálculo y el resultado y compara con la solución de la pizarra.',
   ru='Во время live-отсчёта ты решал(а) задачи о закрытии кассы. Запиши как минимум для четырёх задач схему, расчёт и результат и сравни с решением на доске.',
   tr='Canlı geri sayımda kasa kapanışıyla ilgili görevler çözdün. En az dört görev için formülü, hesabı ve sonucu yaz ve tahtadaki çözümle karşılaştır.')),
 ('Station', 'Aufgabe', dict(ar='المهمة', vi='Bài', uk='Завдання', pt='Tarefa', es='Tarea', ru='Задача', tr='Görev')),
])

# ───────────────────────────── LF 4 ─────────────────────────────
M['LF4_M_2'] = dict(dig='Einstieg live „Der unsichtbare Verkäufer“', datei='LF4_M_2_Einstieg_live.html', r=[
 ('Der Sinne-Parcours', 'Der unsichtbare Verkäufer', dict(
   ar='البائع الخفي', vi='Người bán hàng vô hình', uk='Невидимий продавець', pt='O vendedor invisível', es='El vendedor invisible', ru='Невидимый продавец', tr='Görünmez satıcı')),
 ('Geh mit deinem Team durch die Stationen. Notiere, was du wahrnimmst, wie es auf dich wirkt – und in welchem Laden man es einsetzen könnte.',
  'Denk an die Beispiele aus dem Live-Einstieg. Notiere zu jedem Sinn ein Beispiel, wie es auf dich wirkt – und in welchem Laden man es einsetzen könnte.', dict(
   ar='تذكّر الأمثلة من المدخل المباشر. اكتب لكل حاسة مثالاً، وكيف يؤثر فيك، وفي أي متجر يمكن استخدامه.',
   vi='Hãy nhớ lại các ví dụ trong phần mở đầu trực tiếp. Ghi cho mỗi giác quan một ví dụ, nó tác động đến bạn thế nào – và có thể dùng ở cửa hàng nào.',
   uk='Згадай приклади з live-вступу. Запиши до кожного чуття приклад, як він на тебе діє – і в якому магазині його можна використати.',
   pt='Lembra-te dos exemplos da introdução ao vivo. Anota para cada sentido um exemplo, o efeito que tem em ti – e em que loja se poderia usar.',
   es='Piensa en los ejemplos de la introducción en vivo. Anota para cada sentido un ejemplo, cómo te afecta y en qué tienda se podría usar.',
   ru='Вспомни примеры из вступления в live-формате. Запиши для каждого чувства пример, как он на тебя действует – и в каком магазине его можно использовать.',
   tr='Canlı girişteki örnekleri düşün. Her duyu için bir örnek, sende nasıl bir etki bıraktığını ve hangi mağazada kullanılabileceğini yaz.')),
 ('Station', 'Sinn', dict(ar='الحاسة', vi='Giác quan', uk='Чуття', pt='Sentido', es='Sentido', ru='Чувство', tr='Duyu')),
 ('Das nehme ich wahr', 'Beispiel aus dem Einstieg', dict(ar='مثال من المدخل', vi='Ví dụ từ phần mở đầu', uk='Приклад зі вступу', pt='Exemplo da introdução', es='Ejemplo de la introducción', ru='Пример из вступления', tr='Girişten örnek')),
])

M['LF4_M_3'] = dict(dig='Einstieg live „Stehenbleiben oder weitergehen?“', datei='LF4_M_3_Einstieg_live.html', r=[
 ('Der 3-Sekunden-Test', 'Stehenbleiben oder weitergehen?', dict(
   ar='تتوقف أم تتابع السير؟', vi='Dừng lại hay đi tiếp?', uk='Зупинитися чи йти далі?', pt='Parar ou seguir em frente?', es='¿Pararse o seguir?', ru='Остановиться или пройти мимо?', tr='Durmak mı, devam etmek mi?')),
 ('Deine Lehrkraft zeigt dir ein Schaufenster drei Sekunden lang. Dann wird das Bild ausgeblendet.',
  'Im Live-Einstieg: Schaufenster A ist voll und dunkel, B ist hell und zeigt wenig Ware.', dict(
   ar='في المدخل المباشر قارنت بين واجهتي عرض: A ممتلئة ومظلمة، وB فيها أحذية قليلة في الضوء.',
   vi='Trong phần mở đầu trực tiếp, bạn đã so sánh hai tủ kính: A đầy và tối, B có ít giày dưới ánh đèn.',
   uk='У live-вступі ти порівнював(-ла) дві вітрини: A – повна й темна, B – кілька пар взуття у світлі.',
   pt='Na introdução ao vivo comparaste duas montras: A cheia e escura, B com poucos sapatos iluminados.',
   es='En la introducción en vivo comparaste dos escaparates: A lleno y oscuro, B con pocos zapatos bien iluminados.',
   ru='Во вступлении в live-формате ты сравнивал(а) две витрины: A – полная и тёмная, B – немного обуви в свете.',
   tr='Canlı girişte iki vitrini karşılaştırdın: A dolu ve karanlık, B ışık altında birkaç ayakkabı.')),
 ('2.1 Was hast du dir gemerkt?', '2.1 Vor welchem Fenster bleibst du stehen?', dict(
   ar='2.1 أمام أي واجهة تتوقف؟', vi='2.1 Bạn dừng lại trước tủ kính nào?', uk='2.1 Біля якої вітрини ти зупинишся?', pt='2.1 Em frente a que montra paras?',
   es='2.1 ¿Delante de qué escaparate te paras?', ru='2.1 У какой витрины ты остановишься?', tr='2.1 Hangi vitrinin önünde durursun?')),
 ('2.2 Warum ist gerade das hängen geblieben?', '2.2 Was hat dich dort angezogen?', dict(
   ar='2.2 ما الذي جذبك هناك؟', vi='2.2 Điều gì đã thu hút bạn ở đó?', uk='2.2 Що тебе там привабило?', pt='2.2 O que te atraiu ali?',
   es='2.2 ¿Qué te atrajo allí?', ru='2.2 Что тебя там привлекло?', tr='2.2 Seni orada ne çekti?')),
])

M['LF4_M_4'] = dict(dig='Einstieg live „Der stumme Verkäufer“', datei='LF4_M_4_Einstieg_live.html', r=[
 ('Drei Läden, drei Rollen', 'Nach dem stummen Verkäufer: drei Läden', dict(
   ar='بعد البائع الصامت: ثلاثة متاجر', vi='Sau người bán hàng im lặng: ba cửa hàng', uk='Після німого продавця: три магазини',
   pt='Depois do vendedor silencioso: três lojas', es='Después del vendedor mudo: tres tiendas', ru='После немого продавца: три магазина', tr='Sessiz satıcıdan sonra: üç mağaza')),
 ('Je zwei von euch spielen eine Szene: eine Person ist Kunde, eine verkauft. Die anderen beobachten. Nach jeder Szene: Wie hat der Verkäufer den Kontakt aufgenommen – und hat es gepasst?',
  'Im Live-Einstieg habt ihr die Kundin mit dem Pullover angesprochen. Schreibt für jeden Laden auf, wie man gut Kontakt aufnimmt. Spielt danach je eine Szene zu zweit: Hat es gepasst?', dict(
   ar='في المدخل المباشر تحدثتم إلى الزبونة صاحبة الكنزة. اكتبوا لكل متجر كيف يكون التواصل الأول جيدًا. ثم مثّلوا مشهدًا لكل متجر في ثنائيات: هل كان مناسبًا؟',
   vi='Trong phần mở đầu trực tiếp, các bạn đã bắt chuyện với khách hàng cầm chiếc áo len. Hãy viết cho mỗi cửa hàng cách bắt chuyện tốt. Sau đó từng cặp đóng một cảnh: Cách đó có phù hợp không?',
   uk='У live-вступі ви заговорили до клієнтки зі светром. Запишіть для кожного магазину, як добре встановити контакт. Потім зіграйте по сцені вдвох: чи це підійшло?',
   pt='Na introdução ao vivo abordaram a cliente com a camisola. Escrevam para cada loja como se faz um bom primeiro contacto. Depois representem uma cena a dois: resultou?',
   es='En la introducción en vivo os dirigisteis a la clienta del jersey. Escribid para cada tienda cómo se hace un buen primer contacto. Después representad una escena en parejas: ¿encajó?',
   ru='Во вступлении в live-формате вы обращались к покупательнице со свитером. Запишите для каждого магазина, как хорошо установить контакт. Затем сыграйте сцену вдвоём: подошло ли это?',
   tr='Canlı girişte kazaklı müşteriye hitap ettiniz. Her mağaza için iyi bir ilk temasın nasıl kurulduğunu yazın. Sonra ikili olarak birer sahne oynayın: Uygun muydu?')),
])

M['LF4_M_6'] = dict(dig='Einstieg live „Rechts gewinnt“', datei='LF4_M_6_Einstieg_live.html', r=[
 ('Der Klassenraum wird zum Laden', 'Rechts gewinnt: die Kundenlaufstudie', dict(
   ar='اليمين يفوز: دراسة مسار الزبائن', vi='Bên phải thắng: nghiên cứu đường đi của khách', uk='Праворуч перемагає: дослідження маршруту покупців',
   pt='A direita ganha: estudo do percurso dos clientes', es='La derecha gana: estudio del recorrido de los clientes', ru='Правая сторона побеждает: исследование маршрута покупателей',
   tr='Sağ kazanır: Müşteri yolu araştırması')),
 ('Drei von euch gehen als „Kunden“ durch den Klassenraum-Laden, ohne zu wissen, worum es geht. Alle anderen beobachten und notieren.',
  'Im Live-Einstieg habt ihr den Kundenlauf im Grundriss eines Supermarkts verfolgt. Beantwortet die Fragen mit dem Grundriss.', dict(
   ar='في المدخل المباشر تابعتم مسار الزبائن في مخطط سوبرماركت. أجيبوا عن الأسئلة باستخدام المخطط.',
   vi='Trong phần mở đầu trực tiếp, các bạn đã theo dõi đường đi của khách trên sơ đồ siêu thị. Hãy trả lời câu hỏi dựa vào sơ đồ.',
   uk='У live-вступі ви простежили маршрут покупців на плані супермаркету. Дайте відповіді на запитання за планом.',
   pt='Na introdução ao vivo seguiram o percurso dos clientes na planta de um supermercado. Respondam às perguntas com a planta.',
   es='En la introducción en vivo seguisteis el recorrido de los clientes en el plano de un supermercado. Responded a las preguntas con el plano.',
   ru='Во вступлении в live-формате вы проследили маршрут покупателей на плане супермаркета. Ответьте на вопросы по плану.',
   tr='Canlı girişte bir süpermarket planında müşteri yolunu takip ettiniz. Soruları plana bakarak cevaplayın.')),
])

M['LF4_M_7'] = dict(dig='Einstieg live „Was gehört zusammen?“', datei='LF4_M_7_Einstieg_live.html', r=[
 ('Die Grillabend-Challenge', 'Was gehört zusammen? Der Grillabend', dict(
   ar='ما الذي يتناسب معًا؟ أمسية الشواء', vi='Cái gì đi cùng nhau? Buổi tối nướng thịt', uk='Що пасує одне до одного? Вечір барбекю',
   pt='O que combina? A noite de churrasco', es='¿Qué va junto? La noche de barbacoa', ru='Что подходит друг к другу? Вечер барбекю', tr='Ne neyle uyumlu? Mangal akşamı')),
 ('Eure Gruppe bekommt zwölf Warenkarten. Baut damit eine Verkaufsfläche „Grillabend“ auf dem Tisch.',
  'Im Live-Einstieg habt ihr eine Aktionsfläche geplant. Plant jetzt eine Fläche „Grillabend“ als Skizze.', dict(
   ar='في المدخل المباشر خططتم لمساحة عروض. خططوا الآن مساحة «أمسية شواء» على شكل رسم.',
   vi='Trong phần mở đầu trực tiếp, các bạn đã lên kế hoạch cho một khu khuyến mãi. Bây giờ hãy vẽ phác một khu „Buổi tối nướng thịt“.',
   uk='У live-вступі ви планували акційну площу. Тепер сплануйте площу «Вечір барбекю» у вигляді ескізу.',
   pt='Na introdução ao vivo planearam uma zona de promoções. Planeiem agora uma zona «Noite de churrasco» num esboço.',
   es='En la introducción en vivo planificasteis una zona de promoción. Planificad ahora una zona «Noche de barbacoa» en un boceto.',
   ru='Во вступлении в live-формате вы планировали акционную площадь. Теперь спланируйте площадь «Вечер барбекю» в виде эскиза.',
   tr='Canlı girişte bir kampanya alanı planladınız. Şimdi „Mangal akşamı“ alanını bir taslak olarak planlayın.')),
 ('Karten: Grillwürstchen · Senf · Ketchup · Holzkohle · Grillanzünder · Baguette · Nudelsalat · Alufolie · Grillzange · Servietten · Sonnencreme · Mückenspray',
  'Waren: Grillwürstchen · Senf · Ketchup · Holzkohle · Grillanzünder · Baguette · Nudelsalat · Alufolie · Grillzange · Servietten · Sonnencreme · Mückenspray', dict(
   ar='السلع: نقانق الشواء · خردل · كاتشب · فحم · مشعل الشواء · باغيت · سلطة معكرونة · ورق ألمنيوم · ملقط الشواء · مناديل · واقي الشمس · بخاخ البعوض',
   vi='Hàng hóa: xúc xích nướng · mù tạt · tương cà · than củi · mồi lửa · bánh mì baguette · salad mì · giấy bạc · kẹp nướng · khăn giấy · kem chống nắng · xịt muỗi',
   uk='Товари: ковбаски для гриля · гірчиця · кетчуп · деревне вугілля · розпалювач · багет · салат з макаронами · фольга · щипці для гриля · серветки · сонцезахисний крем · спрей від комарів',
   pt='Produtos: salsichas · mostarda · ketchup · carvão · acendalhas · baguete · salada de massa · papel de alumínio · pinça · guardanapos · protetor solar · repelente',
   es='Productos: salchichas · mostaza · kétchup · carbón · pastillas de encendido · baguette · ensalada de pasta · papel de aluminio · pinzas · servilletas · crema solar · antimosquitos',
   ru='Товары: колбаски для гриля · горчица · кетчуп · древесный уголь · розжиг · багет · салат с макаронами · фольга · щипцы · салфетки · солнцезащитный крем · спрей от комаров',
   tr='Ürünler: mangal sosisi · hardal · ketçap · mangal kömürü · tutuşturucu · baget · makarna salatası · alüminyum folyo · mangal maşası · peçete · güneş kremi · sinek spreyi')),
 ('2.1 Nach welchem Prinzip habt ihr die Karten angeordnet?', '2.1 Nach welchem Prinzip habt ihr die Waren angeordnet?', dict(
   ar='2.1 وفق أي مبدأ رتّبتم السلع؟', vi='2.1 Các bạn đã sắp xếp hàng hóa theo nguyên tắc nào?', uk='2.1 За яким принципом ви розмістили товари?', pt='2.1 Segundo que princípio organizaram os produtos?',
   es='2.1 ¿Según qué principio colocasteis los productos?', ru='2.1 По какому принципу вы расположили товары?', tr='2.1 Ürünleri hangi ilkeye göre yerleştirdiniz?')),
])

M['LF4_M_8'] = dict(dig='Einstieg live „Augenhöhe ist Kaufhöhe“', datei='LF4_M_8_Einstieg_live.html', r=[
 ('Wo greifst du zu?', 'Augenhöhe ist Kaufhöhe', dict(
   ar='مستوى العين هو مستوى الشراء', vi='Ngang tầm mắt là tầm mua hàng', uk='Рівень очей – рівень покупки', pt='Altura dos olhos é altura de compra',
   es='A la altura de los ojos se compra', ru='Уровень глаз – уровень покупки', tr='Göz hizası satın alma hizasıdır')),
 ('Stell dich vor ein Regal im Klassenraum (oder das Regal auf dem Foto deiner Lehrkraft). Schau ganz natürlich hin.',
  'Denk an das Drogerie-Regal aus dem Live-Einstieg mit seinen vier Höhenbereichen.', dict(
   ar='تذكّر رفّ متجر مستحضرات التجميل من المدخل المباشر بمستوياته الأربعة.', vi='Hãy nhớ lại kệ hàng hiệu thuốc mỹ phẩm trong phần mở đầu trực tiếp với bốn tầng cao.',
   uk='Згадай полицю дрогерії з live-вступу з її чотирма зонами висоти.', pt='Lembra-te da prateleira da drogaria da introdução ao vivo com as suas quatro alturas.',
   es='Piensa en la estantería de la droguería de la introducción en vivo con sus cuatro alturas.', ru='Вспомни полку магазина бытовой химии из вступления в live-формате с её четырьмя зонами высоты.',
   tr='Canlı girişteki dört yükseklik bölgesi olan drogeri rafını düşün.')),
 ('2.1 Auf welche Höhe fällt dein Blick zuerst? Zeig es mit der Hand und schätze die Höhe in Metern.',
  '2.1 Auf welche Höhe fällt dein Blick zuerst? Schätze die Höhe in Metern.', dict(
   ar='2.1 على أي ارتفاع تقع عينك أولاً؟ قدّر الارتفاع بالأمتار.', vi='2.1 Mắt bạn nhìn vào độ cao nào trước tiên? Hãy ước lượng độ cao bằng mét.',
   uk='2.1 На яку висоту насамперед падає твій погляд? Оціни висоту в метрах.', pt='2.1 A que altura olhas primeiro? Estima a altura em metros.',
   es='2.1 ¿A qué altura miras primero? Calcula la altura en metros.', ru='2.1 На какую высоту сначала падает твой взгляд? Оцени высоту в метрах.',
   tr='2.1 Bakışın önce hangi yüksekliğe düşüyor? Yüksekliği metre olarak tahmin et.')),
])

M['LF4_M_11'] = dict(dig='Einstieg live „Was die Packung verrät“', datei='LF4_M_11_Einstieg_live.html', r=[
 ('Was verrät die Verpackung?', 'Was die Packung verrät', dict(
   ar='ما الذي تكشفه العبوة', vi='Bao bì tiết lộ điều gì', uk='Що розповідає упаковка', pt='O que a embalagem revela', es='Lo que revela el envase', ru='О чём говорит упаковка', tr='Ambalaj neyi ele veriyor')),
 ('Nimm eine Lebensmittelverpackung aus deiner Tasche oder aus der Kiste deiner Lehrkraft. Suche die Angaben und trage ein, was du findest.',
  'Nimm die Müslipackung aus dem Live-Einstieg oder eine eigene Lebensmittelverpackung. Suche die Angaben und trage ein, was du findest.', dict(
   ar='خذ علبة الموسلي من المدخل المباشر أو عبوة طعام خاصة بك. ابحث عن البيانات واكتب ما تجده.',
   vi='Hãy lấy hộp ngũ cốc muesli trong phần mở đầu trực tiếp hoặc một bao bì thực phẩm của bạn. Tìm các thông tin và ghi lại những gì bạn thấy.',
   uk='Візьми упаковку мюслі з live-вступу або власну упаковку продуктів. Знайди дані й запиши, що знайшов(-ла).',
   pt='Usa a embalagem de muesli da introdução ao vivo ou uma embalagem de alimentos tua. Procura as indicações e escreve o que encontras.',
   es='Usa el paquete de muesli de la introducción en vivo o un envase de alimentos propio. Busca los datos y anota lo que encuentres.',
   ru='Возьми упаковку мюсли из вступления в live-формате или свою упаковку продуктов. Найди данные и запиши, что нашёл(-ла).',
   tr='Canlı girişteki müsli paketini ya da kendi gıda ambalajını al. Bilgileri bul ve bulduklarını yaz.')),
])

# ──────────────────────── WPF Grafiken (nur PDF) ────────────────────────
M['WPF-Grafiken_M_1'] = dict(dig='Einstieg live „Der Blitz-Blick“', datei='WPF-Grafiken_M_1_Einstieg_live.html', r=[
 ('Der 30-Sekunden-Blick', 'Der Blitz-Blick', {}),
 ('Deine Lehrkraft zeigt eine Grafik für 30 Sekunden. Beantworte danach die Fragen aus dem Gedächtnis. Beim zweiten Blick prüfst du deine Antworten.',
  'Im Live-Einstieg hattest du zehn Sekunden für die Grafik der Eisdiele. Beantworte die Fragen aus dem Gedächtnis. Beim zweiten Blick prüfst du deine Antworten.', {}),
 ('Meine Antwort nach 30 Sekunden', 'Meine Antwort nach 10 Sekunden', {}),
 ('Welche Jahre werden verglichen?', 'Welche Monate werden gezeigt?', {}),
 ('Welche Abteilung hatte 2026 den höchsten Umsatz?', 'In welchem Monat war der Umsatz am höchsten?', {}),
])

M['WPF-Grafiken_M_3'] = dict(dig='Einstieg live „Plus bleibt Plus“', datei='WPF-Grafiken_M_3_Einstieg_live.html', r=[
 ('Kurven-Pantomime', 'Plus bleibt Plus: Trendwörter', {}),
 ('Eure Lehrkraft liest Sätze vor. Zeigt die Entwicklung mit dem Arm. Danach: Schreibe unter jede Kurve das passende Trendwort.',
  'Denk an den Faktencheck aus dem Live-Einstieg: Erst die Achse lesen, dann urteilen. Schreibe unter jede Kurve das passende Trendwort.', {}),
])

M['WPF-Grafiken_M_5'] = dict(dig='Einstieg live „Stimmt das wirklich?“', datei='WPF-Grafiken_M_5_Einstieg_live.html', r=[
 ('Stimmt das? Die Ampelkarten', 'Stimmt das wirklich? Der Faktencheck', {}),
 ('Eure Lehrkraft liest die Aussagen vor. Haltet eine Karte hoch: grün = stimmt · rot = falsch · gelb = kann man aus der Grafik nicht wissen. Trag danach die Farbe ein.',
  'Prüfe jede Aussage an der Grafik – wie im Faktencheck am Handy: grün = stimmt · rot = falsch · gelb = kann man aus der Grafik nicht wissen. Trag die Farbe ein.', {}),
])

M['WPF-Grafiken_M_6'] = dict(dig='Einstieg live „Geld gegen Ware“', datei='WPF-Grafiken_M_6_Einstieg_live.html', r=[
 ('Der Kreislauf auf dem Boden', 'Geld gegen Ware', {}),
 ('Auf dem Boden liegen zwei Schilder: UNTERNEHMEN und HAUSHALTE. Jede Gruppe bekommt eine Karte, geht den Weg zwischen den Schildern und sagt: „Was fließt? Von wem zu wem? Geld oder Güter?“ Trag danach deine Karte und zwei weitere ein.',
  'Im Live-Einstieg habt ihr Vorgänge in der Hafenpassage zugeordnet: H = Haushalte, U = Unternehmen. Frag dich bei jedem Vorgang: „Was fließt? Von wem zu wem? Geld oder Güter?“ Trag die Vorgänge unten und zwei eigene ein.', {}),
])

LANGS = ['ar', 'vi', 'uk', 'pt', 'es', 'ru', 'tr']


# ─────────────── Nur für HTML-Fassungen: abweichende Formulierungen ───────────────
# (alt, neu, Übersetzungen)            → wie oben, mit Wörterbuch
# (alt, neu, None)                     → nur deutscher Text (z. B. Tipps, Lösungen)
# (alt, neu, Übersetzungen, schlüssel) → Text tauschen + Wörterbucheintrag schlüssel
def _r(m, i, strip=''):
    return {k: v[len(strip):] if strip and v.startswith(strip) else v for k, v in M[m]['r'][i][2].items()}

def _plus(d, extra):
    return {k: d[k] + ' ' + extra[k] for k in d}

H = {}
H['LF1_M_7'] = [
 ('Lies die drei Stationskarten (du bekommst sie im Unterricht). Was muss Lena im Outlet selbst erledigen, was der Modeladen für Tom übernimmt? Sammle mindestens vier Unterschiede.',
  M['LF1_M_7']['r'][1][1], _r('LF1_M_7', 1)),
 ('Lies die drei Stationskarten.', 'Denk an die drei Stationen der Outlet-Tour am Handy.', dict(
   ar='تذكّر المحطات الثلاث لجولة المتجر المخفّض على الهاتف.', vi='Hãy nhớ lại ba trạm của chuyến tham quan outlet trên điện thoại.',
   uk='Згадай три станції туру аутлетом у телефоні.', pt='Lembra-te das três estações do passeio ao outlet no telemóvel.',
   es='Piensa en las tres estaciones del recorrido por el outlet en el móvil.', ru='Вспомни три станции тура по аутлету в телефоне.',
   tr='Telefondaki outlet turunun üç durağını düşün.')),
]
H['LF1_M_8'] = [
 ('Eure Tüte kommt aus einem Geschäft. Haltet euer Ergebnis fest und klebt das Schildchen ins Sortiments-Kreuz an der Tafel. Schreibe auf, welches Geschäft zu deiner Tüte gehört, wie viele Warengruppen es hat und wie groß die Auswahl in einer Gruppe ist.',
  'In der Live-App habt ihr Geschäfte untersucht und ins Sortiments-Kreuz an der Tafel eingeordnet. Haltet euer Ergebnis fest. Schreibe auf, welches Geschäft du untersucht hast, wie viele Warengruppen es hat und wie groß die Auswahl in einer Gruppe ist.',
  _plus(_r('LF1_M_8', 1), dict(
   ar='اكتب أي متجر فحصته، وكم مجموعة سلع لديه، وما حجم الاختيار داخل المجموعة الواحدة.',
   vi='Hãy ghi cửa hàng bạn đã xem xét, nó có bao nhiêu nhóm hàng và lựa chọn trong một nhóm lớn đến đâu.',
   uk='Запиши, який магазин ти досліджував(-ла), скільки в ньому товарних груп і наскільки великий вибір в одній групі.',
   pt='Escreve que loja analisaste, quantos grupos de produtos tem e quão grande é a escolha num grupo.',
   es='Escribe qué tienda analizaste, cuántos grupos de productos tiene y qué tan grande es la oferta en un grupo.',
   ru='Запиши, какой магазин ты исследовал(а), сколько в нём товарных групп и насколько велик выбор в одной группе.',
   tr='Hangi mağazayı incelediğini, kaç ürün grubu olduğunu ve bir gruptaki seçimin ne kadar büyük olduğunu yaz.'))),
 ('2.1 Trage das Ergebnis deiner Tüte ein: Tüte (Buchstabe), Geschäft', '2.1 Trage dein Ergebnis aus der Live-App ein: Geschäft', None),
 ('Schau dir an, was in der Tüte steckt: Aus wie vielen verschiedenen Warengruppen kommen die Dinge?',
  'Denk an das Geschäft aus der Live-App: Aus wie vielen verschiedenen Warengruppen kommen die Waren?', None),
 ('Unsere Tüte kommt aus …', 'Unser Geschäft ist …', None),
 ('Beispiel: Tüte aus einem Jeansladen', 'Beispiel: ein Jeansladen', None),
 (' (Tüte A)', '', None),
]
H['LF1_M_10'] = [
 ('Ecke 1: „', 'Form 1: „', None), ('Ecke 2: „', 'Form 2: „', None), ('Ecke 3: „', 'Form 3: „', None),
 ('In Ecke ', 'Zu Form ', None),
]
H['LF1_M_11'] = [
 ('Deine Lehrkraft zeigt acht Zielkarten. Welche drei Ziele sind deinem Betrieb am wichtigsten? Welche sind dir selbst am wichtigsten? Schreibe sie auf und vergleicht in der Klasse.',
  'Denk an die Wortwolke aus dem Live-Einstieg. Welche drei Ziele sind deinem Betrieb am wichtigsten? Welche sind dir selbst am wichtigsten? Schreibe sie auf und vergleicht in der Klasse.',
  _r('LF1_M_11', 1)),
 ('Schau auf die acht Zielkarten, die deine Lehrkraft zeigt.', 'Denk an die Wortwolke aus dem Live-Einstieg.', None),
 ('Schau auf die acht Zielkarten: Welche drei würdest du wählen?', 'Denk an die Wortwolke: Welche drei Ziele würdest du wählen?', None),
]
H['LF1_M_12'] = [
 ('Der Central-Supermarkt hat diese Abteilungen: Geschäftsführung, Einkauf, Lager, Verkauf Food, Verkauf Non-Food und Verwaltung. Ordne jede Aufgabenkarte der passenden Abteilung zu.',
  'Der Central-Supermarkt hat diese Abteilungen: Geschäftsführung, Einkauf, Lager, Verkauf Food, Verkauf Non-Food und Verwaltung. Ordne jede Aufgabe aus der Organisations-Arena der passenden Abteilung zu.', dict(
   ar='لدى سوبرماركت سنترال هذه الأقسام: الإدارة، المشتريات، المخزن، بيع المواد الغذائية، بيع المواد غير الغذائية، والشؤون الإدارية. اربط كل مهمة من ساحة التنظيم بالقسم المناسب.',
   vi='Siêu thị Central có các bộ phận sau: Ban giám đốc, Mua hàng, Kho, Bán thực phẩm, Bán hàng phi thực phẩm và Hành chính. Hãy xếp mỗi nhiệm vụ trong đấu trường tổ chức vào bộ phận phù hợp.',
   uk='Супермаркет Central має такі відділи: керівництво, закупівля, склад, продаж продуктів, продаж непродовольчих товарів і адміністрація. Віднеси кожне завдання з арени організації до відповідного відділу.',
   pt='O supermercado Central tem estes departamentos: direção, compras, armazém, venda alimentar, venda não alimentar e administração. Associa cada tarefa da arena da organização ao departamento certo.',
   es='El supermercado Central tiene estos departamentos: dirección, compras, almacén, venta de alimentación, venta de no alimentación y administración. Asigna cada tarea de la arena de la organización al departamento adecuado.',
   ru='В супермаркете Central есть такие отделы: руководство, закупки, склад, продажа продуктов, продажа непродовольственных товаров и администрация. Отнеси каждую задачу из арены организации к нужному отделу.',
   tr='Central süpermarketinin şu bölümleri var: yönetim, satın alma, depo, gıda satışı, gıda dışı satış ve idare. Organizasyon arenasındaki her görevi uygun bölüme ata.')),
 ('gehört die Aufgabenkarte', 'gehört die Aufgabe', None),
]
H['LF3_M_1'] = [
 ('Sieh dir den Kassenbon genau an. Was bedeuten die markierten Stellen (1 bis 6)?',
  'Wie beim Bon-Röntgen im Live-Einstieg: Sieh dir den Kassenbon genau an. Was bedeuten die markierten Stellen (1 bis 6)?', _r('LF3_M_1', 1)),
]
H['LF3_M_18'] = [
 ('An sechs Stationen liegt je eine Aufgabe. Bearbeite mindestens vier Stationen. Schreibe Rezept, Rechnung und Ergebnis auf und kontrolliere mit der Lösung.',
  'Im Live-Countdown hast du Aufgaben zum Kassenschluss gelöst. Bearbeite hier mindestens vier Aufgaben. Schreibe Rezept, Rechnung und Ergebnis auf und kontrolliere mit der Lösung.', dict(
   ar='في العدّ التنازلي المباشر حللت مهام حول إغلاق الصندوق. حلّ هنا أربع مهام على الأقل. اكتب الطريقة والحساب والنتيجة وتحقّق بالحل.',
   vi='Trong phần đếm ngược trực tiếp, bạn đã giải các bài về đóng quầy. Ở đây hãy làm ít nhất bốn bài. Ghi công thức, phép tính và kết quả rồi kiểm tra với lời giải.',
   uk='Під час live-відліку ти розв’язував(-ла) завдання про закриття каси. Тут виконай щонайменше чотири завдання. Запиши схему, обчислення й результат і перевір за розв’язком.',
   pt='Na contagem decrescente ao vivo resolveste tarefas sobre o fecho da caixa. Aqui faz pelo menos quatro tarefas. Escreve a regra, o cálculo e o resultado e confirma com a solução.',
   es='En la cuenta atrás en vivo resolviste tareas sobre el cierre de caja. Aquí haz al menos cuatro tareas. Escribe la regla, el cálculo y el resultado y comprueba con la solución.',
   ru='Во время live-отсчёта ты решал(а) задачи о закрытии кассы. Здесь выполни не менее четырёх задач. Запиши схему, расчёт и результат и проверь по решению.',
   tr='Canlı geri sayımda kasa kapanışıyla ilgili görevler çözdün. Burada en az dört görev yap. Formülü, hesabı ve sonucu yaz ve çözümle kontrol et.')),
 ('q:"Station ', 'q:"Aufgabe ', None),
]
H['LF4_M_2'] = [
 ("2.2 Wähle eine Station. Wie wirkt es auf dich?", "2.2 Wähle einen Sinn. Wie wirkt es auf dich?", dict(
   ar='2.2 اختر حاسة. كيف تؤثر فيك؟', vi='2.2 Chọn một giác quan. Nó tác động đến em thế nào?', uk='2.2 Обери одне чуття. Як воно на тебе діє?',
   pt='2.2 Escolhe um sentido. Como te afeta?', es='2.2 Elige un sentido. ¿Cómo te afecta?', ru='2.2 Выбери одно чувство. Как оно на тебя действует?',
   tr='2.2 Bir duyu seç. Sende nasıl bir etki bırakıyor?'), 'a2.2.q'),
]
H['LF4_M_7'] = [
 ('<b>Karten:</b>', '<b>Waren:</b>', None),
 ('Karten:', 'Waren:', dict(ar='السلع:', vi='Hàng hóa:', uk='Товари:', pt='Produtos:', es='Productos:', ru='Товары:', tr='Ürünler:')),
]
H['LF4_M_8'] = [
 ('Auf welche Höhe fällt dein Blick zuerst? Zeig es mit der Hand und schätze die Höhe in Metern.',
  'Auf welche Höhe fällt dein Blick zuerst? Schätze die Höhe in Metern.', _r('LF4_M_8', 2, '2.1 ')),
]

# Interaktive LF4-Blätter (LF4_M_x.html): eigener Einleitungstext, wo der
# Aufgabentyp vom Papierblatt abweicht
M['LF4_M_2']['lf4'] = ('Denk an die Beispiele aus dem Live-Einstieg „Der unsichtbare Verkäufer“. Hier ordnest du zu: Welche Wahrnehmung passt in welchen Laden?', dict(
   vi='Hãy nhớ lại các ví dụ trong phần mở đầu trực tiếp „Người bán hàng vô hình“. Ở đây em ghép: Cảm nhận nào hợp với cửa hàng nào?',
   es='Piensa en los ejemplos de la introducción en vivo «El vendedor invisible». Aquí relacionas: ¿qué percepción encaja en qué tienda?',
   pt='Lembra-te dos exemplos da introdução ao vivo «O vendedor invisível». Aqui associas: que perceção combina com que loja?',
   uk='Згадай приклади з live-вступу «Невидимий продавець». Тут ти зіставляєш: яке сприйняття пасує до якого магазину?',
   ru='Вспомни примеры из вступления «Невидимый продавец». Здесь ты сопоставляешь: какое восприятие подходит к какому магазину?',
   ar='تذكّر الأمثلة من المدخل المباشر «البائع الخفي». هنا تربط: أي إدراك يناسب أي متجر؟',
   tr='Canlı girişteki „Görünmez satıcı“ örneklerini düşün. Burada eşleştiriyorsun: Hangi algı hangi mağazaya uyuyor?'))
M['LF4_M_7']['lf4'] = ('Im Live-Einstieg habt ihr eine Aktionsfläche geplant. Beantworte hier die Fragen zu einer Fläche „Grillabend“.', dict(
   vi='Trong phần mở đầu trực tiếp, các bạn đã lên kế hoạch cho một khu khuyến mãi. Trả lời ở đây các câu hỏi về khu „buổi nướng thịt“.',
   es='En la introducción en vivo planificasteis una zona de promoción. Responde aquí las preguntas sobre una zona «barbacoa».',
   pt='Na introdução ao vivo planearam uma zona de promoções. Responde aqui às perguntas sobre uma zona «churrasco».',
   uk='У live-вступі ви планували акційну площу. Дай тут відповіді на запитання про площу «Вечір барбекю».',
   ru='Во вступлении в live-формате вы планировали акционную площадь. Ответь здесь на вопросы о площади «Вечер барбекю».',
   ar='في المدخل المباشر خططتم لمساحة عروض. أجب هنا عن الأسئلة حول مساحة «أمسية شواء».',
   tr='Canlı girişte bir kampanya alanı planladınız. Burada „Mangal akşamı“ alanıyla ilgili soruları cevapla.'))
