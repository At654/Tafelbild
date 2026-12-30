/* Von mau bis wow: geheime Zahlen, Antworten erfinden, eine Person sortiert. Gemeinsames Spiel. */
(function(){
"use strict";
const W=Kiste.W;
/* Themen: de|vi|ar|es|pt|uk */
const THEMEN=`Begrüßung im Laden|Lời chào khách ở cửa hàng|التحية في المتجر|Saludo en la tienda|Cumprimento na loja|Привітання в магазині
Verabschiedung an der Kasse|Lời tạm biệt ở quầy thu ngân|التوديع عند الصندوق|Despedida en la caja|Despedida na caixa|Прощання біля каси
Satz im Verkaufsgespräch|Một câu khi tư vấn bán hàng|جملة أثناء حوار البيع|Frase al vender|Frase numa venda|Фраза під час продажу
Antwort auf „Wo finde ich die Milch?“|Trả lời câu “Sữa ở đâu?”|الرد على «أين أجد الحليب؟»|Respuesta a «¿Dónde está la leche?»|Resposta a «Onde está o leite?»|Відповідь на «Де молоко?»
Reaktion auf eine Reklamation|Phản ứng khi khách khiếu nại|رد الفعل على شكوى|Reacción ante una queja|Reação a uma reclamação|Реакція на скаргу
Schaufenster-Idee|Ý tưởng trang trí tủ kính|فكرة لواجهة المحل|Idea para el escaparate|Ideia para a montra|Ідея для вітрини
Werbespruch|Câu quảng cáo|شعار إعلاني|Eslogan publicitario|Slogan publicitário|Рекламний слоган
Aktion für den Sommerschlussverkauf|Chương trình xả hàng cuối hè|عرض تصفية الصيف|Oferta de rebajas de verano|Promoção de saldos de verão|Акція літнього розпродажу
Geschenk für Stammkunden|Quà cho khách quen|هدية للزبائن الدائمين|Regalo para clientes fijos|Oferta para clientes habituais|Подарунок постійним клієнтам
Zusatzverkauf zu Schuhen|Bán kèm khi khách mua giày|منتج إضافي مع الأحذية|Venta extra con zapatos|Venda extra com sapatos|Додатковий продаж до взуття
Ordnung im Lager|Sự ngăn nắp trong kho|النظام في المستودع|Orden en el almacén|Arrumação no armazém|Порядок на складі
Arbeitskleidung|Đồng phục làm việc|ملابس العمل|Ropa de trabajo|Roupa de trabalho|Робочий одяг
Pausensnack|Đồ ăn vặt giờ nghỉ|وجبة خفيفة في الاستراحة|Tentempié del descanso|Lanche da pausa|Перекус на перерві
Musik im Laden|Nhạc trong cửa hàng|الموسيقى في المتجر|Música en la tienda|Música na loja|Музика в магазині
Geruch in einem Geschäft|Mùi trong cửa hàng|رائحة داخل متجر|Olor en una tienda|Cheiro numa loja|Запах у магазині
Entschuldigung, wenn man zu spät kommt|Lời xin lỗi khi đi muộn|اعتذار عن التأخير|Excusa por llegar tarde|Desculpa por chegar atrasado|Пояснення запізнення
Frage an den Chef am ersten Tag|Câu hỏi cho sếp ngày đầu|سؤال للمدير في أول يوم|Pregunta al jefe el primer día|Pergunta ao chefe no primeiro dia|Запитання начальнику в перший день
Hilfe für neue Azubis|Giúp đỡ học viên mới|مساعدة المتدربين الجدد|Ayuda a aprendices nuevos|Ajuda a novos aprendizes|Допомога новим учням
Idee gegen lange Schlangen|Ý tưởng giảm xếp hàng dài|فكرة ضد الطوابير الطويلة|Idea contra las colas largas|Ideia contra filas longas|Ідея проти довгих черг
Lob von der Kundschaft|Lời khen của khách|مديح من الزبون|Elogio de un cliente|Elogio de um cliente|Похвала від покупця
Verpackung für ein Geschenk|Cách gói quà|تغليف هدية|Envoltorio de regalo|Embrulho de presente|Пакування подарунка
Frühstück|Bữa sáng|الفطور|Desayuno|Pequeno-almoço|Сніданок
Ausflugsziel mit der Klasse|Nơi đi chơi cùng lớp|مكان رحلة مع الصف|Excursión con la clase|Passeio com a turma|Поїздка з класом
Haustier|Thú cưng|حيوان أليف|Mascota|Animal de estimação|Домашній улюбленець
Superkraft im Verkauf|Siêu năng lực khi bán hàng|قوة خارقة في البيع|Superpoder para vender|Superpoder para vender|Суперсила в торгівлі
Wetter für den Weg zur Arbeit|Thời tiết trên đường đi làm|الطقس في الطريق إلى العمل|Tiempo para ir al trabajo|Tempo para ir trabalhar|Погода дорогою на роботу
Plan für den Samstagabend|Kế hoạch tối thứ Bảy|خطة مساء السبت|Plan del sábado noche|Plano de sábado à noite|План на вечір суботи
Essen in der Kantine|Món ăn ở căng tin|طعام المقصف|Comida del comedor|Comida da cantina|Їжа в їдальні
Ausrede für fehlende Hausaufgaben|Lý do chưa làm bài tập|عذر لعدم حل الواجب|Excusa por no hacer deberes|Desculpa por não fazer os trabalhos|Відмовка за невиконане домашнє
Wunsch ans Team|Mong muốn với cả nhóm|أمنية للفريق|Deseo para el equipo|Desejo para a equipa|Побажання команді
Durchsage im Supermarkt|Thông báo trong siêu thị|إعلان في السوبرماركت|Aviso en el supermercado|Anúncio no supermercado|Оголошення в супермаркеті
Angebot der Woche|Ưu đãi trong tuần|عرض الأسبوع|Oferta de la semana|Promoção da semana|Пропозиція тижня
Ware an der Kassenzone|Hàng bày cạnh quầy thu ngân|سلعة بجانب الصندوق|Producto junto a la caja|Produto junto à caixa|Товар біля каси
Souvenir aus Bremerhaven|Quà lưu niệm từ Bremerhaven|تذكار من بريمرهافن|Recuerdo de Bremerhaven|Lembrança de Bremerhaven|Сувенір із Бремергафена
Antwort, wenn etwas ausverkauft ist|Trả lời khi hết hàng|الرد عند نفاد السلعة|Respuesta si algo está agotado|Resposta quando algo esgotou|Відповідь, коли товар закінчився
Körpersprache beim Beraten|Ngôn ngữ cơ thể khi tư vấn|لغة الجسد أثناء النصيحة|Lenguaje corporal al asesorar|Linguagem corporal ao aconselhar|Мова тіла під час консультації
Start in den Arbeitstag|Cách bắt đầu ngày làm việc|بداية يوم العمل|Comienzo de la jornada|Começo do dia de trabalho|Початок робочого дня
Name für einen neuen Laden|Tên cho cửa hàng mới|اسم لمتجر جديد|Nombre para una tienda nueva|Nome para uma loja nova|Назва нового магазину
Lernen vor einer Klassenarbeit|Cách ôn trước bài kiểm tra|المذاكرة قبل الامتحان|Estudiar antes del examen|Estudar antes do teste|Підготовка до контрольної
Handyklingelton|Nhạc chuông điện thoại|نغمة الهاتف|Tono del móvil|Toque de telemóvel|Мелодія телефону
Überraschung für die Kollegin|Điều bất ngờ cho đồng nghiệp|مفاجأة لزميلة العمل|Sorpresa para una compañera|Surpresa para uma colega|Сюрприз для колеги`.split('\n').map(z=>{const a=z.split('|');return W(a[0],a[1],a[2],a[3],a[4],a[5]);});
/* nur private Version (Erwachsene), deutsch */
const PRIVAT=['Ausrede, um früher von der Party zu gehen','Anmachspruch an der Käsetheke','Satz beim Elternabend','Idee für den Betriebsausflug','Nachricht an die Nachbarn','Geschenk für die Schwiegereltern','Vorsatz fürs neue Jahr','Spruch auf dem eigenen T-Shirt','Ausrede für die Steuererklärung','Lied für die Karaoke','Titel der eigenen Biografie','Satz im Lehrerzimmer am Montag','Notlüge beim Friseur','Urlaub mit dem Kollegium','Erstes Date: Gesprächsthema','Kochversuch für Gäste','Ausrede gegen Sport','Spitzname für das eigene Auto'].map(x=>({de:x}));
/* Computer-Antworten: je Stufe 1..10 zwei allgemeine Sätze */
const S=[
['Schlimmer geht es gar nicht','Totale Katastrophe, bitte nie!'],
['Richtig peinlich','Da laufen alle weg'],
['Eher schwach','Naja, lieber nicht'],
['Ein bisschen langweilig','Geht so, mit wenig Mühe'],
['Ganz normal, wie immer','Okay, nicht mehr und nicht weniger'],
['Ordentlich, das passt','Solide, kann man machen'],
['Ziemlich gut','Da freut man sich'],
['Sehr gut, mit Lächeln','Stark, das merkt man sich'],
['Fast perfekt','Alle sind begeistert'],
['Das Beste der Welt!','Absoluter Wahnsinn, mit Applaus!']];
const TR={vi:['Tệ không thể tệ hơn|Thảm họa, xin đừng!','Ngượng thật sự|Ai cũng bỏ chạy','Hơi yếu|Ừm, thôi đừng','Hơi chán|Tàm tạm, ít cố gắng','Bình thường như mọi khi|Được, không hơn không kém','Khá ổn, hợp lý|Chắc chắn, làm được','Khá tốt|Thấy vui đấy','Rất tốt, kèm nụ cười|Hay, nhớ mãi','Gần như hoàn hảo|Ai cũng thích mê','Tuyệt nhất thế giới!|Đỉnh cao, vỗ tay!'],
ar:['لا يوجد أسوأ من هذا|كارثة، أبداً من فضلك!','محرج جداً|الكل يهرب','ضعيف نوعاً ما|لا، الأفضل ألا','ممل قليلاً|ماشي الحال بجهد قليل','عادي كالمعتاد|مقبول لا أكثر','جيد ومناسب|متين، لا بأس','جيد جداً نوعاً ما|يفرح القلب','ممتاز مع ابتسامة|قوي، لا يُنسى','شبه مثالي|الجميع متحمس','الأفضل في العالم!|رائع جداً مع تصفيق!'],
es:['Peor, imposible|Un desastre total, ¡nunca!','Da mucha vergüenza|Todos salen corriendo','Más bien flojo|Bueno, mejor no','Un poco aburrido|Regular, con poco esfuerzo','Normal, como siempre|Vale, ni más ni menos','Correcto, encaja|Sólido, se puede hacer','Bastante bueno|Da alegría','Muy bueno, con sonrisa|Genial, se recuerda','Casi perfecto|Todos encantados','¡Lo mejor del mundo!|¡Una locura, con aplausos!'],
pt:['Pior é impossível|Desastre total, nunca!','Mesmo embaraçoso|Todos fogem','Um pouco fraco|Bem, melhor não','Um pouco aborrecido|Assim-assim, pouco esforço','Normal, como sempre|Está bem, nem mais nem menos','Correto, serve|Sólido, pode ser','Bastante bom|Dá gosto','Muito bom, com um sorriso|Forte, fica na memória','Quase perfeito|Todos entusiasmados','O melhor do mundo!|Incrível, com aplausos!'],
uk:['Гірше не буває|Повна катастрофа, ніколи!','Дуже незручно|Усі тікають','Слабенько|Ну, краще не треба','Трохи нудно|Так собі, без зусиль','Звичайно, як завжди|Нормально, не більше','Пристойно, підходить|Надійно, можна','Досить добре|Це тішить','Дуже добре, з усмішкою|Сильно, запамʼятається','Майже ідеально|Усі в захваті','Найкраще у світі!|Шалено круто, з оплесками!']};
function botText(st,v,lang){const l=TR[lang];return l?l[st-1].split('|')[v]:S[st-1][v];}

const U={
 thema:W('{x}: von mau bis wow','{x}: từ dở đến tuyệt','{x}: من العادي إلى المذهل','{x}: de soso a genial','{x}: de fraco a fantástico','{x}: від «так собі» до «вау»','{x}: от «так себе» до «вау»','{x}: kötüden harikaya'),
 runde:W('Runde {a} von {b}','Vòng {a}/{b}','الجولة {a} من {b}','Ronda {a} de {b}','Ronda {a} de {b}','Раунд {a} з {b}','Раунд {a} из {b}','Tur {a}/{b}'),
 sortiert:W('{n} sortiert in dieser Runde.','Vòng này {n} sắp xếp.','{n} يرتّب في هذه الجولة.','{n} ordena en esta ronda.','{n} ordena nesta ronda.','У цьому раунді сортує {n}.','В этом раунде сортирует {n}.','Bu turda {n} sıralıyor.'),
 zahl:W('Deine geheime Zahl','Số bí mật của bạn','رقمك السري','Tu número secreto','O teu número secreto','Твоє таємне число','Твоё секретное число','Gizli sayın'),
 skala:W('1 = ganz mau · 10 = wow!','1 = rất dở · 10 = tuyệt vời!','1 = عادي جداً · 10 = مذهل!','1 = muy soso · 10 = ¡genial!','1 = muito fraco · 10 = fantástico!','1 = так собі · 10 = вау!','1 = так себе · 10 = вау!','1 = çok kötü · 10 = harika!'),
 denk:W('Denk dir eine Antwort aus, die zu deiner Zahl passt. Sag sie laut oder tippe sie. Nenne die Zahl nicht!','Nghĩ một câu trả lời hợp với số của bạn. Nói to hoặc gõ vào. Không nói ra con số!','فكّر في إجابة تناسب رقمك. قلها بصوت عالٍ أو اكتبها. لا تذكر الرقم!','Piensa una respuesta que encaje con tu número. Dila o escríbela. ¡No digas el número!','Pensa numa resposta que combine com o teu número. Diz ou escreve. Não digas o número!','Придумай відповідь під своє число. Скажи вголос або напиши. Число не називай!','Придумай ответ под своё число. Скажи вслух или напиши. Число не называй!','Sayına uyan bir cevap bul. Söyle veya yaz. Sayıyı söyleme!'),
 feld:W('Antwort (freiwillig)','Câu trả lời (không bắt buộc)','الإجابة (اختياري)','Respuesta (opcional)','Resposta (opcional)','Відповідь (за бажанням)','Ответ (по желанию)','Cevap (isteğe bağlı)'),
 fertig:W('Fertig ✔','Xong ✔','تم ✔','Listo ✔','Pronto ✔','Готово ✔','Готово ✔','Hazır ✔'),
 gesagt:W('🗣️ laut gesagt','🗣️ đã nói to','🗣️ قيلت بصوت عالٍ','🗣️ dicho en voz alta','🗣️ dito em voz alta','🗣️ сказано вголос','🗣️ сказано вслух','🗣️ sesli söylendi'),
 denkt:W('denkt noch …','đang nghĩ …','ما زال يفكر …','está pensando …','ainda está a pensar …','ще думає …','ещё думает …','düşünüyor …'),
 tippe:W('Wer hat jetzt die kleinste Zahl? Tippe auf die Person.','Ai đang có số nhỏ nhất? Bấm vào người đó.','من لديه أصغر رقم الآن؟ اضغط على الشخص.','¿Quién tiene ahora el número más bajo? Toca a la persona.','Quem tem agora o número mais baixo? Toca na pessoa.','У кого тепер найменше число? Натисни на людину.','У кого сейчас самое маленькое число? Нажми на человека.','Şimdi en küçük sayı kimde? Kişiye dokun.'),
 reihe:W('Reihenfolge','Thứ tự','الترتيب','Orden','Ordem','Порядок','Порядок','Sıra'),
 fehlerfrei:W('Alles richtig sortiert! 🎉','Sắp xếp đúng hết! 🎉','الترتيب كله صحيح! 🎉','¡Todo bien ordenado! 🎉','Tudo bem ordenado! 🎉','Усе відсортовано правильно! 🎉','Всё отсортировано верно! 🎉','Hepsi doğru sıralandı! 🎉'),
 fehler:W('Fehler in dieser Runde: {x}','Số lỗi vòng này: {x}','الأخطاء في هذه الجولة: {x}','Errores en esta ronda: {x}','Erros nesta ronda: {x}','Помилок у раунді: {x}','Ошибок в раунде: {x}','Bu turdaki hata: {x}'),
 weiter:W('Weiter','Tiếp','متابعة','Seguir','Continuar','Далі','Дальше','Devam'),
 endeGut:W('Ihr habt noch {x} Sterne.','Cả nhóm còn {x} sao.','بقي لكم {x} من النجوم.','Os quedan {x} estrellas.','Restam-vos {x} estrelas.','У вас залишилося зірок: {x}.','У вас осталось звёзд: {x}.','{x} yıldızınız kaldı.'),
 endeAus:W('Alle Sterne sind weg.','Đã hết sao.','نفدت كل النجوم.','No quedan estrellas.','Já não há estrelas.','Зірок не залишилося.','Звёзд не осталось.','Hiç yıldız kalmadı.')
};

function neueRunde(s){
  s.phase='antwort';s.sorter=s.runde%s.n;s.fehler=0;s.reihe=[];
  const z=s.zahlenbeutel.slice();for(let i=z.length-1;i>0;i--){const j=s.wurf[(s.runde*11+i)%s.wurf.length]%(i+1);[z[i],z[j]]=[z[j],z[i]];}
  let k=0;s.zahl=[];s.antw=[];
  for(let i=0;i<s.n;i++){s.zahl.push(i===s.sorter?null:z[k++]);s.antw.push(null);}
}
const offen=s=>s.zahl.map((_,i)=>i).filter(i=>i!==s.sorter&&!s.reihe.includes(i));

if(typeof document!=='undefined'&&document.createElement){
  const st=document.createElement('style');
  st.textContent=`.mw-k{background:#19294f;border-radius:14px;padding:14px;margin:10px 0;text-align:center}
.mw-thema{font-size:21px;font-weight:800;margin:6px 0}.mw-sterne{color:#ffd34d;font-size:20px;word-break:break-all}
.mw-zahl{display:inline-flex;align-items:center;justify-content:center;width:92px;height:92px;border-radius:50%;background:#ffd34d;color:#14264f;font-size:46px;font-weight:900}
.mw-z{display:flex;gap:10px;align-items:center;justify-content:space-between;width:100%;min-height:52px;margin-top:8px;padding:10px 12px;border-radius:12px;border:2px solid #4a5d8f;background:#0e1a38;color:#fff;font:16px system-ui,sans-serif;text-align:start;word-break:break-word}
button.mw-z{cursor:pointer;border-color:#ffd34d}.mw-z b{display:block}.mw-n{font-size:22px;font-weight:900;color:#ffd34d;min-width:30px;text-align:center}
.mw-falsch{border-color:#ff9d94;background:#4a1f2b}.mw-k input{width:100%;margin-top:8px}`;
  document.head.appendChild(st);
}

Kiste.spiel({
 icon:'🌟',
 name:W('Von mau bis wow','Từ dở đến tuyệt','من العادي إلى المذهل','De soso a genial','De fraco a fantástico','Від «так собі» до «вау»','От «так себе» до «вау»','Kötüden harikaya'),
 kurz:W('Alle zusammen: Erfindet Antworten zu geheimen Zahlen und sortiert sie richtig.','Cùng nhau chơi: nghĩ câu trả lời theo số bí mật rồi sắp xếp cho đúng.','العبوا معاً: ابتكروا إجابات لأرقام سرية ثم رتّبوها بشكل صحيح.','Todos juntos: inventad respuestas para números secretos y ordenadlas bien.','Todos juntos: inventem respostas para números secretos e ordenem-nas.','Разом: придумуйте відповіді до таємних чисел і правильно їх сортуйте.','Вместе: придумывайте ответы к секретным числам и правильно их сортируйте.','Hep birlikte: gizli sayılara cevap bulun ve doğru sıralayın.'),
 regeln:W(
 '<li>Alle spielen zusammen.</li><li>Eine Person sortiert. Die anderen bekommen eine geheime Zahl von 1 (mau) bis 10 (wow).</li><li>Zum Thema erfindet jede Person eine Antwort, die zu ihrer Zahl passt.</li><li>Die sortierende Person tippt die Antworten an: von der kleinsten zur größten Zahl.</li><li>Jeder Fehler kostet einen Stern.</li><li>Bleibt am Ende ein Stern übrig, habt ihr gewonnen.</li><li>Mit Fachfragen: Eine richtige Antwort bringt einen Stern zurück.</li>',
 '<li>Mọi người cùng một đội.</li><li>Một người sắp xếp. Những người khác nhận một số bí mật từ 1 (dở) đến 10 (tuyệt).</li><li>Theo chủ đề, mỗi người nghĩ một câu trả lời hợp với số của mình.</li><li>Người sắp xếp bấm vào các câu trả lời: từ số nhỏ nhất đến lớn nhất.</li><li>Mỗi lỗi mất một sao.</li><li>Cuối cùng còn một sao là thắng.</li><li>Có câu hỏi: trả lời đúng được lại một sao.</li>',
 '<li>الجميع يلعب معاً.</li><li>شخص واحد يرتّب. ويأخذ الآخرون رقماً سرياً من 1 (عادي) إلى 10 (مذهل).</li><li>حسب الموضوع يبتكر كل شخص إجابة تناسب رقمه.</li><li>من يرتّب يضغط على الإجابات: من أصغر رقم إلى أكبر رقم.</li><li>كل خطأ يكلّف نجمة.</li><li>إذا بقيت نجمة في النهاية فقد فزتم.</li><li>مع الأسئلة: الإجابة الصحيحة تعيد نجمة.</li>',
 '<li>Todos juegan juntos.</li><li>Una persona ordena. Las demás reciben un número secreto del 1 (soso) al 10 (genial).</li><li>Sobre el tema, cada persona inventa una respuesta que encaje con su número.</li><li>Quien ordena toca las respuestas: del número más bajo al más alto.</li><li>Cada error cuesta una estrella.</li><li>Si al final queda una estrella, habéis ganado.</li><li>Con preguntas: una respuesta correcta devuelve una estrella.</li>',
 '<li>Todos jogam juntos.</li><li>Uma pessoa ordena. As outras recebem um número secreto de 1 (fraco) a 10 (fantástico).</li><li>Sobre o tema, cada pessoa inventa uma resposta que combine com o seu número.</li><li>Quem ordena toca nas respostas: do número mais baixo ao mais alto.</li><li>Cada erro custa uma estrela.</li><li>Se no fim sobrar uma estrela, ganharam.</li><li>Com perguntas: uma resposta certa devolve uma estrela.</li>',
 '<li>Усі грають разом.</li><li>Одна людина сортує. Інші отримують таємне число від 1 (так собі) до 10 (вау).</li><li>До теми кожен придумує відповідь під своє число.</li><li>Той, хто сортує, натискає на відповіді: від найменшого числа до найбільшого.</li><li>Кожна помилка коштує одну зірку.</li><li>Якщо в кінці залишиться зірка, ви перемогли.</li><li>Із запитаннями: правильна відповідь повертає зірку.</li>',
 '<li>Все играют вместе.</li><li>Один сортирует. Остальные получают секретное число от 1 до 10.</li><li>К теме каждый придумывает ответ под своё число.</li><li>Ответы нажимают от самого маленького числа к самому большому.</li><li>Каждая ошибка стоит звезду.</li><li>Осталась звезда — вы выиграли.</li><li>Правильный ответ на вопрос возвращает звезду.</li>',
 '<li>Herkes birlikte oynar.</li><li>Bir kişi sıralar. Diğerleri 1 ile 10 arasında gizli bir sayı alır.</li><li>Herkes konuya, sayısına uyan bir cevap bulur.</li><li>Cevaplara en küçük sayıdan büyüğe doğru dokunulur.</li><li>Her hata bir yıldız götürür.</li><li>Sonda bir yıldız kalırsa kazanırsınız.</li><li>Doğru cevaplanan soru bir yıldız geri getirir.</li>'),
 min:3,max:8,geheim:true,botPause:1100,
 start(n,ctx){
  const runden=Math.max(4,Math.min(6,n)),max=Math.round(runden*(n-1)*0.35)+2;
  let liste=ctx.misch(THEMEN.map((_,i)=>i));
  if(!ctx.klasse)liste=ctx.misch(liste.concat(PRIVAT.map((_,i)=>100+i)));
  const s={n,runde:0,runden,stern:max,max,themen:liste.slice(0,runden),zahlenbeutel:[1,2,3,4,5,6,7,8,9,10],wurf:Array.from({length:97},()=>ctx.rnd(100000))};
  neueRunde(s);return s;
 },
 dran(s){
  if(s.phase==='antwort')return s.antw.map((_,i)=>i).filter(i=>i!==s.sorter&&!s.antw[i]);
  return s.phase==='fertig'?[]:[s.sorter];
 },
 zug(s,i,a,ctx){
  if(!a||typeof a!=='object')return false;
  if(a.a==='antwort'&&s.phase==='antwort'&&i!==s.sorter&&i>=0&&i<s.n&&!s.antw[i]){
   if(ctx.spieler[i]&&ctx.spieler[i].bot&&a.bot){s.antw[i]={st:Math.max(1,Math.min(10,a.bot|0)),v:a.v?1:0};}
   else s.antw[i]={x:String(a.text||'').trim().slice(0,80)};
   if(!this.dran(s).length)s.phase='sortieren';
   return true;
  }
  if(a.a==='waehle'&&s.phase==='sortieren'&&i===s.sorter){
   const o=offen(s);if(!o.includes(a.k))return false;
   if(o.some(j=>s.zahl[j]<s.zahl[a.k])){s.fehler++;s.stern=Math.max(0,s.stern-1);(s.falsch=s.falsch||[]).push(a.k);}
   s.reihe.push(a.k);
   if(!offen(s).length)s.phase='loesung';
   return true;
  }
  if(a.a==='weiter'&&s.phase==='loesung'&&i===s.sorter){
   if(a.bonus===true&&s.stern<s.max)s.stern++;
   if(s.stern<=0||s.runde+1>=s.runden){s.phase='fertig';return true;}
   s.runde++;s.falsch=[];neueRunde(s);return true;
  }
  return false;
 },
 sicht(s,i){
  const v=Object.assign({},s);delete v.wurf;delete v.themen;v.thema=s.themen[s.runde];
  v.zahl=s.zahl.map((z,j)=>j===i||s.reihe.includes(j)||s.phase==='loesung'||s.phase==='fertig'?z:null);
  return v;
 },
 bot(s,i,ctx){
  if(s.phase==='antwort'){
   const z=s.zahl[i];return{a:'antwort',bot:Math.max(1,Math.min(10,z+ctx.rnd(3)-1)),v:ctx.rnd(2)};
  }
  if(s.phase==='sortieren'){
   let best=null,w=1e9;
   for(const j of offen(s)){const an=s.antw[j]||{};
    /* Computer-Antworten kann er „lesen“; bei Menschen schätzt er nur ungefähr */
    const g=an.st?an.st+ctx.rnd(100)/100:(s.zahl[j]!=null?s.zahl[j]+ctx.rnd(5)-2:ctx.rnd(10));
    if(g<w){w=g;best=j;}}
   return{a:'waehle',k:best};
  }
  return{a:'weiter'};
 },
 ende(s){
  if(s.phase!=='fertig')return null;
  return{coop:true,gewonnen:s.stern>0,text:s.stern>0?U.endeGut:U.endeAus,vars:{x:s.stern}};
 },
 zeichne(el,s,api){
  const t=api.t,esc=api.esc,ich=api.ich,L=api.lokal;
  const th=s.thema>=100?PRIVAT[s.thema-100]:THEMEN[s.thema];
  const name=j=>api.spieler[j]?api.spieler[j].name:'?';
  const text=j=>{const a=s.antw[j];if(!a)return'<i>'+esc(t(U.denkt))+'</i>';
   if(a.st)return esc('„'+botText(a.st,a.v,api.lang)+'“');
   return a.x?'<bdi>„'+esc(a.x)+'“</bdi>':esc(t(U.gesagt));};
  const zeile=(j,knopf,zahl)=>{const f=(s.falsch||[]).includes(j),tag=knopf?'button':'div';
   return `<${tag} class="mw-z${f?' mw-falsch':''}" ${knopf?`data-k="${j}"`:''}><span><b>${esc(name(j))}</b>${text(j)}</span><span class="mw-n">${zahl}</span></${tag}>`;};
  let h=`<div class="mw-k"><div>${esc(t(U.runde,{a:s.runde+1,b:s.runden}))}</div><div class="mw-sterne" aria-label="${s.stern}/${s.max}">${'★'.repeat(s.stern)}${'☆'.repeat(s.max-s.stern)}</div>
<div class="mw-thema">${esc(t(U.thema,{x:t(th)}))}</div><div>${esc(t(U.skala))}</div><div><small>${esc(t(U.sortiert,{n:name(s.sorter)}))}</small></div></div>`;
  const andere=s.zahl.map((_,j)=>j).filter(j=>j!==s.sorter);
  if(s.phase==='antwort'){
   const mein=ich>=0&&ich!==s.sorter&&s.zahl[ich]!=null;
   if(mein)h+=`<div class="mw-k"><div>${esc(t(U.zahl))}</div><div class="mw-zahl">${s.zahl[ich]}</div>${!s.antw[ich]&&api.darf?`<p>${esc(t(U.denk))}</p><input id="mwText" maxlength="80" autocomplete="off" aria-label="${esc(t(U.feld))}" placeholder="${esc(t(U.feld))}"><button class="kiBtn" id="mwOk">${esc(t(U.fertig))}</button>`:''}</div>`;
   h+=andere.map(j=>zeile(j,false,s.antw[j]?'✔':'…')).join('');
  }else if(s.phase==='sortieren'){
   const o=offen(s),darf=api.darf&&ich===s.sorter;
   if(darf)h+=`<p class="kiHinweis">${esc(t(U.tippe))}</p>`;
   if(s.reihe.length)h+=`<h3>${esc(t(U.reihe))}</h3>`+s.reihe.map(j=>zeile(j,false,s.zahl[j])).join('')+'<hr>';
   h+=o.map(j=>zeile(j,darf,j===ich&&s.zahl[j]!=null?s.zahl[j]:'?')).join('');
  }else{
   h+=`<p class="kiHinweis">${esc(s.fehler?t(U.fehler,{x:s.fehler}):t(U.fehlerfrei))}</p>`+s.reihe.map(j=>zeile(j,false,s.zahl[j])).join('');
   if(s.phase==='loesung'&&api.darf)h+=`<button class="kiBtn" id="mwWeiter">${esc(t(U.weiter))}</button>`;
  }
  el.innerHTML=h;
  const inp=el.querySelector('#mwText');
  if(inp){const key=s.runde+'-'+ich;if(L.key!==key){L.key=key;L.txt='';L.fokus=false;}
   inp.value=L.txt;inp.oninput=()=>{L.txt=inp.value;};inp.onfocus=()=>{L.fokus=true;};
   if(L.fokus)inp.focus();
   const ok=()=>{L.fokus=false;const x=inp.value;L.txt='';api.send({a:'antwort',text:x});};
   el.querySelector('#mwOk').onclick=ok;inp.onkeydown=e=>{if(e.key==='Enter')ok();};}
  el.querySelectorAll('button[data-k]').forEach(b=>b.onclick=()=>{api.ton(500,.1);api.send({a:'waehle',k:+b.dataset.k});});
  const w=el.querySelector('#mwWeiter');
  if(w)w.onclick=()=>{if(api.klasse&&s.stern<s.max)api.frage(ok=>api.send({a:'weiter',bonus:ok===true}));else api.send({a:'weiter'});};
 }
});
})();
