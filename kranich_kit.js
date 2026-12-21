/* Gemeinsame Helfer der LF2-Lern-Apps: Sprachen, Vorlesen, DOM, Speicher, QR-Code, Live-Verbindung (MQTT) */
(function(){'use strict';
const LANGS={de:'Deutsch',vi:'Tiếng Việt',ar:'العربية',es:'Español',pt:'Português',uk:'Українська',tr:'Türkçe'};
const params=new URLSearchParams(location.search);
function store(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v));}catch(e){return null;}}
let lang=params.get('lang')||store('kk-lang')||'de';if(!LANGS[lang])lang='de';
function el(tag,attr,...kids){const e=document.createElement(tag);
  for(const k in attr||{}){const v=attr[k];if(v===null||v===undefined||v===false)continue;
    if(k.startsWith('on'))e[k]=v;else if(k==='class')e.className=v;else e.setAttribute(k,v===true?'':v);}
  for(const c of kids.flat())if(c!==null&&c!==undefined&&c!==false)e.append(c);return e;}
/* Übersetzung eines Textes {de,vi,ar,…}; es/pt/uk/tr stehen zum Teil in LF2_Snacks_Daten.js */
function tx(o){if(lang==='de'||!o)return '';return o[lang]||((window.SNACK&&SNACK.T[lang]||{})[o.de])||'';}
/* Übersetzungszeile (leer bei Deutsch) */
function sub(o){const t=tx(o);return t?el('span',{class:'sub',lang,dir:lang==='ar'?'rtl':'ltr'},t):null;}
/* kurze Anweisungen: "de¦vi¦ar¦es¦pt¦uk¦tr" */
function ui(s){const a=s.split('¦');return {de:a[0],vi:a[1],ar:a[2],es:a[3],pt:a[4],uk:a[5],tr:a[6]};}
function both(s,tag){const o=ui(s);return el(tag||'div',null,o.de,sub(o));}
/* Vorlesen: fertige Aufnahme der Stimme „Thorsten“ (snacks_audio.js), sonst die Stimme des Geräts */
const player=new Audio();
function stop(){player.pause();if(window.speechSynthesis)speechSynthesis.cancel();}
function say(text){stop();const k=(window.SNACK_AUDIO||{})[text];
  if(k){player.src='audio/snacks/'+k+'.mp3';player.play().catch(e=>{if(e.name!=='AbortError')speak(text);});}else speak(text);}
function speak(text){if(!window.speechSynthesis)return;const u=new SpeechSynthesisUtterance(text);u.lang='de-DE';u.rate=.88;speechSynthesis.speak(u);}
function sayBtn(text){return el('button',{class:'say',type:'button','aria-label':'Vorlesen',title:'Vorlesen',onclick:e=>{e.stopPropagation();say(text);}},'🔊');}
/* Sprachwahl in den Seitenkopf setzen; onChange zeichnet neu */
function langSelect(onChange){const s=el('select',{'aria-label':'Sprache',onchange:()=>{lang=s.value;store('kk-lang',lang);onChange();}},
  Object.entries(LANGS).map(([k,v])=>el('option',{value:k},v)));s.value=lang;document.querySelector('header').append(s);}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}return a;}
