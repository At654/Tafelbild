"""Zusatzfragen für das 1. Lehrjahr. Sprachen immer in der Reihenfolge de, vi, ar, es, pt, uk, ru, tr.
Rechenaufgaben werden berechnet; Wissensfragen stehen unten (erste Antwort ist richtig)."""

def euro(c):
    return f'{c // 100},{c % 100:02d} €'

RECHNEN = []

def rechne(frage, richtig, falsch, erkl, **werte):
    """frage: 8 Vorlagen. richtig/falsch: fertige Zahlen. erkl: Rechenweg (sprachneutral)."""
    o = [richtig]
    for f in falsch:
        if f not in o and len(o) < 4:
            o.append(f)
    assert len(o) == 4, (frage[0], werte, o)
    RECHNEN.append(([s.format(**werte) for s in frage], o, erkl.format(**werte)))

RABATT = ['Ein Artikel kostet {p} €. Er wird um {s} % reduziert. Neuer Preis?',
    'Một mặt hàng giá {p} €. Được giảm {s} %. Giá mới là bao nhiêu?',
    'سعر سلعة {p} €. خُفّض بنسبة {s} %. ما السعر الجديد؟',
    'Un artículo cuesta {p} €. Se rebaja un {s} %. ¿Precio nuevo?',
    'Um artigo custa {p} €. Tem {s} % de desconto. Qual o novo preço?',
    'Товар коштує {p} €. Його знижують на {s} %. Нова ціна?',
    'Товар стоит {p} €. Его уценили на {s} %. Новая цена?',
    'Bir ürün {p} €. %{s} indirim yapılıyor. Yeni fiyat?']
for p, s in [(40, 10), (60, 20), (80, 25), (120, 15), (50, 30), (90, 10), (200, 35), (70, 50), (75, 20), (45, 40)]:
    neu = p * (100 - s)
    rechne(RABATT, euro(neu), [euro((p - s) * 100), euro(p * s), euro(p * (100 + s)), euro(neu + 500)],
           '{p} € × {s} : 100 = {r}. {p} € − {r} = {n}.', p=p, s=s, r=euro(p * s), n=euro(neu))

GELD = ['Der Einkauf kostet {k}. Die Kundin gibt {g} €. Wie viel Rückgeld?',
    'Tiền hàng là {k}. Khách đưa {g} €. Trả lại bao nhiêu?',
    'ثمن المشتريات {k}. دفعت الزبونة {g} €. كم الباقي؟',
    'La compra cuesta {k}. La clienta entrega {g} €. ¿Cuánto cambio?',
    'A compra custa {k}. A cliente dá {g} €. Quanto é o troco?',
    'Покупка коштує {k}. Клієнтка дає {g} €. Скільки решти?',
    'Покупка стоит {k}. Клиентка даёт {g} €. Сколько сдачи?',
    'Alışveriş {k} tutuyor. Müşteri {g} € veriyor. Para üstü?']
for c, g in [(1365, 20), (745, 10), (3280, 50), (6415, 100), (1899, 50), (555, 20), (4270, 50), (2335, 30), (8760, 100), (1110, 20)]:
    r = g * 100 - c
    rechne(GELD, euro(r), [euro(r + 100), euro(r - 10), euro(r + 10), euro(r - 100), euro(r + 1000)],
           '{g},00 € − {k} = {r}.', k=euro(c), g=g, r=euro(r))

MENGE = ['{n} Packungen zu je {e}. Wie viel kostet alles?',
    '{n} gói, mỗi gói {e}. Tổng cộng bao nhiêu?',
    '{n} علب، سعر الواحدة {e}. كم المجموع؟',
    '{n} paquetes a {e} cada uno. ¿Cuánto es todo?',
    '{n} embalagens a {e} cada. Quanto é tudo?',
    '{n} пачок по {e}. Скільки коштує все?',
    '{n} пачек по {e}. Сколько стоит всё?',
    'Tanesi {e} olan {n} paket. Toplam ne kadar?']
for n, e in [(3, 149), (4, 275), (6, 89), (5, 340), (7, 125), (8, 199), (9, 65), (12, 45)]:
    r = n * e
    rechne(MENGE, euro(r), [euro(r + e), euro(r - e), euro(r + 10), euro(r - 10)], '{n} × {e} = {r}.', n=n, e=euro(e), r=euro(r))

