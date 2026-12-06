# -*- coding: utf-8 -*-
"""Inhalte der Legespiele für LF 2 und LF 4.
   LF 2 läuft in V26/2 → Übersetzungen VI · AR · TR.
   LF 4 läuft in V26/1 und V26/2 → ES · PT · RU · TI · VI · AR · TR.
   Übersetzungen maschinell erstellt – bitte bei Gelegenheit gegenlesen lassen."""

L2 = ['vi', 'ar', 'tr']
L4 = ['es', 'pt', 'ru', 'ti', 'vi', 'ar', 'tr']


def T2(de, vi, ar, tr):
    return {'de': de, 'vi': vi, 'ar': ar, 'tr': tr}


def T4(de, es, pt, ru, ti, vi, ar, tr):
    return {'de': de, 'es': es, 'pt': pt, 'ru': ru, 'ti': ti, 'vi': vi, 'ar': ar, 'tr': tr}


REGELN_TITEL = T4("So geht's", "Así se juega", "Como se joga", "Как играть", "ከመይ ይጽወት", "Cách chơi", "طريقة اللعب", "Nasıl oynanır")

# ======================================================================= LF 2 · M 6 · Trimino Fragetechnik
TRIMINO_REGELN = [
    T2("Schneide die 9 Dreiecke aus.", "Cắt 9 hình tam giác ra.", "قصّ المثلثات التسعة.", "9 üçgeni kes."),
    T2("Lege sie so, dass an jeder Kante Begriff und Beispiel zusammenpassen.",
       "Xếp chúng sao cho ở mỗi cạnh, thuật ngữ và ví dụ khớp nhau.",
       "رتّبها بحيث يتطابق المصطلح مع المثال عند كل ضلع.",
       "Onları her kenarda kavram ile örnek uyacak şekilde yerleştir."),
    T2("Am Ende entsteht ein großes Dreieck. Die Kanten mit ★ liegen außen.",
       "Cuối cùng tạo thành một tam giác lớn. Các cạnh có ★ nằm bên ngoài.",
       "في النهاية يتكوّن مثلث كبير. الأضلاع التي عليها ★ تكون في الخارج.",
       "Sonunda büyük bir üçgen oluşur. ★ olan kenarlar dışarıda kalır."),
]

# (Begriff, Gegenstück)
TRIMINO = [
    (T2("offene Frage", "câu hỏi mở", "سؤال مفتوح", "açık soru"),
     T2("„Wofür möchten Sie die Bohrmaschine verwenden?“", "„Anh/chị muốn dùng máy khoan để làm gì?“",
        "«لأي غرض تريد استخدام المثقاب؟»", "„Matkabı ne için kullanmak istiyorsunuz?“")),
    (T2("geschlossene Frage", "câu hỏi đóng", "سؤال مغلق", "kapalı soru"),
     T2("„Haben Sie Schuhgröße 42?“", "„Anh/chị đi giày cỡ 42 phải không?“", "«هل مقاس حذائك 42؟»", "„Ayakkabı numaranız 42 mi?“")),
    (T2("Alternativfrage", "câu hỏi lựa chọn", "سؤال الاختيار بين بديلين", "seçenekli soru"),
     T2("„Möchten Sie lieber die gestreifte oder die einfarbige Bluse?“", "„Chị thích áo sọc hay áo một màu hơn?“",
        "«هل تفضّلين البلوزة المخططة أم ذات اللون الواحد؟»", "„Çizgili bluzu mu, düz renkli olanı mı tercih edersiniz?“")),
    (T2("Suggestivfrage", "câu hỏi dẫn dắt", "سؤال إيحائي", "yönlendirici soru"),
     T2("„Sonst brauchen Sie nichts?“", "„Anh/chị không cần gì khác nữa chứ?“", "«لا تحتاج شيئاً آخر، أليس كذلك؟»", "„Başka bir şeye ihtiyacınız yok, değil mi?“")),
    (T2("rhetorische Frage", "câu hỏi tu từ", "سؤال بلاغي", "retorik soru"),
     T2("Es wird keine Antwort erwartet.", "Không cần câu trả lời.", "لا يُنتظر أي جواب.", "Cevap beklenmez.")),
    (T2("W-Fragewörter", "từ để hỏi (W)", "أدوات الاستفهام", "soru kelimeleri (W)"),
     T2("Wer? Wie? Was? Wofür? Wann?", "Ai? Như thế nào? Cái gì? Để làm gì? Khi nào?",
        "من؟ كيف؟ ماذا؟ لأي غرض؟ متى؟", "Kim? Nasıl? Ne? Ne için? Ne zaman?")),
    (T2("den Grund der Frage nennen", "nói lý do của câu hỏi", "ذكر سبب السؤال", "sorunun nedenini söylemek"),
     T2("„Ich frage das, weil …“", "„Tôi hỏi điều này vì …“", "«أسأل هذا لأن …»", "„Bunu soruyorum, çünkü …“")),
    (T2("Nie am Anfang fragen!", "Đừng bao giờ hỏi lúc đầu!", "لا تسأل هذا في البداية أبداً!", "Başta asla sorma!"),
     T2("„Kann ich Ihnen helfen?“", "„Tôi giúp anh/chị được không?“", "«هل يمكنني مساعدتك؟»", "„Yardımcı olabilir miyim?“")),
    (T2("Fragetechnik", "kỹ thuật đặt câu hỏi", "تقنية طرح الأسئلة", "soru tekniği"),
     T2("Wer fragt, führt das Gespräch.", "Ai hỏi thì người đó dẫn dắt cuộc trò chuyện.", "من يسأل يقود المحادثة.", "Soran, konuşmayı yönetir.")),
]

