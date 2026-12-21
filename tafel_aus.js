/* Blendet eigene Tafel-Modus-Knöpfe aus, wenn der Schalter "Tafel-Modus anzeigen" (Übersicht / Stundenplan) aus ist.
   Gleicher Schalter wie bei tafel_zoom.js: localStorage 'tafelleiste:aus'='1'. Im <head> einbinden. */
(function(){
  try{
    if(localStorage.getItem('tafelleiste:aus')!=='1')return;
    /* gespeicherte Vergrößerung / Tafel-Modus zurücksetzen, sonst bliebe die Seite ohne Knöpfe groß */
    Object.keys(localStorage).forEach(function(k){if(k.indexOf('tafelansicht')===0||k==='nsp:tafel')localStorage.removeItem(k);});
  }catch(e){return;}
  var css=document.createElement('style');
  css.textContent='#tzTafel,#tzMinus,#tzWert,#tzPlus,#tzVoll,#tzAa,#tzGruppe,#tzEcke,#tafelBtn,.tafelbar,[data-zoom="tafel"],.zoom #zt{display:none!important}'+
    /* Leisten, die nur aus diesen Knöpfen bestehen (LF1-Lernsituationen behalten ihren VI-Knopf) */
    '#tzLeiste:not(:has(#tzVi)){display:none!important}';
  document.head.appendChild(css);
})();
