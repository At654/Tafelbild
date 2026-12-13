/* Selbsttest-Auswertung: zeigt unter jeder Aufgabe die ganze Frage mit der eigenen Antwort (richtig = grün, falsch = rot).
   Einbinden mit <script src="selbsttest_review.js"></script> vor selbsttest_senden.js.
   Liest die (versteckte) Testseite und die Ergebnisliste #details .detail; ändert nichts am Test selbst. */
(function(){
  if(window.__stReview)return;window.__stReview=1;
  var det=document.getElementById('details');
  if(!det||!document.getElementById('mc'))return;
  var st=document.createElement('style');
  st.textContent='.stq{margin:8px 0 4px;padding:10px 12px;border-radius:8px;border:2px solid;font-family:system-ui,Arial,sans-serif;font-size:15px;line-height:1.45}'+
  '.stq.ok{border-color:#2e7d32;background:#eaf6ec}.stq.nein{border-color:#c62828;background:#fdecea}'+
  '.stq .tl,.stq .sttr,.stq .pt-tr{display:block;font-size:.85em;color:#7a3d00}.stq .nr{font-weight:700;margin-right:4px}'+
  '.stq .o{display:block;padding:3px 6px;margin:2px 0;border-radius:6px}.stq .o.mein.ok{background:#c8e6c9;font-weight:700}'+
  '.stq .o.mein.nein{background:#ffcdd2;font-weight:700;text-decoration:line-through}.stq .o.richtig{outline:2px solid #2e7d32}'+
  '.stq .o .m{display:inline-block;width:1.4em;font-weight:700}.stq .a{display:inline-block;padding:1px 8px;border-radius:6px;font-weight:700;margin:0 2px}'+
  '.stq .a.ok{background:#c8e6c9;color:#1b5e20}.stq .a.nein{background:#ffcdd2;color:#b71c1c}.stq .a.leer{background:#eee;color:#555}'+
  '.stq table{border-collapse:collapse}.stq td{padding:2px 6px}.stq .kopf,.stq .situation{margin:2px 0}.stq .bild{max-width:100%;overflow:auto}'+
  '@media print{.stq{break-inside:avoid}}';
  document.head.appendChild(st);

  function txt(el){return (el.textContent||'').replace(/\s+/g,' ').trim();}
  /* Text ohne Übersetzungsspans und Nummern, aber mit Übersetzung getrennt */
  function ownText(el){var c=el.cloneNode(true),w=c.querySelectorAll('.tl,.tr,.trl,.sttr,.pt-tr,.nr,input,select');for(var i=0;i<w.length;i++)w[i].parentNode.removeChild(w[i]);return txt(c);}
  function mark(ok){return ok?'✓':'✗';}
  /* Formularelemente der Kopie durch feste Anzeige ersetzen (Stand aus dem Original) */
  function freeze(orig,clone,ok,loes){
    var oc=orig.querySelectorAll('input,select'),cc=clone.querySelectorAll('input,select');
    for(var i=0;i<cc.length;i++){
      var o=oc[i],c=cc[i],rep;
      if(c.tagName==='SELECT'){
        var t=o.selectedIndex>0?o.options[o.selectedIndex].text:'–';
        rep=document.createElement('span');rep.className='a '+(o.selectedIndex>0?(ok===null?'':(ok?'ok':'nein')):'leer');rep.textContent=t;
      }else if(c.type==='radio'||c.type==='checkbox'){
        var lab=c.closest('label'),mein=o.checked;
        var richtig=!mein&&loes&&lab&&loes.indexOf(ownText(lab))>=0&&ownText(lab).length>0;
        if(mein&&loes&&lab&&loes.indexOf(ownText(lab))>=0)richtig=true;
        if(lab){lab.className='o'+(mein?' mein '+(ok?'ok':'nein'):'')+(richtig&&!ok?' richtig':'');}
        rep=document.createElement('span');rep.className='m';rep.textContent=mein?(ok?'✓':'✗'):(richtig&&!ok?'✓':'○');
        if(lab){c.parentNode.replaceChild(rep,c);continue;}
      }else{
        rep=document.createElement('span');rep.className='a '+(o.value.trim()?(ok?'ok':'nein'):'leer');rep.textContent=o.value.trim()||'–';
      }
      c.parentNode.replaceChild(rep,c);
    }
    var all=clone.querySelectorAll('[id],[name]');for(var k=0;k<all.length;k++){all[k].removeAttribute('id');all[k].removeAttribute('name');}
  }
  function baue(){
    var mcs=document.querySelectorAll('#mc .frage'),zs=document.querySelectorAll('#zuord tr'),ls=document.querySelectorAll('#luecken select'),ps=document.querySelectorAll('[data-st-frage]');
    var ds=det.querySelectorAll('.detail');
    for(var i=0;i<ds.length;i++){
      var d=ds[i];if(d.querySelector('.stq'))continue;
      var kz=d.querySelector('.kopfz');if(!kz)continue;
      var ok=!!kz.querySelector('.ok');
      var lo=d.querySelector('.loesung'),loes=lo?(lo.textContent||'').replace(/\s+/g,' '):'';
      var q=document.createElement('div');q.className='stq '+(ok?'ok':'nein');
      var j=i,src=null,clone=null;
      if(j<mcs.length)src=mcs[j];
      else if((j-=mcs.length)<zs.length){
        src=zs[j];clone=src.cloneNode(true);
      }else if((j-=zs.length)<ls.length){
        var l=document.getElementById('luecken');clone=l.cloneNode(true);
        var os=l.querySelectorAll('select'),cs=clone.querySelectorAll('select');
        for(var k=0;k<cs.length;k++){
          var t=os[k].selectedIndex>0?os[k].options[os[k].selectedIndex].text:'–';
          var sp=document.createElement('span');sp.className='a '+(k===j?(ok?'ok':'nein'):(t==='–'?'leer':''));
          sp.style.cssText=k===j?'':'background:#fff;border:1px dashed #999;font-weight:400';sp.textContent=t;cs[k].parentNode.replaceChild(sp,cs[k]);
        }
        clone.removeAttribute('id');q.appendChild(clone);d.insertBefore(q,lo||null);continue;
      }else if((j-=ls.length)<ps.length)src=ps[j];
      if(!src)continue;
      if(!clone)clone=src.cloneNode(true);
      freeze(src,clone,ok,loes);
      if(clone.tagName==='TR'){var tb=document.createElement('table');var tbd=document.createElement('tbody');tbd.appendChild(clone);tb.appendChild(tbd);q.appendChild(tb);}
      else q.appendChild(clone);
      var pre=clone.querySelector&&clone.querySelector('.kopf');if(pre&&pre.parentNode)pre.parentNode.removeChild(pre);
      d.insertBefore(q,lo||null);
    }
  }
  new MutationObserver(function(){baue();}).observe(det,{childList:true});
  baue();
})();