# ======================================================================= LF 2 · M 4–15 · Treppe der Gesprächsphasen
TREPPE_REGELN = [
    T2("Lege die 8 Phasen-Karten als Treppe: unten Stufe 1, oben Stufe 8.",
       "Xếp 8 thẻ giai đoạn thành cầu thang: bậc 1 ở dưới, bậc 8 ở trên.",
       "رتّب بطاقات المراحل الثماني كدرج: الدرجة 1 في الأسفل والدرجة 8 في الأعلى.",
       "8 aşama kartını merdiven gibi diz: 1. basamak altta, 8. basamak üstte."),
    T2("Lege dann zu jeder Stufe den passenden Satz aus dem Gespräch.",
       "Sau đó đặt câu phù hợp trong cuộc trò chuyện vào mỗi bậc.",
       "ثم ضع لكل درجة الجملة المناسبة من المحادثة.",
       "Sonra her basamağa konuşmadan uygun cümleyi koy."),
    T2("Lies die ganze Treppe laut vor – wie ein echtes Verkaufsgespräch.",
       "Đọc to cả cầu thang – như một cuộc trò chuyện bán hàng thật.",
       "اقرأ الدرج كله بصوت عالٍ – مثل محادثة بيع حقيقية.",
       "Bütün merdiveni yüksek sesle oku – gerçek bir satış görüşmesi gibi."),
]

# (Phase, Beispielsatz, Modul)
TREPPE = [
    (T2("Begrüßung und Kontaktaufnahme", "Chào hỏi và tiếp xúc", "الترحيب وبدء التواصل", "Selamlama ve iletişim kurma"),
     T2("„Guten Tag! Wie kann ich Ihnen helfen?“", "„Xin chào! Tôi có thể giúp gì cho anh/chị?“", "«مرحباً! كيف يمكنني مساعدتك؟»", "„İyi günler! Size nasıl yardımcı olabilirim?“"), "M 4"),
    (T2("Bedarfsermittlung", "Tìm hiểu nhu cầu", "تحديد الحاجة", "İhtiyaç belirleme"),
     T2("„Wofür möchten Sie die Jacke vor allem verwenden?“", "„Anh/chị muốn dùng chiếc áo khoác chủ yếu vào việc gì?“",
        "«لأي غرض تريد استخدام السترة بشكل أساسي؟»", "„Ceketi en çok ne için kullanmak istiyorsunuz?“"), "M 5–7"),
    (T2("Warenvorlage", "Giới thiệu hàng hóa", "عرض السلعة", "Ürün sunumu"),
     T2("„Ich zeige Ihnen zwei Modelle. Fühlen Sie einmal den Stoff.“", "„Tôi cho anh/chị xem hai mẫu. Anh/chị sờ thử chất vải nhé.“",
        "«سأريك موديلين. المس القماش.»", "„Size iki model göstereyim. Kumaşa bir dokunun.“"), "M 8"),
    (T2("Verkaufsargumentation", "Lập luận bán hàng", "حجج البيع", "Satış argümanları"),
     T2("„Die Jacke ist wasserdicht. Damit bleiben Sie auch bei Regen trocken.“", "„Áo khoác chống nước. Nhờ vậy anh/chị vẫn khô ráo khi trời mưa.“",
        "«السترة مقاومة للماء. بذلك تبقى جافاً حتى في المطر.»", "„Ceket su geçirmez. Böylece yağmurda bile kuru kalırsınız.“"), "M 9"),
    (T2("Preisnennung", "Nói giá", "ذكر السعر", "Fiyatı söyleme"),
     T2("„Die robuste Jacke kostet 129 € – und hält viele Jahre.“", "„Chiếc áo bền này giá 129 € – và dùng được nhiều năm.“",
        "«السترة المتينة سعرها 129 يورو – وتدوم سنوات طويلة.»", "„Bu sağlam ceket 129 € – ve uzun yıllar dayanır.“"), "M 10"),
    (T2("Kundeneinwände", "Phản đối của khách hàng", "اعتراضات الزبون", "Müşteri itirazları"),
     T2("Kunde: „Das ist mir zu teuer.“", "Khách: „Cái này đắt quá với tôi.“", "الزبون: «هذا غالٍ جداً بالنسبة لي.»", "Müşteri: „Bu bana çok pahalı.“"), "M 11–12"),
    (T2("Ergänzungs-, Zusatz- und Alternativangebote", "Đề xuất bổ sung, thêm và thay thế", "عروض مكمّلة وإضافية وبديلة", "Tamamlayıcı, ek ve alternatif teklifler"),
     T2("„Passend dazu haben wir ein Imprägnierspray.“", "„Đi kèm, chúng tôi có bình xịt chống thấm.“",
        "«ولدينا أيضاً بخاخ عازل للماء يناسبها.»", "„Buna uygun bir su itici spreyimiz de var.“"), "M 13"),
    (T2("Kaufabschluss, Service und Verabschiedung", "Chốt mua, dịch vụ và chào tạm biệt", "إتمام الشراء والخدمة والتوديع", "Satışı tamamlama, hizmet ve vedalaşma"),
     T2("„Vielen Dank für Ihren Einkauf. Ein schönes Wochenende!“", "„Cảm ơn anh/chị đã mua hàng. Chúc cuối tuần vui vẻ!“",
        "«شكراً لشرائك. عطلة نهاية أسبوع سعيدة!»", "„Alışverişiniz için teşekkürler. İyi hafta sonları!“"), "M 14–15"),
]

