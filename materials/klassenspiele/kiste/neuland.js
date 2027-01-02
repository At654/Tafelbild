/* Zwei Gesichter, ein Spiel: privat „Neuland“ (Inseln), im Unterricht „Filialfieber“ (Handelsketten in einer Stadt). */
(function(){
const W=Kiste.W,KL=typeof window!=='undefined'&&window.KISTE_MODUS==='klasse';
/* T(privat-deutsch, [de,vi,ar,es,pt,uk]) */
const T=(privat,k)=>KL?W(...k):W(privat);
/* Karte: Sechsecke, jede zweite Zeile um ein halbes Feld versetzt */
const KARTE=[
'.aabb....ff....',
'.aabbc..ffgg...',
'..ddcc..hfgg...',
'..ddee..hhii...',
'...ee...hhii...',
'...............',
'....kkll.......',
'...kkmll....xx.',
'...nnmmoo..xxy.',
'....nnpoo...yyz',
'......pp.....zz',
'...............',
'.qqrr.....uuv..',
'.qqrrs...uuvv..',
'..ttss....wwv..',
'..tts.....ww...'];
const NAMEN=KL?{a:'Kaistraße',b:'Fischmarkt',c:'Speicherhof',d:'Werftplatz',e:'Lotsenweg',f:'Bahnhof',g:'Postplatz',h:'Gleisweg',i:'Südtor',
k:'Rathaus',l:'Marktgasse',m:'Brunnenplatz',n:'Domhof',o:'Kirchgang',p:'Stadtmauer',q:'Rosenweg',r:'Parkallee',s:'Lindenhof',t:'Teichstraße',
u:'Lagerhof',v:'Messegelände',w:'Autohof',x:'Sonnenfeld',y:'Neue Mitte',z:'Seeterrassen'}
:{a:'Dünenkap',b:'Strandhafer',c:'Bernsteinbucht',d:'Flugsand',e:'Leuchtturm',f:'Steilküste',g:'Adlerfels',h:'Klippenpass',i:'Echotal',
k:'Tannengrund',l:'Harzwald',m:'Lichtung',n:'Moorsteg',o:'Pilzhain',p:'Wurzeltor',q:'Salzwiese',r:'Prielland',s:'Muschelbank',t:'Schlickfeld',
u:'Aschestrand',v:'Glutberg',w:'Obsidianhof',x:'Nebelhafen',y:'Geisterriff',z:'Perlengrotte'};
const IN=KL?['Hafenviertel','Bahnhofsviertel','Altstadt','Gartenstadt','Gewerbepark','Neubaugebiet']:['Dünenland','Felsenriff','Tannholm','Salzmarsch','Glutinsel','Nebelinsel'];
const INSELN=[['abcde',2,'#e6cf8f'],['fghi',2,'#b9b3c9'],['klmnop',3,'#9fc48a'],['qrst',2,'#a9d3cf'],['uvw',1,'#e3a186'],['xyz',2,'#cfd6e4']].map(([r,b,f],i)=>({n:IN[i],r,b,f}));
const SEE=['ch','ek','ed','il','nt','ps','pu','sw','oy','iy','vz'];
const VOLK=[
{n:KL?'Möwenmarkt':'Möwenflotte',i:'🐦',f:'#f4f4f4',tx:'#14264f',k:T('Angriff über einen Seeweg: bester Würfel +1.',['Werbeaktion über eine Buslinie: bester Würfel +1.','Khuyến mãi qua tuyến xe buýt: xúc xắc cao nhất +1.','حملة دعائية عبر خط الحافلة: أفضل نرد +1.','Campaña por una línea de bus: el mejor dado +1.','Campanha por uma linha de autocarro: o melhor dado +1.','Акція через автобусну лінію: найкращий кубик +1.','Акция через автобусную линию: лучший кубик +1.'])},
{n:KL?'Krabbenkiste':'Krabbenheer',i:'🦀',f:'#d94b3d',tx:'#fff',k:T('Verteidigt mit nur 1 Truppe: Würfel +1.',['Verteidigt mit nur 1 Person: Würfel +1.','Phòng thủ chỉ với 1 người: xúc xắc +1.','الدفاع بشخص واحد فقط: النرد +1.','Defiende con solo 1 persona: dado +1.','Defende só com 1 pessoa: dado +1.','Захист лише з 1 людиною: кубик +1.','Защита всего с 1 человеком: кубик +1.'])},
{n:KL?'Robbenkauf':'Robbenrudel',i:'🦭',f:'#3d6fd9',tx:'#fff',k:T('Jede Runde 1 Verstärkung mehr.',['Jede Runde 1 Person mehr.','Mỗi vòng thêm 1 người.','في كل جولة شخص إضافي.','Cada ronda 1 persona más.','Em cada ronda mais 1 pessoa.','Щораунду на 1 людину більше.','Каждый раунд на 1 человека больше.'])},
{n:KL?'Fuchsladen':'Fuchsbande',i:'🦊',f:'#f08a24',tx:'#14264f',k:T('Erster Angriff im Zug: bester Würfel +1.',['Erste Werbeaktion im Zug: bester Würfel +1.','Khuyến mãi đầu tiên trong lượt: xúc xắc cao nhất +1.','أول حملة في الدور: أفضل نرد +1.','Primera campaña del turno: el mejor dado +1.','Primeira campanha da vez: o melhor dado +1.','Перша акція в ході: найкращий кубик +1.','Первая акция в ходу: лучший кубик +1.'])},
{n:KL?'Froschmarkt':'Froschbund',i:'🐸',f:'#3c9d4e',tx:'#fff',k:T('Darf am Zugende zweimal verschieben.',['Darf am Ende zweimal Personal versetzen.','Cuối lượt được chuyển nhân viên hai lần.','يمكنه نقل الموظفين مرتين في آخر الدور.','Al final puede mover personal dos veces.','No fim pode mudar pessoal duas vezes.','Наприкінці може двічі перевести персонал.','В конце можно дважды переместить персонал.'])}];
const SPEICHER=KL?'filialfieber_stadt':'neuland_karte',ENDRUNDE=KL?8:30;
const leer=()=>({spiel:1,stadt:{},festung:{},feld:{},wege:[],flotte:{},chronik:[]});
function laden(){try{return Object.assign(leer(),JSON.parse(localStorage.getItem(SPEICHER)||'{}'));}catch(e){return leer();}}
function speichern(k){try{localStorage.setItem(SPEICHER,JSON.stringify(k));}catch(e){}}

/* ---------- Meldungen und Knöpfe: werden erst beim Anzeigen übersetzt ---------- */
const X={
beginnt:T('Partie {p} beginnt.',['Spiel {p} beginnt.','Ván {p} bắt đầu.','تبدأ اللعبة {p}.','Empieza la partida {p}.','Começa o jogo {p}.','Починається гра {p}.','Начинается игра {p}.']),
muschel:T('⭐ {n} tauscht 4 Muscheln gegen einen Stern.',['⭐ {n} tauscht 4 Treuepunkte gegen einen Stern.','⭐ {n} đổi 4 điểm thưởng lấy một ngôi sao.','⭐ {n} يبدّل 4 نقاط ولاء بنجمة.','⭐ {n} cambia 4 puntos de fidelidad por una estrella.','⭐ {n} troca 4 pontos de fidelidade por uma estrela.','⭐ {n} міняє 4 бали лояльності на зірку.','⭐ {n} меняет 4 бонусных балла на звезду.']),
flut:T('🌊 Sturmflut: {t} verliert 1 Truppe.',['🚚 Krankmeldung: {t} hat 1 Person weniger.','🚚 Báo ốm: {t} bớt 1 người.','🚚 إجازة مرضية: {t} ينقص شخصاً.','🚚 Baja por enfermedad: {t} tiene 1 persona menos.','🚚 Baixa por doença: {t} tem menos 1 pessoa.','🚚 Лікарняний: у {t} на 1 людину менше.','🚚 Больничный: в {t} на 1 человека меньше.']),
erobert:T('{i} {n} erobert {t}.',['{i} {n} übernimmt {t}.','{i} {n} giành được {t}.','{i} {n} يستحوذ على {t}.','{i} {n} gana {t}.','{i} {n} conquista {t}.','{i} {n} здобуває {t}.','{i} {n} получает {t}.']),
raus:T('💀 {n} ist ausgeschieden.',['📉 {n} hat keine Filiale mehr.','📉 {n} không còn cửa hàng.','📉 {n} لم يعد لديه أي فرع.','📉 {n} ya no tiene tiendas.','📉 {n} já não tem lojas.','📉 {n} більше не має філій.','📉 У {n} больше нет филиалов.']),
verst:T('Verstärkung: {z}',['Neues Personal: {z}','Nhân viên mới: {z}','موظفون جدد: {z}','Personal nuevo: {z}','Pessoal novo: {z}','Новий персонал: {z}','Новый персонал: {z}']),
eigen:T('Tippe auf ein eigenes Gebiet.',['Tippe auf eine eigene Filiale.','Chạm vào cửa hàng của bạn.','المس أحد فروعك.','Toca una de tus tiendas.','Toca numa das tuas lojas.','Торкнися своєї філії.','Нажми на свой филиал.']),
alle:T('alle {z}',['alle {z}','tất cả {z}','الكل {z}','todos {z}','todos {z}','усі {z}','все {z}']),
haelfte:T('die Hälfte',['die Hälfte','một nửa','النصف','la mitad','metade','половину','половину']),
keine:T('keine',['niemand','không ai','لا أحد','nadie','ninguém','нікого','никого']),
a0:T('Angreifen: Tippe auf ein eigenes Gebiet mit mindestens 2 Truppen.',['Werbeaktion: Tippe auf eine eigene Filiale mit mindestens 2 Personen.','Khuyến mãi: chạm vào cửa hàng của bạn có ít nhất 2 người.','حملة دعائية: المس فرعاً لك فيه شخصان على الأقل.','Campaña: toca una tienda tuya con al menos 2 personas.','Campanha: toca numa loja tua com pelo menos 2 pessoas.','Акція: торкнися своєї філії щонайменше з 2 людьми.','Акция: нажми на свой филиал, где минимум 2 человека.']),
a1:T('Von {t}: Tippe auf ein rotes Ziel.',['Von {t}: Tippe auf ein rotes Ziel.','Từ {t}: chạm vào mục tiêu màu đỏ.','من {t}: المس هدفاً أحمر.','Desde {t}: toca un objetivo rojo.','De {t}: toca num alvo vermelho.','З {t}: торкнися червоної цілі.','Из {t}: нажми на красную цель.']),
einmal:T('🎲 Einmal würfeln',['🎲 Einmal würfeln','🎲 Gieo một lần','🎲 ارمِ مرة واحدة','🎲 Tirar una vez','🎲 Lançar uma vez','🎲 Кинути один раз','🎲 Бросить один раз']),
bis:T('⚔️ Bis zur Entscheidung',['📣 Bis zur Entscheidung','📣 Đến khi phân thắng bại','📣 حتى الحسم','📣 Hasta que se decida','📣 Até decidir','📣 До вирішення','📣 До решения']),
fertig:T('Angriffe beenden ➜',['Werbung beenden ➜','Kết thúc khuyến mãi ➜','أنهِ الحملات ➜','Terminar campañas ➜','Terminar campanhas ➜','Завершити акції ➜','Закончить акции ➜']),
nach:T('Erobert! Wie viele Truppen ziehen noch nach {t}?',['Gewonnen! Wie viele wechseln noch nach {t}?','Thắng rồi! Còn bao nhiêu người chuyển đến {t}?','نجحت! كم شخصاً آخر ينتقل إلى {t}؟','¡Ganado! ¿Cuántos más van a {t}?','Ganhaste! Quantos mais vão para {t}?','Виграно! Скільки ще перейде в {t}?','Победа! Сколько ещё переходит в {t}?']),
schub:T('Verschieben (noch {z}×):',['Personal versetzen (noch {z}×):','Chuyển nhân viên (còn {z} lần):','نقل الموظفين (بقي {z}):','Mover personal (quedan {z}):','Mudar pessoal (faltam {z}):','Перевести персонал (ще {z}):','Переместить персонал (ещё {z}):']),
startf:T('Tippe auf das Start-Gebiet.',['Tippe auf die Start-Filiale.','Chạm vào cửa hàng xuất phát.','المس الفرع المنطلق.','Toca la tienda de salida.','Toca na loja de partida.','Торкнися початкової філії.','Нажми на начальный филиал.']),
ziel:T('Tippe auf ein rotes Ziel.',['Tippe auf ein rotes Ziel.','Chạm vào mục tiêu màu đỏ.','المس هدفاً أحمر.','Toca un objetivo rojo.','Toca num alvo vermelho.','Торкнися червоної цілі.','Нажми на красную цель.']),
ende:T('Zug beenden ➜',['Zug beenden ➜','Kết thúc lượt ➜','أنهِ الدور ➜','Terminar turno ➜','Terminar a vez ➜','Завершити хід ➜','Закончить ход ➜']),
gegen:T('gegen',['gegen','đấu','ضد','contra','contra','проти','против']),
verlust:T('Verluste: Angriff {a}, Verteidigung {b}',['Weg sind: Werbung {a}, Verteidigung {b}','Mất: bên khuyến mãi {a}, bên giữ {b}','الخسائر: المهاجم {a}، المدافع {b}','Pierden: campaña {a}, defensa {b}','Perdem: campanha {a}, defesa {b}','Втрати: акція {a}, захист {b}','Потери: акция {a}, защита {b}']),
droht:T('⚠️ {n}: Punkteziel erreicht. Jetzt aufhalten!',['⚠️ {n}: Punkteziel erreicht. Jetzt stoppen!','⚠️ {n}: đã đạt điểm mục tiêu. Chặn ngay!','⚠️ {n}: وصل إلى هدف النقاط. أوقفوه الآن!','⚠️ {n}: ha llegado a la meta. ¡Frenadlo!','⚠️ {n}: chegou ao objetivo. Travem!','⚠️ {n}: досяг(ла) мети. Зупиніть!','⚠️ {n}: цель по баллам достигнута. Остановите!']),
merkt:T('Die Karte merkt sich das für die nächste Partie.',['Der Stadtplan merkt sich das für das nächste Spiel.','Bản đồ sẽ nhớ điều này cho ván sau.','ستتذكر الخريطة ذلك في اللعبة القادمة.','El plano lo recordará para la próxima partida.','O mapa vai lembrar-se no próximo jogo.','Карта запамʼятає це для наступної гри.','План города запомнит это для следующей игры.']),
wartet:T('Der Sieg verändert die Karte …',['Der Sieg verändert die Stadt …','Chiến thắng làm thành phố thay đổi …','الفوز يغيّر المدينة …','La victoria cambia la ciudad …','A vitória muda a cidade …','Перемога змінює місто …','Победа меняет город …']),
sieg:T('🏆 Sieg! Verändere die Karte für immer:',['🏆 Sieg! Verändere die Stadt für immer:','🏆 Chiến thắng! Thay đổi thành phố mãi mãi:','🏆 فزت! غيّر المدينة إلى الأبد:','🏆 ¡Victoria! Cambia la ciudad para siempre:','🏆 Vitória! Muda a cidade para sempre:','🏆 Перемога! Зміни місто назавжди:','🏆 Победа! Измени город навсегда:']),
'w-stadt':T('🏠 Stadt gründen',['🏬 Flagship-Store eröffnen','🏬 Mở cửa hàng chủ lực','🏬 افتتح متجراً رئيسياً','🏬 Abrir tienda insignia','🏬 Abrir loja principal','🏬 Відкрити флагман','🏬 Открыть флагманский магазин']),
'e-stadt':T('+1 Verstärkung für den Besitzer',['+1 Person pro Runde für den Besitzer','+1 người mỗi vòng cho chủ','+1 شخص كل جولة للمالك','+1 persona por ronda para quien la tiene','+1 pessoa por ronda para o dono','+1 людина за раунд власнику','+1 человек за раунд владельцу']),
'w-festung':T('🏰 Festung bauen',['💛 Stammkundschaft aufbauen','💛 Xây dựng khách quen','💛 ابنِ زبائن دائمين','💛 Crear clientela fija','💛 Criar clientes fiéis','💛 Створити постійних клієнтів','💛 Завести постоянных клиентов']),
'e-festung':T('Verteidiger: bester Würfel +1',['Verteidigung: bester Würfel +1','Bên giữ: xúc xắc cao nhất +1','المدافع: أفضل نرد +1','Defensa: el mejor dado +1','Defesa: o melhor dado +1','Захист: найкращий кубик +1','Защита: лучший кубик +1']),
'w-seeweg':T('⛵ Seeweg eröffnen',['🚌 Neue Buslinie','🚌 Tuyến xe buýt mới','🚌 خط حافلة جديد','🚌 Nueva línea de bus','🚌 Nova linha de autocarro','🚌 Нова автобусна лінія','🚌 Новая автобусная линия']),
'e-seeweg':T('neue Verbindung zweier Inseln',['neue Verbindung zwischen zwei Vierteln','nối hai khu phố','وصلة جديدة بين حيّين','une dos barrios','liga dois bairros','зʼєднує два квартали','соединяет два квартала']),
'w-volk':T('💪 Volk stärken',['💪 Kette stärken','💪 Tăng sức chuỗi','💪 قوِّ السلسلة','💪 Reforzar la cadena','💪 Reforçar a cadeia','💪 Посилити мережу','💪 Усилить сеть']),
'e-volk':T('2 Starttruppen mehr',['2 Personen mehr beim Start','thêm 2 người khi bắt đầu','شخصان إضافيان في البداية','2 personas más al empezar','mais 2 pessoas no início','на 2 людини більше на старті','на 2 человека больше на старте']),
ok:T('Bestätigen',['Bestätigen','Xác nhận','تأكيد','Confirmar','Confirmar','Підтвердити','Подтвердить']),
tippe:T('Tippe auf ein Gebiet.',['Tippe auf eine Filiale.','Chạm vào một cửa hàng.','المس فرعاً.','Toca una tienda.','Toca numa loja.','Торкнися філії.','Нажми на филиал.']),
zweite:T('zweites Gebiet auf anderer Insel antippen',['zweite Filiale in einem anderen Viertel antippen','chạm cửa hàng thứ hai ở khu khác','المس فرعاً ثانياً في حي آخر','toca otra tienda de otro barrio','toca noutra loja de outro bairro','торкнися другої філії в іншому кварталі','нажми второй филиал в другом квартале']),
name:T('Name der Stadt',['Name des Stores','Tên cửa hàng','اسم المتجر','Nombre de la tienda','Nome da loja','Назва магазину','Название магазина']),
buch:T('📖 Völker, Inseln, Chronik',['📖 Ketten, Viertel, Chronik','📖 Chuỗi, khu phố, nhật ký','📖 السلاسل والأحياء والسجل','📖 Cadenas, barrios, crónica','📖 Cadeias, bairros, crónica','📖 Мережі, квартали, хроніка','📖 Сети, кварталы, хроника']),
chronik:T('Chronik (Partie {p}):',['Chronik (Spiel {p}):','Nhật ký (ván {p}):','السجل (اللعبة {p}):','Crónica (partida {p}):','Crónica (jogo {p}):','Хроніка (гра {p}):','Хроника (игра {p}):']),
leer:T('Noch unbeschrieben.',['Noch leer.','Còn trống.','ما زال فارغاً.','Aún vacía.','Ainda vazia.','Ще порожньо.','Пока пусто.']),
reset:T('Neue Kampagne (Karte zurücksetzen)',['Stadtplan zurücksetzen','Đặt lại bản đồ','إعادة ضبط الخريطة','Reiniciar el plano','Repor o mapa','Скинути карту','Сбросить карту']),
geloescht:T('Gelöscht ✓',['Gelöscht ✓','Đã xóa ✓','تم الحذف ✓','Borrado ✓','Apagado ✓','Видалено ✓','Удалено ✓']),
sicher:T('Städte, Festungen, Seewege und Chronik löschen? Das gilt ab der nächsten Partie.',['Alle Änderungen am Stadtplan löschen? Gilt ab dem nächsten Spiel.','Xóa mọi thay đổi của bản đồ? Áp dụng từ ván sau.','حذف كل تغييرات الخريطة؟ يسري من اللعبة القادمة.','¿Borrar todos los cambios? Vale desde la próxima partida.','Apagar todas as mudanças? Vale no próximo jogo.','Видалити всі зміни? Діє з наступної гри.','Удалить все изменения? Действует со следующей игры.']),
bonus:T('',['✅ Fachfrage richtig: bester Würfel +1 in diesem Zug.','✅ Trả lời đúng: xúc xắc cao nhất +1 trong lượt này.','✅ إجابة صحيحة: أفضل نرد +1 في هذا الدور.','✅ Respuesta correcta: mejor dado +1 en este turno.','✅ Resposta certa: melhor dado +1 nesta vez.','✅ Правильно: найкращий кубик +1 у цьому ході.','✅ Верный ответ: лучший кубик +1 в этом ходу.']),
c_stadt:T('Partie {p} ({n}, {v}): {n} gründet die Stadt {t}.',['Spiel {p}: {n} eröffnet den Flagship-Store {t}.','Ván {p}: {n} mở cửa hàng chủ lực {t}.','اللعبة {p}: {n} يفتتح المتجر الرئيسي {t}.','Partida {p}: {n} abre la tienda insignia {t}.','Jogo {p}: {n} abre a loja principal {t}.','Гра {p}: {n} відкриває флагман {t}.','Игра {p}: {n} открывает флагманский магазин {t}.']),
c_festung:T('Partie {p} ({n}, {v}): {n} baut eine Festung in {t}.',['Spiel {p}: {n} gewinnt Stammkundschaft in {t}.','Ván {p}: {n} có khách quen ở {t}.','اللعبة {p}: {n} يكسب زبائن دائمين في {t}.','Partida {p}: {n} consigue clientela fija en {t}.','Jogo {p}: {n} ganha clientes fiéis em {t}.','Гра {p}: {n} має постійних клієнтів у {t}.','Игра {p}: {n} получает постоянных клиентов в {t}.']),
c_seeweg:T('Partie {p} ({n}, {v}): {n} eröffnet den Seeweg {t} – {u}.',['Spiel {p}: neue Buslinie {t} – {u}.','Ván {p}: tuyến xe buýt mới {t} – {u}.','اللعبة {p}: خط حافلة جديد {t} – {u}.','Partida {p}: nueva línea de bus {t} – {u}.','Jogo {p}: nova linha {t} – {u}.','Гра {p}: нова лінія {t} – {u}.','Игра {p}: новая автобусная линия {t} – {u}.']),
c_volk:T('Partie {p} ({n}): Die {v} wächst: ab jetzt 2 Starttruppen mehr.',['Spiel {p}: {v} wächst und startet mit 2 Personen mehr.','Ván {p}: {v} lớn mạnh, bắt đầu thêm 2 người.','اللعبة {p}: {v} تكبر وتبدأ بشخصين إضافيين.','Partida {p}: {v} crece y empieza con 2 personas más.','Jogo {p}: {v} cresce e começa com mais 2 pessoas.','Гра {p}: {v} росте і стартує з +2 людьми.','Игра {p}: {v} растёт и начинает с +2 людьми.']),
c_feld:T('Partie {p}: {t} wird zum Schlachtfeld.',['Spiel {p}: {t} wird Preiskampf-Zone.','Ván {p}: {t} thành khu cạnh tranh giá.','اللعبة {p}: {t} تصبح منطقة حرب أسعار.','Partida {p}: {t} es zona de guerra de precios.','Jogo {p}: {t} fica zona de guerra de preços.','Гра {p}: {t} стає зоною цінової війни.','Игра {p}: {t} становится зоной ценовой войны.']),
c_k2:T('📜 Kapitel 2: Ab jetzt kommen Sturmfluten.',['📜 Kapitel 2: Ab jetzt gibt es Krankmeldungen.','📜 Chương 2: Từ giờ có báo ốm.','📜 الفصل 2: من الآن توجد إجازات مرضية.','📜 Capítulo 2: ahora hay bajas por enfermedad.','📜 Capítulo 2: agora há baixas por doença.','📜 Розділ 2: тепер бувають лікарняні.','📜 Глава 2: теперь бывают больничные.']),
c_k3:T('📜 Kapitel 3: Die Nebelinsel taucht aus dem Meer auf!',['📜 Kapitel 3: Ein Neubaugebiet entsteht!','📜 Chương 3: Có khu phố mới!','📜 الفصل 3: يُبنى حي جديد!','📜 Capítulo 3: ¡nace un barrio nuevo!','📜 Capítulo 3: nasce um bairro novo!','📜 Розділ 3: зʼявляється новий квартал!','📜 Глава 3: появляется новый квартал!'])
};
const satz=m=>typeof m==='string'?m:Kiste.t(X[m[0]],m[1]);
/* Felder und Nachbarn aus der Zeichnung ableiten */
const HEX={},NB={};
KARTE.forEach((z,y)=>[...z].forEach((c,x)=>{if(c!=='.')(HEX[c]=HEX[c]||[]).push([x,y]);}));
const ALLE=Object.keys(NAMEN);ALLE.forEach(t=>NB[t]=new Set());
KARTE.forEach((z,y)=>[...z].forEach((c,x)=>{if(c==='.')return;const o=y%2;
  [[x-1,y],[x+1,y],[x-1+o,y-1],[x+o,y-1],[x-1+o,y+1],[x+o,y+1]].forEach(([a,b])=>{const d=KARTE[b]&&KARTE[b][a];if(d&&d!=='.'&&d!==c){NB[c].add(d);NB[d].add(c);}});}));
const insel=t=>INSELN.findIndex(i=>i.r.includes(t));
const da=(s,t)=>!!s.g[t];
const wege=s=>SEE.concat(s.k.wege).filter(w=>da(s,w[0])&&da(s,w[1]));
function nachbarn(s,t){const n=new Set([...NB[t]].filter(x=>da(s,x)));wege(s).forEach(w=>{if(w[0]===t)n.add(w[1]);if(w[1]===t)n.add(w[0]);});return [...n];}
const uebersee=(s,a,b)=>!NB[a].has(b);
const meine=(s,p)=>Object.keys(s.g).filter(t=>s.g[t].p===p);
const inselnVon=(s,p)=>INSELN.filter(i=>da(s,i.r[0])&&[...i.r].every(t=>s.g[t].p===p));
const punkte=(s,p)=>s.haupt.filter(t=>s.g[t].p===p).length+inselnVon(s,p).length+s.stern[p];
const volk=(s,p)=>s.volk[p];
const tname=(s,t)=>(s.k.stadt[t]&&s.k.stadt[t]!==true?s.k.stadt[t]:NAMEN[t]);
function nachschub(s,p){const m=meine(s,p);return Math.max(3,Math.floor(m.length/3))+inselnVon(s,p).reduce((a,i)=>a+i.b,0)+m.filter(t=>s.k.stadt[t]).length+(volk(s,p)===2?1:0);}
function meld(s,k,v){s.log.unshift([k,v||{}]);s.log.length=Math.min(s.log.length,6);}

function beginn(s){s.ph='setzen';s.rest=nachschub(s,s.z);s.erobert=false;s.bonus=false;s.angriffe=0;s.schub=0;s.wurf=null;}
function weiter(s){
  if(s.erobert){s.muschel[s.z]++;if(s.muschel[s.z]>=4){s.muschel[s.z]=0;s.stern[s.z]++;meld(s,'muschel',{n:s.nam[s.z]});}}
  do{s.z=(s.z+1)%s.n;if(s.z===0){s.runde++;flut(s);}}while(!meine(s,s.z).length);
  if(s.runde>ENDRUNDE){const w=[...Array(s.n).keys()].sort((a,b)=>punkte(s,b)-punkte(s,a)||meine(s,b).length-meine(s,a).length)[0];sieg(s,w);return;}
  /* Sieg durch Punkte erst, wenn man sie eine Runde lang gehalten hat */
  if(punkte(s,s.z)>=s.ziel){sieg(s,s.z);return;}
  beginn(s);
}
/* Kapitel 2: ab der 3. Partie kommt jede Runde eine Sturmflut */
function flut(s){if(s.k.spiel<3)return;const ts=Object.keys(s.g).filter(t=>s.g[t].n>1);if(!ts.length)return;
  const t=ts[s.flutzahl=(s.flutzahl*31+17)%997,s.flutzahl%ts.length];s.g[t].n--;meld(s,'flut',{t:tname(s,t)});}
function sieg(s,p){s.sieger=p;s.ph='erbe';s.z=p;s.wurf=null;}
function pruefe(s){
  const lebt=[...Array(s.n).keys()].filter(p=>meine(s,p).length);
  if(lebt.length===1){sieg(s,lebt[0]);return true;}
  return false;
}
function start(n,ctx){
  const k=laden();
  const ts=ALLE.filter(t=>k.spiel>=5||insel(t)!==5);   /* Kapitel 3: Nebelinsel taucht auf */
  const s={n,k,g:{},nam:ctx.spieler.map(p=>p.name),volk:ctx.misch([0,1,2,3,4]).slice(0,n),haupt:[],stern:Array(n).fill(0),muschel:Array(n).fill(0),
    z:0,runde:1,ziel:n===2?5:4,log:[],flutzahl:ctx.rnd(997),sieger:null,gewaehlt:false};
  ts.forEach(t=>s.g[t]={p:-1,n:1});
  /* Hauptstädte möglichst weit auseinander */
  const weit=(a,b)=>{let front=[a],seen={[a]:0};while(front.length){const v=front.shift();for(const w of nachbarn(s,v))if(!(w in seen)){seen[w]=seen[v]+1;front.push(w);}}return seen[b]||0;};
  s.haupt.push(ts[ctx.rnd(ts.length)]);
  while(s.haupt.length<n){let best=-1,wahl=[];for(const t of ts){if(s.haupt.includes(t))continue;const d=Math.min(...s.haupt.map(h=>weit(h,t)));if(d>best){best=d;wahl=[t];}else if(d===best)wahl.push(t);}s.haupt.push(wahl[ctx.rnd(wahl.length)]);}
  s.haupt.forEach((t,p)=>s.g[t]={p,n:3});
  ctx.misch(ts.filter(t=>!s.haupt.includes(t))).forEach((t,i)=>s.g[t].p=(n-1-i%n));
  const summe={2:38,3:30,4:26,5:22}[n];
  for(let p=0;p<n;p++){const m=meine(s,p);let frei=summe-m.reduce((a,t)=>a+s.g[t].n,0)+(k.flotte[s.volk[p]]||0);while(frei-->0)s.g[m[ctx.rnd(m.length)]].n++;}
  meld(s,'beginnt',{p:k.spiel});
  beginn(s);return s;
}
/* Ein Würfelwurf: bis zu 3 gegen bis zu 2, Gleichstand hält der Verteidiger */
function kampf(s,von,nach,ctx){
  const a=s.g[von],d=s.g[nach],w6=()=>1+ctx.rnd(6),ab=(x,y)=>y-x;
  const wa=Array.from({length:Math.min(3,a.n-1)},w6).sort(ab),wd=Array.from({length:Math.min(2,d.n)},w6).sort(ab);
  if(volk(s,a.p)===0&&uebersee(s,von,nach))wa[0]++;
  if(volk(s,a.p)===3&&s.angriffe===0)wa[0]++;
  if(volk(s,d.p)===1&&d.n===1)wd[0]++;
  if(s.bonus)wa[0]++;
  if(s.k.festung[nach])wd[0]++;
  if(s.k.feld[nach])wd[0]--;
  let va=0,vd=0;for(let i=0;i<Math.min(wa.length,wd.length);i++)if(wa[i]>wd[i])vd++;else va++;
  a.n-=va;d.n-=vd;s.tote[nach]=(s.tote[nach]||0)+va+vd;
  s.wurf={von,nach,wa,wd,va,vd};return wa.length;
}
function zug(s,i,a,ctx){
  if(!a||typeof a!=='object'||i!==s.z)return false;
  const m=t=>typeof t==='string'&&Object.prototype.hasOwnProperty.call(s.g,t);
  const ganz=(x,min,max)=>Number.isInteger(x)&&x>=min&&x<=max;
  if(s.ph==='setzen'){
    if(a.a!=='setzen'||!m(a.t)||s.g[a.t].p!==i||!ganz(a.n,1,s.rest))return false;
    s.g[a.t].n+=a.n;s.rest-=a.n;if(!s.rest)s.ph='angriff';return true;
  }
  if(s.ph==='angriff'){
    if(a.a==='fertig'){s.ph='ziehen';s.schub=volk(s,i)===4?2:1;s.wurf=null;return true;}
    if(a.a!=='angriff'||!m(a.von)||!m(a.nach)||s.g[a.von].p!==i||s.g[a.nach].p===i||s.g[a.von].n<2||!nachbarn(s,a.von).includes(a.nach))return false;
    s.tote=s.tote||{};const gegner=s.g[a.nach].p;let w;
    if(KL&&a.bonus===true&&!s.angriffe)s.bonus=true;
    do{w=kampf(s,a.von,a.nach,ctx);s.angriffe++;}while(a.alle===true&&s.g[a.von].n>1&&s.g[a.nach].n>0);
    if(s.g[a.nach].n<=0){
      const mit=Math.min(w,s.g[a.von].n-1);s.g[a.nach]={p:i,n:mit};s.g[a.von].n-=mit;s.erobert=true;
      meld(s,'erobert',{i:VOLK[volk(s,i)].i,n:s.nam[i],t:tname(s,a.nach)});
      if(!meine(s,gegner).length)meld(s,'raus',{n:s.nam[gegner]});
      if(pruefe(s))return true;
      if(s.g[a.von].n>1){s.ph='nach';s.weg=[a.von,a.nach];}
    }
    return true;
  }
  if(s.ph==='nach'){
    const [von,nach]=s.weg;if(a.a!=='nach'||!ganz(a.n,0,s.g[von].n-1))return false;
    s.g[von].n-=a.n;s.g[nach].n+=a.n;s.ph='angriff';return true;
  }
  if(s.ph==='ziehen'){
    if(a.a==='ende'){weiter(s);return true;}
    if(a.a!=='zug'||!m(a.von)||!m(a.nach)||a.von===a.nach||s.g[a.von].p!==i||s.g[a.nach].p!==i||!ganz(a.n,1,s.g[a.von].n-1)||!kette(s,a.von).includes(a.nach))return false;
    s.g[a.von].n-=a.n;s.g[a.nach].n+=a.n;if(!--s.schub)weiter(s);return true;
  }
  if(s.ph==='erbe'){
    if(a.a!=='erbe'||s.gewaehlt)return false;
    const k=s.k,v=volk(s,i),o={p:k.spiel,n:s.nam[i],v:VOLK[v].n};let art=a.art;
    if(art==='stadt'){if(!m(a.t)||k.stadt[a.t])return false;const name=String(a.name||'').trim().slice(0,16);k.stadt[a.t]=name||true;o.t=tname(s,a.t);}
    else if(art==='festung'){if(!m(a.t)||k.festung[a.t])return false;k.festung[a.t]=true;o.t=tname(s,a.t);}
    else if(art==='seeweg'){if(!m(a.t)||!m(a.u)||a.t===a.u||nachbarn(s,a.t).includes(a.u)||insel(a.t)===insel(a.u))return false;k.wege.push(a.t+a.u);o.t=tname(s,a.t);o.u=tname(s,a.u);}
    else if(art==='volk'){if((k.flotte[v]||0)>=6)return false;k.flotte[v]=(k.flotte[v]||0)+2;}
    else return false;
    k.chronik.unshift(['c_'+art,o]);
    const blutig=Object.keys(s.tote||{}).filter(t=>!k.feld[t]&&!k.festung[t]).sort((x,y)=>s.tote[y]-s.tote[x])[0];
    const neu=k.chronik[0];
    if(blutig&&s.tote[blutig]>=8){k.feld[blutig]=true;k.chronik.unshift(['c_feld',{p:k.spiel,t:tname(s,blutig)}]);}
    k.spiel++;
    if(k.spiel===3)k.chronik.unshift(['c_k2',{}]);
    if(k.spiel===5)k.chronik.unshift(['c_k3',{}]);
    k.chronik.length=Math.min(k.chronik.length,30);
    s.gewaehlt=true;s.neu=neu;speichern(k);return true;
  }
  return false;
}
/* alle eigenen Gebiete, die über eigene Gebiete erreichbar sind */
function kette(s,von){const p=s.g[von].p,seen=new Set([von]),front=[von];while(front.length)for(const w of nachbarn(s,front.shift()))if(s.g[w].p===p&&!seen.has(w)){seen.add(w);front.push(w);}seen.delete(von);return [...seen];}

/* ---------- Computer ---------- */
function bot(s,i,ctx){
  const m=meine(s,i),feinde=t=>nachbarn(s,t).filter(x=>s.g[x].p!==i),druck=t=>feinde(t).reduce((a,x)=>a+s.g[x].n,0);
  const front=m.filter(t=>feinde(t).length),zufall=a=>a[ctx.rnd(a.length)];
  const wert=t=>{const o=s.g[t].p,ins=INSELN[insel(t)];return (s.haupt.includes(t)?5:0)+([...ins.r].filter(x=>x!==t&&da(s,x)).every(x=>s.g[x].p===i)?4:0)
    +([...ins.r].every(x=>da(s,x)&&s.g[x].p===o)?3:0)+(s.k.stadt[t]?1:0);};
  if(s.ph==='setzen'){
    if(!front.length)return {a:'setzen',t:m[0],n:s.rest};
    if(ctx.anfaenger)return {a:'setzen',t:zufall(front),n:Math.min(s.rest,1+ctx.rnd(3))};
    const droht=o=>o!==i&&punkte(s,o)>=s.ziel;
    const note=t=>Math.max(...feinde(t).map(x=>(droht(s.g[x].p)?6:0)+wert(x)*2+s.g[t].n-s.g[x].n))+(s.haupt.includes(t)&&druck(t)>s.g[t].n?8:0);
    return {a:'setzen',t:front.slice().sort((a,b)=>note(b)-note(a))[0],n:s.rest};
  }
  if(s.ph==='angriff'){
    const L=[];for(const von of front)if(s.g[von].n>1)for(const nach of feinde(von)){const vor=s.g[von].n-s.g[nach].n,stopp=!ctx.anfaenger&&punkte(s,s.g[nach].p)>=s.ziel&&(s.haupt.includes(nach)||INSELN[insel(nach)].r.split('').every(x=>da(s,x)&&s.g[x].p===s.g[nach].p));
      if(vor>=(ctx.anfaenger?2:1)||(!ctx.anfaenger&&vor>=0&&wert(nach)>=4&&s.g[von].n>2)||(stopp&&s.g[von].n>2))L.push({von,nach,note:(stopp?20:0)+vor+wert(nach)*(ctx.anfaenger?0:2)+ctx.rnd(3)});}
    if(!L.length||(ctx.anfaenger&&s.angriffe>2&&ctx.rnd(3)===0))return {a:'fertig'};
    L.sort((a,b)=>b.note-a.note);return {a:'angriff',von:L[0].von,nach:L[0].nach,alle:true};
  }
  if(s.ph==='nach'){const [von,nach]=s.weg,frei=s.g[von].n-1,dv=druck(von),dn=druck(nach);return {a:'nach',n:!dv?frei:!dn?0:Math.round(frei*dn/(dn+dv))};}
  if(s.ph==='ziehen'){
    const quellen=m.filter(t=>!feinde(t).length&&s.g[t].n>1).sort((a,b)=>s.g[b].n-s.g[a].n);
    for(const von of quellen){const ziele=kette(s,von).filter(t=>feinde(t).length);if(ziele.length){ziele.sort((a,b)=>druck(b)-s.g[b].n-(druck(a)-s.g[a].n));return {a:'zug',von,nach:ziele[0],n:s.g[von].n-1};}}
    return {a:'ende'};
  }
  const frei=m.filter(t=>!s.k.stadt[t]);
  if(frei.length)return {a:'erbe',art:'stadt',t:zufall(frei)};
  const f=Object.keys(s.g).filter(t=>!s.k.festung[t]);
  return f.length?{a:'erbe',art:'festung',t:zufall(f)}:{a:'erbe',art:'volk'};
}

/* ---------- Bild ---------- */
const R=12,B=R*Math.sqrt(3);
const mitte=(x,y)=>[B*(x+.5+(y%2)/2),R*(1+1.5*y)];
const sechs=(cx,cy)=>[...Array(6).keys()].map(i=>{const w=Math.PI/180*(60*i-30);return (cx+(R+.4)*Math.cos(w)).toFixed(1)+','+(cy+(R+.4)*Math.sin(w)).toFixed(1);}).join(' ');
const anker=t=>{const P=HEX[t].map(h=>mitte(...h)),mx=P.reduce((a,p)=>a+p[0],0)/P.length,my=P.reduce((a,p)=>a+p[1],0)/P.length;
  return P.slice().sort((a,b)=>Math.hypot(a[0]-mx,a[1]-my)-Math.hypot(b[0]-mx,b[1]-my))[0];};
function karte(s,wahl,ziele){
  const W_=B*15.5,H=R*(1.5*KARTE.length+.5);
  let o=`<svg viewBox="0 0 ${W_.toFixed(0)} ${H.toFixed(0)}" class="nlKarte" dir="ltr" role="group" aria-label="${KL?'Stadtplan':'Inselkarte'}"><rect width="100%" height="100%" rx="10" fill="${KL?'#46505f':'#17416b'}"/>`;
  wege(s).forEach(w=>{const a=anker(w[0]),b=anker(w[1]);o+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#cfe8ff" stroke-width="1.4" stroke-dasharray="3 3"/>`;});
  Object.keys(s.g).forEach(t=>{const g=s.g[t],v=VOLK[volk(s,g.p)],ins=INSELN[insel(t)];
    o+=`<g data-t="${t}" tabindex="0" role="button" aria-label="${Kiste.esc(tname(s,t))}, ${Kiste.esc(s.nam[g.p])}, ${g.n}" class="${wahl===t?'nlWahl':ziele.includes(t)?'nlZiel':''}">`;
    HEX[t].forEach(h=>{const [x,y]=mitte(...h);o+=`<polygon points="${sechs(x,y)}" fill="${ins.f}"/>`;});
    /* Grenzen: nur Kanten zu anderem Gebiet */
    HEX[t].forEach(([hx,hy])=>{const [x,y]=mitte(hx,hy),o2=hy%2,nb=[[hx+1,hy],[hx+o2,hy+1],[hx-1+o2,hy+1],[hx-1,hy],[hx-1+o2,hy-1],[hx+o2,hy-1]];
      nb.forEach(([a,b],i)=>{if(KARTE[b]&&KARTE[b][a]===t)return;const p=k=>{const w=Math.PI/180*(60*k-30);return [(x+R*Math.cos(w)).toFixed(1),(y+R*Math.sin(w)).toFixed(1)];},A=p(i),E=p(i+1);
        o+=`<line class="nlRand" x1="${A[0]}" y1="${A[1]}" x2="${E[0]}" y2="${E[1]}"/>`;});});
    const [x,y]=anker(t),zeichen=(s.haupt.includes(t)?'👑':'')+(s.k.stadt[t]?(KL?'🏬':'🏠'):'')+(s.k.festung[t]?(KL?'💛':'🏰'):'')+(s.k.feld[t]?'💥':'');
    o+=`<circle cx="${x}" cy="${y}" r="10" fill="${v.f}" stroke="#14264f" stroke-width="1.5"/><text x="${x}" y="${y+4}" class="nlZahl" fill="${v.tx}">${g.n}</text>`;
    if(zeichen)o+=`<text x="${x}" y="${y-9}" class="nlSym">${zeichen}</text>`;
    o+='</g>';});
  return o+'</svg>';
}
const CSS='.nlKarte{display:block;width:100%;max-width:640px;margin:auto;touch-action:manipulation}.nlKarte g{cursor:pointer}.nlRand{stroke:#5a4a3a;stroke-width:1.3;stroke-linecap:round}'
+'.nlKarte .nlWahl polygon{fill:#ffd34d}.nlKarte .nlZiel polygon{fill:#ff9d94}.nlZahl{font:800 11px system-ui,sans-serif;text-anchor:middle}.nlSym{font-size:9px;text-anchor:middle}'
+'.nlLeiste{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:8px 0}.nlP{background:#19294f;border-radius:10px;padding:5px 9px;font-size:14px;border:3px solid transparent}.nlP.nlAn{border-color:#ffd34d}'
+'.nlTat{background:#19294f;border-radius:14px;padding:10px;margin:8px auto;max-width:640px;text-align:center}.nlTat .kiBtn{display:inline-block;width:auto;margin:4px}'
+'.nlTat input{margin:4px}.nlWurf{font-size:18px;font-weight:800}.nlWurf b{display:inline-block;width:30px;height:30px;line-height:30px;border-radius:7px;margin:2px;background:#d93a2b}.nlWurf b.v{background:#fff;color:#14264f}'
+'.nlLog{max-width:640px;margin:8px auto;font-size:14px;color:#cdd6ee}';
const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);

function zeichne(el,s,api){
  const L=api.lokal,e=api.esc,u=(k,v)=>e(api.t(X[k],v)),marke=s.z+s.ph+s.runde;
  if(L.marke!==marke){L.marke=marke;L.von=null;L.nach=null;L.art=null;}
  const darf=api.darf,i=s.z,ziele=[];
  const droht=s.ph!=='erbe'?s.nam.filter((n,p)=>punkte(s,p)>=s.ziel):[];
  if(darf&&L.von){if(s.ph==='angriff')ziele.push(...nachbarn(s,L.von).filter(t=>s.g[t].p!==i));if(s.ph==='ziehen')ziele.push(...kette(s,L.von));}
  const leiste=s.nam.map((n,p)=>{const v=VOLK[volk(s,p)],kurz=punkte(s,p)>=s.ziel?' ⚠️':'';return `<div class="nlP ${p===i?'nlAn':''}" style="${meine(s,p).length?'':'opacity:.4'}"><span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:${v.f}"></span> ${v.i} ${e(n)} · 🎯 ${punkte(s,p)}/${s.ziel}${kurz} · 🐚 ${s.muschel[p]}</div>`;}).join('');
  const K=(id,txt,hell)=>`<button class="kiBtn ${hell?'kiHell':''}" data-k="${id}">${txt}</button>`;
  const tn=t=>e(tname(s,t));
  let tat='',wurf='';
  if(s.wurf&&s.ph!=='erbe')wurf=`<p class="nlWurf">${tn(s.wurf.von)} → ${tn(s.wurf.nach)}<br>${s.wurf.wa.map(x=>`<b>${x}</b>`).join('')} ${u('gegen')} ${s.wurf.wd.map(x=>`<b class="v">${x}</b>`).join('')}<br>${u('verlust',{a:s.wurf.va,b:s.wurf.vd})}</p>`;
  if(s.ph==='erbe'&&s.gewaehlt)tat=`<p>📜 ${e(satz(s.neu))}</p><p>${u('merkt')}</p>`;
  else if(!darf)tat=s.ph==='erbe'?`<p>${u('wartet')}</p>`:'';
  else if(s.ph==='setzen')tat=`<p><b>${u('verst',{z:s.rest})}</b><br>${u('eigen')}</p>${L.von?`<p>${tn(L.von)}</p>${K('s1','+1')}${s.rest>=5?K('s5','+5',1):''}${K('sa',u('alle',{z:s.rest}),1)}`:''}`;
  else if(s.ph==='angriff')tat=`${s.bonus?`<p>${u('bonus')}</p>`:''}<p>${!L.von?u('a0'):!L.nach?u('a1',{t:tname(s,L.von)}):tn(L.von)+' ('+s.g[L.von].n+') → '+tn(L.nach)+' ('+s.g[L.nach].n+')'}</p>${L.von&&L.nach&&s.g[L.von].n>1?K('a1',u('einmal'))+K('aa',u('bis'),1):''}${K('fertig',u('fertig'),1)}`;
  else if(s.ph==='nach'){const frei=s.g[s.weg[0]].n-1;tat=`<p>${u('nach',{t:tname(s,s.weg[1])})}</p>${K('n'+frei,u('alle',{z:frei}))}${frei>1?K('n'+Math.ceil(frei/2),u('haelfte')+' ('+Math.ceil(frei/2)+')',1):''}${K('n0',u('keine'),1)}`;}
  else if(s.ph==='ziehen')tat=`<p>${u('schub',{z:s.schub})} ${!L.von?u('startf'):!L.nach?u('ziel'):tn(L.von)+' → '+tn(L.nach)}</p>${L.von&&L.nach&&s.g[L.von].n>1?K('za',u('alle',{z:s.g[L.von].n-1}))+(s.g[L.von].n>2?K('zh',u('haelfte'),1):''):''}${K('ende',u('ende'),1)}`;
  else {
    const arten=['stadt','festung','seeweg'];
    if((s.k.flotte[volk(s,i)]||0)<6)arten.push('volk');
    tat=`<p><b>${u('sieg')}</b></p>${arten.map(a=>K('w-'+a,u('w-'+a),L.art!==a)).join('')}`;
    if(arten.includes(L.art)){tat+=`<p>${u('e-'+L.art)}</p>`;
      if(L.art==='volk')tat+=K('ok',u('ok'));
      else{tat+=`<p>${!L.von?u('tippe'):tn(L.von)+(L.art==='seeweg'?' → '+(L.nach?tn(L.nach):u('zweite')):'')}</p>`;
        if(L.art==='stadt'&&L.von)tat+=`<input id="nlName" maxlength="16" placeholder="${u('name')}" value="${e(L.name||'')}">`;
        if(L.von&&(L.art!=='seeweg'||L.nach))tat+=K('ok',u('ok'));}}
  }
  el.innerHTML=`<div class="nlLeiste">${leiste}</div>${droht.length?`<p class="kiHinweis">${u('droht',{n:droht.join(', ')})}</p>`:''}${karte(s,L.von,L.nach?[L.nach]:ziele)}<div class="nlTat" aria-live="polite">${wurf}${tat}</div>
   <div class="nlLog">${s.log.map(x=>'<div>'+e(satz(x))+'</div>').join('')}
   <details class="kiRegeln" ${L.buch?'open':''}><summary>${u('buch')}</summary>
   ${s.nam.map((n,p)=>`<p>${VOLK[volk(s,p)].i} <b>${VOLK[volk(s,p)].n}</b> (${e(n)}): ${e(api.t(VOLK[volk(s,p)].k))}</p>`).join('')}
   <p>${INSELN.filter(x=>da(s,x.r[0])).map(x=>`<span style="color:${x.f}">■</span> ${x.n} +${x.b}`).join(' · ')}</p>
   <p><b>${u('chronik',{p:s.k.spiel})}</b></p>${s.k.chronik.map(x=>'<p>'+e(satz(x))+'</p>').join('')||`<p>${u('leer')}</p>`}
   ${api.ich===0?`<button class="kiBtn kiKlein" data-k="reset">${u('reset')}</button>`:''}</details></div>`;
  const d=el.querySelector('details');d.ontoggle=()=>{L.buch=d.open;};
  const nm=el.querySelector('#nlName');if(nm)nm.oninput=()=>{L.name=nm.value;};
  el.querySelectorAll('[data-t]').forEach(g=>{const tippe=()=>{
    if(!api.darf)return;const t=g.dataset.t,mein=s.g[t].p===i;
    if(s.ph==='setzen'){if(mein)L.von=t;}
    else if(s.ph==='angriff'){if(mein){L.von=s.g[t].n>1?t:null;L.nach=null;}else if(L.von&&nachbarn(s,L.von).includes(t))L.nach=t;}
    else if(s.ph==='ziehen'){if(!mein)return;if(L.von&&t!==L.von&&kette(s,L.von).includes(t))L.nach=t;else{L.von=s.g[t].n>1?t:null;L.nach=null;}}
    else if(s.ph==='erbe'&&L.art){if(L.art==='seeweg'&&L.von&&insel(t)!==insel(L.von)&&!nachbarn(s,L.von).includes(t))L.nach=t;else{L.von=t;L.nach=null;}}
    api.neu();};
    g.onclick=tippe;g.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();tippe();}};});
  el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k;
    if(k==='reset'){if(confirm(api.t(X.sicher))){try{localStorage.removeItem(SPEICHER);}catch(x){}b.textContent=api.t(X.geloescht);}return;}
    if(k.startsWith('w-')){L.art=k.slice(2);L.von=L.nach=null;api.neu();return;}
    if(!api.darf)return;
    if(k==='s1')api.send({a:'setzen',t:L.von,n:1});else if(k==='s5')api.send({a:'setzen',t:L.von,n:5});else if(k==='sa')api.send({a:'setzen',t:L.von,n:s.rest});
    else if(k==='a1'||k==='aa'){api.ton(180,.15);const z={a:'angriff',von:L.von,nach:L.nach,alle:k==='aa'};
      /* Unterricht: vor der ersten Aktion im Zug eine Fachfrage */
      if(KL&&!s.angriffe)api.frage(ok=>api.send(Object.assign(z,{bonus:ok===true})));else api.send(z);}
    else if(k==='fertig'||k==='ende')api.send({a:k});
    else if(k[0]==='n')api.send({a:'nach',n:+k.slice(1)});
    else if(k==='za'||k==='zh')api.send({a:'zug',von:L.von,nach:L.nach,n:k==='za'?s.g[L.von].n-1:Math.ceil((s.g[L.von].n-1)/2)});
    else if(k==='ok')api.send({a:'erbe',art:L.art,t:L.von,u:L.nach,name:L.name});});
}

