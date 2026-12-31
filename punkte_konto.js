/* Punktekonto für Live-Einstiege, Lern-Apps und Spiele – gemeinsamer Baukasten.
   Punkteschlüssel: über 80 % richtig = 2 Punkte, über 67 % = 1, darunter 0.
   Lange Spiele (Escape Rooms und Spiele im Ordner „Modulübergreifend“): über 90 % = 3, über 80 % = 2, über 67 % = 1.
   Bei diesen wählen die Schüler beim Buchen das Modul; das Spiel zählt trotzdem nur einmal.
   Team- und Brettspiele, Trainer-Apps, Karteikasten, Lerntandem, übersetzte LF2-Einstiege: mindestens 80 % = 1 Punkt, sonst 0.

   Die Lehrkraft schaltet am Anfang ein, ob gebucht werden darf (Knopf „🏅 Buchen: AUS“ unten links, PIN).
   Standard ist AUS. „AN“ gilt nur am selben Tag: Der QR-Code bzw. Link für die Klasse bekommt dann &pk=… angehängt.

   Vorstunden-Blitz: mindestens 80 % richtig = 1 Punkt im Bereich Selbsttest des wiederholten Moduls;
   Selbsttest und Blitz bringen zusammen höchstens 3 Punkte je Modul.

   Jedes Spiel und jeder Test wird nur einmal gebucht (das erste Ergebnis mit Punkten zählt).
   Ausnahme Rechentrainer: jede 20er-Runde zählt.

   Videoeinstieg allein (?solo=1, window.PKK_ALLEIN): selbst buchbar, ohne Schalter.

   Rechentrainer: 20 richtige Aufgaben = 1 Punkt, selbst buchbar (ohne Schalter).

   Für Seiten: <script src="punkte_konto.js"></script> (im <head>, vor den Spiel-Skripten)
     PKK.q()              -> "&pk=…" für den Beitritts-Link (oder "")
     PKK.melde(fn)        -> fn() liefert {r: richtig, n: Aufgaben, ende: true/false}; am Ende erscheint „Punkte buchen“
     PKK.zeige(el, r, n)  -> Buchungsfeld fest in ein Element setzen
     PKK.tipp(ok)         -> eine Antwort zählen · PKK.neu() bei neuer Runde
     PKK.serie(n)         -> Übungs-Apps ohne Ende: Feld erscheint ab n Antworten, wenn mindestens 80 % richtig sind
     PKK.sieg(zeichen)    -> Feld erscheint, sobald das Zeichen (z. B. „🎉“) im Element #game steht
     PKK.teams(fn)        -> Team-Quiz an der Tafel: am Ende je Team ein Buchungsfeld, mehrere Codes nacheinander
     PKK.sieger(fn)       -> Spiele ohne richtig/falsch: je Sieger ein Buchungsfeld, 1 Punkt */
