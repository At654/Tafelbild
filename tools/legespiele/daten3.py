# -*- coding: utf-8 -*-
"""Inhalte der Spiele und Bastelbögen, Runde 3.
   Alle Inhalte selbst formuliert – keine originalen IHK-Prüfungsaufgaben.
   Sprachen: V26/2-Lernfelder VI · AR · TR, LF 1/4 und Prüfung ES · PT · RU · VI · AR · TR (kein TI mehr).
   Übersetzungen maschinell erstellt – bitte bei Gelegenheit gegenlesen lassen."""
from daten import T2

L6 = ['es', 'pt', 'ru', 'vi', 'ar', 'tr']
L7 = L6 + ['uk']


def T6(de, es, pt, ru, vi, ar, tr):
    return {'de': de, 'es': es, 'pt': pt, 'ru': ru, 'vi': vi, 'ar': ar, 'tr': tr}


def T7(de, es, pt, ru, vi, ar, tr, uk):
    return dict(T6(de, es, pt, ru, vi, ar, tr), uk=uk)


# ======================================================================= LF 3 · M 2 · Kassen-Rallye (Wechselgeld-Loop)
KASSE_REGELN = [
    T2("Jede Person bekommt eine Karte. START liest die Frage vor.", "Mỗi người nhận một thẻ. Người có START đọc câu hỏi.", "يحصل كل شخص على بطاقة. صاحب START يقرأ السؤال.", "Herkes bir kart alır. START kartı olan soruyu okur."),
    T2("Alle rechnen das Wechselgeld. Wer es hat, ruft „Ich habe …“ und liest die nächste Frage.", "Mọi người tính tiền thối. Ai có kết quả thì nói „Tôi có …“ và đọc câu tiếp theo.", "الجميع يحسب الباقي. من لديه النتيجة يقول «لديّ …» ويقرأ السؤال التالي.", "Herkes para üstünü hesaplar. Sonucu olan „Bende … var“ der ve sonraki soruyu okur."),
    T2("Tipp: Zähle vom Preis hoch bis zum gegebenen Betrag – so machen es Profis an der Kasse.", "Mẹo: Đếm từ giá lên đến số tiền khách đưa – thu ngân chuyên nghiệp làm vậy.", "نصيحة: عُدّ من السعر صعوداً حتى المبلغ المدفوع – هكذا يفعل المحترفون.", "İpucu: Fiyattan verilen tutara kadar yukarı say – kasada profesyoneller böyle yapar."),
]
KASSE_UI = dict(
    habe=T2("Ich habe", "Tôi có", "لديّ", "Bende"),
    q=T2("Wer hat das Wechselgeld? Preis {p}, Kunde gibt {g}", "Ai có tiền thối? Giá {p}, khách đưa {g}", "من لديه الباقي؟ السعر {p}، الزبون يدفع {g}", "Para üstü kimde? Fiyat {p}, müşteri {g} veriyor"),
)
# (Preis in Cent, gegeben in Cent)
KASSE = [(735, 1000), (1249, 2000), (380, 500), (2675, 5000), (99, 200), (1460, 2000), (4320, 5000), (812, 1000),
         (5555, 10000), (1890, 2000), (305, 1000), (2199, 3000), (670, 1000), (3349, 5000), (1488, 1500), (7915, 10000)]

# ======================================================================= LF 9 · M 4 · Kalkulations-Treppe
KALK_REGELN = [
    T2("Du bekommst einen Bezugspreis und drei Zuschläge.", "Bạn nhận một giá nhập và ba khoản cộng thêm.", "تحصل على سعر التكلفة وثلاث إضافات.", "Bir maliyet fiyatı ve üç ek oran alırsın."),
    T2("Rechne Stufe für Stufe nach oben: Handlungskosten – Gewinn – Umsatzsteuer. Immer kaufmännisch auf Cent runden.", "Tính từng bậc lên trên: chi phí kinh doanh – lợi nhuận – thuế. Luôn làm tròn đến xu.", "احسب درجة درجة إلى الأعلى: تكاليف التشغيل – الربح – الضريبة. قرّب دائماً إلى السنت.", "Basamak basamak yukarı hesapla: işletme giderleri – kâr – KDV. Her zaman kuruşa yuvarla."),
    T2("Jeder Zuschlag rechnet auf das Ergebnis davor – Prozente nie addieren!", "Mỗi khoản cộng thêm tính trên kết quả trước đó – không bao giờ cộng các phần trăm!", "كل إضافة تُحسب على النتيجة السابقة – لا تجمع النسب أبداً!", "Her ek oran bir önceki sonuca uygulanır – yüzdeleri asla toplama!"),
]
KALK_STUFEN = [
    T2("Bezugspreis", "Giá nhập hàng", "سعر التكلفة (الاستلام)", "Maliyet fiyatı"),
    T2("+ Handlungskosten", "+ Chi phí kinh doanh", "+ تكاليف التشغيل", "+ İşletme giderleri"),
    T2("= Selbstkosten", "= Giá thành", "= التكلفة الذاتية", "= Toplam maliyet"),
    T2("+ Gewinn", "+ Lợi nhuận", "+ الربح", "+ Kâr"),
    T2("= Nettoverkaufspreis", "= Giá bán chưa thuế", "= سعر البيع الصافي", "= Net satış fiyatı"),
    T2("+ Umsatzsteuer", "+ Thuế giá trị gia tăng", "+ ضريبة المبيعات", "+ KDV"),
    T2("= Bruttoverkaufspreis", "= Giá bán gồm thuế", "= سعر البيع الإجمالي", "= Brüt satış fiyatı"),
]
KALK_WAREN = [  # (Ware, USt-Satz)
    (T2("Hemd", "Áo sơ mi", "قميص", "Gömlek"), 19), (T2("Kaffeemaschine", "Máy pha cà phê", "آلة قهوة", "Kahve makinesi"), 19),
    (T2("Rucksack", "Ba lô", "حقيبة ظهر", "Sırt çantası"), 19), (T2("Honig", "Mật ong", "عسل", "Bal"), 7),
    (T2("Kochbuch", "Sách nấu ăn", "كتاب طبخ", "Yemek kitabı"), 7), (T2("Turnschuhe", "Giày thể thao", "حذاء رياضي", "Spor ayakkabı"), 19),
    (T2("Käse", "Phô mai", "جبن", "Peynir"), 7), (T2("Kopfhörer", "Tai nghe", "سماعات", "Kulaklık"), 19),
]
KALK_UI = dict(
    pruefen=T2("Prüfen", "Kiểm tra", "تحقّق", "Kontrol et"),
    neu=T2("Neue Aufgabe", "Bài mới", "مهمة جديدة", "Yeni görev"),
)

