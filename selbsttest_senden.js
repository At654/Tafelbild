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
  var KLASSEN=['V26/1','V26/2','V26/4'];

  var erg=document.getElementById('ergebnis');
  if(!erg)return;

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
    '<div class="z" style="display:block"><b data-k="nachricht"></b><textarea id="stNachricht" maxlength="500" rows="3" aria-label="Was ich noch sagen wollte"></textarea></div>'+
    '<button type="button" id="stBtn" data-k="senden"></button>'+
    '<div class="msg" id="stMsg" role="status"></div>'+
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
    }).catch(function(){
      btn.disabled=false;
      meld('fNetz','err');
    });
  });
})();
