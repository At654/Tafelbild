/* Texte für den Plakat-Führerschein (Deutsch + ES · PT · RU · UK · VI · AR · TR).
   Reihenfolge der Übersetzungen in jedem Array: es, pt, ru, uk, vi, ar, tr.  Das Deutsche gilt.
   Keine Tigrinya-Fassung (wird nicht mehr gebraucht). Übersetzungen maschinell erstellt – Stichprobe durch Muttersprachler empfohlen. */
const L = ['es', 'pt', 'ru', 'uk', 'vi', 'ar', 'tr'];
const NAMES = { de: 'Deutsch', es: 'Español', pt: 'Português', ru: 'Русский', uk: 'Українська', vi: 'Tiếng Việt', ar: 'العربية', tr: 'Türkçe' };
const FLAG = { de: '🇩🇪', es: '🇪🇸', pt: '🇵🇹', ru: '🇷🇺', uk: '🇺🇦', vi: '🇻🇳', ar: '🇸🇦', tr: '🇹🇷' };
const T = (de, es, pt, ru, uk, vi, ar, tr) => ({ de, es, pt, ru, uk, vi, ar, tr });

/* Die 6 Grundsätze: Name + Regel */
const G = [
  { ic: '🔠', n: T('Großer Titel', 'Título grande', 'Título grande', 'Крупный заголовок', 'Великий заголовок', 'Tiêu đề lớn', 'عنوان كبير', 'Büyük başlık'),
    r: T('Der Titel ist groß und kurz. Man kann ihn aus 3 Metern lesen.', 'El título es grande y corto. Se puede leer desde 3 metros.', 'O título é grande e curto. Dá para ler a 3 metros de distância.', 'Заголовок крупный и короткий. Его можно прочитать с расстояния 3 метра.', 'Заголовок великий і короткий. Його можна прочитати з відстані 3 метри.', 'Tiêu đề to và ngắn. Đứng cách 3 mét vẫn đọc được.', 'العنوان كبير وقصير. يمكن قراءته من مسافة 3 أمتار.', 'Başlık büyük ve kısadır. 3 metreden okunabilir.') },
  { ic: '✂️', n: T('Wenig Text', 'Poco texto', 'Pouco texto', 'Мало текста', 'Мало тексту', 'Ít chữ', 'نص قليل', 'Az metin'),
    r: T('Nur Stichworte, keine langen Sätze.', 'Solo palabras clave, sin frases largas.', 'Só palavras-chave, sem frases longas.', 'Только ключевые слова, без длинных предложений.', 'Лише ключові слова, без довгих речень.', 'Chỉ dùng từ khóa, không viết câu dài.', 'كلمات مفتاحية فقط، بدون جمل طويلة.', 'Sadece anahtar kelimeler, uzun cümleler yok.') },
  { ic: '🖼️', n: T('Bild statt Text', 'Imagen en vez de texto', 'Imagem em vez de texto', 'Картинка вместо текста', 'Малюнок замість тексту', 'Hình ảnh thay cho chữ', 'صورة بدل النص', 'Yazı yerine resim'),
    r: T('Ein Bild oder Symbol sagt mehr als drei Sätze.', 'Una imagen o un símbolo dice más que tres frases.', 'Uma imagem ou um símbolo diz mais do que três frases.', 'Картинка или символ говорят больше, чем три предложения.', 'Малюнок або символ скаже більше, ніж три речення.', 'Một hình ảnh hay biểu tượng nói được nhiều hơn ba câu.', 'الصورة أو الرمز تقول أكثر من ثلاث جمل.', 'Bir resim ya da simge üç cümleden fazlasını anlatır.') },
  { ic: '🎨', n: T('Wenige Farben', 'Pocos colores', 'Poucas cores', 'Мало цветов', 'Мало кольорів', 'Ít màu', 'ألوان قليلة', 'Az renk'),
    r: T('Höchstens 3 Farben. Die Schrift hebt sich klar vom Hintergrund ab.', 'Como máximo 3 colores. La letra se distingue bien del fondo.', 'No máximo 3 cores. A letra destaca-se bem do fundo.', 'Не больше 3 цветов. Шрифт чётко виден на фоне.', 'Не більше 3 кольорів. Шрифт чітко видно на тлі.', 'Tối đa 3 màu. Chữ nổi rõ trên nền.', '3 ألوان على الأكثر. الخط واضح على الخلفية.', 'En fazla 3 renk. Yazı arka plandan net ayrılır.') },
  { ic: '📐', n: T('Klarer Aufbau', 'Estructura clara', 'Estrutura clara', 'Чёткая структура', 'Чітка структура', 'Bố cục rõ ràng', 'ترتيب واضح', 'Düzenli yerleşim'),
    r: T('Das Wichtigste ist groß. Zwischen den Teilen ist Platz. Man liest von oben nach unten.', 'Lo más importante es grande. Hay espacio entre las partes. Se lee de arriba abajo.', 'O mais importante é grande. Há espaço entre as partes. Lê-se de cima para baixo.', 'Самое важное – крупно. Между частями есть пространство. Читают сверху вниз.', 'Найважливіше – великим шрифтом. Між частинами є місце. Читають згори вниз.', 'Điều quan trọng nhất viết to. Giữa các phần có khoảng trống. Đọc từ trên xuống dưới.', 'الأهم يُكتب بحجم كبير. توجد مسافة بين الأجزاء. نقرأ من الأعلى إلى الأسفل.', 'En önemli şey büyük yazılır. Bölümler arasında boşluk vardır. Yukarıdan aşağıya okunur.') },
  { ic: '📣', n: T('Absender und Aufforderung', 'Remitente y llamada a la acción', 'Remetente e apelo à ação', 'Автор и призыв', 'Автор і заклик', 'Người làm và lời kêu gọi', 'الجهة المعلِنة والدعوة للتصرف', 'Hazırlayan ve çağrı'),
    r: T('Wer macht das Plakat? Und was sollen die Leser tun?', '¿Quién hace el cartel? ¿Y qué deben hacer los lectores?', 'Quem faz o cartaz? E o que devem fazer os leitores?', 'Кто сделал плакат? И что должны сделать читатели?', 'Хто зробив плакат? І що мають зробити читачі?', 'Ai làm áp phích này? Và người đọc nên làm gì?', 'من صنع الملصق؟ وماذا يجب أن يفعل القرّاء؟', 'Afişi kim hazırladı? Okuyanlar ne yapmalı?') },
];