# ======================================================================= Prüfung · P 3 · Wahr oder falsch?
WF_REGELN = [
    T6("Die Lehrkraft zeigt eine Behauptung.", "El profesor muestra una afirmación.", "O professor mostra uma afirmação.", "Учитель показывает утверждение.", "Giáo viên đưa ra một nhận định.", "يعرض المعلم عبارة.", "Öğretmen bir iddia gösterir."),
    T6("Alle stellen sich auf die Seite WAHR oder FALSCH (oder tippen am Handy).", "Todos se colocan en el lado VERDADERO o FALSO (o tocan en el móvil).", "Todos vão para o lado VERDADEIRO ou FALSO (ou tocam no telemóvel).", "Все встают на сторону ВЕРНО или НЕВЕРНО (или нажимают в телефоне).", "Mọi người đứng về phía ĐÚNG hoặc SAI (hoặc chạm trên điện thoại).", "يقف الجميع في جهة صحيح أو خطأ (أو يضغطون على الهاتف).", "Herkes DOĞRU ya da YANLIŞ tarafına geçer (veya telefonda dokunur)."),
    T6("Wer richtig steht, bekommt einen Punkt. Eine Person begründet die Antwort.", "Quien acierta gana un punto. Una persona justifica la respuesta.", "Quem acerta ganha um ponto. Uma pessoa justifica a resposta.", "Кто стоит правильно, получает очко. Один человек объясняет ответ.", "Ai đúng được một điểm. Một người giải thích câu trả lời.", "من يقف في المكان الصحيح يحصل على نقطة. شخص واحد يعلّل الإجابة.", "Doğru tarafta olan bir puan alır. Bir kişi cevabı gerekçelendirir."),
]
WF_UI = dict(wahr=T6("WAHR", "VERDADERO", "VERDADEIRO", "ВЕРНО", "ĐÚNG", "صحيح", "DOĞRU"),
             falsch=T6("FALSCH", "FALSO", "FALSO", "НЕВЕРНО", "SAI", "خطأ", "YANLIŞ"))