# ======================================================================= Quartett-Regeln
QUARTETT_REGELN = [
    T4("Mischt alle Karten und verteilt sie. 3–5 Personen.",
       "Mezclad todas las cartas y repartidlas. 3–5 personas.", "Baralhem todas as cartas e distribuam-nas. 3–5 pessoas.",
       "Перемешайте все карты и раздайте их. 3–5 человек.", "ኩለን ካርድታት ሓዊስኩም ዓድልወን። 3–5 ሰባት።",
       "Trộn tất cả các thẻ và chia ra. 3–5 người.", "اخلطوا كل البطاقات ووزّعوها. 3–5 أشخاص.", "Bütün kartları karıştırın ve dağıtın. 3–5 kişi."),
    T4("Frage eine Person nach einer Karte: „Hast du …?“ Hat sie die Karte, bekommst du sie und darfst weiterfragen.",
       "Pide una carta a otra persona: «¿Tienes …?» Si la tiene, te la da y sigues preguntando.",
       "Pede uma carta a outra pessoa: «Tens …?» Se ela tiver, recebes a carta e continuas a perguntar.",
       "Попроси карту у другого игрока: «У тебя есть …?» Если есть, ты получаешь её и спрашиваешь дальше.",
       "ካብ ሓደ ሰብ ካርድ ሕተት፡ «… ኣሎካ ዶ?» እንተሃልዩዎ ትወስዶ፡ ቀጺልካ ድማ ትሓትት።",
       "Hỏi một người xin một thẻ: „Bạn có … không?“ Nếu có, bạn nhận thẻ và được hỏi tiếp.",
       "اطلب بطاقة من شخص: «هل لديك …؟» إذا كانت لديه، تأخذها وتسأل مرة أخرى.",
       "Birinden bir kart iste: „… sende var mı?“ Varsa kartı alırsın ve sormaya devam edersin."),
    T4("Vier Karten einer Gruppe = ein Quartett. Wer die meisten Quartette hat, gewinnt.",
       "Cuatro cartas del mismo grupo = un cuarteto. Gana quien tenga más cuartetos.",
       "Quatro cartas do mesmo grupo = um quarteto. Ganha quem tiver mais quartetos.",
       "Четыре карты одной группы = квартет. Побеждает тот, у кого больше квартетов.",
       "ኣርባዕተ ካርድታት ናይ ሓደ ጉጅለ = ሓደ ኳርቴት። ብዙሕ ኳርቴት ዘለዎ ይዕወት።",
       "Bốn thẻ cùng nhóm = một bộ tứ. Ai có nhiều bộ nhất sẽ thắng.",
       "أربع بطاقات من مجموعة واحدة = رباعية. من يجمع أكثر رباعيات يفوز.",
       "Aynı gruptan dört kart = bir dörtlü. En çok dörtlüye sahip olan kazanır."),
]

# ======================================================================= LF 2 · M 15 · Quartett Service
# Gruppe: (Name, Farbe, Symbol, [(Karte, Symbol), …])
SERVICE = [
    (T2("kundenbezogene (allgemeine) Serviceleistungen", "dịch vụ liên quan đến khách hàng (chung)", "خدمات متعلقة بالزبون (عامة)", "müşteriyle ilgili (genel) hizmetler"), '#2f6fb3', '🧑‍🤝‍🧑', [
        (T2("Kundenparkplätze", "bãi đỗ xe cho khách", "مواقف سيارات للزبائن", "müşteri otoparkı"), '🅿️'),
        (T2("Kinderbetreuung", "trông trẻ", "رعاية الأطفال", "çocuk bakımı"), '🧸'),
        (T2("Kundentoiletten", "nhà vệ sinh cho khách", "مراحيض للزبائن", "müşteri tuvaleti"), '🚻'),
        (T2("Kundenzeitschrift", "tạp chí khách hàng", "مجلة الزبائن", "müşteri dergisi"), '📰')]),
    (T2("zahlungsbezogene Serviceleistungen", "dịch vụ liên quan đến thanh toán", "خدمات متعلقة بالدفع", "ödemeyle ilgili hizmetler"), '#1f9d55', '💶', [
        (T2("Girocardzahlung", "thanh toán bằng thẻ ghi nợ", "الدفع ببطاقة الخصم", "banka kartıyla ödeme"), '💳'),
        (T2("Kreditkartenzahlung", "thanh toán bằng thẻ tín dụng", "الدفع ببطاقة الائتمان", "kredi kartıyla ödeme"), '🏦'),
        (T2("Zahlung gegen Rechnung", "thanh toán theo hóa đơn", "الدفع مقابل فاتورة", "faturayla ödeme"), '🧾'),
        (T2("Ratenzahlung", "trả góp", "الدفع بالتقسيط", "taksitli ödeme"), '📆')]),
    (T2("warenbezogene Serviceleistungen", "dịch vụ liên quan đến hàng hóa", "خدمات متعلقة بالسلعة", "ürünle ilgili hizmetler"), '#d9822b', '📦', [
        (T2("Umtausch", "đổi hàng", "استبدال السلعة", "değişim"), '🔄'),
        (T2("Reparatur", "sửa chữa", "الإصلاح", "onarım"), '🔧'),
        (T2("Geschenkverpackung", "gói quà", "تغليف الهدايا", "hediye paketi"), '🎁'),
        (T2("Lieferung nach Hause", "giao hàng tận nhà", "التوصيل إلى المنزل", "eve teslimat"), '🚚')]),
    (T2("Verabschiedung", "chào tạm biệt", "التوديع", "vedalaşma"), '#7a3fb0', '👋', [
        (T2("„Vielen Dank für Ihren Einkauf.“", "„Cảm ơn anh/chị đã mua hàng.“", "«شكراً لشرائك.»", "„Alışverişiniz için teşekkürler.“"), '🙏'),
        (T2("„Auf Wiedersehen, Frau Wolf!“", "„Tạm biệt chị Wolf!“", "«إلى اللقاء يا سيدة فولف!»", "„Hoşça kalın, Wolf Hanım!“"), '🙋'),
        (T2("„Ein schönes Wochenende!“", "„Chúc cuối tuần vui vẻ!“", "«عطلة نهاية أسبوع سعيدة!»", "„İyi hafta sonları!“"), '☀️'),
        (T2("„Unser Service ist immer für Sie da.“", "„Dịch vụ của chúng tôi luôn sẵn sàng phục vụ anh/chị.“", "«خدمتنا متاحة لك دائماً.»", "„Hizmetimiz her zaman yanınızda.“"), '🤝')]),
]

