/* Sprachhilfe für rein deutsche Live-Einstiege (nur Handy-Ansicht): Deutsch bleibt stehen, darunter die Übersetzung.
   Davor muss stehen: window.EL_UEB={L:["vi",…],t:{"deutscher Text":["…",…]}}
   Erzeugt mit tools/einstieg-sprache/e.js. Ohne Eintrag bleibt ein Text nur deutsch. */
(function(){
  if(window.__elUeb||!window.EL_UEB||!/[?&]s=[A-Za-z0-9]/.test(location.search))return;window.__elUeb=1;
  var U=window.EL_UEB,L=U.L,T=U.t;
  var NM={vi:'Tiếng Việt',ar:'العربية',tr:'Türkçe',uk:'Українська',es:'Español',pt:'Português',ru:'Русский'};
  /* Bedientexte der Einstiege: [vi, ar, tr, uk, es, pt, ru] */
  var UI={
"Grafiken · M{n}":["Biểu đồ · M{n}","الرسوم · M{n}","Grafikler · M{n}","Графіки · M{n}","Gráficos · M{n}","Gráficos · M{n}","Графики · M{n}"],
"Nur 10 Sekunden sichtbar":["Chỉ hiện 10 giây","يظهر 10 ثوانٍ فقط","Yalnız 10 saniye görünür","Видно лише 10 секунд","Visible solo 10 segundos","Visível só 10 segundos","Видно только 10 секунд"],
"gut hinschauen!":["nhìn kỹ!","انظر جيدًا!","iyi bak!","дивись уважно!","¡mira bien!","olha bem!","смотрите внимательно!"],
"Nur 10 Sekunden sichtbar – gut hinschauen!":["Chỉ hiện 10 giây – nhìn kỹ!","يظهر 10 ثوانٍ فقط – انظر جيدًا!","Yalnız 10 saniye görünür – iyi bak!","Видно лише 10 секунд – дивись уважно!","Visible solo 10 segundos: ¡mira bien!","Visível só 10 segundos – olha bem!","Видно только 10 секунд – смотрите внимательно!"],
"{n} Kunden":["{n} khách","{n} زبون","{n} müşteri","{n} клієнтів","{n} clientes","{n} clientes","{n} покупателей"],
"Team Bus":["Đội Xe buýt","فريق الحافلة","Otobüs takımı","Команда «Автобус»","Equipo bus","Equipa autocarro","Команда «Автобус»"],
"Team Umsatz":["Đội Doanh thu","فريق المبيعات","Ciro takımı","Команда «Оборот»","Equipo ventas","Equipa vendas","Команда «Оборот»"],
"Team je Kunde":["Đội Theo khách","فريق لكل زبون","Müşteri başı takımı","Команда «На клієнта»","Equipo por cliente","Equipa por cliente","Команда «На покупателя»"],
"WiSo · M{n}":["WiSo · M{n}","WiSo · M{n}","WiSo · M{n}","WiSo · M{n}","WiSo · M{n}","WiSo · M{n}","WiSo · M{n}"],
"{n} Minuten":["{n} phút","{n} دقيقة","{n} dakika","{n} хвилин","{n} minutos","{n} minutos","{n} минут"],
"{n} Werktage":["{n} ngày làm việc","{n} يوم عمل","{n} iş günü","{n} робочих днів","{n} días laborables","{n} dias úteis","{n} рабочих дней"],
"{n} Wochen":["{n} tuần","{n} أسابيع","{n} hafta","{n} тижнів","{n} semanas","{n} semanas","{n} недель"],
"{n} Jahre":["{n} năm","{n} سنوات","{n} yıl","{n} років","{n} años","{n} anos","{n} лет"],
"{n} Mitglieder":["{n} thành viên","{n} أعضاء","{n} üye","{n} членів","{n} miembros","{n} membros","{n} членов"],
"{n} Ja-Stimmen":["{n} phiếu thuận","{n} صوت «نعم»","{n} evet oyu","{n} голосів «за»","{n} votos a favor","{n} votos «sim»","{n} голосов «за»"],
"Team A":["Đội A","الفريق A","A takımı","Команда A","Equipo A","Equipa A","Команда A"],
"einzelne Tüte":["gói lẻ","كيس مفرد","tek paket","одна пачка","bolsa suelta","pacote avulso","одна пачка"],
"6er-Pack":["gói 6","عبوة 6","6'lı paket","набір 6 шт.","pack de 6","pack de 6","набор 6 шт."],
"0 Sek.":["0 giây","0 ث","0 sn","0 с","0 s","0 s","0 с"],
"Team Rentabilität":["Đội tỷ suất sinh lời","فريق العائد","Rantabilite takımı","Команда «Рентабельність»","Equipo Rentabilidad","Equipa Rentabilidade","Команда «Рентабельность»"],
"Gewinn":["Lãi","الربح","Kâr","Прибуток","Beneficio","Lucro","Прибыль"],
"eingesetztes Kapital":["vốn bỏ ra","رأس المال المستثمر","yatırılan sermaye","вкладений капітал","capital invertido","capital investido","вложенный капитал"],
"Leistungen (Umsatz)":["doanh thu","الإيرادات (المبيعات)","gelir (ciro)","виручка (оборот)","ingresos (ventas)","receitas (vendas)","выручка (оборот)"],
"Kosten":["chi phí","التكاليف","giderler","витрати","costes","custos","расходы"],
"Team Flasche 1":["Đội chai 1","فريق الزجاجة 1","1. şişe takımı","Команда «Пляшка 1»","Equipo botella 1","Equipa garrafa 1","Команда «Бутылка 1»"],
"Team Flasche 2":["Đội chai 2","فريق الزجاجة 2","2. şişe takımı","Команда «Пляшка 2»","Equipo botella 2","Equipa garrafa 2","Команда «Бутылка 2»"],
"Team Nord":["Đội Bắc","فريق الشمال","Kuzey takımı","Команда «Північ»","Equipo Norte","Equipa Norte","Команда «Север»"],
"Stichtag":["Ngày chốt","تاريخ الجرد","Sayım günü","Дата","Fecha","Data","Дата"],
"Bestand Saugroboter SR01":["Tồn robot hút bụi SR01","مخزون المكنسة الروبوتية SR01","SR01 robot süpürge stoku","Запас роботів-пилососів SR01","Stock robot aspirador SR01","Stock robô aspirador SR01","Запас роботов-пылесосов SR01"],
"Monat":["Tháng","الشهر","Ay","Місяць","Mes","Mês","Месяц"],
"Jan":["Th1","يناير","Oca","Січ","Ene","Jan","Янв"],
"Feb":["Th2","فبراير","Şub","Лют","Feb","Fev","Фев"],
"Mrz":["Th3","مارس","Mar","Бер","Mar","Mar","Мар"],
"Apr":["Th4","أبريل","Nis","Кві","Abr","Abr","Апр"],
"Mai":["Th5","مايو","May","Тра","May","Mai","Май"],
"Jun":["Th6","يونيو","Haz","Чер","Jun","Jun","Июн"],
"Jul":["Th7","يوليو","Tem","Лип","Jul","Jul","Июл"],
"Aug":["Th8","أغسطس","Ağu","Сер","Ago","Ago","Авг"],
"Sep":["Th9","سبتمبر","Eyl","Вер","Sep","Set","Сен"],
"Okt":["Th10","أكتوبر","Eki","Жов","Oct","Out","Окт"],
"Nov":["Th11","نوفمبر","Kas","Лис","Nov","Nov","Ноя"],
"Dez":["Th12","ديسمبر","Ara","Гру","Dic","Dez","Дек"],
"{n} von {m} Prüfungen":["{n} trên {m} đề thi","{n} من {m} امتحانًا","{m} sınavdan {n}","{n} з {m} іспитів","{n} de {m} exámenes","{n} de {m} exames","{n} из {m} экзаменов"],
"antippen":["chạm vào","المس","dokun","торкнись","toca","toca","нажми"],
"Lieferschein Nr. {n}":["Phiếu giao hàng số {n}","إشعار التسليم رقم {n}","{n} no'lu irsaliye","Накладна № {n}","Albarán n.º {n}","Guia de remessa n.º {n}","Накладная № {n}"],
"{n} Tage nach Lieferung":["{n} ngày sau khi giao","{n} يومًا بعد التسليم","teslimattan {n} gün sonra","{n} днів після поставки","{n} días tras la entrega","{n} dias após a entrega","{n} дней после поставки"],
"{n} Tage ab Entdeckung":["{n} ngày từ khi phát hiện","{n} يومًا من الاكتشاف","fark edilmesinden itibaren {n} gün","{n} днів від виявлення","{n} días desde que se detecta","{n} dias desde a descoberta","{n} дней с обнаружения"],
"{n} Monate":["{n} tháng","{n} شهرًا","{n} ay","{n} місяців","{n} meses","{n} meses","{n} месяцев"],
"{n} Paar":["{n} đôi","{n} زوجًا","{n} çift","{n} пар","{n} pares","{n} pares","{n} пар"],
"⏱ {n} min":["⏱ {n} phút","⏱ {n} دقيقة","⏱ {n} dk","⏱ {n} хв","⏱ {n} min","⏱ {n} min","⏱ {n} мин"],
"Kassenbericht Kasse 2, 19.10.":["Báo cáo quỹ quầy 2, ngày 19.10.","تقرير الصندوق 2 بتاريخ 19.10.","Kasa raporu, kasa 2, 19.10.","Касовий звіт, каса 2, 19.10.","Informe de caja 2, 19.10.","Relatório de caixa 2, 19.10.","Кассовый отчёт, касса 2, 19.10."],
"Betrag":["Số tiền","المبلغ","Tutar","Сума","Importe","Valor","Сумма"],
"Kassenbestand abends (gezählt)":["Tiền trong quỹ buổi tối (đã đếm)","رصيد الصندوق مساءً (معدود)","Akşam kasa mevcudu (sayılan)","Залишок у касі ввечері (пораховано)","Saldo de caja por la noche (contado)","Saldo de caixa à noite (contado)","Остаток в кассе вечером (посчитано)"],
"Abschöpfung mittags (in den Tresor)":["Rút bớt buổi trưa (cho vào két)","سحب الظهيرة (إلى الخزنة)","Öğlen ara çekim (kasa dairesine)","Вилучення вдень (у сейф)","Retirada al mediodía (a la caja fuerte)","Sangria ao meio-dia (para o cofre)","Изъятие днём (в сейф)"],
"Wechselgeld morgens":["Tiền lẻ đầu ca buổi sáng","الفكة صباحًا","Sabahki bozuk para","Розмінні зранку","Cambio de la mañana","Fundo de caixa da manhã","Размен утром"],
"Team Kilo":["Đội Kilô","فريق الكيلو","Kilo takımı","Команда «Кіло»","Equipo Kilo","Equipa Quilo","Команда «Кило»"],
"Ware":["Hàng","السلعة","Ürün","Товар","Artículo","Artigo","Товар"],
"Preis":["Giá","السعر","Fiyat","Ціна","Precio","Preço","Цена"],
"Menge":["Lượng","الكمية","Miktar","Кількість","Cantidad","Quantidade","Количество"],
"Gouda":["Phô mai Gouda","جبنة غودا","Gouda peyniri","Сир гауда","Queso gouda","Queijo gouda","Сыр гауда"],
"Team Sneaker":["Đội Giày","فريق الحذاء","Sneaker takımı","Команда «Кросівки»","Equipo Zapatillas","Equipa Ténis","Команда «Кроссовки»"],
"Artikel":["Mặt hàng","الصنف","Ürün","Артикул","Artículo","Artigo","Артикул"],
"vorher":["trước","قبل","önce","було","antes","antes","было"],
"jetzt":["nay","الآن","şimdi","тепер","ahora","agora","стало"],
"Uhrzeit":["Giờ","الوقت","Saat","Час","Hora","Hora","Время"],
"{a}–{b} Uhr":["{a}–{b} giờ","{a}–{b}","Saat {a}–{b}","{a}–{b} год","{a}–{b} h","{a}–{b} h","{a}–{b} ч"],
"Team Obst & Gemüse":["Đội Rau quả","فريق الفواكه والخضار","Meyve-sebze takımı","Команда «Фрукти й овочі»","Equipo Fruta y verdura","Equipa Fruta e legumes","Команда «Фрукты и овощи»"],
"Abteilung":["Bộ phận","القسم","Bölüm","Відділ","Sección","Secção","Отдел"],
"Personen":["Số người","الأشخاص","Kişi","Особи","Personas","Pessoas","Люди"],
"Lager":["Kho","المخزن","Depo","Склад","Almacén","Armazém","Склад"],
"Filiale":["Chi nhánh","الفرع","Şube","Філія","Filial","Filial","Филиал"],
"Fläche":["Diện tích","المساحة","Alan","Площа","Superficie","Área","Площадь"],
"Bruttoumsatz":["Doanh thu gồm thuế","المبيعات الإجمالية","Brüt ciro","Брутто-оборот","Facturación bruta","Vendas brutas","Оборот брутто"],
"Steuersatz":["Thuế suất","معدل الضريبة","Vergi oranı","Ставка податку","Tipo de IVA","Taxa de IVA","Ставка налога"],
"Kunden":["Khách","الزبائن","Müşteri","Покупці","Clientes","Clientes","Покупатели"],
"Kasse":["Quầy thu ngân","الصندوق","Kasa","Каса","Caja","Caixa","Касса"],
"Obst & Gemüse":["Rau quả","الفواكه والخضار","Meyve-sebze","Фрукти й овочі","Fruta y verdura","Fruta e legumes","Фрукты и овощи"],
"Euer Rechenweg: {t}":["Cách tính của các bạn: {t}","طريقتكم في الحساب: {t}","Hesap yolunuz: {t}","Ваш спосіб обчислення: {t}","Vuestro cálculo: {t}","O vosso cálculo: {t}","Ваш способ расчёта: {t}"],
"Kilo":["Kilô","كيلو","Kilo","Кіло","Kilo","Quilo","Кило"],
"Gleich geht’s los":["Sắp bắt đầu","سنبدأ حالًا","Birazdan başlıyoruz","Зараз почнемо","Enseguida empezamos","Já vamos começar","Сейчас начнём"],
"Warte, bis die Lehrkraft startet.":["Hãy đợi giáo viên bắt đầu.","انتظر حتى يبدأ المعلم.","Öğretmen başlatana kadar bekle.","Зачекай, поки вчитель почне.","Espera a que empiece el profesor.","Espera até o professor começar.","Подожди, пока учитель начнёт."],
"Antwort ist angekommen. Schau zur Tafel!":["Đã nhận câu trả lời. Hãy nhìn lên bảng!","وصلت الإجابة. انظر إلى السبورة!","Cevap ulaştı. Tahtaya bak!","Відповідь отримано. Дивись на дошку!","Respuesta recibida. ¡Mira la pizarra!","Resposta recebida. Olha para o quadro!","Ответ получен. Смотри на доску!"],
"Auflösung:":["Đáp án:","الحل:","Çözüm:","Розв’язок:","Solución:","Solução:","Решение:"],
"Runde {a} von {b}":["Vòng {a}/{b}","الجولة {a} من {b}","Tur {a} / {b}","Раунд {a} з {b}","Ronda {a} de {b}","Ronda {a} de {b}","Раунд {a} из {b}"],
"Abschicken":["Gửi đi","إرسال","Gönder","Відправити","Enviar","Enviar","Отправить"],
"Senden":["Gửi","إرسال","Gönder","Надіслати","Enviar","Enviar","Отправить"],
"Senden (bis zu 3 Begriffe)":["Gửi (tối đa 3 từ)","إرسال (حتى 3 مصطلحات)","Gönder (en fazla 3 kavram)","Надіслати (до 3 понять)","Enviar (hasta 3 conceptos)","Enviar (até 3 conceitos)","Отправить (до 3 понятий)"],
"ein bis drei Wörter":["một đến ba từ","من كلمة إلى ثلاث","bir ila üç kelime","від одного до трьох слів","de una a tres palabras","uma a três palavras","от одного до трёх слов"],
"Fertig – senden":["Xong – gửi","انتهيت – إرسال","Bitti – gönder","Готово – надіслати","Listo – enviar","Pronto – enviar","Готово – отправить"],
"Abweichungen senden":["Gửi các sai lệch","إرسال الفروقات","Farkları gönder","Надіслати відхилення","Enviar diferencias","Enviar diferenças","Отправить расхождения"],
"Linie setzen":["Đặt đường kẻ","ضع الخط","Çizgiyi koy","Провести лінію","Colocar la línea","Colocar a linha","Провести линию"],
"Tag abschicken":["Gửi ngày","إرسال اليوم","Günü gönder","Відправити день","Enviar el día","Enviar o dia","Отправить день"],
"Ergebnis senden":["Gửi kết quả","إرسال النتيجة","Sonucu gönder","Надіслати результат","Enviar resultado","Enviar resultado","Отправить результат"],
"Euer Rechenweg:":["Cách tính của các bạn:","طريقة حسابكم:","Hesap yolunuz:","Ваш хід обчислення:","Vuestro cálculo:","O vosso cálculo:","Ваш ход вычислений:"],
"Reihenfolge senden":["Gửi thứ tự","إرسال الترتيب","Sıralamayı gönder","Надіслати порядок","Enviar el orden","Enviar a ordem","Отправить порядок"],
"Tippe in der Reihenfolge: zuerst „{x}“.":["Chạm theo thứ tự: đầu tiên là “{x}”.","اضغط بالترتيب: أولًا «{x}».","Sırayla dokun: önce „{x}“.","Торкайся по порядку: спочатку «{x}».","Toca en orden: primero «{x}».","Toca por ordem: primeiro «{x}».","Нажимай по порядку: сначала «{x}»."],
"↑ steigt":["↑ tăng","↑ يرتفع","↑ artar","↑ зростає","↑ sube","↑ sobe","↑ растёт"],
"↓ sinkt":["↓ giảm","↓ ينخفض","↓ azalır","↓ спадає","↓ baja","↓ desce","↓ падает"],
"Kette senden":["Gửi chuỗi","إرسال السلسلة","Zinciri gönder","Надіслати ланцюжок","Enviar la cadena","Enviar a cadeia","Отправить цепочку"],
"Verdacht abschicken":["Gửi nghi vấn","إرسال الاشتباه","Şüpheyi gönder","Надіслати підозру","Enviar la sospecha","Enviar a suspeita","Отправить подозрение"],
"Noch {n} offen":["Còn {n}","بقي {n}","{n} kaldı","Ще залишилось: {n}","Faltan {n}","Faltam {n}","Осталось: {n}"],
"Zuordnung senden":["Gửi phần ghép","إرسال التوزيع","Eşleştirmeyi gönder","Надіслати зіставлення","Enviar la asignación","Enviar a associação","Отправить распределение"],
"Lehrbuch S. {p}":["Sách giáo khoa tr. {p}","الكتاب المدرسي ص {p}","Ders kitabı s. {p}","Підручник, с. {p}","Libro, pág. {p}","Manual, pág. {p}","Учебник, стр. {p}"],
"verbunden":["đã kết nối","متصل","bağlandı","з’єднано","conectado","ligado","подключено"],
"keine Verbindung":["không có kết nối","لا يوجد اتصال","bağlantı yok","немає з’єднання","sin conexión","sem ligação","нет соединения"],
"verbinde …":["đang kết nối …","جارٍ الاتصال …","bağlanıyor …","з’єднання …","conectando …","a ligar …","подключение …"],
"{n} markiert":["Đã chọn {n}","تم تحديد {n}","{n} işaretlendi","Позначено: {n}","{n} marcadas","{n} marcadas","Отмечено: {n}"],
"📖 Lehrbuch S. {p}":["📖 Sách giáo khoa tr. {p}","📖 الكتاب المدرسي ص {p}","📖 Ders kitabı s. {p}","📖 Підручник, с. {p}","📖 Libro, pág. {p}","📖 Manual, pág. {p}","📖 Учебник, стр. {p}"],
"{a} von {b} Textfragen richtig":["Đúng {a}/{b} câu hỏi bài đọc","{a} من {b} من أسئلة النص صحيحة","{b} metin sorusundan {a} doğru","Правильно {a} з {b} запитань до тексту","{a} de {b} preguntas del texto correctas","{a} de {b} perguntas do texto certas","Правильно {a} из {b} вопросов по тексту"],
"Lies die Stellen, die du verpasst hast, noch einmal.":["Hãy đọc lại những chỗ bạn bỏ sót.","اقرأ المواضع التي فاتتك مرة أخرى.","Kaçırdığın yerleri bir daha oku.","Перечитай місця, які ти пропустив.","Vuelve a leer las partes que has fallado.","Lê outra vez as partes que falhaste.","Перечитай места, которые ты пропустил."],
"Stark! Weiter mit den Aufgaben im Arbeitsblatt.":["Tuyệt! Làm tiếp bài trong phiếu bài tập.","ممتاز! تابع مع مهام ورقة العمل.","Harika! Çalışma kâğıdındaki görevlere devam.","Чудово! Далі – завдання в робочому аркуші.","¡Genial! Seguid con las tareas de la ficha.","Excelente! Continuem com as tarefas da ficha.","Отлично! Дальше задания в рабочем листе."]
  };
  var lang='de';try{var x=localStorage.getItem('st_lang');if(L.indexOf(x)>=0)lang=x;}catch(e){}

  var st=document.createElement('style');
  st.textContent='.el-wahl{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;padding:8px;background:#fff}'+
    '.el-wahl button{padding:8px 12px;min-height:40px;font:600 14px system-ui,sans-serif;border:2px solid #1F4E79;border-radius:20px;background:#fff;color:#1F4E79;cursor:pointer}'+
    '.el-wahl button[aria-pressed="true"]{background:#1F4E79;color:#fff}'+
    '.eltr{display:block;font-weight:normal;font-style:normal;font-size:max(.8em,15px);line-height:1.4;color:#7a3d00;margin-top:2px;text-transform:none;letter-spacing:normal}'+
    '.wd,.tag{min-width:0;overflow-wrap:anywhere;padding-left:1px;padding-right:1px}.wd .eltr,.tag .eltr{font-size:11px}'+
    'button .eltr{color:inherit;opacity:.9}';
  document.head.appendChild(st);

  var nav=document.createElement('nav');nav.className='el-wahl';nav.setAttribute('aria-label','Sprache');
  ['de'].concat(L).forEach(function(l){var b=document.createElement('button');b.type='button';b.lang=l;b.setAttribute('data-l',l);b.textContent=l==='de'?'Deutsch':NM[l];
    b.addEventListener('click',function(){lang=l;try{localStorage.setItem('st_lang',l);}catch(e){}alles();});nav.appendChild(b);});
  document.body.insertBefore(nav,document.body.firstChild);

  function norm(s){return String(s).replace(/\s+/g,' ').trim();}
  var fehlt=window.__elFehlt={},muster=[];
  Object.keys(UI).forEach(function(k){if(k.indexOf('{')<0)return;var n=[];
    var re=k.replace(/[.*+?^$()|[\]\\]/g,'\\$&').replace(/\{(\w+)\}/g,function(_,v){n.push(v);return v==='n'?'(\\d[\\d.,]*)':'(.+?)';});
    muster.push({re:new RegExp('^'+re+'$'),n:n,v:UI[k]});});
  function such(de,i){
    if(T[de])return T[de][i];
    if(UI[de])return UI[de][i];
    var m,j;
    for(j=0;j<muster.length;j++)if((m=muster[j].re.exec(de))){var s=muster[j].v[i];muster[j].n.forEach(function(v,k){s=s.split('{'+v+'}').join(such(m[k+1],i)||m[k+1]);});return s;}
    if((m=/^(Auflösung:) (.+)$/.exec(de))){var a=such(m[2],i);return a?UI[m[1]][i]+' '+a:null;}
    if((m=/^(\d+\. |[✓✗◐●○] )(.+)$/.exec(de))){var b=such(m[2],i);return b?m[1]+b:null;}
    if((m=/^(.+?) (→|↑|↓|–) ?(.*)$/.exec(de))){var c=such(m[1],i),d=m[3]?such(m[3],i):'';if(c&&d!=null)return c+' '+m[2]+(m[3]?' '+(d||m[3]):'');}
    if(/[A-Za-zÄÖÜäöü]{3}/.test(de))fehlt[de]=1;
    return null;
  }
  var INLINE=/^(B|I|U|EM|STRONG|BR|SUP|SUB|SMALL|ABBR)$/;
  function eigen(el){var c=el.cloneNode(true),w=c.querySelectorAll('.eltr');for(var k=0;k<w.length;k++)w[k].parentNode.removeChild(w[k]);return norm(c.textContent);}
  function span(txt){var s=document.createElement('span');s.className='eltr';s.lang=lang;s.dir=lang==='ar'?'rtl':'ltr';s.textContent=txt;return s;}
  var app=document.getElementById('app')||document.body,obs;
  function gehe(el,i){
    if(el.namespaceURI!=='http://www.w3.org/1999/xhtml'||/^(SCRIPT|STYLE|INPUT|TEXTAREA|SELECT)$/.test(el.tagName)||el.classList.contains('eltr')||el===nav)return;
    var kids=[].slice.call(el.children),text=[].filter.call(el.childNodes,function(n){return n.nodeType===3&&/\S/.test(n.nodeValue);});
    if(text.length&&kids.every(function(k){return INLINE.test(k.tagName)||k.classList.contains('eltr');})){
      var t=such(eigen(el),i);if(t)el.appendChild(span(t));return;}
    text.forEach(function(n){var t=such(norm(n.nodeValue),i);if(t)el.insertBefore(span(t),n.nextSibling);});
    kids.forEach(function(k){gehe(k,i);});
  }
  function alles(){
    if(obs)obs.disconnect();
    [].forEach.call(nav.children,function(b){b.setAttribute('aria-pressed',b.getAttribute('data-l')===lang?'true':'false');});
    window.LANG=lang;
    [].forEach.call(document.querySelectorAll('.eltr'),function(s){s.parentNode.removeChild(s);});
    if(lang!=='de')gehe(app,L.indexOf(lang));
    if(obs)obs.observe(app,{childList:true,subtree:true,characterData:true});
  }
  obs=new MutationObserver(function(){alles();});
  alles();
  window.__elAlles=alles;
})();
