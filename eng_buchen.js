/* Englisch: Punkte automatisch ins Punktekonto buchen (digitale Arbeitsblätter, Vorstunden-Blitz).
   Der Schülercode wird einmal eingegeben und auf dem Gerät gemerkt. ENGB.buche(el, titel, kategorie, richtig, gesamt, max) */
(function(){
  var URL_='https://ujbeugydrnmgawdubmts.supabase.co/rest/v1/rpc/pk_auto_buchen',KEY='sb_publishable_GVxSlGG1oK5aZL2A18goWw_eHBh526H';
  function punkte(a,max){var p=a>=0.92-1e-9?3:a>=0.80-1e-9?2:a>=0.67-1e-9?1:0;return Math.min(p,max);}
  function lies(){try{return localStorage.getItem('pkCode')||'';}catch(e){return '';}}
  /* Jedes Spiel und jeder Test zählt nur einmal: steht der Titel schon im Konto, wird nichts gebucht. */
  function einmal(code,titel,senden){
    function n(t){return String(t||'').slice(0,120).replace(/ (mehrsprachig|uebersetzt|ES|PT)(?= |$)/gi,'').trim();}
    return fetch(URL_.replace('pk_auto_buchen','pk_konto'),{method:'POST',headers:{'apikey':KEY,'Content-Type':'application/json'},body:JSON.stringify({p_code:code})})
      .then(function(x){if(!x.ok)throw 0;return x.json();}).then(function(k){
        var e=((k&&k.eintraege)||[]).filter(function(x){return n(x.titel)===n(titel);})[0];
        return e?(e.quelle==='auto'?'schon':'vorhanden'):senden();
      });
  }
  function buche(el,titel,kat,r,n,max){
    var blitz=/Vorstunden-Blitz$/.test(titel),a=n?r/n:0;   /* Blitz: erst ab 80 % */
    var p=blitz&&a<0.8-1e-9?0:punkte(a,max);el.innerHTML='';
    var box=document.createElement('div');box.style.cssText='background:#fff3b0;color:#13275a;border:2px solid #d9a400;border-radius:12px;padding:12px;margin-top:10px';el.appendChild(box);
    var t=document.createElement('b');box.appendChild(t);
    if(!p){t.textContent='🏅 Punkte gibt es ab '+(blitz?80:67)+' % richtig. Versuche es noch einmal!';return;}
    var m=document.createElement('p');box.appendChild(m);
    function senden(code){
      m.textContent='…';
      einmal(code,titel,function(){return fetch(URL_,{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify({p_code:code,p_titel:titel,p_kategorie:kat,p_punkte:p,p_max:max})}).then(function(x){if(!x.ok)throw 0;return x.json();});})
        .then(function(a){
          if(a==='ok'){try{localStorage.setItem('pkCode',code);}catch(e){}m.textContent='✔ Gebucht: '+p+' von '+max+' Punkten ('+titel+')';}
          else if(a==='schon')m.textContent='Schon gebucht. Jedes Spiel und jeder Test zählt nur einmal.';
          else if(a==='vorhanden')m.textContent='Deine Lehrerin hat hier schon Punkte eingetragen.';
          else if(a==='code')frage('Code nicht gefunden. Prüfe Buchstaben und Zahlen.');
          else m.textContent='Buchen nicht möglich.';
        }).catch(function(){frage('Keine Verbindung. Versuche es noch einmal.');});
    }
    function frage(hinweis){
      m.textContent=hinweis;
      var i=document.createElement('input');i.placeholder='Dein Code';i.maxLength=12;i.value=lies();i.style.cssText='font:inherit;padding:8px;text-transform:uppercase;margin-right:8px';
      var b=document.createElement('button');b.type='button';b.textContent='Buchen';b.onclick=function(){var c=i.value.toUpperCase().replace(/[^A-Z0-9]/g,'');if(c)senden(c);};
      m.appendChild(document.createElement('br'));m.appendChild(i);m.appendChild(b);
    }
    t.textContent='🏅 '+p+' Punkt(e) fürs Punktekonto';
    var c=lies();if(c){senden(c);var w=document.createElement('button');w.type='button';w.textContent='Anderer Code';w.onclick=function(){try{localStorage.removeItem('pkCode');}catch(e){}buche(el,titel,kat,r,n,max);};box.appendChild(w);}
    else frage('Gib deinen Code ein. Danach wird automatisch gebucht.');
  }
  window.ENGB={buche:buche,punkte:punkte};
})();
