/* Begleitkarten: nur ein Kapitel anzeigen – ohne die Datei zu zerteilen.
   ?kap=k5-2          zeigt nur dieses Kapitel (mit Sprachleiste)
   ?kap=k5-2&embed=1  Einbettung im Tagesplan: keine Leiste, Höhe wird per postMessage an die Elternseite gemeldet
   &lang=vi|ar|tr|…   Sprache vorwählen (Übersetzung unter jedem Satz) */
(function(){
 var q=new URLSearchParams(location.search),kap=q.get('kap');
 if(!kap||!/^k\d+-\d+$/.test(kap))return;
 var emb=q.get('embed')==='1',blatt=document.querySelector('.blatt'),sec=document.getElementById(kap);
 if(!blatt||!sec)return;
 var st=document.createElement('style');
 st.textContent='.blatt>*{display:none!important}.blatt>#'+kap+'{display:block!important;margin-top:0;border-top:0;padding-top:0}'+
  (emb?'':'.blatt>.leiste{display:block!important}')+
  '.blatt{padding-bottom:20px}.oben{display:none}'+
  (emb?'body{font-size:clamp(18px,1.9vw,26px)}.blatt{max-width:1200px;padding:0 8px 8px}':'');
 document.head.appendChild(st);
 var lang=q.get('lang'),b;
 if(lang&&lang!=='de'){
  b=document.querySelector('[data-setlang="'+lang+'"]');
  if(b){b.click();b=document.querySelector('[data-setmode="inline"]');if(b)b.click();}
 }
 if(emb&&window.parent!==window){
  var send=function(){parent.postMessage({bkHoehe:Math.ceil(sec.getBoundingClientRect().height+24),kap:kap},'*');};
  window.addEventListener('load',send);window.addEventListener('resize',send);
  if(window.ResizeObserver)new ResizeObserver(send).observe(sec);
  document.addEventListener('click',function(){setTimeout(send,50);});
  send();
 }
})();