# (wahr?, Behauptung, Begründung)
WF = [
    (0, T6("Die Probezeit in der Ausbildung dauert immer 6 Monate.", "El período de prueba en la formación dura siempre 6 meses.", "O período experimental na formação dura sempre 6 meses.", "Испытательный срок в обучении всегда длится 6 месяцев.", "Thời gian thử việc khi học nghề luôn là 6 tháng.", "فترة التجربة في التدريب المهني تستمر دائماً 6 أشهر.", "Meslek eğitiminde deneme süresi her zaman 6 aydır."),
     T6("Falsch: 1 bis 4 Monate.", "Falso: de 1 a 4 meses.", "Falso: de 1 a 4 meses.", "Неверно: от 1 до 4 месяцев.", "Sai: từ 1 đến 4 tháng.", "خطأ: من شهر إلى 4 أشهر.", "Yanlış: 1 ila 4 ay.")),
    (1, T6("Der Grundpreis wird je 1 kg oder je 1 l angegeben.", "El precio por unidad se indica por 1 kg o 1 l.", "O preço por unidade indica-se por 1 kg ou 1 l.", "Цена за единицу указывается за 1 кг или 1 л.", "Giá cơ sở được ghi cho 1 kg hoặc 1 l.", "يُذكر السعر الأساسي لكل 1 كغ أو 1 لتر.", "Birim fiyat 1 kg veya 1 l için belirtilir."),
     T6("Wahr: seit 2022 einheitlich je kg oder l.", "Verdadero: desde 2022 siempre por kg o l.", "Verdadeiro: desde 2022 sempre por kg ou l.", "Верно: с 2022 года всегда за кг или л.", "Đúng: từ 2022 thống nhất theo kg hoặc l.", "صحيح: منذ 2022 دائماً لكل كغ أو لتر.", "Doğru: 2022'den beri hep kg veya l başına.")),
    (0, T6("Skonto wird vom Listeneinkaufspreis berechnet.", "El descuento por pronto pago se calcula sobre el precio de lista.", "O desconto de pronto pagamento calcula-se sobre o preço de tabela.", "Скидка за быструю оплату считается от прейскурантной цены.", "Chiết khấu thanh toán tính trên giá niêm yết.", "خصم الدفع المبكر يُحسب من سعر القائمة.", "İskonto liste fiyatından hesaplanır."),
     T6("Falsch: Skonto vom Zieleinkaufspreis, Rabatt vom Listeneinkaufspreis.", "Falso: el pronto pago sobre el precio tras rebaja; la rebaja sobre el de lista.", "Falso: o pronto pagamento sobre o preço após desconto; o desconto sobre o de tabela.", "Неверно: скидка за оплату – от цены после рабатта, рабатт – от прейскурантной.", "Sai: chiết khấu thanh toán tính trên giá trả chậm, chiết khấu thương mại tính trên giá niêm yết.", "خطأ: خصم الدفع من السعر الآجل، والخصم التجاري من سعر القائمة.", "Yanlış: iskonto vadeli fiyattan, indirim liste fiyatından.")),
    (1, T6("Bei einem Mangel darf der Kunde zuerst Nacherfüllung verlangen.", "Ante un defecto, el cliente puede exigir primero reparación o sustitución.", "Perante um defeito, o cliente pode exigir primeiro reparação ou substituição.", "При дефекте покупатель сначала может требовать ремонт или замену.", "Khi hàng lỗi, khách được yêu cầu sửa chữa hoặc đổi hàng trước tiên.", "عند وجود عيب يحق للزبون أولاً طلب الإصلاح أو الاستبدال.", "Kusur olduğunda müşteri önce onarım veya değişim isteyebilir."),
     T6("Wahr: Reparatur oder neue Ware kommt zuerst.", "Verdadero: primero reparación o producto nuevo.", "Verdadeiro: primeiro reparação ou produto novo.", "Верно: сначала ремонт или новый товар.", "Đúng: sửa chữa hoặc hàng mới trước tiên.", "صحيح: الإصلاح أو بضاعة جديدة أولاً.", "Doğru: önce onarım veya yeni mal.")),
    (0, T6("Umtausch ohne Mangel ist ein gesetzliches Recht des Kunden.", "El cambio sin defecto es un derecho legal del cliente.", "A troca sem defeito é um direito legal do cliente.", "Обмен без дефекта – законное право покупателя.", "Đổi hàng không lỗi là quyền theo luật của khách.", "استبدال البضاعة بدون عيب حق قانوني للزبون.", "Kusursuz malı değiştirmek müşterinin yasal hakkıdır."),
     T6("Falsch: Das ist Kulanz – freiwillig vom Geschäft.", "Falso: es cortesía voluntaria de la tienda.", "Falso: é cortesia voluntária da loja.", "Неверно: это добрая воля магазина.", "Sai: đó là thiện chí tự nguyện của cửa hàng.", "خطأ: هذا تسامح طوعي من المتجر.", "Yanlış: Bu mağazanın gönüllü iyi niyetidir.")),
    (1, T6("Jugendliche unter 16 dürfen kein Bier kaufen.", "Los menores de 16 no pueden comprar cerveza.", "Menores de 16 não podem comprar cerveja.", "Подросткам до 16 лет нельзя покупать пиво.", "Thanh thiếu niên dưới 16 tuổi không được mua bia.", "لا يجوز لمن هم دون 16 سنة شراء البيرة.", "16 yaş altı gençler bira satın alamaz."),
     T6("Wahr: Bier, Wein, Sekt erst ab 16, Schnaps erst ab 18.", "Verdadero: cerveza y vino desde 16, licores desde 18.", "Verdadeiro: cerveja e vinho a partir dos 16, bebidas destiladas a partir dos 18.", "Верно: пиво и вино с 16, крепкие напитки с 18.", "Đúng: bia, rượu vang từ 16, rượu mạnh từ 18.", "صحيح: البيرة والنبيذ من 16، والمشروبات الروحية من 18.", "Doğru: bira ve şarap 16, sert içki 18 yaşından itibaren.")),
    (0, T6("Der Betriebsrat wird vom Chef bestimmt.", "El comité de empresa lo elige el jefe.", "A comissão de trabalhadores é escolhida pelo chefe.", "Производственный совет назначает начальник.", "Hội đồng lao động do giám đốc chỉ định.", "مجلس العمال يعيّنه المدير.", "İşyeri konseyini patron belirler."),
     T6("Falsch: Die Beschäftigten wählen ihn.", "Falso: lo eligen los trabajadores.", "Falso: os trabalhadores elegem-na.", "Неверно: его выбирают работники.", "Sai: nhân viên bầu ra.", "خطأ: ينتخبه العاملون.", "Yanlış: Çalışanlar seçer.")),
    (1, T6("Die Unfallversicherung zahlt allein der Arbeitgeber.", "El seguro de accidentes lo paga solo el empleador.", "O seguro de acidentes é pago apenas pelo empregador.", "Страхование от несчастных случаев платит только работодатель.", "Bảo hiểm tai nạn chỉ do người sử dụng lao động trả.", "التأمين ضد الحوادث يدفعه صاحب العمل وحده.", "Kaza sigortasını sadece işveren öder."),
     T6("Wahr: über die Berufsgenossenschaft.", "Verdadero: a través de la mutua profesional.", "Verdadeiro: através da associação profissional.", "Верно: через профессиональное объединение.", "Đúng: qua hiệp hội nghề nghiệp.", "صحيح: عن طريق الجمعية المهنية.", "Doğru: meslek birliği üzerinden.")),
    (0, T6("Eine offene Frage kann man mit Ja oder Nein beantworten.", "Una pregunta abierta se responde con sí o no.", "Uma pergunta aberta responde-se com sim ou não.", "На открытый вопрос можно ответить да или нет.", "Câu hỏi mở có thể trả lời bằng có hoặc không.", "يمكن الإجابة على السؤال المفتوح بنعم أو لا.", "Açık soru evet ya da hayır ile cevaplanır."),
     T6("Falsch: Das ist eine geschlossene Frage.", "Falso: eso es una pregunta cerrada.", "Falso: isso é uma pergunta fechada.", "Неверно: это закрытый вопрос.", "Sai: đó là câu hỏi đóng.", "خطأ: هذا سؤال مغلق.", "Yanlış: Bu kapalı sorudur.")),
    (1, T6("Die Greifzone liegt etwa zwischen Hüfte und Brust.", "La zona de alcance está entre la cadera y el pecho.", "A zona de alcance fica entre a anca e o peito.", "Зона досягаемости – примерно между бедром и грудью.", "Vùng với tay nằm khoảng giữa hông và ngực.", "منطقة التناول تقع تقريباً بين الورك والصدر.", "Uzanma bölgesi kalça ile göğüs arasındadır."),
     T6("Wahr: Hier greifen Kunden am leichtesten zu.", "Verdadero: aquí los clientes cogen más fácil.", "Verdadeiro: aqui os clientes pegam mais facilmente.", "Верно: здесь покупателям легче всего брать товар.", "Đúng: ở đây khách lấy hàng dễ nhất.", "صحيح: هنا يتناول الزبائن البضاعة بأسهل شكل.", "Doğru: Müşteriler buradan en kolay alır.")),
    (0, T6("Ein Kaufvertrag braucht immer eine Unterschrift.", "Un contrato de compraventa siempre necesita una firma.", "Um contrato de compra e venda precisa sempre de assinatura.", "Договору купли-продажи всегда нужна подпись.", "Hợp đồng mua bán luôn cần chữ ký.", "عقد البيع يحتاج دائماً إلى توقيع.", "Satış sözleşmesi her zaman imza gerektirir."),
     T6("Falsch: An der Kasse reicht Antrag + Annahme, auch ohne Worte.", "Falso: en la caja basta oferta + aceptación, incluso sin palabras.", "Falso: na caixa basta proposta + aceitação, mesmo sem palavras.", "Неверно: на кассе достаточно предложения и принятия, даже без слов.", "Sai: ở quầy thu ngân chỉ cần đề nghị + chấp nhận, kể cả không nói.", "خطأ: عند الصندوق يكفي الإيجاب والقبول حتى بدون كلام.", "Yanlış: Kasada teklif + kabul yeter, söz olmasa bile.")),
    (1, T6("Lebensmittel haben meist 7 % Umsatzsteuer.", "Los alimentos suelen tener un 7 % de IVA.", "Os alimentos têm normalmente 7 % de IVA.", "На продукты обычно 7 % НДС.", "Thực phẩm thường chịu thuế 7 %.", "المواد الغذائية عليها غالباً 7 % ضريبة.", "Gıdalarda genelde %7 KDV vardır."),
     T6("Wahr: ermäßigter Steuersatz.", "Verdadero: tipo reducido.", "Verdadeiro: taxa reduzida.", "Верно: льготная ставка.", "Đúng: thuế suất ưu đãi.", "صحيح: نسبة مخفّضة.", "Doğru: indirimli oran.")),
    (0, T6("Das Mindesthaltbarkeitsdatum ist ein Wegwerf-Datum.", "La fecha de consumo preferente es una fecha para tirar.", "A data de durabilidade mínima é uma data para deitar fora.", "Срок годности (минимальный) – это дата, когда надо выбросить.", "Hạn sử dụng tốt nhất là ngày phải vứt bỏ.", "تاريخ الصلاحية الأدنى هو تاريخ للرمي.", "Son tüketim tarihi atma tarihidir."),
     T6("Falsch: Danach ist Ware oft noch gut – prüfen statt wegwerfen.", "Falso: después suele estar bien – revisar en lugar de tirar.", "Falso: depois muitas vezes ainda está bom – verificar em vez de deitar fora.", "Неверно: после него товар часто ещё хороший – проверить, а не выбросить.", "Sai: sau đó hàng thường vẫn tốt – kiểm tra thay vì vứt.", "خطأ: بعده تكون البضاعة غالباً جيدة – افحص بدل أن ترمي.", "Yanlış: Sonrasında ürün çoğu zaman iyidir – atmadan önce kontrol et.")),
    (1, T6("Bei der Inventur wird gezählt, gemessen und gewogen.", "En el inventario se cuenta, se mide y se pesa.", "No inventário conta-se, mede-se e pesa-se.", "При инвентаризации считают, измеряют и взвешивают.", "Khi kiểm kê, người ta đếm, đo và cân.", "في الجرد يتم العدّ والقياس والوزن.", "Envanterde sayılır, ölçülür ve tartılır."),
     T6("Wahr: körperliche Bestandsaufnahme.", "Verdadero: recuento físico.", "Verdadeiro: contagem física.", "Верно: физический учёт.", "Đúng: kiểm kê thực tế.", "صحيح: جرد فعلي.", "Doğru: fiziksel sayım.")),
    (0, T6("Rabatt und Skonto sind dasselbe.", "La rebaja y el descuento por pronto pago son lo mismo.", "O desconto e o desconto de pronto pagamento são a mesma coisa.", "Рабатт и скидка за оплату – одно и то же.", "Chiết khấu và chiết khấu thanh toán là một.", "الخصم التجاري وخصم الدفع المبكر شيء واحد.", "İndirim ve iskonto aynı şeydir."),
     T6("Falsch: Rabatt z. B. für Menge, Skonto für schnelle Zahlung.", "Falso: la rebaja p. ej. por cantidad, el otro por pagar rápido.", "Falso: o desconto p. ex. por quantidade, o outro por pagar depressa.", "Неверно: рабатт – например за количество, скидка – за быструю оплату.", "Sai: chiết khấu cho số lượng, chiết khấu thanh toán cho trả nhanh.", "خطأ: الخصم التجاري مثلاً للكمية، وخصم الدفع للسداد السريع.", "Yanlış: indirim örn. miktar için, iskonto hızlı ödeme için.")),
    (1, T6("Ein Tarifvertrag wird zwischen Gewerkschaft und Arbeitgeberverband geschlossen.", "Un convenio colectivo se firma entre sindicato y patronal.", "Um contrato coletivo é celebrado entre sindicato e associação patronal.", "Тарифный договор заключают профсоюз и союз работодателей.", "Thỏa ước tập thể được ký giữa công đoàn và hiệp hội chủ lao động.", "تُبرم الاتفاقية الجماعية بين النقابة واتحاد أصحاب العمل.", "Toplu sözleşme sendika ile işveren sendikası arasında yapılır."),
     T6("Wahr: die Tarifparteien.", "Verdadero: las partes sociales.", "Verdadeiro: os parceiros sociais.", "Верно: тарифные стороны.", "Đúng: các bên thương lượng.", "صحيح: أطراف التفاوض.", "Doğru: toplu sözleşme tarafları.")),
]

