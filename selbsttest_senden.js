/* Senden-Knopf für Selbsttests: Schüler schicken ihr Ergebnis (auf Wunsch anonym) an die Lehrkraft.
   Einbinden mit <script src="selbsttest_senden.js"></script> vor </body>.
   Liest nach „Auswerten“ das Ergebnis aus der Seite (#punkte, #details .detail .kopfz) und speichert es in Supabase.
   Auswertung: Lehreransicht/index.html */
(function(){
  if(window.__stSenden)return;window.__stSenden=1;
  var SB_URL='https://ujbeugydrnmgawdubmts.supabase.co';
  var SB_KEY='sb_publishable_GVxSlGG1oK5aZL2A18goWw_eHBh526H';
  var KLASSEN=['V26/1','V26/2','V26/4'];

  var erg=document.getElementById('ergebnis'), ausw=document.getElementById('auswerten');
  if(!erg||!ausw)return;

  var st=document.createElement('style');
  st.textContent='#stsend{margin:18px 0;padding:16px 18px;border:2px solid #13275a;border-radius:14px;background:#f2f5fc;font-family:system-ui,Arial,sans-serif;color:#13275a}'+
  '#stsend h3{margin:0 0 10px;font-size:18px}#stsend .z{margin:8px 0;display:flex;flex-wrap:wrap;gap:8px;align-items:center}'+
  '#stsend select,#stsend input[type=text]{font-size:16px;padding:8px 10px;border:1px solid #9aa6c4;border-radius:8px;min-width:200px}'+
  '#stsend label.r{display:flex;align-items:center;gap:6px;font-size:16px;cursor:pointer;padding:4px 0}'+
  '#stsend button{margin-top:8px;padding:12px 22px;font:700 17px system-ui,Arial,sans-serif;border:0;border-radius:10px;background:#13275a;color:#fff;cursor:pointer}'+
  '#stsend button:disabled{opacity:.55;cursor:default}#stsend .msg{margin-top:10px;font-weight:600}#stsend .ok{color:#1b7a3a}#stsend .err{color:#b3261e}'+
  '#stsend .klein{font-size:13px;color:#475069;margin-top:6px}@media print{#stsend{display:none}}';
  document.head.appendChild(st);

  var box=document.createElement('div');box.id='stsend';
  box.innerHTML='<h3>📨 Ergebnis an deine Lehrerin senden</h3>'+
    '<div class="z"><b>Deine Klasse:</b> <select id="stKlasse"><option value="">– bitte wählen –</option>'+
      KLASSEN.map(function(k){return '<option>'+k+'</option>';}).join('')+'</select></div>'+
    '<label class="r"><input type="radio" name="stArt" value="anonym" checked> anonym senden (ohne Namen)</label>'+
    '<label class="r"><input type="radio" name="stArt" value="name"> mit meinem Namen senden</label>'+
    '<div class="z" id="stNameZeile" style="display:none"><b>Vorname:</b> <input type="text" id="stName" maxlength="40" autocomplete="given-name" placeholder="z. B. Lena"></div>'+
    '<button type="button" id="stBtn">Ergebnis senden</button>'+
    '<div class="msg" id="stMsg" role="status"></div>'+
    '<div class="klein">Gesendet werden nur: Test, Klasse, Punkte und welche Aufgaben richtig oder falsch waren – bei „anonym“ ohne Namen.</div>';
  var det=document.getElementById('details');
  if(det&&det.parentNode===erg)erg.insertBefore(box,det);else erg.appendChild(box);

  var gesendet=false;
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
  function sammle(){
    var punkte=parseFloat(txt(document.getElementById('punkte')).replace(',','.'));
    var m=txt(document.getElementById('punkte')&&document.getElementById('punkte').parentNode).match(/von\s+([\d.,]+)/);
    var max=m?parseFloat(m[1].replace(',','.')):null;
    var mcTexte=document.querySelectorAll('#mc .frage .txt');
    var items=[];
    var ds=document.querySelectorAll('#details .detail');
    for(var i=0;i<ds.length;i++){
      var k=ds[i].querySelector('.kopfz');if(!k)continue;
      var ok=!!k.querySelector('.ok');
      var label=txt(k).replace(/:\s*(richtig|falsch)\s*$/i,'');
      var it={t:label.slice(0,120),ok:ok};
      var mm=label.match(/^Teil 1, Frage (\d+)$/);
      if(mm&&mcTexte[mm[1]-1])it.f=txt(mcTexte[mm[1]-1]).replace(/^\d+\.\s*/,'').slice(0,200);
      items.push(it);
    }
    if(isNaN(punkte))punkte=items.filter(function(x){return x.ok;}).length;
    if(!max)max=items.length||null;
    var datei=decodeURIComponent(location.pathname.split('/').pop()||'').replace(/\.html?$/i,'')||document.title;
    return {test:datei.slice(0,99),titel:document.title.slice(0,150),punkte:punkte,max:max,items:items};
  }
  function meld(t,cls){var m=document.getElementById('stMsg');m.textContent=t;m.className='msg '+(cls||'');}

  document.getElementById('stBtn').addEventListener('click',function(){
    if(gesendet)return;
    var klasse=document.getElementById('stKlasse').value;
    if(!klasse){meld('Bitte wähle zuerst deine Klasse aus.','err');return;}
    var mitName=box.querySelector('input[name=stArt]:checked').value==='name';
    var name=mitName?document.getElementById('stName').value.trim().slice(0,40):null;
    if(mitName&&!name){meld('Bitte gib deinen Vornamen ein – oder wähle „anonym senden“.','err');return;}
    var d=sammle();
    var btn=this;btn.disabled=true;meld('Wird gesendet …');
    try{localStorage.setItem('stKlasse',klasse);}catch(e){}
    fetch(SB_URL+'/rest/v1/selbsttest_ergebnisse',{method:'POST',
      headers:{'apikey':SB_KEY,'Content-Type':'application/json','Prefer':'return=minimal'},
      body:JSON.stringify({test:d.test,klasse:klasse,name:name,punkte:d.punkte,max_punkte:d.max,fragen:{titel:d.titel,items:d.items}})
    }).then(function(r){
      if(!r.ok)throw new Error('HTTP '+r.status);
      gesendet=true;btn.textContent='✓ Gesendet';
      meld('Danke! Dein Ergebnis ist angekommen.','ok');
    }).catch(function(){
      btn.disabled=false;
      meld('Das Senden hat nicht geklappt. Prüfe dein Internet und versuche es noch einmal.','err');
    });
  });
})();