Kiste.spiel({
  icon:KL?'🏬':'🗺️',name:T('Neuland – Die Karte vergisst nichts',['Filialfieber','Filialfieber','Filialfieber','Filialfieber','Filialfieber','Filialfieber','Filialfieber']),
  kurz:T('Erobert die Inseln. Wer gewinnt, verändert die Karte für alle folgenden Partien. 2 bis 5, auch gegen den Computer.',['Handelsketten erobern die Stadt: Personal verteilen, Werbung machen, Fachfragen beantworten. 2 bis 5 Teams.','Các chuỗi cửa hàng giành thành phố: chia nhân viên, khuyến mãi, trả lời câu hỏi. 2 đến 5 đội.','سلاسل المتاجر تتنافس على المدينة: وزّع الموظفين، قم بالدعاية، أجب عن الأسئلة. من 2 إلى 5 فرق.','Cadenas de tiendas conquistan la ciudad: reparte personal, haz publicidad, responde preguntas. 2 a 5 equipos.','Cadeias de lojas conquistam a cidade: distribui pessoal, faz publicidade, responde a perguntas. 2 a 5 equipas.','Мережі магазинів борються за місто: персонал, реклама, запитання. Від 2 до 5 команд.','Сети магазинов борются за город: распределяйте персонал, рекламируйте, отвечайте на вопросы. От 2 до 5 команд.']),
  regeln:T('<li><b>Zug:</b> Verstärkung setzen, angreifen (so oft du willst), einmal Truppen verschieben.</li><li><b>Verstärkung:</b> 1 je 3 Gebiete (mindestens 3), dazu Insel-Boni und Städte.</li><li><b>Würfeln:</b> Angriff bis 3 Würfel, Verteidigung bis 2. Höchste gegen höchste. Gleichstand gewinnt die Verteidigung.</li><li>Gestrichelte Linien sind Seewege.</li><li><b>Siegpunkte 🎯:</b> jede Hauptstadt 👑 in deiner Hand 1, jede ganze Insel 1, je 4 Muscheln 🐚 1 (1 Muschel pro Zug mit Eroberung).</li><li>Ziel: 4 Punkte (zu zweit 5), die du beim Start deines Zuges noch hast (also eine Runde halten). Oder du bleibst als Einzige übrig. Nach 30 Runden zählt der Punktestand.</li><li><b>Kampagne:</b> Der Sieg hinterlässt Städte, Festungen oder Seewege. Umkämpfte Gebiete werden Schlachtfelder 💥 (Verteidiger −1). Ab Partie 3 Sturmfluten, ab Partie 5 eine neue Insel. Gespeichert auf dem Gerät, das das Spiel eröffnet.</li>',['<li><b>Dein Zug:</b> Neues Personal verteilen, Werbeaktionen starten, einmal Personal versetzen.</li><li><b>Fachfrage:</b> vor der ersten Aktion. Richtig = bester Würfel +1.</li><li><b>Würfeln:</b> Werbung bis 3 Würfel, Verteidigung bis 2. Bei Gleichstand gewinnt die Verteidigung.</li><li><b>Punkte 🎯:</b> jedes Stammhaus 👑 1, jedes ganze Viertel 1, je 4 Treuepunkte 🐚 1.</li><li>Wer 4 Punkte hat (zu zweit 5) und sie eine Runde hält, gewinnt. Nach 8 Runden zählen die Punkte.</li><li>Wer gewinnt, verändert die Stadt für die nächsten Spiele.</li>','<li><b>Lượt của bạn:</b> chia nhân viên mới, làm khuyến mãi, chuyển nhân viên một lần.</li><li><b>Câu hỏi:</b> trước lần khuyến mãi đầu tiên. Đúng = xúc xắc cao nhất +1.</li><li><b>Xúc xắc:</b> khuyến mãi tối đa 3, bên giữ tối đa 2. Bằng nhau thì bên giữ thắng.</li><li><b>Điểm 🎯:</b> mỗi trụ sở 👑 1, mỗi khu phố trọn vẹn 1, mỗi 4 điểm thưởng 🐚 1.</li><li>Ai có 4 điểm (hai người: 5) và giữ được một vòng thì thắng. Sau 8 vòng tính điểm.</li><li>Người thắng thay đổi thành phố cho các ván sau.</li>','<li><b>دورك:</b> وزّع الموظفين الجدد، ابدأ الحملات، وانقل الموظفين مرة.</li><li><b>سؤال:</b> قبل أول حملة. الإجابة الصحيحة = أفضل نرد +1.</li><li><b>النرد:</b> المهاجم حتى 3 والمدافع حتى 2. عند التعادل يفوز المدافع.</li><li><b>النقاط 🎯:</b> كل مقر 👑 نقطة، كل حي كامل نقطة، كل 4 نقاط ولاء 🐚 نقطة.</li><li>من يصل إلى 4 نقاط (لاعبان: 5) ويحافظ عليها جولة يفوز. بعد 8 جولات تُحسب النقاط.</li><li>الفائز يغيّر المدينة للألعاب القادمة.</li>','<li><b>Tu turno:</b> reparte personal, haz campañas y mueve personal una vez.</li><li><b>Pregunta:</b> antes de la primera campaña. Correcta = mejor dado +1.</li><li><b>Dados:</b> la campaña hasta 3, la defensa hasta 2. Con empate gana la defensa.</li><li><b>Puntos 🎯:</b> cada casa central 👑 1, cada barrio completo 1, cada 4 puntos de fidelidad 🐚 1.</li><li>Quien tiene 4 puntos (dos jugadores: 5) y los mantiene una ronda gana. Tras 8 rondas cuentan los puntos.</li><li>Quien gana cambia la ciudad para las próximas partidas.</li>','<li><b>A tua vez:</b> distribui pessoal, faz campanhas e muda pessoal uma vez.</li><li><b>Pergunta:</b> antes da primeira campanha. Certa = melhor dado +1.</li><li><b>Dados:</b> campanha até 3, defesa até 2. Em empate ganha a defesa.</li><li><b>Pontos 🎯:</b> cada sede 👑 1, cada bairro completo 1, cada 4 pontos de fidelidade 🐚 1.</li><li>Quem tem 4 pontos (dois jogadores: 5) e os mantém uma ronda ganha. Após 8 rondas contam os pontos.</li><li>Quem ganha muda a cidade para os próximos jogos.</li>','<li><b>Твій хід:</b> розстав новий персонал, проведи акції, один раз переведи людей.</li><li><b>Запитання:</b> перед першою акцією. Правильно = найкращий кубик +1.</li><li><b>Кубики:</b> акція до 3, захист до 2. За нічиєї перемагає захист.</li><li><b>Бали 🎯:</b> кожен головний офіс 👑 1, кожен цілий квартал 1, кожні 4 бали лояльності 🐚 1.</li><li>Хто має 4 бали (удвох 5) і утримає їх раунд, перемагає. Після 8 раундів рахують бали.</li><li>Переможець змінює місто для наступних ігор.</li>','<li><b>Твой ход:</b> распредели новый персонал, проведи акции, один раз перемести людей.</li><li><b>Вопрос:</b> перед первой акцией. Верно = лучший кубик +1.</li><li><b>Кубики:</b> акция до 3, защита до 2. При равенстве побеждает защита.</li><li><b>Баллы 🎯:</b> каждый головной офис 👑 1, каждый целый квартал 1, каждые 4 бонусных балла 🐚 1.</li><li>У кого 4 балла (вдвоём 5) и кто удержит их раунд, тот победил. После 8 раундов считают баллы.</li><li>Победитель меняет город для следующих игр.</li>']),
  min:2,max:5,nurDeutsch:!KL,ohneThema:!KL,stufen:!KL,botPause:900,
  start,zug,bot,
  dran:s=>[s.z],
  ende:s=>s.gewaehlt?{sieger:[s.sieger]}:null,
  zeichne
});
})();