# ======================================================================= LF 4 · M 8 · Regal-Detektiv
REGAL_REGELN = [
    T6("Im Regal sind 8 Fehler versteckt.", "En la estantería hay 8 errores escondidos.", "Na prateleira há 8 erros escondidos.", "На полке спрятано 8 ошибок.", "Trên kệ có 8 lỗi ẩn.", "في الرف 8 أخطاء مخفية.", "Rafta 8 hata saklı."),
    T6("Tippe auf einen Fehler. Richtig gefunden: Er wird eingekreist und erklärt.", "Toca un error. Si aciertas, se marca y se explica.", "Toca num erro. Se acertares, é marcado e explicado.", "Нажми на ошибку. Если верно – она обводится и объясняется.", "Chạm vào lỗi. Nếu đúng, lỗi được khoanh tròn và giải thích.", "اضغط على الخطأ. إذا كان صحيحاً يُحاط بدائرة ويُشرح.", "Bir hataya dokun. Doğruysa daire içine alınır ve açıklanır."),
    T6("Auf Papier: Kreise die Fehler ein und schreibe zu jedem, was du tun würdest.", "En papel: rodea los errores y escribe qué harías.", "Em papel: circula os erros e escreve o que farias.", "На бумаге: обведи ошибки и напиши, что бы ты сделал.", "Trên giấy: khoanh các lỗi và viết bạn sẽ làm gì.", "على الورق: ضع دائرة حول الأخطاء واكتب ماذا ستفعل.", "Kâğıtta: Hataları daire içine al ve ne yapacağını yaz."),
]
# Fehler: (x, y, r, Titel, Erklärung) – Koordinaten im Bild 1000 x 700
REGAL_FEHLER = [
    (190, 105, 60, T6("Schwere Getränkekisten oben", "Cajas pesadas de bebidas arriba", "Caixas pesadas de bebidas em cima", "Тяжёлые ящики с напитками наверху", "Thùng nước nặng ở trên cao", "صناديق مشروبات ثقيلة في الأعلى", "Ağır içecek kasaları yukarıda"),
     T6("Unfallgefahr in der Reckzone – Schweres gehört nach unten.", "Peligro de accidente en la zona alta – lo pesado va abajo.", "Perigo de acidente na zona alta – o pesado vai para baixo.", "Опасно в верхней зоне – тяжёлое должно быть внизу.", "Nguy hiểm ở vùng cao – đồ nặng phải để dưới.", "خطر حوادث في المنطقة العليا – الثقيل مكانه في الأسفل.", "Üst bölgede kaza tehlikesi – ağır mallar aşağıya."),),
    (560, 250, 55, T6("Preisschild fehlt", "Falta la etiqueta de precio", "Falta a etiqueta de preço", "Нет ценника", "Thiếu nhãn giá", "بطاقة السعر مفقودة", "Fiyat etiketi yok"),
     T6("Jede Ware braucht einen Preis am Regal (Preisangabenverordnung).", "Cada producto necesita un precio en la estantería.", "Cada produto precisa de preço na prateleira.", "У каждого товара должна быть цена на полке.", "Mọi hàng hóa cần có giá trên kệ.", "كل بضاعة تحتاج إلى سعر على الرف.", "Her malın rafta fiyatı olmalı."),),
    (820, 205, 55, T6("Lücke im Regal", "Hueco en la estantería", "Espaço vazio na prateleira", "Пустое место на полке", "Chỗ trống trên kệ", "فراغ في الرف", "Rafta boşluk"),
     T6("Leere Fläche verkauft nichts – nachfüllen oder Nachbarware vorziehen.", "Un hueco no vende – reponer o adelantar productos.", "Espaço vazio não vende – repor ou puxar produtos.", "Пустое место не продаёт – пополнить или выдвинуть товар.", "Chỗ trống không bán được – bổ sung hoặc kéo hàng ra.", "المساحة الفارغة لا تبيع – املأها أو قدّم البضاعة.", "Boş alan satmaz – doldur veya ürünleri öne çek."),),
    (345, 365, 50, T6("Ware steht auf dem Kopf", "Producto al revés", "Produto de cabeça para baixo", "Товар стоит вверх ногами", "Hàng bị đặt ngược", "البضاعة مقلوبة", "Ürün ters duruyor"),
     T6("Etikett muss lesbar nach vorn zeigen.", "La etiqueta debe verse de frente.", "O rótulo deve ficar visível de frente.", "Этикетка должна смотреть вперёд.", "Nhãn phải quay ra trước, dễ đọc.", "يجب أن يكون الملصق مقروءاً ومتجهاً للأمام.", "Etiket okunur şekilde öne bakmalı."),),
    (655, 380, 50, T6("Fremdartikel: Socken bei den Nudeln", "Artículo ajeno: calcetines con la pasta", "Artigo estranho: meias junto à massa", "Чужой товар: носки среди макарон", "Hàng lạc chỗ: tất trong kệ mì", "صنف دخيل: جوارب بين المعكرونة", "Yanlış yerde ürün: makarnaların arasında çorap"),
     T6("Liegengelassene Ware zurück an ihren Platz bringen.", "Devolver el producto a su sitio.", "Devolver o produto ao seu lugar.", "Вернуть товар на его место.", "Đưa hàng về đúng chỗ.", "أعِد البضاعة إلى مكانها.", "Ürünü yerine geri koy."),),
    (130, 430, 55, T6("MHD abgelaufen", "Fecha de consumo vencida", "Data de validade ultrapassada", "Срок годности истёк", "Hết hạn sử dụng", "انتهى تاريخ الصلاحية", "Son kullanma tarihi geçmiş"),
     T6("Heute ist der 20.10. – Ware mit MHD 12.10. aussortieren und prüfen.", "Hoy es 20.10 – retirar y revisar el producto del 12.10.", "Hoje é 20.10 – retirar e verificar o produto de 12.10.", "Сегодня 20.10 – товар со сроком 12.10 убрать и проверить.", "Hôm nay 20.10 – loại ra và kiểm tra hàng hạn 12.10.", "اليوم 20.10 – اسحب البضاعة ذات التاريخ 12.10 وافحصها.", "Bugün 20.10 – 12.10 tarihli ürünü ayır ve kontrol et."),),
    (470, 520, 50, T6("Grundpreis fehlt", "Falta el precio por kg", "Falta o preço por kg", "Нет цены за кг", "Thiếu giá cơ sở", "السعر الأساسي مفقود", "Birim fiyat eksik"),
     T6("Bei Ware nach Gewicht muss der Preis je 1 kg dabeistehen.", "En productos por peso debe figurar el precio por 1 kg.", "Em produtos a peso tem de constar o preço por 1 kg.", "У весового товара должна быть цена за 1 кг.", "Hàng theo trọng lượng phải ghi giá cho 1 kg.", "في البضاعة بالوزن يجب ذكر السعر لكل 1 كغ.", "Ağırlıkla satılan üründe 1 kg fiyatı yazmalı."),),
    (880, 640, 55, T6("Karton auf dem Boden", "Caja en el suelo", "Caixa no chão", "Коробка на полу", "Thùng carton dưới sàn", "كرتونة على الأرض", "Yerde koli"),
     T6("Stolperfalle im Gang – sofort wegräumen.", "Peligro de tropiezo en el pasillo – retirar enseguida.", "Perigo de tropeçar no corredor – retirar já.", "Можно споткнуться – сразу убрать.", "Dễ vấp ngã ở lối đi – dọn ngay.", "خطر التعثّر في الممر – أزلها فوراً.", "Koridorda takılma tehlikesi – hemen kaldır."),),
]
REGAL_UI = dict(
    zonen=[T6("Reckzone", "Zona alta", "Zona alta", "Верхняя зона", "Vùng với cao", "منطقة المدّ", "Uzanma bölgesi (üst)"),
           T6("Sichtzone", "Zona de vista", "Zona de visão", "Зона видимости", "Vùng nhìn", "منطقة النظر", "Görüş bölgesi"),
           T6("Greifzone", "Zona de alcance", "Zona de alcance", "Зона досягаемости", "Vùng với tay", "منطقة التناول", "Tutma bölgesi"),
           T6("Bückzone", "Zona baja", "Zona baixa", "Нижняя зона", "Vùng cúi", "منطقة الانحناء", "Eğilme bölgesi")],
    gefunden=T6("gefunden", "encontrados", "encontrados", "найдено", "đã tìm", "تم العثور", "bulundu"),
)