# ======================================================================= LF 4 · M 7 · Quartett Warenträger
WARENTRAEGER = [
    (T4("Regal", "estantería", "prateleira", "стеллаж", "መደርደሪያ", "kệ hàng", "الرفّ", "raf"), '#2f6fb3', '🗄️', [
        (T4("viel Ware auf wenig Fläche", "mucha mercancía en poco espacio", "muita mercadoria em pouco espaço", "много товара на малой площади",
            "ብዙሕ ንብረት ኣብ ንእሽቶ ቦታ", "nhiều hàng trên diện tích nhỏ", "بضائع كثيرة على مساحة صغيرة", "az alanda çok ürün"), 'Merkmal'),
        (T4("an der Wand hoch, in der Mitte niedrig", "alta en la pared, baja en el centro", "alta na parede, baixa no meio", "у стены высокий, в центре низкий",
            "ኣብ መንደቕ ነዊሕ፡ ኣብ ማእከል ሓጺር", "cao ở sát tường, thấp ở giữa", "عالٍ عند الجدار ومنخفض في الوسط", "duvarda yüksek, ortada alçak"), 'Aufbau'),
        (T4("Lebensmittel, Drogerie, Bücher", "alimentos, droguería, libros", "alimentos, drogaria, livros", "продукты, бытовая химия, книги",
            "ምግቢ፡ ናይ ጽሬት ኣቑሑ፡ መጻሕፍቲ", "thực phẩm, hóa mỹ phẩm, sách", "مواد غذائية، منتجات العناية، كتب", "gıda, kozmetik ve temizlik, kitap"), 'typische Ware'),
        (T4("Wein", "vino", "vinho", "вино", "ወይኒ", "rượu vang", "النبيذ", "şarap"), 'Beispiel')]),
    (T4("Gondel", "góndola", "gôndola", "гондола (островной стеллаж)", "ጎንዶላ (ማእከላይ መደርደሪያ)", "kệ đảo (gondola)", "الجندول (رف وسطي)", "gondol (orta raf)"), '#1f9d55', '🛒', [
        (T4("freistehend, von zwei Seiten zugänglich", "independiente, accesible por dos lados", "independente, acessível dos dois lados", "отдельно стоящий, доступен с двух сторон",
            "ንበይኑ ደው ዝበለ፡ ካብ ክልተ ወገን ዝብጻሕ", "đứng riêng, lấy được từ hai phía", "قائم بذاته، يمكن الوصول إليه من جهتين", "serbest duran, iki taraftan ulaşılabilir"), 'Merkmal'),
        (T4("mit Kopfseite (Gondelkopf)", "con cabecera (cabecera de góndola)", "com topo (topo de gôndola)", "с торцом (торец гондолы)",
            "ርእሲ ዘለዎ (ርእሲ ጎንዶላ)", "có đầu kệ", "له واجهة طرفية (رأس الجندول)", "baş kısmı var (gondol başı)"), 'Aufbau'),
        (T4("Supermarkt und Drogerie", "supermercado y droguería", "supermercado e drogaria", "супермаркет и магазин бытовой химии",
            "ሱፐርማርኬትን ድኳን ጽሬትን", "siêu thị và cửa hàng hóa mỹ phẩm", "السوبرماركت ومتجر العناية", "süpermarket ve drogeri"), 'typische Ware'),
        (T4("Shampoo", "champú", "champô", "шампунь", "ሻምፑ", "dầu gội", "الشامبو", "şampuan"), 'Beispiel')]),
    (T4("Vitrine", "vitrina", "vitrine", "витрина", "ቪትሪና (ናይ መስትያት ሳጹን)", "tủ kính", "الواجهة الزجاجية (الفترينة)", "vitrin"), '#b8860b', '💎', [
        (T4("rundum verglast und beleuchtet", "acristalada y con luz", "toda em vidro e iluminada", "полностью застеклена и освещена",
            "ብመስትያት ዝተሸፈነን ብርሃን ዘለዎን", "kính bao quanh và có đèn", "زجاجية من كل الجهات ومضاءة", "her yanı camlı ve aydınlatmalı"), 'Merkmal'),
        (T4("oft abschließbar", "a menudo con cerradura", "muitas vezes com fechadura", "часто запирается",
            "መብዛሕትኡ ግዜ ብመፍትሕ ዝዕጾ", "thường có khóa", "غالباً قابلة للقفل", "çoğu zaman kilitlenebilir"), 'Aufbau'),
        (T4("hebt das Besondere hervor", "destaca lo especial", "destaca o que é especial", "выделяет особенное",
            "ፍሉይ ነገር የጉልሕ", "làm nổi bật món hàng đặc biệt", "تُبرز الشيء المميّز", "özel olanı öne çıkarır"), 'Wirkung'),
        (T4("Goldkette, Uhren, Parfüm", "cadena de oro, relojes, perfume", "fio de ouro, relógios, perfume", "золотая цепочка, часы, духи",
            "ሰንሰለት ወርቂ፡ ሰዓታት፡ ሽቶ", "dây chuyền vàng, đồng hồ, nước hoa", "سلسلة ذهبية، ساعات، عطور", "altın kolye, saat, parfüm"), 'Beispiel')]),
    (T4("Ständer", "perchero (expositor)", "expositor (cabide)", "стойка (вешалка)", "መንጠልጠሊ", "giá treo", "الحامل (العلّاقة)", "askılık (stant)"), '#c0392b', '👗', [
        (T4("Ware hängt oder liegt offen", "la mercancía cuelga o está a la vista", "a mercadoria está pendurada ou à vista", "товар висит или лежит открыто",
            "ንብረት ተሰቒሉ ወይ ክፉት ኮይኑ ይቕመጥ", "hàng được treo hoặc bày mở", "السلعة معلّقة أو معروضة بشكل مكشوف", "ürün asılı ya da açıkta durur"), 'Merkmal'),
        (T4("Rundständer, Barrenständer, Drehständer", "perchero redondo, de barra, giratorio", "expositor redondo, de barra, giratório", "круглая стойка, штанга, вращающаяся стойка",
            "ክቢ፡ ብዘንጊ፡ ዝዝውር መንጠልጠሊ", "giá tròn, giá thanh ngang, giá xoay", "حامل دائري، حامل بقضيب، حامل دوّار", "yuvarlak askı, çubuk askı, döner stant"), 'Aufbau'),
        (T4("Mode und Accessoires", "moda y accesorios", "moda e acessórios", "одежда и аксессуары",
            "ፋሽንን ኣክሰሰሪን", "thời trang và phụ kiện", "الأزياء والإكسسوارات", "moda ve aksesuar"), 'typische Ware'),
        (T4("Sommerkleider, Sonnenbrillen", "vestidos de verano, gafas de sol", "vestidos de verão, óculos de sol", "летние платья, солнцезащитные очки",
            "ናይ ሓጋይ ቀሚሽ፡ መነጸር ጸሓይ", "váy mùa hè, kính râm", "فساتين صيفية، نظارات شمسية", "yazlık elbiseler, güneş gözlükleri"), 'Beispiel')]),
    (T4("Display", "expositor publicitario (display)", "expositor (display)", "дисплей (рекламная стойка)", "ዲስፕለይ (መርኣዪ)", "kệ trưng bày quảng cáo (display)", "منصة العرض (ديسبلاي)", "teşhir standı (display)"), '#7a3fb0', '🍫', [
        (T4("Aufsteller, oft vom Hersteller", "expositor, a menudo del fabricante", "expositor, muitas vezes do fabricante", "стойка, часто от производителя",
            "መርኣዪ፡ መብዛሕትኡ ካብ ኣፍራዪ", "kệ đứng, thường do nhà sản xuất cung cấp", "حامل عرض، غالباً من الشركة المصنّعة", "çoğunlukla üreticiden gelen stant"), 'Merkmal'),
        (T4("auffälliger Blickfang mit Warenbild", "llama la atención con la imagen del producto", "chama a atenção com a imagem do produto", "бросается в глаза, с изображением товара",
            "ብስእሊ ንብረት ዓይኒ ዝስሕብ", "bắt mắt với hình ảnh sản phẩm", "يلفت الانتباه بصورة السلعة", "ürün resmiyle dikkat çeker"), 'Wirkung'),
        (T4("für die Zweitplatzierung", "para la segunda ubicación", "para a segunda colocação", "для дополнительного размещения",
            "ንካልኣይ ቦታ ምቕማጥ", "để đặt hàng ở vị trí thứ hai", "للعرض في مكان ثانٍ", "ikinci yerleştirme için"), 'Einsatz'),
        (T4("Süßwaren an der Kasse", "dulces en la caja", "doces na caixa", "сладости у кассы",
            "ጥዑማት ኣብ ካሳ", "bánh kẹo ở quầy thu ngân", "الحلويات عند الصندوق", "kasada şekerlemeler"), 'Beispiel')]),
    (T4("Wühltisch und Palette", "mesa de ofertas y palé", "mesa de promoções e palete", "стол распродаж и паллета", "ጣውላ ቅናሽን ፓሌትን", "bàn hàng giảm giá và pallet", "طاولة التخفيضات والمنصّة النقّالة", "indirim masası ve palet"), '#d9822b', '🧺', [
        (T4("große Mengen", "grandes cantidades", "grandes quantidades", "большие количества",
            "ብዙሕ ብዝሒ", "số lượng lớn", "كميات كبيرة", "büyük miktarlar"), 'Merkmal'),
        (T4("preiswerte Wirkung", "da impresión de barato", "dá ideia de preço baixo", "впечатление дешевизны",
            "ሕሱር ዝመስል", "tạo cảm giác giá rẻ", "انطباع بالسعر الرخيص", "ucuz görünüm"), 'Wirkung'),
        (T4("für Sonderangebote", "para ofertas especiales", "para promoções", "для специальных предложений",
            "ንፍሉይ ቅናሽ", "dành cho hàng khuyến mãi", "للعروض الخاصة", "özel teklifler için"), 'Einsatz'),
        (T4("Socken im Angebot, Grillkohle", "calcetines en oferta, carbón para barbacoa", "meias em promoção, carvão para grelhar", "носки по акции, древесный уголь",
            "ካልሲ ብቕናሽ፡ ፈሓም ጥብሲ", "tất giảm giá, than nướng", "جوارب بالتخفيض، فحم الشواء", "indirimli çoraplar, mangal kömürü"), 'Beispiel')]),
]

