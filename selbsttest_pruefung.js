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
  var A=D.aufgaben,TEIL=D.teil||4;
  function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
  function mische(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
  function zahl(s){
    s=String(s||'').replace(/[−–]/g,'-').replace(/[€%\s]|euro|stück|kg|eur/gi,'');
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

  /* ---------- Übersetzungen (optional: q.tr = {uk:{situation,f,o:[…],schritte:[…],e}, …}) ---------- */
  var UI={
    h2:{uk:'Частина {t}: Тренування до іспиту',ru:'Часть {t}: Тренировка к экзамену',pt:'Parte {t}: Treino para o exame',es:'Parte {t}: Entrenamiento para el examen',ar:'الجزء {t}: تدريب على الامتحان',vi:'Phần {t}: Luyện thi',tr:'Bölüm {t}: Sınav alıştırması'},
    hin:{uk:'Завдання як на іспиті: уважно прочитай ситуацію. Іноді треба рахувати, читати графіку чи таблицю або впорядкувати кроки. 1 бал за завдання.',ru:'Задания как на экзамене: внимательно прочитай ситуацию. Иногда нужно считать, читать схему или таблицу или упорядочить шаги. 1 балл за задание.',pt:'Tarefas como no exame: lê a situação com atenção. Às vezes tens de calcular, ler um gráfico ou uma tabela ou ordenar passos. 1 ponto por tarefa.',es:'Tareas como en el examen: lee la situación con atención. A veces tienes que calcular, leer un gráfico o una tabla u ordenar pasos. 1 punto por tarea.',ar:'مهام كما في الامتحان: اقرأ الموقف بدقة. أحيانًا عليك أن تحسب أو تقرأ رسمًا أو جدولًا أو ترتّب خطوات. نقطة واحدة لكل مهمة.',vi:'Bài tập giống bài thi: đọc kỹ tình huống. Đôi khi bạn phải tính, đọc sơ đồ hoặc bảng, hoặc sắp xếp các bước. 1 điểm mỗi bài.',tr:'Sınavdaki gibi görevler: durumu dikkatle oku. Bazen hesaplaman, bir grafik ya da tablo okuman veya adımları sıralaman gerekir. Her görev 1 puan.'},
    sit:{uk:'Ситуація',ru:'Ситуация',pt:'Situação',es:'Situación',ar:'الموقف',vi:'Tình huống',tr:'Durum'},
    mehr:{uk:'Познач рівно {n} відповіді.',ru:'Отметь ровно {n} ответа.',pt:'Assinala exatamente {n} respostas.',es:'Marca exactamente {n} respuestas.',ar:'اختر {n} إجابات بالضبط.',vi:'Chọn đúng {n} đáp án.',tr:'Tam olarak {n} cevap işaretle.'},
    reihe:{uk:'Дай кожному кроку номер: 1 = спочатку.',ru:'Дай каждому шагу номер: 1 = сначала.',pt:'Dá um número a cada passo: 1 = primeiro.',es:'Da un número a cada paso: 1 = primero.',ar:'أعطِ كل خطوة رقمًا: 1 = أولًا.',vi:'Đánh số cho mỗi bước: 1 = đầu tiên.',tr:'Her adıma bir numara ver: 1 = ilk.'},
    rech:{uk:'Рахуй на папері або на калькуляторі. Кома дозволена.',ru:'Считай на бумаге или на калькуляторе. Запятая разрешена.',pt:'Calcula num papel ou com a calculadora. Podes usar vírgula.',es:'Calcula en un papel o con la calculadora. Se permite la coma.',ar:'احسب على ورقة أو بالآلة الحاسبة. يمكنك استخدام الفاصلة.',vi:'Tính trên giấy hoặc bằng máy tính. Được dùng dấu phẩy.',tr:'Kâğıtta ya da hesap makinesiyle hesapla. Virgül kullanabilirsin.'}
  };
  function trs(obj,n){ /* obj = {lang:text} → versteckte Übersetzungs-Spans, sichtbar je nach gewählter Sprache */
    if(!obj)return '';var h='';
    for(var l in obj){if(obj[l]==null||obj[l]==='')continue;h+='<span class="pt-tr" lang="'+l+'"'+(l==='ar'?' dir="rtl"':'')+'>'+esc(String(obj[l]).replace('{n}',n||''))+'</span>';}
    return h;
  }
  function feld(q,key,k){var o={};var t=q.tr||{};for(var l in t){var v=t[l][key];if(k!=null&&v)v=v[k];if(v)o[l]=v;}return o;}
  function sprache(){
    if(D.sprache)return D.sprache; /* feste Sprache, z. B. spanische Fassung */
    var b=document.querySelector('button.lb[aria-pressed="true"][data-l],button.sp[aria-pressed="true"][data-l]');
    if(!b&&document.getElementById('langbar')){try{var x=localStorage.getItem('st_lang');return x&&x!=='off'?x:'';}catch(e){return '';}}
    return b?b.getAttribute('data-l'):(document.documentElement.getAttribute('data-lang')||'');
  }
  var hatTr=A.some(function(q){return q.tr;});
  if(hatTr){
    st.textContent+='.pt-tr{display:none;font-weight:normal;font-size:.9em;color:#7a3d00;margin-top:2px}'+
      'html[data-ptl="uk"] .pt-tr[lang="uk"],html[data-ptl="ru"] .pt-tr[lang="ru"],html[data-ptl="pt"] .pt-tr[lang="pt"],html[data-ptl="es"] .pt-tr[lang="es"],'+
      'html[data-ptl="ar"] .pt-tr[lang="ar"],html[data-ptl="vi"] .pt-tr[lang="vi"],html[data-ptl="tr"] .pt-tr[lang="tr"]{display:block}';
    var setL=function(){document.documentElement.setAttribute('data-ptl',sprache());};
    setL();document.addEventListener('click',function(){setTimeout(setL,0);});
  }

  var box=document.getElementById('pruef');
  if(hatTr){
    var hw=box.previousElementSibling,h2=hw&&hw.previousElementSibling;
    if(hw&&/hinweis/.test(hw.className))hw.insertAdjacentHTML('beforeend',trs(UI.hin));
    if(h2&&h2.tagName==='H2')h2.insertAdjacentHTML('beforeend',trs(UI.h2).replace(/\{t\}/g,TEIL));
  }
  function marker(){return '<select class="pt-marker" hidden aria-hidden="true" tabindex="-1"><option value=""></option><option value="1">1</option></select>';}
  A.forEach(function(q,i){
    var d=document.createElement('div');d.className='pa';d.setAttribute('data-st-frage',TEIL+'-'+(i+1));
    var h='<div class="kopf">Aufgabe '+(i+1)+(q.typ==='rechnen'?' · Rechnen':q.typ==='mehr'?' · Mehrfachauswahl':q.typ==='reihe'?' · Reihenfolge':'')+'</div>';
    if(q.situation)h+='<div class="situation"><b>Situation:</b> '+q.situation+trs(feld(q,'situation'))+'</div>';
    if(q.bild)h+='<div class="bild">'+q.bild+'</div>';
    h+='<p class="txt">'+esc(q.f)+trs(feld(q,'f'))+'</p>';
    if(q.typ==='mc'){
      mische(q.o.map(function(o,k){return k;})).forEach(function(k){h+='<label class="opt"><input type="radio" name="pt'+i+'" value="'+k+'"><span>'+esc(q.o[k])+trs(feld(q,'o',k))+'</span></label>';});
    }else if(q.typ==='mehr'){
      mische(q.o.map(function(o,k){return k;})).forEach(function(k){h+='<label class="opt"><input type="checkbox" name="pt'+i+'" value="'+k+'"><span>'+esc(q.o[k])+trs(feld(q,'o',k))+'</span></label>';});
      h+='<div class="hilfe">Kreuze genau '+q.r.length+' Antworten an.'+(hatTr?trs(UI.mehr,q.r.length):'')+'</div>'+marker();
    }else if(q.typ==='rechnen'){
      h+='<div class="rechnen"><span>Ergebnis:</span><input type="text" inputmode="decimal" autocomplete="off" name="pt'+i+'" placeholder="z. B. 12,50"><span>'+esc(q.einheit||'')+'</span></div>'+
        '<div class="hilfe">Rechne auf einem Zettel oder mit dem Taschenrechner. Komma ist erlaubt.'+(hatTr?trs(UI.rech):'')+'</div>'+marker();
    }else if(q.typ==='reihe'){
      var ord=mische(q.schritte.map(function(s,k){return k;}));
      h+='<ol class="reihe">';
      ord.forEach(function(k){
        var o='<option value="">–</option>';for(var n=1;n<=q.schritte.length;n++)o+='<option value="'+n+'">'+n+'</option>';
        h+='<li><select data-pt="'+i+'" data-k="'+k+'">'+o+'</select><span>'+esc(q.schritte[k])+trs(feld(q,'schritte',k))+'</span></li>';
      });
      h+='</ol><div class="hilfe">Gib jedem Schritt eine Nummer: 1 = zuerst.'+(hatTr?trs(UI.reihe):'')+'</div>';
    }
    d.innerHTML=h;box.appendChild(d);
    /* unsichtbare Markierung, damit die Fortschrittsleiste auch Ankreuz- und Rechenaufgaben mitzählt */
    var m=d.querySelector('.pt-marker');
    if(m){
      var upd=function(){var v=q.typ==='mehr'?d.querySelectorAll('input:checked').length>0:!!d.querySelector('input').value.trim();m.value=v?'1':'';};
      d.addEventListener('input',upd,true);d.addEventListener('change',upd,true);
    }
  });

  /* ---------- Punktzahl in Einleitung und Ergebnis anpassen (auch Übersetzungen und später neu geschriebene Texte) ---------- */
  var T=A.length,N=null;
  function vier(x){/* „alle drei Teile“ → vier, auch in den Übersetzungen */
    return x.replace('alle drei Teile','alle vier Teile').replace('الأجزاء الثلاثة','الأجزاء الأربعة').replace('ba phần','bốn phần').replace('üç bölüm','dört bölüm').replace('Üç bölüm','Dört bölüm')
      .replace('tres partes','cuatro partes').replace('três partes','quatro partes').replace('три частини','чотири частини').replace('три части','четыре части');}
  function patch(el){
    if(!el)return;
    if(N===null){var tx=el.textContent||'',mm=tx.match(/(\d+) Punkte/)||tx.match(/von (\d+)/)||tx.match(/de (\d+) puntos/)||tx.match(/(\d+) puntos/);if(mm)N=Number(mm[1]);}
    if(N===null)return;
    var re=new RegExp('(^|[^\\d,.])'+N+'(?![\\d,])','g'),w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,null,false),tn,liste=[];
    while((tn=w.nextNode()))liste.push(tn);
    liste.forEach(function(tn){
      if(tn.parentNode&&tn.parentNode.id==='punkte')return;
      var v=tn.nodeValue.replace(re,function(_,a){return a+(N+T);});if(/drei|ثلاثة|ba phần|bölüm|tres|três|три/.test(v)&&tn.nodeValue!==v||/alle drei Teile/.test(v))v=vier(v);
      if(v!==tn.nodeValue)tn.nodeValue=v;
    });
  }
  function beobachte(el){
    if(!el)return;patch(el);
    var ob=new MutationObserver(function(){ob.disconnect();patch(el);ob.observe(el,{childList:true,subtree:true,characterData:true});});
    ob.observe(el,{childList:true,subtree:true,characterData:true});
  }
  var unterEl=document.querySelector('.unter'),pEl=document.getElementById('punkte');
  /* N zuerst aus dem Ergebnis-Text holen, der ist in allen Tests deutsch */
  if(pEl)patch(pEl.parentNode);
  beobachte(unterEl);beobachte(pEl&&pEl.parentNode);
  var sz=document.querySelector('.schaetz');if(sz){patch(sz);var si=document.getElementById('schaetzung');if(si&&si.max)si.max=Number(si.max)+(si.max==N?T:0);}
  /* Tests mit Sprachleiste (#langbar) übersetzen über das Wörterbuch TRN – dessen Punkt-Texte mitziehen */
  if(N!==null){
    var fix=function(o){if(!o||typeof o!=='object')return o;var re=new RegExp('(^|[^\\d,.])'+N+'(?![\\d,])','g'),neu={};
      Object.keys(o).forEach(function(k){var v=o[k];if(/Punkte/.test(k)&&re.test(k)){re.lastIndex=0;
        var k2=k.replace(re,function(_,a){return a+(N+T);}).replace('alle drei Teile','alle vier Teile');
        var drei=k2!==k&&k.indexOf('alle drei Teile')>=0;
        neu[k2]=Array.isArray(v)?v.map(function(x){x=String(x).replace(re,function(_,a){return a+(N+T);});
          if(drei)x=vier(x);return x;}):v;}re.lastIndex=0;neu[k]=neu[k]||v;});
      return neu;};
    try{Object.defineProperty(window,'TRN',{configurable:true,get:function(){return this.__ptTRN;},set:function(v){this.__ptTRN=fix(v);}});}catch(e){}
  }

  function auswerten(){
    var punkte=0,det=[],l=sprache(),t;
    A.forEach(function(q,i){
      var d=box.children[i],ok=false,loes='',erkl=q.e||'';t=(q.tr&&q.tr[l])||null;
      if(q.typ==='mc'){
        var s=d.querySelector('input:checked');ok=!!s&&Number(s.value)===q.r;loes=q.o[q.r]+(t&&t.o?' ('+t.o[q.r]+')':'');
      }else if(q.typ==='mehr'){
        var c=[].map.call(d.querySelectorAll('input:checked'),function(x){return Number(x.value);}).sort();
        var r=q.r.slice().sort();ok=c.length===r.length&&c.every(function(x,k){return x===r[k];});
        loes=r.map(function(k){return q.o[k]+(t&&t.o?' ('+t.o[k]+')':'');}).join(' + ');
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
      if(t&&t.e)erkl+=(erkl?' ':'')+'('+t.e+')';
      if(q.tipp)erkl+=(erkl?' ':'')+'Prüfungstipp: '+q.tipp;
      d.style.borderLeftColor=ok?'#2E6B45':'#C00000';
      if(ok)punkte++;
      /* Felder für beide Bauarten der Ergebnisliste (t/loesung bzw. teil/kind/label/de) */
      det.push({t:'Teil '+TEIL+', Aufgabe '+(i+1),ok:ok,loesung:loes,erkl:erkl,frage:q.f,teil:TEIL,kind:'z',label:'Aufgabe '+(i+1),de:loes});
    });
    return {punkte:punkte,det:det};
  }
  window.__pt={total:T,auswerten:auswerten};
})();
