/* Größensteuerung + Tafel-Modus für die Intros (Vollbild-Präsentationen, LF 3 und LF 5).
   Nach Skill "tafel-groessensteuerung": Schrift über --z skalieren (90–130 %), nicht die ganze Seite zoomen. */
(function(){
  var STUFEN=[90,100,110,120,130], root=document.documentElement, leiste=document.getElementById('leiste');
  var KEY='tafelansicht:'+document.title, KEY_AUF='tafelleiste:intro';
  var st={z:100,t:false}, auf=true;
  try{var s=JSON.parse(localStorage.getItem(KEY));if(s&&STUFEN.indexOf(s.z)>=0)st={z:s.z,t:!!s.t};auf=localStorage.getItem(KEY_AUF)!=='0';}catch(e){}
  function knopf(id,text,name){var b=document.createElement('button');b.type='button';b.id=id;b.textContent=text;b.setAttribute('aria-label',name);return b;}
  var gruppe=document.createElement('span');gruppe.id='tzGruppe';
  var minus=knopf('tzMinus','A−','Kleiner'), wert=document.createElement('span'), plus=knopf('tzPlus','A+','Größer');
  wert.id='tzWert';gruppe.append(minus,wert,plus);
  var schalter=knopf('tzAa','Aa','Größensteuerung ein- oder ausblenden'), tafel=knopf('tzTafel','Tafel-Modus','Tafel-Modus');
  leiste.prepend(gruppe,schalter,tafel);
  function zeigen(){
    root.style.setProperty('--z',st.z/100);root.classList.toggle('tafel',st.t);
    wert.textContent=st.z+' %';minus.disabled=st.z<=STUFEN[0];plus.disabled=st.z>=STUFEN[STUFEN.length-1];
    gruppe.hidden=!auf;schalter.setAttribute('aria-pressed',auf);
    tafel.setAttribute('aria-pressed',st.t);tafel.textContent=st.t?'Tafel-Modus beenden':'Tafel-Modus';
    try{localStorage.setItem(KEY,JSON.stringify(st));localStorage.setItem(KEY_AUF,auf?'1':'0');}catch(e){}
    messen();
  }
  function messen(){if(leiste.offsetHeight)root.style.setProperty('--lh',leiste.offsetHeight+'px');}
  function stufe(d){var i=STUFEN.indexOf(st.z)+d;if(i>=0&&i<STUFEN.length){st.z=STUFEN[i];zeigen();}}
  minus.onclick=function(){stufe(-1)};plus.onclick=function(){stufe(1)};
  schalter.onclick=function(){auf=!auf;zeigen()};
  tafel.onclick=function(){st.t=!st.t;st.z=st.t?120:100;zeigen();};
  /* Leiste ganz ausblenden: unten rechts bleibt nur ein blasser Punkt zum Zurückholen (Taste L geht auch) */
  var weg=knopf('tzWeg','⬇ Leiste','Leiste ausblenden'), da=knopf('tzDa','⬆','Leiste einblenden');
  da.hidden=true;leiste.append(weg);document.body.append(da);
  function leisteZeigen(an){leiste.classList.toggle('weg',!an);da.hidden=an;root.style.setProperty('--lh',an?(leiste.offsetHeight||50)+'px':'0px');}
  weg.onclick=function(){leisteZeigen(false)};da.onclick=function(){leisteZeigen(true)};
  addEventListener('keydown',function(e){if(e.key==='l'||e.key==='L')leisteZeigen(leiste.classList.contains('weg'));});
  /* "Neu" führt zur Startseite: dort keinen Punkt zeigen */
  var zurStart=document.getElementById('neu')||document.getElementById('zurueck');zurStart.addEventListener('click',function(){leisteZeigen(true)});
  var voll=document.getElementById('voll'), an=root.requestFullscreen||root.webkitRequestFullscreen;
  if(!an)voll.hidden=true;
  voll.onclick=function(){
    if(document.fullscreenElement||document.webkitFullscreenElement)(document.exitFullscreen||document.webkitExitFullscreen).call(document);
    else an.call(root);
  };
  /* iPad: Ton auch bei stumm geschaltetem Gerät (Safari ab 16.4) */
  try{if(navigator.audioSession)navigator.audioSession.type='playback';}catch(e){}
  new ResizeObserver(messen).observe(leiste);
  zeigen();
})();