# ======================================================================= LF 4 · M 8 · Domino Regalzonen
DOMINO_REGELN = [
    T4("Lege die Steine so, dass Erklärung und Begriff zusammenpassen.",
       "Coloca las fichas para que la explicación y la palabra coincidan.",
       "Coloca as peças de forma que a explicação e a palavra combinem.",
       "Выкладывай камни так, чтобы объяснение и слово подходили друг к другу.",
       "መግለጺን ቃልን ክሰማምዑ ከም ዝኾኑ ነተን እምኒታት ስርዓት።",
       "Xếp các quân sao cho lời giải thích và từ khớp nhau.",
       "ضع القطع بحيث يتطابق الشرح مع الكلمة.",
       "Taşları açıklama ile kavram uyacak şekilde diz."),
    T4("Am Ende schließt sich die Kette zu einem Kreis.",
       "Al final la cadena forma un círculo.", "No fim a corrente forma um círculo.",
       "В конце цепочка замыкается в круг.", "ኣብ መወዳእታ እቲ ሰንሰለት ዓንኬል ይኸውን።",
       "Cuối cùng chuỗi khép lại thành một vòng tròn.", "في النهاية تُغلق السلسلة على شكل دائرة.",
       "Sonunda zincir bir daire olarak kapanır."),
    T4("Lies jede Erklärung laut vor, bevor du legst.",
       "Lee en voz alta cada explicación antes de colocar.", "Lê cada explicação em voz alta antes de colocar.",
       "Читай каждое объяснение вслух, прежде чем положить камень.", "ቅድሚ ምንባርካ ነፍሲ ወከፍ መግለጺ ዓው ኢልካ ኣንብብ።",
       "Đọc to từng lời giải thích trước khi đặt quân.", "اقرأ كل شرح بصوت عالٍ قبل أن تضع القطعة.",
       "Taşı koymadan önce her açıklamayı yüksek sesle oku."),
]