# ======================================================================= LF 2 · M 11 · Würfel-Verkaufsgespräch
WUERFEL_REGELN = [
    T2("Würfelt mit drei Würfeln: Kundentyp, Ware und Einwand.", "Gieo ba xúc xắc: kiểu khách, hàng hóa và lời phản đối.", "ارموا ثلاثة نرود: نوع الزبون، البضاعة والاعتراض.", "Üç zar atın: müşteri tipi, ürün ve itiraz."),
    T2("Zwei Personen spielen das Verkaufsgespräch (3 Minuten). Der Einwand muss vorkommen.", "Hai người đóng vai cuộc bán hàng (3 phút). Phải có lời phản đối.", "شخصان يمثّلان حوار البيع (3 دقائق). يجب أن يظهر الاعتراض.", "İki kişi satış konuşmasını oynar (3 dakika). İtiraz mutlaka geçmeli."),
    T2("Die Klasse sagt: Welche Methode wurde für den Einwand benutzt?", "Cả lớp nói: Đã dùng phương pháp nào cho lời phản đối?", "يقول الصف: ما الطريقة المستخدمة للاعتراض؟", "Sınıf söyler: İtiraz için hangi yöntem kullanıldı?"),
]
WUERFEL = dict(
    kunde=dict(n=T2("Kundentyp", "Kiểu khách", "نوع الزبون", "Müşteri tipi"), col='#2c5aa0', s=[
        T2("eilig", "vội vàng", "مستعجل", "aceleci"), T2("unsicher", "do dự", "متردّد", "kararsız"), T2("Schnäppchenjäger", "săn hàng giảm giá", "باحث عن العروض", "indirim avcısı"),
        T2("Besserwisser", "người hay tỏ ra biết tuốt", "متعالم", "her şeyi bilen"), T2("schweigsam", "ít nói", "قليل الكلام", "sessiz"), T2("redselig", "nói nhiều", "ثرثار", "konuşkan")]),
    ware=dict(n=T2("Ware", "Hàng hóa", "البضاعة", "Ürün"), col='#1f7a6d', s=[
        T2("Winterjacke", "áo khoác mùa đông", "سترة شتوية", "kışlık mont"), T2("Kaffeemaschine", "máy pha cà phê", "آلة قهوة", "kahve makinesi"), T2("Laufschuhe", "giày chạy bộ", "حذاء جري", "koşu ayakkabısı"),
        T2("Rucksack", "ba lô", "حقيبة ظهر", "sırt çantası"), T2("Kopfhörer", "tai nghe", "سماعات", "kulaklık"), T2("Bettdecke", "chăn", "لحاف", "yorgan")]),
    einwand=dict(n=T2("Einwand", "Phản đối", "الاعتراض", "İtiraz"), col='#c0392b', s=[
        T2("„Zu teuer!“", "„Đắt quá!“", "«غالٍ جداً!»", "„Çok pahalı!“"), T2("„Im Internet ist es billiger.“", "„Trên mạng rẻ hơn.“", "«على الإنترنت أرخص.»", "„İnternette daha ucuz.“"),
        T2("„Ich muss noch überlegen.“", "„Tôi phải suy nghĩ thêm.“", "«يجب أن أفكّر.»", "„Biraz düşünmem lazım.“"), T2("„Hält das lange?“", "„Có bền không?“", "«هل يدوم طويلاً؟»", "„Uzun dayanır mı?“"),
        T2("„Die Farbe gefällt mir nicht.“", "„Tôi không thích màu này.“", "«لا يعجبني اللون.»", "„Rengi hoşuma gitmedi.“"), T2("„Das brauche ich eigentlich nicht.“", "„Thật ra tôi không cần.“", "«لا أحتاجه في الحقيقة.»", "„Aslında buna ihtiyacım yok.“")]),
)