function rnd(n,abc){abc=abc||'abcdefghijkmnpqrstuvwxyz23456789';const r=crypto.getRandomValues(new Uint8Array(n));return [...r].map(x=>abc[x%abc.length]).join('');}
function clean(s,max){return String(s==null?'':s).replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e]/g,' ').trim().slice(0,max);}
/* Adresse dieser Seite mit Parametern (für QR-Codes) */
function url(q){const extra=(params.get('broker')?'&broker='+encodeURIComponent(params.get('broker')):'')+(params.get('bc')?'&bc=1':'');return location.href.split(/[?#]/)[0]+'?'+q+extra;}
function qr(text,size){const c=el('canvas',{width:size||600,height:size||600,style:'width:100%;max-width:'+(size||600)+'px;height:auto'});
  const x=c.getContext('2d'),q=new QRLib.QRCode(-1,QRLib.ECL.M);q.addData(text);q.make();
  const n=q.getModuleCount(),cell=Math.floor(c.width/(n+4)),off=Math.floor((c.width-cell*n)/2);
  x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.fillStyle='#000';
  for(let r=0;r<n;r++)for(let k=0;k<n;k++)if(q.isDark(r,k))x.fillRect(off+k*cell,off+r*cell,cell,cell);return c;}

/* ---------- Kleiner MQTT-3.1.1-Client über WebSocket (wie in den anderen Live-Spielen) ---------- */
const TE=new TextEncoder(),TD=new TextDecoder();
const mqStr=s=>{const b=TE.encode(s);return [b.length>>8,b.length&255,...b];};
function mqPacket(h,body){const len=[];let n=body.length;do{let d=n%128;n=Math.floor(n/128);if(n>0)d|=128;len.push(d);}while(n>0);return new Uint8Array([h,...len,...body]);}
function mqtt(address,cid,onMsg,onState){
  const subs=new Set();let ws,up=false,buf=new Uint8Array(0),ping,pid=1,tries=0;
  const sendSub=t=>{pid=pid%60000+1;ws.send(mqPacket(0x82,[pid>>8,pid&255,...mqStr(t),0]));};
  function connect(){clearInterval(ping);buf=new Uint8Array(0);
    try{ws=new WebSocket(address,['mqtt']);}catch(e){return retry();}
    ws.binaryType='arraybuffer';const guard=setTimeout(()=>{if(!up)ws.close();},9000);
    ws.onopen=()=>ws.send(mqPacket(0x10,[...mqStr('MQTT'),4,2,0,30,...mqStr(cid+'-'+rnd(4))]));
    ws.onclose=()=>{clearTimeout(guard);clearInterval(ping);up=false;onState();retry();};
    ws.onmessage=ev=>{const d=new Uint8Array(ev.data),nb=new Uint8Array(buf.length+d.length);nb.set(buf);nb.set(d,buf.length);buf=nb;
      while(buf.length>=2){let mult=1,len=0,i=1,b;do{if(i>=buf.length)return;b=buf[i++];len+=(b&127)*mult;mult*=128;}while(b&128);
        if(buf.length<i+len)return;const type=buf[0]>>4,body=buf.subarray(i,i+len);buf=buf.slice(i+len);
        if(type===2){up=true;tries=0;subs.forEach(sendSub);ping=setInterval(()=>ws.send(new Uint8Array([0xC0,0])),20000);onState();}
        else if(type===3){const tl=body[0]<<8|body[1];let p=null;try{p=JSON.parse(TD.decode(body.subarray(2+tl)));}catch(e){}
          if(p)onMsg(TD.decode(body.subarray(2,2+tl)),p);}}};}
  function retry(){setTimeout(connect,Math.min(15000,800*Math.pow(1.6,++tries)));}
  connect();
  return {isUp:()=>up,sub(t){subs.add(t);if(up)sendSub(t);},pub(t,o,retain){if(up)ws.send(mqPacket(retain?0x31:0x30,[...mqStr(t),...TE.encode(JSON.stringify(o))]));}};
}
/* Verbindung über zwei öffentliche Server; ?bc=1 = nur zwischen Tabs desselben Browsers (zum Testen) */
function net(ns,onMsg,onState){
  if(params.get('bc')){const bc=new BroadcastChannel(ns),subs=new Set();bc.onmessage=e=>{const t=e.data.t;if(subs.has(t)||subs.has(t.replace(/[^/]+$/,'+')))onMsg(t,e.data.p);};setTimeout(onState,50);
    return {isUp:()=>true,sub:t=>subs.add(t),pub:(t,p)=>bc.postMessage({t,p})};}
  const seen=new Set(),cid='k'+rnd(10);
  const list=(params.get('broker')?[params.get('broker')]:['wss://broker.hivemq.com:8884/mqtt','wss://broker.emqx.io:8084/mqtt'])
    .map(a=>mqtt(a,cid,(t,p)=>{if(p.mid){if(seen.has(p.mid))return;seen.add(p.mid);if(seen.size>2000)seen.delete(seen.values().next().value);}onMsg(t.slice(ns.length+1),p);},onState));
  return {isUp:()=>list.some(l=>l.isUp()),sub:t=>list.forEach(l=>l.sub(ns+'/'+t)),pub(t,o,retain){const m=Object.assign({mid:rnd(12)},o);list.forEach(l=>l.pub(ns+'/'+t,m,retain));}};
}
window.KK={LANGS,params,store,el,tx,sub,ui,both,say,stop,sayBtn,langSelect,shuffle,rnd,clean,url,qr,net,getLang:()=>lang};
})();
