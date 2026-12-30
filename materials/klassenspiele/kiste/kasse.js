/* Halt an Kasse 3! – Kundschaft kommt nacheinander: Ja, Ausweis oder Stopp? Danach kommt die Begründung. */
(function(){
"use strict";
const W=Kiste.W;
/* Antworten: 0 = Ja, 1 = Ausweis, 2 = Stopp. Themen: j Jugendschutz, f Geld prüfen, u Umtausch/Reklamation, z Zahlung */
const F=(th,z,r,text,grund)=>({th,z,r,text,grund});
const FAELLE=[
F('j','🍺👦',1,
 W('Ein junger Mann will Bier kaufen. Du weißt nicht: Ist er schon 16?','Một thanh niên trẻ muốn mua bia. Bạn không biết: cậu ấy đã đủ 16 tuổi chưa?','شاب صغير يريد شراء بيرة. لا تعرف: هل عمره 16 سنة؟','Un chico joven quiere comprar cerveza. No sabes si ya tiene 16.','Um rapaz novo quer comprar cerveja. Não sabes se já tem 16 anos.','Юнак хоче купити пиво. Ти не знаєш, чи йому вже є 16.','Юноша хочет купить пиво. Ты не знаешь, есть ли ему 16.','Genç bir adam bira almak istiyor. 16 yaşında mı, bilmiyorsun.'),
 W('Bier und Wein gibt es ab 16. Bei Zweifel musst du den Ausweis prüfen.','Bia và rượu vang chỉ bán từ 16 tuổi. Nếu nghi ngờ, bạn phải kiểm tra giấy tờ.','البيرة والنبيذ من عمر 16. عند الشك يجب فحص الهوية.','Cerveza y vino, desde los 16. Si dudas, tienes que pedir el carné.','Cerveja e vinho a partir dos 16. Em caso de dúvida, tens de ver a identificação.','Пиво й вино – з 16 років. Якщо є сумнів, треба перевірити посвідчення.','Пиво и вино – с 16 лет. Если сомневаешься, проверь удостоверение.','Bira ve şarap 16 yaşından itibaren satılır. Şüphe varsa kimlik kontrol etmelisin.')),
F('j','🚬🧑',1,
 W('Eine junge Frau möchte Zigaretten. Sie sieht aus wie 18 oder 19.','Một cô gái trẻ muốn mua thuốc lá. Trông cô ấy khoảng 18 hoặc 19 tuổi.','شابة تريد سجائر. تبدو في 18 أو 19 من عمرها.','Una chica joven quiere cigarrillos. Parece tener 18 o 19 años.','Uma jovem quer cigarros. Parece ter 18 ou 19 anos.','Молода жінка хоче сигарети. На вигляд їй 18 або 19.','Молодая женщина хочет сигареты. На вид ей 18 или 19.','Genç bir kadın sigara istiyor. 18 ya da 19 gibi görünüyor.'),
 W('Tabak gibt es erst ab 18. Du bist nicht sicher: Ausweis zeigen lassen.','Thuốc lá chỉ bán từ 18 tuổi. Bạn không chắc: hãy xem giấy tờ.','التبغ من عمر 18 فقط. لست متأكداً: اطلب الهوية.','El tabaco, solo desde los 18. No estás seguro: pide el carné.','Tabaco só a partir dos 18. Não tens certeza: pede a identificação.','Тютюн – лише з 18. Не впевнений – попроси посвідчення.','Табак – только с 18. Не уверен – попроси удостоверение.','Tütün ancak 18 yaşından itibaren. Emin değilsen kimlik iste.')),
F('j','🍷👴',0,
 W('Ein Mann mit grauen Haaren, ungefähr 70, kauft eine Flasche Wein.','Một người đàn ông tóc bạc, khoảng 70 tuổi, mua một chai rượu vang.','رجل أشيب، عمره حوالي 70 سنة، يشتري زجاجة نبيذ.','Un hombre con canas, de unos 70 años, compra una botella de vino.','Um homem de cabelo grisalho, com uns 70 anos, compra uma garrafa de vinho.','Чоловік із сивим волоссям, років 70, купує пляшку вина.','Мужчина с седыми волосами, лет 70, покупает бутылку вина.','Kır saçlı, 70 yaşlarında bir adam bir şişe şarap alıyor.'),
 W('Er ist sicher erwachsen. Du darfst verkaufen.','Ông ấy chắc chắn là người lớn. Bạn được phép bán.','هو بالغ بالتأكيد. يمكنك البيع.','Seguro que es adulto. Puedes venderlo.','É de certeza adulto. Podes vender.','Він точно дорослий. Можна продавати.','Он точно взрослый. Можно продавать.','Kesinlikle yetişkin. Satabilirsin.')),
F('j','🥃🧒',2,
 W('Ein Junge zeigt seinen Ausweis: Er ist 17. Er will Wodka kaufen.','Một cậu trai đưa giấy tờ: cậu ấy 17 tuổi. Cậu muốn mua vodka.','ولد يُظهر هويته: عمره 17. يريد شراء فودكا.','Un chico enseña su carné: tiene 17. Quiere comprar vodka.','Um rapaz mostra a identificação: tem 17 anos. Quer comprar vodca.','Хлопець показує посвідчення: йому 17. Він хоче купити горілку.','Парень показывает удостоверение: ему 17. Он хочет купить водку.','Bir genç kimliğini gösteriyor: 17 yaşında. Votka almak istiyor.'),
 W('Wodka ist Branntwein. Branntwein gibt es erst ab 18.','Vodka là rượu mạnh (Branntwein). Rượu mạnh chỉ bán từ 18 tuổi.','الفودكا مشروب كحولي قوي (Branntwein). لا يُباع إلا من عمر 18.','El vodka es un licor (Branntwein). Solo desde los 18.','A vodca é uma bebida destilada (Branntwein). Só a partir dos 18.','Горілка – міцний алкоголь (Branntwein). Він лише з 18.','Водка – крепкий алкоголь (Branntwein). Он только с 18.','Votka sert içkidir (Branntwein). Ancak 18 yaşından itibaren satılır.')),
F('j','🍾🧑',0,
 W('Ein Kunde zeigt seinen Ausweis: Er ist 16. Er kauft eine Flasche Sekt.','Một khách đưa giấy tờ: 16 tuổi. Người đó mua một chai rượu sủi (Sekt).','زبون يُظهر هويته: عمره 16. يشتري زجاجة نبيذ فوّار (Sekt).','Un cliente enseña su carné: tiene 16. Compra una botella de cava (Sekt).','Um cliente mostra a identificação: tem 16. Compra uma garrafa de espumante (Sekt).','Клієнт показує посвідчення: йому 16. Купує пляшку ігристого (Sekt).','Клиент показывает удостоверение: ему 16. Покупает бутылку игристого (Sekt).','Bir müşteri kimliğini gösteriyor: 16 yaşında. Bir şişe köpüklü şarap (Sekt) alıyor.'),
 W('Sekt, Wein und Bier darf man ab 16 kaufen.','Sekt, rượu vang và bia được mua từ 16 tuổi.','الـ Sekt والنبيذ والبيرة يمكن شراؤها من عمر 16.','El cava, el vino y la cerveza se pueden comprar desde los 16.','Espumante, vinho e cerveja podem ser comprados a partir dos 16.','Sekt, вино й пиво можна купувати з 16.','Sekt, вино и пиво можно покупать с 16.','Sekt, şarap ve bira 16 yaşından itibaren alınabilir.')),
F('j','📝🧒',2,
 W('Ein Kind hat einen Zettel: „Bitte 1 Schachtel Zigaretten für Mama."','Một đứa trẻ cầm tờ giấy: “Làm ơn bán 1 bao thuốc lá cho mẹ.”','طفل معه ورقة: «من فضلكم علبة سجائر لماما».','Un niño trae una nota: «Un paquete de tabaco para mamá, por favor».','Uma criança traz um bilhete: «Um maço de tabaco para a mãe, por favor».','Дитина має записку: «Будь ласка, пачку сигарет для мами».','У ребёнка записка: «Пожалуйста, пачку сигарет для мамы».','Bir çocuğun elinde not var: “Anneme 1 paket sigara lütfen.”'),
 W('Kinder bekommen keinen Tabak. Ein Zettel zählt nicht.','Trẻ em không được mua thuốc lá. Tờ giấy không có giá trị.','لا يُباع التبغ للأطفال. الورقة لا تكفي.','A los niños no se les vende tabaco. Una nota no vale.','Não se vende tabaco a crianças. Um bilhete não vale.','Дітям тютюн не продають. Записка не рахується.','Детям табак не продают. Записка не считается.','Çocuklara tütün satılmaz. Not geçerli değildir.')),
F('j','💨👧',2,
 W('Ein Mädchen sagt: „Ich bin 16. Die E-Zigarette ist doch ohne Nikotin!"','Một cô bé nói: “Em 16 tuổi. Thuốc lá điện tử này không có nicotine mà!”','فتاة تقول: «عمري 16. السيجارة الإلكترونية بدون نيكوتين!»','Una chica dice: «Tengo 16. ¡El cigarrillo electrónico no tiene nicotina!»','Uma rapariga diz: «Tenho 16. O cigarro eletrónico não tem nicotina!»','Дівчина каже: «Мені 16. Ця е-сигарета ж без нікотину!»','Девушка говорит: «Мне 16. Эта электронная сигарета без никотина!»','Bir kız diyor ki: “16 yaşındayım. E-sigara nikotinsiz!”'),
 W('E-Zigaretten und E-Shishas gibt es erst ab 18, auch ohne Nikotin.','Thuốc lá điện tử và shisha điện tử chỉ bán từ 18 tuổi, kể cả loại không nicotine.','السجائر والشيشة الإلكترونية من عمر 18 فقط، حتى بدون نيكوتين.','Cigarrillos y cachimbas electrónicas: desde los 18, también sin nicotina.','Cigarros e shishas eletrónicos só a partir dos 18, mesmo sem nicotina.','Е-сигарети й е-кальяни – лише з 18, навіть без нікотину.','Электронные сигареты и кальяны – только с 18, даже без никотина.','E-sigara ve e-nargile, nikotinsiz olsa da ancak 18 yaşından itibaren.')),
F('j','🍻🧔',2,
 W('Ein Erwachsener sagt: „Das Bier ist für die 14-Jährigen da draußen."','Một người lớn nói: “Bia này mua cho mấy đứa 14 tuổi ngoài kia.”','شخص بالغ يقول: «البيرة لأولاد عمرهم 14 في الخارج».','Un adulto dice: «La cerveza es para los de 14 que están fuera».','Um adulto diz: «A cerveja é para os miúdos de 14 lá fora».','Дорослий каже: «Пиво для 14-річних, що надворі».','Взрослый говорит: «Пиво для 14-летних, что на улице».','Bir yetişkin diyor ki: “Bira dışarıdaki 14 yaşındakiler için.”'),
 W('Du weißt: Kinder und Jugendliche unter 16 sollen das Bier trinken. Nicht verkaufen.','Bạn biết: người dưới 16 tuổi sẽ uống bia này. Không bán.','أنت تعلم أن من هم دون 16 سيشربونها. لا تبع.','Sabes que la van a beber menores de 16. No la vendas.','Sabes que menores de 16 vão beber. Não vendas.','Ти знаєш, що пити будуть діти до 16. Не продавай.','Ты знаешь, что пить будут дети младше 16. Не продавай.','16 yaşından küçüklerin içeceğini biliyorsun. Satma.')),
F('j','🎮🧒',1,
 W('Ein Junge will ein Spiel mit „USK 16" kaufen. Er sieht aus wie 14.','Một cậu bé muốn mua trò chơi ghi “USK 16”. Trông cậu khoảng 14 tuổi.','ولد يريد شراء لعبة عليها «USK 16». يبدو عمره 14.','Un chico quiere un juego «USK 16». Parece tener 14.','Um rapaz quer um jogo «USK 16». Parece ter 14 anos.','Хлопчик хоче купити гру «USK 16». На вигляд йому 14.','Мальчик хочет купить игру «USK 16». На вид ему 14.','Bir çocuk “USK 16” oyunu almak istiyor. 14 yaşında gibi.'),
 W('Die USK-Freigabe ist Pflicht. Ohne Ausweis mit 16 darfst du nicht verkaufen.','Giới hạn tuổi USK là bắt buộc. Không có giấy tờ chứng minh đủ 16 thì không được bán.','تصنيف USK ملزم. بدون هوية تثبت 16 سنة لا يجوز البيع.','La clasificación USK es obligatoria. Sin carné que diga 16, no se vende.','A classificação USK é obrigatória. Sem prova de 16 anos, não se vende.','Вікова позначка USK обов’язкова. Без посвідчення про 16 років не продавай.','Отметка USK обязательна. Без документа о 16 годах не продавай.','USK yaş sınırı zorunludur. 16 yaşı gösteren kimlik olmadan satılmaz.')),
F('j','🎆🧑',1,
 W('Kurz vor Silvester: Jemand sehr Junges will Raketen kaufen (Feuerwerk F2).','Sắp giao thừa: một người trông rất trẻ muốn mua pháo hoa loại F2.','قبل رأس السنة: شخص يبدو صغيراً جداً يريد ألعاباً نارية (F2).','Antes de Nochevieja: alguien muy joven quiere cohetes (pirotecnia F2).','Antes da passagem de ano: alguém muito jovem quer foguetes (fogo de artifício F2).','Перед Новим роком: хтось дуже юний хоче купити ракети (феєрверк F2).','Перед Новым годом: кто-то очень юный хочет купить ракеты (фейерверк F2).','Yılbaşından önce: çok genç biri roket (F2 havai fişek) almak istiyor.'),
 W('Feuerwerk der Klasse F2 gibt es erst ab 18. Erst den Ausweis prüfen.','Pháo hoa loại F2 chỉ bán từ 18 tuổi. Kiểm tra giấy tờ trước.','ألعاب F2 النارية من عمر 18 فقط. افحص الهوية أولاً.','La pirotecnia F2 es solo desde los 18. Primero pide el carné.','O fogo de artifício F2 é só a partir dos 18. Primeiro vê a identificação.','Феєрверк класу F2 – лише з 18. Спочатку перевір посвідчення.','Фейерверк класса F2 – только с 18. Сначала проверь удостоверение.','F2 sınıfı havai fişek ancak 18 yaşından itibaren. Önce kimlik kontrolü.')),
F('j','🎟️🧒',2,
 W('Ein 17-Jähriger möchte ein Rubbellos kaufen.','Một người 17 tuổi muốn mua vé số cào.','شخص عمره 17 يريد شراء بطاقة يانصيب بالكشط.','Alguien de 17 años quiere un rasca (lotería).','Um jovem de 17 anos quer uma raspadinha.','17-річний хоче купити лотерейний квиток зі стиральним шаром.','17-летний хочет купить моментальную лотерею.','17 yaşında biri kazı kazan almak istiyor.'),
 W('Glücksspiel ist für Minderjährige verboten. Lose erst ab 18.','Cờ bạc bị cấm với người dưới 18. Vé số chỉ từ 18 tuổi.','المقامرة ممنوعة على القاصرين. اليانصيب من عمر 18.','Los juegos de azar están prohibidos a menores. Lotería desde los 18.','Jogos de azar são proibidos a menores. Lotaria só a partir dos 18.','Азартні ігри заборонені неповнолітнім. Лотерея – з 18.','Азартные игры запрещены несовершеннолетним. Лотерея – с 18.','Şans oyunları reşit olmayanlara yasaktır. Bilet ancak 18 yaşından itibaren.')),
F('f','💶🔍',2,
 W('Ein 50-Euro-Schein fühlt sich glatt an. Das Wasserzeichen fehlt.','Tờ 50 euro sờ thấy trơn nhẵn. Không có hình chìm (Wasserzeichen).','ورقة 50 يورو ملمسها أملس. العلامة المائية غير موجودة.','Un billete de 50 € está liso. Falta la marca de agua.','Uma nota de 50 € está lisa. Falta a marca de água.','Купюра 50 євро гладка на дотик. Водяного знака немає.','Купюра 50 евро гладкая на ощупь. Водяного знака нет.','50 euroluk banknot dümdüz. Filigran yok.'),
 W('Verdacht auf Falschgeld: nicht annehmen. Ruhig bleiben, Chefin oder Kollegin holen.','Nghi tiền giả: không nhận. Bình tĩnh, gọi quản lý hoặc đồng nghiệp.','اشتباه بنقود مزيفة: لا تقبلها. ابقَ هادئاً واطلب المديرة أو زميلة.','Posible billete falso: no lo aceptes. Con calma, llama a la jefa o a una compañera.','Suspeita de nota falsa: não aceites. Com calma, chama a chefe ou uma colega.','Підозра на фальшиві гроші: не приймай. Спокійно поклич начальницю чи колегу.','Подозрение на фальшивку: не принимай. Спокойно позови начальницу или коллегу.','Sahte para şüphesi: kabul etme. Sakin ol, şefi ya da arkadaşını çağır.')),
F('f','💶✅',0,
 W('Du prüfst einen 20-Euro-Schein: Fühlen, Sehen, Kippen – alles stimmt.','Bạn kiểm tra tờ 20 euro: sờ, nhìn, nghiêng – tất cả đều đúng.','تفحص ورقة 20 يورو: اللمس والنظر والإمالة – كل شيء صحيح.','Revisas un billete de 20 €: tocar, mirar, girar. Todo está bien.','Verificas uma nota de 20 €: tocar, ver, inclinar. Está tudo certo.','Ти перевіряєш 20 євро: на дотик, на просвіт, під нахилом – усе гаразд.','Ты проверяешь 20 евро: на ощупь, на просвет, под наклоном – всё в порядке.','20 euroluk banknotu kontrol ediyorsun: dokun, bak, eğ – her şey doğru.'),
 W('Der Schein besteht die Prüfung „Fühlen – Sehen – Kippen". Du kannst ihn annehmen.','Tờ tiền đạt kiểm tra “Fühlen – Sehen – Kippen” (sờ – nhìn – nghiêng). Bạn có thể nhận.','الورقة اجتازت فحص «Fühlen – Sehen – Kippen». يمكنك قبولها.','El billete pasa la prueba «Fühlen – Sehen – Kippen» (tocar, mirar, girar). Acéptalo.','A nota passa o teste «Fühlen – Sehen – Kippen» (tocar, ver, inclinar). Podes aceitar.','Купюра пройшла перевірку «Fühlen – Sehen – Kippen». Її можна прийняти.','Купюра прошла проверку «Fühlen – Sehen – Kippen». Её можно принять.','Banknot “Fühlen – Sehen – Kippen” testinden geçti. Alabilirsin.')),
F('f','💶🔄',2,
 W('Ein Kunde will schnell wechseln, dann doch anders, dann wieder. Du wirst ganz durcheinander.','Một khách đòi đổi tiền nhanh, rồi đổi ý, rồi lại đổi. Bạn bắt đầu rối.','زبون يريد الصرف بسرعة، ثم يغيّر رأيه، ثم يغيّره مجدداً. تصبح مرتبكاً.','Un cliente quiere cambio rápido, luego otra cosa, luego otra. Te lías.','Um cliente quer trocar dinheiro depressa, depois muda, e muda outra vez. Ficas confuso.','Клієнт хоче швидко розміняти, потім інакше, потім знову. Ти плутаєшся.','Клиент хочет быстро разменять, потом иначе, потом снова. Ты путаешься.','Bir müşteri hızlıca para bozdurmak istiyor, sonra fikrini değiştiriyor, yine değiştiriyor. Kafan karışıyor.'),
 W('Vorsicht, Wechseltrick! Stoppen, Kasse schließen, Kollegin holen.','Cẩn thận, chiêu lừa đổi tiền! Dừng lại, đóng két, gọi đồng nghiệp.','انتبه، خدعة الصرف! توقف وأغلق الصندوق واطلب زميلة.','¡Cuidado, truco del cambio! Para, cierra la caja y llama a una compañera.','Cuidado, truque do troco! Para, fecha a caixa e chama uma colega.','Обережно, трюк із розміном! Зупинись, закрий касу, поклич колегу.','Осторожно, трюк с разменом! Остановись, закрой кассу, позови коллегу.','Dikkat, para bozdurma hilesi! Dur, kasayı kapat, arkadaşını çağır.')),
F('z','🧾😠',2,
 W('Nach dem Bezahlen sagt ein Kunde: „Ich habe mit 50 Euro bezahlt, nicht mit 20!"','Sau khi trả tiền, khách nói: “Tôi đưa 50 euro chứ không phải 20!”','بعد الدفع يقول زبون: «دفعت بـ50 يورو وليس 20!»','Después de pagar, un cliente dice: «¡Pagué con 50 €, no con 20!»','Depois de pagar, um cliente diz: «Paguei com 50 €, não com 20!»','Після оплати клієнт каже: «Я дав 50 євро, а не 20!»','После оплаты клиент говорит: «Я дал 50 евро, а не 20!»','Ödemeden sonra müşteri diyor ki: “20 değil, 50 euro verdim!”'),
 W('Nicht streiten, nicht selbst Geld geben. Kollegin holen: Kassensturz (Kasse zählen).','Không cãi, không tự đưa thêm tiền. Gọi đồng nghiệp: kiểm két (Kassensturz).','لا تجادل ولا تعطِ مالاً من نفسك. اطلب زميلة: جرد الصندوق (Kassensturz).','No discutas ni des dinero por tu cuenta. Llama a una compañera: arqueo de caja (Kassensturz).','Não discutas nem dês dinheiro por tua conta. Chama uma colega: contagem da caixa (Kassensturz).','Не сперечайся й не давай гроші сам. Поклич колегу: перерахунок каси (Kassensturz).','Не спорь и не давай деньги сам. Позови коллегу: пересчёт кассы (Kassensturz).','Tartışma, kendin para verme. Arkadaşını çağır: kasa sayımı (Kassensturz).')),
F('z','💳❌',2,
 W('Das Kartengerät zeigt: „Zahlung abgelehnt". Der Kunde will die Ware mitnehmen.','Máy quẹt thẻ báo: “Thanh toán bị từ chối”. Khách muốn mang hàng đi.','جهاز البطاقة يعرض: «تم رفض الدفع». الزبون يريد أخذ البضاعة.','El datáfono dice: «Pago rechazado». El cliente quiere llevarse el producto.','O terminal diz: «Pagamento recusado». O cliente quer levar o artigo.','Термінал показує: «Платіж відхилено». Клієнт хоче забрати товар.','Терминал показывает: «Платёж отклонён». Клиент хочет забрать товар.','Kart cihazı “Ödeme reddedildi” diyor. Müşteri ürünü götürmek istiyor.'),
 W('Ohne Zahlung keine Ware. Freundlich bitten: andere Karte oder bar bezahlen.','Chưa trả tiền thì không giao hàng. Lịch sự đề nghị: dùng thẻ khác hoặc tiền mặt.','لا بضاعة بدون دفع. اطلب بلطف: بطاقة أخرى أو نقداً.','Sin pago no hay producto. Pide con amabilidad otra tarjeta o efectivo.','Sem pagamento não há artigo. Pede com simpatia outro cartão ou dinheiro.','Без оплати немає товару. Чемно попроси іншу картку або готівку.','Без оплаты товара нет. Вежливо попроси другую карту или наличные.','Ödeme yoksa ürün yok. Kibarca başka kart ya da nakit iste.')),
F('z','💳👥',2,
 W('Ein Mann sagt: „Ich zahle mit der Girocard von meinem Nachbarn. Ich kenne die PIN."','Một người đàn ông nói: “Tôi trả bằng thẻ ngân hàng của hàng xóm. Tôi biết mã PIN.”','رجل يقول: «سأدفع ببطاقة جاري. أعرف الرقم السري».','Un hombre dice: «Pago con la tarjeta de mi vecino. Sé el PIN».','Um homem diz: «Pago com o cartão do meu vizinho. Sei o PIN».','Чоловік каже: «Плачу карткою сусіда. Я знаю PIN-код».','Мужчина говорит: «Плачу картой соседа. Я знаю PIN-код».','Bir adam diyor ki: “Komşumun banka kartıyla ödüyorum. Şifreyi biliyorum.”'),
 W('Die Girocard darf nur die Person benutzen, der sie gehört. Verdacht: nicht annehmen.','Chỉ chủ thẻ mới được dùng thẻ Girocard. Có nghi vấn: không nhận.','لا يستخدم البطاقة إلا صاحبها. هناك شك: لا تقبلها.','La tarjeta solo puede usarla su titular. Es sospechoso: no la aceptes.','O cartão só pode ser usado pelo titular. É suspeito: não aceites.','Карткою може користуватися лише власник. Підозріло: не приймай.','Картой может пользоваться только владелец. Подозрительно: не принимай.','Banka kartını yalnız sahibi kullanabilir. Şüpheli: kabul etme.')),
F('z','📱✅',0,
 W('Eine Kundin hält ihr Handy an das Gerät. Es zeigt: „Zahlung erfolgt".','Khách áp điện thoại vào máy. Máy báo: “Thanh toán thành công”.','زبونة تقرّب هاتفها من الجهاز. يعرض: «تم الدفع».','Una clienta acerca el móvil al datáfono. Sale: «Pago realizado».','Uma cliente aproxima o telemóvel do terminal. Aparece: «Pagamento efetuado».','Клієнтка прикладає телефон. Термінал: «Оплата пройшла».','Клиентка прикладывает телефон. Терминал: «Оплата прошла».','Bir müşteri telefonunu cihaza tutuyor. “Ödeme başarılı” yazıyor.'),
 W('Die Zahlung ist bestätigt. Ware und Bon geben.','Thanh toán đã được xác nhận. Giao hàng và hóa đơn.','تم تأكيد الدفع. أعطِ البضاعة والإيصال.','El pago está confirmado. Entrega el producto y el tique.','O pagamento está confirmado. Entrega o artigo e o talão.','Оплату підтверджено. Віддай товар і чек.','Оплата подтверждена. Отдай товар и чек.','Ödeme onaylandı. Ürünü ve fişi ver.')),
F('z','🎫📅',2,
 W('Ein Rabatt-Coupon ist seit einer Woche abgelaufen.','Phiếu giảm giá đã hết hạn một tuần.','قسيمة خصم انتهت صلاحيتها منذ أسبوع.','Un cupón de descuento caducó hace una semana.','Um cupão de desconto expirou há uma semana.','Купон на знижку прострочений на тиждень.','Купон на скидку просрочен на неделю.','Bir indirim kuponunun süresi bir hafta önce dolmuş.'),
 W('Der Rabatt-Coupon gilt nicht mehr. Freundlich Nein sagen oder die Chefin fragen.','Phiếu giảm giá không còn hiệu lực. Lịch sự từ chối hoặc hỏi quản lý.','القسيمة لم تعد صالحة. قل لا بلطف أو اسأل المديرة.','El cupón ya no vale. Di que no con amabilidad o pregunta a la jefa.','O cupão já não é válido. Diz que não com simpatia ou pergunta à chefe.','Купон уже не діє. Чемно відмов або запитай начальницю.','Купон уже не действует. Вежливо откажи или спроси начальницу.','Kupon artık geçersiz. Kibarca hayır de ya da şefe sor.')),
F('u','👕🧾',0,
 W('Laden-Regel: Umtausch 14 Tage mit Bon. Ein Pullover: 5 Tage alt, mit Bon und Etikett.','Quy định cửa hàng: đổi hàng trong 14 ngày kèm hóa đơn. Áo len: mua 5 ngày, còn hóa đơn và mác.','قاعدة المحل: التبديل خلال 14 يوماً مع الإيصال. كنزة: عمرها 5 أيام، مع الإيصال والبطاقة.','Norma de la tienda: cambio en 14 días con tique. Un jersey: 5 días, con tique y etiqueta.','Regra da loja: troca em 14 dias com talão. Uma camisola: 5 dias, com talão e etiqueta.','Правило магазину: обмін 14 днів із чеком. Светр: 5 днів, є чек і бирка.','Правило магазина: обмен 14 дней с чеком. Свитер: 5 дней, есть чек и бирка.','Mağaza kuralı: fişle 14 gün içinde değişim. Kazak: 5 günlük, fişi ve etiketi var.'),
 W('Alle Bedingungen sind erfüllt. Der Laden hat den Umtausch versprochen.','Đủ mọi điều kiện. Cửa hàng đã hứa cho đổi.','كل الشروط متوفرة. المحل وعد بالتبديل.','Cumple todas las condiciones. La tienda prometió el cambio.','Todas as condições estão cumpridas. A loja prometeu a troca.','Усі умови виконано. Магазин обіцяв обмін.','Все условия выполнены. Магазин обещал обмен.','Tüm şartlar tamam. Mağaza değişim sözü vermiş.')),
F('u','🧣🤷',2,
 W('Schild: „Kein Umtausch". Ein Schal hat keinen Fehler. Er gefällt nur nicht mehr.','Biển ghi: “Không đổi hàng”. Khăn không bị lỗi, khách chỉ không thích nữa.','لافتة: «لا تبديل». الوشاح سليم، لكنه لم يعد يعجبه.','Cartel: «No se admiten cambios». La bufanda no tiene defectos, solo ya no gusta.','Aviso: «Não há trocas». O cachecol não tem defeito, só já não agrada.','Табличка: «Обміну немає». Шарф без дефектів, просто більше не подобається.','Табличка: «Обмена нет». Шарф без дефектов, просто разонравился.','Tabela: “Değişim yok”. Atkı kusursuz, sadece artık beğenilmiyor.'),
 W('Ohne Fehler gibt es kein Recht auf Umtausch. Umtausch ist dann nur Kulanz.','Hàng không lỗi thì không có quyền đổi. Đổi chỉ là thiện chí (Kulanz).','بدون عيب لا يوجد حق في التبديل. التبديل مجرد مجاملة (Kulanz).','Sin defecto no hay derecho a cambio. El cambio sería solo cortesía (Kulanz).','Sem defeito não há direito a troca. Seria só cortesia (Kulanz).','Без дефекту права на обмін немає. Обмін – лише добра воля (Kulanz).','Без дефекта права на обмен нет. Обмен – лишь жест доброй воли (Kulanz).','Kusur yoksa değişim hakkı yoktur. Değişim yalnız iyi niyettir (Kulanz).')),
F('u','🔌🏦',0,
 W('Ein Toaster ist nach 3 Monaten kaputt. Kein Bon, aber der Kontoauszug zeigt den Kauf.','Máy nướng bánh hỏng sau 3 tháng. Không có hóa đơn, nhưng sao kê ngân hàng cho thấy đã mua.','محمصة تعطلت بعد 3 أشهر. لا إيصال، لكن كشف الحساب يثبت الشراء.','Una tostadora se rompe a los 3 meses. No hay tique, pero el extracto del banco muestra la compra.','Uma torradeira avaria após 3 meses. Sem talão, mas o extrato do banco mostra a compra.','Тостер зламався через 3 місяці. Чека немає, але виписка з банку показує покупку.','Тостер сломался через 3 месяца. Чека нет, но выписка из банка подтверждает покупку.','Ekmek kızartma makinesi 3 ay sonra bozuldu. Fiş yok ama banka ekstresi alışverişi gösteriyor.'),
 W('Reklamation annehmen. Ein Bon ist nicht Pflicht, der Kauf muss nur bewiesen sein.','Nhận khiếu nại. Không bắt buộc có hóa đơn, chỉ cần chứng minh được đã mua.','اقبل الشكوى. الإيصال ليس إلزامياً، يكفي إثبات الشراء.','Acepta la reclamación. El tique no es obligatorio, basta con probar la compra.','Aceita a reclamação. O talão não é obrigatório, basta provar a compra.','Прийми рекламацію. Чек не обов’язковий, достатньо довести покупку.','Прими рекламацию. Чек не обязателен, нужно лишь доказать покупку.','Şikâyeti kabul et. Fiş şart değil, satın alındığını kanıtlamak yeter.')),
F('u','🏷️👖',0,
 W('Eine reduzierte Hose: Nach 1 Woche geht die Naht auf. Vom Fehler wusste niemand.','Quần giảm giá: sau 1 tuần bị bung chỉ. Lúc mua không ai biết lỗi này.','بنطلون مخفّض: بعد أسبوع انفتقت الخياطة. لم يعلم أحد بالعيب.','Un pantalón rebajado: a la semana se abre la costura. Nadie sabía del defecto.','Umas calças em saldo: ao fim de 1 semana a costura abre. Ninguém sabia do defeito.','Штани зі знижкою: за тиждень розійшовся шов. Про дефект ніхто не знав.','Брюки со скидкой: через неделю разошёлся шов. О дефекте никто не знал.','İndirimli pantolon: 1 hafta sonra dikişi açıldı. Kusuru kimse bilmiyordu.'),
 W('Reklamation annehmen. Die Gewährleistung gilt auch für reduzierte Ware.','Nhận khiếu nại. Trách nhiệm bảo hành (Gewährleistung) áp dụng cả cho hàng giảm giá.','اقبل الشكوى. ضمان العيوب (Gewährleistung) يشمل البضاعة المخفّضة.','Acepta la reclamación. La garantía legal (Gewährleistung) también vale en rebajas.','Aceita a reclamação. A garantia legal (Gewährleistung) também vale em saldos.','Прийми рекламацію. Gewährleistung діє і на товар зі знижкою.','Прими рекламацию. Gewährleistung действует и на товар со скидкой.','Şikâyeti kabul et. Yasal garanti (Gewährleistung) indirimli üründe de geçerli.')),
F('u','📱💥',2,
 W('Eine Kundin hat ihr neues Handy fallen lassen. Das Glas ist kaputt. Sie will gratis ein neues.','Khách làm rơi điện thoại mới. Kính bị vỡ. Khách đòi đổi cái mới miễn phí.','زبونة أسقطت هاتفها الجديد فانكسر الزجاج. تريد هاتفاً جديداً مجاناً.','A una clienta se le cayó el móvil nuevo. El cristal está roto. Quiere uno nuevo gratis.','Uma cliente deixou cair o telemóvel novo. O vidro partiu. Quer um novo de graça.','Клієнтка впустила новий телефон. Скло розбилося. Хоче новий безкоштовно.','Клиентка уронила новый телефон. Стекло разбито. Хочет новый бесплатно.','Müşteri yeni telefonunu düşürmüş. Camı kırık. Bedava yenisini istiyor.'),
 W('Den Schaden hat sie selbst gemacht. Die Gewährleistung gilt nur für Mängel von Anfang an.','Khách tự làm hỏng. Gewährleistung chỉ áp dụng cho lỗi có từ lúc giao hàng.','هي من أحدثت الضرر. الضمان يشمل فقط العيوب الموجودة منذ البداية.','Ella causó el daño. La Gewährleistung cubre solo defectos que ya existían.','Foi ela que causou o dano. A Gewährleistung só cobre defeitos já existentes.','Вона сама пошкодила. Gewährleistung – лише для дефектів, що були з початку.','Она сама повредила. Gewährleistung – только за дефекты, бывшие изначально.','Hasarı kendisi yaptı. Gewährleistung yalnız baştan beri olan kusurlar içindir.')),
F('u','📺💸',2,
 W('Ein Radio ist nach 1 Monat defekt. Der Kunde will sofort sein Geld zurück.','Radio hỏng sau 1 tháng. Khách đòi trả lại tiền ngay.','راديو تعطل بعد شهر. الزبون يريد استرداد ماله فوراً.','Una radio falla al mes. El cliente quiere el dinero ya.','Um rádio avaria ao fim de 1 mês. O cliente quer já o dinheiro de volta.','Радіо зламалося через місяць. Клієнт хоче гроші назад негайно.','Радио сломалось через месяц. Клиент требует деньги сразу.','Radyo 1 ay sonra bozuldu. Müşteri hemen parasını istiyor.'),
 W('Zuerst Nacherfüllung: reparieren oder neues Gerät. Das Geld gibt es nicht sofort.','Trước hết là khắc phục (Nacherfüllung): sửa hoặc đổi máy mới. Chưa hoàn tiền ngay.','أولاً الإصلاح اللاحق (Nacherfüllung): تصليح أو جهاز جديد. لا استرداد فوري.','Primero Nacherfüllung: reparar o cambiar el aparato. El dinero no se devuelve enseguida.','Primeiro Nacherfüllung: reparar ou dar um aparelho novo. O dinheiro não é logo devolvido.','Спочатку Nacherfüllung: ремонт або новий прилад. Гроші не повертають одразу.','Сначала Nacherfüllung: ремонт или новый прибор. Деньги сразу не возвращают.','Önce Nacherfüllung: tamir ya da yeni cihaz. Para hemen iade edilmez.')),
F('u','🎧⏳',2,
 W('Kopfhörer sind nach 4 Jahren kaputt. Es gibt keine Garantie. Der Kunde will neue.','Tai nghe hỏng sau 4 năm. Không có bảo hành hãng (Garantie). Khách đòi cái mới.','سماعات تعطلت بعد 4 سنوات. لا توجد كفالة (Garantie). الزبون يريد جديدة.','Unos auriculares fallan a los 4 años. No hay garantía comercial. El cliente quiere otros.','Uns auscultadores avariam ao fim de 4 anos. Não há garantia comercial. O cliente quer novos.','Навушники зламалися через 4 роки. Гарантії (Garantie) немає. Клієнт хоче нові.','Наушники сломались через 4 года. Гарантии (Garantie) нет. Клиент хочет новые.','Kulaklık 4 yıl sonra bozuldu. Garantie yok. Müşteri yenisini istiyor.'),
 W('Die Gewährleistung dauert 2 Jahre. Sie ist vorbei.','Gewährleistung kéo dài 2 năm. Đã hết hạn.','ضمان العيوب (Gewährleistung) مدته سنتان. وقد انتهى.','La Gewährleistung dura 2 años. Ya ha pasado.','A Gewährleistung dura 2 anos. Já passou.','Gewährleistung триває 2 роки. Строк минув.','Gewährleistung длится 2 года. Срок прошёл.','Gewährleistung 2 yıl sürer. Süre dolmuş.')),
];
const THEMEN={j:4,f:2,z:2,u:2};
const TNAME={j:W('Jugendschutz','Bảo vệ thanh thiếu niên','حماية الشباب','Protección de menores','Proteção de menores','Захист молоді','Защита молодёжи','Gençlik koruması'),
 f:W('Falschgeld','Tiền giả','النقود المزيفة','Dinero falso','Dinheiro falso','Фальшиві гроші','Фальшивые деньги','Sahte para'),
 z:W('Zahlung','Thanh toán','الدفع','Pago','Pagamento','Оплата','Оплата','Ödeme'),
 u:W('Umtausch / Reklamation','Đổi hàng / khiếu nại','التبديل / الشكوى','Cambio / reclamación','Troca / reclamação','Обмін / рекламація','Обмен / рекламация','Değişim / şikâyet')};
const WAHL=[
 ['✅',W('Ja, in Ordnung','Được, đồng ý','نعم، لا بأس','Sí, correcto','Sim, está bem','Так, гаразд','Да, в порядке','Evet, tamam')],
 ['🪪',W('Ausweis zeigen lassen','Yêu cầu xem giấy tờ','اطلب الهوية','Pedir el carné','Pedir identificação','Попросити посвідчення','Попросить удостоверение','Kimlik iste')],
 ['✋',W('Stopp: Nein oder Kollegin holen','Dừng: từ chối hoặc gọi đồng nghiệp','توقف: ارفض أو اطلب زميلة','Alto: no, o llamar a una compañera','Stop: não, ou chamar uma colega','Стоп: ні або покликати колегу','Стоп: нет или позвать коллегу','Dur: hayır de ya da arkadaşını çağır')],
];
const U={
 kunde:W('Kunde {a} von {b}','Khách {a}/{b}','الزبون {a} من {b}','Cliente {a} de {b}','Cliente {a} de {b}','Клієнт {a} з {b}','Клиент {a} из {b}','Müşteri {a}/{b}'),
 was:W('Was machst du?','Bạn làm gì?','ماذا تفعل؟','¿Qué haces?','O que fazes?','Що ти робиш?','Что ты делаешь?','Ne yaparsın?'),
 sek:W('{a} Sekunden','{a} giây','{a} ثانية','{a} segundos','{a} segundos','{a} секунд','{a} секунд','{a} saniye'),
 bereit:W('▶ Los, Kunde kommt!','▶ Bắt đầu, khách đến!','▶ هيا، الزبون قادم!','▶ ¡Vamos, llega el cliente!','▶ Vamos, vem o cliente!','▶ Вперед, клієнт іде!','▶ Вперёд, клиент идёт!','▶ Başla, müşteri geliyor!'),
 wartet:W('Die anderen überlegen noch …','Những người khác đang suy nghĩ …','الآخرون ما زالوا يفكرون …','Los demás aún piensan …','Os outros ainda estão a pensar …','Інші ще думають …','Остальные ещё думают …','Diğerleri hâlâ düşünüyor …'),
 richtig:W('Richtig ist:','Đáp án đúng:','الصحيح:','Lo correcto:','O certo:','Правильно:','Правильно:','Doğrusu:'),
 zeit:W('Zeit vorbei','Hết giờ','انتهى الوقت','Se acabó el tiempo','Tempo esgotado','Час вийшов','Время вышло','Süre doldu'),
 weiter:W('Nächster Kunde ➜','Khách tiếp theo ➜','الزبون التالي ➜','Siguiente cliente ➜','Próximo cliente ➜','Наступний клієнт ➜','Следующий клиент ➜','Sıradaki müşteri ➜'),
 ergebnis:W('Ergebnis ➜','Kết quả ➜','النتيجة ➜','Resultado ➜','Resultado ➜','Результат ➜','Результат ➜','Sonuç ➜'),
 ok:W('Gelesen. Warte auf die anderen …','Đã đọc. Chờ người khác …','قرأت. انتظر الآخرين …','Leído. Espera a los demás …','Lido. Espera pelos outros …','Прочитано. Чекаємо інших …','Прочитано. Ждём остальных …','Okundu. Diğerleri bekleniyor …'),
 regel:W('Richtig = 2 Punkte, schnell und richtig = 3 Punkte.','Đúng = 2 điểm, nhanh và đúng = 3 điểm.','صحيح = نقطتان، سريع وصحيح = 3 نقاط.','Acierto = 2 puntos, rápido y correcto = 3.','Certo = 2 pontos, rápido e certo = 3.','Правильно = 2 бали, швидко й правильно = 3.','Верно = 2 очка, быстро и верно = 3.','Doğru = 2 puan, hızlı ve doğru = 3.'),
 joker:W('🎓 Joker (1×): eine falsche Antwort weg','🎓 Quyền trợ giúp (1 lần): bỏ một đáp án sai','🎓 مساعدة (مرة): احذف إجابة خاطئة','🎓 Comodín (1×): quitar una respuesta falsa','🎓 Ajuda (1×): tirar uma resposta errada','🎓 Підказка (1×): прибрати хибну відповідь','🎓 Подсказка (1×): убрать неверный ответ','🎓 Joker (1×): bir yanlış cevabı kaldır'),
 stand:W('Dein Ergebnis: {a} von {b} Punkten · Ziel: {c}','Kết quả: {a}/{b} điểm · Mục tiêu: {c}','نتيجتك: {a} من {b} · الهدف: {c}','Tu resultado: {a} de {b} puntos · Meta: {c}','O teu resultado: {a} de {b} pontos · Meta: {c}','Твій результат: {a} з {b} балів · Ціль: {c}','Твой результат: {a} из {b} очков · Цель: {c}','Sonucun: {a}/{b} puan · Hedef: {c}'),
 best:W('Beste Punktzahl: {a}','Điểm cao nhất: {a}','أعلى نقاط: {a}','Mejor puntuación: {a}','Melhor pontuação: {a}','Найкращий результат: {a}','Лучший результат: {a}','En yüksek puan: {a}'),
};
const SEK=45,SCHNELL=20;

const css=document.createElement('style');
css.textContent=`.ka-kopf{display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;font-weight:700}
.ka-box{background:#19294f;border-radius:16px;padding:14px;margin:10px 0;text-align:center}
.ka-thema{font-size:13px;font-weight:800;color:#ffd34d}
.ka-bild{font-size:54px;line-height:1.3}
.ka-text{font-size:19px;font-weight:700;margin:6px 0}
.ka-box small,.ka-wahl small{display:block;font-size:14px;font-weight:400;opacity:.78;margin-top:4px}
.ka-zeit{height:10px;background:#0e1a38;border-radius:6px;overflow:hidden;direction:ltr}
.ka-zeit i{display:block;height:100%;background:#ffd34d}
.ka-wahl{display:flex;gap:10px;align-items:center;width:100%;min-height:64px;margin:8px 0;padding:10px 12px;border:0;border-radius:14px;background:#fff;color:#14264f;font:800 17px system-ui,sans-serif;text-align:start;cursor:pointer}
.ka-wahl b{font-size:30px}.ka-wahl:disabled{opacity:.35;cursor:default}
.ka-ok{background:#1f6b45}.ka-nein{background:#7a2e2a}
.ka-stand{width:100%;border-collapse:collapse}.ka-stand td{padding:6px 4px;border-top:1px solid #4a5d8f;text-align:start}`;
document.head.appendChild(css);

let uhr=null;
function neueRunde(s){s.phase='wahl';s.wahl={};s.schnell={};s.weg={};s.ok={};}

Kiste.spiel({
 icon:'✋',
 name:W('Halt an Kasse 3!','Dừng lại ở quầy 3!','توقف عند الصندوق 3!','¡Alto en la caja 3!','Alto na caixa 3!','Стоп на касі 3!','Стоп на кассе 3!','Kasa 3’te dur!'),
 kurz:W('Kunden kommen an die Kasse. Entscheide schnell: Ja, Ausweis oder Stopp? Allein oder gegeneinander.','Khách đến quầy thu ngân. Quyết định nhanh: Được, xem giấy tờ hay Dừng? Chơi một mình hoặc thi nhau.','الزبائن يأتون إلى الصندوق. قرر بسرعة: نعم، هوية، أم توقف؟ وحدك أو ضد الآخرين.','Llegan clientes a la caja. Decide rápido: ¿sí, carné o alto? Solo o compitiendo.','Chegam clientes à caixa. Decide depressa: sim, identificação ou stop? Sozinho ou em competição.','Клієнти підходять до каси. Вирішуй швидко: так, посвідчення чи стоп? Самому або на змагання.','Клиенты подходят к кассе. Решай быстро: да, удостоверение или стоп? Одному или на соревнование.','Müşteriler kasaya geliyor. Hızlı karar ver: Evet, kimlik ya da dur? Tek başına veya yarışarak.'),
 regeln:W('<li>10 Kunden kommen nacheinander.</li><li>Wähle: ✅ Ja, 🪪 Ausweis oder ✋ Stopp.</li><li>Du hast 45 Sekunden.</li><li>Richtig = 2 Punkte. Schnell (unter 20 Sekunden) und richtig = 3 Punkte.</li><li>Danach liest du die Begründung.</li>',
 '<li>10 khách đến lần lượt.</li><li>Chọn: ✅ Được, 🪪 Giấy tờ hoặc ✋ Dừng.</li><li>Bạn có 45 giây.</li><li>Đúng = 2 điểm. Nhanh (dưới 20 giây) và đúng = 3 điểm.</li><li>Sau đó đọc lời giải thích.</li>',
 '<li>يأتي 10 زبائن واحداً بعد الآخر.</li><li>اختر: ✅ نعم، 🪪 هوية، أو ✋ توقف.</li><li>لديك 45 ثانية.</li><li>صحيح = نقطتان. سريع (أقل من 20 ثانية) وصحيح = 3 نقاط.</li><li>ثم تقرأ التعليل.</li>',
 '<li>Llegan 10 clientes, uno tras otro.</li><li>Elige: ✅ Sí, 🪪 Carné o ✋ Alto.</li><li>Tienes 45 segundos.</li><li>Acierto = 2 puntos. Rápido (menos de 20 s) y correcto = 3.</li><li>Después lees la explicación.</li>',
 '<li>Chegam 10 clientes, um após o outro.</li><li>Escolhe: ✅ Sim, 🪪 Identificação ou ✋ Stop.</li><li>Tens 45 segundos.</li><li>Certo = 2 pontos. Rápido (menos de 20 s) e certo = 3.</li><li>Depois lês a explicação.</li>',
 '<li>Підходять 10 клієнтів по черзі.</li><li>Обери: ✅ Так, 🪪 Посвідчення або ✋ Стоп.</li><li>У тебе 45 секунд.</li><li>Правильно = 2 бали. Швидко (менш ніж 20 с) і правильно = 3.</li><li>Потім читаєш пояснення.</li>',
 '<li>По очереди подходят 10 клиентов.</li><li>Выбери: ✅ Да, 🪪 Удостоверение или ✋ Стоп.</li><li>У тебя 45 секунд.</li><li>Верно = 2 очка. Быстро (меньше 20 с) и верно = 3.</li><li>Потом читаешь объяснение.</li>',
 '<li>10 müşteri sırayla gelir.</li><li>Seç: ✅ Evet, 🪪 Kimlik ya da ✋ Dur.</li><li>45 saniyen var.</li><li>Doğru = 2 puan. Hızlı (20 saniyeden az) ve doğru = 3 puan.</li><li>Sonra açıklamayı okursun.</li>'),
 min:1,max:6,geheim:false,botPause:1200,
 start(n,ctx){
  let reihe=[];
  for(const th in THEMEN)reihe=reihe.concat(ctx.misch(FAELLE.map((_,i)=>i).filter(i=>FAELLE[i].th===th)).slice(0,THEMEN[th]));
  const s={n,bot:Array.from({length:n},(_,i)=>!!(ctx.spieler[i]&&ctx.spieler[i].bot)),reihe:ctx.misch(reihe),runde:0,punkte:Array(n).fill(0),joker:Array(n).fill(false)};
  neueRunde(s);return s;
 },
 dran(s){
  if(s.runde>=s.reihe.length)return[];
  const alle=Array.from({length:s.n},(_,i)=>i);
  if(s.phase==='wahl')return alle.filter(i=>s.wahl[i]===undefined);
  /* Begründung: alle Menschen bestätigen, sonst rückt der Computer weiter */
  const m=alle.filter(i=>!s.bot[i]&&!s.ok[i]);
  return m.length?m:[0];
 },
 zug(s,i,a,ctx){
  if(!a||s.runde>=s.reihe.length||!this.dran(s).includes(i))return false;
  const f=FAELLE[s.reihe[s.runde]];
  if(s.phase==='wahl'){
   if(a.a==='joker'){
    if(!ctx.klasse||s.joker[i])return false;
    s.joker[i]=true;if(a.ok===true){const l=[0,1,2].filter(k=>k!==f.r);s.weg[i]=l[ctx.rnd(2)];}
    return true;
   }
   if(a.a!=='wahl'||![-1,0,1,2].includes(a.k)||s.weg[i]===a.k)return false;
   s.wahl[i]=a.k;s.schnell[i]=a.schnell===true;
   if(!this.dran(s).length||Object.keys(s.wahl).length===s.n){
    s.phase='zeig';
    for(const k in s.wahl)if(s.wahl[k]===f.r)s.punkte[k]+=s.schnell[k]?3:2;
   }
   return true;
  }
  if(a.a!=='weiter')return false;
  s.ok[i]=true;if(a.alle===true)for(let k=0;k<s.n;k++)s.ok[k]=true;
  if(a.alle===true||s.bot.every((b,k)=>b||s.ok[k])){s.runde++;if(s.runde<s.reihe.length)neueRunde(s);}
  return true;
 },
 sicht(s,i){
  const c=JSON.parse(JSON.stringify(s));
  if(c.phase==='wahl'){for(const k in c.wahl)if(+k!==i)c.wahl[k]=-2;for(const k in c.weg)if(+k!==i)delete c.weg[k];}
  return c;
 },
 bot(s,i,ctx){
  if(s.phase==='zeig')return{a:'weiter'};
  const r=FAELLE[s.reihe[s.runde]].r,falsch=[0,1,2].filter(k=>k!==r&&k!==s.weg[i]);
  return{a:'wahl',k:ctx.rnd(100)<65?r:falsch[ctx.rnd(falsch.length)],schnell:ctx.rnd(100)<30};
 },
 ende(s){
  if(s.runde<s.reihe.length)return null;
  const max=Math.max(...s.punkte);
  if(s.n===1){const ziel=Math.ceil(s.reihe.length*1.5);return{coop:true,gewonnen:max>=ziel,text:U.stand,vars:{a:max,b:s.reihe.length*3,c:ziel}};}
  return{sieger:s.punkte.map((p,i)=>p===max?i:-1).filter(i=>i>=0),text:U.best,vars:{a:max}};
 },
 zeichne(el,s,api){
  clearInterval(uhr);
  const t=api.t,esc=api.esc;
  const zwei=o=>esc(t(o))+(api.lang!=='de'?'<small lang="de" dir="ltr">'+esc(o.de)+'</small>':'');
  const stand=()=>`<div class="ka-box"><table class="ka-stand">${api.spieler.map((p,i)=>`<tr><td>${p.bot?'🤖':'🙂'} ${esc(p.name)}</td><td>${s.phase==='zeig'&&!api.ende?(s.wahl[i]>=0?WAHL[s.wahl[i]][0]+(s.wahl[i]===FAELLE[s.reihe[s.runde]].r?' 👍':' 👎'):'⌛'):''}</td><td>⭐ ${s.punkte[i]}</td></tr>`).join('')}</table></div>`;
  if(api.ende){el.innerHTML=stand();return;}
  const ich=api.ich,L=api.lokal,key=s.runde+':'+ich,f=FAELLE[s.reihe[s.runde]];
  /* Ergebnis der Fachfrage erst beim nächsten Zeichnen senden (Spielstand kann sich geändert haben). */
  const j=L.joker;
  if(j&&api.darf){delete L.joker;if(j.key===key&&!s.joker[ich]){api.send({a:'joker',ok:j.ok});return;}}
  const nurLokal=!api.spieler.some(p=>p.cid),mehrere=api.spieler.filter(p=>!p.bot).length>1;
  let h=`<div class="ka-kopf"><span>${esc(t(U.kunde,{a:s.runde+1,b:s.reihe.length}))}</span><span>${ich>=0&&!(nurLokal&&mehrere&&s.phase==='zeig')?'⭐ '+s.punkte[ich]:''}</span></div>`;
  const fall=`<div class="ka-box"><div class="ka-thema">${esc(t(TNAME[f.th]))}</div><div class="ka-bild" aria-hidden="true">${f.z}</div><div class="ka-text">${zwei(f.text)}</div></div>`;
  if(s.phase==='zeig'){
   const richtig=ich>=0&&s.wahl[ich]===f.r&&!(nurLokal&&mehrere);
   const falsch=ich>=0&&s.wahl[ich]!==f.r&&!(nurLokal&&mehrere);
   h+=fall+`<div class="ka-box ${richtig?'ka-ok':falsch?'ka-nein':'ka-ok'}" role="status">${falsch&&s.wahl[ich]===-1?'<p><b>⌛ '+esc(t(U.zeit))+'</b></p>':''}<div>${esc(t(U.richtig))}</div><div class="ka-text">${WAHL[f.r][0]} ${zwei(WAHL[f.r][1])}</div><p>${zwei(f.grund)}</p></div>`;
   h+=api.darf?`<button class="kiBtn" data-weiter>${esc(t(s.runde+1<s.reihe.length?U.weiter:U.ergebnis))}</button>`:(s.ok[ich]?`<p class="kiHinweis">${esc(t(U.ok))}</p>`:'');
   h+=stand();
  }else if(ich<0||!api.darf){
   h+=fall+`<p class="kiHinweis">${esc(t(U.wartet))}</p>`;
  }else if(nurLokal&&mehrere&&L.los!==key){
   h+=`<div class="ka-box"><div class="ka-bild">🛎️</div><p>${esc((api.spieler[ich]||{}).name)}</p><p>${esc(t(U.regel))}</p></div><button class="kiBtn" data-los>${esc(t(U.bereit))}</button>`;
  }else{
   if(L.frist_key!==key){L.frist_key=key;L.frist=Date.now()+SEK*1000;}
   h+=`<div class="ka-zeit"><i data-balken></i></div><div class="kiHinweis">⏱ <span data-rest></span></div>`+fall+`<p><b>${esc(t(U.was))}</b></p>`;
   h+=WAHL.map((w,k)=>`<button class="ka-wahl" data-k="${k}" ${s.weg[ich]===k?'disabled':''}><b aria-hidden="true">${w[0]}</b><span>${zwei(w[1])}</span></button>`).join('');
   if(api.klasse&&!s.joker[ich]&&Kiste._S&&Kiste._S.thema)h+=`<button class="kiBtn kiHell" data-joker>${esc(t(U.joker))}</button>`;
   h+=`<p class="kiKurz" style="font-size:14px">${esc(t(U.regel))}</p>`;
  }
  el.innerHTML=h;
  const balken=el.querySelector('[data-balken]');
  if(balken){
   const rest=el.querySelector('[data-rest]');
   const tick=()=>{
    if(!balken.isConnected){clearInterval(uhr);return;}
    if(document.querySelector('.kiOverlay'))return;
    const ms=Math.max(0,L.frist-Date.now());
    balken.style.width=(ms/SEK/10)+'%';rest.textContent=t(U.sek,{a:Math.ceil(ms/1000)});
    if(!ms){clearInterval(uhr);api.ton(200,.3);api.send({a:'wahl',k:-1});}
   };
   uhr=setInterval(tick,250);tick();
  }
  el.querySelectorAll('[data-los]').forEach(x=>x.onclick=()=>{L.los=key;api.neu();});
  el.querySelectorAll('[data-k]').forEach(x=>x.onclick=()=>{clearInterval(uhr);api.ton(520,.12);api.send({a:'wahl',k:+x.dataset.k,schnell:L.frist-Date.now()>(SEK-SCHNELL)*1000});});
  el.querySelectorAll('[data-joker]').forEach(x=>x.onclick=()=>{const vor=Date.now();api.frage(ok=>{L.frist+=Date.now()-vor;if(ok!==null){L.joker={key,ok};api.neu();}});});
  el.querySelectorAll('[data-weiter]').forEach(x=>x.onclick=()=>api.send({a:'weiter',alle:nurLokal}));
 },
});
})();
