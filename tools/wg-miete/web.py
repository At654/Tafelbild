"""Digitale Seite zur WG-Miete: Einstieg (Tafel) und Üben (Handy/iPad), Deutsch + Übersetzung darunter."""
import json, html

LANGS = [("de","Nur Deutsch"),("vi","Tiếng Việt"),("ar","العربية"),("tr","Türkçe"),("uk","Українська"),("es","Español"),("pt","Português"),("ru","Русский")]
# key: (de, vi, ar, tr, uk, es, pt, ru)
T = {
"t_ein": ("Einstieg","Khởi động","التمهيد","Giriş","Вступ","Introducción","Introdução","Введение"),
"t_ueb": ("Üben","Luyện tập","التدريب","Alıştırma","Вправи","Practicar","Praticar","Тренировка"),
"h1": ("Ich ziehe in eine WG","Tôi dọn vào ở ghép","أنتقل إلى سكن مشترك","Ortak bir eve taşınıyorum","Я переїжджаю в спільну квартиру","Me mudo a un piso compartido","Vou morar numa casa partilhada","Я переезжаю в общую квартиру"),
"q1": ("Die Miete ist 900 € im Monat. Wir sind 3 Personen. Wie viel soll jede Person zahlen?","Tiền thuê nhà là 900 € một tháng. Chúng tôi có 3 người. Mỗi người nên trả bao nhiêu?","الإيجار 900 € في الشهر. نحن 3 أشخاص. كم يجب أن يدفع كل شخص؟","Kira ayda 900 €. 3 kişiyiz. Her kişi ne kadar ödemeli?","Орендна плата — 900 € на місяць. Нас 3 особи. Скільки має платити кожен?","El alquiler es de 900 € al mes. Somos 3 personas. ¿Cuánto debe pagar cada una?","A renda é de 900 € por mês. Somos 3 pessoas. Quanto deve pagar cada uma?","Аренда — 900 € в месяц. Нас 3 человека. Сколько должен платить каждый?"),
"h2": ("Vorschlag 1: Jeder zahlt gleich viel","Đề xuất 1: Mỗi người trả bằng nhau","الاقتراح 1: كل شخص يدفع المبلغ نفسه","Öneri 1: Herkes eşit öder","Пропозиція 1: кожен платить однаково","Propuesta 1: todos pagan lo mismo","Proposta 1: todos pagam o mesmo","Предложение 1: все платят поровну"),
"q2": ("Ist das gerecht? Warum? Warum nicht?","Như vậy có công bằng không? Tại sao có? Tại sao không?","هل هذا عادل؟ لماذا؟ ولماذا لا؟","Bu adil mi? Neden? Neden değil?","Це справедливо? Чому? Чому ні?","¿Es justo? ¿Por qué? ¿Por qué no?","Isso é justo? Porquê? Porque não?","Это справедливо? Почему? Почему нет?"),
"h3": ("Jetzt seht ihr die Zimmer","Bây giờ các bạn thấy các phòng","الآن ترون الغرف","Şimdi odaları görüyorsunuz","Тепер ви бачите кімнати","Ahora veis las habitaciones","Agora vocês veem os quartos","Теперь вы видите комнаты"),
"q3": ("Was schlagt ihr vor? Tippt euren Vorschlag ein.","Các bạn đề xuất gì? Hãy nhập đề xuất của mình.","ماذا تقترحون؟ اكتبوا اقتراحكم.","Ne önerirsiniz? Önerinizi yazın.","Що ви пропонуєте? Введіть свою пропозицію.","¿Qué proponéis? Escribid vuestra propuesta.","O que propõem? Escrevam a vossa proposta.","Что вы предлагаете? Введите своё предложение."),
"h4": ("Rechnen in 4 Schritten","Tính theo 4 bước","الحساب في 4 خطوات","4 adımda hesaplama","Обчислення за 4 кроки","Calcular en 4 pasos","Calcular em 4 passos","Расчёт за 4 шага"),
"s1": ("Anteile bestimmen","Xác định số phần","تحديد الحصص","Payları belirle","Визначити частки","Determinar las partes","Determinar as partes","Определить доли"),
"s2": ("Anteile addieren","Cộng các phần","جمع الحصص","Payları topla","Додати частки","Sumar las partes","Somar as partes","Сложить доли"),
"s3": ("Wert von 1 Anteil berechnen","Tính giá trị của 1 phần","حساب قيمة الحصة الواحدة","1 payın değerini hesapla","Обчислити вартість 1 частки","Calcular el valor de 1 parte","Calcular o valor de 1 parte","Вычислить стоимость 1 доли"),
"s4": ("Mal eigene Anteile, dann Probe","Nhân với số phần của mỗi người, rồi thử lại","الضرب في حصص كل شخص ثم التحقق","Kendi paylarıyla çarp, sonra sağlamasını yap","Помножити на свої частки, потім перевірка","Multiplicar por las partes propias y comprobar","Multiplicar pelas próprias partes e verificar","Умножить на свои доли, затем проверка"),
"h5": ("Und im Kaufhaus? Welcher Schlüssel passt?","Còn trong cửa hàng bách hóa? Tiêu chí phân bổ nào phù hợp?","وفي المتجر الكبير؟ أي مفتاح توزيع مناسب؟","Peki mağazada? Hangi dağıtım anahtarı uygun?","А в універмазі? Який ключ розподілу підходить?","¿Y en los grandes almacenes? ¿Qué criterio de reparto encaja?","E no armazém comercial? Que critério de repartição serve?","А в универмаге? Какой ключ распределения подходит?"),
"k1": ("Heizkosten für drei Abteilungen","Chi phí sưởi cho ba gian hàng","تكاليف التدفئة لثلاثة أقسام","Üç reyonun ısıtma gideri","Витрати на опалення для трьох відділів","Calefacción de tres secciones","Custos de aquecimento de três secções","Расходы на отопление трёх отделов"),
"k2": ("Fracht für Obstkisten","Cước vận chuyển các thùng hoa quả","أجرة شحن صناديق الفاكهة","Meyve kasalarının nakliyesi","Перевезення ящиків із фруктами","Flete de cajas de fruta","Frete de caixas de fruta","Перевозка ящиков с фруктами"),
"k3": ("Transport für T-Shirts und Hosen","Vận chuyển áo phông và quần","نقل القمصان والسراويل","Tişört ve pantolon taşıma","Транспортування футболок і штанів","Transporte de camisetas y pantalones","Transporte de t-shirts e calças","Доставка футболок и брюк"),
"k4": ("Prämie für Vollzeit und Teilzeit","Tiền thưởng cho người làm toàn thời gian và bán thời gian","مكافأة للدوام الكامل والجزئي","Tam ve yarı zamanlı çalışanlar için prim","Премія для повної та часткової зайнятості","Prima para jornada completa y parcial","Prémio para tempo inteiro e parcial","Премия за полную и частичную занятость"),
"w1": ("Fläche (m²)","diện tích (m²)","المساحة (م²)","alan (m²)","площа (м²)","superficie (m²)","área (m²)","площадь (м²)"),
"w2": ("Gewicht (kg)","khối lượng (kg)","الوزن (كغ)","ağırlık (kg)","вага (кг)","peso (kg)","peso (kg)","вес (кг)"),
"w3": ("Stückzahl","số lượng cái","عدد القطع","adet","кількість штук","número de unidades","número de unidades","количество штук"),
"w4": ("Arbeitsstunden","số giờ làm","ساعات العمل","çalışma saati","робочі години","horas de trabajo","horas de trabalho","рабочие часы"),
"sit": ("Sie sind Auszubildende/r im Kaufhaus Hansen in Bremerhaven. Kosten und Prämien müssen verteilt werden.","Bạn là học viên học nghề tại cửa hàng bách hóa Hansen ở Bremerhaven. Cần phân bổ chi phí và tiền thưởng.","أنت متدرب/ة في متجر Hansen في بريمرهافن. يجب توزيع التكاليف والمكافآت.","Bremerhaven'deki Hansen mağazasında meslek eğitimi alıyorsunuz. Giderler ve primler dağıtılmalı.","Ви проходите навчання в універмазі Hansen у Бремергафені. Потрібно розподілити витрати та премії.","Usted es aprendiz en los grandes almacenes Hansen de Bremerhaven. Hay que repartir costes y primas.","Você é aprendiz no armazém Hansen em Bremerhaven. É preciso repartir custos e prémios.","Вы проходите обучение в универмаге Hansen в Бремерхафене. Нужно распределить расходы и премии."),
"a1": ("Ein Werbeprospekt kostet 4.800,00 €. Die Kosten werden nach der Verkaufsfläche verteilt: Damenmode 500 m², Herrenmode 300 m², Sport 400 m². Ermitteln Sie den Anteil der Sportabteilung.","Một tờ quảng cáo tốn 4.800,00 €. Chi phí được chia theo diện tích bán hàng: thời trang nữ 500 m², thời trang nam 300 m², thể thao 400 m². Tính phần của gian thể thao.","تبلغ تكلفة نشرة إعلانية 4.800,00 €. توزع حسب مساحة البيع: أزياء نسائية 500 م²، أزياء رجالية 300 م²، رياضة 400 م². احسب حصة قسم الرياضة.","Bir reklam broşürü 4.800,00 € tutuyor. Gider satış alanına göre dağıtılır: kadın giyim 500 m², erkek giyim 300 m², spor 400 m². Spor reyonunun payını bulun.","Рекламний проспект коштує 4.800,00 €. Витрати ділять за торговою площею: жіночий одяг 500 м², чоловічий 300 м², спорт 400 м². Визначте частку спортивного відділу.","Un folleto publicitario cuesta 4.800,00 €. Se reparte según la superficie de venta: moda mujer 500 m², moda hombre 300 m², deporte 400 m². Calcule la parte de la sección de deporte.","Um folheto publicitário custa 4.800,00 €. Reparte-se pela área de venda: moda senhora 500 m², moda homem 300 m², desporto 400 m². Calcule a parte da secção de desporto.","Рекламный проспект стоит 4.800,00 €. Расходы делят по торговой площади: женская одежда 500 м², мужская 300 м², спорт 400 м². Определите долю спортивного отдела."),
"a2": ("Der Transport kostet 180,00 €. Geliefert werden 150 T-Shirts, 90 Hosen und 60 Jacken. Verteilt wird nach Stückzahl. Ermitteln Sie den Anteil für die Hosen.","Vận chuyển tốn 180,00 €. Hàng giao gồm 150 áo phông, 90 quần và 60 áo khoác. Chia theo số lượng cái. Tính phần cho quần.","تكلفة النقل 180,00 €. تم توريد 150 قميصًا و90 سروالًا و60 سترة. التوزيع حسب عدد القطع. احسب حصة السراويل.","Taşıma 180,00 € tutuyor. 150 tişört, 90 pantolon ve 60 ceket teslim ediliyor. Adede göre dağıtılır. Pantolonların payını bulun.","Транспортування коштує 180,00 €. Доставлено 150 футболок, 90 штанів і 60 курток. Ділять за кількістю штук. Визначте частку для штанів.","El transporte cuesta 180,00 €. Se entregan 150 camisetas, 90 pantalones y 60 chaquetas. Se reparte por unidades. Calcule la parte de los pantalones.","O transporte custa 180,00 €. São entregues 150 t-shirts, 90 calças e 60 casacos. Reparte-se por unidades. Calcule a parte das calças.","Доставка стоит 180,00 €. Привезли 150 футболок, 90 брюк и 60 курток. Делят по количеству штук. Определите долю брюк."),
"a3": ("Die Fracht kostet 96,00 €. Die Lieferung: 120 kg Äpfel, 80 kg Birnen, 200 kg Bananen. Verteilt wird nach Gewicht. Ermitteln Sie den Anteil für die Bananen.","Cước phí là 96,00 €. Lô hàng: 120 kg táo, 80 kg lê, 200 kg chuối. Chia theo khối lượng. Tính phần cho chuối.","أجرة الشحن 96,00 €. الشحنة: 120 كغ تفاح، 80 كغ إجاص، 200 كغ موز. التوزيع حسب الوزن. احسب حصة الموز.","Nakliye 96,00 €. Teslimat: 120 kg elma, 80 kg armut, 200 kg muz. Ağırlığa göre dağıtılır. Muzların payını bulun.","Перевезення коштує 96,00 €. Поставка: 120 кг яблук, 80 кг груш, 200 кг бананів. Ділять за вагою. Визначте частку для бананів.","El flete cuesta 96,00 €. La entrega: 120 kg de manzanas, 80 kg de peras, 200 kg de plátanos. Se reparte por peso. Calcule la parte de los plátanos.","O frete custa 96,00 €. A entrega: 120 kg de maçãs, 80 kg de peras, 200 kg de bananas. Reparte-se por peso. Calcule a parte das bananas.","Перевозка стоит 96,00 €. Поставка: 120 кг яблок, 80 кг груш, 200 кг бананов. Делят по весу. Определите долю бананов."),
"a4": ("Eine Prämie von 600,00 € wird nach Arbeitsstunden verteilt: Lea 160 Stunden, Omar 120 Stunden, Mai 120 Stunden. Ermitteln Sie Leas Prämie.","Tiền thưởng 600,00 € được chia theo giờ làm: Lea 160 giờ, Omar 120 giờ, Mai 120 giờ. Tính tiền thưởng của Lea.","توزع مكافأة قدرها 600,00 € حسب ساعات العمل: Lea 160 ساعة، Omar 120 ساعة، Mai 120 ساعة. احسب مكافأة Lea.","600,00 € prim çalışma saatine göre dağıtılır: Lea 160 saat, Omar 120 saat, Mai 120 saat. Lea'nın primini bulun.","Премію 600,00 € ділять за робочими годинами: Lea 160 год, Omar 120 год, Mai 120 год. Визначте премію Lea.","Una prima de 600,00 € se reparte según las horas: Lea 160 horas, Omar 120 horas, Mai 120 horas. Calcule la prima de Lea.","Um prémio de 600,00 € é repartido pelas horas: Lea 160 horas, Omar 120 horas, Mai 120 horas. Calcule o prémio de Lea.","Премию 600,00 € делят по рабочим часам: Lea 160 часов, Omar 120 часов, Mai 120 часов. Определите премию Lea."),
"a5": ("Drei Filialen teilen sich Werbekosten von 750,00 € im Verhältnis 5 : 3 : 2 (Filiale A : B : C). Ermitteln Sie den Anteil von Filiale B.","Ba chi nhánh chia chi phí quảng cáo 750,00 € theo tỉ lệ 5 : 3 : 2 (chi nhánh A : B : C). Tính phần của chi nhánh B.","تتقاسم ثلاثة فروع تكاليف إعلان 750,00 € بنسبة 5 : 3 : 2 (الفرع A : B : C). احسب حصة الفرع B.","Üç şube 750,00 € reklam giderini 5 : 3 : 2 oranında paylaşıyor (şube A : B : C). B şubesinin payını bulun.","Три філії ділять витрати на рекламу 750,00 € у відношенні 5 : 3 : 2 (філія A : B : C). Визначте частку філії B.","Tres sucursales reparten 750,00 € de publicidad en proporción 5 : 3 : 2 (sucursal A : B : C). Calcule la parte de la sucursal B.","Três filiais repartem 750,00 € de publicidade na proporção 5 : 3 : 2 (filial A : B : C). Calcule a parte da filial B.","Три филиала делят расходы на рекламу 750,00 € в отношении 5 : 3 : 2 (филиал A : B : C). Определите долю филиала B."),
"a6": ("Heizkosten von 3.000,00 € werden nach Fläche verteilt: Abteilung A 250 m², B 150 m², C 100 m². Stellen Sie fest, welche Aussage NICHT richtig ist.","Chi phí sưởi 3.000,00 € được chia theo diện tích: gian A 250 m², B 150 m², C 100 m². Xác định câu nào KHÔNG đúng.","توزع تكاليف تدفئة 3.000,00 € حسب المساحة: القسم A 250 م²، B 150 م²، C 100 م². حدد العبارة غير الصحيحة.","3.000,00 € ısıtma gideri alana göre dağıtılır: A reyonu 250 m², B 150 m², C 100 m². Hangi ifadenin doğru OLMADIĞINI bulun.","Витрати на опалення 3.000,00 € ділять за площею: відділ A 250 м², B 150 м², C 100 м². Визначте, яке твердження НЕПРАВИЛЬНЕ.","3.000,00 € de calefacción se reparten por superficie: sección A 250 m², B 150 m², C 100 m². Indique qué afirmación NO es correcta.","3.000,00 € de aquecimento repartem-se pela área: secção A 250 m², B 150 m², C 100 m². Indique qual afirmação NÃO está correta.","Расходы на отопление 3.000,00 € делят по площади: отдел A 250 м², B 150 м², C 100 м². Определите, какое утверждение НЕВЕРНО."),
"m1": ("Die Summe der Flächen ist 500 m².","Tổng diện tích là 500 m².","مجموع المساحات 500 م².","Alanların toplamı 500 m².","Сума площ — 500 м².","La suma de las superficies es 500 m².","A soma das áreas é 500 m².","Сумма площадей — 500 м²."),
"m2": ("Auf 1 m² entfallen 6,00 €.","Mỗi 1 m² chịu 6,00 €.","يخص كل 1 م² مبلغ 6,00 €.","1 m²'ye 6,00 € düşer.","На 1 м² припадає 6,00 €.","A 1 m² le corresponden 6,00 €.","A 1 m² cabem 6,00 €.","На 1 м² приходится 6,00 €."),
"m3": ("Abteilung A trägt 1.500,00 €.","Gian A chịu 1.500,00 €.","يتحمل القسم A مبلغ 1.500,00 €.","A reyonu 1.500,00 € öder.","Відділ A платить 1.500,00 €.","La sección A paga 1.500,00 €.","A secção A paga 1.500,00 €.","Отдел A платит 1.500,00 €."),
"m4": ("Abteilung B trägt 750,00 €.","Gian B chịu 750,00 €.","يتحمل القسم B مبلغ 750,00 €.","B reyonu 750,00 € öder.","Відділ B платить 750,00 €.","La sección B paga 750,00 €.","A secção B paga 750,00 €.","Отдел B платит 750,00 €."),
"m5": ("Abteilung C trägt 600,00 €.","Gian C chịu 600,00 €.","يتحمل القسم C مبلغ 600,00 €.","C reyonu 600,00 € öder.","Відділ C платить 600,00 €.","La sección C paga 600,00 €.","A secção C paga 600,00 €.","Отдел C платит 600,00 €."),
"a7": ("Bringen Sie die Schritte in die richtige Reihenfolge (1 bis 4).","Sắp xếp các bước theo đúng thứ tự (1 đến 4).","رتب الخطوات بالترتيب الصحيح (من 1 إلى 4).","Adımları doğru sıraya koyun (1'den 4'e).","Розташуйте кроки в правильному порядку (від 1 до 4).","Ordene los pasos correctamente (del 1 al 4).","Coloque os passos pela ordem correta (1 a 4).","Расположите шаги в правильном порядке (от 1 до 4)."),
"r1": ("Wert von 1 Anteil berechnen","Tính giá trị của 1 phần","حساب قيمة الحصة الواحدة","1 payın değerini hesapla","Обчислити вартість 1 частки","Calcular el valor de 1 parte","Calcular o valor de 1 parte","Вычислить стоимость 1 доли"),
"r2": ("Probe: alle Teilbeträge addieren","Thử lại: cộng tất cả số tiền thành phần","التحقق: جمع كل المبالغ الجزئية","Sağlama: tüm kısmi tutarları topla","Перевірка: додати всі часткові суми","Comprobación: sumar todos los importes","Verificação: somar todos os montantes","Проверка: сложить все частичные суммы"),
"r3": ("Alle Anteile addieren","Cộng tất cả các phần","جمع كل الحصص","Tüm payları topla","Додати всі частки","Sumar todas las partes","Somar todas as partes","Сложить все доли"),
"r4": ("Wert von 1 Anteil mit den eigenen Anteilen malnehmen","Nhân giá trị 1 phần với số phần của mình","ضرب قيمة الحصة الواحدة في عدد الحصص الخاصة","1 payın değerini kendi pay sayısıyla çarp","Помножити вартість 1 частки на свої частки","Multiplicar el valor de 1 parte por las partes propias","Multiplicar o valor de 1 parte pelas próprias partes","Умножить стоимость 1 доли на свои доли"),
"a8": ("Ordnen Sie den Kosten den passenden Verteilungsschlüssel zu.","Ghép mỗi loại chi phí với tiêu chí phân bổ phù hợp.","اربط كل تكلفة بمفتاح التوزيع المناسب.","Her gidere uygun dağıtım anahtarını eşleştirin.","Доберіть до кожних витрат відповідний ключ розподілу.","Relacione cada coste con el criterio de reparto adecuado.","Associe a cada custo o critério de repartição adequado.","Подберите к каждым расходам подходящий ключ распределения."),
"z1": ("Fracht für Säcke mit Kartoffeln und Zwiebeln","Cước vận chuyển các bao khoai tây và hành","أجرة شحن أكياس البطاطس والبصل","Patates ve soğan çuvallarının nakliyesi","Перевезення мішків картоплі та цибулі","Flete de sacos de patatas y cebollas","Frete de sacos de batatas e cebolas","Перевозка мешков картофеля и лука"),
"z2": ("Prämie für Vollzeit- und Teilzeitkräfte","Tiền thưởng cho nhân viên toàn thời gian và bán thời gian","مكافأة العاملين بدوام كامل وجزئي","Tam ve yarı zamanlı personelin primi","Премія працівникам повної та часткової зайнятості","Prima para personal a jornada completa y parcial","Prémio para pessoal a tempo inteiro e parcial","Премия сотрудникам с полной и частичной занятостью"),
"z3": ("Miete für die Abteilungen","Tiền thuê mặt bằng cho các gian hàng","إيجار الأقسام","Reyonların kirası","Оренда для відділів","Alquiler de las secciones","Renda das secções","Аренда для отделов"),
"z4": ("Etikettieren von gleich teuren Artikeln","Dán nhãn các mặt hàng có giá bằng nhau","وضع الملصقات على سلع متساوية السعر","Aynı fiyatlı ürünlerin etiketlenmesi","Маркування товарів однакової ціни","Etiquetado de artículos del mismo precio","Etiquetagem de artigos do mesmo preço","Маркировка товаров одинаковой цены"),
"a9": ("Die Reinigung kostet 1.350,00 €. Verteilen Sie die Kosten nach Fläche und machen Sie die Probe.","Vệ sinh tốn 1.350,00 €. Chia chi phí theo diện tích và thử lại.","تكلفة التنظيف 1.350,00 €. وزع التكاليف حسب المساحة وتحقق من النتيجة.","Temizlik 1.350,00 € tutuyor. Gideri alana göre dağıtın ve sağlamasını yapın.","Прибирання коштує 1.350,00 €. Розподіліть витрати за площею та зробіть перевірку.","La limpieza cuesta 1.350,00 €. Reparta el coste por superficie y compruebe.","A limpeza custa 1.350,00 €. Reparta o custo pela área e faça a verificação.","Уборка стоит 1.350,00 €. Распределите расходы по площади и сделайте проверку."),
"e1": ("Elektro","Điện máy","الأجهزة الكهربائية","Elektronik","Електротовари","Electrodomésticos","Eletrodomésticos","Электротовары"),
"e2": ("Haushalt","Đồ gia dụng","الأدوات المنزلية","Ev eşyaları","Господарські товари","Hogar","Artigos para o lar","Товары для дома"),
"e3": ("Drogerie","Hóa mỹ phẩm","مستحضرات العناية","Kozmetik ve temizlik","Дрогерія","Droguería","Drogaria","Бытовая химия и косметика"),
"a10": ("Für Profis: Werbekosten von 2.400,00 € werden nach Umsatz verteilt: Mode 80.000 €, Sport 50.000 €, Spielwaren 30.000 €. Ermitteln Sie den Anteil der Mode. Nennen Sie einen Grund, warum die Abteilungen über diesen Schlüssel streiten könnten.","Nâng cao: Chi phí quảng cáo 2.400,00 € được chia theo doanh thu: thời trang 80.000 €, thể thao 50.000 €, đồ chơi 30.000 €. Tính phần của thời trang. Nêu một lý do khiến các gian hàng có thể tranh cãi về tiêu chí này.","للمتقدمين: توزع تكاليف إعلان 2.400,00 € حسب المبيعات: الأزياء 80.000 €، الرياضة 50.000 €، الألعاب 30.000 €. احسب حصة الأزياء. اذكر سببًا قد يجعل الأقسام تختلف على هذا المفتاح.","Uzmanlar için: 2.400,00 € reklam gideri ciroya göre dağıtılır: moda 80.000 €, spor 50.000 €, oyuncak 30.000 €. Modanın payını bulun. Reyonların bu anahtar üzerinde neden tartışabileceğine dair bir gerekçe yazın.","Для профі: витрати на рекламу 2.400,00 € ділять за оборотом: мода 80.000 €, спорт 50.000 €, іграшки 30.000 €. Визначте частку моди. Назвіть причину, чому відділи могли б сперечатися щодо цього ключа.","Para expertos: 2.400,00 € de publicidad se reparten según las ventas: moda 80.000 €, deporte 50.000 €, juguetes 30.000 €. Calcule la parte de moda. Nombre un motivo por el que las secciones podrían discutir este criterio.","Para peritos: 2.400,00 € de publicidade repartem-se pelo volume de vendas: moda 80.000 €, desporto 50.000 €, brinquedos 30.000 €. Calcule a parte da moda. Indique um motivo para as secções discordarem deste critério.","Для профи: расходы на рекламу 2.400,00 € делят по обороту: мода 80.000 €, спорт 50.000 €, игрушки 30.000 €. Определите долю моды. Назовите причину, почему отделы могли бы спорить об этом ключе."),
"b10": ("Beispiel: Viel Umsatz heißt nicht, dass die Abteilung auch viel von der Werbung hat.","Ví dụ: Doanh thu cao không có nghĩa là gian hàng được lợi nhiều từ quảng cáo.","مثال: المبيعات العالية لا تعني أن القسم يستفيد كثيرًا من الإعلان.","Örnek: Cironun yüksek olması, reyonun reklamdan çok yararlandığı anlamına gelmez.","Приклад: великий оборот не означає, що відділ має багато користі від реклами.","Ejemplo: vender mucho no significa que la sección se beneficie mucho de la publicidad.","Exemplo: vender muito não significa que a secção beneficie muito da publicidade.","Пример: большой оборот не значит, что отдел получает большую пользу от рекламы."),
"a11": ("Für Profis: Die Modeabteilung hat 120 m² und zahlt 360,00 € Stromkosten. Alle Abteilungen zusammen haben 500 m². Verteilt wird nach Fläche. Ermitteln Sie die gesamten Stromkosten.","Nâng cao: Gian thời trang rộng 120 m² và trả 360,00 € tiền điện. Tất cả các gian cộng lại là 500 m². Chia theo diện tích. Tính tổng tiền điện.","للمتقدمين: مساحة قسم الأزياء 120 م² ويدفع 360,00 € للكهرباء. مساحة كل الأقسام معًا 500 م². التوزيع حسب المساحة. احسب تكاليف الكهرباء الإجمالية.","Uzmanlar için: Moda reyonu 120 m² ve 360,00 € elektrik ödüyor. Tüm reyonlar toplam 500 m². Alana göre dağıtılır. Toplam elektrik giderini bulun.","Для профі: відділ моди має 120 м² і платить 360,00 € за електрику. Усі відділи разом мають 500 м². Ділять за площею. Визначте загальні витрати на електрику.","Para expertos: la sección de moda tiene 120 m² y paga 360,00 € de electricidad. Todas las secciones suman 500 m². Se reparte por superficie. Calcule el coste total de electricidad.","Para peritos: a secção de moda tem 120 m² e paga 360,00 € de eletricidade. Todas as secções somam 500 m². Reparte-se pela área. Calcule o custo total de eletricidade.","Для профи: отдел моды занимает 120 м² и платит 360,00 € за электричество. Все отделы вместе — 500 м². Делят по площади. Определите общие расходы на электричество."),
}

