/* Zusatz für die Lernfeld-Überblicke (LFx_Ueberblick_V26-1/-2.html):
   - UB_URL(datei) / UB_QR(url): QR-Code des richtigen Links (aus der geöffneten Adresse, sonst GitHub-Pages-Adresse)
   - Sprachknöpfe (Flagge + Sprache) auf dem Startbild, in der Leiste am Smartboard und oben am Handy
   - QR-Code mit Link auf dem Startbild (Smartboard), damit die Schüler den Überblick am Handy in ihrer Sprache öffnen
   Voraussetzung: uebersicht_qr.js (QRLib) ist vorher geladen; die Seite hat #start, #langBox, #lang, LANGS, setLang. */
(function(){
  var BASE='https://templin-unterricht.github.io/templin-unterricht/';
  window.UB_URL=function(datei){var u=String(location.href).split('#')[0].split('?')[0];return /^https?:/i.test(u)?u:BASE+datei;};
  window.UB_QR=function(url){
    try{var q=new QRLib.QRCode(-1,QRLib.ECL.M);q.addData(url);q.make();var n=q.getModuleCount(),d='';
      for(var r=0;r<n;r++)for(var c=0;c<n;c++)if(q.isDark(r,c))d+='M'+(c+2)+' '+(r+2)+'h1v1h-1z';
      return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+(n+4)+' '+(n+4)+'" shape-rendering="crispEdges" role="img" aria-label="QR-Code"><rect width="100%" height="100%" fill="#fff"/><path d="'+d+'" fill="#13233b"/></svg>';
    }catch(e){return '';}
  };
  function ready(f){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',f);else f();}
  ready(function(){
    if(typeof LANGS==='undefined'||!document.getElementById('langBox'))return;
    var st=document.createElement('style');
    st.textContent='.ubchips{display:flex;flex-wrap:wrap;gap:.4em;justify-content:center;align-items:center}'+
      '.ubchips button{font:inherit;font-weight:700;border:0;border-radius:.7em;background:rgba(255,255,255,.18);color:#fff;cursor:pointer;padding:.15em .6em;white-space:nowrap}'+
      '.ubchips button.on{background:#ffb703;color:#13233b}'+
      '#bar .ubchips button.on{background:#ffb703;color:#13233b}#bar .ubchips button{font-size:1.25em;padding:.1em .45em}#bar .ubchips{flex-wrap:nowrap;gap:.25em}'+
      '#start .ubchips{margin:.2em 0 0}#start .ubchips button{font-size:2.1em;padding:.2em .8em}'+
      '#start .ubqr{display:flex;align-items:center;gap:1.2em;background:rgba(255,255,255,.1);border-radius:1.2em;padding:.7em 1.2em;margin:.3em 0}'+
      '#start .ubqr svg{width:9em;height:9em;border-radius:.4em;background:#fff;flex:none}'+
      '#start .ubqr div{font-size:1.5em;text-align:left;max-width:15em;line-height:1.3}#start .ubqr small{display:block;font-size:.6em;opacity:.8;word-break:break-all;margin-top:.3em}'+
      'body.mobile #bar .ubchips{flex-wrap:wrap;max-width:100%;justify-content:center;padding:0 2%;gap:1vw}body.mobile #bar .ubchips button{font-size:2.3em;padding:.15em .55em}'+
      'body.mobile #bar{height:auto!important;min-height:11vw;padding:1.2vw 0}body.mobile #deck{padding-top:30vw!important}';
    document.head.appendChild(st);
    var all=[{c:'de',n:'🇩🇪 Deutsch'}].concat(LANGS.map(function(l){return{c:l.c,n:l.n};}));
    function chips(){
      var d=document.createElement('div');d.className='ubchips';d.setAttribute('role','group');d.setAttribute('aria-label','Sprache / Language');
      all.forEach(function(l){var b=document.createElement('button');b.type='button';b.textContent=l.n;b.dataset.c=l.c;b.lang=l.c;
        b.onclick=function(){var s=document.getElementById('lang');s.value=l.c;s.dispatchEvent(new Event('change'));mark();};d.appendChild(b);});
      return d;
    }
    function mark(){var cur=(typeof lang!=='undefined')?lang:'de';[].forEach.call(document.querySelectorAll('.ubchips button'),function(b){b.classList.toggle('on',b.dataset.c===cur);});}
    var box=document.getElementById('langBox'),sel=document.getElementById('lang');
    if(sel)sel.style.display='none';
    box.appendChild(chips());
    var start=document.getElementById('start');
    if(start){
      var go=document.getElementById('go');
      var file=(location.pathname.split('/').pop()||'')||'index.html';
      var url=UB_URL(file);
      var q=UB_QR(url);
      if(q){var w=document.createElement('div');w.className='ubqr';w.innerHTML=q+'<div>📱 QR-Code scannen<br>→ Überblick am Handy<br>→ Sprache wählen<small></small></div>';w.querySelector('small').textContent=url;
        start.insertBefore(w,go);}
      start.insertBefore(chips(),go);
    }
    var o=window.setLang;
    if(typeof o==='function'){window.setLang=function(c,k){o(c,k);mark();};}
    mark();
  });
})();
