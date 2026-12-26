/* Rechenaufgaben für die Fachlager-Mathe-Module (Zufallszahlen, Ergebnis immer glatt). */
(function(){
function z(a,b){return a+Math.floor(Math.random()*(b-a+1));}
function w(l){return l[z(0,l.length-1)];}
function r2(x){return Math.round(x*100)/100;}
function de(x){return String(r2(x)).replace('.',',');}
/* Texte je Sprache; {…} wird durch die Zahlen ersetzt. */
var SPR=["de", "vi", "ar", "uk", "es", "pt", "ru", "tr"];
var TX={
"kontrolliert": [
"{a}/{n} von {m} Paketen sind kontrolliert. Wie viele Pakete sind das?",
"{a}/{n} của {m} gói hàng đã được kiểm tra. Đó là bao nhiêu gói?",
"تم فحص {a}/{n} من {m} طرداً. كم عدد هذه الطرود؟",
"{a}/{n} з {m} пакунків перевірено. Скільки це пакунків?",
"Se han controlado {a}/{n} de {m} paquetes. ¿Cuántos paquetes son?",
"{a}/{n} de {m} encomendas estão controladas. Quantas encomendas são?",
"Проверено {a}/{n} из {m} посылок. Сколько это посылок?",
"{m} paketin {a}/{n} kadarı kontrol edildi. Bu kaç paket eder?"
],
"bruchplus": [
"Rechne: {a}/{n} + {b}/{n} = ? (als Bruch, z. B. 3/4)",
"Tính: {a}/{n} + {b}/{n} = ? (dạng phân số, ví dụ 3/4)",
"احسب: {a}/{n} + {b}/{n} = ؟ (على شكل كسر، مثلاً 3/4)",
"Обчисли: {a}/{n} + {b}/{n} = ? (дробом, напр. 3/4)",
"Calcula: {a}/{n} + {b}/{n} = ? (como fracción, p. ej. 3/4)",
"Calcula: {a}/{n} + {b}/{n} = ? (em fração, p. ex. 3/4)",
"Посчитай: {a}/{n} + {b}/{n} = ? (дробью, напр. 3/4)",
"Hesapla: {a}/{n} + {b}/{n} = ? (kesir olarak, örn. 3/4)"
],
"erweitern": [
"Erweitern: {a}/{n} = ?/{m} (nur die Zahl oben)",
"Quy đồng mở rộng: {a}/{n} = ?/{m} (chỉ ghi tử số)",
"وسّع الكسر: {a}/{n} = ؟/{m} (اكتب البسط فقط)",
"Розшир дріб: {a}/{n} = ?/{m} (лише чисельник)",
"Amplía: {a}/{n} = ?/{m} (solo el numerador)",
"Amplia: {a}/{n} = ?/{m} (só o numerador)",
"Расширь дробь: {a}/{n} = ?/{m} (только числитель)",
"Genişlet: {a}/{n} = ?/{m} (yalnızca pay)"
],
"mal": [
"oben und unten mal {f}: {e}",
"nhân cả tử và mẫu với {f}: {e}",
"اضرب البسط والمقام في {f}: {e}",
"чисельник і знаменник помножити на {f}: {e}",
"arriba y abajo por {f}: {e}",
"em cima e em baixo vezes {f}: {e}",
"числитель и знаменатель умножить на {f}: {e}",
"pay ve paydayı {f} ile çarp: {e}"
],
"kartons": [
"{a} Kartons wiegen {g} kg. Wie viel kg wiegen {b} Kartons?",
"{a} thùng nặng {g} kg. {b} thùng nặng bao nhiêu kg?",
"وزن {a} كرتونات {g} كغ. كم كيلوغراماً تزن {b} كرتونة؟",
"{a} коробок важать {g} кг. Скільки кг важать {b} коробок?",
"{a} cajas pesan {g} kg. ¿Cuántos kg pesan {b} cajas?",
"{a} caixas pesam {g} kg. Quantos kg pesam {b} caixas?",
"{a} коробок весят {g} кг. Сколько кг весят {b} коробок?",
"{a} koli {g} kg geliyor. {b} koli kaç kg gelir?"
],
"lkw": [
"{a} Mitarbeiter entladen einen LKW in {h} Stunden. Wie viele Stunden brauchen {b} Mitarbeiter?",
"{a} nhân viên dỡ một xe tải trong {h} giờ. {b} nhân viên cần bao nhiêu giờ?",
"يفرغ {a} موظفين شاحنة خلال {h} ساعات. كم ساعة يحتاج {b} موظفين؟",
"{a} працівників розвантажують вантажівку за {h} год. Скільки годин потрібно {b} працівникам?",
"{a} empleados descargan un camión en {h} horas. ¿Cuántas horas necesitan {b} empleados?",
"{a} empregados descarregam um camião em {h} horas. De quantas horas precisam {b} empregados?",
"{a} сотрудников разгружают грузовик за {h} ч. Сколько часов нужно {b} сотрудникам?",
"{a} çalışan bir tırı {h} saatte boşaltıyor. {b} çalışan kaç saatte boşaltır?"
],
"paletten": [
"{p} von 100 Paletten sind beschädigt. Wie viel Prozent sind das?",
"{p} trên 100 pallet bị hỏng. Đó là bao nhiêu phần trăm?",
"{p} من 100 منصة نقالة تالفة. كم النسبة المئوية؟",
"{p} зі 100 палет пошкоджені. Скільки це відсотків?",
"{p} de 100 palés están dañados. ¿Qué porcentaje es?",
"{p} de 100 paletes estão danificadas. Que percentagem é?",
"{p} из 100 паллет повреждены. Сколько это процентов?",
"100 paletin {p} tanesi hasarlı. Bu yüzde kaçtır?"
],
"von100": [
"{p} von 100 = {p} %",
"{p} trên 100 = {p} %",
"{p} من 100 = {p} %",
"{p} зі 100 = {p} %",
"{p} de 100 = {p} %",
"{p} de 100 = {p} %",
"{p} из 100 = {p} %",
"100’de {p} = %{p}"
],
"wieviel": [
"Wie viel sind {p} % von {g} Paketen?",
"{p} % của {g} gói hàng là bao nhiêu?",
"كم يساوي {p} % من {g} طرداً؟",
"Скільки становить {p} % від {g} пакунків?",
"¿Cuánto es el {p} % de {g} paquetes?",
"Quanto são {p} % de {g} encomendas?",
"Сколько составляет {p} % от {g} посылок?",
"{g} paketin %{p} kadarı kaçtır?"
],
"spaet": [
"{v} von {g} Sendungen kommen zu spät. Wie viel Prozent sind das?",
"{v} trên {g} lô hàng đến muộn. Đó là bao nhiêu phần trăm?",
"تصل {v} من {g} شحنة متأخرة. كم النسبة المئوية؟",
"{v} з {g} відправлень запізнюються. Скільки це відсотків?",
"{v} de {g} envíos llegan tarde. ¿Qué porcentaje es?",
"{v} de {g} envios chegam atrasados. Que percentagem é?",
"{v} из {g} отправлений опаздывают. Сколько это процентов?",
"{g} gönderinin {v} tanesi geç geliyor. Bu yüzde kaçtır?"
],
"bestand": [
"{p} % des Bestands sind {v} Stück. Wie groß ist der ganze Bestand?",
"{p} % lượng tồn kho là {v} cái. Toàn bộ tồn kho là bao nhiêu?",
"{p} % من المخزون تساوي {v} قطعة. كم المخزون كله؟",
"{p} % запасу – це {v} шт. Який увесь запас?",
"El {p} % de las existencias son {v} unidades. ¿Cuál es el total de existencias?",
"{p} % do stock são {v} unidades. Qual é o stock total?",
"{p} % запаса – это {v} шт. Каков весь запас?",
"Stokun %{p} kadarı {v} adet. Toplam stok kaçtır?"
],
"brutto": [
"Netto {g} €, dazu 19 % Umsatzsteuer. Wie hoch ist der Bruttopreis in €?",
"Giá chưa thuế {g} €, cộng 19 % thuế VAT. Giá gồm thuế là bao nhiêu €?",
"السعر الصافي {g} €، تضاف 19 % ضريبة القيمة المضافة. كم السعر الإجمالي باليورو؟",
"Нетто {g} €, плюс 19 % ПДВ. Яка ціна брутто в €?",
"Neto {g} €, más 19 % de IVA. ¿Cuál es el precio bruto en €?",
"Líquido {g} €, mais 19 % de IVA. Qual é o preço bruto em €?",
"Нетто {g} €, плюс 19 % НДС. Какова цена брутто в €?",
"Net {g} €, artı %19 KDV. Brüt fiyat kaç €?"
],
"rabatt": [
"{g} €, {p} % Rabatt. Wie viel € zahlst du?",
"{g} €, giảm giá {p} %. Bạn trả bao nhiêu €?",
"{g} €، خصم {p} %. كم يورو تدفع؟",
"{g} €, знижка {p} %. Скільки € ти платиш?",
"{g} €, {p} % de descuento. ¿Cuántos € pagas?",
"{g} €, {p} % de desconto. Quantos € pagas?",
"{g} €, скидка {p} %. Сколько € ты платишь?",
"{g} €, %{p} indirim. Kaç € ödersin?"
],
"skonto": [
"{g} €, {p} % Skonto. Wie viel € zahlst du?",
"{g} €, chiết khấu thanh toán sớm {p} %. Bạn trả bao nhiêu €?",
"{g} €، خصم سداد {p} %. كم يورو تدفع؟",
"{g} €, сконто {p} %. Скільки € ти платиш?",
"{g} €, {p} % de descuento por pronto pago. ¿Cuántos € pagas?",
"{g} €, {p} % de desconto de pronto pagamento. Quantos € pagas?",
"{g} €, сконто {p} %. Сколько € ты платишь?",
"{g} €, %{p} peşin ödeme iskontosu. Kaç € ödersin?"
],
"gestiegen": [
"Gestern {g} Pakete, heute {n} Pakete. Um wie viel Prozent ist die Menge gestiegen?",
"Hôm qua {g} gói, hôm nay {n} gói. Số lượng tăng bao nhiêu phần trăm?",
"أمس {g} طرداً واليوم {n}. بكم بالمئة ارتفعت الكمية؟",
"Учора {g} пакунків, сьогодні {n}. На скільки відсотків зросла кількість?",
"Ayer {g} paquetes, hoy {n}. ¿En qué porcentaje ha subido la cantidad?",
"Ontem {g} encomendas, hoje {n}. Em que percentagem subiu a quantidade?",
"Вчера {g} посылок, сегодня {n}. На сколько процентов выросло количество?",
"Dün {g} paket, bugün {n} paket. Miktar yüzde kaç arttı?"
],
"gesunken": [
"Gestern {g} Pakete, heute {n} Pakete. Um wie viel Prozent ist die Menge gesunken?",
"Hôm qua {g} gói, hôm nay {n} gói. Số lượng giảm bao nhiêu phần trăm?",
"أمس {g} طرداً واليوم {n}. بكم بالمئة انخفضت الكمية؟",
"Учора {g} пакунків, сьогодні {n}. На скільки відсотків зменшилася кількість?",
"Ayer {g} paquetes, hoy {n}. ¿En qué porcentaje ha bajado la cantidad?",
"Ontem {g} encomendas, hoje {n}. Em que percentagem desceu a quantidade?",
"Вчера {g} посылок, сегодня {n}. На сколько процентов уменьшилось количество?",
"Dün {g} paket, bugün {n} paket. Miktar yüzde kaç azaldı?"
],
"unterschied": [
"Unterschied {e}",
"Chênh lệch {e}",
"الفرق {e}",
"Різниця {e}",
"Diferencia {e}",
"Diferença {e}",
"Разница {e}",
"Fark {e}"
],
"lager": [
"Anfangsbestand {a} Stück, Endbestand {e} Stück. Durchschnittlicher Lagerbestand?",
"Tồn đầu kỳ {a} cái, tồn cuối kỳ {e} cái. Tồn kho trung bình?",
"مخزون أول المدة {a} قطعة وآخر المدة {e} قطعة. ما متوسط المخزون؟",
"Початковий залишок {a} шт., кінцевий {e} шт. Середній складський запас?",
"Existencias iniciales {a} unidades, finales {e}. ¿Existencias medias?",
"Stock inicial {a} unidades, final {e}. Stock médio?",
"Начальный остаток {a} шт., конечный {e} шт. Средний складской запас?",
"Dönem başı stok {a} adet, dönem sonu {e} adet. Ortalama stok?"
],
"uh": [
"Wareneinsatz {w} Stück, durchschnittlicher Lagerbestand {d} Stück. Umschlagshäufigkeit?",
"Lượng hàng đã bán {w} cái, tồn kho trung bình {d} cái. Số vòng quay hàng?",
"الكمية المبيعة {w} قطعة ومتوسط المخزون {d} قطعة. ما معدل دوران المخزون؟",
"Витрата товару {w} шт., середній запас {d} шт. Оборотність?",
"Consumo de mercancías {w} unidades, existencias medias {d}. ¿Rotación?",
"Consumo de mercadorias {w} unidades, stock médio {d}. Rotação?",
"Расход товара {w} шт., средний запас {d} шт. Оборачиваемость?",
"Satılan mal {w} adet, ortalama stok {d} adet. Stok devir hızı?"
],
"ld": [
"Umschlagshäufigkeit {h}. Durchschnittliche Lagerdauer in Tagen (360 Tage)?",
"Số vòng quay {h}. Thời gian lưu kho trung bình tính bằng ngày (360 ngày)?",
"معدل الدوران {h}. ما متوسط مدة التخزين بالأيام (360 يوماً)؟",
"Оборотність {h}. Середня тривалість зберігання в днях (360 днів)?",
"Rotación {h}. ¿Duración media de almacenamiento en días (360 días)?",
"Rotação {h}. Duração média de armazenagem em dias (360 dias)?",
"Оборачиваемость {h}. Средний срок хранения в днях (360 дней)?",
"Stok devir hızı {h}. Ortalama depolama süresi kaç gün (360 gün)?"
]
};
function T(k,v){var o={};SPR.forEach(function(l,i){o[l]=TX[k][i].replace(/\{(\w)\}/g,function(_,n){return v[n];});});return o;}
function A(text,ans,weg,extra){var q={ty:'num',q:typeof text==='string'?gleich(text):text,ans:r2(ans),x:typeof weg==='string'?{de:weg}:weg};if(extra)for(var k in extra)q[k]=extra[k];return q;}
function gleich(t){var o={};SPR.forEach(function(l){o[l]=t;});return o;} /* reine Rechnung ohne Wörter */
var G={
 bruch:function(){var n=w([3,4,5,6,8,10]),a=z(1,n-1),m=n*z(3,12);
  return w([
   function(){return A(T('kontrolliert',{a:a,n:n,m:m}),m/n*a,m+' : '+n+' · '+a+' = '+m/n*a);},
   function(){var b=z(1,n-1),s=a+b;return A(T('bruchplus',{a:a,b:b,n:n}),s/n,a+'/'+n+' + '+b+'/'+n+' = '+s+'/'+n,{roh:1,zeig:s+'/'+n,tol:0.001});},
   function(){var f=z(2,5);return A(T('erweitern',{a:a,n:n,m:n*f}),a*f,T('mal',{f:f,e:a*f+'/'+n*f}));}])();},
 groessen:function(){var u=w([['m','cm',100],['cm','mm',10],['kg','g',1000],['t','kg',1000],['l','ml',1000],['km','m',1000]]),v=w([0.5,1.5,2,2.5,3,4.25,7,12]);
  return Math.random()<0.5?A(de(v)+' '+u[0]+' = ? '+u[1],v*u[2],de(v)+' · '+u[2]+' = '+de(v*u[2])):A(de(v*u[2])+' '+u[1]+' = ? '+u[0],v,de(v*u[2])+' : '+u[2]+' = '+de(v));},
 dreisatz:function(){
  if(Math.random()<0.65){var a=z(2,8),b=z(9,20),p=w([1.5,2,2.5,3,4,6]);return A(T('kartons',{a:a,g:de(a*p),b:b}),b*p,de(a*p)+' : '+a+' = '+de(p)+' ; '+de(p)+' · '+b+' = '+de(b*p));}
  var x=w([[2,12,4],[3,8,4],[4,6,3],[6,4,8],[5,12,6],[8,6,4]]);return A(T('lkw',{a:x[0],h:x[1],b:x[2]}),x[0]*x[1]/x[2],x[0]+' · '+x[1]+' = '+x[0]*x[1]+' ; : '+x[2]+' = '+de(x[0]*x[1]/x[2]));},
 anteil:function(){var x=w([[1,2,50],[1,4,25],[3,4,75],[1,5,20],[2,5,40],[1,10,10],[3,10,30],[1,20,5]]);
  return Math.random()<0.5?A(x[0]+'/'+x[1]+' = ? %',x[2],x[0]+' : '+x[1]+' · 100 = '+x[2]+' %'):A(T('paletten',{p:x[2]}),x[2],T('von100',{p:x[2]}));},
 prozentwert:function(){var g=z(2,40)*20,p=w([5,10,15,20,25,30,40,75]);return A(T('wieviel',{p:p,g:g}),g*p/100,g+' : 100 · '+p+' = '+de(g*p/100));},
 prozentsatz:function(){var g=w([20,40,50,80,200,400,500]),p=w([5,10,15,20,25,30,40,60]),v=g*p/100;return A(T('spaet',{v:v,g:g}),p,v+' · 100 : '+g+' = '+p+' %');},
 grundwert:function(){var g=z(2,30)*20,p=w([5,10,20,25,40,50]),v=g*p/100;return A(T('bestand',{p:p,v:v}),g,v+' : '+p+' · 100 = '+g);},
 rabatt:function(){var g=z(2,30)*50,p=w([2,3,5,10,20]),m=w(['r','s','u']);
  if(m==='u')return A(T('brutto',{g:g}),g*1.19,g+' · 1,19 = '+de(g*1.19)+' €');
  return A(T(m==='r'?'rabatt':'skonto',{g:g,p:p}),g*(100-p)/100,g+' · '+(100-p)+' : 100 = '+de(g*(100-p)/100)+' €');},
 veraenderung:function(){var g=w([40,50,80,200,400,500]),p=w([5,10,20,25,50]),hoch=Math.random()<0.5,n=g*(100+(hoch?p:-p))/100;
  return A(T(hoch?'gestiegen':'gesunken',{g:g,n:n}),p,T('unterschied',{e:Math.abs(n-g)+' · 100 : '+g+' = '+p+' %'}));},
 kennzahlen:function(){
  return w([
   function(){var a=z(5,30)*20,e=z(5,30)*20;return A(T('lager',{a:a,e:e}),(a+e)/2,'('+a+' + '+e+') : 2 = '+de((a+e)/2));},
   function(){var d=w([50,100,200,250]),h=w([4,5,6,8,10,12]);return A(T('uh',{w:d*h,d:d}),h,d*h+' : '+d+' = '+h);},
   function(){var h=w([4,5,6,8,9,10,12]);return A(T('ld',{h:h}),360/h,'360 : '+h+' = '+de(360/h));}])();}
};
window.blitzGen=function(arten,n){var l=[],da={},i=0,v=0;while(l.length<n&&v<300){var q=G[arten[i++%arten.length]]();v++;if(!da[q.q.de]){da[q.q.de]=1;l.push(q);}}return l;};
})();