# ======================================================================= LF 3 · M 1 · Bon-Detektiv
BON_REGELN = [
    T2("Auf jedem Kassenbon ist höchstens ein Fehler.", "Mỗi hóa đơn có nhiều nhất một lỗi.", "في كل إيصال خطأ واحد على الأكثر.", "Her fişte en fazla bir hata var."),
    T2("Rechne nach und tippe auf die falsche Zeile – oder auf „Bon ist richtig“.", "Tính lại và chạm vào dòng sai – hoặc „Hóa đơn đúng“.", "احسب واضغط على السطر الخطأ – أو على «الإيصال صحيح».", "Hesapla ve yanlış satıra dokun – ya da „Fiş doğru“ya."),
    T2("Taschenrechner ist erlaubt.", "Được dùng máy tính.", "مسموح باستخدام الآلة الحاسبة.", "Hesap makinesi serbest."),
]
# Bon: Zeilen (Text, Betrag in Cent oder None), Index der Fehlerzeile (-1 = richtig), Erklärung
BONS = [
    ([("Vollkornbrot", 249), ("Milch 2 x 1,19", 238), ("Äpfel 1,500 kg x 2,99", 449), ("SUMME", 963), ("Bar", 1000), ("Rückgeld", 37)], 3,
     T2("Summe falsch: 2,49 + 2,38 + 4,49 = 9,36 € (Zahlendreher). Rückgeld wäre 0,64 €.", "Tổng sai: 2,49 + 2,38 + 4,49 = 9,36 € (đảo số). Tiền thối phải là 0,64 €.", "المجموع خطأ: 2,49 + 2,38 + 4,49 = 9,36 € (أرقام مقلوبة). الباقي 0,64 €.", "Toplam yanlış: 2,49 + 2,38 + 4,49 = 9,36 € (rakamlar karışmış). Para üstü 0,64 € olmalı.")),
    ([("Wasser 6 x 0,39", 234), ("Pfand 6 x 0,25", 150), ("Chips", 179), ("SUMME", 563), ("Bar", 1000), ("Rückgeld", 537)], 5,
     T2("Rückgeld falsch: 10,00 − 5,63 = 4,37 €.", "Tiền thối sai: 10,00 − 5,63 = 4,37 €.", "الباقي خطأ: 10,00 − 5,63 = 4,37 €.", "Para üstü yanlış: 10,00 − 5,63 = 4,37 €.")),
    ([("Kaffee 2 x 6,99", 1298), ("Kekse", 149), ("SUMME", 1447), ("Karte", 1447)], 0,
     T2("Menge x Preis falsch: 2 x 6,99 = 13,98 €.", "Số lượng x giá sai: 2 x 6,99 = 13,98 €.", "الكمية × السعر خطأ: 2 × 6,99 = 13,98 €.", "Miktar x fiyat yanlış: 2 x 6,99 = 13,98 €.")),
    ([("Jeans", 5999), ("Rabatt 20 %", -1100), ("SUMME", 4899), ("Karte", 4899)], 1,
     T2("Rabatt falsch: 20 % von 59,99 € = 12,00 €. Summe wäre 47,99 €.", "Chiết khấu sai: 20 % của 59,99 € = 12,00 €. Tổng phải là 47,99 €.", "الخصم خطأ: 20 % من 59,99 € = 12,00 €. المجموع 47,99 €.", "İndirim yanlış: 59,99 €'nun %20'si = 12,00 €. Toplam 47,99 € olmalı.")),
    ([("Brötchen 4 x 0,45   A", 180), ("Bananen 1,2 kg   B", 238), ("Shampoo   B", 295), ("SUMME", 713), ("A = 7 %  B = 19 %", None)], 1,
     T2("Steuersatz falsch: Bananen sind Lebensmittel – 7 % (A), nicht 19 %.", "Thuế suất sai: chuối là thực phẩm – 7 % (A), không phải 19 %.", "نسبة الضريبة خطأ: الموز غذاء – 7 % (A) وليس 19 %.", "Vergi oranı yanlış: Muz gıdadır – %7 (A), %19 değil.")),
    ([("T-Shirt 2 x 9,99", 1998), ("Socken", 499), ("SUMME", 2497), ("Bar", 3000), ("Rückgeld", 503)], -1,
     T2("Alles richtig: 19,98 + 4,99 = 24,97 €; 30,00 − 24,97 = 5,03 €.", "Tất cả đúng: 19,98 + 4,99 = 24,97 €; 30,00 − 24,97 = 5,03 €.", "كل شيء صحيح: 19,98 + 4,99 = 24,97 €؛ 30,00 − 24,97 = 5,03 €.", "Hepsi doğru: 19,98 + 4,99 = 24,97 €; 30,00 − 24,97 = 5,03 €.")),
]
BON_UI = dict(ok=T2("Bon ist richtig", "Hóa đơn đúng", "الإيصال صحيح", "Fiş doğru"))

# ======================================================================= LF 9 · M 4 / LF 2 · M 4 · Leporello
LEPO_KALK = [
    (T2("Bezugspreis", "Giá nhập hàng", "سعر التكلفة", "Maliyet fiyatı"), "20,00 €", T2("Was die Ware im Einkauf kostet – hier geht es los.", "Giá mua hàng – bắt đầu từ đây.", "ما تكلّفه البضاعة عند الشراء – من هنا نبدأ.", "Malın alış maliyeti – buradan başlanır.")),
    (T2("+ Handlungskosten 40 %", "+ Chi phí kinh doanh 40 %", "+ تكاليف التشغيل 40 %", "+ İşletme giderleri %40"), "+ 8,00 €", T2("Miete, Löhne, Strom – 40 % vom Bezugspreis.", "Tiền thuê, lương, điện – 40 % giá nhập.", "الإيجار والأجور والكهرباء – 40 % من سعر التكلفة.", "Kira, maaş, elektrik – maliyet fiyatının %40'ı.")),
    (T2("= Selbstkosten", "= Giá thành", "= التكلفة الذاتية", "= Toplam maliyet"), "28,00 €", T2("So viel kostet die Ware den Betrieb wirklich.", "Hàng thực sự tốn của công ty bấy nhiêu.", "هذا ما تكلّفه البضاعة للمنشأة فعلاً.", "Malın işletmeye gerçek maliyeti budur.")),
    (T2("+ Gewinn 10 %", "+ Lợi nhuận 10 %", "+ الربح 10 %", "+ Kâr %10"), "+ 2,80 €", T2("10 % von den Selbstkosten – nicht vom Bezugspreis!", "10 % của giá thành – không phải của giá nhập!", "10 % من التكلفة الذاتية – وليس من سعر التكلفة!", "Toplam maliyetin %10'u – maliyet fiyatının değil!")),
    (T2("= Nettoverkaufspreis", "= Giá bán chưa thuế", "= سعر البيع الصافي", "= Net satış fiyatı"), "30,80 €", T2("Preis ohne Umsatzsteuer.", "Giá chưa có thuế.", "السعر بدون ضريبة.", "KDV'siz fiyat.")),
    (T2("+ Umsatzsteuer 19 %", "+ Thuế 19 %", "+ الضريبة 19 %", "+ KDV %19"), "+ 5,85 €", T2("19 % vom Nettoverkaufspreis (5,852 → 5,85).", "19 % giá bán chưa thuế (5,852 → 5,85).", "19 % من السعر الصافي (5,852 ← 5,85).", "Net fiyatın %19'u (5,852 → 5,85).")),
    (T2("= Bruttoverkaufspreis", "= Giá bán gồm thuế", "= سعر البيع الإجمالي", "= Brüt satış fiyatı"), "36,65 €", T2("Dieser Preis steht am Regal.", "Giá này ghi trên kệ.", "هذا السعر مكتوب على الرف.", "Rafta yazan fiyat budur.")),
    (T2("Merke: Faktoren", "Ghi nhớ: hệ số", "تذكّر: المعاملات", "Unutma: çarpanlar"), "20 · 1,4 · 1,1 · 1,19", T2("Prozente nie addieren – mit Faktoren rechnen.", "Không cộng phần trăm – hãy nhân hệ số.", "لا تجمع النسب – احسب بالمعاملات.", "Yüzdeleri toplama – çarpanlarla hesapla.")),
]

# ======================================================================= LF 2 · M 1 · Himmel und Hölle
HH_FARBEN = [(T2("rot", "đỏ", "أحمر", "kırmızı"), '#e74c3c'), (T2("blau", "xanh dương", "أزرق", "mavi"), '#3498db'),
             (T2("grün", "xanh lá", "أخضر", "yeşil"), '#27ae60'), (T2("gelb", "vàng", "أصفر", "sarı"), '#f1c40f')]