(function(){
  if(window.PKK)return;
  var PIN='7319';   /* PIN der Lehrkraft zum Einschalten – hier ändern */
  var SB_URL='https://ujbeugydrnmgawdubmts.supabase.co';
  var SB_KEY='sb_publishable_GVxSlGG1oK5aZL2A18goWw_eHBh526H';
  var datei=decodeURIComponent(location.pathname.split('/').pop()||'').replace(/\.html?$/i,'')||'index';
  if(datei==='index'){var teile=decodeURIComponent(location.pathname).split('/').filter(Boolean);if(/^index\.html?$/i.test(teile[teile.length-1]||''))teile.pop();datei=teile.slice(-1)[0]||'index';}
  /* ---------- lange Spiele ---------- */
  var LANG_SPIELE=['LF9_M_9_Der_Preis-Tresor','LF7_M_14_Nachtschicht_im_Zentrallager','LF1_Modul_1-12_-_Rettet_Kaje_7','LF2_Kaufhaus_Kranich_-_Der_letzte_Samstag','LF2_Kranich-Rallye_Live-Spiel','LF2_QR-Rallye','LF2_Satzbaukasten','LF2_Stopp-Szene',
    'LF2_Stufe_fuer_Stufe_-_Phasen_des_Verkaufsgespraechs','LF3_Blitzkasse_-_Kopfrechnen_an_der_Kasse','LF3_Blitzkasse_Live','LF3_Modul_1-10_-_Festival-Kasse_Deichbeat','LF3_Kassen-Rallye_Bremerhaven',
    'LF4_Module_1-11_-_Das_Erdbeer-Imperium','LF4_Klingel-Alarm_Live-App','LF4_Nachtschicht_im_Kaufhaus_Hansa','LF5_-_Countdown_Hafenstrasse','LF6_-_Das_Phantom_der_Geeste',
    'LF7_Module_1-14_-_Das_Vermaechtnis_der_Weserforts','LF8_Abschlussspiel_-_Der_Inventur-Krimi','LF8_-_Projekt_Eiszeit','LF9_Modul_1-9_-_Sturm_ueber_dem_Hafenstore',
    'LF10_Modul_3-5_-_Kein_Bon_kein_Problem','LF10_Module_1-10_-_Nebel_ueber_Bremerhaven','WPF-Grafiken_Module_1-6_-_Die_Zahlen-Zentrale','LFX_Bonuslevel-Showdown_live',
    'WiSo1_Operatoren_bis_Modul_5_-_Akte_Nordstadt','WiSo1_Module_6-12_-_Ladenschluss','WiSo1_Mythos-Check_Ausbildung','WiSo1_Azubi-Start_Rechte_und_Pflichten',
    'WiSo2_Module_7-11_-_Kutter_und_Korb','WiSo2_Module_1-6_-_Bremerhaven-Experiment'];
  var stamm=datei.replace(/_mehrsprachig$/,'');
  var lange=/Escape[-_ ]?Room|Fehlersuch-Film/i.test(datei)||LANG_SPIELE.indexOf(stamm)>=0;
  var eins=/Trainer|Karteikasten|Lerntandem|^LF2.*Einstieg[ _]live[ _]uebersetzt|Legespiel|_Spiel_|Trimino|Lernkartei-Box|Ladenmacher|Fachgespraech_Lotto|Loop_Prozentrechnung|Wett-Quiz|WiSo-Activity|Weihnachts|Raetselkalender|Sudoku/i.test(datei);
  var blitz=/Vorstunden-Blitz$/.test(datei),TEST_MAX=3;
  if(eins||blitz)lange=false;
  var MAX=eins||blitz?1:lange?3:2;
  var ANZ={LF1:13,LF2:15,LF3:18,LF4:11,LF5:11,LF6:14,LF7:14,LF8:4,LF9:9,LF10:10,WiSo1:12,WiSo2:11,'WPF-Methoden':8,'WPF-Grafiken':6,LFX:6};
  var mFach=datei.match(/^(LF\d+|LFX|WiSo\d|WPF-[A-Za-z]+)_/),FACH=mFach?mFach[1]:'';
  /* Module zur Auswahl (leer = keine Auswahl: kurzes Spiel, festes Modul oder kein Lernfeld) */
  var module=(function(){
    if(!lange||!ANZ[FACH]||/_[MC]_\d+_/.test(datei))return [];
    var a=1,b=ANZ[FACH],m=datei.match(/Module?_(\d+)-(\d+)/),bis=datei.match(/bis_Modul_(\d+)/),l=[];
    if(m){a=+m[1];b=+m[2];}else if(bis)b=+bis[1];
    for(var i=a;i<=b;i++)l.push(i);
    return l;
  })();
  var spielName=stamm.slice(FACH?FACH.length+1:0).replace(/(^|_)(Module?_\d+-\d+|bis_Modul_\d+)_-_/,'$1').replace(/^-_/,'').replace(/_/g,' ');
  var params;try{params=new URLSearchParams(location.search);}catch(e){params={get:function(){return null;},has:function(){return false;}};}
  var urlToken=params.get('pk');
  var handy=['s','r','room','code','join','solo'].some(function(k){return params.has(k);});

  function heute(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
  function token(){var s=datei+'|'+heute()+'|tafelbild',h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return (h>>>0).toString(36);}
  var KEY='pkk:an:'+datei;
  function lehrerAn(){try{return localStorage.getItem(KEY)===heute();}catch(e){return false;}}
  var FREI='pkk:frei:'+datei;
  try{if(urlToken===token())localStorage.setItem(FREI,heute());}catch(e){}
  function frei(){try{return localStorage.getItem(FREI)===heute();}catch(e){return false;}}
  function an(){return !!window.PKK_ALLEIN||urlToken===token()||frei()||(!handy&&lehrerAn());}
  function q(){if(!handy)window.PKK_GESTARTET=true;return (!handy&&lehrerAn())?'&pk='+token():(urlToken?'&pk='+encodeURIComponent(urlToken):'');}

  function punkte(a){if(blitz)return a>=0.8-1e-9?1:0;if(eins)return a>=0.8-1e-9?1:0;return lange&&a>0.90+1e-9?3:a>0.80+1e-9?2:a>0.67+1e-9?1:0;}

  /* ---------- Texte ---------- */
  var TX={
    de:['Punkte ins Punktekonto buchen','Dein Code','Buchen','Eingetragen im Punktekonto:','Deine Lehrerin hat hier schon Punkte eingetragen.','Code nicht gefunden. Prüfe Buchstaben und Zahlen.','Keine Verbindung. Versuche es noch einmal.','richtig','Punkte','Schließen','Modul wählen','Dieses Spiel zählt nur einmal. Deine Punkte stehen bei Modul','Für dieses Modul hast du beim Selbsttest schon die volle Punktzahl (3).','Schon gebucht. Jedes Spiel und jeder Test zählt nur einmal.','Bei den Spielepunkten eingetragen (zählt nicht zur Note):','Neue Spielepunkte für dieses Spiel gibt es erst nach 5 Minuten.'],
    en:['Add points to your points account','Your code','Add','Added to your points account:','Your teacher has already entered points here.','Code not found. Check letters and numbers.','No connection. Please try again.','correct','points','Close','Choose module','This game only counts once. Your points are listed under module','You already have full self-test points (3) for this module.','Already added. Each game and test counts only once.','Added to your game points (not part of your grade):','New game points for this game only after 5 minutes.'],
    ar:['سجّل النقاط في رصيد النقاط','رمزك','تسجيل','تم التسجيل في رصيد النقاط:','سجّلت معلّمتك نقاطًا هنا بالفعل.','لم يتم العثور على الرمز. تحقق من الحروف والأرقام.','لا يوجد اتصال. حاول مرة أخرى.','صحيح','نقاط','إغلاق','اختر الوحدة','هذه اللعبة تُحتسب مرة واحدة فقط. نقاطك مسجّلة في الوحدة','لديك بالفعل الدرجة الكاملة (3) في الاختبار الذاتي لهذه الوحدة.','تم التسجيل من قبل. كل لعبة وكل اختبار يُحتسب مرة واحدة فقط.','سُجّلت في نقاط الألعاب (لا تدخل في الدرجة):','نقاط جديدة لهذه اللعبة بعد 5 دقائق.'],
    vi:['Ghi điểm vào tài khoản điểm','Mã của bạn','Ghi','Đã ghi vào tài khoản điểm:','Cô giáo đã ghi điểm cho phần này rồi.','Không tìm thấy mã. Hãy kiểm tra chữ cái và số.','Không có kết nối. Hãy thử lại.','đúng','điểm','Đóng','Chọn mô-đun','Trò chơi này chỉ tính một lần. Điểm của bạn nằm ở mô-đun','Bạn đã đạt tối đa điểm tự kiểm tra (3) cho mô-đun này.','Đã ghi rồi. Mỗi trò chơi và bài kiểm tra chỉ tính một lần.','Đã ghi vào điểm trò chơi (không tính vào điểm số):','Sau 5 phút mới có điểm mới cho trò chơi này.'],
    pt:['Registar pontos na conta de pontos','O teu código','Registar','Registado na conta de pontos:','A tua professora já registou pontos aqui.','Código não encontrado. Verifica as letras e os números.','Sem ligação. Tenta outra vez.','certo','pontos','Fechar','Escolher módulo','Este jogo só conta uma vez. Os teus pontos estão no módulo','Já tens a pontuação máxima do autoteste (3) neste módulo.','Já registado. Cada jogo e cada teste só conta uma vez.','Registado nos pontos de jogo (não conta para a nota):','Novos pontos deste jogo só daqui a 5 minutos.'],
    es:['Anotar puntos en la cuenta de puntos','Tu código','Anotar','Anotado en la cuenta de puntos:','Tu profesora ya ha anotado puntos aquí.','Código no encontrado. Revisa las letras y los números.','Sin conexión. Inténtalo de nuevo.','correcto','puntos','Cerrar','Elegir módulo','Este juego solo cuenta una vez. Tus puntos están en el módulo','Ya tienes la puntuación máxima del autotest (3) en este módulo.','Ya está anotado. Cada juego y cada test solo cuenta una vez.','Anotado en los puntos de juego (no cuenta para la nota):','Nuevos puntos de este juego solo después de 5 minutos.'],
    uk:['Записати бали в рахунок балів','Твій код','Записати','Записано в рахунок балів:','Вчителька вже записала тут бали.','Код не знайдено. Перевір літери й цифри.','Немає з’єднання. Спробуй ще раз.','правильно','балів','Закрити','Обери модуль','Ця гра враховується лише один раз. Твої бали записані в модулі','За цей модуль у тебе вже максимум балів за самоперевірку (3).','Уже записано. Кожна гра й кожен тест враховуються лише один раз.','Записано в ігрові бали (не впливають на оцінку):','Нові бали за цю гру — лише через 5 хвилин.'],
    ru:['Записать баллы в счёт баллов','Твой код','Записать','Записано в счёт баллов:','Учительница уже записала здесь баллы.','Код не найден. Проверь буквы и цифры.','Нет соединения. Попробуй ещё раз.','верно','баллов','Закрыть','Выбери модуль','Эта игра засчитывается только один раз. Твои баллы записаны в модуле','За этот модуль у тебя уже максимум баллов за самопроверку (3).','Уже записано. Каждая игра и каждый тест засчитываются только один раз.','Записано в игровые баллы (не влияют на оценку):','Новые баллы за эту игру — только через 5 минут.'],
    tr:['Puanları puan hesabına yaz','Kodun','Yaz','Puan hesabına yazıldı:','Öğretmenin burada zaten puan girmiş.','Kod bulunamadı. Harfleri ve sayıları kontrol et.','Bağlantı yok. Tekrar dene.','doğru','puan','Kapat','Modül seç','Bu oyun yalnızca bir kez sayılır. Puanların şu modülde','Bu modülde öz testten en yüksek puanı (3) zaten aldın.','Zaten yazıldı. Her oyun ve test yalnızca bir kez sayılır.','Oyun puanlarına yazıldı (nota dahil değil):','Bu oyun için yeni puan ancak 5 dakika sonra.']
  };
  function sprache(){
    var l='';
    try{if(typeof LANG==='string')l=LANG;}catch(e){}
    try{if(!l&&typeof lang==='string')l=lang;}catch(e){}
    if(!l||l==='de'){var h=(document.documentElement.getAttribute('lang')||'').slice(0,2);if(TX[h])l=h;}
    return TX[l]?l:'de';
  }
  function T(i){return TX[sprache()][i];}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}

  function titel(){
    /* Spiele mit wechselndem Fach (z. B. Stein-Schere-Papier) bestimmen den Titel selbst, z. B. „LF2 · Name“ */
    if(typeof window.PKK_TITEL==='function'){var eigen=window.PKK_TITEL();if(eigen)return eigen;}
    /* Englisch Termin 13–20: Titel beginnt mit „ENG M..“, damit er im Punktekonto unter Englisch zählt */
    var en=datei.match(/^Englisch_M_(\d+)_(.+)$/);
    if(en&&blitz)return 'ENG M'+en[1]+' · Vorstunden-Blitz';
    if(en&&+en[1]>=13)return 'ENG M'+en[1]+' · '+en[2].replace(/_/g,' ');
    if(/^Englisch_Live-Quiz_Shop_Boss$/.test(datei))return 'ENG M19 · Shop Boss';
    if(/^Englisch_Team_Spiel_Delivery_Race$/.test(datei))return 'ENG M19 · Delivery Race';
    if(/^Englisch_Escape_Room_1_/.test(datei))return 'ENG M15 · Escape Room 1';
    if(/^Englisch_Escape_Room_2_/.test(datei))return 'ENG M18 · Escape Room 2';
    var m=datei.match(/^(LF\d+|WiSo\d|WPF-[A-Za-z]+)_([MC])_(\d+)_(.+)$/);
    return (m?m[1]+' '+m[2]+m[3]+' · '+m[4].replace(/_/g,' '):datei.replace(/_/g,' ')).slice(0,110);
  }

  /* Lange Spiele: „LF3 M5 · Name“. Schon gebuchte Spiele behalten ihren Titel, damit jedes nur einmal zählt. */
  function sbRpc(fn,daten){
    return fetch(SB_URL+'/rest/v1/rpc/'+fn,{method:'POST',headers:{'apikey':SB_KEY,'Content-Type':'application/json'},body:JSON.stringify(daten)})
      .then(function(x){if(!x.ok)throw 0;return x.json();});
  }
  function zielTitel(code,modul){
    var neu=modul?FACH+' M'+modul+' · '+spielName:titel();
    if(!lange)return Promise.resolve(neu);
    var alt=[datei,stamm,stamm+'_mehrsprachig'].map(function(d){return d.replace(/_/g,' ').slice(0,110);});
    return sbRpc('pk_konto',{p_code:code}).then(function(k){
      var e=((k&&k.eintraege)||[]).filter(function(x){
        var t=String(x.titel||''),m=t.match(/^(\S+) M\d+ · (.*)$/);
        return x.kategorie==='spiel'&&(t===neu||alt.indexOf(t)>=0||(!!m&&m[1]===FACH&&m[2]===spielName));
      })[0];
      return e?e.titel:neu;
    });
  }

  /* Blitz: ist der Selbsttest-Bereich des Moduls schon voll (3 Punkte), wird nichts mehr gebucht. */
  function testVoll(code,titelNeu){
    var vorn=titelNeu.split(' · ')[0]+' · ';
    return sbRpc('pk_konto',{p_code:code}).then(function(k){
      return ((k&&k.eintraege)||[]).reduce(function(s,x){var t=String(x.titel||'');
        return x.kategorie==='selbsttest'&&t!==titelNeu&&t.indexOf(vorn)===0?s+Math.min(TEST_MAX,Number(x.punkte)||0):s;},0)>=TEST_MAX;
    });
  }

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

  /* Spielepunkte: weitere Erfolge im selben Spiel werden mit „· Extra“ im Titel gebucht. note.js rechnet sie nicht in die Note ein.
     Höchstens einmal je 5 Minuten, sonst könnte man dasselbe Ergebnis immer wieder buchen. */
  var PAUSE=5*60*1000;
  function zuletztKey(code,t){return 'pkk:zuletzt:'+code+':'+t;}
  function extraTitel(t,runde){return t.slice(0,90)+' · Extra '+runde;}
  function extra(code,t,pp){
    var jetzt=Date.now(),alt=0;try{alt=+localStorage.getItem(zuletztKey(code,t))||0;}catch(e){}
    if(jetzt-alt<PAUSE)return Promise.resolve('warte');
    var d=new Date(jetzt-jetzt%PAUSE),z=function(x){return ('0'+x).slice(-2);};
    var runde=d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate())+' '+z(d.getHours())+':'+z(d.getMinutes());
    return sbRpc('pk_auto_buchen',{p_code:code,p_titel:extraTitel(t,runde),p_kategorie:'spiel',p_punkte:pp,p_max:MAX})
      .then(function(r){return r==='ok'?'extra':r;});
  }

  /* Jede 20er-Runde bekommt einen eigenen Titel („… · 2“), sonst zählt der Server sie nur einmal. */
  function rundenTitel(code){
    var basis=titel();
    return sbRpc('pk_konto',{p_code:code}).then(function(k){
      var da=((k&&k.eintraege)||[]).map(function(x){return String(x.titel||'');}),t=basis,i=1;
      while(da.indexOf(t)>=0)t=basis+' · '+(++i);
      return t;
    });
  }

  function stil(){
    if(document.getElementById('pkkCss'))return;
    var st=document.createElement('style');st.id='pkkCss';
    st.textContent='.pkk{background:#fff3b0;color:#13275a;border:2px solid #d9a400;border-radius:12px;padding:10px 14px;font:16px/1.4 system-ui,Arial,sans-serif;text-align:center;box-sizing:border-box}'+
    '#pkkBar{position:fixed;left:8px;right:8px;bottom:8px;z-index:2147482000;max-width:640px;margin:0 auto;box-shadow:0 6px 22px rgba(0,0,0,.3);max-height:70vh;overflow:auto}'+
    '.pkk b{display:block}.pkk .pr{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:8px}'+
    '.pkk select{font:600 16px system-ui,Arial,sans-serif;padding:8px 10px;border:1px solid #9aa6c4;border-radius:8px;background:#fff;color:#111;min-height:44px;max-width:100%}.pkk input{font:700 20px ui-monospace,Menlo,Consolas,monospace;letter-spacing:.12em;text-transform:uppercase;width:150px;padding:8px 10px;border:1px solid #9aa6c4;border-radius:8px;background:#fff;color:#111;margin:0}'+
    '.pkk button{font:700 16px system-ui,Arial,sans-serif;padding:10px 18px;border:0;border-radius:10px;background:#13275a;color:#fff;cursor:pointer;width:auto;margin:0;min-height:44px}.pkk button:disabled{opacity:.55}'+
    '.pkk .zu{background:transparent;color:#13275a;text-decoration:underline;padding:4px 8px;min-height:0;font-weight:500;font-size:14px}'+
    '.pkk .m{font-weight:700;margin-top:6px}.pkk .ok{color:#1b7a3a}.pkk .err{color:#b3261e}'+
    '#pkkSw{position:fixed;left:10px;bottom:10px;z-index:2147483000;font:700 13px system-ui,Arial,sans-serif;padding:9px 12px;min-height:40px;border-radius:999px;border:2px solid #fff;background:#5b6478;color:#fff;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.35);opacity:.9}'+
    '#pkkSw.an{background:#1b7a3a}'+
    '#pkkOv{position:fixed;inset:0;z-index:2147483600;background:rgba(10,15,30,.85);display:flex;align-items:center;justify-content:center;padding:16px;overflow:auto}'+
    '#pkkOv .bx{background:#fff;color:#111;border-radius:16px;padding:20px 22px;max-width:520px;width:100%;text-align:center;font:16px/1.45 system-ui,Arial,sans-serif;max-height:100%;overflow:auto;box-sizing:border-box}'+
    '#pkkOv canvas{width:min(46vh,100%);height:auto;image-rendering:pixelated}#pkkOv p{margin:8px 0}#pkkOv .u{font-size:13px;word-break:break-all;color:#555}'+
    '#pkkOv input{font:700 26px ui-monospace,monospace;letter-spacing:.3em;width:160px;text-align:center;padding:8px;border:2px solid #9aa6c4;border-radius:10px}'+
    '#pkkOv button{font:700 16px system-ui,Arial,sans-serif;padding:11px 20px;border:0;border-radius:10px;background:#13275a;color:#fff;cursor:pointer;margin:6px 4px;min-height:44px}'+
    '#pkkOv button.grau{background:#d8dce6;color:#111}'+
    '@media print{#pkkBar,#pkkSw,#pkkOv{display:none}}';
    document.head.appendChild(st);
  }

  /* ---------- Buchungsfeld ---------- */
  function feld(box,r,n,team,sieg,opt){
    var pp=sieg?1:punkte(n>0?r/n:0),rtl=sprache()==='ar',gespeichert='';
    try{if(!team)gespeichert=localStorage.getItem('pkCode')||'';}catch(e){}
    box.dir=rtl?'rtl':'ltr';
    box.innerHTML='<b>🏅 '+esc(team?team:T(0))+'</b><div>'+(opt?esc(opt.info):sieg?'🏆 Gewonnen':Math.round(r*10)/10+' / '+n+' '+esc(T(7))+' ('+Math.floor(n>0?100*r/n:0)+' %)')+' → <strong>'+pp+' '+esc(pp===1&&sprache()==='de'?'Punkt':T(8))+'</strong></div>'+
      '<div class="pr">'+(module.length?'<select aria-label="'+esc(T(10))+'"><option value="">'+esc(T(10))+'</option>'+module.map(function(m){return '<option value="'+m+'">M '+m+'</option>';}).join('')+'</select>':'')+'<input type="text" maxlength="12" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="K7M2QX" aria-label="'+esc(T(1))+'" value="'+esc(gespeichert)+'"><button type="button" class="los">'+esc(T(2))+'</button></div><div class="m" role="status"></div>';
    var inp=box.querySelector('input'),btn=box.querySelector('.los'),msg=box.querySelector('.m'),sel=box.querySelector('select');
    function meld(t,c){msg.className='m '+(c||'');msg.textContent=t;}
    if(!pp){box.querySelector('.pr').remove();return;}   /* 0 Punkte werden nicht gebucht, sonst wäre der eine Versuch verbraucht */
    function los(){
      var c=inp.value.toUpperCase().replace(/[^A-Z0-9]/g,'');
      if(!c){meld(T(5),'err');return;}
      var modul=sel?sel.value:'';
      if(sel&&!modul){meld(T(10),'err');sel.focus();return;}
      btn.disabled=true;meld('…');
      var ziel='';
      /* Duelle: jede Partie hat eine eigene Kennung und zählt nur zu den Spielepunkten. */
      (opt&&opt.extra?sbRpc('pk_auto_buchen',{p_code:c,p_titel:extraTitel(titel(),opt.extra),p_kategorie:'spiel',p_punkte:pp,p_max:MAX}).then(function(r){return r==='ok'?'extra':r;}):
      (opt&&opt.runden?rundenTitel(c):zielTitel(c,modul)).then(function(t){ziel=t;return einmal(c,t,function(){return (blitz?testVoll(c,t):Promise.resolve(false)).then(function(v){return v?'voll':sbRpc('pk_auto_buchen',{p_code:c,p_titel:t,p_kategorie:blitz?'selbsttest':'spiel',p_punkte:pp,p_max:MAX});});},n>0&&!blitz&&!sieg?r/n:0).then(function(res){
        if(res==='ok'){try{localStorage.setItem(zuletztKey(c,t),Date.now());}catch(e){}}
        if(res!=='schon'||blitz||(opt&&opt.runden))return res;
        return extra(c,t,pp).then(function(x){if(x==='extra'){try{localStorage.setItem(zuletztKey(c,t),Date.now());}catch(e){}}return x;});
      });}))
      .then(function(res){
        if(res==='ok'){
          try{localStorage.setItem('pkCode',c);}catch(e){}
          var m=ziel.match(/ M(\d+) · /);
          if(team){btn.disabled=false;inp.value='';}
          if(opt&&opt.nach)opt.nach();
          if(modul&&(!m||m[1]!==modul))meld(T(11)+' '+(m?m[1]:'–')+'.','ok');else meld(T(3)+' '+pp+' / '+MAX,'ok');
        }
        else if(res==='extra'){try{localStorage.setItem('pkCode',c);}catch(e){}meld(T(14)+' +'+pp,'ok');if(team){btn.disabled=false;inp.value='';}if(opt&&opt.nach)opt.nach();}
        else if(res==='warte'){meld(T(15));}
        else if(res==='voll'){meld(T(12));}
        else if(res==='schon'){meld(T(13));if(opt&&opt.nach)opt.nach();}
        else if(res==='vorhanden'){meld(T(4));if(opt&&opt.nach)opt.nach();}
        else{btn.disabled=false;meld(T(5),'err');}
      }).catch(function(){btn.disabled=false;meld(T(6),'err');});
    }
    btn.onclick=los;inp.addEventListener('keydown',function(e){e.stopPropagation();if(e.key==='Enter')los();});
  }
  function zeige(el,r,n){
    if(!an()||!el||!(n>0)||el.querySelector('.pkk'))return;
    stil();var d=document.createElement('div');d.className='pkk';el.appendChild(d);feld(d,r,n);
  }

  /* Rechentrainer: nach „noetig“ richtigen Aufgaben bucht man selbst 1 Punkt – ohne Schalter der Lehrkraft. */
  var ohneSchalter=false;
  function ziel(el,r,noetig,nach){
    if(!el)return;
    ohneSchalter=true;eins=true;lange=false;MAX=1;
    var sw=document.getElementById('pkkSw');if(sw)sw.remove();
    stil();
    if(r<noetig){el.innerHTML='<div class="pkk" style="margin-top:14px">🏅 Noch <strong>'+(noetig-r)+'</strong> richtige Aufgaben bis zu 1 Punkt fürs Punktekonto.</div>';return;}
    el.innerHTML='<div class="pkk" style="margin-top:14px"></div>';
    feld(el.firstChild,1,1,null,false,{info:'Geschafft: '+noetig+' Aufgaben richtig',nach:nach,runden:true});
  }

  /* fn() liefert am Spielende [{name,r,n}], sonst null. Dann erscheint ein Fenster mit einem Code-Feld je Team. */
  /* Spiele ohne richtig/falsch: fn() liefert am Ende die Namen der Sieger, sonst null. Jeder Sieger: 1 Punkt. */
  var gewinner=false;
  function sieger(fn){
    gewinner=eins=true;lange=false;MAX=1;
    teams(function(){var l=fn();return l&&l.map(function(n){return {name:n,r:1,n:1,sieg:true};});});
  }
  /* Duelle (Möwen-Duell): nur wer gewinnt, kann 1 Punkt buchen. Ohne el nur die Regel setzen (Text im Lehrkraft-Fenster). */
  function nurSieger(el,runde){
    gewinner=eins=true;lange=false;MAX=1;
    if(!el||!an()||el.querySelector('.pkk'))return;
    stil();var d=document.createElement('div');d.className='pkk';el.appendChild(d);feld(d,1,1,null,true,runde?{extra:runde,info:'🏆 Gewonnen · Spielepunkte'}:null);
  }
  function teams(fn){
    var box=null,zu='';
    setInterval(function(){
      var l=null;try{l=fn();}catch(e){}
      if(!l||!l.length||!an()||!document.body){if(box){box.remove();box=null;}zu='';return;}
      var sig=l.map(function(t){return t.name+':'+t.r+'/'+t.n;}).join('|');
      if(box&&box.dataset.sig===sig)return;
      if(!box&&zu===sig)return;
      if(box)box.remove();
      stil();box=document.createElement('div');box.id='pkkBar';box.className='pkk';box.dataset.sig=sig;
      var gut=l.filter(function(t){return t.sieg||t.n>0&&punkte(t.r/t.n)>0;});
      if(!gut.length){var h=document.createElement('b');h.textContent='🏅 '+(eins?'Punkte gibt es ab 80 % richtigen Antworten.':'Keine Punkte.');box.appendChild(h);}
      gut.forEach(function(t){var d=document.createElement('div');d.style.marginBottom='8px';box.appendChild(d);feld(d,t.r,t.n,t.name,t.sieg);});
      var z=document.createElement('button');z.type='button';z.className='zu';z.textContent=T(9);z.onclick=function(){zu=sig;box.remove();box=null;};box.appendChild(z);
      document.body.appendChild(box);
    },800);
  }

  /* Für „Mein Stand“ im Tagesplan: auf diesem Gerät merken, dass das Spiel bzw. der Einstieg beendet wurde. */
  var gemerkt=false;
  function fertigMerken(){
    if(gemerkt)return;gemerkt=true;
    try{var m=JSON.parse(localStorage.getItem('tp_fertig')||'{}')||{},d=new Date();
      m[datei.replace(/(_(mehrsprachig|uebersetzt|ES|PT))+$/i,'')]=new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);
      localStorage.setItem('tp_fertig',JSON.stringify(m));}catch(e){}
  }

  /* ---------- Beobachten: Leiste am Spielende ---------- */
  var geber=null,bar=null,zuFuer=null,stand=null;
  function melde(fn){geber=fn;}
  setInterval(function(){
    if(!geber||!document.body)return;
    var s=null;try{s=geber();}catch(e){}
    if(s&&s.ende&&s.n>0)fertigMerken();
    if(!s||!s.ende||!(s.n>0)||!an()){if(bar)bar.style.display='none';return;}
    var sig=s.r+'/'+s.n;
    if(zuFuer===sig)return;
    if(!bar){stil();bar=document.createElement('div');bar.id='pkkBar';bar.className='pkk';document.body.appendChild(bar);}
    if(stand!==sig+sprache()){stand=sig+sprache();feld(bar,s.r,s.n);
      var z=document.createElement('button');z.type='button';z.className='zu';z.textContent=T(9);z.onclick=function(){zuFuer=sig;bar.style.display='none';};bar.appendChild(z);}
    bar.style.display='';
  },800);

  /* ---------- Rundenspiele: richtig/gesamt mitzählen ----------
     c.anzahl: Zahl der Runden · c.stand() -> {rid, cur, rev, schluss} · c.antwort(i) · c.wert(i,v) -> 0..1 oder null (Runde ohne Wertung)
     Antworten, die erst nach dem Auflösen kommen, zählen nicht. Verpasste Runden zählen als falsch. */
  function runden(c){
    var mem=null,memKey='';
    melde(function(){
      var st=c.stand();if(!st||st.rid==null)return null;
      var key='pkk:r:'+location.pathname+':'+st.rid;
      if(key!==memKey){memKey=key;mem=null;try{mem=JSON.parse(sessionStorage.getItem(key)||'null');}catch(e){}if(!mem)mem={max:-1,ant:{},zu:{}};}
      var cur=st.cur,anz=typeof c.anzahl==='function'?c.anzahl():c.anzahl;
      if(typeof cur!=='number'||cur<0)return null;
      for(var i=0;i<anz;i++){if(mem.zu[i])continue;var v=c.antwort(i);if(v!==undefined&&v!==null&&!(st.rev&&i===cur))mem.ant[i]=v;}
      if(cur>mem.max)mem.max=Math.min(cur,anz-1);
      if(st.rev&&cur<anz)mem.zu[cur]=1;
      try{sessionStorage.setItem(key,JSON.stringify(mem));}catch(e){}
      var letzte=-1,r=0,n=0;
      for(var k=0;k<anz;k++){var w=c.wert(k,k in mem.ant?mem.ant[k]:null);if(w===null||w===undefined)continue;letzte=k;if(k<=mem.max){n++;r+=Math.max(0,Math.min(1,w));}}
      return {r:Math.round(r*100)/100,n:n,ende:letzte>=0&&(!!st.schluss||cur>letzte||(cur===letzte&&!!st.rev))};
    });
  }
  /* Wertung für die Einstiege mit mRes(runde, antwort) */
  function mres(r,v){
    if(!r)return null;var t=r.typ||(typeof CFG!=='undefined'?CFG.typ:'');
    var werten=(t==='verdacht'||t==='sortier')?!!r.items:t==='suchbild'?!!r.hot:(t==='rang'||t==='kette'||t==='abgleich')?Array.isArray(r.ok):t==='wolke'||t==='info'?false:r.ok!=null;
    if(!werten)return null;
    if(v===null||v===undefined)return 0;
    var o=mRes(r,v);
    if(o.st==='ok')return 1;
    var z=o.part&&String(o.part).match(/\d+/g);
    if(z&&z.length>1&&+z[1]>0){var fp=o.extra&&String(o.extra).match(/\d+/);return Math.max(0,+z[0]-(fp?+fp[0]:0))/+z[1];}
    return 0;
  }

  /* ---------- Einzelstücke: jede Auflösung einzeln melden ----------
     PKK.urteil(frageId, 0..1) zählt nur beim ersten Mal je Frage · PKK.fertig(mindestZahl) am Spielende · PKK.neu() bei neuer Runde */
  var raum=params.get('s')||params.get('r')||'';var uKey='pkk:u:'+location.pathname+':'+(raum.length>=4?raum:heute()),um=null,uEnde=0,uDa=false;
  function uLaden(){if(um)return;try{um=JSON.parse(sessionStorage.getItem(uKey)||'null');}catch(e){}if(!um)um={};}
  function uMelde(){if(uDa)return;uDa=true;melde(function(){uLaden();var k=Object.keys(um),r=0;k.forEach(function(x){r+=um[x];});
    var n=Math.max(k.length,uMin),g=uSieg&&document.getElementById('game');
    return {r:Math.round(r*100)/100,n:n,ende:(uEnde>0&&Date.now()-uEnde<2500)||(uSerie>0&&k.length>=uSerie&&r/k.length>=0.8-1e-9)||!!(g&&g.textContent.indexOf(uSieg)>=0)};});}
  var uMin=0,uSerie=0,uSieg='';
  function tipp(ok){uLaden();uMelde();um['t'+Object.keys(um).length]=ok?1:0;try{sessionStorage.setItem(uKey,JSON.stringify(um));}catch(e){}}
  function serie(min){uLaden();uSerie=min;uMelde();}
  function sieg(z){uSieg=z;uMelde();}
  function urteil(id,w){uLaden();uMelde();if(!(id in um)){um[id]=Math.max(0,Math.min(1,+w||0));try{sessionStorage.setItem(uKey,JSON.stringify(um));}catch(e){}}}
  /* fertig() bei jedem Zeichnen der Endansicht aufrufen; danach bleibt die Leiste, bis neu() kommt */
  function fertig(min){uLaden();uMelde();uMin=min||0;uEnde=Infinity;}
  function anzahl(){uLaden();return Object.keys(um).length;}
  function neu(){uEnde=0;um={};try{sessionStorage.removeItem(uKey);}catch(e){}}

  /* ---------- Schalter der Lehrkraft ---------- */
  function link(){var p=new URLSearchParams(location.search);p.set('pk',token());return location.origin+location.pathname+'?'+p.toString();}
  function ov(html){
    var o=document.getElementById('pkkOv');if(o)o.remove();
    o=document.createElement('div');o.id='pkkOv';o.innerHTML='<div class="bx">'+html+'</div>';document.body.appendChild(o);
    o.addEventListener('keydown',function(e){e.stopPropagation();});
    o.addEventListener('click',function(e){e.stopPropagation();if(e.target===o||e.target.closest('[data-zu]'))o.remove();});
    return o;
  }
  var SCRIPT=document.currentScript?document.currentScript.src:'';
  function qr(canvas,text){
    function mal(){var x=canvas.getContext('2d'),c=new window.QRLib.QRCode(-1,window.QRLib.ECL.M);c.addData(text);c.make();var n=c.getModuleCount(),z=Math.floor(canvas.width/(n+4)),off=Math.floor((canvas.width-z*n)/2);
      x.fillStyle='#fff';x.fillRect(0,0,canvas.width,canvas.height);x.fillStyle='#000';for(var i=0;i<n;i++)for(var j=0;j<n;j++)if(c.isDark(i,j))x.fillRect(off+j*z,off+i*z,z,z);}
    var hat=false;try{hat=!!(window.QRLib&&window.QRLib.QRCode);}catch(e){}
    if(hat){mal();return;}
    var s=document.createElement('script');s.src=SCRIPT.replace(/punkte_konto\.js.*$/,'qrlib.js');s.onload=mal;document.head.appendChild(s);
  }
  function panel(neuLaden){
    var live=!!document.querySelector('script[data-pkk-live]');
    if(!lehrerAn()){
      var o=ov('<p><b>🏅 Punktekonto</b></p><p>Buchen ist <b>AUS</b>. Zum Einschalten PIN der Lehrkraft eingeben:</p><input type="password" inputmode="numeric" maxlength="8" autocomplete="off" aria-label="PIN"><p class="m" style="color:#b3261e;min-height:1.4em"></p><button type="button" data-ok>Einschalten</button><button type="button" class="grau" data-zu>Abbrechen</button>');
      var inp=o.querySelector('input');
      var ok=function(){if(inp.value!==PIN){o.querySelector('.m').textContent='Falsche PIN.';inp.value='';return;}try{localStorage.setItem(KEY,heute());}catch(e){o.querySelector('.m').textContent='Speichern geht in diesem Browser nicht.';return;}chip();o.remove();if(neuLaden&&live&&window.PKK_GESTARTET)location.reload();else panel(neuLaden);};
      o.querySelector('[data-ok]').onclick=ok;inp.addEventListener('keydown',function(e){if(e.key==='Enter')ok();});inp.focus();
      return;
    }
    var h='<p><b>🏅 Punktekonto: Buchen ist AN</b> (nur heute)</p><p>'+(blitz?'mindestens 80 % richtig: 1 Punkt im Bereich Selbsttest (höchstens 3 je Modul)':gewinner?'Der Sieger bekommt 1 Punkt':eins?'mindestens 80 % richtig: 1 Punkt · sonst 0':(lange?'über 90 % richtig: 3 Punkte · über 80 %: 2':'über 80 % richtig: 2 Punkte')+' · über 67 %: 1 · sonst 0')+'</p>';
    if(live)h+='<p>Jetzt das Spiel starten. Die Klasse muss den <b>QR-Code scannen</b>, dann erscheint am Ende „Punkte buchen“.</p>';
    else h+='<p>Diesen QR-Code bzw. Link an die Klasse geben – nur damit kann gebucht werden:</p><canvas width="600" height="600"></canvas><p class="u"></p>';
    h+='<button type="button" data-aus class="grau">Buchen ausschalten</button><button type="button" data-zu>Weiter</button>';
    var o2=ov(h);
    if(!live&&location.protocol.indexOf('http')===0){o2.querySelector('.u').textContent=link();qr(o2.querySelector('canvas'),link());}
    o2.querySelector('[data-aus]').onclick=function(){try{localStorage.removeItem(KEY);}catch(e){}chip();o2.remove();if(neuLaden&&live&&window.PKK_GESTARTET)location.reload();};
  }
  /* Spiele können den Schalter während des Spiels ausblenden und erst am Schluss zeigen. */
  var sichtbar=true;
  function schalterSichtbar(z){sichtbar=!!z;chip();}
  function chip(){
    var b=document.getElementById('pkkSw');if(!b)return;
    b.style.display=sichtbar?'':'none';
    var on=lehrerAn();b.className=on?'an':'';b.textContent='🏅 Buchen: '+(on?'AN':'AUS');
  }
  function schalter(){
    if(ohneSchalter||handy||urlToken||document.getElementById('pkkSw'))return;
    stil();var b=document.createElement('button');b.id='pkkSw';b.type='button';b.title='Dürfen Punkte ins Punktekonto gebucht werden?';
    b.onclick=function(e){e.stopPropagation();panel(true);};
    document.body.appendChild(b);chip();
  }
  window.PKK={an:an,ziel:ziel,tipp:tipp,serie:serie,sieg:sieg,teams:teams,sieger:sieger,nurSieger:nurSieger,schalterSichtbar:schalterSichtbar,anzahl:anzahl,urteil:urteil,fertig:fertig,neu:neu,q:q,runden:runden,mres:mres,punkte:punkte,melde:melde,zeige:zeige,schalter:schalter,handy:handy};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',schalter);else schalter();
})();
