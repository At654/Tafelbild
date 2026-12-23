/* Fachgespräch -> Punktekonto: in der Auswertung Code eingeben, Punkte werden gebucht.
   Braucht Punktekonto/update_6.sql in Supabase. */
(function(){
  var SB_URL='https://ujbeugydrnmgawdubmts.supabase.co';
  var SB_KEY='sb_publishable_GVxSlGG1oK5aZL2A18goWw_eHBh526H';
  var FAECHER=['LF1','LF2','LF3','LF4','LF5','LF6','LF7','LF8','LF9','LF10','WiSo1','WiSo2','WPF-Methoden','WPF-Grafiken'];
  var ziel=document.getElementById('rCols');if(!ziel)return;
  var st=document.createElement('style');
  st.textContent='.fgb{background:#fff3b0;color:#13275a;border:2px solid #d9a400;border-radius:12px;padding:10px;margin-top:12px;display:flex;flex-wrap:wrap;gap:8px;align-items:center}'+
    '.fgb input,.fgb select{font:700 18px system-ui,Arial,sans-serif;padding:9px;border:1px solid #9aa6c4;border-radius:8px;background:#fff;color:#111}.fgb input{width:150px;text-transform:uppercase;letter-spacing:.1em}'+
    '.fgb button{font:700 16px system-ui,Arial,sans-serif;padding:11px 16px;border:0;border-radius:10px;background:#13275a;color:#fff;cursor:pointer;min-height:44px}.fgb button:disabled{opacity:.55}'+
    '.fgb .m{flex:1 1 100%;font-weight:700}@media print{.fgb{display:none}}';
  document.head.appendChild(st);
  function fach(d){
    var t=String(d.lbl||d.lf),m;
    if((m=t.match(/^(\d+)$/)))return 'LF'+m[1];
    if((m=t.match(/^LF\s*(\d+)/)))return 'LF'+m[1];
    if((m=t.match(/^WiSo\s*(\d)/i)))return 'WiSo'+m[1];
    if((m=t.match(/^WpF\s+([A-Za-z]+)/i)))return 'WPF-'+m[1];
    return '';
  }
  function einbauen(){
    ['A','B'].forEach(function(w){
      var box=ziel.querySelector('.pbox.'+w);if(!box||box.querySelector('.fgb'))return;
      var p=G.picks[w],noten=p.map(function(q){return G.rate[typeof rk==='function'?rk(w,q):q];});
      var el=document.createElement('div');el.className='fgb';box.appendChild(el);
      if(p.length<6||noten.some(function(r){return r===undefined;})){el.textContent='Buchen ins Punktekonto geht, wenn alle 6 Karten gezogen und bewertet sind.';return;}
      var pkt=noten.reduce(function(a,b){return a+b;},0),max=p.length*2,vor=fach(DATA[G.lf]);
      el.innerHTML='<b style="flex:1 1 100%">🏅 '+pkt+' / '+max+' Punkte ins Punktekonto</b><select aria-label="Lernfeld"><option value="">Lernfeld?</option>'+FAECHER.map(function(f){return '<option'+(f===vor?' selected':'')+'>'+f+'</option>';}).join('')+'</select>'+
        '<input class="c" maxlength="12" autocomplete="off" spellcheck="false" placeholder="Code" aria-label="Schülercode"><input class="p" type="password" inputmode="numeric" maxlength="10" autocomplete="new-password" placeholder="PIN Lehrkraft" aria-label="PIN der Lehrkraft"><button type="button">Buchen</button><div class="m" role="status"></div>';
      var sel=el.querySelector('select'),inp=el.querySelector('input.c'),pin=el.querySelector('input.p'),btn=el.querySelector('button'),msg=el.querySelector('.m');
      function meld(t,farbe){msg.textContent=t;msg.style.color=farbe||'#b3261e';}
      function los(){
        var c=inp.value.toUpperCase().replace(/[^A-Z0-9]/g,'');
        if(!sel.value){meld('Bitte das Lernfeld wählen.');return;}
        if(!c){meld('Bitte den Code eingeben.');return;}
        if(!pin.value){meld('Bitte die PIN der Lehrkraft eingeben.');return;}
        btn.disabled=true;meld('…','#13275a');
        fetch(SB_URL+'/rest/v1/rpc/pk_fg_buchen',{method:'POST',headers:{'apikey':SB_KEY,'Content-Type':'application/json'},body:JSON.stringify({p_pin:pin.value,p_code:c,p_titel:sel.value+' · Fachgespräch',p_punkte:pkt,p_max:max})})
        .then(function(r){if(r.status===404)return 'fehlt';if(!r.ok)throw 0;return r.json();}).then(function(res){
          pin.value='';
          if(res==='ok'){meld('✓ Eingetragen (bei mehreren Versuchen zählt das beste Ergebnis).','#1b7a3a');return;}
          btn.disabled=false;
          meld({pin:'Falsche PIN.',gesperrt:'Zu viele falsche PINs. Bitte 15 Minuten warten.',keinpin:'In Supabase ist noch keine PIN festgelegt.',code:'Code nicht gefunden.',vorhanden:'Hier stehen schon Punkte von der Lehrerin.',fehlt:'Nicht gebucht: Das Datenbank-Update (update_6.sql) fehlt noch.'}[res]||'Nicht gebucht.');
        }).catch(function(){btn.disabled=false;meld('Keine Verbindung. Bitte noch einmal.');});
      }
      btn.onclick=los;inp.onkeydown=pin.onkeydown=function(e){if(e.key==='Enter')los();};
    });
  }
  new MutationObserver(einbauen).observe(ziel,{childList:true});
})();