DREISATZ = ['{a} Stück kosten {k}. Wie viel kosten {b} Stück?',
    '{a} cái giá {k}. {b} cái giá bao nhiêu?',
    'ثمن {a} قطع {k}. كم ثمن {b} قطع؟',
    '{a} unidades cuestan {k}. ¿Cuánto cuestan {b}?',
    '{a} unidades custam {k}. Quanto custam {b}?',
    '{a} шт. коштують {k}. Скільки коштують {b} шт.?',
    '{a} шт. стоят {k}. Сколько стоят {b} шт.?',
    '{a} adet {k}. {b} adet kaç euro?']
for a, e, b in [(3, 80, 5), (4, 125, 7), (6, 50, 10), (2, 245, 9), (5, 60, 8), (8, 35, 3)]:
    r = b * e
    rechne(DREISATZ, euro(r), [euro(r + e), euro(r - e), euro(a * e + b * 100), euro(r + 25)],
           '{k} : {a} = {e}. {e} × {b} = {r}.', a=a, b=b, k=euro(a * e), e=euro(e), r=euro(r))

UST = ['Netto {n} €, Umsatzsteuer {s} %. Wie hoch ist der Brutto-Preis?',
    'Giá chưa thuế {n} €, thuế GTGT {s} %. Giá gồm thuế?',
    'السعر الصافي {n} €، ضريبة القيمة المضافة {s} %. ما السعر الإجمالي؟',
    'Precio neto {n} €, IVA {s} %. ¿Precio bruto?',
    'Preço líquido {n} €, IVA {s} %. Preço bruto?',
    'Ціна нетто {n} €, ПДВ {s} %. Ціна брутто?',
    'Цена нетто {n} €, НДС {s} %. Цена брутто?',
    'Net fiyat {n} €, KDV %{s}. Brüt fiyat?']
for n, s in [(100, 19), (200, 7), (50, 19), (40, 7), (300, 19), (80, 7)]:
    b = n * (100 + s)
    rechne(UST, euro(b), [euro((n + s) * 100), euro(n * (100 - s)), euro(n * s), euro(b + 100)],
           '{n} € × 1,{z:02d} = {b}.', n=n, s=s, z=s, b=euro(b))

MELDE = ['Tagesabsatz {t} Stück, Lieferzeit {d} Tage, Mindestbestand {m}. Meldebestand?',
    'Mỗi ngày bán {t} cái, giao hàng {d} ngày, tồn kho tối thiểu {m}. Mức báo đặt hàng?',
    'البيع اليومي {t} قطعة، مدة التوريد {d} أيام، الحد الأدنى {m}. ما مخزون إعادة الطلب؟',
    'Venta diaria {t} uds., plazo de entrega {d} días, stock mínimo {m}. ¿Punto de pedido?',
    'Venda diária {t} un., prazo de entrega {d} dias, stock mínimo {m}. Ponto de encomenda?',
    'Денний продаж {t} шт., термін доставки {d} дн., мінімальний запас {m}. Точка замовлення?',
    'Дневная продажа {t} шт., срок поставки {d} дн., минимальный запас {m}. Точка заказа?',
    'Günlük satış {t} adet, teslim süresi {d} gün, asgari stok {m}. Sipariş noktası?']
