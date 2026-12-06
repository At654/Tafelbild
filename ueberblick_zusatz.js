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

/* ---------- Teaser & Foto (Daten in ueberblick_teaser/LFx.js als window.UB_T) ----------
   Sprachreihenfolge in den Daten: de, es, pt, ru, ti, vi, ar, tr */
(function(){
  var ORD=['de','es','pt','ru','ti','vi','ar','tr'];
  var X={
    neu:["Neugierig?","¿Curiosidad?","Curioso?","Интересно?","ሃንቀውታ ኣለካ?","Tò mò không?","هل أنت فضولي؟","Merak ettin mi?"],
    fr:["3 Fragen – am Ende kannst du sie beantworten","3 preguntas: al final sabrás responderlas","3 perguntas – no fim vais saber responder","3 вопроса – в конце ты сможешь на них ответить","3 ሕቶታት – ኣብ መወዳእታ ክትምልሶም ኢኻ","3 câu hỏi – cuối cùng bạn sẽ trả lời được","3 أسئلة – في النهاية ستستطيع الإجابة عنها","3 soru – sonunda cevaplayabileceksin"]
  };
  function cur(){return (typeof lang!=='undefined')?lang:'de';}
  window.UB_TT=function(a){
    if(!a)return '';var c=cur(),i=ORD.indexOf(c);
    var h='<span class="de">'+a[0]+'</span>';
    if(c!=='de'&&i>0&&a[i])h+='<span class="tr"'+(c==='ar'?' dir="rtl"':'')+'>'+a[i]+'</span>';
    return h;
  };
  window.UB_X=function(k){return UB_TT(X[k]);};
  window.UB_ICON=function(n){var t=window.UB_T&&UB_T.m&&UB_T.m[n];return t?t[0]:'';};
  window.UB_TEASE=function(n){var t=window.UB_T&&UB_T.m&&UB_T.m[n];return t?UB_TT(t[1]):'';};
  /* Startfolie mit Foto */
  window.UB_HERO=function(o){
    var T=window.UB_T||{};
    return '<div class="hero"><div class="herobg" style="background-image:url(\''+(T.foto||'')+'\')"></div><div class="heroshade"></div>'+
      '<div class="herotx"><span class="tag">'+o.tag+'</span><h1>'+o.lf+'</h1><h2>'+o.name+'</h2><p class="sub">'+o.desc+'</p>'+
      '<p class="heromods">'+o.icon+' '+o.mods+'</p></div>'+(T.credit?'<div class="herocr">'+T.credit+'</div>':'')+'</div>';
  };
  /* Folie mit 3 Leitfragen */
  window.UB_FRAGEN=function(tag){
    var T=window.UB_T;if(!T||!T.q)return '';
    return '<span class="tag">'+tag+' · '+UB_X('neu')+'</span><h2 class="fqh">'+UB_X('fr')+'</h2><div class="fq">'+
      T.q.map(function(q,i){return '<div class="card fqc" style="animation-delay:'+(.4+i*.9)+'s"><div class="fqn">'+(i+1)+'</div><div class="fqt">❓ '+UB_TT(q)+'</div></div>';}).join('')+'</div>';
  };
  var st=document.createElement('style');
  st.textContent=
   '.slide:has(.hero){padding:0}'+
   '.hero{position:relative;flex:1;display:flex;align-items:flex-end;overflow:hidden;min-height:100%}'+
   '.herobg{position:absolute;inset:-4%;background-size:cover;background-position:center;animation:kb 22s ease-out both}'+
   '@keyframes kb{from{transform:scale(1.12)}to{transform:scale(1)}}'+
   '.heroshade{position:absolute;inset:0;background:linear-gradient(90deg,rgba(15,27,45,.94) 0%,rgba(15,27,45,.78) 45%,rgba(15,27,45,.15) 100%)}'+
   '.herotx{position:relative;padding:4.5% 6% 11%;max-width:72%}'+
   '.herotx h1{font-size:4.4em;text-shadow:0 .1em .4em rgba(0,0,0,.5)}.herotx h1 .tr{font-size:.5em}.herotx h2 .tr{font-size:.7em}.herotx h2{margin-top:.25em;font-size:3em;color:#ffd166}'+
   '.herotx .sub{font-size:1.75em}.heromods{display:inline-block;margin-top:.8em;background:#ffb703;color:#13233b;font-weight:800;font-size:1.8em;border-radius:2em;padding:.2em .9em}'+
   '.herocr{position:absolute;right:1.5%;bottom:8.5%;font-size:1em;opacity:.7}'+
   '.fqh{font-size:3em}.fq{display:grid;grid-template-columns:repeat(3,1fr);gap:2.5%;flex:1;align-items:stretch}'+
   '.fqc{justify-content:center;align-items:flex-start;background:linear-gradient(160deg,rgba(255,183,3,.22),rgba(255,255,255,.06));border-color:rgba(255,183,3,.5)}'+
   '.fqn{font-size:5em;font-weight:800;color:#ffb703;line-height:1}.fqt{font-size:2.3em;font-weight:800;line-height:1.2;margin-top:.3em}.fqt .tr{font-size:.75em}'+
   '.grid:has(.tcard){align-content:stretch!important}.tcard{padding:.7em 1.1em}.tcard .thead{display:flex;align-items:center;gap:.4em}.tcard .tic{font-size:2.5em;line-height:1}.tcard .tt{margin:.05em 0 .2em}.tcard .tt .tr{font-size:.7em}'+
   '.tcard .teaser{margin-top:auto;font-size:1.4em;font-style:italic;color:#ffd166;line-height:1.25;border-top:.1em dashed rgba(255,255,255,.25);padding-top:.4em}'+
   '.tcard .teaser .tr{font-size:.88em;color:#fff;opacity:.9;font-style:normal}'+
   '#start.ubfoto{background-size:cover;background-position:center}'+
   'body.mobile .hero{min-height:60vh}body.mobile .fq{grid-template-columns:1fr}';
  document.head.appendChild(st);
  function ready(f){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',f);else f();}
  ready(function(){
    var s=document.getElementById('start'),T=window.UB_T;
    if(s&&T&&T.foto){s.classList.add('ubfoto');s.style.backgroundImage='linear-gradient(135deg,rgba(19,35,59,.82),rgba(29,78,137,.55)),url(\''+T.foto+'\')';}
  });
})();
