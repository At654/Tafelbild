/* Teil 4 „Prüfungstraining“ für Selbsttests (IHK-Stil, eigene Formulierungen).
   Einbinden VOR dem Hauptskript des Tests:
     <script>window.PRUEFUNG={aufgaben:[…]};</script><script src="selbsttest_pruefung.js"></script>
   und im Formular vor dem Auswerten-Knopf: <div id="pruef"></div>
   Aufgabentypen (je 1 Punkt):
     {typ:"mc",     situation, bild, f, o:[…], r:Index, e, tipp}
     {typ:"mehr",   situation, bild, f, o:[…], r:[Index,Index], e, tipp}      – genau die richtigen ankreuzen
     {typ:"rechnen",situation, bild, f, einheit:"€", loesung:Zahl, tol:0.01, weg:"Rechenweg", e, tipp}
     {typ:"reihe",  situation, bild, f, schritte:[… in richtiger Reihenfolge], e, tipp}
   Das Hauptskript ruft window.__pt.auswerten() auf und rechnet window.__pt.total zu den Punkten. */
(function(){
  "use strict";
  var D=window.PRUEFUNG;if(!D||!D.aufgaben)return;
  var A=D.aufgaben;
  function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
  function mische(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
  function zahl(s){
    s=String(s||'').replace(/[€%\s]|euro|stück|kg|eur/gi,'');
    if(!s)return NaN;
    if(s.indexOf(',')>=0){s=s.replace(/\./g,'').replace(',','.');}
    else if(/^\d{1,3}(\.\d{3})+$/.test(s)){s=s.replace(/\./g,'');}
    return parseFloat(s);
  }
  function fmt(x){return Number(x).toLocaleString('de-DE',{maximumFractionDigits:2,minimumFractionDigits:(Math.round(x)===x?0:2)});}

  var st=document.createElement('style');
  st.textContent='#pruef .pa{margin:0 0 26px;padding:14px 16px;border:1px solid #c9d6e8;border-left:5px solid #1F4E79;border-radius:8px;background:#fbfcfe}'+
  '#pruef .pa .kopf{font-family:system-ui,Arial,sans-serif;font-size:13px;font-weight:700;color:#1F4E79;text-transform:uppercase;letter-spacing:.04em;margin-bottom:6px}'+
  '#pruef .situation{background:#fff6e0;border:1px solid #f0d48a;border-radius:6px;padding:10px 12px;margin:0 0 10px;font-size:16px}'+
  '#pruef .situation b{color:#7a4b00}'+
  '#pruef .bild{margin:6px 0 12px;overflow-x:auto}#pruef .bild svg{max-width:100%;height:auto;display:block;margin:0 auto}'+
  '#pruef .bild table{border-collapse:collapse;margin:0 auto;font-family:system-ui,Arial,sans-serif;font-size:15px;background:#fff}'+
  '#pruef .bild th,#pruef .bild td{border:1px solid #9fb3cf;padding:6px 12px;text-align:left}#pruef .bild th{background:#EAF1F8}'+
  '#pruef .bild td.z{text-align:right;font-variant-numeric:tabular-nums}'+
  '#pruef .bild .sprech{display:flex;gap:10px;align-items:flex-start;margin:4px 0;font-family:system-ui,Arial,sans-serif}'+
  '#pruef .bild .sprech .wer{flex:0 0 auto;font-size:26px;line-height:1}#pruef .bild .sprech .blase{background:#fff;border:1px solid #9fb3cf;border-radius:14px;padding:8px 12px;font-size:15px}'+
  '#pruef p.txt{margin:0 0 8px;font-weight:bold}'+
  '#pruef label.opt{display:block;padding:5px 8px 5px 2px;cursor:pointer;border-radius:3px}#pruef label.opt input{margin-right:9px}'+
  '#pruef .rechnen{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-family:system-ui,Arial,sans-serif}'+
  '#pruef .rechnen input{font-size:17px;padding:8px 10px;width:170px;border:1px solid #9aa6c4;border-radius:6px;text-align:right}'+
  '#pruef .reihe{list-style:none;padding:0;margin:0}#pruef .reihe li{display:flex;gap:10px;align-items:center;padding:5px 0;border-bottom:1px dashed #d6dcea}'+
  '#pruef .reihe select{flex:0 0 auto;width:auto;min-width:64px}'+
  '#pruef .hilfe{font-family:system-ui,Arial,sans-serif;font-size:13px;color:#595959;margin-top:6px}';
  document.head.appendChild(st);

  var box=document.getElementById('pruef');
  var reihenfolgen=[];
  function marker(){return '<select class="pt-marker" hidden aria-hidden="true" tabindex="-1"><option value=""></option><option value="1">1</option></select>';}
  A.forEach(function(q,i){
    var d=document.createElement('div');d.className='pa';d.setAttribute('data-st-frage','4-'+(i+1));
    var h='<div class="kopf">Aufgabe '+(i+1)+(q.typ==='rechnen'?' · Rechnen':q.typ==='mehr'?' · Mehrfachauswahl':q.typ==='reihe'?' · Reihenfolge':'')+'</div>';
    if(q.situation)h+='<div class="situation"><b>Situation:</b> '+q.situation+'</div>';
    if(q.bild)h+='<div class="bild">'+q.bild+'</div>';
    h+='<p class="txt">'+esc(q.f)+'</p>';
    if(q.typ==='mc'){
      mische(q.o.map(function(o,k){return k;})).forEach(function(k){h+='<label class="opt"><input type="radio" name="pt'+i+'" value="'+k+'">'+esc(q.o[k])+'</label>';});
    }else if(q.typ==='mehr'){
      mische(q.o.map(function(o,k){return k;})).forEach(function(k){h+='<label class="opt"><input type="checkbox" name="pt'+i+'" value="'+k+'">'+esc(q.o[k])+'</label>';});
      h+='<div class="hilfe">Kreuze genau '+q.r.length+' Antworten an.</div>'+marker();
    }else if(q.typ==='rechnen'){
      h+='<div class="rechnen"><span>Ergebnis:</span><input type="text" inputmode="decimal" autocomplete="off" name="pt'+i+'" placeholder="z. B. 12,50"><span>'+esc(q.einheit||'')+'</span></div>'+
        '<div class="hilfe">Rechne auf einem Zettel oder mit dem Taschenrechner. Komma ist erlaubt.</div>'+marker();
    }else if(q.typ==='reihe'){
      var ord=mische(q.schritte.map(function(s,k){return k;}));reihenfolgen[i]=ord;
      h+='<ol class="reihe">';
      ord.forEach(function(k,pos){
        var o='<option value="">–</option>';for(var n=1;n<=q.schritte.length;n++)o+='<option value="'+n+'">'+n+'</option>';
        h+='<li><select data-pt="'+i+'" data-k="'+k+'">'+o+'</select><span>'+esc(q.schritte[k])+'</span></li>';
      });
      h+='</ol><div class="hilfe">Gib jedem Schritt eine Nummer: 1 = zuerst.</div>';
    }
    d.innerHTML=h;box.appendChild(d);
    /* unsichtbare Markierung, damit die Fortschrittsleiste auch Ankreuz- und Rechenaufgaben mitzählt */
    var m=d.querySelector('.pt-marker');
    if(m){
      var upd=function(){var v=q.typ==='mehr'?d.querySelectorAll('input:checked').length>0:!!d.querySelector('input').value.trim();m.value=v?'1':'';};
      d.addEventListener('input',upd,true);d.addEventListener('change',upd,true);
    }
  });

  /* Punktzahl im Kopf und im Ergebnis anpassen */
  var T=A.length;
  var unter=document.querySelector('.unter');
  if(unter&&unter.firstChild&&unter.firstChild.nodeType===3){
    unter.firstChild.nodeValue=unter.firstChild.nodeValue.replace(/(\d+) Punkte/,function(_,n){return (Number(n)+T)+' Punkte';}).replace('alle drei Teile','alle vier Teile');
  }
  var pEl=document.getElementById('punkte');
  if(pEl&&pEl.nextSibling&&pEl.nextSibling.nodeType===3){
    pEl.nextSibling.nodeValue=pEl.nextSibling.nodeValue.replace(/von (\d+) Punkten/,function(_,n){return 'von '+(Number(n)+T)+' Punkten';});
  }

  function auswerten(){
    var punkte=0,det=[];
    A.forEach(function(q,i){
      var d=box.children[i],ok=false,loes='',erkl=q.e||'';
      if(q.typ==='mc'){
        var s=d.querySelector('input:checked');ok=!!s&&Number(s.value)===q.r;loes=q.o[q.r];
      }else if(q.typ==='mehr'){
        var c=[].map.call(d.querySelectorAll('input:checked'),function(x){return Number(x.value);}).sort();
        var r=q.r.slice().sort();ok=c.length===r.length&&c.every(function(x,k){return x===r[k];});
        loes=r.map(function(k){return q.o[k];}).join(' + ');
      }else if(q.typ==='rechnen'){
        var v=zahl(d.querySelector('input').value);ok=!isNaN(v)&&Math.abs(v-q.loesung)<=(q.tol==null?0.01:q.tol)+1e-9;
        loes=fmt(q.loesung)+(q.einheit?' '+q.einheit:'');
        if(q.weg)erkl='Rechenweg: '+q.weg+(q.e?' – '+q.e:'');
        if(!ok&&!isNaN(v))erkl='Deine Eingabe: '+fmt(v)+(q.einheit?' '+q.einheit:'')+'. '+erkl;
      }else if(q.typ==='reihe'){
        var sels=d.querySelectorAll('select[data-k]');ok=true;
        for(var n=0;n<sels.length;n++){if(Number(sels[n].value)!==Number(sels[n].getAttribute('data-k'))+1)ok=false;}
        loes=q.schritte.map(function(s,k){return (k+1)+'. '+s;}).join('  ·  ');
      }
      if(q.tipp)erkl+=(erkl?' ':'')+'Prüfungstipp: '+q.tipp;
      d.style.borderLeftColor=ok?'#2E6B45':'#C00000';
      if(ok)punkte++;
      det.push({t:'Teil 4, Aufgabe '+(i+1),ok:ok,loesung:loes,erkl:erkl,frage:q.f});
    });
    return {punkte:punkte,det:det};
  }
  window.__pt={total:T,auswerten:auswerten};
})();