for t, d, m in [(10, 4, 15), (6, 7, 20), (25, 3, 50), (12, 5, 30), (9, 6, 18), (15, 8, 40)]:
    r = t * d + m
    rechne(MELDE, str(r), [str(t * d), str(r + t), str((t + m) * d), str(r - m // 2), str(r + 5)],
           '{t} × {d} + {m} = {r}.', t=t, d=d, m=m, r=r)

WISSEN = {}

def w(thema, *zeilen):
    """zeilen: je Text 'de|vi|ar|es|pt|uk|ru|tr'; Reihenfolge: Frage, richtig, drei falsche, Erklärung."""
    t = [z.split('|') for z in zeilen]
    assert len(t) == 6 and all(len(x) == 8 for x in t), (thema, zeilen[0])
    WISSEN.setdefault(thema, []).append(t)

w('LF1',
 'Was steht in einem Organigramm?|Sơ đồ tổ chức thể hiện điều gì?|ماذا يبيّن المخطط التنظيمي؟|¿Qué muestra un organigrama?|O que mostra um organograma?|Що показує органіграма?|Что показывает органиграмма?|Organizasyon şeması ne gösterir?',
 'Wer welche Stelle hat und wem unterstellt ist|Ai giữ vị trí nào và báo cáo cho ai|من يشغل أي وظيفة ولمن يتبع|Qué puestos hay y quién depende de quién|Os cargos e quem responde a quem|Хто яку посаду має і кому підпорядкований|Кто какую должность занимает и кому подчиняется|Kim hangi görevde ve kime bağlı',
 'Die Preise aller Artikel|Giá của tất cả mặt hàng|أسعار جميع السلع|Los precios de todos los artículos|Os preços de todos os artigos|Ціни всіх товарів|Цены всех товаров|Tüm ürünlerin fiyatları',
 'Den Dienstplan der Woche|Lịch làm việc trong tuần|جدول الدوام الأسبوعي|El horario de la semana|O horário da semana|Графік змін на тиждень|График смен на неделю|Haftalık vardiya planını',
 'Den Lagerbestand|Lượng hàng tồn kho|مخزون المستودع|Las existencias del almacén|O stock do armazém|Залишки на складі|Остатки на складе|Depo stokunu',
 'Das Organigramm zeigt den Aufbau des Betriebs.|Sơ đồ thể hiện cơ cấu doanh nghiệp.|يوضح المخطط بنية المؤسسة.|Muestra la estructura de la empresa.|Mostra a estrutura da empresa.|Вона показує будову підприємства.|Она показывает структуру предприятия.|Şema işletmenin yapısını gösterir.')
w('LF1',
 'Welche Aufgabe hat der Einzelhandel?|Nhiệm vụ của ngành bán lẻ là gì?|ما وظيفة تجارة التجزئة؟|¿Cuál es la función del comercio minorista?|Qual é a função do comércio a retalho?|Яке завдання роздрібної торгівлі?|Какова задача розничной торговли?|Perakende ticaretin görevi nedir?',
 'Ware in kleinen Mengen an Endverbraucher verkaufen|Bán hàng số lượng nhỏ cho người tiêu dùng cuối|بيع السلع بكميات صغيرة للمستهلك النهائي|Vender en pequeñas cantidades al consumidor final|Vender em pequenas quantidades ao consumidor final|Продавати товар малими партіями кінцевим споживачам|Продавать товар малыми партиями конечным потребителям|Nihai tüketiciye küçük miktarlarda mal satmak',
 'Rohstoffe abbauen|Khai thác nguyên liệu thô|استخراج المواد الخام|Extraer materias primas|Extrair matérias-primas|Видобувати сировину|Добывать сырьё|Ham madde çıkarmak',
 'Nur an andere Händler liefern|Chỉ giao cho thương nhân khác|التوريد للتجار فقط|Suministrar solo a otros comerciantes|Fornecer só a outros comerciantes|Постачати лише іншим торговцям|Поставлять только другим торговцам|Yalnızca diğer tüccarlara mal vermek',
 'Autos herstellen|Sản xuất ô tô|صناعة السيارات|Fabricar coches|Fabricar automóveis|Виробляти автомобілі|Производить автомобили|Otomobil üretmek',
 'An Händler liefert der Großhandel.|Bán cho thương nhân là việc của bán buôn.|البيع للتجار وظيفة تجارة الجملة.|A otros comerciantes vende el mayorista.|A outros comerciantes vende o grossista.|Торговцям постачає оптова торгівля.|Торговцам поставляет оптовая торговля.|Tüccarlara toptancı satar.')
w('LF1',
 'Wer ist im dualen System Ihr Ausbildungspartner neben dem Betrieb?|Trong hệ đào tạo kép, ngoài doanh nghiệp còn ai đào tạo bạn?|في نظام التعليم المزدوج، من شريك التدريب إلى جانب المؤسسة؟|En la formación dual, ¿quién te forma además de la empresa?|No sistema dual, quem te forma além da empresa?|Хто в дуальній системі навчає вас, крім підприємства?|Кто в дуальной системе обучает вас, кроме предприятия?|İkili meslek eğitiminde işletmenin yanında sizi kim eğitir?',
 'Die Berufsschule|Trường nghề|المدرسة المهنية|La escuela profesional|A escola profissional|Професійна школа|Профессиональная школа|Meslek okulu',
 'Die Universität|Trường đại học|الجامعة|La universidad|A universidade|Університет|Университет|Üniversite',
 'Das Finanzamt|Cơ quan thuế|مصلحة الضرائب|La oficina de Hacienda|As Finanças|Податкова служба|Налоговая служба|Vergi dairesi',
 'Die Krankenkasse|Quỹ bảo hiểm y tế|صندوق التأمين الصحي|El seguro médico|A caixa de saúde|Лікарняна каса|Больничная касса|Sağlık sigortası',
 '„Dual“ heißt: Lernen an zwei Orten.|“Kép” nghĩa là học ở hai nơi.|«مزدوج» تعني التعلّم في مكانين.|«Dual» significa aprender en dos lugares.|«Dual» significa aprender em dois lugares.|«Дуальна» означає навчання у двох місцях.|«Дуальная» значит обучение в двух местах.|“İkili”, iki yerde öğrenmek demektir.')
w('LF2',
 'Welche Frage ist eine offene Frage?|Câu nào là câu hỏi mở?|أي سؤال هو سؤال مفتوح؟|¿Cuál es una pregunta abierta?|Qual é uma pergunta aberta?|Яке запитання є відкритим?|Какой вопрос открытый?|Hangisi açık uçlu sorudur?',
 '„Wofür brauchen Sie die Schuhe?“|“Anh/chị cần giày để làm gì?”|«لأي غرض تحتاج الحذاء؟»|«¿Para qué necesita los zapatos?»|«Para que precisa dos sapatos?»|«Для чого вам потрібне взуття?»|«Для чего вам нужна обувь?»|“Ayakkabıyı ne için kullanacaksınız?”',
 '„Gefällt Ihnen der Schuh?“|“Anh/chị thích đôi giày không?”|«هل يعجبك الحذاء؟»|«¿Le gusta el zapato?»|«Gosta do sapato?»|«Вам подобається туфля?»|«Вам нравится туфля?»|“Ayakkabıyı beğendiniz mi?”',
 '„Haben Sie Größe 39?“|“Anh/chị đi cỡ 39 phải không?”|«هل مقاسك 39؟»|«¿Usa la talla 39?»|«Calça o 39?»|«У вас 39 розмір?»|«У вас 39 размер?»|“39 numara mı giyiyorsunuz?”',
 '„Schwarz oder braun?“|“Đen hay nâu?”|«أسود أم بني؟»|«¿Negro o marrón?»|«Preto ou castanho?»|«Чорний чи коричневий?»|«Чёрный или коричневый?»|“Siyah mı kahverengi mi?”',
 'Offene Fragen beginnen oft mit W und lassen viel Antwort zu.|Câu hỏi mở cho phép khách trả lời dài.|السؤال المفتوح يسمح بإجابة مفصّلة.|Las preguntas abiertas permiten explicar más.|As perguntas abertas permitem explicar mais.|Відкриті запитання дають розгорнуту відповідь.|Открытые вопросы дают развёрнутый ответ.|Açık sorular uzun cevap vermeye imkân tanır.')
w('LF2',
 'Was gehört zur Körpersprache?|Điều gì thuộc ngôn ngữ cơ thể?|ما الذي يُعدّ من لغة الجسد؟|¿Qué forma parte del lenguaje corporal?|O que faz parte da linguagem corporal?|Що належить до мови тіла?|Что относится к языку тела?|Beden diline ne girer?',
 'Blickkontakt und Haltung|Giao tiếp bằng mắt và tư thế|التواصل البصري ووضعية الجسم|El contacto visual y la postura|O contacto visual e a postura|Зоровий контакт і постава|Зрительный контакт и осанка|Göz teması ve duruş',
 'Der Preis auf dem Etikett|Giá trên nhãn|السعر على البطاقة|El precio de la etiqueta|O preço na etiqueta|Ціна на етикетці|Цена на ценнике|Etiketteki fiyat',
 'Die Musik im Laden|Nhạc trong cửa hàng|الموسيقى في المتجر|La música de la tienda|A música da loja|Музика в магазині|Музыка в магазине|Mağazadaki müzik',
 'Die Öffnungszeiten|Giờ mở cửa|ساعات العمل|El horario de apertura|O horário de abertura|Години роботи|Часы работы|Açılış saatleri',
 'Ein freundlicher Blick zeigt: Ich bin für Sie da.|Ánh mắt thân thiện cho thấy: tôi sẵn sàng giúp.|النظرة الودودة تقول: أنا في خدمتك.|Una mirada amable dice: estoy para ayudarle.|Um olhar simpático diz: estou aqui para ajudar.|Привітний погляд каже: я тут для вас.|Приветливый взгляд говорит: я к вашим услугам.|Dostça bakış “yardıma hazırım” der.')
w('LF2',
 'Wann nennen Sie im Verkaufsgespräch am besten den Preis?|Khi tư vấn, nên nói giá lúc nào?|متى يُستحسن ذكر السعر في حديث البيع؟|¿Cuándo es mejor decir el precio?|Quando é melhor dizer o preço?|Коли в розмові найкраще назвати ціну?|Когда в разговоре лучше назвать цену?|Satış görüşmesinde fiyat ne zaman söylenmeli?',
 'Nachdem Sie den Nutzen erklärt haben|Sau khi đã giải thích lợi ích|بعد شرح الفائدة|Después de explicar las ventajas|Depois de explicar as vantagens|Після пояснення користі|После объяснения пользы|Yararını anlattıktan sonra',
 'Sofort bei der Begrüßung|Ngay khi chào|فورًا عند التحية|Al saludar|Logo no cumprimento|Одразу під час вітання|Сразу при приветствии|Selamlarken hemen',
 'Erst nach dem Bezahlen|Chỉ sau khi trả tiền|بعد الدفع فقط|Solo después de pagar|Só depois de pagar|Лише після оплати|Только после оплаты|Ancak ödemeden sonra',
 'Gar nicht|Không bao giờ|لا يُذكر أبدًا|Nunca|Nunca|Ніколи|Никогда|Hiç',
 'Erst der Wert, dann der Preis.|Giá trị trước, giá tiền sau.|القيمة أولًا ثم السعر.|Primero el valor, luego el precio.|Primeiro o valor, depois o preço.|Спершу цінність, потім ціна.|Сначала ценность, потом цена.|Önce değer, sonra fiyat.')
w('LF3',
 'Was tun Sie, wenn die Kasse am Abend nicht stimmt?|Nếu cuối ngày tiền quầy không khớp, bạn làm gì?|ماذا تفعل إذا لم يتطابق الصندوق مساءً؟|¿Qué haces si la caja no cuadra por la noche?|O que fazes se a caixa não bater certo à noite?|Що робити, якщо ввечері каса не сходиться?|Что делать, если вечером касса не сходится?|Akşam kasa tutmazsa ne yaparsınız?',
 'Noch einmal zählen und die Differenz melden|Đếm lại và báo chênh lệch|أعدّ مرة أخرى وأبلغ عن الفرق|Volver a contar y comunicar la diferencia|Contar de novo e comunicar a diferença|Перерахувати й повідомити про різницю|Пересчитать и сообщить о расхождении|Tekrar sayıp farkı bildirmek',
 'Eigenes Geld dazulegen und nichts sagen|Bỏ tiền riêng vào và im lặng|أضيف من مالي ولا أقول شيئًا|Poner dinero propio y callar|Pôr dinheiro próprio e não dizer nada|Додати свої гроші й мовчати|Добавить свои деньги и молчать|Kendi paranızı ekleyip susmak',
 'Den Abschluss auf morgen verschieben|Để mai mới chốt quầy|أؤجل الإغلاق إلى الغد|Dejar el cierre para mañana|Deixar o fecho para amanhã|Перенести закриття на завтра|Перенести закрытие на завтра|Kapanışı yarına bırakmak',
 'Den Bon wegwerfen|Vứt hóa đơn đi|أرمي الإيصال|Tirar el tique|Deitar fora o talão|Викинути чек|Выбросить чек|Fişi atmak',
 'Differenzen werden immer gemeldet und notiert.|Chênh lệch luôn phải báo và ghi lại.|يجب دائمًا الإبلاغ عن الفروق وتدوينها.|Las diferencias siempre se comunican y anotan.|As diferenças são sempre comunicadas e anotadas.|Про різницю завжди повідомляють і записують.|О расхождениях всегда сообщают и записывают.|Farklar her zaman bildirilir ve yazılır.')
w('LF3',
 'Was bedeutet kontaktloses Bezahlen?|Thanh toán không tiếp xúc là gì?|ما معنى الدفع اللاتلامسي؟|¿Qué es pagar sin contacto?|O que é pagar por contacto (contactless)?|Що таке безконтактна оплата?|Что такое бесконтактная оплата?|Temassız ödeme nedir?',
 'Karte oder Handy nur an das Gerät halten|Chỉ cần đưa thẻ hoặc điện thoại lại gần máy|تقريب البطاقة أو الهاتف من الجهاز فقط|Solo acercar la tarjeta o el móvil al aparato|Apenas aproximar o cartão ou o telemóvel|Лише піднести картку чи телефон до терміналу|Просто поднести карту или телефон к терминалу|Kartı veya telefonu cihaza yaklaştırmak',
 'Bar bezahlen ohne Handschlag|Trả tiền mặt không bắt tay|الدفع نقدًا دون مصافحة|Pagar en efectivo sin dar la mano|Pagar em dinheiro sem aperto de mão|Платити готівкою без рукостискання|Платить наличными без рукопожатия|El sıkışmadan nakit ödemek',
 'Später per Brief bezahlen|Trả sau qua thư|الدفع لاحقًا بالبريد|Pagar después por carta|Pagar mais tarde por carta|Оплатити пізніше листом|Оплатить позже письмом|Sonradan mektupla ödemek',
 'Mit einem Gutschein aus Papier|Dùng phiếu quà tặng giấy|بقسيمة ورقية|Con un vale de papel|Com um vale em papel|Паперовим сертифікатом|Бумажным сертификатом|Kâğıt hediye çekiyle',
 'Das geht per Funk (NFC).|Hoạt động bằng sóng NFC.|يعمل عبر تقنية NFC.|Funciona por radio (NFC).|Funciona por rádio (NFC).|Працює через NFC.|Работает через NFC.|NFC ile çalışır.')
w('LF4',
 'Was ist das Kernsortiment?|Cơ cấu hàng cốt lõi là gì?|ما هو التشكيلة الأساسية؟|¿Qué es el surtido principal?|O que é o sortido principal?|Що таке основний асортимент?|Что такое основной ассортимент?|Ana ürün yelpazesi nedir?',
 'Die Waren, die den größten Teil des Umsatzes bringen|Những mặt hàng đem lại phần lớn doanh thu|السلع التي تحقق معظم المبيعات|Los artículos que dan la mayor parte de las ventas|Os artigos que geram a maior parte das vendas|Товари, що дають більшу частину обороту|Товары, дающие большую часть оборота|Cironun en büyük kısmını sağlayan mallar',
 'Waren, die nur im Lager liegen|Hàng chỉ nằm trong kho|سلع تبقى في المستودع|Artículos que solo están en el almacén|Artigos que só estão no armazém|Товари, що лежать лише на складі|Товары, лежащие только на складе|Yalnızca depoda duran mallar',
 'Nur die Sonderangebote|Chỉ hàng khuyến mãi|العروض الخاصة فقط|Solo las ofertas|Apenas as promoções|Лише акційні товари|Только акционные товары|Yalnızca kampanyalı ürünler',
 'Die Tüten an der Kasse|Túi ở quầy thu ngân|الأكياس عند الصندوق|Las bolsas de la caja|Os sacos da caixa|Пакети біля каси|Пакеты у кассы|Kasadaki poşetler',
 'Das Randsortiment ergänzt das Kernsortiment.|Hàng phụ bổ sung cho hàng cốt lõi.|التشكيلة الجانبية تكمّل الأساسية.|El surtido complementario completa el principal.|O sortido complementar completa o principal.|Додатковий асортимент доповнює основний.|Дополнительный ассортимент дополняет основной.|Yan ürünler ana yelpazeyi tamamlar.')
w('LF4',
 'Welche Angabe steht auf dem Lieferschein?|Thông tin nào có trên phiếu giao hàng?|ما المعلومة الموجودة في إيصال التسليم؟|¿Qué dato figura en el albarán?|Que informação consta na guia de remessa?|Що вказано в накладній?|Что указано в накладной?|İrsaliyede hangi bilgi bulunur?',
 'Art und Menge der gelieferten Ware|Loại và số lượng hàng giao|نوع وكمية البضاعة المسلّمة|Tipo y cantidad de la mercancía entregada|Tipo e quantidade da mercadoria entregue|Вид і кількість доставленого товару|Вид и количество доставленного товара|Teslim edilen malın türü ve miktarı',
 'Der Urlaub des Fahrers|Kỳ nghỉ của tài xế|إجازة السائق|Las vacaciones del conductor|As férias do motorista|Відпустка водія|Отпуск водителя|Şoförün izni',
 'Der Dienstplan|Lịch làm việc|جدول الدوام|El horario laboral|A escala de serviço|Графік змін|График смен|Vardiya planı',
 'Die Werbeidee|Ý tưởng quảng cáo|فكرة الإعلان|La idea publicitaria|A ideia publicitária|Рекламна ідея|Рекламная идея|Reklam fikri',
 'Damit vergleicht man die Lieferung mit der Bestellung.|Dùng để đối chiếu hàng giao với đơn đặt.|به تُقارن الشحنة مع الطلب.|Sirve para comparar la entrega con el pedido.|Serve para comparar a entrega com a encomenda.|За нею звіряють поставку із замовленням.|По ней сверяют поставку с заказом.|Teslimat siparişle bununla karşılaştırılır.')
w('LF5',
 'Was ist das Ziel von Werbung?|Mục tiêu của quảng cáo là gì?|ما هدف الإعلان؟|¿Cuál es el objetivo de la publicidad?|Qual é o objetivo da publicidade?|Яка мета реклами?|Какова цель рекламы?|Reklamın amacı nedir?',
 'Aufmerksamkeit wecken und zum Kauf anregen|Gây chú ý và khuyến khích mua|لفت الانتباه والتشجيع على الشراء|Llamar la atención y animar a comprar|Chamar a atenção e incentivar a compra|Привернути увагу й спонукати до купівлі|Привлечь внимание и побудить купить|Dikkat çekmek ve satın almaya teşvik etmek',
 'Kunden täuschen|Lừa khách hàng|خداع الزبائن|Engañar a los clientes|Enganar os clientes|Обманювати клієнтів|Обманывать клиентов|Müşterileri kandırmak',
 'Die Ware verstecken|Giấu hàng|إخفاء البضاعة|Esconder la mercancía|Esconder a mercadoria|Ховати товар|Прятать товар|Malı saklamak',
 'Die Steuern berechnen|Tính thuế|حساب الضرائب|Calcular los impuestos|Calcular os impostos|Рахувати податки|Считать налоги|Vergi hesaplamak',
 'Werbung muss dabei wahr und klar sein.|Quảng cáo phải trung thực và rõ ràng.|يجب أن يكون الإعلان صادقًا وواضحًا.|La publicidad debe ser veraz y clara.|A publicidade deve ser verdadeira e clara.|Реклама має бути правдивою і ясною.|Реклама должна быть правдивой и ясной.|Reklam doğru ve açık olmalı.')
w('LF5',
 'Wo stehen Impulsartikel am besten?|Hàng mua ngẫu hứng nên đặt ở đâu?|أين توضع سلع الشراء العفوي؟|¿Dónde se colocan mejor los artículos de impulso?|Onde ficam melhor os artigos de impulso?|Де найкраще розмістити імпульсні товари?|Где лучше разместить импульсные товары?|Anlık alınan ürünler nerede durmalı?',
 'In der Nähe der Kasse|Gần quầy thu ngân|قرب صندوق الدفع|Cerca de la caja|Perto da caixa|Біля каси|Возле кассы|Kasanın yakınında',
 'Im Keller|Dưới tầng hầm|في القبو|En el sótano|Na cave|У підвалі|В подвале|Bodrumda',
 'Hinter verschlossener Tür|Sau cửa khóa|خلف باب مغلق|Tras una puerta cerrada|Atrás de uma porta fechada|За зачиненими дверима|За закрытой дверью|Kilitli kapı arkasında',
 'Im Pausenraum|Trong phòng nghỉ|في غرفة الاستراحة|En la sala de descanso|Na sala de pausa|У кімнаті відпочинку|В комнате отдыха|Dinlenme odasında',
 'Beim Warten greift man spontan zu.|Khi chờ, khách dễ tiện tay mua thêm.|أثناء الانتظار يشتري الزبون عفويًا.|Mientras se espera, se compra sin pensarlo.|Enquanto se espera, compra-se por impulso.|Чекаючи, люди беруть спонтанно.|Пока ждут, берут спонтанно.|Beklerken insanlar düşünmeden alır.')
w('WiSo1',
 'Wie muss ein Ausbildungsvertrag festgehalten werden?|Hợp đồng học nghề phải được ghi lại thế nào?|كيف يجب توثيق عقد التدريب المهني؟|¿Cómo debe constar el contrato de formación?|Como deve ficar registado o contrato de formação?|Як має бути оформлений договір про навчання?|Как должен быть оформлен договор об обучении?|Meslek eğitimi sözleşmesi nasıl belgelenmelidir?',
 'Schriftlich festgehalten, mit allen wichtigen Inhalten|Bằng văn bản, đủ các nội dung quan trọng|كتابيًا وبكل البنود المهمة|Por escrito, con todo el contenido importante|Por escrito, com todo o conteúdo importante|Письмово, з усіма важливими пунктами|Письменно, со всеми важными пунктами|Yazılı olarak, tüm önemli maddelerle',
 'Nur mündlich, ohne Notiz|Chỉ nói miệng, không ghi lại|شفهيًا فقط دون تدوين|Solo de palabra, sin nota|Só de boca, sem registo|Лише усно, без записів|Только устно, без записей|Yalnızca sözlü, not almadan',
 'Durch einen Handschlag|Bằng cái bắt tay|بمصافحة|Con un apretón de manos|Com um aperto de mão|Рукостисканням|Рукопожатием|El sıkışarak',
 'Gar nicht|Không cần|لا حاجة لتوثيقه|De ninguna manera|De forma nenhuma|Ніяк|Никак|Hiç',
 'Das verlangt das Berufsbildungsgesetz (BBiG).|Luật đào tạo nghề (BBiG) yêu cầu điều này.|يفرض ذلك قانون التعليم المهني (BBiG).|Lo exige la ley de formación profesional (BBiG).|Exige-o a lei da formação profissional (BBiG).|Цього вимагає закон про профосвіту (BBiG).|Этого требует закон о профобразовании (BBiG).|Bunu meslek eğitimi yasası (BBiG) ister.')
w('WiSo1',
 'Wer ist bei der Berufsschule von der Arbeit freizustellen?|Doanh nghiệp phải cho ai nghỉ làm để đi học nghề?|من يجب إعفاؤه من العمل لحضور المدرسة المهنية؟|¿A quién hay que liberar del trabajo para ir a la escuela profesional?|Quem tem de ser dispensado para ir à escola profissional?|Кого треба звільняти від роботи для профшколи?|Кого нужно освобождать от работы для профшколы?|Meslek okulu için kime izin verilmelidir?',
 'Die Auszubildenden|Người học nghề|المتدربون|A los aprendices|Os aprendizes|Учнів на виробництві|Учеников на производстве|Çıraklara',
 'Nur die Filialleitung|Chỉ quản lý chi nhánh|مدير الفرع فقط|Solo a la dirección de la tienda|Só a chefia da loja|Лише керівника філії|Только руководителя филиала|Yalnızca şube müdürüne',
 'Niemand|Không ai cả|لا أحد|A nadie|Ninguém|Нікого|Никого|Hiç kimseye',
 'Nur Aushilfen|Chỉ nhân viên thời vụ|العمال المؤقتون فقط|Solo a los temporales|Só os temporários|Лише тимчасових працівників|Только временных работников|Yalnızca geçici elemanlara',
 'Der Betrieb muss für den Unterricht freistellen und weiter bezahlen.|Doanh nghiệp phải cho nghỉ đi học và vẫn trả lương.|على المؤسسة إعفاؤهم للدراسة مع دفع الأجر.|La empresa debe darles el tiempo y seguir pagando.|A empresa tem de os dispensar e continuar a pagar.|Підприємство звільняє на заняття і платить далі.|Предприятие освобождает на занятия и продолжает платить.|İşletme ders için izin verir ve ücreti öder.')
w('WiSo1',
 'Wer darf in die Jugend- und Auszubildendenvertretung wählen?|Ai được bầu đại diện thanh niên và học viên?|من يحق له انتخاب ممثلية الشباب والمتدربين؟|¿Quién vota a la representación de jóvenes y aprendices?|Quem vota na representação de jovens e aprendizes?|Хто обирає представництво молоді та учнів?|Кто выбирает представительство молодёжи и учеников?|Gençlik ve çırak temsilciliğini kim seçer?',
 'Jugendliche und Auszubildende des Betriebs|Thanh niên và học viên của doanh nghiệp|الشباب والمتدربون في المؤسسة|Los jóvenes y aprendices de la empresa|Os jovens e aprendizes da empresa|Молодь та учні підприємства|Молодёжь и ученики предприятия|İşletmedeki gençler ve çıraklar',
 'Die Kundschaft|Khách hàng|الزبائن|La clientela|Os clientes|Покупці|Покупатели|Müşteriler',
 'Nur die Geschäftsleitung|Chỉ ban giám đốc|الإدارة فقط|Solo la dirección|Apenas a gerência|Лише керівництво|Только руководство|Yalnızca yönetim',
 'Die Lieferanten|Nhà cung cấp|الموردون|Los proveedores|Os fornecedores|Постачальники|Поставщики|Tedarikçiler',
 'Sie vertritt die jungen Beschäftigten beim Betriebsrat.|Họ đại diện lao động trẻ trước hội đồng doanh nghiệp.|تمثّل العاملين الشباب أمام مجلس العمال.|Representa a los jóvenes ante el comité de empresa.|Representa os jovens junto da comissão de trabalhadores.|Вона представляє молодих перед радою підприємства.|Оно представляет молодых перед советом предприятия.|Genç çalışanları işyeri konseyinde temsil eder.')