HH = [
    T2("Begrüße eine Kundin, die sich umschaut.", "Chào một khách hàng đang xem hàng.", "رحّب بزبونة تتجوّل في المتجر.", "Etrafa bakan bir müşteriyi selamla."),
    T2("Frage offen nach dem Wunsch des Kunden.", "Hỏi mở về mong muốn của khách.", "اسأل الزبون سؤالاً مفتوحاً عن رغبته.", "Müşterinin isteğini açık soruyla sor."),
    T2("Sag kundenorientiert: Die Größe ist nicht da.", "Nói hướng khách: Không còn cỡ này.", "قل بأسلوب موجّه للزبون: المقاس غير متوفر.", "Müşteri odaklı söyle: Beden yok."),
    T2("Nenne einen Vorteil mit „Damit können Sie …“.", "Nêu một lợi ích bằng „Với cái này anh/chị có thể …“.", "اذكر ميزة بعبارة «بهذا يمكنك …».", "„Bununla … yapabilirsiniz“ ile bir avantaj söyle."),
    T2("Biete ein passendes Zusatzangebot an.", "Mời thêm một sản phẩm đi kèm phù hợp.", "اعرض منتجاً إضافياً مناسباً.", "Uygun bir ek ürün öner."),
    T2("Reagiere freundlich auf: „Zu teuer!“", "Phản hồi thân thiện với: „Đắt quá!“", "تجاوب بلطف مع: «غالٍ جداً!»", "„Çok pahalı!“ sözüne nazikçe cevap ver."),
    T2("Verabschiede den Kunden mit einem Satz.", "Chào tạm biệt khách bằng một câu.", "ودّع الزبون بجملة.", "Müşteriyi bir cümleyle uğurla."),
    T2("Zeige mit Körpersprache: Ich höre zu.", "Dùng ngôn ngữ cơ thể thể hiện: Tôi đang lắng nghe.", "أظهر بلغة الجسد: أنا أستمع.", "Beden diliyle göster: Dinliyorum."),
]
HH_REGELN = [
    T2("Ausschneiden, mit der bedruckten Seite nach unten hinlegen und alle Ecken zur Mitte falten.", "Cắt ra, úp mặt in xuống và gấp các góc vào giữa.", "قصّ الورقة، ضعها والوجه المطبوع للأسفل واطوِ كل الزوايا نحو المنتصف.", "Kes, baskılı yüzü alta gelecek şekilde koy ve tüm köşeleri ortaya katla."),
    T2("Umdrehen, wieder alle Ecken zur Mitte falten. In der Mitte knicken, Finger in die Taschen.", "Lật lại, gấp các góc vào giữa lần nữa. Gập đôi, cho ngón tay vào.", "اقلبها واطوِ الزوايا نحو المنتصف مرة أخرى. اثنِها في الوسط وأدخل أصابعك.", "Çevir, köşeleri tekrar ortaya katla. Ortadan bük, parmaklarını cep yerlerine sok."),
    T2("Partner wählt Farbe und Zahl – unter der Klappe steht die Aufgabe. Auf Deutsch antworten!", "Bạn chọn màu và số – nhiệm vụ nằm dưới nắp. Trả lời bằng tiếng Đức!", "الشريك يختار لوناً ورقماً – تحت الغطاء توجد المهمة. أجب بالألمانية!", "Partner renk ve sayı seçer – kapağın altında görev var. Almanca cevap ver!"),
]

# ======================================================================= LF 4 · M 5 · Mini-Laden
MINI_TEILE = [  # (Text, Breite m, Tiefe m, Anzahl, Farbe)
    (T6("Regal", "Estantería", "Prateleira", "Стеллаж", "Kệ", "رف", "Raf"), 4, 1, 4, '#d7b98e'),
    (T6("Gondel", "Góndola", "Gôndola", "Гондола", "Kệ đảo", "جندولة", "Gondol"), 3, 1.5, 2, '#e8c9a0'),
    (T6("Kasse", "Caja", "Caixa", "Касса", "Quầy thu ngân", "صندوق الدفع", "Kasa"), 2.5, 1.5, 1, '#9fc5e8'),
    (T6("Wühltisch", "Mesa de ofertas", "Mesa de promoções", "Стол распродаж", "Bàn hàng giảm giá", "طاولة التخفيضات", "Kampanya masası"), 2, 2, 1, '#f9cb9c'),
    (T6("Kleiderständer", "Burra", "Arara", "Вешалка", "Giá treo quần áo", "حامل ملابس", "Askılık"), 1.5, 1.5, 2, '#b6d7a8'),
    (T6("Umkleide", "Probador", "Provador", "Примерочная", "Phòng thử đồ", "غرفة القياس", "Deneme kabini"), 2, 2, 1, '#d5a6bd'),
    (T6("Infotheke", "Mostrador de información", "Balcão de informações", "Справочная стойка", "Quầy thông tin", "مكتب الاستعلامات", "Danışma"), 2, 1, 1, '#ffe599'),
    (T6("Sitzecke", "Zona de descanso", "Zona de descanso", "Зона отдыха", "Góc ngồi", "ركن الجلوس", "Oturma köşesi"), 2, 2, 1, '#cfe2f3'),
    (T6("Faszinationspunkt", "Punto de atracción", "Ponto de atração", "Точка притяжения", "Điểm thu hút", "نقطة جذب", "Cazibe noktası"), 1.5, 1.5, 1, '#ff9999'),
]
MINI_AUFGABEN = [
    T6("Plant einen Modeladen auf 20 x 14 m. Eingang und Schaufenster sind schon eingezeichnet.", "Planificad una tienda de moda de 20 x 14 m. La entrada y el escaparate ya están dibujados.", "Planeai uma loja de moda de 20 x 14 m. A entrada e a montra já estão desenhadas.", "Спланируйте магазин одежды 20 x 14 м. Вход и витрина уже нарисованы.", "Thiết kế cửa hàng thời trang 20 x 14 m. Lối vào và tủ kính đã có sẵn.", "خطّطوا متجر أزياء بمساحة 20 × 14 م. المدخل والواجهة مرسومان.", "20 x 14 m'lik bir giyim mağazası planlayın. Giriş ve vitrin çizili."),
    T6("Legt alle Teile auf. Die Kasse steht am Ausgang, die Umkleide hinten.", "Colocad todas las piezas. La caja junto a la salida, el probador al fondo.", "Colocai todas as peças. A caixa junto à saída, o provador ao fundo.", "Разложите все детали. Касса у выхода, примерочная сзади.", "Đặt tất cả các phần. Quầy thu ngân ở lối ra, phòng thử đồ ở phía sau.", "ضعوا كل القطع. الصندوق عند المخرج وغرفة القياس في الخلف.", "Tüm parçaları yerleştirin. Kasa çıkışta, kabin arkada."),
    T6("Zeichnet den Laufweg mit Pfeilen ein. Welche Wegeführung habt ihr gewählt?", "Dibujad el recorrido con flechas. ¿Qué recorrido habéis elegido?", "Desenhai o percurso com setas. Que percurso escolheram?", "Нарисуйте маршрут стрелками. Какой принцип вы выбрали?", "Vẽ lối đi bằng mũi tên. Các bạn chọn cách dẫn lối nào?", "ارسموا مسار الزبون بالأسهم. أي توجيه اخترتم؟", "Yürüyüş yolunu oklarla çizin. Hangi yol yönlendirmesini seçtiniz?"),
    T6("Gänge mindestens 1,5 m breit (Kinderwagen, Rollstuhl)! Präsentiert euren Laden in 1 Minute.", "¡Pasillos de al menos 1,5 m (carrito, silla de ruedas)! Presentad la tienda en 1 minuto.", "Corredores com pelo menos 1,5 m (carrinho, cadeira de rodas)! Apresentai a loja em 1 minuto.", "Проходы не уже 1,5 м (коляска, инвалидное кресло)! Представьте магазин за 1 минуту.", "Lối đi rộng ít nhất 1,5 m (xe đẩy, xe lăn)! Giới thiệu cửa hàng trong 1 phút.", "الممرات بعرض 1,5 م على الأقل (عربة أطفال، كرسي متحرك)! قدّموا متجركم في دقيقة.", "Koridorlar en az 1,5 m (bebek arabası, tekerlekli sandalye)! Mağazanızı 1 dakikada sunun."),
]

