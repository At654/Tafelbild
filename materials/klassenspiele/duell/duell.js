/* Möwen-Duell: Quiz zu zweit, abwechselnd, jederzeit von zu Hause.
   6 Runden mit je 3 Fragen. Wer dran ist, wählt eines von 3 Themen; beide bekommen dieselben Fragen.
   Duelle mit Freunden liegen in Supabase (supabase.sql). Das Duell gegen Käpt'n Möwe läuft nur auf dem Gerät. */
(function(){
'use strict';
const SB='https://ujbeugydrnmgawdubmts.supabase.co', KEY='sb_publishable_GVxSlGG1oK5aZL2A18goWw_eHBh526H';
const F=window.DUELL_FRAGEN, ZEIT=60, RUNDEN=6, BOT="Käpt'n Möwe";
if(window.PKK)window.PKK.nurSieger();
const KLASSEN=['V26/1','V26/2','V26/4'];
const L=['de','vi','ar','es','pt','uk','ru','tr'];
const LN={de:'Nur Deutsch',vi:'Tiếng Việt',ar:'العربية',es:'Español',pt:'Português',uk:'Українська',ru:'Русский',tr:'Türkçe'};
/* Texte in der Reihenfolge von L */
const W={
 unter:['Quiz zu zweit – fordere jemanden heraus!','Đố vui hai người – hãy thách đấu ai đó!','مسابقة لشخصين – تحدَّ شخصًا!','Concurso para dos: ¡reta a alguien!','Quiz a dois – desafia alguém!','Вікторина на двох – кинь комусь виклик!','Викторина на двоих – брось кому-нибудь вызов!','İki kişilik bilgi yarışması – birine meydan oku!'],
 name:['Dein Spitzname (kein Nachname)','Biệt danh của bạn (không ghi họ)','اسمك المستعار (بدون اسم العائلة)','Tu apodo (sin apellido)','A tua alcunha (sem apelido)','Твоє прізвисько (без прізвища)','Твой ник (без фамилии)','Takma adın (soyadı yazma)'],
 sprache:['Übersetzung','Bản dịch','الترجمة','Traducción','Tradução','Переклад','Перевод','Çeviri'],
 themen:['Themen für das Duell','Chủ đề cho trận đấu','مواضيع التحدي','Temas del duelo','Temas do duelo','Теми дуелі','Темы дуэли','Düello konuları'],
 freund:['Freund oder Freundin herausfordern','Thách đấu bạn bè','تحدَّ صديقًا','Retar a un amigo','Desafiar um amigo','Кинути виклик другові','Вызвать друга','Arkadaşına meydan oku'],
 moewe:['Üben gegen Käpt\'n Möwe','Luyện tập với Thuyền trưởng Hải Âu','تدرّب ضد الكابتن نورس','Practicar contra el Capitán Gaviota','Treinar contra o Capitão Gaivota','Тренуватися з Капітаном Чайкою','Тренировка с Капитаном Чайкой','Kaptan Martı ile alıştırma'],
 code:['Du hast einen Code? Hier eingeben','Bạn có mã? Nhập vào đây','لديك رمز؟ أدخله هنا','¿Tienes un código? Escríbelo aquí','Tens um código? Escreve aqui','Маєш код? Введи тут','Есть код? Введи здесь','Kodun var mı? Buraya yaz'],
 mit:['Mitspielen','Tham gia','انضم','Unirme','Entrar','Приєднатися','Присоединиться','Katıl'],
 meine:['Meine Duelle','Các trận đấu của tôi','تحدياتي','Mis duelos','Os meus duelos','Мої дуелі','Мои дуэли','Düellolarım'],
 einladung:['{n} fordert dich heraus!','{n} thách đấu bạn!','{n} يتحداك!','¡{n} te reta!','{n} desafia-te!','{n} кидає тобі виклик!','{n} бросает тебе вызов!','{n} sana meydan okuyor!'],
 schicke:['Schicke diesen Link an deine Gegnerin oder deinen Gegner:','Gửi đường link này cho đối thủ của bạn:','أرسل هذا الرابط إلى خصمك:','Envía este enlace a tu rival:','Envia este link ao teu adversário:','Надішли це посилання супернику:','Отправь эту ссылку сопернику:','Bu bağlantıyı rakibine gönder:'],
 teilen:['Link teilen','Chia sẻ link','شارك الرابط','Compartir enlace','Partilhar link','Поділитися посиланням','Поделиться ссылкой','Bağlantıyı paylaş'],
 kopiert:['Link kopiert ✓','Đã sao chép ✓','تم النسخ ✓','Enlace copiado ✓','Link copiado ✓','Скопійовано ✓','Скопировано ✓','Kopyalandı ✓'],
 offen:['noch offen','đang chờ','بانتظار','pendiente','em falta','очікується','ожидается','bekleniyor'],
 waehle:['Wähle ein Thema','Chọn một chủ đề','اختر موضوعًا','Elige un tema','Escolhe um tema','Обери тему','Выбери тему','Bir konu seç'],
 los:['Du bist dran: Los!','Đến lượt bạn: Bắt đầu!','دورك: هيا!','Te toca: ¡vamos!','É a tua vez: vamos!','Твій хід: вперед!','Твой ход: вперёд!','Sıra sende: başla!'],
 warte:['{n} ist dran. Schau später wieder rein!','Đến lượt {n}. Hãy quay lại sau!','دور {n}. عُد لاحقًا!','Le toca a {n}. ¡Vuelve luego!','É a vez de {n}. Volta mais tarde!','Хід {n}. Зайди пізніше!','Ход {n}. Загляни позже!','Sıra {n} kişisinde. Sonra tekrar bak!'],
 erinnern:['Erinnerung senden','Gửi lời nhắc','أرسل تذكيرًا','Enviar recordatorio','Enviar lembrete','Надіслати нагадування','Отправить напоминание','Hatırlatma gönder'],
 dudran:['Du bist dran in unserem Möwen-Duell!','Đến lượt bạn trong trận đấu!','دورك في تحدينا!','¡Te toca en nuestro duelo!','É a tua vez no nosso duelo!','Твій хід у нашій дуелі!','Твой ход в нашей дуэли!','Düellomuzda sıra sende!'],
 weiter:['Weiter','Tiếp','التالي','Seguir','Continuar','Далі','Дальше','Devam'],
 richtig:['Richtig','Đúng','صحيح','Verdadero','Verdadeiro','Правильно','Верно','Doğru'],
 falsch:['Falsch','Sai','خطأ','Falso','Falso','Неправильно','Неверно','Yanlış'],
 zeit:['Zeit ist um!','Hết giờ!','انتهى الوقت!','¡Se acabó el tiempo!','O tempo acabou!','Час вийшов!','Время вышло!','Süre doldu!'],
 gewonnen:['Du hast gewonnen! 🏆','Bạn đã thắng! 🏆','لقد فزت! 🏆','¡Has ganado! 🏆','Ganhaste! 🏆','Ти переміг! 🏆','Ты победил! 🏆','Kazandın! 🏆'],
 verloren:['{n} hat gewonnen.','{n} đã thắng.','فاز {n}.','Ha ganado {n}.','{n} ganhou.','Переміг(ла) {n}.','Победил(а) {n}.','{n} kazandı.'],
 remis:['Unentschieden! 🤝','Hòa! 🤝','تعادل! 🤝','¡Empate! 🤝','Empate! 🤝','Нічия! 🤝','Ничья! 🤝','Berabere! 🤝'],
 revanche:['Revanche!','Đấu lại!','إعادة التحدي!','¡Revancha!','Desforra!','Реванш!','Реванш!','Rövanş!'],
 ansehen:['Tippe auf eine Runde: Lösungen ansehen','Chạm vào một vòng để xem đáp án','المس جولة لرؤية الحلول','Toca una ronda para ver las soluciones','Toca numa ronda para ver as soluções','Торкнися раунду, щоб побачити відповіді','Нажми на раунд, чтобы увидеть ответы','Çözümleri görmek için bir tura dokun'],
 zurueck:['Zurück','Quay lại','رجوع','Atrás','Voltar','Назад','Назад','Geri'],
 geraet:['Auf einem anderen Gerät weiterspielen (Link nur für dich!)','Chơi tiếp trên máy khác (link chỉ dành cho bạn!)','تابع على جهاز آخر (الرابط لك فقط!)','Seguir en otro dispositivo (¡enlace solo para ti!)','Continuar noutro aparelho (link só para ti!)','Грати далі на іншому пристрої (посилання лише для тебе!)','Продолжить на другом устройстве (ссылка только для тебя!)','Başka cihazda devam et (bağlantı sadece senin için!)'],
 voll:['Dieses Duell hat schon zwei Spieler.','Trận đấu này đã đủ hai người.','هذا التحدي فيه لاعبان بالفعل.','Este duelo ya tiene dos jugadores.','Este duelo já tem dois jogadores.','У цій дуелі вже двоє гравців.','В этой дуэли уже два игрока.','Bu düelloda zaten iki oyuncu var.'],
 fehlt:['Code nicht gefunden.','Không tìm thấy mã.','الرمز غير موجود.','Código no encontrado.','Código não encontrado.','Код не знайдено.','Код не найден.','Kod bulunamadı.'],
 netz:['Keine Verbindung. Versuche es noch einmal.','Không có kết nối. Hãy thử lại.','لا يوجد اتصال. حاول مرة أخرى.','Sin conexión. Inténtalo otra vez.','Sem ligação. Tenta outra vez.','Немає з’єднання. Спробуй ще раз.','Нет связи. Попробуй ещё раз.','Bağlantı yok. Tekrar dene.'],
 nichtfrei:['Duelle mit Freunden sind noch nicht freigeschaltet. Du kannst gegen Käpt\'n Möwe üben.','Chưa mở chế độ đấu với bạn. Bạn có thể luyện với Thuyền trưởng Hải Âu.','التحدي مع الأصدقاء غير مفعّل بعد. يمكنك التدرب ضد الكابتن نورس.','Los duelos con amigos aún no están activados. Puedes practicar contra el Capitán Gaviota.','Os duelos com amigos ainda não estão ativos. Podes treinar contra o Capitão Gaivota.','Дуелі з друзями ще не ввімкнені. Можна тренуватися з Капітаном Чайкою.','Дуэли с друзьями ещё не включены. Можно тренироваться с Капитаном Чайкой.','Arkadaşla düello henüz açık değil. Kaptan Martı ile alıştırma yapabilirsin.'],
 klasse:['Deine Klasse (für die Liga)','Lớp của bạn (cho bảng xếp hạng)','صفك (للدوري)','Tu clase (para la liga)','A tua turma (para a liga)','Твій клас (для ліги)','Твой класс (для лиги)','Sınıfın (lig için)'],
 ohne:['ohne Liga','không tham gia xếp hạng','بدون دوري','sin liga','sem liga','без ліги','без лиги','ligsiz'],
 liga:['Liga dieser Woche','Bảng xếp hạng tuần này','دوري هذا الأسبوع','Liga de esta semana','Liga desta semana','Ліга цього тижня','Лига этой недели','Bu haftanın ligi'],
 vorwoche:['Letzte Woche','Tuần trước','الأسبوع الماضي','Semana pasada','Semana passada','Минулий тиждень','Прошлая неделя','Geçen hafta'],
 kvk:['Klasse gegen Klasse (richtige Antworten)','Lớp đấu lớp (câu trả lời đúng)','صف ضد صف (الإجابات الصحيحة)','Clase contra clase (respuestas correctas)','Turma contra turma (respostas certas)','Клас проти класу (правильні відповіді)','Класс против класса (правильные ответы)','Sınıflar yarışıyor (doğru cevaplar)'],
 siege:['Siege','Thắng','انتصارات','Victorias','Vitórias','Перемоги','Победы','Galibiyet'],
 leer:['Noch keine Punkte.','Chưa có điểm.','لا توجد نقاط بعد.','Aún no hay puntos.','Ainda sem pontos.','Ще немає балів.','Пока нет очков.','Henüz puan yok.'],
 kiste:['Fehlerkiste','Hộp câu sai','صندوق الأخطاء','Caja de errores','Caixa de erros','Скринька помилок','Копилка ошибок','Hata kutusu'],
 faellig:['{n} Fragen jetzt üben','Luyện {n} câu ngay','تدرّب على {n} أسئلة الآن','Practicar {n} preguntas ahora','Treinar {n} perguntas agora','Тренувати {n} питань зараз','Повторить {n} вопросов сейчас','{n} soruyu şimdi çalış'],
 spaeter:['{n} Fragen kommen später noch einmal.','{n} câu sẽ quay lại sau.','{n} أسئلة ستعود لاحقًا.','{n} preguntas volverán más tarde.','{n} perguntas voltam mais tarde.','{n} питань повернуться пізніше.','{n} вопросов вернутся позже.','{n} soru daha sonra tekrar gelecek.'],
 joker:['Joker (1× pro Duell)','Quyền trợ giúp (1 lần mỗi trận)','مساعدة (مرة واحدة في التحدي)','Comodín (1 vez por duelo)','Ajuda (1× por duelo)','Підказка (1 раз за дуель)','Подсказка (1 раз за дуэль)','Joker (düello başına 1 kez)'],
 plus:['+30 Sekunden','+30 giây','+30 ثانية','+30 segundos','+30 segundos','+30 секунд','+30 секунд','+30 saniye'],
 tafel:['Klasse gegen Lehrerin (an der Tafel)','Cả lớp đấu với cô giáo (trên bảng)','الصف ضد المعلمة (على السبورة)','La clase contra la profesora (pizarra)','A turma contra a professora (quadro)','Клас проти вчительки (на дошці)','Класс против учительницы (на доске)','Sınıf öğretmene karşı (tahtada)'],
 scan:['Frau Lehrerin: QR-Code mit dem Handy scannen!','Cô giáo ơi: hãy quét mã QR bằng điện thoại!','يا معلمة: امسحي رمز QR بالهاتف!','Profe: ¡escanea el código QR con el móvil!','Professora: lê o código QR com o telemóvel!','Вчителько: відскануйте QR-код телефоном!','Учительница: отсканируйте QR-код телефоном!','Öğretmenim: QR kodunu telefonla okutun!'],
 zufall:['Gegner aus anderer Klasse finden','Tìm đối thủ lớp khác','ابحث عن خصم من صف آخر','Buscar rival de otra clase','Encontrar adversário de outra turma','Знайти суперника з іншого класу','Найти соперника из другого класса','Başka sınıftan rakip bul'],
 sucht:['Wir suchen jemanden aus einer anderen Klasse. Schau später wieder rein!','Đang tìm một bạn lớp khác. Hãy quay lại sau!','نبحث عن شخص من صف آخر. عُد لاحقًا!','Buscamos a alguien de otra clase. ¡Vuelve luego!','Procuramos alguém de outra turma. Volta mais tarde!','Шукаємо когось з іншого класу. Зайди пізніше!','Ищем кого-то из другого класса. Загляни позже!','Başka sınıftan birini arıyoruz. Sonra tekrar bak!'],
 klasseFehlt:['Wähle zuerst deine Klasse.','Hãy chọn lớp của bạn trước.','اختر صفك أولًا.','Primero elige tu clase.','Escolhe primeiro a tua turma.','Спочатку обери свій клас.','Сначала выбери свой класс.','Önce sınıfını seç.'],
 nameFehlt:['Schreibe zuerst deinen Spitznamen.','Hãy viết biệt danh trước.','اكتب اسمك المستعار أولًا.','Primero escribe tu apodo.','Escreve primeiro a tua alcunha.','Спочатку напиши прізвисько.','Сначала напиши ник.','Önce takma adını yaz.']
};
const TH={
 LF1:['Unternehmen Einzelhandel','Doanh nghiệp bán lẻ','شركة التجزئة','La empresa minorista','A empresa de retalho','Роздрібне підприємство','Розничное предприятие','Perakende işletmesi'],
 LF2:['Verkaufsgespräch','Hội thoại bán hàng','محادثة البيع','Conversación de venta','Conversa de venda','Розмова з покупцем','Продажная беседа','Satış görüşmesi'],
 LF3:['Kasse','Quầy thu ngân','الصندوق','Caja','Caixa','Каса','Касса','Kasa'],
 LF4:['Waren präsentieren','Trưng bày hàng','عرض البضائع','Presentar la mercancía','Expor mercadorias','Викладка товарів','Выкладка товаров','Ürün sunumu'],
 LF5:['Werben','Quảng cáo','الإعلان','Publicidad','Publicidade','Реклама','Реклама','Reklam'],
 LF6:['Waren beschaffen','Mua hàng','شراء البضائع','Aprovisionamiento','Compras','Закупівля','Закупка','Tedarik'],
 LF7:['Waren annehmen und lagern','Nhận và lưu kho','استلام وتخزين البضائع','Recepción y almacén','Receção e armazém','Приймання і склад','Приёмка и склад','Mal kabul ve depo'],
 LF8:['Geschäftsprozesse kontrollieren','Kiểm soát kinh doanh','مراقبة العمليات','Control del negocio','Controlo do negócio','Контроль процесів','Контроль процессов','İş süreçleri kontrolü'],
 LF9:['Preise gestalten','Định giá','تحديد الأسعار','Fijar precios','Definir preços','Ціноутворення','Ценообразование','Fiyatlandırma'],
 LF10:['Besondere Verkaufssituationen','Tình huống bán hàng đặc biệt','حالات بيع خاصة','Situaciones especiales de venta','Situações especiais de venda','Особливі ситуації продажу','Особые ситуации продаж','Özel satış durumları'],
 LFX:['Wahlthema LF X','Chủ đề tự chọn LF X','موضوع اختياري LF X','Tema opcional LF X','Tema opcional LF X','Тема на вибір LF X','Тема по выбору LF X','Seçmeli konu LF X'],
 WiSo1:['WiSo: Ausbildung','WiSo: Học nghề','WiSo: التدريب المهني','WiSo: la formación','WiSo: a formação','WiSo: навчання','WiSo: обучение','WiSo: meslek eğitimi'],
 WiSo2:['WiSo: Wirtschaft und Soziales','WiSo: Kinh tế và xã hội','WiSo: الاقتصاد والمجتمع','WiSo: economía y sociedad','WiSo: economia e sociedade','WiSo: економіка і суспільство','WiSo: экономика и общество','WiSo: ekonomi ve toplum'],
 'WPF-Methoden':['Lernmethoden','Phương pháp học','طرق التعلم','Métodos de estudio','Métodos de estudo','Методи навчання','Методы учёбы','Öğrenme yöntemleri'],
 'WPF-Grafiken':['Grafiken lesen','Đọc biểu đồ','قراءة الرسوم البيانية','Leer gráficos','Ler gráficos','Читання графіків','Чтение графиков','Grafik okuma'],
 ZP:['Prüfungsfragen ZP','Câu hỏi thi giữa khóa','أسئلة الامتحان المرحلي','Preguntas de examen intermedio','Perguntas do exame intermédio','Питання проміжного іспиту','Вопросы промежуточного экзамена','Ara sınav soruları'],
 APW:['Prüfung: Warenwirtschaft und Rechnen','Thi: quản lý hàng và tính toán','امتحان: إدارة البضائع والحساب','Examen: mercancías y cálculo','Exame: mercadorias e cálculo','Іспит: товарний облік і розрахунки','Экзамен: товарный учёт и расчёты','Sınav: mal yönetimi ve hesap'],
 APV:['Prüfung: Verkauf und Werbung','Thi: bán hàng và quảng cáo','امتحان: البيع والإعلان','Examen: venta y publicidad','Exame: venda e publicidade','Іспит: продаж і реклама','Экзамен: продажи и реклама','Sınav: satış ve reklam'],
 APS:['Prüfung: Wirtschaft und Soziales','Thi: kinh tế và xã hội','امتحان: الاقتصاد والمجتمع','Examen: economía y sociedad','Exame: economia e sociedade','Іспит: економіка і суспільство','Экзамен: экономика и общество','Sınav: ekonomi ve toplum'],
 'WPF-Rechenfit':['Rechnen','Tính toán','الحساب','Cálculo','Cálculo','Рахунок','Счёт','Hesaplama']
};
/* Lehrer-Einstellung (lehrer.html): nur 1. Lehrjahr oder alles */
const ERSTES=['LF1','LF2','LF3','LF4','LF5','WiSo1','WPF-Methoden','WPF-Grafiken','WPF-Rechenfit'];
/* Prüfungs-Varianten: feste Themen, eigene Seite (window.DUELL_ART) */
const PRUEF=['ZP','APW','APV','APS']; /* eigene Prüfungsfragen, nur in den Varianten */
const ARTEN={zp:{themen:['LF1','LF2','LF3','LF4','LF5','WiSo1','ZP'],seite:'Spiel_Moewen-Duell_Zwischenpruefung.html',name:['Zwischenprüfung','Thi giữa khóa','الامتحان المرحلي','Examen intermedio','Exame intermédio','Проміжний іспит','Промежуточный экзамен','Ara sınav']},
  ap:{themen:['LF1','LF2','LF3','LF4','LF5','LF6','LF7','LF8','LF9','LF10','WiSo1','WiSo2','APW','APV','APS'],seite:'Spiel_Moewen-Duell_Abschlusspruefung.html',name:['Abschlussprüfung','Thi tốt nghiệp','الامتحان النهائي','Examen final','Exame final','Випускний іспит','Выпускной экзамен','Bitirme sınavı']}};
const ARTNAME=ARTEN[window.DUELL_ART]?window.DUELL_ART:null, ART=ARTEN[ARTNAME];
const artMit=ARTNAME?{p_art:ARTNAME}:{};
const app=document.getElementById('app');
const merk=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v));}catch(e){return null;}};
const X=window.DUELLX;X.uebernehmen(merk);
let lang=merk('md_lang')||'de', name=merk('md_name')||'', duell=null, ich=null, nr=0, uhr=0, poll=0;
const alleDuelle=()=>merk('md_duelle')||[];
const liste=()=>alleDuelle().filter(e=>(e.art||null)===ARTNAME); /* jede Variante zeigt ihre eigenen Duelle */
let nur1=merk('md_nur1')!==false;
const erlaubt=t=>ART?ART.themen.includes(t):!PRUEF.includes(t)&&(!nur1||ERSTES.includes(t));
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const li=()=>L.indexOf(lang);
const TX=k=>zwei(X.W[k]);
const fuelle=(s,n)=>esc(s).replace('{n}',esc(n));
/* Deutsch, darunter die gewählte Sprache */
const zwei=(arr,n)=>fuelle(arr[0],n)+(lang!=='de'?'<span class="tr" dir="auto">'+fuelle(arr[li()],n)+'</span>':'');
const T=(k,n)=>zwei(W[k],n);
const einfach=k=>W[k][li()];
const q2=o=>esc(o.de)+(lang!=='de'&&o[lang]&&o[lang]!==o.de?'<span class="tr" dir="auto">'+esc(o[lang])+'</span>':'');
const alle={};for(const k in F)for(const q of F[k])alle[q.i]=q;
function zahl(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
const reihe=(arr,saat)=>arr.map(x=>[zahl(saat+'|'+x),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
const optionen=q=>q.o||[{de:'Richtig',...Object.fromEntries(L.slice(1).map((l,i)=>[l,W.richtig[i+1]]))},{de:'Falsch',...Object.fromEntries(L.slice(1).map((l,i)=>[l,W.falsch[i+1]]))}];

/* ---------- Speicher: Server (Freunde) oder dieses Gerät (Möwe) ---------- */
async function rpc(fn,daten){
  let r;try{r=await fetch(SB+'/rest/v1/rpc/'+fn,{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify(daten)});}catch(e){throw 'netz';}
  if(r.status===404)throw 'nichtfrei';
  if(!r.ok)throw 'netz';
  return r.json();
}
const lokal=c=>c.startsWith('BOT');
const satz=r=>r.a.length===3&&r.b.length===3;
const waehler=n=>n%2===0?1:2; /* n = Anzahl schon gespielter Runden */
function botZug(d){
  for(;;){
    let r=d.runden[d.runden.length-1];
    if((!r||satz(r))&&d.runden.length<RUNDEN&&waehler(d.runden.length)===2){
      const kat=angebot(d)[0];d.runden.push(r={kat,fr:fragenFuer(d,kat),a:[],b:[]});
    }
    if(!r||r.b.length===3)return d;
    while(r.b.length<3){const q=alle[r.fr[r.b.length]],n=optionen(q).length;
      r.b.push(Math.random()<0.6?q.r:(q.r+1+Math.floor(Math.random()*(n-1)))%n);}
  }
}
function botHolen(c){const d=merk('md_'+c);if(!d)return {fehler:'fehlt'};botZug(d);merk('md_'+c,d);
  const v=JSON.parse(JSON.stringify(d));v.runden.forEach(r=>{if(r.a.length<3)r.b=[];});return v;}
const api={
  holen:e=>lokal(e.code)?botHolen(e.code):rpc('md_holen',{p_code:e.code,p_token:e.token}),
  waehlen(e,kat,fr){
    if(!lokal(e.code))return rpcMit('md_waehlen',{p_code:e.code,p_token:e.token,p_thema:kat,p_fragen:fr},{p_loesung:fr.map(i=>alle[i].r)});
    const d=merk('md_'+e.code);d.runden.push({kat,fr,a:[],b:[]});merk('md_'+e.code,d);return botHolen(e.code);},
  antwort(e,runde,n,w){
    if(!lokal(e.code))return rpc('md_antwort',{p_code:e.code,p_token:e.token,p_runde:runde,p_nr:n,p_wahl:w});
    const d=merk('md_'+e.code),r=d.runden[runde];if(r.a.length===n)r.a.push(w);merk('md_'+e.code,d);return botHolen(e.code);}
};
/* Themen zur Auswahl: aus dem Code berechnet, damit Neuladen nichts ändert */
function angebot(d){
  let t=d.themen.filter(x=>F[x]);
  if(lokal(d.code)){t=t.filter(erlaubt);if(!t.length)t=(ART?ART.themen:ERSTES).filter(x=>F[x]);} /* bei Server-Duellen filtert die Datenbank */
  /* In den Prüfungs-Varianten ist immer eines der drei Themen eine Prüfungskategorie */
  const saat=d.code+d.runden.length,pr=reihe(t.filter(x=>PRUEF.includes(x)),saat).slice(0,1);
  return pr.concat(reihe(t.filter(x=>!PRUEF.includes(x)),saat)).slice(0,3);
}
function fragenFuer(d,kat){
  const weg=new Set(d.runden.flatMap(r=>r.fr)),ids=F[kat].map(q=>q.i),frei=ids.filter(i=>!weg.has(i));
  return reihe(frei.length>=3?frei:ids,d.code+kat+Math.random()).slice(0,3);
}

/* ---------- Ansichten ---------- */
function stopp(){clearInterval(uhr);clearTimeout(poll);X.stopp();}
function zeige(html){stopp();if(window.PKK)window.PKK.schalterSichtbar(false);document.body.classList.toggle('tafel',!!(ich&&ich.tafel));app.innerHTML=html;window.scrollTo(0,0);}
/* Neue Angaben (Klasse, Lösungen) weglassen, falls supabase.sql noch die alte Fassung ist */
async function rpcMit(fn,daten,neu){try{return await rpc(fn,Object.assign({},daten,neu));}catch(x){if(x!=='nichtfrei')throw x;return rpc(fn,daten);}}
let klasse=merk('md_klasse')||'';
const klassenWahl=()=>'<label for="kl">'+T('klasse')+'</label><select id="kl"><option value="">'+esc(einfach('ohne'))+'</option>'+KLASSEN.map(k=>'<option'+(k===klasse?' selected':'')+'>'+k+'</option>').join('')+'</select>';
const mitKlasse=()=>klasse?{p_klasse:klasse}:{};
function klick(id,fn){const e=document.getElementById(id);if(e)e.onclick=fn;}
function fehler(k){const m=document.getElementById('meld');if(m)m.innerHTML=W[k]?T(k):T('netz');else zeige('<div class="karte mitte"><p>'+(W[k]?T(k):T('netz'))+'</p><button id="z">'+T('zurueck')+'</button></div>'),klick('z',start);}
function sprachWahl(neu){return '<select id="sp" aria-label="Übersetzung">'+L.map(l=>'<option value="'+l+'"'+(l===lang?' selected':'')+'>🌍 '+LN[l]+'</option>').join('')+'</select>';}
function sprachBinden(neu){const s=document.getElementById('sp');if(s)s.onchange=()=>{namen();lang=s.value;merk('md_lang',lang);neu();};}
function namen(){const s=document.getElementById('kl');if(s){klasse=s.value;merk('md_klasse',klasse);}const i=document.getElementById('nm');if(i){name=i.value.trim().slice(0,16);merk('md_name',name);}return name;}
function braucheName(){if(namen())return true;fehler('nameFehlt');document.getElementById('nm').focus();return false;}
function merkeDuell(e){const l=alleDuelle().filter(x=>x.code!==e.code);l.unshift(Object.assign({art:ARTNAME},e));merk('md_duelle',l.slice(0,40));}

/* „Meine Duelle“ steht oben; Duelle der anderen Varianten führen auf deren Seite. */
function meineDuelle(){
  const zeile=e=>(lokal(e.code)?'🐦 ':'⚔️ ')+'<span class="wer">'+esc(e.gegner||e.code)+'</span> <span class="klein">'+esc(e.stand||'')+'</span>';
  const farbe=e=>!lokal(e.code)&&/▶$/.test(e.stand||'')?' dran':'';
  const hier=liste().map((e,i)=>'<button class="'+farbe(e)+'" data-i="'+i+'" data-c="'+esc(e.code)+'">'+zeile(e)+'</button>').join('');
  const sonst=alleDuelle().filter(e=>(e.art||null)!==ARTNAME&&!lokal(e.code)).map(e=>'<a class="art'+farbe(e)+'" data-c="'+esc(e.code)+'" href="'+(ARTEN[e.art]?ARTEN[e.art].seite:'Spiel_Moewen-Duell.html')+'#k='+esc(e.code+'.'+e.token)+'">'+(ARTEN[e.art]?'🎓 ':'')+zeile(e)+'</a>').join('');
  return hier||sonst?'<div class="banner" id="dran" hidden>▶ '+TX('dran')+'</div><div class="karte"><h2>'+T('meine')+'</h2>'+hier+sonst+'</div>':'';
}

function start(){
  duell=null;ich=null;history.replaceState(null,'',location.pathname);
  const ohne=merk('md_ohne')||['LFX'];
  zeige('<h1>🐦 Möwen-Duell</h1>'+(ART?'<h2 class="mitte">🎓 '+zwei(ART.name)+'</h2>':'')+'<p class="mitte">'+T('unter')+'</p>'+sprachWahl()+meineDuelle()+
   '<div class="karte"><label for="nm">'+T('name')+'</label><input id="nm" maxlength="16" autocomplete="off" value="'+esc(name)+'">'+klassenWahl()+
   '<details'+(ART?' hidden':'')+'><summary style="min-height:44px;padding:10px 0;cursor:pointer">'+T('themen')+'</summary><div class="themen">'+
   Object.keys(TH).filter(t=>erlaubt(t)&&F[t]&&F[t].length>=3).map(t=>'<label><input type="checkbox" value="'+t+'"'+(ohne.includes(t)?'':' checked')+'><span>'+zwei(TH[t])+'</span></label>').join('')+'</div></details>'+
   '<button class="gelb" id="neu">⚔️ '+T('freund')+'</button><button class="gelb" id="zuf">🎲 '+T('zufall')+'</button><button id="bot">🐦 '+T('moewe')+'</button><button id="taf">📺 '+T('tafel')+'</button><p id="meld" role="alert"></p></div>'+
   kisteKarte()+'<button id="lg">🏆 '+T('liga')+'</button>'+
   '<div class="karte">'+(ART?'<a class="art" href="Spiel_Moewen-Duell.html">🐦 Möwen-Duell</a>':'')+Object.keys(ARTEN).filter(k=>k!==ARTNAME).map(k=>'<a class="art" href="'+ARTEN[k].seite+'">🎓 '+zwei(ARTEN[k].name)+'</a>').join('')+'</div>'+
   '<div class="karte mitte"><button id="icon">📲 '+TX('icon')+'</button><div id="iconhilfe"></div></div>'+
   '<div class="karte"><label for="cd">'+T('code')+'</label><input id="cd" maxlength="6" autocapitalize="characters" autocomplete="off"><button id="rein">'+T('mit')+'</button></div>');
  sprachBinden(start);
  const themen=()=>{if(ART)return ART.themen;let t=[...app.querySelectorAll('.themen input:checked')].map(x=>x.value);merk('md_ohne',[...app.querySelectorAll('.themen input:not(:checked)')].map(x=>x.value));if(!t.length)t=['LF1','LF2','WiSo1'];return t;};
  klick('neu',async ev=>{if(!braucheName())return;const b=ev.currentTarget;b.disabled=true;
    try{const e=await rpcMit('md_neu',Object.assign({p_name:name,p_themen:themen()},artMit),mitKlasse());merkeDuell(e);oeffne(e);}catch(x){b.disabled=false;fehler(x);}});
  klick('taf',async ev=>{namen();const b=ev.currentTarget;b.disabled=true;
    try{const e=await rpc('md_neu',{p_name:klasse?'Klasse '+klasse:'Die Klasse',p_themen:themen(),p_tafel:true,...artMit});e.tafel=true;merkeDuell(e);oeffne(e);}catch(x){b.disabled=false;fehler(x);}});
  klick('icon',()=>X.iconHilfe({merk,ziel:document.getElementById('iconhilfe'),T:TX}));
  klick('lg',liga);klick('fk',kiste);
  klick('zuf',async ev=>{if(!braucheName())return;if(!klasse){fehler('klasseFehlt');document.getElementById('kl').focus();return;}
    const offen=liste().find(e=>e.sucht);if(offen)return oeffne(offen); /* nur eine Suche zur selben Zeit */
    const b=ev.currentTarget;b.disabled=true;
    try{const e=await rpc('md_zufall',{p_name:name,p_klasse:klasse,p_themen:themen(),...artMit});merkeDuell(e);oeffne(e);}catch(x){b.disabled=false;fehler(x);}});
  klick('bot',()=>{if(!braucheName())return;const c='BOT'+Date.now().toString(36).toUpperCase();
    merk('md_'+c,{code:c,ich:1,name1:name,name2:BOT,themen:themen(),runden:[]});const e={code:c,token:'bot'};merkeDuell(e);oeffne(e);});
  klick('rein',()=>{const c=document.getElementById('cd').value.trim().toUpperCase();if(c)beitreten(c);});
  app.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>oeffne(liste()[b.dataset.i]));
  frisch();
}
/* „Meine Duelle“ auf den neuesten Stand bringen: ▶ = du bist dran, ⏳ = warten, ✔ = fertig */
async function frisch(){
  const knoepfe=[...app.querySelectorAll('[data-c]')];if(!knoepfe.length)return;
  const banner=()=>{const b=document.getElementById('dran');if(b)b.hidden=!app.querySelector('.dran');};
  banner();
  await Promise.all(knoepfe.map(async b=>{
    const e=alleDuelle().find(x=>x.code===b.dataset.c);if(!e||lokal(e.code))return;
    let d;try{d=await api.holen(e);}catch(x){return;}if(d.fehler||!b.isConnected)return;
    const s=d.ich===1?'a':'b',g=d.ich===1?'b':'a',n=d.runden.length,r=d.runden[n-1];
    const p=k=>d.runden.reduce((z,x)=>z+x[k].filter((w,i)=>alle[x.fr[i]]&&alle[x.fr[i]].r===w).length,0);
    const aus=n===RUNDEN&&d.runden.every(satz),dran=!aus&&((r&&r[s].length<3)||((!r||satz(r))&&waehler(n)===d.ich));
    const wer=(d.ich===1?d.name2:d.name1)||d.code;
    b.querySelector('.wer').textContent=wer;
    b.querySelector('.klein').textContent=p(s)+' : '+p(g)+(aus?' ✔':dran?' ▶':' ⏳');
    b.classList.toggle('dran',dran);
    const m=alleDuelle(),x=m.find(y=>y.code===e.code);if(x){x.gegner=wer;x.stand=b.querySelector('.klein').textContent;x.sucht=d.suche&&!d.name2;merk('md_duelle',m);}
  }));
  if(!knoepfe[0].isConnected)return;
  banner();clearTimeout(poll);poll=setTimeout(()=>{if(knoepfe[0].isConnected)frisch();},20000);
}

async function beitreten(code){
  const schon=liste().find(e=>e.code===code);if(schon)return oeffne(schon);
  let d;try{d=await rpc('md_holen',{p_code:code,p_token:''});}catch(x){return fehler(x);}
  if(d.fehler!=='fremd'||!d.frei)return fehler(d.fehler==='fremd'?'voll':'fehlt');
  const bild=()=>{
    zeige('<h1>🐦 Möwen-Duell</h1>'+sprachWahl()+'<div class="karte"><h2 class="mitte">'+T('einladung',d.name1)+'</h2><label for="nm">'+T('name')+'</label><input id="nm" maxlength="16" value="'+esc(name||(d.tafel?'Lehrerin':''))+'">'+(d.tafel?'':klassenWahl())+'<button class="gelb" id="ja">'+T('mit')+'</button><p id="meld" role="alert"></p><button class="link" id="z">'+T('zurueck')+'</button></div>');
    sprachBinden(bild);klick('z',start);
    klick('ja',async ev=>{if(!braucheName())return;const b=ev.currentTarget;b.disabled=true;
      try{const e=await rpcMit('md_beitreten',{p_code:code,p_name:name},d.tafel?{}:mitKlasse());if(e.fehler)return fehler(e.fehler);merkeDuell(e);oeffne(e);}catch(x){b.disabled=false;fehler(x);}});
  };bild();
}

async function oeffne(e){
  ich=e;history.replaceState(null,'',location.pathname);
  try{const d=await api.holen(e);if(d.fehler)return fehler(d.fehler==='fremd'?'fehlt':d.fehler);duell=d;}catch(x){return fehler(x);}
  uebersicht();
}

const meins=()=>duell.ich===1?'a':'b', seins=()=>duell.ich===1?'b':'a';
const meinName=()=>duell.ich===1?duell.name1:duell.name2, gegner=()=>(duell.ich===1?duell.name2:duell.name1)||'?';
const punkte=s=>duell.runden.reduce((n,r)=>n+r[s].filter((w,i)=>alle[r.fr[i]]&&alle[r.fr[i]].r===w).length,0);
const fertig=()=>duell.runden.length===RUNDEN&&duell.runden.every(satz);
/* 'antworten' | 'waehlen' | 'warten' | 'ende' */
function amZug(){
  if(fertig())return 'ende';
  const n=duell.runden.length,r=duell.runden[n-1];
  if(r&&r[meins()].length<3)return 'antworten';
  /* gegnerische Antworten sind erst sichtbar, wenn man selbst fertig ist */
  if((!r||satz(r))&&waehler(n)===duell.ich)return 'waehlen';
  return 'warten';
}
const link=()=>location.origin+location.pathname+'?duell='+duell.code;
async function teile(text,url,btn){
  if(navigator.share){try{await navigator.share({title:'Möwen-Duell',text,url});return;}catch(e){if(e.name==='AbortError')return;}}
  try{await navigator.clipboard.writeText(url);btn.innerHTML=T('kopiert');}catch(e){prompt(text,url);}
}
function kaestchen(r,s){
  return [0,1,2].map(i=>{const w=r&&r[s][i];if(w===undefined||w===null)return '<i class="p"></i>';
    if(s===seins()&&r[meins()].length<3)return '<i class="p da"></i>';
    return '<i class="p '+(alle[r.fr[i]]&&alle[r.fr[i]].r===w?'ok':'no')+'"></i>';}).join('');
}

function uebersicht(){
  const z=amZug(),ich_=punkte(meins()),er=punkte(seins()),bot=lokal(duell.code);
  const l=alleDuelle(),e=l.find(x=>x.code===duell.code);if(e){e.sucht=duell.suche&&!duell.name2;e.gegner=duell.name2?gegner():duell.code;e.stand=ich_+' : '+er+(z==='ende'?' ✔':z==='warten'?' ⏳':' ▶');merk('md_duelle',l);}
  let unten='';
  if(z==='ende')unten='<h2 class="mitte">'+(ich_>er?T('gewonnen'):ich_<er?T('verloren',gegner()):T('remis'))+'</h2>'+(ich_<er?X.trost()+'<p class="mitte">'+TX('naechstes')+'</p>':'')+'<div id="pk"></div><button class="gelb" id="rv">🔁 '+T('revanche')+'</button>';
  else if(z==='antworten')unten='<button class="gelb" id="los">▶ '+T('los')+'</button>';
  else if(z==='waehlen')unten='<h2 class="mitte">'+T('waehle')+'</h2>'+angebot(duell).map(t=>'<button class="gelb" data-t="'+t+'">'+zwei(TH[t])+'</button>').join('');
  else if(duell.name2)unten='<p class="mitte">⏳ '+T('warte',gegner())+'</p>'+(!bot&&!duell.suche?'<button id="er">🔔 '+T('erinnern')+'</button>':'');
  const einlade=duell.suche&&!duell.name2?'<div class="karte mitte"><p>🎲 '+T('sucht')+'</p></div>':!bot&&!duell.name2?'<div class="karte mitte"><p>'+T(duell.tafel?'scan':'schicke')+'</p><button class="gelb" id="teil">📤 '+T('teilen')+'</button><div id="qr"></div><div class="code">'+esc(duell.code)+'</div></div>':'';
  zeige((duell.tafel?einlade:'')+'<div class="karte stand"><div><div class="av">🧑</div>'+esc(meinName())+'</div><div class="zahl">'+ich_+' : '+er+'</div><div><div class="av">'+(bot?'🐦':'🧑‍🦱')+'</div>'+(duell.name2?esc(gegner())+(duell.klasse_gegner?'<br><span class="klein">'+esc(duell.klasse_gegner)+'</span>':''):T('offen'))+'</div></div>'+
    [...Array(RUNDEN).keys()].map(i=>{const r=duell.runden[i];return '<button class="zeile" data-r="'+i+'"'+(r&&r[meins()].length===3?'':' disabled')+'><span>'+kaestchen(r,meins())+'</span><span>'+(r?zwei(TH[r.kat]||[r.kat]):(i+1))+'</span><span>'+kaestchen(r,seins())+'</span></button>';}).join('')+
    (duell.runden.some(r=>r[meins()].length===3)?'<p class="mitte klein">'+T('ansehen')+'</p>':'')+
    '<p id="meld" role="alert"></p>'+unten+'<div id="chat"></div>'+(duell.tafel?'':einlade)+
    '<button class="link" id="z">'+T('zurueck')+'</button>'+(bot?'':'<button class="link klein" id="ger">📱 '+T('geraet')+'</button>'));
  klick('z',start);klick('los',frage);
  if(z==='ende')X.schluss(duell.code,Math.sign(ich_-er));
  if(!bot&&!duell.tafel&&duell.name2)X.chat({box:document.getElementById('chat'),rpc,e:ich,ich:duell.ich,T:TX});
  klick('er',ev=>teile(einfach('dudran'),link(),ev.currentTarget));
  klick('teil',ev=>teile(meinName()+': '+W.einladung[0].replace('{n}',meinName()),link(),ev.currentTarget));
  klick('ger',ev=>teile('Möwen-Duell',location.origin+location.pathname+'#k='+duell.code+'.'+ich.token,ev.currentTarget));
  klick('rv',revanche);
  app.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>loesungen(+b.dataset.r));
  app.querySelectorAll('[data-t]').forEach(b=>b.onclick=async()=>{app.querySelectorAll('[data-t]').forEach(x=>x.disabled=true);
    try{const d=await api.waehlen(ich,b.dataset.t,fragenFuer(duell,b.dataset.t));if(d.fehler)return fehler(d.fehler);duell=d;amZug()==='antworten'?frage():uebersicht();}
    catch(x){app.querySelectorAll('[data-t]').forEach(y=>y.disabled=false);fehler(x);}});
  const qr=document.getElementById('qr');
  if(qr&&window.QRLib){const c=new QRLib.QRCode(-1,QRLib.ECL.M);c.addData(link());c.make();const n=c.getModuleCount();let p='';
    for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(c.isDark(y,x))p+='M'+(x+2)+' '+(y+2)+'h1v1h-1z';
    qr.innerHTML='<svg viewBox="0 0 '+(n+4)+' '+(n+4)+'" role="img" aria-label="QR-Code"><path d="'+p+'"/></svg>';}
  if(window.PKK){
    const feld=z==='ende'&&ich_>er?document.getElementById('pk'):null,code=duell.code;
    window.PKK.schalterSichtbar(z==='ende');window.PKK.nurSieger(feld,code);
    /* schaltet die Lehrkraft erst jetzt ein, erscheint das Buchungsfeld nachträglich */
    if(feld){const t=setInterval(()=>{if(!feld.isConnected)return clearInterval(t);window.PKK.nurSieger(feld,code);},1000);}
  }
  if(!bot&&(z==='warten'||!duell.name2))warte();
}
/* Beim Warten alle 8 Sekunden nachsehen */
function warte(){
  poll=setTimeout(async()=>{
    if(!document.hidden){try{const d=await api.holen(ich);if(!d.fehler&&JSON.stringify(d)!==JSON.stringify(duell)){duell=d;return uebersicht();}}catch(e){}}
    warte();
  },ich.tafel?2500:8000);
}
async function revanche(ev){
  ev.currentTarget.disabled=true;
  try{
    let e;
    if(lokal(duell.code)){const c='BOT'+Date.now().toString(36).toUpperCase();merk('md_'+c,{code:c,ich:1,name1:duell.name1,name2:BOT,themen:duell.themen,runden:[]});e={code:c,token:'bot'};}
    else e=await rpc('md_revanche',{p_code:duell.code,p_token:ich.token});
    if(e.fehler)return fehler(e.fehler);
    merkeDuell(e);oeffne(e);
  }catch(x){fehler(x);}
}

/* Die Uhr läuft ab dem ersten Anzeigen, auch wenn die Seite neu geladen wird. */
function frage(){
  const runde=duell.runden.length-1,r=duell.runden[runde];nr=r[meins()].length;
  if(nr>=3)return uebersicht();
  const q=alle[r.fr[nr]];
  if(!q)return speichern(runde,-1);
  const uk='md_uhr_'+duell.code+runde+'_'+nr;let ende=merk(uk);if(!ende){ende=Date.now()+ZEIT*1000;merk(uk,ende);}
  const jk='md_joker_'+duell.code+duell.ich,wo=runde+'_'+nr;let joker=merk(jk);
  const hier=t=>joker&&joker.wo===wo&&joker.typ===t;
  let dauer=ZEIT+(hier('zeit')?30:0);
  const o=optionen(q),ord=q.o?reihe(o.map((_,i)=>i),duell.code+q.i):[0,1];
  zeige('<p class="klein mitte">'+(nr+1)+'/3 · '+zwei(TH[r.kat]||[r.kat])+'</p><div class="uhr"><i id="bal"></i></div><div class="karte frage">'+q2(q.f)+'</div>'+
    ord.map(i=>'<button class="antw" data-w="'+i+'">'+q2(o[i])+'</button>').join('')+(joker?'':'<div id="jk" class="joker"><p class="klein mitte">'+T('joker')+'</p>'+(o.length>2?'<button id="j5">½ 50:50</button>':'')+'<button id="jz">⏱ '+T('plus')+'</button></div>')+'<div id="nach"></div>');
  /* 50:50 blendet zwei falsche Antworten aus (bei drei Antworten eine) */
  const halb=()=>ord.filter(i=>i!==q.r).slice(0,Math.floor(o.length/2)).forEach(i=>{const b=app.querySelector('[data-w="'+i+'"]');b.disabled=true;b.classList.add('weg');});
  const nimm=t=>{if(joker||fest)return;joker={wo,typ:t};merk(jk,joker);document.getElementById('jk').remove();
    if(t==='halb')halb();else{ende+=30000;dauer+=30;merk(uk,ende);}};
  let fest=false;
  klick('j5',()=>nimm('halb'));klick('jz',()=>nimm('zeit'));
  if(hier('halb'))halb();
  const antworte=w=>{
    if(fest)return;fest=true;clearInterval(uhr);merkeFehler(q.i,w===q.r);
    const jb=document.getElementById('jk');if(jb)jb.remove();
    app.querySelectorAll('[data-w]').forEach(b=>{const i=+b.dataset.w;b.disabled=true;b.classList.remove('weg');b.classList.add(i===q.r?'ok':i===w?'no':'matt');});
    const n=document.getElementById('nach');
    n.innerHTML=(w<0?'<p class="mitte">⏰ '+T('zeit')+'</p>':'')+(q.x?'<div class="karte">💡 '+q2(q.x)+'</div>':'')+'<button class="gelb" id="wt" disabled>'+T('weiter')+'</button><p id="meld" role="alert"></p>';
    const sende=async()=>{try{const d=await api.antwort(ich,runde,nr,w);if(d.fehler)return fehler(d.fehler);duell=d;
        const b=document.getElementById('wt');b.disabled=false;b.onclick=()=>duell.runden[runde][meins()].length<3?frage():uebersicht();
        document.getElementById('meld').textContent='';}
      catch(x){fehler(x);const b=document.getElementById('wt');b.disabled=false;b.onclick=()=>{b.disabled=true;sende();};}};
    sende();
  };
  app.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>antworte(+b.dataset.w));
  const tick=()=>{const rest=(ende-Date.now())/1000;document.getElementById('bal').style.width=Math.max(0,Math.min(100,rest/dauer*100))+'%';if(rest<=0)antworte(-1);};
  uhr=setInterval(tick,200);tick();
}
async function speichern(runde,w){try{const d=await api.antwort(ich,runde,nr,w);if(d.fehler)return fehler(d.fehler);duell=d;frage();}catch(x){fehler(x);}}