/* Oberfläche und Druckbögen */
const U = {
  title: T('Plakat-Führerschein', 'Carné de carteles', 'Carta de cartazes', 'Права на плакаты', 'Права на плакати', 'Bằng lái áp phích', 'رخصة الملصقات', 'Afiş ehliyeti'),
  sub: T('Wie macht man ein gutes Plakat?', '¿Cómo se hace un buen cartel?', 'Como se faz um bom cartaz?', 'Как сделать хороший плакат?', 'Як зробити гарний плакат?', 'Làm thế nào để có một áp phích đẹp?', 'كيف نصنع ملصقًا جيدًا؟', 'İyi bir afiş nasıl yapılır?'),
  s1: T('1 · Das schlechteste Plakat der Welt', '1 · El peor cartel del mundo', '1 · O pior cartaz do mundo', '1 · Самый плохой плакат в мире', '1 · Найгірший плакат у світі', '1 · Áp phích tệ nhất thế giới', '1 · أسوأ ملصق في العالم', '1 · Dünyanın en kötü afişi'),
  s1t: T('Tippe auf die Fehler. Es sind 6!', 'Toca los errores. ¡Son 6!', 'Toque nos erros. São 6!', 'Нажми на ошибки. Их 6!', 'Натисни на помилки. Їх 6!', 'Chạm vào các lỗi. Có 6 lỗi!', 'المس الأخطاء. عددها 6!', 'Hatalara dokun. 6 tane var!'),
  found: T('Gefunden: {n} von 6', 'Encontrados: {n} de 6', 'Encontrados: {n} de 6', 'Найдено: {n} из 6', 'Знайдено: {n} з 6', 'Đã tìm: {n}/6', 'تم العثور على {n} من 6', 'Bulunan: {n} / 6'),
  all: T('Alle 6 Fehler gefunden!', '¡Has encontrado los 6 errores!', 'Encontraste os 6 erros!', 'Все 6 ошибок найдены!', 'Усі 6 помилок знайдено!', 'Đã tìm đủ 6 lỗi!', 'وجدتَ كل الأخطاء الستة!', '6 hatanın hepsini buldun!'),
  better: T('Besseres Plakat zeigen', 'Mostrar el cartel mejor', 'Mostrar o cartaz melhor', 'Показать лучший плакат', 'Показати кращий плакат', 'Xem áp phích tốt hơn', 'عرض الملصق الأفضل', 'Daha iyi afişi göster'),
  worse: T('Schlechtes Plakat zeigen', 'Mostrar el cartel malo', 'Mostrar o cartaz ruim', 'Показать плохой плакат', 'Показати поганий плакат', 'Xem áp phích tệ', 'عرض الملصق السيئ', 'Kötü afişi göster'),
  s2: T('2 · Die 6 Grundsätze', '2 · Los 6 principios', '2 · Os 6 princípios', '2 · 6 правил', '2 · 6 правил', '2 · 6 nguyên tắc', '2 · المبادئ الستة', '2 · 6 ilke'),
  s3: T('3 · Welches Plakat ist besser?', '3 · ¿Qué cartel es mejor?', '3 · Qual cartaz é melhor?', '3 · Какой плакат лучше?', '3 · Який плакат кращий?', '3 · Áp phích nào tốt hơn?', '3 · أي ملصق أفضل؟', '3 · Hangi afiş daha iyi?'),
  s3t: T('Tippe auf das bessere Plakat.', 'Toca el cartel mejor.', 'Toque no cartaz melhor.', 'Нажми на лучший плакат.', 'Натисни на кращий плакат.', 'Chạm vào áp phích tốt hơn.', 'المس الملصق الأفضل.', 'Daha iyi afişe dokun.'),
  right: T('Richtig!', '¡Correcto!', 'Certo!', 'Верно!', 'Правильно!', 'Đúng rồi!', 'صحيح!', 'Doğru!'),
  wrong: T('Nicht ganz.', 'No exactamente.', 'Não exatamente.', 'Не совсем.', 'Не зовсім.', 'Chưa đúng.', 'ليس تمامًا.', 'Pek değil.'),
  next: T('Weiter', 'Siguiente', 'Seguinte', 'Дальше', 'Далі', 'Tiếp', 'التالي', 'Devam'),
  rule: T('Grundsatz', 'Principio', 'Princípio', 'Правило', 'Правило', 'Nguyên tắc', 'المبدأ', 'İlke'),
  score: T('Punkte: {n} von 6', 'Puntos: {n} de 6', 'Pontos: {n} de 6', 'Баллы: {n} из 6', 'Бали: {n} з 6', 'Điểm: {n}/6', 'النقاط: {n} من 6', 'Puan: {n} / 6'),
  name: T('Dein Name', 'Tu nombre', 'O teu nome', 'Твоё имя', 'Твоє ім’я', 'Tên của bạn', 'اسمك', 'Adın'),
  certP: T('{name} kennt die 6 Grundsätze für gute Plakate.', '{name} conoce los 6 principios de un buen cartel.', '{name} conhece os 6 princípios de um bom cartaz.', '{name} знает 6 правил хорошего плаката.', '{name} знає 6 правил гарного плаката.', '{name} biết 6 nguyên tắc của một áp phích đẹp.', '{name} يعرف المبادئ الستة للملصق الجيد.', '{name} iyi bir afişin 6 ilkesini biliyor.'),
  fail: T('Noch nicht bestanden. Ab 5 Punkten gibt es den Führerschein. Versuch es nochmal!', 'Aún no aprobado. Desde 5 puntos recibes el carné. ¡Inténtalo otra vez!', 'Ainda não passou. A partir de 5 pontos recebes a carta. Tenta outra vez!', 'Пока не сдано. Права выдаются от 5 баллов. Попробуй ещё раз!', 'Ще не складено. Права видають від 5 балів. Спробуй ще раз!', 'Chưa đạt. Từ 5 điểm trở lên mới có bằng. Hãy thử lại!', 'لم تنجح بعد. الرخصة من 5 نقاط فأكثر. حاول مرة أخرى!', 'Henüz geçemedin. Ehliyet için en az 5 puan gerekir. Tekrar dene!'),
  print: T('Drucken', 'Imprimir', 'Imprimir', 'Печать', 'Друк', 'In', 'طباعة', 'Yazdır'),
  again: T('Nochmal', 'Otra vez', 'Outra vez', 'Ещё раз', 'Ще раз', 'Làm lại', 'مرة أخرى', 'Tekrar'),
  /* Druckbögen */
  chk: T('Checkliste: Mein Plakat', 'Lista de control: mi cartel', 'Lista de verificação: o meu cartaz', 'Чек-лист: мой плакат', 'Чек-лист: мій плакат', 'Danh sách kiểm tra: áp phích của tôi', 'قائمة التحقق: ملصقي', 'Kontrol listesi: Afişim'),
  gw: T('Gallery Walk: Bewertungsbogen', 'Gallery Walk: hoja de evaluación', 'Gallery Walk: ficha de avaliação', 'Gallery Walk: лист оценки', 'Gallery Walk: аркуш оцінювання', 'Gallery Walk: phiếu đánh giá', 'جولة المعرض: ورقة التقييم', 'Galeri gezisi: değerlendirme formu'),
  gwHow: T('Gehe von Plakat zu Plakat. Schreibe 2, 1 oder 0 in das Feld.', 'Ve de cartel en cartel. Escribe 2, 1 o 0 en la casilla.', 'Vai de cartaz em cartaz. Escreve 2, 1 ou 0 no campo.', 'Переходи от плаката к плакату. Запиши 2, 1 или 0 в клетку.', 'Переходь від плаката до плаката. Запиши 2, 1 або 0 у клітинку.', 'Đi từng áp phích một. Ghi 2, 1 hoặc 0 vào ô.', 'انتقل من ملصق إلى آخر. اكتب 2 أو 1 أو 0 في الخانة.', 'Afişten afişe git. Kutuya 2, 1 ya da 0 yaz.'),
  gwKey: T('2 = ganz erfüllt · 1 = teilweise · 0 = fehlt', '2 = cumplido · 1 = en parte · 0 = falta', '2 = cumprido · 1 = em parte · 0 = falta', '2 = выполнено · 1 = частично · 0 = нет', '2 = виконано · 1 = частково · 0 = немає', '2 = đạt · 1 = một phần · 0 = thiếu', '2 = محقق · 1 = جزئيًا · 0 = ناقص', '2 = tamam · 1 = kısmen · 0 = eksik'),
  poster: T('Plakat', 'Cartel', 'Cartaz', 'Плакат', 'Плакат', 'Áp phích', 'ملصق', 'Afiş'),
  sum: T('Summe', 'Suma', 'Soma', 'Сумма', 'Сума', 'Tổng', 'المجموع', 'Toplam'),
  good: T('Das gefällt mir:', 'Esto me gusta:', 'Isto agrada-me:', 'Мне нравится:', 'Мені подобається:', 'Tôi thích:', 'يعجبني:', 'Beğendiğim:'),
  tip: T('Mein Tipp:', 'Mi consejo:', 'A minha dica:', 'Мой совет:', 'Моя порада:', 'Lời khuyên của tôi:', 'نصيحتي:', 'Önerim:'),
  frame: T('Ich sehe … · Das finde ich gut, weil … · Noch besser wäre …', 'Veo … · Me gusta porque … · Sería aún mejor …', 'Vejo … · Gosto porque … · Ficaria ainda melhor …', 'Я вижу … · Мне нравится, потому что … · Было бы ещё лучше …', 'Я бачу … · Мені подобається, бо … · Було б ще краще …', 'Tôi thấy … · Tôi thích vì … · Sẽ còn tốt hơn nếu …', 'أرى … · يعجبني لأن … · سيكون أفضل لو …', 'Şunu görüyorum … · Beğendim çünkü … · Daha da iyisi …'),
  grp: T('Gruppe:', 'Grupo:', 'Grupo:', 'Группа:', 'Група:', 'Nhóm:', 'المجموعة:', 'Grup:'),
  topic: T('Thema:', 'Tema:', 'Tema:', 'Тема:', 'Тема:', 'Chủ đề:', 'الموضوع:', 'Konu:'),
  sketch: T('Skizze (A4): erst planen, dann gestalten', 'Boceto (A4): primero planificar, luego diseñar', 'Esboço (A4): primeiro planear, depois criar', 'Эскиз (A4): сначала план, потом оформление', 'Ескіз (A4): спочатку план, потім оформлення', 'Phác thảo (A4): lên kế hoạch trước, làm sau', 'رسم أولي (A4): خطّط أولًا ثم صمّم', 'Taslak (A4): önce planla, sonra tasarla'),
  ask: T('Frage an mein Plakat:', 'Pregunta para mi cartel:', 'Pergunta para o meu cartaz:', 'Вопрос к моему плакату:', 'Питання до мого плаката:', 'Câu hỏi cho áp phích của tôi:', 'سؤال لملصقي:', 'Afişime soru:'),
};

module.exports = { L, NAMES, FLAG, G, U, T };
