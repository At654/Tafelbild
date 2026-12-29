/* Sprachhilfe für Selbsttests (WiSo, WPF, LFX): Deutsch bleibt stehen, darunter die Übersetzung.
   Davor muss stehen: window.ST_UEB={L:["vi",…],t:{"deutscher Text":["…",…]}}
   Erzeugt mit tools/selbsttest-mehr/u.js. Ohne Eintrag bleibt ein Text nur deutsch. */
(function(){
  if(window.__stUeb||!window.ST_UEB)return;window.__stUeb=1;
  var U=window.ST_UEB,L=U.L,T=U.t,UI={"(\\d+) von (\\d+) Punkten":{"t":{"vi":"$1 trên $2 điểm","ar":"$1 من $2 نقطة","tr":"$2 puanda $1","uk":"$1 з $2 балів","es":"$1 de $2 puntos","pt":"$1 de $2 pontos","ru":"$1 из $2 баллов"}},"(\\d+) Punkte · Bearbeite alle Teile und klicke dann auf „Auswerten“\\. Du bekommst sofort deine Punktzahl, deine Note und zu jedem Fehler die richtige Lösung\\.":{"t":{"vi":"$1 điểm · Làm tất cả các phần rồi bấm “Chấm bài”. Bạn sẽ thấy ngay số điểm, điểm xếp loại và đáp án đúng cho mỗi lỗi.","ar":"$1 نقطة · حلّ كل الأجزاء ثم اضغط «تقييم». ستحصل فورًا على نقاطك ودرجتك والحل الصحيح لكل خطأ.","tr":"$1 puan · Tüm bölümleri çöz ve “Değerlendir”e tıkla. Puanını, notunu ve her hatanın doğru çözümünü hemen görürsün.","uk":"$1 балів · Виконай усі частини та натисни «Перевірити». Ти одразу отримаєш бали, оцінку та правильний розв’язок до кожної помилки.","es":"$1 puntos · Haz todas las partes y pulsa «Evaluar». Recibirás enseguida tu puntuación, tu nota y la solución correcta de cada error.","pt":"$1 pontos · Faz todas as partes e clica em «Avaliar». Recebes logo a pontuação, a nota e a solução certa de cada erro.","ru":"$1 баллов · Выполни все части и нажми «Проверить». Ты сразу получишь баллы, оценку и правильное решение к каждой ошибке."}},"(\\d+) Punkte · Bearbeite alle drei Teile und klicke dann auf „Auswerten“\\. Du bekommst sofort deine Punktzahl, deine Note und zu jedem Fehler die richtige Lösung\\.":{"t":{"vi":"$1 điểm · Làm cả ba phần rồi bấm “Chấm bài”. Bạn sẽ thấy ngay số điểm, điểm xếp loại và đáp án đúng cho mỗi lỗi.","ar":"$1 نقطة · حلّ الأجزاء الثلاثة ثم اضغط «تقييم». ستحصل فورًا على نقاطك ودرجتك والحل الصحيح لكل خطأ.","tr":"$1 puan · Üç bölümü de çöz ve “Değerlendir”e tıkla. Puanını, notunu ve her hatanın doğru çözümünü hemen görürsün.","uk":"$1 балів · Виконай усі три частини та натисни «Перевірити». Ти одразу отримаєш бали, оцінку та правильний розв’язок до кожної помилки.","es":"$1 puntos · Haz las tres partes y pulsa «Evaluar». Recibirás enseguida tu puntuación, tu nota y la solución correcta de cada error.","pt":"$1 pontos · Faz as três partes e clica em «Avaliar». Recebes logo a pontuação, a nota e a solução certa de cada erro.","ru":"$1 баллов · Выполни все три части и нажми «Проверить». Ты сразу получишь баллы, оценку и правильное решение к каждой ошибке."}},"(\\d+) Punkte · Bearbeite alle vier Teile und klicke dann auf „Auswerten“\\. Du bekommst sofort deine Punktzahl, deine Note und zu jedem Fehler die richtige Lösung\\.":{"t":{"vi":"$1 điểm · Làm cả bốn phần rồi bấm “Chấm bài”. Bạn sẽ thấy ngay số điểm, điểm xếp loại và đáp án đúng cho mỗi lỗi.","ar":"$1 نقطة · حلّ الأجزاء الأربعة ثم اضغط «تقييم». ستحصل فورًا على نقاطك ودرجتك والحل الصحيح لكل خطأ.","tr":"$1 puan · Dört bölümü de çöz ve “Değerlendir”e tıkla. Puanını, notunu ve her hatanın doğru çözümünü hemen görürsün.","uk":"$1 балів · Виконай усі чотири частини та натисни «Перевірити». Ти одразу отримаєш бали, оцінку та правильний розв’язок до кожної помилки.","es":"$1 puntos · Haz las cuatro partes y pulsa «Evaluar». Recibirás enseguida tu puntuación, tu nota y la solución correcta de cada error.","pt":"$1 pontos · Faz as quatro partes e clica em «Avaliar». Recebes logo a pontuação, a nota e a solução certa de cada erro.","ru":"$1 баллов · Выполни все четыре части и нажми «Проверить». Ты сразу получишь баллы, оценку и правильное решение к каждой ошибке."}},"Bevor du auswertest: Wie viele der (\\d+) Punkte hast du wohl\\?":{"t":{"vi":"Trước khi chấm: theo bạn, bạn được mấy trên $1 điểm?","ar":"قبل التقييم: كم نقطة من $1 تظن أنك حصلت عليها؟","tr":"Değerlendirmeden önce: $1 puanın kaçını aldığını düşünüyorsun?","uk":"Перш ніж перевіряти: скільки з $1 балів ти, на твою думку, набрав(ла)?","es":"Antes de evaluar: ¿cuántos de los $1 puntos crees que tienes?","pt":"Antes de avaliar: quantos dos $1 pontos achas que tens?","ru":"Перед проверкой: сколько из $1 баллов у тебя, по-твоему?"}},"Für dein Punktekonto: (\\S+) von (\\d+) Leistungspunkten \\(Anteil deiner Prozente, auf halbe Punkte gerundet\\)\\.":{"t":{"vi":"Cho tài khoản điểm của bạn: $1 trên $2 điểm thành tích (theo tỷ lệ phần trăm, làm tròn đến nửa điểm).","ar":"لرصيد نقاطك: $1 من $2 نقاط أداء (حسب نسبتك المئوية، مقرّبة إلى نصف نقطة).","tr":"Puan hesabın için: $2 başarı puanından $1 (yüzdene göre, yarım puana yuvarlanır).","uk":"У твій рахунок балів: $1 з $2 балів успішності (за відсотком, округлено до пів бала).","es":"Para tu cuenta de puntos: $1 de $2 puntos de rendimiento (según tu porcentaje, redondeado a medios puntos).","pt":"Para a tua conta de pontos: $1 de $2 pontos de desempenho (conforme a percentagem, arredondado a meios pontos).","ru":"В твой счёт баллов: $1 из $2 баллов успеваемости (по проценту, округлено до половины балла)."}},"Teil (\\d+), Frage (\\d+): (richtig|falsch)":{"t":{"vi":"Phần $1, câu $2: $3","ar":"الجزء $1، السؤال $2: $3","tr":"Bölüm $1, soru $2: $3","uk":"Частина $1, запитання $2: $3","es":"Parte $1, pregunta $2: $3","pt":"Parte $1, pergunta $2: $3","ru":"Часть $1, вопрос $2: $3"}},"Teil (\\d+), Lücke (\\d+): (richtig|falsch)":{"t":{"vi":"Phần $1, chỗ trống $2: $3","ar":"الجزء $1، الفراغ $2: $3","tr":"Bölüm $1, boşluk $2: $3","uk":"Частина $1, пропуск $2: $3","es":"Parte $1, hueco $2: $3","pt":"Parte $1, lacuna $2: $3","ru":"Часть $1, пропуск $2: $3"}},"Teil (\\d+), Aufgabe (\\d+): (richtig|falsch)":{"t":{"vi":"Phần $1, bài $2: $3","ar":"الجزء $1، المهمة $2: $3","tr":"Bölüm $1, görev $2: $3","uk":"Частина $1, завдання $2: $3","es":"Parte $1, tarea $2: $3","pt":"Parte $1, tarefa $2: $3","ru":"Часть $1, задание $2: $3"}},"Teil (\\d+), Rechnung (\\d+): (richtig|falsch)":{"t":{"vi":"Phần $1, phép tính $2: $3","ar":"الجزء $1، العملية الحسابية $2: $3","tr":"Bölüm $1, hesap $2: $3","uk":"Частина $1, обчислення $2: $3","es":"Parte $1, cálculo $2: $3","pt":"Parte $1, cálculo $2: $3","ru":"Часть $1, расчёт $2: $3"}},"Teil (\\d+), (.+): (richtig|falsch)":{"t":{"vi":"Phần $1, $2: $3","ar":"الجزء $1، $2: $3","tr":"Bölüm $1, $2: $3","uk":"Частина $1, $2: $3","es":"Parte $1, $2: $3","pt":"Parte $1, $2: $3","ru":"Часть $1, $2: $3"}},"Modul (\\d+) – Selbsttest":{"t":{"vi":"Mô-đun $1 – Tự kiểm tra","ar":"الوحدة $1 – اختبار ذاتي","tr":"Modül $1 – Öz test","uk":"Модуль $1 – самоперевірка","es":"Módulo $1 – Autotest","pt":"Módulo $1 – Autoteste","ru":"Модуль $1 – самопроверка"}},"Sicher und richtig: (\\d+) · Geraten und richtig: (\\d+) · Geraten und falsch: (\\d+)":{"t":{"vi":"Chắc và đúng: $1 · Đoán và đúng: $2 · Đoán và sai: $3","ar":"متأكد وصحيح: $1 · تخمين وصحيح: $2 · تخمين وخطأ: $3","tr":"Emin ve doğru: $1 · Tahmin ve doğru: $2 · Tahmin ve yanlış: $3","uk":"Упевнено й правильно: $1 · Навмання й правильно: $2 · Навмання й неправильно: $3","es":"Seguro y correcto: $1 · Adivinado y correcto: $2 · Adivinado e incorrecto: $3","pt":"Certeza e certo: $1 · Palpite e certo: $2 · Palpite e errado: $3","ru":"Уверенно и верно: $1 · Наугад и верно: $2 · Наугад и неверно: $3"}},"Sicher, aber falsch: (\\d+)":{"t":{"vi":"Chắc nhưng sai: $1","ar":"متأكد لكن خطأ: $1","tr":"Emin ama yanlış: $1","uk":"Упевнено, але неправильно: $1","es":"Seguro pero incorrecto: $1","pt":"Com certeza mas errado: $1","ru":"Уверенно, но неверно: $1"}}};
  var NM={vi:'Tiếng Việt',ar:'العربية',tr:'Türkçe',uk:'Українська',es:'Español',pt:'Português',ru:'Русский'};
  var lang='de';try{var x=localStorage.getItem('st_lang');if(L.indexOf(x)>=0)lang=x;}catch(e){}

  var st=document.createElement('style');
  st.textContent='.sprachwahl.st-viele{position:static;display:flex;flex-wrap:wrap;justify-content:center;gap:6px;padding:8px}'+
    '.sprachwahl.st-viele button.lb,.sprachwahl.st-viele a{margin:0;padding:8px 12px;min-height:40px;font:600 14px system-ui,sans-serif;border:2px solid #1F4E79;border-radius:20px;background:#fff;color:#1F4E79;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center}'+
    '.sprachwahl.st-viele button.lb[aria-pressed="true"]{background:#1F4E79;color:#fff}'+
    '.sttr{display:block;font-weight:normal;font-style:normal;font-size:.9em;color:#7a3d00;margin-top:2px;text-transform:none;letter-spacing:normal}'+
    'label .sttr{display:inline-block;margin-left:8px;vertical-align:top}'+
    '@media print{.sprachwahl.st-viele{display:none}}';
  document.head.appendChild(st);

  var nav=document.querySelector('nav.sprachwahl');
  if(!nav){nav=document.createElement('nav');nav.className='sprachwahl';nav.setAttribute('aria-label','Sprache');document.body.insertBefore(nav,document.body.firstChild);}
  var es=nav.querySelector('a[hreflang="es"]');
  nav.textContent='';nav.className='sprachwahl st-viele';
  function knopf(l,name){var b=document.createElement('button');b.type='button';b.className='lb';b.setAttribute('data-l',l);b.setAttribute('lang',l);b.textContent=name;
    b.addEventListener('click',function(){lang=l;try{localStorage.setItem('st_lang',l);}catch(e){}alles();});nav.appendChild(b);}
  knopf('de','Deutsch');if(es)nav.appendChild(es);
  L.forEach(function(l){knopf(l,NM[l]);});

  function norm(s){return String(s).replace(/\s+/g,' ').trim();}
  function rein(el){var c=el.cloneNode(true),sel=c.querySelectorAll('select');
    for(var i=0;i<sel.length;i++)sel[i].parentNode.replaceChild(document.createTextNode('('+(i+1)+')'),sel[i]);
    var w=c.querySelectorAll('.sttr,.pt-tr,.nr,input,textarea');for(var k=0;k<w.length;k++)w[k].parentNode.removeChild(w[k]);
    return norm(c.textContent);}
  var fehlt=window.__stFehlt={};
  function such(de){
    if(!de||!/[A-Za-zÄÖÜäöü]{2}/.test(de))return null;
    if(T[de])return T[de];
    for(var p in UI){var m=(UI[p].re||(UI[p].re=new RegExp('^'+p+'$'))).exec(de);
      if(m)return L.map(function(l){return UI[p].t[l].replace(/\$(\d)/g,function(_,n){var g=m[n],u=T[g];return u?u[L.indexOf(l)]||g:g;});});}
    fehlt[de]=1;return null;
  }
  function wort(de){var v=such(de);return v&&lang!=='de'?v[L.indexOf(lang)]:'';}
  function span(txt){var s=document.createElement('span');s.className='sttr';s.lang=lang;if(lang==='ar')s.dir='rtl';s.textContent=txt;return s;}
  var SEL='.kopf .li,.kopf .lf,.kopf .lftxt,.kopf .mod,h1,h2,h3,p.unter,p.hinweis,p.txt,.situation,label.opt,.sicher label,th,td.begriff,.lueckentext,.schaetz,#auswerten,#nochmal,.gross,#notetext,#konto,.namensfeld,.kopfz,.warn,.li b';
  var AUS='#stsend,.stq,.sprachwahl,#pruef,.sttr';
  function setze(el,txt){if(txt)el.appendChild(span(txt));}
  function zeile(node){ /* Textknoten in .loesung und #check */
    var de=norm(node.textContent).replace(/^[·–-]\s*/,'').replace(/\s*[·:]$/,function(a){return a===':'?':':'';});
    if(!de)return;var tx=wort(de);if(tx)node.parentNode.insertBefore(span(tx),node.nextSibling);
  }
  var dran=false;
  function alles(){
    if(dran)return;dran=true;
    var b=nav.querySelectorAll('button.lb');for(var i=0;i<b.length;i++)b[i].setAttribute('aria-pressed',b[i].getAttribute('data-l')===lang?'true':'false');
    var alt=document.querySelectorAll('.sttr[lang]');for(var a=0;a<alt.length;a++)if(!alt[a].closest('#stsend,.stq'))alt[a].parentNode.removeChild(alt[a]);
    var os=document.querySelectorAll('option');for(var o=0;o<os.length;o++){var op=os[o];if(op.closest('#stsend'))continue;
      if(op.getAttribute('data-de')===null){op.setAttribute('data-de',op.textContent);if(!op.hasAttribute('value'))op.setAttribute('value',op.textContent);}
      var de=op.getAttribute('data-de'),t=lang==='de'?'':wort(norm(de));op.textContent=t&&t!==de?(op.getAttribute('value')===''?t:de+' — '+t):de;}
    if(lang!=='de'||window.__stSammeln){
      var els=document.querySelectorAll(SEL);
      for(var e=0;e<els.length;e++){var el=els[e];
        if(el.closest(AUS)||el.querySelector('.pt-tr'))continue;
        var k=rein(el);var v=wort(k);if(window.__stSammeln)such(k);setze(el,v);}
      var sp=document.querySelector('.speicher');
      if(sp){var teile=rein(sp).replace(/^Wortspeicher:\s*/,'').split(/\s*·\s*/);var w=wort('Wortspeicher:');
        var alle=teile.map(function(x){return wort(x)||x;});if(lang!=='de')setze(sp,(w?w+' ':'')+alle.join(' · '));
        else teile.forEach(such);}
      if(window.__stSammeln){for(var q=0;q<os.length;q++)if(!os[q].closest('#stsend'))such(norm(os[q].getAttribute('data-de')||''));}
      var lz=document.querySelectorAll('.loesung,#check');
      for(var z=0;z<lz.length;z++){if(lz[z].closest('.stq'))continue;
        var walk=document.createTreeWalker(lz[z],NodeFilter.SHOW_TEXT),n,liste=[];
        while((n=walk.nextNode()))if(!n.parentNode.closest('.sttr'))liste.push(n);
        liste.forEach(zeile);}
    }
    setTimeout(function(){dran=false;},0);
  }
  alles();
  var erg=document.getElementById('auswerten');
  if(erg)erg.addEventListener('click',function(){setTimeout(function(){dran=false;alles();},30);});
})();