REGALZONEN = [
    (T4("Reckzone", "zona alta (de estirarse)", "zona alta (de esticar-se)", "верхняя зона (зона вытягивания)", "ላዕለዋይ ዞባ (ዞባ ምምጣጥ)", "vùng với tay (trên cao)", "منطقة التمدّد (العليا)", "uzanma bölgesi (üst)"),
     T4("über 1,70 m. Man muss sich strecken – verkaufsschwach.", "más de 1,70 m. Hay que estirarse – vende poco.",
        "acima de 1,70 m. É preciso esticar-se – vende pouco.", "выше 1,70 м. Нужно тянуться – продаёт слабо.",
        "ልዕሊ 1.70 ሜ. ክትምጠጥ ኣለካ – ሸያጥ ውሑድ።", "trên 1,70 m. Phải với tay – bán kém.",
        "فوق 1,70 م. يجب التمدّد – مبيعات ضعيفة.", "1,70 m'nin üstü. Uzanmak gerekir – az satar.")),
    (T4("Sichtzone", "zona visual", "zona de visão", "зона видимости", "ዞባ ምርኣይ", "vùng tầm mắt", "منطقة النظر", "göz hizası bölgesi"),
     T4("1,20–1,70 m. Gute Wahrnehmung – Platz 1.", "1,20–1,70 m. Se ve bien – puesto 1.", "1,20–1,70 m. Boa visibilidade – lugar 1.",
        "1,20–1,70 м. Хорошо видно – место 1.", "1.20–1.70 ሜ. ጽቡቕ ይርአ – ቦታ 1።", "1,20–1,70 m. Dễ nhìn thấy – hạng 1.",
        "1,20–1,70 م. رؤية جيدة – المرتبة 1.", "1,20–1,70 m. İyi görülür – 1. sıra.")),
    (T4("Greifzone", "zona de alcance", "zona de alcance", "зона досягаемости", "ዞባ ምሓዝ", "vùng tầm tay", "منطقة الإمساك", "el hizası bölgesi"),
     T4("0,70–1,20 m. Leichter Zugriff – Platz 2.", "0,70–1,20 m. Fácil de coger – puesto 2.", "0,70–1,20 m. Fácil de pegar – lugar 2.",
        "0,70–1,20 м. Легко взять – место 2.", "0.70–1.20 ሜ. ብቐሊሉ ይውሰድ – ቦታ 2።", "0,70–1,20 m. Dễ lấy – hạng 2.",
        "0,70–1,20 م. سهلة الوصول – المرتبة 2.", "0,70–1,20 m. Kolay alınır – 2. sıra.")),
    (T4("Bückzone", "zona baja (de agacharse)", "zona baixa (de baixar-se)", "нижняя зона (зона наклона)", "ታሕተዋይ ዞባ (ዞባ ምድናን)", "vùng cúi xuống", "منطقة الانحناء", "eğilme bölgesi (alt)"),
     T4("unter 0,70 m. Schwer zugänglich – Platz 4.", "menos de 0,70 m. Difícil de alcanzar – puesto 4.", "abaixo de 0,70 m. Difícil de alcançar – lugar 4.",
        "ниже 0,70 м. Трудно достать – место 4.", "ትሕቲ 0.70 ሜ. ብቐሊሉ ኣይብጻሕን – ቦታ 4።", "dưới 0,70 m. Khó lấy – hạng 4.",
        "تحت 0,70 م. صعبة الوصول – المرتبة 4.", "0,70 m'nin altı. Zor ulaşılır – 4. sıra.")),
    (T4("Bandplatzierung", "colocación en franjas horizontales", "colocação em faixas horizontais", "горизонтальная выкладка", "ብጎድናዊ መስመር ምቕማጥ", "xếp theo dải ngang", "الترتيب الأفقي (الشريطي)", "yatay (bant) yerleştirme"),
     T4("Jede Artikelgruppe liegt waagerecht in einer Zone.", "Cada grupo de artículos está en horizontal en una zona.",
        "Cada grupo de artigos fica na horizontal numa zona.", "Каждая группа товаров лежит горизонтально в одной зоне.",
        "ነፍሲ ወከፍ ጉጅለ ኣቑሑ ብጎድኒ ኣብ ሓደ ዞባ ይቕመጥ።", "Mỗi nhóm hàng nằm ngang trong một vùng.",
        "كل مجموعة سلع موضوعة أفقياً في منطقة واحدة.", "Her ürün grubu yatay olarak tek bir bölgede durur.")),
    (T4("Blockplatzierung", "colocación en bloques verticales", "colocação em blocos verticais", "вертикальная (блочная) выкладка", "ብቐጥታዊ ብሎክ ምቕማጥ", "xếp theo khối dọc", "الترتيب العمودي (الكتلي)", "dikey (blok) yerleştirme"),
     T4("Jede Artikelgruppe steht senkrecht über alle Zonen.", "Cada grupo de artículos está en vertical en todas las zonas.",
        "Cada grupo de artigos fica na vertical em todas as zonas.", "Каждая группа товаров стоит вертикально во всех зонах.",
        "ነፍሲ ወከፍ ጉጅለ ኣቑሑ ብቐጥታ ኣብ ኩሎም ዞባታት ይቕመጥ።", "Mỗi nhóm hàng đứng dọc qua tất cả các vùng.",
        "كل مجموعة سلع موضوعة عمودياً عبر كل المناطق.", "Her ürün grubu dikey olarak tüm bölgelerde durur.")),
    (T4("Kreuzblockplatzierung", "colocación en bloque cruzado", "colocação em bloco cruzado", "перекрёстная блочная выкладка", "መስቀላዊ ብሎክ ምቕማጥ", "xếp khối chéo", "الترتيب الكتلي المتقاطع", "çapraz blok yerleştirme"),
     T4("Der Marktführer steht senkrecht in der Mitte, Vergleichsmarken links und rechts.",
        "La marca líder está en vertical en el centro; las marcas comparables, a izquierda y derecha.",
        "A marca líder fica na vertical ao centro; as marcas de comparação, à esquerda e à direita.",
        "Лидер рынка стоит вертикально в центре, сравнимые марки – слева и справа.",
        "መራሒ ዕዳጋ ብቐጥታ ኣብ ማእከል፡ ተነጻጸርቲ ማርካታት ኣብ የማንን ጸጋምን።",
        "Thương hiệu dẫn đầu đứng dọc ở giữa, các thương hiệu so sánh ở hai bên.",
        "العلامة الرائدة عمودياً في الوسط، والعلامات المنافسة يساراً ويميناً.",
        "Pazar lideri dikey olarak ortada, karşılaştırma markaları solda ve sağda.")),
    (T4("Facing", "facing (frente del producto)", "facing (frente do produto)", "фейсинг", "ፌሲንግ (ቅድሚት ፓኬት)", "facing (mặt trước sản phẩm)", "الواجهة (Facing)", "facing (ön yüz)"),
     T4("Das Packungsbild zeigt nach vorn zum Kunden.", "La imagen del envase mira hacia el cliente.", "A imagem da embalagem fica virada para o cliente.",
        "Упаковка повёрнута лицевой стороной к покупателю.", "ስእሊ ፓኬት ናብ ዓሚል ይጥምት።", "Mặt trước của bao bì hướng về phía khách hàng.",
        "صورة العبوة موجّهة نحو الزبون.", "Ambalajın ön yüzü müşteriye bakar.")),
    (T4("Grifflücke", "hueco en la estantería", "espaço vazio na prateleira", "пустое место на полке", "ባዶ ቦታ ኣብ መደርደሪያ", "chỗ trống trên kệ", "فراغ في الرف", "raftaki boşluk"),
     T4("Ein leerer Platz im Regal. Man füllt ihn auf oder rückt nach.", "Un sitio vacío en la estantería. Se rellena o se adelantan los productos.",
        "Um lugar vazio na prateleira. Repõe-se ou puxa-se a mercadoria para a frente.", "Пустое место на полке. Его заполняют или сдвигают товар вперёд.",
        "ኣብ መደርደሪያ ባዶ ቦታ። ይመልእዎ ወይ ንብረት ናብ ቅድሚት የቕርብዎ።", "Một chỗ trống trên kệ. Phải bổ sung hàng hoặc kéo hàng lên.",
        "مكان فارغ في الرف. نملؤه أو نقدّم السلع إلى الأمام.", "Rafta boş bir yer. Doldurulur ya da ürünler öne çekilir.")),
    (T4("Großpackung", "envase grande", "embalagem grande", "большая упаковка", "ዓቢ ፓኬት", "bao bì lớn", "عبوة كبيرة", "büyük ambalaj"),
     T4("Schwere Ware. Sie gehört ganz nach unten.", "Mercancía pesada. Va abajo del todo.", "Mercadoria pesada. Fica mesmo em baixo.",
        "Тяжёлый товар. Его ставят в самый низ.", "ከቢድ ንብረት። ኣብ ታሕቲ ይቕመጥ።", "Hàng nặng. Đặt ở dưới cùng.",
        "سلعة ثقيلة. مكانها في الأسفل تماماً.", "Ağır ürün. En alta konur.")),
    (T4("Impulsartikel", "artículo de compra impulsiva", "artigo de compra por impulso", "товар импульсного спроса", "ብድንገት ዝዕደግ ኣቕሓ", "hàng mua theo cảm hứng", "سلعة الشراء العفوي", "anlık alım ürünü"),
     T4("Wird spontan gekauft. Gehört in Griffhöhe.", "Se compra de forma espontánea. Va a la altura de la mano.",
        "É comprado por impulso. Fica à altura da mão.", "Покупается спонтанно. Его ставят на уровне руки.",
        "ብድንገት ይዕደግ። ኣብ ብራኸ ኢድ ይቕመጥ።", "Được mua ngẫu hứng. Đặt ở tầm tay.",
        "يُشترى بشكل عفوي. مكانه على مستوى اليد.", "Anlık olarak satın alınır. El hizasına konur.")),
    (T4("Regalkopf", "cabecera de estantería", "topo da prateleira", "торец стеллажа", "ርእሲ መደርደሪያ", "đầu kệ", "رأس الرف", "raf başı"),
     T4("Am Regalende: kleine Alltagsartikel und Saisonware.", "Al final de la estantería: artículos pequeños del día a día y de temporada.",
        "No fim da prateleira: pequenos artigos do dia a dia e de época.", "В конце стеллажа: мелкие повседневные и сезонные товары.",
        "ኣብ መወዳእታ መደርደሪያ፡ ናእሽቱ ናይ መዓልታዊ ኣቑሑን ናይ ወቕቲ ንብረትን።", "Ở cuối kệ: đồ dùng hằng ngày nhỏ và hàng theo mùa.",
        "في نهاية الرف: سلع يومية صغيرة وسلع موسمية.", "Raf sonunda: küçük günlük ürünler ve sezon ürünleri.")),
]

