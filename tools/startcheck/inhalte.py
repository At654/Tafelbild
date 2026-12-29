# -*- coding: utf-8 -*-
"""Startcheck LF 3: eine Frage je Kann-Liste-Punkt. Sprachen in der Reihenfolge von LANGS, Teile mit | getrennt.
Bei Auswahlfragen ist die ERSTE Antwort richtig (im Test wird gemischt)."""
LANGS = ["vi", "ar", "tr", "uk", "es", "pt", "ru"]

# Kann-Liste: Nr -> (Bereich, Modul, [de, vi, ar, tr, uk, es, pt, ru])
K = {
 1:("kasse",1,"Kassengeräte und Scannerkasse|Thiết bị quầy thu ngân|أجهزة الصندوق|Kasa cihazları|Пристрої каси|Aparatos de caja|Equipamentos da caixa|Устройства кассы"),
 2:("kasse",1,"TSE und Belegpflicht|TSE và quy định in hóa đơn|TSE وإلزامية الإيصال|TSE ve fiş zorunluluğu|TSE і обов’язок видавати чек|TSE y obligación de ticket|TSE e obrigação do talão|TSE и обязанность выдавать чек"),
 3:("kasse",1,"Angaben auf dem Kassenbon|Thông tin trên hóa đơn|بيانات الإيصال|Fişteki bilgiler|Дані на чеку|Datos del ticket|Dados no talão|Данные в чеке"),
 4:("kasse",2,"Kasse vorbereiten|Chuẩn bị quầy thu ngân|تجهيز الصندوق|Kasayı hazırlamak|Підготовка каси|Preparar la caja|Preparar a caixa|Подготовка кассы"),
 5:("kasse",2,"Kassieren mit Bargeld|Thu tiền mặt|التحصيل نقدًا|Nakit tahsilat|Розрахунок готівкою|Cobrar en efectivo|Cobrar em dinheiro|Расчёт наличными"),
 6:("kasse",2,"Kundenorientiert an der Kasse|Phục vụ khách tại quầy|خدمة الزبون عند الصندوق|Kasada müşteri odaklılık|Клієнтоорієнтованість на касі|Atención al cliente en caja|Atendimento na caixa|Клиентоориентированность на кассе"),
 7:("kasse",2,"Kassieranweisungen|Quy định thu ngân|تعليمات الصندوق|Kasa talimatları|Правила для касира|Normas de caja|Regras da caixa|Инструкции кассира"),
 8:("zahlen",3,"Gründe für Barzahlung|Lý do trả tiền mặt|أسباب الدفع النقدي|Nakit ödeme nedenleri|Причини платити готівкою|Motivos para pagar en efectivo|Razões para pagar em dinheiro|Причины платить наличными"),
 9:("zahlen",3,"Geldscheine prüfen|Kiểm tra tiền giấy|فحص الأوراق النقدية|Banknot kontrolü|Перевірка банкнот|Comprobar billetes|Verificar notas|Проверка банкнот"),
 10:("zahlen",3,"Falschgeld-Verdacht|Nghi ngờ tiền giả|الاشتباه بنقود مزيفة|Sahte para şüphesi|Підозра на фальшиві гроші|Sospecha de billete falso|Suspeita de dinheiro falso|Подозрение на фальшивку"),
 11:("zahlen",4,"Ablauf Kartenzahlung|Quy trình trả bằng thẻ|خطوات الدفع بالبطاقة|Kartlı ödeme adımları|Порядок оплати карткою|Pasos del pago con tarjeta|Passos do pagamento com cartão|Порядок оплаты картой"),
 12:("zahlen",4,"Kontaktlos und Mobile Payment|Thanh toán không tiếp xúc và di động|الدفع اللاتلامسي وبالهاتف|Temassız ve mobil ödeme|Безконтактна й мобільна оплата|Pago sin contacto y móvil|Pagamento contactless e móvel|Бесконтактная и мобильная оплата"),
 13:("zahlen",4,"Vor- und Nachteile Zahlungsarten|Ưu và nhược điểm cách trả|مزايا وعيوب طرق الدفع|Ödeme türlerinin artı ve eksileri|Переваги й недоліки способів оплати|Ventajas e inconvenientes del pago|Vantagens e desvantagens do pagamento|Плюсы и минусы способов оплаты"),
 14:("zahlen",4,"Gutscheine, Kundenkarte, Daten|Phiếu quà, thẻ khách, dữ liệu|القسائم وبطاقة الزبون والبيانات|Hediye çeki, müşteri kartı, veriler|Подарункові картки, картка клієнта, дані|Vales, tarjeta de cliente, datos|Vales, cartão de cliente, dados|Купоны, карта клиента, данные"),
 15:("besonders",5,"Schwierige Situationen an der Kasse|Tình huống khó ở quầy|مواقف صعبة عند الصندوق|Kasada zor durumlar|Складні ситуації на касі|Situaciones difíciles en caja|Situações difíceis na caixa|Сложные ситуации на кассе"),
 16:("besonders",5,"Jugendschutz: Altersgrenzen|Bảo vệ thanh thiếu niên: độ tuổi|حماية الأحداث: حدود العمر|Gençleri koruma: yaş sınırları|Захист молоді: вікові межі|Protección de menores: edades|Proteção de menores: idades|Защита молодёжи: возраст"),
 17:("besonders",5,"Gesundheit am Kassenplatz|Sức khỏe tại quầy thu ngân|الصحة في مكان الصندوق|Kasada sağlık|Здоров’я на касовому місці|Salud en el puesto de caja|Saúde no posto de caixa|Здоровье на кассе"),
 18:("abrechnung",6,"Tageslosung und Tagesumsatz|Tiền mặt thu trong ngày và doanh thu|حصيلة اليوم والمبيعات|Günlük hasılat ve ciro|Денна виручка й оборот|Recaudación y ventas del día|Apuro e volume de vendas do dia|Дневная выручка и оборот"),
 19:("abrechnung",6,"Kassendifferenz berechnen|Tính chênh lệch quỹ|حساب فرق الصندوق|Kasa farkını hesaplamak|Обчислити різницю в касі|Calcular el descuadre|Calcular a diferença de caixa|Расчёт расхождения в кассе"),
 20:("abrechnung",6,"Ursachen für Kassendifferenzen|Nguyên nhân lệch quỹ|أسباب فرق الصندوق|Kasa farkının nedenleri|Причини різниці в касі|Causas del descuadre|Causas da diferença de caixa|Причины расхождения в кассе"),
 21:("recht",7,"Rechts- und Geschäftsfähigkeit|Năng lực pháp luật và hành vi|أهلية الوجوب وأهلية الأداء|Hak ve fiil ehliyeti|Правоздатність і дієздатність|Capacidad jurídica y de obrar|Capacidade jurídica e de exercício|Правоспособность и дееспособность"),
 22:("recht",7,"Minderjährige und Taschengeld|Trẻ vị thành niên và tiền tiêu vặt|القاصرون ومصروف الجيب|Reşit olmayanlar ve harçlık|Неповнолітні й кишенькові гроші|Menores y paga semanal|Menores e mesada|Несовершеннолетние и карманные деньги"),
 23:("recht",8,"Nichtig und anfechtbar|Vô hiệu và có thể bị hủy|باطل وقابل للإبطال|Geçersiz ve iptal edilebilir|Нікчемні й оспорювані правочини|Nulo y anulable|Nulo e anulável|Ничтожные и оспоримые сделки"),
 24:("recht",9,"Zustandekommen des Kaufvertrags|Hình thành hợp đồng mua bán|كيف ينشأ عقد البيع|Satış sözleşmesinin kurulması|Укладення договору купівлі|Formación del contrato de compraventa|Formação do contrato de compra|Заключение договора купли-продажи"),
 25:("recht",9,"Pflichten von Verkäufer und Käufer|Nghĩa vụ người bán và người mua|واجبات البائع والمشتري|Satıcı ve alıcının yükümlülükleri|Обов’язки продавця й покупця|Obligaciones de vendedor y comprador|Deveres do vendedor e do comprador|Обязанности продавца и покупателя"),
 26:("recht",10,"Besitz und Eigentum|Chiếm hữu và sở hữu|الحيازة والملكية|Zilyetlik ve mülkiyet|Володіння і власність|Posesión y propiedad|Posse e propriedade|Владение и собственность"),
 27:("grund",11,"Geld berechnen und runden|Tính tiền và làm tròn|حساب المبالغ والتقريب|Para hesaplama ve yuvarlama|Обчислення й округлення грошей|Calcular y redondear importes|Calcular e arredondar valores|Расчёт и округление сумм"),
 28:("grund",12,"Dreisatz|Quy tắc tam suất|قاعدة الثلاثة (التناسب)|Üçlü orantı|Потрійне правило|Regla de tres|Regra de três|Тройное правило"),
 29:("grund",13,"Prozentwert|Giá trị phần trăm|القيمة المئوية|Yüzde değeri|Відсоткове значення|Valor porcentual|Valor percentual|Процентное значение"),
 30:("grund",14,"Veränderung in Prozent|Thay đổi theo phần trăm|التغيّر بالنسبة المئوية|Yüzde değişim|Зміна у відсотках|Variación en porcentaje|Variação em percentagem|Изменение в процентах"),
 31:("grund",14,"Grundwert und alter Preis|Giá trị gốc và giá cũ|القيمة الأساسية والسعر القديم|Ana değer ve eski fiyat|Базове значення і стара ціна|Valor base y precio anterior|Valor base e preço antigo|Базовое значение и старая цена"),
 32:("pruef",15,"Rabatt, Skonto, Umsatzsteuer|Giảm giá, chiết khấu, thuế GTGT|الخصم والحسم النقدي وضريبة المبيعات|İndirim, peşin indirimi, KDV|Знижка, сконто, ПДВ|Descuento, pronto pago, IVA|Desconto, pronto pagamento, IVA|Скидка, сконто, НДС"),
 33:("pruef",16,"Durchschnitt|Trung bình|المتوسط|Ortalama|Середнє значення|Promedio|Média|Среднее значение"),
 34:("pruef",17,"Kosten verteilen|Phân chia chi phí|توزيع التكاليف|Maliyet dağıtımı|Розподіл витрат|Repartir costes|Repartir custos|Распределение затрат"),
}

