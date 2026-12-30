/* Sprachnachrichten für den privaten Spieleabend: aufnehmen (höchstens 20 s) und an den Chat übergeben. */
(function(){
"use strict";
const MAX_S=20,MAX_BYTES=300000;
const knopf=document.getElementById('mikro'),weg=document.getElementById('mikroWeg'),info=document.getElementById('mikroInfo');
let rec=null,strom=null,takt=null,start=0,verworfen=false,wartet=false;
const sag=t=>{info.textContent=t;info.hidden=!t;};
if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||!window.MediaRecorder){knopf.hidden=true;return;}
/* MP4 zuerst: das spielen auch iPhones ab */
const art=['audio/mp4;codecs=mp4a.40.2','audio/mp4','audio/webm;codecs=opus','audio/webm','audio/ogg'].find(a=>MediaRecorder.isTypeSupported(a));
function aufraeumen(){clearInterval(takt);if(strom)strom.getTracks().forEach(t=>t.stop());strom=null;rec=null;knopf.textContent='🎤';knopf.setAttribute('aria-label','Sprachnachricht aufnehmen');weg.hidden=true;}
function stopp(behalten){verworfen=!behalten;if(rec&&rec.state!=='inactive')rec.stop();else aufraeumen();}
async function los(){
  if(wartet)return;wartet=true;sag('');
  try{strom=await navigator.mediaDevices.getUserMedia({audio:true});}
  catch(e){wartet=false;sag('Kein Mikrofon. Bitte erlauben oder den Link in Safari bzw. Chrome öffnen.');return;}
  wartet=false;
  const teile=[];
  try{rec=new MediaRecorder(strom,Object.assign({audioBitsPerSecond:24000},art?{mimeType:art}:{}));}
  catch(e){aufraeumen();sag('Aufnehmen geht in diesem Browser nicht.');return;}
  verworfen=false;
  rec.ondataavailable=e=>{if(e.data.size)teile.push(e.data);};
  rec.onstop=()=>{
    const typ=(rec&&rec.mimeType)||art||'audio/webm',s=Math.max(1,Math.round((Date.now()-start)/1000));
    const blob=new Blob(teile,{type:typ});aufraeumen();
    if(verworfen){sag('');return;}
    if(!blob.size){sag('Nichts aufgenommen.');return;}
    if(blob.size>MAX_BYTES){sag('Zu groß zum Senden. Bitte kürzer sprechen.');return;}
    const l=new FileReader();
    l.onload=()=>sag(window.EbbeChat.sprache(typ,String(l.result).split(',').pop(),Math.min(s,MAX_S))?'':'Nicht gesendet – keine Verbindung.');
    l.readAsDataURL(blob);
  };
  rec.start();start=Date.now();weg.hidden=false;knopf.textContent='➤';knopf.setAttribute('aria-label','Sprachnachricht senden');
  const zeit=()=>{const s=Math.floor((Date.now()-start)/1000);sag('🔴 Aufnahme '+s+' / '+MAX_S+' s');if(s>=MAX_S)stopp(true);};
  zeit();takt=setInterval(zeit,500);
}
knopf.onclick=()=>{if(rec)stopp(true);else los();};
weg.onclick=()=>stopp(false);
/* Chat zu: laufende Aufnahme verwerfen, Mikrofon aus */
document.getElementById('chatZu').addEventListener('click',()=>{if(rec)stopp(false);});
window.addEventListener('pagehide',()=>{if(rec)stopp(false);});
})();
