/* Punkte automatisch ins Punktekonto buchen – für digitale Arbeitsblätter und Lernspiele.
   Einbinden mit <script src="punktekonto_buchen.js"></script> vor </body>.
   Erkennt selbst, ob die Seite ein digitales Arbeitsblatt (#resP/#result) oder ein Lernspiel (globales S mit screen/pts/max) ist.
   Arbeitsblatt: zeigt am Ende eine Leiste „Code eingeben – Buchen“ und ruft die Datenbankfunktion pk_auto_buchen auf.
   Arbeitsblatt: Ergebnis wird auf die Erledigungspunkte (EP) im Papier-Punktekonto umgerechnet; ab 85 % gibt es die volle Punktzahl.
   Lernspiel: läuft über punkte_konto.js (Lehrkraft schaltet ein; höchstens 2 Punkte, lange Spiele 3).
   Jedes wird nur einmal gebucht; Punkte, die die Lehrkraft selbst eingetragen hat, werden nicht überschrieben. Auswertung: Lehreransicht/punktekonto.html */
(function(){
  if(window.__pkBuchen)return;window.__pkBuchen=1;
  var SB_URL='https://ujbeugydrnmgawdubmts.supabase.co';
  var SB_KEY='sb_publishable_GVxSlGG1oK5aZL2A18goWw_eHBh526H';
  var SELF=document.currentScript?document.currentScript.src:'punktekonto_buchen.js';
  var AB={"LF1|1":3,"LF1|2":3,"LF1|3":2,"LF1|4":2,"LF1|5":3,"LF1|6":3,"LF1|7":3,"LF1|8":4,"LF1|9":3,"LF1|10":2,"LF1|11":2,"LF1|12":2,"LF1|13":2,"LF2|1":4,"LF2|2":4,"LF2|3":2,"LF2|4":4,"LF2|5":4,"LF2|6":4,"LF2|7":2,"LF2|8":4,"LF2|9":4,"LF2|10":4,"LF2|11":4,"LF2|12":2,"LF2|13":4,"LF2|14":4,"LF2|15":2,"LF3|1":2,"LF3|2":3,"LF3|3":2,"LF3|4":3,"LF3|5":2,"LF3|6":3,"LF3|7":2,"LF3|8":2,"LF3|9":2,"LF3|10":2,"LF3|11":2,"LF3|12":3,"LF3|13":2,"LF3|14":3,"LF3|15":3,"LF3|16":2,"LF3|17":1,"LF3|18":1,"LF4|1":2,"LF4|2":3,"LF4|3":2,"LF4|4":2,"LF4|5":3,"LF4|6":4,"LF4|7":3,"LF4|8":3,"LF4|9":3,"LF4|10":3,"LF4|11":2,"LF5|1":5,"LF5|2":4,"LF5|3":3,"LF5|4":4,"LF5|5":3,"LF5|6":3,"LF5|7":3,"LF5|8":4,"LF5|9":5,"LF5|10":2,"LF5|11":3,"LF9|1":3,"LF9|2":4,"LF9|3":3,"LF9|4":4,"LF9|5":4,"LF9|6":4,"LF9|7":3,"LF9|8":3,"LF9|9":4,"WiSo1|1":3,"WiSo1|2":3,"WiSo1|3":3,"WiSo1|4":3,"WiSo1|5":3,"WiSo1|6":3,"WiSo1|7":3,"WiSo1|8":4,"WiSo1|9":3,"WiSo1|10":3,"WiSo1|11":3,"WiSo1|12":3,"WiSo2|1":3,"WiSo2|2":3,"WiSo2|3":3,"WiSo2|4":3,"WiSo2|5":3,"WiSo2|6":3,"WiSo2|7":3,"WiSo2|8":3,"WiSo2|9":3,"WiSo2|10":4,"WiSo2|11":3,"WPF-Grafiken|1":4,"WPF-Grafiken|2":4,"WPF-Grafiken|3":4,"WPF-Grafiken|4":4,"WPF-Grafiken|5":4,"WPF-Grafiken|6":4,"WPF-Methoden|1":4,"WPF-Methoden|2":4,"WPF-Methoden|3":3,"WPF-Methoden|4":3,"WPF-Methoden|5":3,"WPF-Methoden|6":3};   /* Erledigungspunkte je Arbeitsblatt laut Papier-Punktekonto: Fach|Modul */

  var datei=decodeURIComponent(location.pathname.split('/').pop()||'').replace(/\.html?$/i,'');
  /* auch Arbeitsblätter mit Auswertung unter anderem Namen (online, interaktiv, LF4_M_1.html); ein Titel je Modul */
  var mAB=datei.match(/^(LF\d+|LFX|WiSo\d|WPF-[A-Za-z]+)_M_(\d+)_(?:Digitales_Arbeitsblatt|Interaktives_Arbeitsblatt|Arbeitsblatt_online)/)||datei.match(/^(LF[459])_M_(\d+)$/);
  var ART,TITEL,MAX;
  if(mAB){
    /* ab LF3 gibt jedes digitale Arbeitsblatt 3 Punkte; LF1, LF2, WiSo, WPF wie im Papier-Punktekonto */
    var nr=mAB[1].match(/^LF(\d+)$/),mx=mAB[1]==='LFX'||(nr&&+nr[1]>=3)?3:AB[mAB[1]+'|'+mAB[2]];if(!mx)return;ART='arbeitsblatt';TITEL=mAB[1]+' M'+mAB[2]+' · Arbeitsblatt';MAX=mx;}
  else if(/Selbsttest|Einstieg|Arbeitsblatt/i.test(datei)){return;}
  else{
    /* Lernspiele: Schalter der Lehrkraft und Punkteschlüssel stecken in punkte_konto.js */
    var sk=document.createElement('script');sk.src=SELF.replace(/punktekonto_buchen\.js.*$/,'punkte_konto.js');
    sk.onload=function(){window.PKK.melde(function(){
      try{if(typeof S!=='undefined'&&S&&S.screen==='end'&&S.max>0)return {r:Math.max(0,Math.min(S.pts,S.max)),n:S.max,ende:true};}catch(e){}
      /* Spiele ohne S.screen (LFX, Fachlager): Endanzeige „12 / 14 ⭐“ bzw. „7 von 9 Punkten“ lesen */
      var gr=document.querySelectorAll('.card .big,.card.big,.end');
      for(var i=0;i<gr.length;i++){var m=(gr[i].textContent||'').replace(/\s+/g,' ').trim().match(/^(?:[^:]{0,40}:\s*)?(\d+)\s*(?:\/|von)\s*(\d+)\s*(?:⭐|Punkt|richtig)/);
        if(m&&+m[2]>0)return {r:Math.min(+m[1],+m[2]),n:+m[2],ende:true};}
      return null;});};
    document.head.appendChild(sk);return;
  }

  var K=['h','code','btn','merken','ok','vorh','falsch','netz','schon'];
  var TX={
   de:['Punkte ins Punktekonto buchen','Dein Code','Buchen','Code auf diesem Gerät merken','Eingetragen im Punktekonto:','Deine Lehrerin hat hier schon Punkte eingetragen.','Code nicht gefunden. Prüfe Buchstaben und Zahlen.','Keine Verbindung. Versuche es noch einmal.','Schon gebucht. Jedes Spiel und jeder Test zählt nur einmal.'],
   en:['Add points to your points account','Your code','Add','Remember code on this device','Added to your points account:','Your teacher has already entered points here.','Code not found. Check letters and numbers.','No connection. Please try again.','Already added. Each game and test counts only once.'],
   ar:['سجّل النقاط في رصيد النقاط','رمزك','تسجيل','تذكّر الرمز على هذا الجهاز','تم التسجيل في رصيد النقاط:','سجّلت معلّمتك نقاطًا هنا بالفعل.','لم يتم العثور على الرمز. تحقق من الحروف والأرقام.','لا يوجد اتصال. حاول مرة أخرى.','تم التسجيل من قبل. كل لعبة وكل اختبار يُحتسب مرة واحدة فقط.'],
   vi:['Ghi điểm vào tài khoản điểm','Mã của bạn','Ghi','Nhớ mã trên thiết bị này','Đã ghi vào tài khoản điểm:','Cô giáo đã ghi điểm cho phần này rồi.','Không tìm thấy mã. Hãy kiểm tra chữ cái và số.','Không có kết nối. Hãy thử lại.','Đã ghi rồi. Mỗi trò chơi và bài kiểm tra chỉ tính một lần.'],
   pt:['Registar pontos na conta de pontos','O teu código','Registar','Lembrar o código neste dispositivo','Registado na conta de pontos:','A tua professora já registou pontos aqui.','Código não encontrado. Verifica as letras e os números.','Sem ligação. Tenta outra vez.','Já registado. Cada jogo e cada teste só conta uma vez.'],
   es:['Anotar puntos en la cuenta de puntos','Tu código','Anotar','Recordar el código en este dispositivo','Anotado en la cuenta de puntos:','Tu profesora ya ha anotado puntos aquí.','Código no encontrado. Revisa las letras y los números.','Sin conexión. Inténtalo de nuevo.','Ya está anotado. Cada juego y cada test solo cuenta una vez.'],
   uk:['Записати бали в рахунок балів','Твій код','Записати','Запам’ятати код на цьому пристрої','Записано в рахунок балів:','Вчителька вже записала тут бали.','Код не знайдено. Перевір літери й цифри.','Немає з’єднання. Спробуй ще раз.','Уже записано. Кожна гра й кожен тест враховуються лише один раз.'],
   ru:['Записать баллы в счёт баллов','Твой код','Записать','Запомнить код на этом устройстве','Записано в счёт баллов:','Учительница уже записала здесь баллы.','Код не найден. Проверь буквы и цифры.','Нет соединения. Попробуй ещё раз.','Уже записано. Каждая игра и каждый тест засчитываются только один раз.'],
   tr:['Puanları puan hesabına yaz','Kodun','Yaz','Kodu bu cihazda hatırla','Puan hesabına yazıldı:','Öğretmenin burada zaten puan girmiş.','Kod bulunamadı. Harfleri ve sayıları kontrol et.','Bağlantı yok. Tekrar dene.','Zaten yazıldı. Her oyun ve test yalnızca bir kez sayılır.']
  };
  function sprache(){
    var l='';
    try{if(typeof lang==='string')l=lang;}catch(e){}
    try{if(!l&&typeof P!=='undefined'&&P&&P.lang)l=P.lang;}catch(e){}
    if(!l){var b=document.querySelector('.pill.on[data-l],button[aria-pressed="true"][data-l]');if(b)l=b.getAttribute('data-l');}
    return TX[l]?l:'de';
  }
  function T(k){return TX[sprache()][K.indexOf(k)];}

  /* Ergebnis lesen: liefert Anteil 0..1 oder null, solange kein Ergebnis da ist */
  function ergebnis(){
    var el=document.getElementById('resP'),res=document.getElementById('result');
    if(!el){   /* LF5/LF9: #result .score · WiSo: #evalbox .score · LFX: #res */
      el=document.querySelector('#results.on .score, #result .score, #evalbox .score, #res > p b');res=el;
    }
    if(!el){   /* LF4_M_x: Punkte direkt aus der Seite rechnen */
      try{if(typeof S!=='undefined'&&S&&S.sub&&typeof totals==='function'){var g=totals();return g.m>0?Math.max(0,Math.min(1,g.g/g.m)):null;}}catch(e){}
    }
    if(!el||!res||res.style.display==='none')return null;
    var m=(el.textContent||'').match(/(\d+(?:[.,]\d+)?)\s*[^\d]{1,14}?\s*(\d+(?:[.,]\d+)?)/);if(!m)return null;
    var p=parseFloat(m[1].replace(',','.')),mx=parseFloat(m[2].replace(',','.'));
    return mx>0?Math.max(0,Math.min(1,p/mx)):null;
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

  var st=document.createElement('style');
  st.textContent='#pkb{position:fixed;left:0;right:0;bottom:0;z-index:99999;background:#fff3b0;border-top:3px solid #d9a400;padding:10px 14px;font:16px system-ui,Arial,sans-serif;color:#13275a;box-shadow:0 -6px 18px rgba(0,0,0,.18)}'+
  '#pkb .r{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;max-width:900px;margin:0 auto}#pkb b{flex:1 1 220px}'+
  '#pkb input[type=text]{font:700 20px ui-monospace,Menlo,Consolas,monospace;letter-spacing:.12em;text-transform:uppercase;width:150px;padding:8px 10px;border:1px solid #9aa6c4;border-radius:8px}'+
  '#pkb button{font:700 16px system-ui,Arial,sans-serif;padding:10px 18px;border:0;border-radius:10px;background:#13275a;color:#fff;cursor:pointer}#pkb button:disabled{opacity:.55}'+
  '#pkb label{font-size:14px;display:flex;gap:6px;align-items:center}#pkb .m{flex:1 1 100%;font-weight:700}#pkb .ok{color:#1b7a3a}#pkb .err{color:#b3261e}@media print{#pkb{display:none}}';
  document.head.appendChild(st);

  var bar=null,fertig=false,letzt=null;
  function bauen(){
    bar=document.createElement('div');bar.id='pkb';
    var gespeichert='';try{gespeichert=localStorage.getItem('pkCode')||'';}catch(e){}
    bar.innerHTML='<div class="r"><b id="pkH"></b><input type="text" id="pkC" maxlength="12" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="K7M2QX" value="'+gespeichert+'"><button type="button" id="pkB"></button>'+
      '<label><input type="checkbox" id="pkM"'+(gespeichert?' checked':'')+'><span id="pkMt"></span></label><div class="m" id="pkMsg" role="status"></div></div>';
    document.body.appendChild(bar);
    document.getElementById('pkB').onclick=buchen;
    document.getElementById('pkC').addEventListener('keydown',function(e){if(e.key==='Enter')buchen();});
    texte();
  }
  function texte(){
    if(!bar)return;
    document.getElementById('pkH').textContent=T('h');document.getElementById('pkB').textContent=T('btn');
    document.getElementById('pkMt').textContent=T('merken');document.getElementById('pkC').setAttribute('aria-label',T('code'));
  }
  function meld(k,cls,extra){var m=document.getElementById('pkMsg');m.className='m '+(cls||'');m.textContent=(k?T(k):'')+(extra||'');}
  function buchen(){
    var anteil=ergebnis();if(anteil===null)return;
    var c=document.getElementById('pkC').value.toUpperCase().replace(/[^A-Z0-9]/g,'');
    if(!c){meld('falsch','err');return;}
    var pp=(anteil>=0.85)?MAX:Math.round(anteil*MAX*2)/2,btn=document.getElementById('pkB');btn.disabled=true;
    if(!pp){btn.disabled=false;meld('','','0 / '+MAX);return;}
    einmal(c,TITEL,function(){return fetch(SB_URL+'/rest/v1/rpc/pk_auto_buchen',{method:'POST',headers:{'apikey':SB_KEY,'Content-Type':'application/json'},body:JSON.stringify({p_code:c,p_titel:TITEL,p_kategorie:ART,p_punkte:pp,p_max:MAX})}).then(function(r){if(!r.ok)throw 0;return r.json();});},anteil).then(function(res){
      if(res==='ok'){
        fertig=true;try{if(document.getElementById('pkM').checked)localStorage.setItem('pkCode',c);else localStorage.removeItem('pkCode');}catch(e){}
        meld('ok','ok',' '+String(pp).replace('.',',')+' / '+MAX);
      }else if(res==='vorhanden'){fertig=true;meld('vorh','');}
      else if(res==='schon'){fertig=true;meld('schon','');}
      else{btn.disabled=false;meld('falsch','err');}
    }).catch(function(){btn.disabled=false;meld('netz','err');});
  }
  /* beobachten: Leiste zeigen, sobald ein Ergebnis da ist; neu zurücksetzen bei neuem Durchgang */
  setInterval(function(){
    var a=ergebnis();
    if(a===null){if(bar){bar.style.display='none';}fertig=false;letzt=null;return;}
    if(!bar)bauen();
    if(letzt!==null&&Math.abs(letzt-a)>1e-9&&fertig){fertig=false;document.getElementById('pkB').disabled=false;meld('');}
    letzt=a;bar.style.display='';
    if(!fertig&&document.getElementById('pkB'))document.getElementById('pkB').disabled=false;
    texte();
  },700);
})();