# Nr.: (Art, richtige Antworten, Rechenweg)
AUF = [
 (1,"num",[1600],"4.800 : 1.200 × 400 = 1.600,00 €"), (2,"num",[54],"180 : 300 × 90 = 54,00 €"),
 (3,"num",[48],"96 : 400 × 200 = 48,00 €"), (4,"num",[240],"600 : 400 × 160 = 240,00 €"),
 (5,"num",[225],"750 : 10 × 3 = 225,00 €"), (6,"mc",[4],"3.000 : 500 × 150 = 900,00 €"),
 (7,"sel",[2,4,1,3],"2 – 4 – 1 – 3"), (8,"sel",[2,4,1,3],"2 – 4 – 1 – 3"),
 (9,"num",[450,675,225],"1.350 : 540 = 2,50 € · 450 + 675 + 225 = 1.350 €"),
 (10,"num",[1200],"2.400 : 160.000 × 80.000 = 1.200,00 €"), (11,"num",[1500],"360 : 120 × 500 = 1.500,00 €"),
]

def bi(k, tag="span"):
    return f'<{tag}><span lang="de">{html.escape(T[k][0])}</span><span class="tr" data-k="{k}"></span></{tag}>'

NAMEN = ("Frau T.", "Alex", "Kim")

def seite(plan, table):
    feld = lambda i, lab="": f'<label class="feld">{lab}<input inputmode="decimal" autocomplete="off" data-i="{i}"> €</label>'
    sel = lambda i: f'<select data-i="{i}" aria-label="Nummer"><option value="">–</option>' + "".join(f"<option>{n}</option>" for n in range(1,5)) + "</select>"
    tasks = ""
    for nr, art, sol, weg in AUF:
        if art == "mc":
            body = "".join(f'<label class="opt"><input type="radio" name="mc" value="{i}"> {i}. {bi("m%d" % i)}</label>' for i in range(1,6))
        elif nr == 7:
            body = "".join(f'<div class="opt">{sel(i)} {bi("r%d" % (i+1))}</div>' for i in range(4))
        elif nr == 8:
            body = "<ol class='keys'>" + "".join(f"<li>{bi('w%d' % i)}</li>" for i in range(1,5)) + "</ol>" + "".join(f'<div class="opt">{sel(i)} {bi("z%d" % (i+1))}</div>' for i in range(4))
        elif nr == 9:
            body = "".join(f'<div class="opt">{bi("e%d" % (i+1))} ({m} m²) {feld(i)}</div>' for i, m in enumerate((180,270,90)))
        else:
            body = feld(0)
            if nr == 10: body += "<textarea rows='3' aria-label='Grund'></textarea>"
        extra = bi("b10","p") if nr == 10 else ""
        tasks += (f'<article data-nr="{nr}" data-art="{art}" data-sol="{",".join(map(str,sol))}"><h3>{nr}.</h3>{bi("a%d" % nr,"p")}{body}'
                  f'<button type="button" class="check">Prüfen ✓</button><p class="fb" aria-live="polite"></p><div class="weg" hidden><b>{weg}</b>{extra}</div></article>')
    card = lambda h, b: f"<section>{bi(h,'h2')}{b}</section>"
    inputs = "".join(f"<label class='vor'>{n}<input inputmode='decimal' autocomplete='off'></label>" for n in ("Frau T.","Alex","Kim"))
    rows = [["Frau T.","30 m²",3,"450 €"],["Alex","20 m²",2,"300 €"],["Kim","10 m²",1,"150 €"],["Summe","60 m²",6,"900 €"]]
    rows = [[a, b, f"<span class='h s1'>{c}</span>" if a != "Summe" else f"<span class='h s2'>{c}</span>", f"<span class='h s4'>{d}</span>"] for a,b,c,d in rows]
    formel = ["30 : 20 : 10 = 3 : 2 : 1", "3 + 2 + 1 = 6", "900 € : 6 = 150 €", "450 + 300 + 150 = 900 €"]
    namen = ("<details class='namen'><summary>✏️ Namen ändern</summary><div class='in'>"
             + "".join(f"<label class='vor'>{m} m²<input data-name='{i}' maxlength='12' autocomplete='off' placeholder='{n}'></label>"
                       for i, (n, m) in enumerate(zip(NAMEN, (30, 20, 10))))
             + "</div></details>")
    slides = [
     card("h1", plan(False) + bi("q1","p") + namen),
     card("h2", "<p class='formel'>900 € : 3 = 300 €</p>" + bi("q2","p")),
     card("h3", plan(True) + bi("q3","p") + f"<div class='in'>{inputs}</div><p id='sum' aria-live='polite'>Zusammen: 0 €</p>"),
     card("h4", table(["Person","Zimmer","Anteile","Miete"], rows) + "<ol>" + "".join(f"<li class='h s{i}'>{bi('s%d' % i)}<b style='display:block'>{f}</b></li>" for i,f in enumerate(formel,1)) + "</ol><button type='button' id='step'>Nächsten Schritt zeigen</button>"),
     card("h5", "<ul>" + "".join(f"<li>{bi('k%d' % i)} <div class='h loes'>→ {bi('w%d' % i)}</div></li>" for i in range(1,5)) + "</ul><button type='button' id='all'>Lösungen zeigen</button>"),
    ]
    folien = "".join(slides)
    folien = folien.replace(">Mein Zimmer (Frau T.)<", " data-w='330' data-vor='Mein Zimmer (' data-nach=')' data-n='0'>Mein Zimmer (Frau T.)<")
    for i, n in ((1, "Alex"), (2, "Kim")):
        folien = folien.replace(f">Zimmer {n}<", f" data-w='{(190, 160)[i-1]}' data-vor='Zimmer ' data-n='{i}'>Zimmer {n}<")
    for i, n in enumerate(NAMEN):
        folien = folien.replace(f"<td>{n}</td>", f"<td data-n='{i}'>{n}</td>").replace(f"<label class='vor'>{n}<input", f"<label class='vor'><span data-n='{i}'>{n}</span><input")
    tr = {k: dict(zip([l for l,_ in LANGS[1:]], v[1:])) for k, v in T.items()}
    opts = "".join(f"<option value='{c}'>{n}</option>" for c, n in LANGS)
    return """<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>LF 3 · Modul 17 · Die WG-Miete</title><link rel="stylesheet" href="ipad_touch.css"><style>
body{margin:0;font:18px/1.45 system-ui,Arial,sans-serif;background:#f4f6fa;color:#1b2340}main{max-width:900px;margin:auto;padding:16px}
header{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}header select{margin-left:auto}
section,article{background:#fff;border-radius:14px;padding:18px;margin-bottom:12px}#ein section{display:none;font-size:1.3rem}#ein section.on{display:block}
h2{margin-top:0;color:#2b4590}h3{margin:0;color:#2b4590}[hidden]{display:none!important}.tr{display:block;color:#5a6485;font-size:.9em;font-weight:normal}.tr:empty{display:none}
button.tab.on .tr{color:#dbe2ff}.plan{display:block;width:100%;max-width:620px;margin:auto}.namen summary{cursor:pointer;font-size:1rem;color:#2b4590;padding:8px 0}.formel{font-size:2rem;font-weight:bold}
table{border-collapse:collapse;width:100%}td,th{border:2px solid #2b4590;padding:8px;text-align:center}.h{visibility:hidden}.h.on{visibility:visible}
.in{display:flex;gap:12px;flex-wrap:wrap}.vor input{display:block;font-size:1.5rem;width:7em;padding:6px}
.feld{display:inline-block;margin:6px 0}.feld input{font-size:1.3rem;width:7em;padding:6px}select,textarea{font:inherit;padding:6px}textarea{width:100%;box-sizing:border-box}
.opt{display:flex;gap:8px;align-items:flex-start;margin:8px 0;flex-wrap:wrap}
button{font-size:1.05rem;padding:10px 18px;border-radius:10px;border:2px solid #2b4590;background:#2b4590;color:#fff;cursor:pointer}button.tab{background:#fff;color:#2b4590}button.tab.on{background:#2b4590;color:#fff}button:disabled{opacity:.35}
.check{display:block;margin-top:8px}.fb{font-weight:bold}.ok{color:#17702c}.no{color:#b3261e}nav{display:flex;justify-content:space-between;align-items:center}
</style></head><body><main><header><button type="button" class="tab" data-t="ein">""" + bi("t_ein") + """</button><button type="button" class="tab" data-t="ueb">""" + bi("t_ueb") + """</button><select id="lang" aria-label="Sprache">""" + opts + """</select></header>
<div id="ein">""" + folien + """<nav><button type="button" id="back">← Zurück</button><span id="pos"></span><button type="button" id="next">Weiter →</button></nav></div>
<div id="ueb" hidden><section>""" + bi("sit","p") + "</section>" + tasks + """<section id="ende" hidden><h2 id="score"></h2><div id="buchen"></div></section></div></main>
<script src="punkte_konto.js"></script><script>
var TR=""" + json.dumps(tr, ensure_ascii=False) + """;
var $=function(x){return document.getElementById(x)},all=function(s,e){return Array.prototype.slice.call((e||document).querySelectorAll(s))};
var q=new URLSearchParams(location.search),lang='de';
function setLang(l){lang=l;all('.tr').forEach(function(e){e.textContent=l==='de'?'':TR[e.dataset.k][l];e.lang=l;e.dir=l==='ar'?'rtl':'ltr'});$('lang').value=l}
try{var g=localStorage.getItem('ds_lang');if(g==='de'||TR.h1[g])lang=g}catch(e){}
if(q.get('lang')==='de'||TR.h1[q.get('lang')])lang=q.get('lang');setLang(lang);
$('lang').onchange=function(){setLang(this.value);try{localStorage.setItem('ds_lang',lang)}catch(e){}};
function tab(t){$('ein').hidden=t!=='ein';$('ueb').hidden=t!=='ueb';all('.tab').forEach(function(b){b.classList.toggle('on',b.dataset.t===t)})}
all('.tab').forEach(function(b){b.onclick=function(){tab(b.dataset.t)}});tab(q.get('teil')==='ueben'?'ueb':'ein');
var S=all('#ein section'),i=0;
function show(){S.forEach(function(s,k){s.classList.toggle('on',k===i)});$('pos').textContent=(i+1)+' / '+S.length;$('back').disabled=!i;$('next').disabled=i===S.length-1}
$('back').onclick=function(){i--;show()};$('next').onclick=function(){i++;show()};show();
function zahl(s){s=String(s).replace(/[€\\s]/g,'');if(s.indexOf(',')>-1)s=s.replace(/\\./g,'').replace(',','.');else if(!/\\.\\d{1,2}$/.test(s))s=s.replace(/\\./g,'');return s===''?NaN:Number(s)}
all('.vor input').forEach(function(e){e.oninput=function(){var t=0;all('.vor input').forEach(function(x){t+=zahl(x.value)||0});
$('sum').textContent='Zusammen: '+t.toLocaleString('de-DE')+' €'+(Math.abs(t-900)<0.005?' ✓':t>900?' – zu viel':' – es fehlt noch etwas')}});
var STD=""" + json.dumps(NAMEN) + """,namen=[];
try{namen=JSON.parse(localStorage.getItem('wg_namen'))||[]}catch(e){}
function setNamen(){all('[data-n]').forEach(function(e){var t=(e.getAttribute('data-vor')||'')+((namen[e.dataset.n]||'').trim()||STD[e.dataset.n])+(e.getAttribute('data-nach')||'');e.textContent=t;
var w=e.getAttribute('data-w');if(w)e.setAttribute('font-size',Math.min(19,(w-12)/(t.length*0.62)))})}
all('[data-name]').forEach(function(e){e.value=namen[e.dataset.name]||'';e.oninput=function(){namen[e.dataset.name]=e.value;setNamen();try{localStorage.setItem('wg_namen',JSON.stringify(namen))}catch(x){}}});setNamen();
var step=0;$('step').onclick=function(){step++;all('.s'+step).forEach(function(e){e.classList.add('on')});if(step===4)this.disabled=true};
$('all').onclick=function(){all('.loes').forEach(function(h){h.classList.add('on')})};
var erst={},N=all('article').length;
all('article').forEach(function(a){a.querySelector('.check').onclick=function(){
var sol=a.dataset.sol.split(',').map(Number),ist;
if(a.dataset.art==='mc'){var c=a.querySelector('input:checked');ist=[c?Number(c.value):NaN]}
else ist=all('[data-i]',a).map(function(e){return a.dataset.art==='sel'?Number(e.value||NaN):zahl(e.value)});
var fb=a.querySelector('.fb');if(ist.some(isNaN)){fb.className='fb no';fb.textContent='Bitte alles ausfüllen.';return}
var ok=sol.every(function(v,k){return Math.abs(v-ist[k])<0.005});
fb.className='fb '+(ok?'ok':'no');fb.textContent=ok?'✓ Richtig!':'✗ Noch nicht richtig. Schau dir den Rechenweg an.';a.querySelector('.weg').hidden=false;
if(!(a.dataset.nr in erst)){erst[a.dataset.nr]=ok;var k=Object.keys(erst),r=k.filter(function(x){return erst[x]}).length;
if(k.length===N){$('ende').hidden=false;$('score').textContent=r+' von '+N+' beim ersten Versuch richtig';if(window.PKK)PKK.zeige($('buchen'),r,N)}}}});
</script></body></html>"""