# ======================================================================= LF 4 · M 10 · Loop Grundpreis
LOOP_REGELN = [
    T4("Jede Person bekommt eine Karte. Wer „START“ hat, beginnt und liest „Wer hat …?“ vor.",
       "Cada persona recibe una carta. Quien tiene «START» empieza y lee «¿Quién tiene …?».",
       "Cada pessoa recebe uma carta. Quem tem «START» começa e lê «Quem tem …?».",
       "Каждый получает карточку. Начинает тот, у кого «START», и читает «У кого …?».",
       "ነፍሲ ወከፍ ሰብ ሓንቲ ካርድ ይረክብ። «START» ዘለዎ ይጅምር፡ «መን ኣለዎ …?» የንብብ።",
       "Mỗi người nhận một thẻ. Ai có „START“ thì bắt đầu và đọc „Ai có …?“.",
       "يحصل كل شخص على بطاقة. من لديه «START» يبدأ ويقرأ «من لديه …؟».",
       "Herkes bir kart alır. „START“ kartı olan başlar ve „… kimde?“ sorusunu okur."),
    T4("Alle rechnen. Wer das Ergebnis hat, ruft „Ich habe …!“ und liest seine Frage vor.",
       "Todos calculan. Quien tiene el resultado dice «¡Yo tengo …!» y lee su pregunta.",
       "Todos calculam. Quem tem o resultado diz «Eu tenho …!» e lê a sua pergunta.",
       "Все считают. У кого результат, говорит «У меня …!» и читает свой вопрос.",
       "ኩሎም ይሕስቡ። ውጽኢት ዘለዎ «ኣነ … ኣለኒ!» ኢሉ ሕቶኡ የንብብ።",
       "Mọi người cùng tính. Ai có kết quả thì nói „Tôi có …!“ rồi đọc câu hỏi của mình.",
       "الجميع يحسب. من لديه النتيجة يقول «عندي …!» ويقرأ سؤاله.",
       "Herkes hesaplar. Sonuç kimdeyse „Bende … var!“ der ve kendi sorusunu okur."),
    T4("Grundpreis = Preis : Menge in kg oder l. Das Pfand gehört nicht dazu!",
       "Precio por kilo o litro = precio : cantidad en kg o l. ¡El depósito no cuenta!",
       "Preço por quilo ou litro = preço : quantidade em kg ou l. A tara não conta!",
       "Цена за кг или л = цена : количество в кг или л. Залог не учитывается!",
       "ዋጋ ንሓደ ኪሎ ወይ ሊትሮ = ዋጋ : መጠን ብኪሎ ወይ ሊትሮ። ፋንድ ኣይሕወስን!",
       "Đơn giá = giá : khối lượng tính bằng kg hoặc l. Tiền cọc không tính!",
       "سعر الكيلو أو اللتر = السعر ÷ الكمية بالكيلو أو اللتر. التأمين لا يُحسب!",
       "Birim fiyat = fiyat : kg veya l cinsinden miktar. Depozito dahil değildir!"),
]

