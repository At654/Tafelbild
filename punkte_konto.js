/* Punktekonto für Live-Einstiege, Lern-Apps und Spiele – gemeinsamer Baukasten.
   Punkteschlüssel: über 92 % richtig = 3 Punkte, über 80 % = 2, über 67 % = 1, darunter 0.

   Die Lehrkraft schaltet am Anfang ein, ob gebucht werden darf (Knopf „🏅 Buchen: AUS“ unten links, PIN).
   Standard ist AUS. „AN“ gilt nur am selben Tag: Der QR-Code bzw. Link für die Klasse bekommt dann &pk=… angehängt.

   Für Seiten: <script src="punkte_konto.js"></script> (im <head>, vor den Spiel-Skripten)
     PKK.q()              -> "&pk=…" für den Beitritts-Link (oder "")
     PKK.melde(fn)        -> fn() liefert {r: richtig, n: Aufgaben, ende: true/false}; am Ende erscheint „Punkte buchen“
     PKK.zeige(el, r, n)  -> Buchungsfeld fest in ein Element setzen */
(function(){
  if(window.PKK)return;
  var PIN='7319';   /* PIN der Lehrkraft zum Einschalten – hier ändern */
  var SB_URL='https://ujbeugydrnmgawdubmts.supabase.co';
  var SB_KEY='sb_publishable_GVxSlGG1oK5aZL2A18goWw_eHBh526H';
  var MAX=3;

  var datei=decodeURIComponent(location.pathname.split('/').pop()||'').replace(/\.html?$/i,'')||'index';
  if(datei==='index'){var teile=decodeURIComponent(location.pathname).split('/').filter(Boolean);if(/^index\.html?$/i.test(teile[teile.length-1]||''))teile.pop();datei=teile.slice(-1)[0]||'index';}
  var params;try{params=new URLSearchParams(location.search);}catch(e){params={get:function(){return null;},has:function(){return false;}};}
  var urlToken=params.get('pk');
  var handy=['s','r','room','code','join'].some(function(k){return params.has(k);});

  function heute(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
  function token(){var s=datei+'|'+heute()+'|tafelbild',h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return (h>>>0).toString(36);}
  var KEY='pkk:an:'+datei;
  function lehrerAn(){try{return localStorage.getItem(KEY)===heute();}catch(e){return false;}}
  var FREI='pkk:frei:'+datei;
  try{if(urlToken===token())localStorage.setItem(FREI,heute());}catch(e){}
  function frei(){try{return localStorage.getItem(FREI)===heute();}catch(e){return false;}}
  function an(){return urlToken===token()||frei()||(!handy&&lehrerAn());}
  function q(){if(!handy)window.PKK_GESTARTET=true;return (!handy&&lehrerAn())?'&pk='+token():(urlToken?'&pk='+encodeURIComponent(urlToken):'');}

  function punkte(a){return a>0.92+1e-9?3:a>0.80+1e-9?2:a>0.67+1e-9?1:0;}

  /* ---------- Texte ---------- */
  var TX={
    de:['Punkte ins Punktekonto buchen','Dein Code','Buchen','Eingetragen im Punktekonto:','Deine Lehrerin hat hier schon Punkte eingetragen.','Code nicht gefunden. Prüfe Buchstaben und Zahlen.','Keine Verbindung. Versuche es noch einmal.','richtig','Punkte','Schließen'],
    en:['Add points to your points account','Your code','Add','Added to your points account:','Your teacher has already entered points here.','Code not found. Check letters and numbers.','No connection. Please try again.','correct','points','Close'],
    ar:['سجّل النقاط في رصيد النقاط','رمزك','تسجيل','تم التسجيل في رصيد النقاط:','سجّلت معلّمتك نقاطًا هنا بالفعل.','لم يتم العثور على الرمز. تحقق من الحروف والأرقام.','لا يوجد اتصال. حاول مرة أخرى.','صحيح','نقاط','إغلاق'],
    vi:['Ghi điểm vào tài khoản điểm','Mã của bạn','Ghi','Đã ghi vào tài khoản điểm:','Cô giáo đã ghi điểm cho phần này rồi.','Không tìm thấy mã. Hãy kiểm tra chữ cái và số.','Không có kết nối. Hãy thử lại.','đúng','điểm','Đóng'],
    pt:['Registar pontos na conta de pontos','O teu código','Registar','Registado na conta de pontos:','A tua professora já registou pontos aqui.','Código não encontrado. Verifica as letras e os números.','Sem ligação. Tenta outra vez.','certo','pontos','Fechar'],
    es:['Anotar puntos en la cuenta de puntos','Tu código','Anotar','Anotado en la cuenta de puntos:','Tu profesora ya ha anotado puntos aquí.','Código no encontrado. Revisa las letras y los números.','Sin conexión. Inténtalo de nuevo.','correcto','puntos','Cerrar'],
    uk:['Записати бали в рахунок балів','Твій код','Записати','Записано в рахунок балів:','Вчителька вже записала тут бали.','Код не знайдено. Перевір літери й цифри.','Немає з’єднання. Спробуй ще раз.','правильно','балів','Закрити'],
    ru:['Записать баллы в счёт баллов','Твой код','Записать','Записано в счёт баллов:','Учительница уже записала здесь баллы.','Код не найден. Проверь буквы и цифры.','Нет соединения. Попробуй ещё раз.','верно','баллов','Закрыть'],
    tr:['Puanları puan hesabına yaz','Kodun','Yaz','Puan hesabına yazıldı:','Öğretmenin burada zaten puan girmiş.','Kod bulunamadı. Harfleri ve sayıları kontrol et.','Bağlantı yok. Tekrar dene.','doğru','puan','Kapat']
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
    var m=datei.match(/^(LF\d+|WiSo\d|WPF-[A-Za-z]+)_([MC])_(\d+)_(.+)$/);
    return (m?m[1]+' '+m[2]+m[3]+' · '+m[4].replace(/_/g,' '):datei.replace(/_/g,' ')).slice(0,110);
  }

  function stil(){
    if(document.getElementById('pkkCss'))return;
    var st=document.createElement('style');st.id='pkkCss';
    st.textContent='.pkk{background:#fff3b0;color:#13275a;border:2px solid #d9a400;border-radius:12px;padding:10px 14px;font:16px/1.4 system-ui,Arial,sans-serif;text-align:center;box-sizing:border-box}'+
    '#pkkBar{position:fixed;left:8px;right:8px;bottom:8px;z-index:2147482000;max-width:640px;margin:0 auto;box-shadow:0 6px 22px rgba(0,0,0,.3);max-height:70vh;overflow:auto}'+
    '.pkk b{display:block}.pkk .pr{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:8px}'+
    '.pkk input{font:700 20px ui-monospace,Menlo,Consolas,monospace;letter-spacing:.12em;text-transform:uppercase;width:150px;padding:8px 10px;border:1px solid #9aa6c4;border-radius:8px;background:#fff;color:#111;margin:0}'+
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
  function feld(box,r,n){
    var pp=punkte(n>0?r/n:0),rtl=sprache()==='ar',gespeichert='';
    try{gespeichert=localStorage.getItem('pkCode')||'';}catch(e){}
    box.dir=rtl?'rtl':'ltr';
    box.innerHTML='<b>🏅 '+esc(T(0))+'</b><div>'+Math.round(r*10)/10+' / '+n+' '+esc(T(7))+' ('+Math.floor(n>0?100*r/n:0)+' %) → <strong>'+pp+' '+esc(T(8))+'</strong></div>'+
      '<div class="pr"><input type="text" maxlength="12" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="K7M2QX" aria-label="'+esc(T(1))+'" value="'+esc(gespeichert)+'"><button type="button" class="los">'+esc(T(2))+'</button></div><div class="m" role="status"></div>';
    var inp=box.querySelector('input'),btn=box.querySelector('.los'),msg=box.querySelector('.m');
    function meld(t,c){msg.className='m '+(c||'');msg.textContent=t;}
    function los(){
      var c=inp.value.toUpperCase().replace(/[^A-Z0-9]/g,'');
      if(!c){meld(T(5),'err');return;}
      btn.disabled=true;meld('…');
      fetch(SB_URL+'/rest/v1/rpc/pk_auto_buchen',{method:'POST',headers:{'apikey':SB_KEY,'Content-Type':'application/json'},body:JSON.stringify({p_code:c,p_titel:titel(),p_kategorie:'spiel',p_punkte:pp,p_max:MAX})})
      .then(function(x){if(!x.ok)throw 0;return x.json();}).then(function(res){
        if(res==='ok'){try{localStorage.setItem('pkCode',c);}catch(e){}meld(T(3)+' '+pp+' / '+MAX,'ok');}
        else if(res==='vorhanden')meld(T(4));
        else{btn.disabled=false;meld(T(5),'err');}
      }).catch(function(){btn.disabled=false;meld(T(6),'err');});
    }
    btn.onclick=los;inp.addEventListener('keydown',function(e){if(e.key==='Enter')los();});
  }
  function zeige(el,r,n){
    if(!an()||!el||!(n>0)||el.querySelector('.pkk'))return;
    stil();var d=document.createElement('div');d.className='pkk';el.appendChild(d);feld(d,r,n);
  }

  /* ---------- Beobachten: Leiste am Spielende ---------- */
  var geber=null,bar=null,zuFuer=null,stand=null;
  function melde(fn){geber=fn;}
  setInterval(function(){
    if(!geber||!document.body)return;
    var s=null;try{s=geber();}catch(e){}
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
    var n=Math.max(k.length,uMin);return {r:Math.round(r*100)/100,n:n,ende:uEnde>0&&Date.now()-uEnde<2500};});}
  var uMin=0;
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
    var h='<p><b>🏅 Punktekonto: Buchen ist AN</b> (nur heute)</p><p>über 92 % richtig: 3 Punkte · über 80 %: 2 · über 67 %: 1 · sonst 0</p>';
    if(live)h+='<p>Jetzt das Spiel starten. Die Klasse muss den <b>QR-Code scannen</b>, dann erscheint am Ende „Punkte buchen“.</p>';
    else h+='<p>Diesen QR-Code bzw. Link an die Klasse geben – nur damit kann gebucht werden:</p><canvas width="600" height="600"></canvas><p class="u"></p>';
    h+='<button type="button" data-aus class="grau">Buchen ausschalten</button><button type="button" data-zu>Weiter</button>';
    var o2=ov(h);
    if(!live&&location.protocol.indexOf('http')===0){o2.querySelector('.u').textContent=link();qr(o2.querySelector('canvas'),link());}
    o2.querySelector('[data-aus]').onclick=function(){try{localStorage.removeItem(KEY);}catch(e){}chip();o2.remove();if(neuLaden&&live&&window.PKK_GESTARTET)location.reload();};
  }
  function chip(){
    var b=document.getElementById('pkkSw');if(!b)return;
    var on=lehrerAn();b.className=on?'an':'';b.textContent='🏅 Buchen: '+(on?'AN':'AUS');
  }
  function schalter(){
    if(handy||urlToken||document.getElementById('pkkSw'))return;
    stil();var b=document.createElement('button');b.id='pkkSw';b.type='button';b.title='Dürfen Punkte ins Punktekonto gebucht werden?';
    b.onclick=function(e){e.stopPropagation();panel(true);};
    document.body.appendChild(b);chip();
  }
  window.PKK={an:an,anzahl:anzahl,urteil:urteil,fertig:fertig,neu:neu,q:q,runden:runden,mres:mres,punkte:punkte,melde:melde,zeige:zeige,schalter:schalter,handy:handy};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',schalter);else schalter();
})();
