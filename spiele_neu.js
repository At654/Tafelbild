/* Spiele erkennen – für die Übersicht (neue Spiele 7 Tage grün) und „Unser Plan für heute“ (Spiele immer grün).
   Das Datum, an dem eine Datei neu dazukam, steht in s/neu.js (wird bei jedem Push auf main automatisch geschrieben). */
(function(){
var APPS=/(Karteikasten|Satzbaukasten|Stopp-Szene|QR-Rallye|Lerntandem|Karten-Scan|Klingel-Alarm|_Snacks)[^\/]*\.html$|^materials\/(neue-spiele|klassenspiele)\//i;
function pfad(u){var p=String(u||'').split(/[?#]/)[0];try{p=decodeURIComponent(p);}catch(e){}return p.replace(/^https?:\/\/[^\/]+\/Tafelbild\//i,'').replace(/^(\.\.?\/)+/,'');}
window.spielPfad=pfad;
window.istSpiel=function(u,cat){return cat==='lernspiel'||APPS.test(pfad(u));};
window.spielIstNeu=function(u,cat){var t=(window.SNEU||{})[pfad(u)];return !!t&&window.istSpiel(u,cat)&&Date.now()/1000-t<7*86400;};
})();