BEREICHE = {
 "grund":"Rechnen: Grundlagen|Tính toán: cơ bản|الحساب: الأساسيات|Hesap: temeller|Обчислення: основи|Cálculo: bases|Cálculo: bases|Расчёты: основы",
 "pruef":"Rechnen: Prüfungsaufgaben|Tính toán: bài thi|الحساب: مسائل الامتحان|Hesap: sınav soruları|Обчислення: екзаменаційні задачі|Cálculo: de examen|Cálculo: de exame|Расчёты: экзаменационные",
 "abrechnung":"Kassenabrechnung|Kết toán quỹ|تسوية الصندوق|Kasa hesabı|Касовий звіт|Arqueo de caja|Fecho de caixa|Отчёт по кассе",
 "kasse":"Kasse und Kassieren|Quầy và thu tiền|الصندوق والتحصيل|Kasa ve tahsilat|Каса і розрахунок|Caja y cobro|Caixa e cobrança|Касса и расчёт",
 "zahlen":"Bargeld und Zahlungsarten|Tiền mặt và cách trả|النقد وطرق الدفع|Nakit ve ödeme türleri|Готівка і способи оплати|Efectivo y formas de pago|Dinheiro e formas de pagamento|Наличные и способы оплаты",
 "besonders":"Besondere Situationen|Tình huống đặc biệt|مواقف خاصة|Özel durumlar|Особливі ситуації|Situaciones especiales|Situações especiais|Особые ситуации",
 "recht":"Recht und Kaufvertrag|Luật và hợp đồng mua bán|القانون وعقد البيع|Hukuk ve satış sözleşmesi|Право і договір купівлі|Derecho y compraventa|Direito e contrato de compra|Право и договор купли-продажи",
}