LOOP_UI = {
    'habe': T4("Ich habe", "Yo tengo", "Eu tenho", "У меня", "ኣነ ኣለኒ", "Tôi có", "عندي", "Bende var"),
    'wer': T4("Wer hat den Grundpreis für", "¿Quién tiene el precio por kilo o litro de", "Quem tem o preço por quilo ou litro de",
              "У кого цена за кг или л для", "ዋጋ ንሓደ ኪሎ ወይ ሊትሮ መን ኣለዎ ን", "Ai có đơn giá của", "من لديه سعر الكيلو أو اللتر لـ", "Birim fiyatı kimde:"),
    'pfand': T4("zzgl. 0,25 € Pfand", "más 0,25 € de depósito", "mais 0,25 € de tara", "плюс 0,25 € залог",
                "ተወሳኺ 0.25 € ፋንድ", "cộng 0,25 € tiền cọc chai", "بالإضافة إلى 0,25 € تأمين العبوة", "artı 0,25 € depozito"),
}

# (Ware, Menge, Einheit, Preis, Pfand)
LOOP = [
    (T4("Kaffee", "café", "café", "кофе", "ቡን", "cà phê", "قهوة", "kahve"), 250, 'g', '4.49', False),
    (T4("Orangensaft", "zumo de naranja", "sumo de laranja", "апельсиновый сок", "ጽማቕ ኣራንሺ", "nước cam", "عصير برتقال", "portakal suyu"), 0.75, 'l', '2.19', False),
    (T4("Butter", "mantequilla", "manteiga", "сливочное масло", "ቅቤ", "bơ", "زبدة", "tereyağı"), 250, 'g', '2.29', False),
    (T4("Mineralwasser", "agua mineral", "água mineral", "минеральная вода", "ሚነራላዊ ማይ", "nước khoáng", "مياه معدنية", "maden suyu"), 0.5, 'l', '1.29', True),
    (T4("Fruchtjoghurt", "yogur de frutas", "iogurte de fruta", "фруктовый йогурт", "ዮጉርት ፍረታት", "sữa chua trái cây", "زبادي بالفواكه", "meyveli yoğurt"), 150, 'g', '0.69', False),
    (T4("Olivenöl", "aceite de oliva", "azeite", "оливковое масло", "ዘይቲ ኣውሊዕ", "dầu ô liu", "زيت الزيتون", "zeytinyağı"), 0.5, 'l', '5.99', False),
    (T4("Spaghetti", "espaguetis", "esparguete", "спагетти", "ስፓጌቲ", "mì spaghetti", "سباغيتي", "spagetti"), 400, 'g', '1.19', False),
    (T4("Sahne", "nata", "natas", "сливки", "ክሬም ጸባ", "kem sữa", "قشطة", "krema"), 200, 'ml', '0.99', False),
    (T4("Waschmittel", "detergente", "detergente", "стиральный порошок", "ሳሙና ሕጽቦ", "bột giặt", "مسحوق غسيل", "çamaşır deterjanı"), 1.35, 'kg', '5.99', False),
    (T4("Schokolade", "chocolate", "chocolate", "шоколад", "ቸኮላታ", "sô-cô-la", "شوكولاتة", "çikolata"), 100, 'g', '1.29', False),
    (T4("Reis", "arroz", "arroz", "рис", "ሩዝ", "gạo", "أرز", "pirinç"), 2, 'kg', '3.49', False),
    (T4("Käse", "queso", "queijo", "сыр", "ፎርማጆ", "phô mai", "جبن", "peynir"), 200, 'g', '2.49', False),
    (T4("Duschgel", "gel de ducha", "gel de banho", "гель для душа", "ጀል ሻወር", "sữa tắm", "جل الاستحمام", "duş jeli"), 250, 'ml', '1.95', False),
    (T4("Apfelsaft", "zumo de manzana", "sumo de maçã", "яблочный сок", "ጽማቕ ቱፋሕ", "nước táo", "عصير تفاح", "elma suyu"), 1.5, 'l', '2.49', False),
    (T4("Tee", "té", "chá", "чай", "ሻሂ", "trà", "شاي", "çay"), 75, 'g', '2.49', False),
    (T4("Mehl", "harina", "farinha", "мука", "ዱቕቲ", "bột mì", "طحين", "un"), 1, 'kg', '0.79', False),
]