# ======================================================================= LF 4 · M 10 · Preisschild-Werkstatt
PS_REGELN = [
    T6("Werkstatt: Ware, Menge und Preis eingeben – der Grundpreis wird berechnet. Prüfe ihn selbst nach!", "Taller: introduce producto, cantidad y precio – se calcula el precio por kg/l. ¡Compruébalo!", "Oficina: introduz produto, quantidade e preço – calcula-se o preço por kg/l. Confirma!", "Мастерская: введи товар, количество и цену – цена за кг/л считается. Проверь сам!", "Xưởng: nhập hàng, số lượng và giá – giá cơ sở được tính. Hãy tự kiểm tra!", "الورشة: أدخل البضاعة والكمية والسعر – يُحسب السعر الأساسي. تحقّق منه بنفسك!", "Atölye: ürün, miktar ve fiyat gir – birim fiyat hesaplanır. Kendin kontrol et!"),
    T6("Fehler-Etiketten: Was ist an diesem Preisschild falsch?", "Etiquetas con errores: ¿qué está mal en esta etiqueta?", "Etiquetas com erros: o que está errado nesta etiqueta?", "Ценники с ошибками: что неправильно на этом ценнике?", "Nhãn giá lỗi: Nhãn này sai ở đâu?", "بطاقات خاطئة: ما الخطأ في بطاقة السعر هذه؟", "Hatalı etiketler: Bu fiyat etiketinde ne yanlış?"),
]
PS_FEHLERTYP = [
    T6("Grundpreis falsch berechnet", "Precio por kg/l mal calculado", "Preço por kg/l mal calculado", "Цена за единицу посчитана неверно", "Giá cơ sở tính sai", "السعر الأساسي محسوب خطأ", "Birim fiyat yanlış hesaplanmış"),
    T6("Grundpreis je 100 g statt je 1 kg", "Precio por 100 g en vez de por 1 kg", "Preço por 100 g em vez de por 1 kg", "Цена за 100 г вместо 1 кг", "Giá cho 100 g thay vì 1 kg", "السعر لكل 100 غ بدلاً من 1 كغ", "1 kg yerine 100 g fiyatı"),
    T6("Grundpreis fehlt", "Falta el precio por kg/l", "Falta o preço por kg/l", "Нет цены за единицу", "Thiếu giá cơ sở", "السعر الأساسي مفقود", "Birim fiyat eksik"),
    T6("Menge fehlt", "Falta la cantidad", "Falta a quantidade", "Нет количества", "Thiếu số lượng", "الكمية مفقودة", "Miktar eksik"),
    T6("Alles richtig", "Todo correcto", "Tudo certo", "Всё правильно", "Tất cả đúng", "كل شيء صحيح", "Hepsi doğru"),
]
# (Artikel, Menge-Text, Preis, angezeigter Grundpreis oder None, Fehlertyp)
PS_FEHLER = [
    ("Erdbeermarmelade", "450 g", "2,49 €", "1 kg = 5,53 €", 4),
    ("Basmatireis", "1 kg", "3,29 €", None, 2),
    ("Orangensaft", "1,5 l", "2,99 €", "1 l = 1,79 €", 0),
    ("Bio-Kaffee", "500 g", "7,99 €", "100 g = 1,60 €", 1),
    ("Spülmittel", "", "1,45 €", "1 l = 2,90 €", 3),
    ("Olivenöl", "750 ml", "8,99 €", "1 l = 11,99 €", 4),
]
PS_UI = dict(
    artikel=T6("Artikel", "Artículo", "Artigo", "Товар", "Mặt hàng", "الصنف", "Ürün"),
    menge=T6("Menge", "Cantidad", "Quantidade", "Количество", "Số lượng", "الكمية", "Miktar"),
    preis=T6("Preis", "Precio", "Preço", "Цена", "Giá", "السعر", "Fiyat"),
)

# ======================================================================= Fachlageristen · Palette packen
PAL_REGELN = [
    T7("Eine Europalette ist 120 cm x 80 cm. Ein Kästchen = 10 cm.", "Un europalé mide 120 x 80 cm. Un cuadro = 10 cm.", "Uma europalete mede 120 x 80 cm. Um quadrado = 10 cm.", "Европоддон 120 x 80 см. Одна клетка = 10 см.", "Một pallet châu Âu là 120 x 80 cm. Một ô = 10 cm.", "المنصّة الأوروبية 120 × 80 سم. المربع = 10 سم.", "Bir Euro palet 120 x 80 cm. Bir kare = 10 cm.", "Європіддон 120 x 80 см. Одна клітинка = 10 см."),
    T7("Wähle einen Karton, drehe ihn bei Bedarf und tippe auf das Feld oben links, wo er liegen soll.", "Elige una caja, gírala si hace falta y toca la casilla de arriba a la izquierda.", "Escolhe uma caixa, roda-a se precisares e toca no quadrado de cima à esquerda.", "Выбери коробку, при необходимости поверни и нажми на левую верхнюю клетку.", "Chọn một thùng, xoay nếu cần và chạm vào ô góc trên bên trái.", "اختر كرتونة، أدرها عند الحاجة واضغط على الخانة العلوية اليسرى.", "Bir koli seç, gerekirse çevir ve sol üst kareye dokun.", "Обери коробку, за потреби поверни й натисни на ліву верхню клітинку."),
    T7("Ziel: so viele Kartons wie möglich auf eine Lage. Dann rechnen: Wie viele Lagen passen?", "Objetivo: el máximo de cajas por capa. Luego calcula: ¿cuántas capas caben?", "Objetivo: o máximo de caixas por camada. Depois calcula: quantas camadas cabem?", "Цель: как можно больше коробок в слое. Потом посчитай: сколько слоёв поместится?", "Mục tiêu: xếp nhiều thùng nhất trên một lớp. Rồi tính: được bao nhiêu lớp?", "الهدف: أكبر عدد من الكراتين في طبقة. ثم احسب: كم طبقة تتسع؟", "Hedef: bir katta olabildiğince çok koli. Sonra hesapla: kaç kat sığar?", "Мета: якомога більше коробок в одному шарі. Потім порахуй: скільки шарів поміститься?"),
]
# (Name, Länge, Breite in 10 cm, Höhe cm, Ziel je Lage)
PAL_KARTONS = [("A", 6, 4, 40, 4), ("B", 4, 3, 30, 8), ("C", 3, 2, 20, 16), ("D", 5, 4, 25, 4)]
