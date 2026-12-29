/* Senden-Knopf für Selbsttests: Schüler schicken ihr Ergebnis (auf Wunsch anonym) an die Lehrkraft.
   Einbinden mit <script src="selbsttest_senden.js"></script> vor </body>.
   Liest nach „Auswerten“ das Ergebnis aus der Seite (#punkte, #details .detail .kopfz) und speichert es in Supabase.
   Mehrsprachige Tests: Der Kasten zeigt unter dem Deutschen die Übersetzung der gerade gewählten Sprache
   (erkannt über html[data-lang] oder einen gedrückten Sprachknopf .lb/.sp mit data-l).
   Auswertung: Lehreransicht/index.html */
(function(){
  if(window.__stSenden)return;window.__stSenden=1;
  var SB_URL='https://ujbeugydrnmgawdubmts.supabase.co';
  var SB_KEY='sb_publishable_GVxSlGG1oK5aZL2A18goWw_eHBh526H';
  var KLASSEN=['V26/1','V26/2','V26/4','V25/1','V25/3'];


  /* Punktekonto: Höchstpunkte der Selbsttests laut Papier-Punktekonto (Schlüssel: Fach|Modul), aber nie mehr als 3 */
  var PK_R={"LF1|1":2,"LF1|2":2,"LF1|3":2,"LF1|4":2,"LF1|5":2,"LF1|6":3,"LF1|7":2,"LF1|8":3,"LF1|9":2,"LF1|10":2,"LF1|11":2,"LF1|12":2,"LF2|1":4,"LF2|2":4,"LF2|3":2,"LF2|4":4,"LF2|5":4,"LF2|6":4,"LF2|7":2,"LF2|8":4,"LF2|9":4,"LF2|10":4,"LF2|11":4,"LF2|12":2,"LF2|13":4,"LF2|14":4,"LF2|15":2,"LF3|1":2,"LF3|2":2,"LF3|3":2,"LF3|4":2,"LF3|5":2,"LF3|6":2,"LF3|7":2,"LF3|8":2,"LF3|9":2,"LF3|10":2,"LF3|11":2,"LF3|12":2,"LF3|13":2,"LF3|14":2,"LF3|15":2,"LF3|16":2,"LF3|17":1,"LF3|18":1,"LF4|1":3,"LF4|2":4,"LF4|3":2,"LF4|4":2,"LF4|5":3,"LF4|6":4,"LF4|7":3,"LF4|8":4,"LF4|9":3,"LF4|10":3,"LF4|11":2,"LF5|1":5,"LF5|2":4,"LF5|3":4,"LF5|4":4,"LF5|5":3,"LF5|6":3,"LF5|7":3,"LF5|8":4,"LF5|9":4,"LF5|10":2,"LF5|11":4,"LF6|1":2,"LF6|2":3,"LF6|3":3,"LF6|4":2,"LF6|5":3,"LF6|6":2,"LF6|7":3,"LF6|8":3,"LF6|9":3,"LF6|10":2,"LF6|11":3,"LF6|12":2,"LF6|13":3,"LF7|1":3,"LF7|2":3,"LF7|3":3,"LF7|4":2,"LF7|5":3,"LF7|6":2,"LF7|7":3,"LF7|8":3,"LF7|9":3,"LF7|10":3,"LF7|11":3,"LF7|12":2,"LF7|13":3,"LF8|1":7,"LF8|2":10,"LF8|3":7,"LF8|4":7,"LF9|1":4,"LF9|2":6,"LF9|3":3,"LF9|4":6,"LF9|5":4,"LF9|6":4,"LF9|7":2,"LF9|8":2,"WiSo1|1":4,"WiSo1|2":3,"WiSo1|3":4,"WiSo1|4":4,"WiSo1|5":3,"WiSo1|6":4,"WiSo1|7":3,"WiSo1|8":4,"WiSo1|9":3,"WiSo1|10":5,"WiSo1|11":3,"WiSo1|12":3,"WiSo2|1":3,"WiSo2|2":4,"WiSo2|3":4,"WiSo2|4":4,"WiSo2|5":4,"WiSo2|6":5,"WiSo2|7":4,"WiSo2|8":4,"WiSo2|9":4,"WiSo2|10":7,"WiSo2|11":3,"WPF-Grafiken|1":6,"WPF-Grafiken|2":6,"WPF-Grafiken|3":6,"WPF-Grafiken|4":6,"WPF-Grafiken|5":6,"WPF-Grafiken|6":6,"WPF-Methoden|1":4,"WPF-Methoden|2":4,"WPF-Methoden|3":4,"WPF-Methoden|4":4,"WPF-Methoden|5":3,"WPF-Methoden|6":3,"WPF-Methoden|7":3,"LF1|13":3,"LF6|14":3,"LF7|14":3,"LF9|9":3,"WPF-Methoden|8":3,"LF10|1":3,"LF10|2":3,"LF10|3":3,"LF10|4":3,"LF10|5":3,"LF10|6":3,"LF10|7":3,"LF10|8":3,"LF10|9":3,"LF10|10":3,"LFX|1":3,"LFX|2":3,"LFX|3":3,"LFX|4":3,"LFX|5":3,"LFX|6":3};
  var PK_URL=SB_URL+'/rest/v1/rpc/pk_auto_buchen';
  function pkRegel(){
    var f=decodeURIComponent(location.pathname.split('/').pop()||''),m=f.match(/^(LF\d+|LFX|WiSo\d|WPF-[A-Za-z]+)_M_(\d+)_Selbsttest/);
    /* Selbsttests ohne Modulnummer (große Tests, Operatoren); die spanische Fassung zählt als derselbe Test */
    var s=f.match(/^(WiSo1|WPF-Methoden)_(?:Grosser_Selbsttest_([AB])_|(?:Einschub|Zusatzmodul)_Operatoren_-_Selbsttest)/);
    if(s)return {titel:s[1]+' · '+(s[2]?'Großer Selbsttest '+s[2]:'Operatoren')+' · Selbsttest',max:3};
    if(!m)return null;var mx=Math.min(3,PK_R[m[1]+'|'+m[2]]||0);
    return mx?{titel:m[1]+' M'+m[2]+' · Selbsttest',max:mx}:null;
  }
  var PKR=pkRegel();

  /* Wiederholung eines selbst gebuchten Tests oder Spiels: Der Server vergibt ggf. einen Stern (Punktekonto/update_8.sql). */
  function stern(code,titel,anteil){
    if(!(anteil>=0.8))return;
    fetch(SB_URL+'/rest/v1/rpc/pk_ueben',{method:'POST',headers:{'apikey':SB_KEY,'Content-Type':'application/json'},body:JSON.stringify({p_code:code,p_titel:titel,p_anteil:Math.min(1,anteil)})})
      .then(function(x){return x.ok?x.json():null;}).then(function(r){
        if(r!=='stern'&&r!=='punkt')return;
        var d=document.createElement('div');d.setAttribute('role','status');d.textContent=r==='punkt'?'⭐ +1  →  🏅 +1':'⭐ +1';
        d.style.cssText='position:fixed;left:50%;top:18%;transform:translateX(-50%);z-index:2147483647;background:#fff3b0;color:#13275a;border:3px solid #d9a400;border-radius:18px;padding:18px 30px;font:800 34px system-ui,Arial,sans-serif;white-space:pre;box-shadow:0 8px 30px rgba(0,0,0,.35)';
        document.body.appendChild(d);setTimeout(function(){d.remove();},4000);
      }).catch(function(){});
  }

  /* Jedes Spiel und jeder Test zählt nur einmal: steht der Titel schon im Konto, wird nichts gebucht. */
  function einmal(code,titel,senden,anteil){
    function n(t){return String(t||'').slice(0,120).replace(/ (mehrsprachig|uebersetzt|ES|PT)(?= |$)/gi,'').trim();}
    return fetch(SB_URL+'/rest/v1/rpc/pk_konto',{method:'POST',headers:{'apikey':SB_KEY,'Content-Type':'application/json'},body:JSON.stringify({p_code:code})})
      .then(function(x){if(!x.ok)throw 0;return x.json();}).then(function(k){
        var e=((k&&k.eintraege)||[]).filter(function(x){return n(x.titel)===n(titel);})[0];
        if(e&&e.quelle==='auto')stern(code,e.titel,anteil);
        return e?(e.quelle==='auto'?'schon':'vorhanden'):senden();
      });
  }

  var erg=document.getElementById('ergebnis');
  if(!erg)return;

  /* Für „Mein Stand“ im Tagesplan: auf diesem Gerät merken, dass der Test ausgewertet wurde. */
  var warte=setInterval(function(){
    if(!erg.getClientRects().length)return;clearInterval(warte);
    try{var n=decodeURIComponent(location.pathname.split('/').pop()||'').replace(/\.html?$/i,'').replace(/(_(mehrsprachig|uebersetzt|ES|PT))+$/i,'');
      var m=JSON.parse(localStorage.getItem('tp_fertig')||'{}')||{},d=new Date();
      m[n]=new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);localStorage.setItem('tp_fertig',JSON.stringify(m));}catch(e){}
  },1500);

  /* Reihenfolge: titel, klasse, anonym, mitname, vorname, senden, gesendet, danke, fKlasse, fName, fNetz, info, wird */
  var K=['titel','klasse','anonym','mitname','vorname','senden','gesendet','danke','fKlasse','fName','fNetz','info','wird','nachricht','nachrichtph'];
  var TX={
    de:['📨 Ergebnis an deine Lehrerin senden','Deine Klasse:','anonym senden (ohne Namen)','mit meinem Namen senden','Vorname:','Ergebnis senden','✓ Gesendet','Danke! Dein Ergebnis ist angekommen.','Bitte wähle zuerst deine Klasse aus.','Bitte gib deinen Vornamen ein – oder wähle „anonym senden“.','Das Senden hat nicht geklappt. Prüfe dein Internet und versuche es noch einmal.','Gesendet werden nur: Test, Klasse, Punkte und welche Aufgaben richtig oder falsch waren – bei „anonym“ ohne Namen.','Wird gesendet …','Was ich noch sagen wollte … (freiwillig)','Hier kannst du mir etwas mitteilen – du musst nicht.'],
    uk:['Надіслати результат своїй вчительці','Твій клас','надіслати анонімно (без імені)','надіслати з моїм ім’ям','Ім’я','Надіслати результат','Надіслано','Дякуємо! Твій результат отримано.','Спочатку вибери свій клас.','Введи своє ім’я – або вибери «надіслати анонімно».','Не вдалося надіслати. Перевір інтернет і спробуй ще раз.','Надсилаються лише: тест, клас, бали та які завдання правильні чи неправильні – при «анонімно» без імені.','Надсилається …','Що я ще хотів/хотіла сказати … (необов’язково)','Тут можеш щось написати мені – але не обов’язково.'],
    ru:['Отправить результат своей учительнице','Твой класс','отправить анонимно (без имени)','отправить с моим именем','Имя','Отправить результат','Отправлено','Спасибо! Твой результат получен.','Сначала выбери свой класс.','Введи своё имя – или выбери «отправить анонимно».','Отправить не удалось. Проверь интернет и попробуй ещё раз.','Отправляются только: тест, класс, баллы и какие задания верны или неверны – при «анонимно» без имени.','Отправляется …','Что я ещё хотел(а) сказать … (по желанию)','Здесь можно что-то написать мне – но не обязательно.'],
    pt:['Enviar o resultado à tua professora','A tua turma','enviar anonimamente (sem nome)','enviar com o meu nome','Nome próprio','Enviar resultado','Enviado','Obrigado! O teu resultado chegou.','Escolhe primeiro a tua turma.','Escreve o teu nome próprio – ou escolhe «enviar anonimamente».','O envio não funcionou. Verifica a internet e tenta outra vez.','Só é enviado: teste, turma, pontos e que tarefas estavam certas ou erradas – em «anónimo» sem nome.','A enviar …','O que eu ainda queria dizer … (opcional)','Aqui podes deixar-me uma mensagem – mas não és obrigado/a.'],
    es:['Enviar el resultado a tu profesora','Tu clase','enviar de forma anónima (sin nombre)','enviar con mi nombre','Nombre','Enviar resultado','Enviado','¡Gracias! Tu resultado ha llegado.','Primero elige tu clase.','Escribe tu nombre – o elige «enviar de forma anónima».','El envío no ha funcionado. Revisa tu internet e inténtalo otra vez.','Solo se envía: test, clase, puntos y qué tareas estaban bien o mal – con «anónimo» sin nombre.','Enviando …','Lo que todavía quería decir … (opcional)','Aquí puedes dejarme un mensaje – pero no es obligatorio.'],
    ar:['أرسل نتيجتك إلى معلّمتك','صفّك','إرسال بدون اسم','إرسال مع اسمي','الاسم الأول','إرسال النتيجة','تم الإرسال','شكرًا! وصلت نتيجتك.','اختر صفّك أولًا.','اكتب اسمك الأول – أو اختر «إرسال بدون اسم».','لم ينجح الإرسال. تحقّق من الإنترنت وحاول مرة أخرى.','يُرسَل فقط: الاختبار والصف والنقاط وأيّ المهام كانت صحيحة أو خاطئة – وعند «بدون اسم» لا يُرسَل الاسم.','جارٍ الإرسال …','ما أردت قوله أيضًا … (اختياري)','يمكنك أن تكتب لي رسالة هنا – لكن ذلك ليس إلزاميًا.'],
    vi:['Gửi kết quả cho cô giáo','Lớp của bạn','gửi ẩn danh (không có tên)','gửi kèm tên của tôi','Tên','Gửi kết quả','Đã gửi','Cảm ơn! Kết quả của bạn đã được gửi đến.','Hãy chọn lớp của bạn trước.','Hãy nhập tên của bạn – hoặc chọn «gửi ẩn danh».','Gửi không thành công. Hãy kiểm tra internet và thử lại.','Chỉ gửi: bài kiểm tra, lớp, điểm và câu nào đúng hay sai – nếu chọn «ẩn danh» thì không có tên.','Đang gửi …','Điều em còn muốn nói … (không bắt buộc)','Em có thể nhắn cho cô ở đây – nhưng không bắt buộc.'],
    tr:['Sonucunu öğretmenine gönder','Sınıfın','isimsiz gönder (adsız)','adımla gönder','Adın','Sonucu gönder','Gönderildi','Teşekkürler! Sonucun ulaştı.','Önce sınıfını seç.','Adını yaz – ya da «isimsiz gönder» seçeneğini seç.','Gönderme başarısız oldu. İnternetini kontrol et ve tekrar dene.','Yalnızca şunlar gönderilir: test, sınıf, puan ve hangi görevlerin doğru ya da yanlış olduğu – «isimsiz» seçilirse adsız.','Gönderiliyor …','Söylemek istediğim başka bir şey … (isteğe bağlı)','Buraya bana bir mesaj yazabilirsin – zorunlu değil.']
  };

  K=K.concat(['pkcode','pkok','pkvorh','pkfalsch','pkinfo','pkschon']);
  var PKX={
    de:['Code fürs Punktekonto (freiwillig)','Auch ins Punktekonto eingetragen:','Im Punktekonto stehen für diesen Test schon Punkte von deiner Lehrerin.','Der Code wurde nicht gefunden. Das Ergebnis ist trotzdem gesendet – prüfe deinen Code im Punktekonto.','Mit deinem Code werden die Punkte automatisch in dein Punktekonto eingetragen. Jeder Test zählt nur einmal: das erste gebuchte Ergebnis.','Schon gebucht. Jedes Spiel und jeder Test zählt nur einmal.'],
    uk:['Код рахунку балів (необов’язково)','Також записано в рахунок балів:','У рахунку балів за цей тест уже є бали від вчительки.','Код не знайдено. Результат усе одно надіслано – перевір код у рахунку балів.','З твоїм кодом бали автоматично записуються в твій рахунок балів. Кожен тест враховується лише один раз: перший записаний результат.','Уже записано. Кожна гра й кожен тест враховуються лише один раз.'],
    ru:['Код счёта баллов (по желанию)','Также записано в счёт баллов:','В счёте баллов за этот тест уже есть баллы от учительницы.','Код не найден. Результат всё равно отправлен – проверь код в счёте баллов.','С твоим кодом баллы автоматически записываются в твой счёт баллов. Каждый тест засчитывается только один раз: первый записанный результат.','Уже записано. Каждая игра и каждый тест засчитываются только один раз.'],
    pt:['Código da conta de pontos (opcional)','Também registado na conta de pontos:','Na conta de pontos já há pontos da tua professora para este teste.','Código não encontrado. O resultado foi enviado na mesma – verifica o código na conta de pontos.','Com o teu código, os pontos são registados automaticamente na tua conta de pontos. Cada teste só conta uma vez: o primeiro resultado registado.','Já registado. Cada jogo e cada teste só conta uma vez.'],
    es:['Código de la cuenta de puntos (opcional)','También anotado en la cuenta de puntos:','En la cuenta de puntos ya hay puntos de tu profesora para este test.','Código no encontrado. El resultado se envió igualmente – revisa el código en la cuenta de puntos.','Con tu código, los puntos se anotan automáticamente en tu cuenta de puntos. Cada test solo cuenta una vez: el primer resultado anotado.','Ya está anotado. Cada juego y cada test solo cuenta una vez.'],
    ar:['رمز رصيد النقاط (اختياري)','تم تسجيله أيضًا في رصيد النقاط:','يوجد في رصيد النقاط نقاط لهذا الاختبار من معلّمتك بالفعل.','لم يتم العثور على الرمز. تم إرسال النتيجة مع ذلك – تحقّق من الرمز في رصيد النقاط.','برمزك تُسجَّل النقاط تلقائيًا في رصيد نقاطك. كل اختبار يُحتسب مرة واحدة فقط: أول نتيجة مسجَّلة.','تم التسجيل من قبل. كل لعبة وكل اختبار يُحتسب مرة واحدة فقط.'],
    vi:['Mã tài khoản điểm (không bắt buộc)','Cũng đã ghi vào tài khoản điểm:','Trong tài khoản điểm đã có điểm của cô giáo cho bài kiểm tra này.','Không tìm thấy mã. Kết quả vẫn đã được gửi – hãy kiểm tra mã trong tài khoản điểm.','Với mã của bạn, điểm được tự động ghi vào tài khoản điểm. Mỗi bài kiểm tra chỉ tính một lần: kết quả được ghi đầu tiên.','Đã ghi rồi. Mỗi trò chơi và bài kiểm tra chỉ tính một lần.'],
    tr:['Puan hesabı kodu (isteğe bağlı)','Puan hesabına da kaydedildi:','Puan hesabında bu test için öğretmeninden gelen puan zaten var.','Kod bulunamadı. Sonuç yine de gönderildi – puan hesabındaki kodu kontrol et.','Kodunla puanlar otomatik olarak puan hesabına yazılır. Her test yalnızca bir kez sayılır: ilk yazılan sonuç.','Zaten yazıldı. Her oyun ve test yalnızca bir kez sayılır.']
  };
  for(var pl in PKX)if(TX[pl])TX[pl]=TX[pl].concat(PKX[pl]);
  function roh(k,l){var a=TX[l];return a?a[K.indexOf(k)]:'';}
  function sprache(){
    var b=document.querySelector('button.lb[aria-pressed="true"][data-l],button.sp[aria-pressed="true"][data-l]');
    var l=b?b.getAttribute('data-l'):(document.documentElement.getAttribute('data-lang')||'');
    return TX[l]&&l!=='de'?l:'';
  }
  function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
  function T(k){
    var l=sprache(),h=esc(roh(k,'de'));
    if(l)h+='<span class="sttr" lang="'+l+'"'+(l==='ar'?' dir="rtl"':'')+'>'+esc(roh(k,l))+'</span>';
    return h;
  }

  var st=document.createElement('style');
  st.textContent='#stsend{margin:18px 0;padding:16px 18px;border:2px solid #d9a400;border-radius:14px;background:#fff3b0;font-family:system-ui,Arial,sans-serif;color:#13275a}'+
  '#stsend h3{margin:0 0 10px;font-size:18px}#stsend .z{margin:8px 0;display:flex;flex-wrap:wrap;gap:8px;align-items:center}'+
  '#stsend select,#stsend input[type=text]{font-size:16px;padding:8px 10px;border:1px solid #9aa6c4;border-radius:8px;min-width:200px}'+
  '#stsend label.r{display:flex;align-items:flex-start;gap:6px;font-size:16px;cursor:pointer;padding:4px 0}#stsend label.r input{margin-top:4px}'+
  '#stsend button{margin-top:8px;padding:12px 22px;font:700 17px system-ui,Arial,sans-serif;border:0;border-radius:10px;background:linear-gradient(135deg,#ef5350,#c62828);color:#fff;cursor:pointer;box-shadow:0 6px 14px rgba(198,40,40,.25)}'+
  '#stsend button:disabled{opacity:.55;cursor:default}#stsend .msg{margin-top:10px;font-weight:600}#stsend .ok{color:#1b7a3a}#stsend .err{color:#b3261e}'+
  '#stsend .sttr{display:block;font-weight:normal;font-size:.85em;color:#7a3d00;margin-top:2px}#stsend button .sttr{color:#ffe3b8}'+
  '#stsend textarea{width:100%;box-sizing:border-box;font:16px system-ui,Arial,sans-serif;padding:8px 10px;border:1px solid #c9a400;border-radius:8px;background:#fffdf0;min-height:70px;resize:vertical;color:#13275a}#stsend .klein{font-size:13px;color:#4a4020;margin-top:6px}@media print{#stsend{display:none}}';
  document.head.appendChild(st);

  var box=document.createElement('div');box.id='stsend';
  box.innerHTML='<h3 data-k="titel"></h3>'+
    '<div class="z"><b data-k="klasse"></b> <select id="stKlasse"><option value="">– bitte wählen –</option>'+
      KLASSEN.map(function(k){return '<option>'+k+'</option>';}).join('')+'</select></div>'+
    '<label class="r"><input type="radio" name="stArt" value="anonym" checked> <span data-k="anonym"></span></label>'+
    '<label class="r"><input type="radio" name="stArt" value="name"> <span data-k="mitname"></span></label>'+
    '<div class="z" id="stNameZeile" style="display:none"><b data-k="vorname"></b> <input type="text" id="stName" maxlength="40" autocomplete="given-name" placeholder="z. B. Lena"></div>'+
    (PKR?'<div class="z" style="display:block"><b data-k="pkcode"></b> <input type="text" id="stPk" maxlength="12" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="K7M2QX" style="text-transform:uppercase;letter-spacing:.1em;min-width:140px"><div class="klein" data-k="pkinfo"></div></div>':'')+
    '<div class="z" style="display:block"><b data-k="nachricht"></b><textarea id="stNachricht" maxlength="500" rows="3" aria-label="Was ich noch sagen wollte"></textarea></div>'+
    '<button type="button" id="stBtn" data-k="senden"></button>'+
    '<div class="msg" id="stMsg" role="status"></div><div class="msg" id="stPkMsg" role="status"></div>'+
    '<div class="klein" data-k="info"></div>';
  var det=document.getElementById('details');
  if(det&&det.parentNode===erg)erg.insertBefore(box,det);else erg.appendChild(box);

  var gesendet=false,msgKey='',msgCls='';
  function texte(){
    var els=box.querySelectorAll('[data-k]');
    for(var i=0;i<els.length;i++)els[i].innerHTML=T(els[i].getAttribute('data-k'));
    document.getElementById('stNachricht').placeholder=roh('nachrichtph','de')+(sprache()?' / '+roh('nachrichtph',sprache()):'');
    var m=document.getElementById('stMsg');m.innerHTML=msgKey?T(msgKey):'';m.className='msg '+msgCls;
  }
  function meld(k,cls){msgKey=k;msgCls=cls||'';texte();}
  texte();
  var letzte=sprache();
  document.addEventListener('click',function(){setTimeout(function(){var l=sprache();if(l!==letzte){letzte=l;texte();}},0);});

  var radios=box.querySelectorAll('input[name=stArt]');
  for(var i=0;i<radios.length;i++)radios[i].addEventListener('change',function(){
    var mitName=box.querySelector('input[name=stArt]:checked').value==='name';
    document.getElementById('stNameZeile').style.display=mitName?'flex':'none';
    var alt=document.getElementById('name');
    if(mitName&&alt&&alt.value&&!document.getElementById('stName').value)document.getElementById('stName').value=alt.value.trim().split(/\s+/)[0].slice(0,40);
  });
  try{var gpk=localStorage.getItem('pkCode');if(PKR&&gpk&&document.getElementById('stPk'))document.getElementById('stPk').value=gpk;}catch(e){}
  var gespKlasse='';try{gespKlasse=localStorage.getItem('stKlasse')||'';}catch(e){}
  if(KLASSEN.indexOf(gespKlasse)>=0)document.getElementById('stKlasse').value=gespKlasse;

  function txt(el){return el?(el.textContent||'').replace(/\s+/g,' ').trim():'';}
  /* nur der deutsche Text: Übersetzungen, Nummern und Sprachleisten entfernen */
  function deutsch(el){
    if(!el)return '';var c=el.cloneNode(true);
    var weg=c.querySelectorAll('.tr,.trl,.sttr,.qlang,.qtr,.nr,span,small,[lang]:not([lang=de])');
    for(var i=0;i<weg.length;i++)if(weg[i].parentNode)weg[i].parentNode.removeChild(weg[i]);
    return txt(c);
  }
  function sammle(){
    var pEl=document.getElementById('punkte'),punkte,m;
    if(pEl){punkte=parseFloat(txt(pEl).replace(',','.'));m=txt(pEl.parentNode).match(/von\s+([\d.,]+)/);}
    else{var np=txt(document.getElementById('npunkte'));var mm2=np.match(/([\d.,]+)\s*von\s+([\d.,]+)/);punkte=mm2?parseFloat(mm2[1].replace(',','.')):NaN;m=mm2?[0,mm2[2]]:null;}
    var max=m?parseFloat(m[1].replace(',','.')):null;
    var mcTexte=document.querySelectorAll('#mc .frage .txt');
    var items=[];
    var ds=document.querySelectorAll('#details .detail');
    for(var i=0;i<ds.length;i++){
      var k=ds[i].querySelector('.kopfz');if(!k)continue;
      var ok=!!k.querySelector('.ok');
      var label=deutsch(k).replace(/[\s:·,–-]+$/,'');
      var it={t:label.slice(0,120),ok:ok};
      var mm=label.match(/^Teil 1, Frage (\d+)$/),m4=label.match(/^Teil (\d+), Aufgabe (\d+)$/);
      if(mm&&mcTexte[mm[1]-1])it.f=deutsch(mcTexte[mm[1]-1]).slice(0,200);
      else if(m4){var pa=document.querySelector('[data-st-frage="'+m4[1]+'-'+m4[2]+'"] p.txt');if(pa)it.f=deutsch(pa).slice(0,200);}
      items.push(it);
    }
    if(isNaN(punkte))punkte=items.filter(function(x){return x.ok;}).length;
    if(!max)max=items.length||null;
    var datei=decodeURIComponent(location.pathname.split('/').pop()||'').replace(/\.html?$/i,'')||document.title;
    return {test:datei.slice(0,99),titel:document.title.slice(0,150),punkte:punkte,max:max,items:items};
  }

  window.__stSammle=sammle;
  document.getElementById('stBtn').addEventListener('click',function(){
    if(gesendet)return;
    var klasse=document.getElementById('stKlasse').value;
    if(!klasse){meld('fKlasse','err');return;}
    var mitName=box.querySelector('input[name=stArt]:checked').value==='name';
    var name=mitName?document.getElementById('stName').value.trim().slice(0,40):null;
    if(mitName&&!name){meld('fName','err');return;}
    var d=sammle();
    var fr={titel:d.titel,items:d.items},nach=document.getElementById('stNachricht').value.trim().slice(0,500);
    if(nach)fr.nachricht=nach;
    var btn=this;btn.disabled=true;meld('wird');
    try{localStorage.setItem('stKlasse',klasse);}catch(e){}
    fetch(SB_URL+'/rest/v1/selbsttest_ergebnisse',{method:'POST',
      headers:{'apikey':SB_KEY,'Content-Type':'application/json','Prefer':'return=minimal'},
      body:JSON.stringify({test:d.test,klasse:klasse,name:name,punkte:d.punkte,max_punkte:d.max,fragen:fr})
    }).then(function(r){
      if(!r.ok)throw new Error('HTTP '+r.status);
      gesendet=true;btn.setAttribute('data-k','gesendet');
      meld('danke','ok');
      var pkEl=document.getElementById('stPk'),pkc=pkEl?pkEl.value.toUpperCase().replace(/[^A-Z0-9]/g,''):'';
      if(PKR&&pkc&&d.max){
        var pp=d.punkte/d.max>=0.85?PKR.max:Math.min(PKR.max,Math.max(0,Math.round(d.punkte/d.max*PKR.max*2)/2));
        if(pp>0)einmal(pkc,PKR.titel,function(){return fetch(PK_URL,{method:'POST',headers:{'apikey':SB_KEY,'Content-Type':'application/json'},body:JSON.stringify({p_code:pkc,p_titel:PKR.titel,p_kategorie:'selbsttest',p_punkte:pp,p_max:PKR.max})})
        .then(function(r){if(!r.ok)throw 0;return r.json();});},d.punkte/d.max).then(function(res){
          var pm=document.getElementById('stPkMsg');
          if(res==='ok'){pm.className='msg ok';pm.innerHTML=T('pkok')+' '+String(pp).replace('.',',')+' / '+PKR.max;}
          else if(res==='vorhanden'){pm.className='msg';pm.innerHTML=T('pkvorh');}
          else if(res==='schon'){pm.className='msg';pm.innerHTML=T('pkschon');}
          else{pm.className='msg err';pm.innerHTML=T('pkfalsch');}
        }).catch(function(){var pm=document.getElementById('stPkMsg');pm.className='msg err';pm.innerHTML=T('pkfalsch');});
      }
    }).catch(function(){
      btn.disabled=false;
      meld('fNetz','err');
    });
  });
})();