function loesungen(i){
  const r=duell.runden[i];
  zeige('<h2>'+zwei(TH[r.kat]||[r.kat])+'</h2>'+r.fr.map((id,k)=>{const q=alle[id];if(!q)return '';const o=optionen(q),m=r[meins()][k],g=r[seins()][k];
    const zeile=(wer,w)=>w===undefined?'':'<p class="klein">'+(alle[id].r===w?'✅ ':'❌ ')+esc(wer)+(w<0?' ⏰':': '+esc(o[w]?o[w].de:''))+'</p>';
    return '<div class="karte"><div class="frage">'+q2(q.f)+'</div><button class="antw ok" disabled>'+q2(o[q.r])+'</button>'+(q.x?'<p>💡 '+q2(q.x)+'</p>':'')+zeile(meinName(),m)+zeile(gegner(),g)+'</div>';}).join('')+
    '<button id="z">'+T('zurueck')+'</button>');
  klick('z',uebersicht);
}

/* Fehlerkiste (nur auf diesem Gerät): falsche Fragen kommen nach 2 Tagen wieder; zweimal richtig = erledigt. */
const TAG=864e5;
const fk=()=>merk('md_fehler')||{};
function merkeFehler(id,ok){const k=fk(),e=k[id];
  if(!ok)k[id]={ab:Date.now()+2*TAG,n:0};
  else if(e&&Date.now()>=e.ab){if(e.n>=1)delete k[id];else k[id]={ab:Date.now()+4*TAG,n:1};}
  merk('md_fehler',k);}
const faellig=()=>{const k=fk();return Object.keys(k).filter(i=>alle[i]&&Date.now()>=k[i].ab);};
function kisteKarte(){const n=faellig().length,sp=Object.keys(fk()).filter(i=>alle[i]).length-n;
  if(!n&&!sp)return '';
  return '<div class="karte"><h2>🧰 '+T('kiste')+'</h2>'+(n?'<button class="gelb" id="fk">'+T('faellig',n)+'</button>':'')+(sp?'<p class="klein">'+T('spaeter',sp)+'</p>':'')+'</div>';}
function kiste(){
  const ids=faellig().slice(0,8);let i=0;
  const eine=()=>{
    if(i>=ids.length)return start();
    const q=alle[ids[i]],o=optionen(q),ord=q.o?reihe(o.map((_,x)=>x),q.i+Date.now()):[0,1];
    zeige('<p class="klein mitte">🧰 '+(i+1)+'/'+ids.length+'</p><div class="karte frage">'+q2(q.f)+'</div>'+ord.map(x=>'<button class="antw" data-w="'+x+'">'+q2(o[x])+'</button>').join('')+'<div id="nach"></div><button class="link" id="z">'+T('zurueck')+'</button>');
    klick('z',start);
    app.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{const w=+b.dataset.w;merkeFehler(q.i,w===q.r);
      app.querySelectorAll('[data-w]').forEach(y=>{const x=+y.dataset.w;y.disabled=true;y.classList.add(x===q.r?'ok':x===w?'no':'matt');});
      document.getElementById('nach').innerHTML=(q.x?'<div class="karte">💡 '+q2(q.x)+'</div>':'')+'<button class="gelb" id="wt">'+T('weiter')+'</button>';
      klick('wt',()=>{i++;eine();});});
  };eine();
}
async function liga(){
  let d;try{d=await rpc('md_rangliste',{});}catch(x){return fehler(x);}
  history.replaceState(null,'','?liga');
  const block=(z,titel)=>{
    const kl={};z.forEach(r=>{const k=kl[r.klasse]=kl[r.klasse]||{p:0,n:0};k.p+=r.punkte;k.n++;});
    const rang=Object.keys(kl).sort((a,b)=>kl[b].p-kl[a].p),med=i=>['🥇','🥈','🥉'][i]||(i+1)+'.';
    if(!z.length)return '<div class="karte"><h2>'+titel+'</h2><p>'+T('leer')+'</p></div>';
    return '<div class="karte"><h2>'+titel+'</h2><p class="klein">'+T('kvk')+'</p>'+rang.map((k,i)=>'<p class="rang"><span>'+med(i)+' '+esc(k)+' <small>👤 '+kl[k].n+'</small></span><b>'+kl[k].p+'</b></p>').join('')+'</div>'+
      rang.map(k=>'<div class="karte"><h2>'+esc(k)+'</h2><p class="klein">🏆 '+W.siege[0]+' · ✅ '+W.richtig[0]+'</p>'+z.filter(r=>r.klasse===k).sort((a,b)=>b.siege-a.siege||b.punkte-a.punkte).slice(0,10).map((r,i)=>'<p class="rang"><span>'+med(i)+' '+esc(r.name)+'</span><b>🏆 '+r.siege+' · ✅ '+r.punkte+'</b></p>').join('')+'</div>').join('');
  };
  zeige('<h1>🏆</h1>'+block(d.zeilen.filter(r=>r.woche===d.woche),T('liga'))+block(d.zeilen.filter(r=>r.woche!==d.woche),T('vorwoche'))+'<button id="z">'+T('zurueck')+'</button>');
  klick('z',start);
}

/* Einstellung vom Server holen; ist supabase.sql noch alt, ist alles erlaubt. */
async function einstellung(){
  let neu;try{neu=(await rpc('md_einstellung',{}))!==false;}catch(x){if(x!=='nichtfrei')return;neu=false;}
  if(neu===nur1)return;nur1=neu;merk('md_nur1',neu);
  if(!duell&&document.getElementById('taf')){namen();start();}
}
einstellung();

/* Einstieg: ?liga = Rangliste, ?duell=CODE = Einladung, #k=CODE.token = eigenes Duell auf neuem Gerät */
const k=location.hash.match(/^#k=([A-Z0-9]+)\.([0-9a-f-]+)$/i), einl=new URLSearchParams(location.search).get('duell');
if(k){const e={code:k[1].toUpperCase(),token:k[2]};merkeDuell(e);oeffne(e);}
else if(einl)beitreten(einl.trim().toUpperCase());
else if(new URLSearchParams(location.search).has('liga'))liga();
else start();
})();
