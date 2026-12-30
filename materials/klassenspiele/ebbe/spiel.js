/* EBBE! – Oberfläche und Netz. Wer das Spiel eröffnet, ist „Gastgeber:in“: dieses Gerät führt das Spiel.
   Alle Nachrichten sind mit einem Schlüssel aus dem Einladungslink verschlüsselt. */
(function(){
"use strict";
const $=id=>document.getElementById(id),app=$('app');
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const lies=k=>{try{return JSON.parse(localStorage.getItem(k));}catch(e){return null;}};
const schreib=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}};
const Q=new URLSearchParams(location.search);
const R=(location.hash.match(/r=([a-z0-9]{8,40})/)||[])[1]||null;
const KLASSE=window.EBBE_MODUS==='klasse';
const FRAGEN={3:window.EBBE_FRAGEN_LF3||[],4:window.EBBE_FRAGEN||[],5:window.EBBE_FRAGEN_LF5||[]};
const MODULE={3:18,4:11,5:11};
const alle=lf=>Array.from({length:MODULE[lf]},(_,i)=>i+1);
const lfWahl=MODULE[Q.get('lf')]?+Q.get('lf'):4;
const MERK=KLASSE?'ebbe_letzter_klasse':'ebbe_letzter';
/* Schalter aus dem Klassenlink der Lehrkraft (?set=1&…) */
const FEST=KLASSE&&Q.get('set')==='1';
function vorgabe(){
  if(!KLASSE)return {};
  if(!FEST)return {quiz:true,chat:'schnell',lf:lfWahl};
  const j=k=>Q.get(k)==='1';
  return {quiz:j('quiz'),sonder:j('sonder'),kurz:j('kurz'),preis:j('preis'),rechnen:j('rechnen'),talk:j('talk'),ehrung:j('ehrung'),chat:Q.get('chat')||'schnell',lf:lfWahl,module:(Q.get('m')||'').split(',').map(Number)};
}
/* ---------- Sprache (nur Schülerversion) ---------- */
const SPR=['de','es','pt','ru','vi','ar','tr','uk'];
let sprache=KLASSE?(lies('ebbe_sprache')||''):'';
const li=()=>SPR.indexOf(sprache);
const zusatz=a=>{const i=li();return i>0&&a&&a[i]?`<span class="tr" lang="${sprache}" dir="${sprache==='ar'?'rtl':'ltr'}">${esc(a[i])}</span>`:'';};
const T=k=>{const a=(window.EBBE_TEXTE||{})[k]||DEUTSCH[k];return esc(a[0])+zusatz(a);};
const sprachwahl=()=>KLASSE?`<p style="text-align:center"><label>🌍 <select id="spr" aria-label="Sprache">${window.EBBE_SPRACHEN.map(x=>`<option value="${x[0]}"${x[0]===sprache?' selected':''}>${x[1]}</option>`).join('')}</select></label></p>`:'';
document.addEventListener('change',e=>{if(e.target.id==='spr'){sprache=e.target.value;schreib('ebbe_sprache',sprache);bild='';if($('los')||$('nameForm')){app.innerHTML='';}if(R)zeichne();}});
const FARBE=[['#d93a3a','🦀','Krabbe'],['#e8761a','🦐','Garnele'],['#c79a00','⭐','Seestern'],['#2e9e56','🐢','Schildkröte'],['#0f97a8','🐳','Wal'],['#2b5cc4','⚓','Anker'],['#8a4bc4','🐙','Krake'],['#d0478e','🐚','Muschel']];
const zahl=v=>v<0?'−'+(-v):String(v);

const DEUTSCH={los:['Leinen los!'],name:['Wie heißt du?'],mitspielen:['Mitspielen'],aufdecken:['Decke 2 Karten auf.'],warte:['Warte auf die anderen.'],
dran:['Du bist dran! Tippe auf den Ziehstapel oder auf die Ablage.'],andere:['ist dran.'],welche:['Welche deiner Karten soll weg?'],ersetze:['Tippe die Karte an, die du ersetzen willst.'],wegwerfen:['Wegwerfen und eine aufdecken'],
deck:['Welche verdeckte Karte deckst du auf?'],klau:['MÖWENKLAU! 3 gleiche Farben – willst du sie loswerden?'],quiz:['Quizfrage! Richtig = du darfst eine verdeckte Karte ansehen.'],richtig:['Richtig! Tippe auf eine verdeckte Karte und sieh sie dir an.'],
falsch:['Leider falsch. Grün ist richtig.'],weiter:['Weiter'],fernglas:['Fernglas: Sieh dir eine verdeckte Karte an.'],sturm1:['Sturmflut: Tippe zuerst auf deine Karte.'],sturm2:['Jetzt auf eine Karte von jemand anderem.'],
verfallen:['Nicht benutzen'],schieben:['Wie sollen die Karten zusammenrutschen?'],vorbei:['Die Runde ist vorbei.'],rechne:['Rechne zuerst selbst: Wie viele Punkte liegen bei dir?']};

/* ---------- Titelseite ---------- */
function titel(inhalt){
  app.innerHTML=`<div class="mitte"><h1>EBBE!</h1><p class="unter">${KLASSE?'Die Quiz-Möwe'+(Q.get('lf')||FEST?' · Lernfeld '+lfWahl:'')+'<br>Wer wenig hat, gewinnt. Wer viel weiß, spickt.':'Die Möwe will weniger.<br>Das Kartenspiel, bei dem Angeber verlieren.'}</p>${TITELBILD}${inhalt}</div>`;
}
const REGELN=`<details class="box"><summary>So wird gespielt</summary><ul>
<li><b>Ziel:</b> so wenige Punkte wie möglich. Die Karten zählen −1 bis 11.</li>
<li>Alle haben 9 verdeckte Karten (3 × 3) und decken 2 auf. Die höchste Summe beginnt.</li>
<li><b>Dein Zug:</b> die offene Ablagekarte gegen eine deiner Karten tauschen <b>oder</b> ziehen. Die gezogene Karte tauschst du ein oder wirfst sie weg und deckst dafür eine Karte auf.</li>
<li><b>Möwenklau:</b> 3 gleiche Farben in einer Reihe, Spalte oder Diagonale darfst du abwerfen – sofort oder nach einem späteren Zug. Nach einer Diagonale schiebst du die Karten nach oben oder nach rechts zusammen.</li>
<li>Hat jemand alles offen, sind die anderen noch einmal dran. Hat diese Person dann <b>nicht allein</b> die wenigsten Punkte, zählen ihre Punkte doppelt (nur bei Punkten über 0).</li>
<li>Hat jemand 100 Punkte oder mehr (kurze Runde: 50), ist Schluss. Die wenigsten Punkte gewinnen.</li>
<li><b>Quiz-Ebbe</b> (wenn an): vor jedem Zug eine Frage. Richtig: eine verdeckte Karte heimlich ansehen.</li>
<li><b>Sonderkarten</b> (wenn an): 🔭 Fernglas = eine eigene verdeckte Karte ansehen. 🌊 Sturmflut = eine Karte mit jemandem tauschen.</li></ul></details>`;

/* ---------- Schalter ---------- */
const SCHALTER=[['quiz','🎓 Quiz-Ebbe (Fragen aus dem Lernfeld)'],['sonder','🔭 Sonderkarten Fernglas und Sturmflut'],['kurz','⏱️ Kurze Runde (bis 50 Punkte)'],['preis','💶 Preis-Ebbe (Euro und Kassenbon)'],['rechnen','🧮 Punkte selbst ausrechnen'],['talk','🇬🇧 Shop Talk (Zug auf Englisch ansagen)'],['ehrung','🎺 Geräusche und Siegerehrung']];
const CHATS={frei:'frei schreiben',schnell:'nur Schnellantworten',aus:'aus'};
function schalterHtml(o,chats){
  return `<div class="schalter">${SCHALTER.map(([k,n])=>`<label><input type="checkbox" data-o="${k}"${o[k]?' checked':''}>${n}</label>`).join('')}
  <label>💬 Chat <select data-o="chat">${chats.map(c=>`<option value="${c}"${o.chat===c?' selected':''}>${CHATS[c]}</option>`).join('')}</select></label>
  <div ${o.quiz?'':'hidden'} data-mod><label>📚 Lernfeld <select data-o="lf">${[[3,'LF 3 Kasse'],[4,'LF 4 Waren präsentieren'],[5,'LF 5 Werben']].map(([v,n])=>`<option value="${v}"${o.lf===v?' selected':''}>${n}</option>`).join('')}</select></label><small>Module für die Fragen:</small><div class="module">${alle(o.lf).map(m=>`<label><input type="checkbox" data-m4="${m}"${o.module.includes(m)?' checked':''}>M ${m}</label>`).join('')}</div></div></div>`;
}
function lehrkraftFeld(){
  return `<details class="box" id="lk"><summary>Für die Lehrkraft: Schalter und Klassenlink</summary>${schalterHtml(Object.assign({},Ebbe.STANDARD,{quiz:true,chat:'schnell',lf:lfWahl,module:alle(lfWahl)}),['schnell','aus','frei'])}
  <button class="gelb breit" id="lkKopie">Klassenlink kopieren</button><canvas id="lkQr" width="330" height="330"></canvas><p class="link" id="lkLink"></p></details>`;
}
function klassenlink(){
  const f=$('lk'),p=new URLSearchParams({set:'1',join:'1'});
  f.querySelectorAll('[data-o]').forEach(x=>p.set(x.dataset.o,x.type==='checkbox'?(x.checked?'1':'0'):x.value));
  p.set('m',[...f.querySelectorAll('[data-m4]:checked')].map(x=>x.dataset.m4).join(','));
  return location.origin+location.pathname+'?'+p+(window.PKK?PKK.q():'');
}
function qrMalen(cv,text){
  const x=cv.getContext('2d'),q=new QRLib.QRCode(-1,QRLib.ECL.M);q.addData(text);q.make();
  const n=q.getModuleCount(),z=Math.floor(cv.width/(n+4)),o=Math.floor((cv.width-z*n)/2);
  x.fillStyle='#fff';x.fillRect(0,0,cv.width,cv.height);x.fillStyle='#000';
  for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(q.isDark(r,c))x.fillRect(o+c*z,o+r*z,z,z);
}
function lehrkraftBinden(){
  const f=$('lk');if(!f)return;
  const neu=()=>{f.querySelector('[data-mod]').hidden=!f.querySelector('[data-o=quiz]').checked;const l=klassenlink();$('lkLink').textContent=l;qrMalen($('lkQr'),l);};
  f.addEventListener('change',e=>{if(e.target.dataset.o==='lf')f.querySelector('.module').innerHTML=alle(+e.target.value).map(m=>`<label><input type="checkbox" data-m4="${m}" checked>M ${m}</label>`).join('');neu();});f.addEventListener('toggle',neu);
  $('lkKopie').onclick=()=>{neu();const l=klassenlink();navigator.clipboard.writeText(l).then(()=>{$('lkKopie').textContent='Kopiert ✓';},()=>prompt('Link kopieren:',l));};
}

const neuesSpiel=mitBot=>{
  const r=LiveNet.rnd(16),G=Ebbe.neu();Ebbe.optSetzen(G,vorgabe());
  schreib('ebbe_host_'+r,{G,seq:0,chat:[],bot:!!mitBot,fest:FEST});schreib(MERK,r);location.hash='r='+r;location.reload();
};
if(!R){
  if(Q.get('solo')==='1'){neuesSpiel(true);return;}
  if(!KLASSE&&!Zugang.ok()){
    titel(`<div class="box"><p>Zum Mitspielen brauchst du den <b>Einladungslink</b>. Frag die Person, die das Spiel eröffnet.</p><p><a href="index.html">Ich bin die Gastgeberin →</a></p></div>`);
    return;
  }
  const alt=lies(MERK);
  titel(`${sprachwahl()}<button class="gelb breit" id="neu">Neues Spiel für die Gruppe</button><button class="breit" id="allein">Allein gegen die Computer-Möwe</button>${alt&&lies('ebbe_host_'+alt)?'<button class="breit" id="weiterspielen">Letztes Spiel fortsetzen</button>':''}${REGELN}${KLASSE&&!FEST?lehrkraftFeld():''}`);
  $('neu').onclick=()=>neuesSpiel(false);$('allein').onclick=()=>neuesSpiel(true);
  if($('weiterspielen'))$('weiterspielen').onclick=()=>{location.hash='r='+alt;location.reload();};
  lehrkraftBinden();
  window.addEventListener('hashchange',()=>location.reload());
  return;
}
window.addEventListener('hashchange',()=>location.reload());

/* ---------- Identität, Schlüssel, Netz ---------- */
const P=Q.get('p')||''; /* nur zum Testen: zwei Personen in einem Browser */
let ICH=lies('ebbe_ich_'+R+P);
if(!ICH){ICH={pid:'p'+LiveNet.rnd(10),name:''};schreib('ebbe_ich_'+R+P,ICH);}
const gemerkt=(lies('ebbe_name')||'');
const HOST=P?null:lies('ebbe_host_'+R);
const einladung=()=>location.origin+location.pathname+(KLASSE?'?join=1'+(window.PKK?PKK.q():''):'')+'#r='+R;

let schluessel=null,raum='',net=null;
const b64=u=>{let s='';for(const x of u)s+=String.fromCharCode(x);return btoa(s);};
const unb64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const hash=t=>crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));
async function sende(topic,obj,retain){
  const iv=crypto.getRandomValues(new Uint8Array(12));
  const d=await crypto.subtle.encrypt({name:'AES-GCM',iv},schluessel,new TextEncoder().encode(JSON.stringify(obj)));
  return net.pub(raum+'/'+topic,{i:b64(iv),d:b64(new Uint8Array(d))},retain);
}
async function empfang(topic,p){
  let m;try{m=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:unb64(p.i)},schluessel,unb64(p.d))));}catch(e){return;}
  const t=topic.split('/')[1];
  if(t==='c')chatRein(m);
  else if(t==='a'&&HOST)hostAktion(m);
  else if(t==='s'&&!HOST)zustandRein(m);
}

/* ---------- Gastgeber:in ---------- */
const gesehen={},erledigt=(HOST&&HOST.acks)||[];
function sicht(G){
  const k=x=>x?(x.o?x:x.g?{o:false,g:true,c:x.c,v:x.v}:{o:false}):null;
  const frage=G.frage&&Object.assign({},G.frage,G.frage.wahl===null?{r:undefined}:{});
  return Object.assign({},G,{quiz:null,frage,ziel:G.ziel.length,ablage:G.ablage.slice(-1),ablageN:G.ablage.length,
    players:G.players.map(p=>Object.assign({},p,{grid:p.grid.map(z=>z.map(k))}))});
}
function online(){const t=Date.now();return HOST.G.players.map(p=>p.pid).filter(id=>id===ICH.pid||t-(gesehen[id]||0)<16000);}
let S=null; /* was angezeigt wird */
function hostStand(){
  HOST.seq=Math.max(HOST.seq+1,Date.now());HOST.acks=erledigt.slice(-60);schreib('ebbe_host_'+R,HOST);
  const m={seq:HOST.seq,G:sicht(HOST.G),acks:HOST.acks,online:online(),host:ICH.pid,chat:HOST.chat.slice(-30)};
  S=m;sende('s',m,true);zeichne();
}
function hostAktion(m){
  if(!m||!m.pid||!m.a)return;
  const war=online().includes(m.pid);gesehen[m.pid]=Date.now();
  if(m.a.t==='ping'){if(!war&&HOST.G.players.some(p=>p.pid===m.pid))hostStand();return;}
  if(m.a.t==='hallo'){hostStand();return;}
  if(erledigt.includes(m.aid)){hostStand();return;}
  erledigt.push(m.aid);if(erledigt.length>200)erledigt.splice(0,100);
  /* veraltete Züge (doppelt getippt, verspätet angekommen) verwerfen */
  if(m.zug!=null&&m.a.t!=='join'&&m.zug!==HOST.G.zug){hostStand();return;}
  const a=Object.assign({},m.a);
  if(a.t==='start')a.fragen=FRAGEN[HOST.G.opt.lf||4].map((q,id)=>({id,r:q.r,n:q.o.length,m:q.m})).filter(q=>HOST.G.opt.module.includes(q.m));
  if(a.t==='join'){const g=HOST.G.players.find(p=>p.name.toLowerCase()===String(a.name||'').trim().toLowerCase());a.uebernehmen=!!g&&!online().includes(g.pid);}
  const vorher=HOST.G.phase;
  Ebbe.aktion(HOST.G,m.pid,a);
  if(a.t==='join'&&HOST.bot){HOST.bot=false;Ebbe.aktion(HOST.G,m.pid,{t:'bot',an:true});}
  pokalPruefen(vorher);
  hostStand();
}

/* Sieg für den Spieleabend-Pokal merken */
function pokalPruefen(vorher){
  if(KLASSE||HOST.G.phase!=='ende'||vorher==='ende'||!window.Pokal)return;
  const best=Math.min(...HOST.G.players.map(p=>p.total));Pokal.sieg(HOST.G.players.filter(p=>p.total===best&&p.pid!==Ebbe.BOT).map(p=>p.name));
}

/* ---------- Mitspielen ---------- */
let offenA=null,letzterStand=0;
function tu(a){
  const m={pid:ICH.pid,aid:LiveNet.rnd(10),a,zug:S&&S.G?S.G.zug:null};
  if(HOST){hostAktion(m);return;}
  offenA={m,n:0};sende('a',m);zeichne();
}
function zustandRein(m){
  if(S&&m.seq<=S.seq)return;
  S=m;letzterStand=Date.now();
  if(offenA&&m.acks.includes(offenA.m.aid))offenA=null;
  (m.chat||[]).forEach(chatRein);
  zeichne();
}
setInterval(()=>{if(offenA){if(++offenA.n>12)offenA=null;else sende('a',offenA.m);zeichne();}},2500);

/* ---------- Chat ---------- */
const SCHNELL=KLASSE?['😂','😱','👏','🙈','Moin!','Gut gespielt!','Du bist dran 🕰️']:['😂','😱','👏','🙈','Moin!','Frechheit!','Gut gespielt!','Du bist dran 🕰️'];
const chatArt=()=>(S&&S.G&&S.G.opt&&S.G.opt.chat)||(KLASSE?'schnell':'frei');
const chat=new Map();let ungelesen=0;
/* Sprachnachrichten gibt es nur im privaten Spiel und nur bei freiem Chat */
function tonPruefen(t){
  if(KLASSE||!t||!/^audio\/(mp4|webm|ogg)(;\s*codecs=[\w."-]+)?$/i.test(t.art)||typeof t.daten!=='string'||t.daten.length>420000)return null;
  try{return {url:URL.createObjectURL(new Blob([unb64(t.daten)],{type:t.art})),s:Math.min(60,Math.max(1,+t.s||1))};}catch(e){return null;}
}
const sichtbar=m=>chatArt()==='frei'||(!m.ton&&SCHNELL.includes(m.text));
function chatRein(m){
  if(!m||!m.id||chat.has(String(m.id)))return;
  const n={id:String(m.id),pid:String(m.pid),name:String(m.name).slice(0,16),text:String(m.text||'').slice(0,240),ts:+m.ts||0};
  if(m.ton){n.ton=tonPruefen(m.ton);if(!n.ton)return;n.text='';}
  chat.set(n.id,n);
  /* Sprachnachrichten nicht in den Spielstand schreiben – der wird alle paar Sekunden verschickt */
  if(HOST&&!n.ton){HOST.chat.push(n);HOST.chat=HOST.chat.slice(-30);schreib('ebbe_host_'+R,HOST);}
  if($('chat').hidden&&sichtbar(n)&&n.pid!==ICH.pid&&Date.now()-n.ts<60000)ungelesen++;
  chatZeichnen();
}
/* nur Neues anhängen, damit eine laufende Sprachnachricht nicht abbricht */
function chatZeichnen(){
  const v=$('verlauf');
  [...chat.values()].sort((a,b)=>a.ts-b.ts).forEach(m=>{
    if(!m.el){
      m.el=document.createElement('div');m.el.className='m'+(m.pid===ICH.pid?' ich2':'');
      m.el.innerHTML=`<b>${esc(m.name)}${m.ton?' · 🎤 '+m.ton.s+' s':''}</b>${m.ton?'<audio controls preload="metadata"></audio>':esc(m.text)}`;
      if(m.ton)m.el.querySelector('audio').src=m.ton.url;
      const nach=[...chat.values()].filter(x=>x!==m&&x.el&&x.ts>m.ts).sort((a,b)=>a.ts-b.ts)[0];
      v.insertBefore(m.el,nach?nach.el:null);v.scrollTop=v.scrollHeight;
    }
    m.el.hidden=!sichtbar(m);
  });
  let leer=$('still');
  if(!leer){leer=document.createElement('p');leer.id='still';leer.textContent='Noch ist es still am Deich.';v.prepend(leer);}
  leer.hidden=[...chat.values()].some(sichtbar);
  $('neuZahl').hidden=!ungelesen;$('neuZahl').textContent=ungelesen;
}
window.EbbeChat={sprache(art,daten,sek){
  if(KLASSE||!ICH.name||chatArt()!=='frei'||!net||!net.count().up)return false;
  const m={id:LiveNet.rnd(10),pid:ICH.pid,name:ICH.name,ts:Date.now(),ton:{art,daten,s:sek}};
  chatRein(m);sende('c',m).catch(()=>{});return true;
}};
function schreibe(text){
  text=text.trim();if(!text||!ICH.name)return;
  const m={id:LiveNet.rnd(10),pid:ICH.pid,name:ICH.name,text:text.slice(0,240),ts:Date.now()};
  chatRein(m);sende('c',m);
}
$('knopfChat').onclick=()=>{$('chat').hidden=false;ungelesen=0;chatZeichnen();};
$('chatZu').onclick=()=>{$('chat').hidden=true;};
$('chatForm').onsubmit=e=>{e.preventDefault();schreibe($('chatText').value);$('chatText').value='';};
SCHNELL.forEach(t=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=()=>schreibe(t);$('schnell').appendChild(b);});

/* ---------- Anzeige ---------- */
const ABWURF_MS=4500;
const euro=()=>!!(S&&S.G&&S.G.opt&&S.G.opt.preis);
function karte(k,opt){
  opt=opt||{};const d=opt.klick?` data-z="${opt.klick}"`:opt.ziel?` data-g="${opt.ziel}"`:'',cls=(opt.klick||opt.ziel?' wahl':'')+(opt.klau?' klau':''),tag=opt.klick||opt.ziel||opt.btn?'button':'div';
  if(!k)return `<div class="k leer"></div>`;
  const dk=(platz,wert)=>` data-dk="${platz}" data-dv="${wert}"`;
  const wert=k.s?k.s:k.c+'/'+k.v;
  if(k.s)return `<${tag} class="k sonder${cls}"${d}${opt.platz?dk(opt.platz,wert):''}><span>${k.s==='f'?'🔭':'🌊'}</span></${tag}>`;
  if(!k.o&&(k.v===undefined||!opt.meine))return `<${tag} class="k zu${cls}"${d}${opt.platz?dk(opt.platz,''):''} aria-label="verdeckte Karte"><span>🐦</span></${tag}>`;
  const f=FARBE[k.c];
  const marke=opt.platz?dk(opt.platz,wert):opt.wer?dk(opt.wer+'|'+wert,k.o?'o':'g'):'';
  return `<${tag} class="k${k.o?'':' gesehen'}${cls}"${d}${marke} aria-label="${zahl(k.v)}, ${f[2]}"><span style="background:${f[0]}${euro()?';font-size:calc(var(--w)*.34)':''}">${k.o?'':'👁 '}${zahl(k.v)}${euro()?' €':''}<i>${f[1]}</i></span></${tag}>`;
}
function tisch(p,klickbar,klau,fremd){
  if(!p.grid.length)return '<p>alles abgeräumt 🎉</p>';
  return `<div class="tisch" data-fertig="${p.grid.every(z=>z.every(k=>!k||k.o))?1:0}" style="grid-template-columns:repeat(${p.grid[0].length},max-content)">${p.grid.map((z,r)=>z.map((k,c)=>karte(k,{klick:!fremd&&klickbar&&klickbar(k,r,c)?r+','+c:'',ziel:fremd&&klickbar&&k?p.pid+','+r+','+c:'',klau:klau&&klau.has(r+','+c),meine:p.pid===ICH.pid,wer:p.pid})).join('')).join('')}</div>`;
}
function einladen(){
  return `<div class="box"><b>Andere einladen:</b><div class="reihe" style="margin-top:8px"><button class="gelb" id="teilen">Link teilen</button><button id="kopieren">Link kopieren</button></div><canvas id="qr" width="330" height="330"></canvas><p class="link">${esc(einladung())}</p></div>`;
}
function einladenBinden(){
  if(!$('teilen'))return;
  const kopieren=()=>navigator.clipboard.writeText(einladung()).then(()=>{$('kopieren').textContent='Kopiert ✓';},()=>{prompt('Link kopieren:',einladung());});
  $('kopieren').onclick=kopieren;
  $('teilen').onclick=()=>{if(navigator.share)navigator.share({title:'EBBE!',text:'Komm, wir spielen EBBE!',url:einladung()}).catch(()=>{});else kopieren();};
  qrMalen($('qr'),einladung());
}

/* ---------- Geräusche ---------- */
let ac=null,stumm=!!lies('ebbe_stumm');
document.addEventListener('pointerdown',()=>{try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();}catch(e){}});
function ton(art){
  const o=S&&S.G&&S.G.opt;if(!ac||stumm||!o||!o.ehrung)return;
  const noten={pling:[[880,0,.12]],klau:[[1200,0,.18,700],[1300,.22,.18,750],[1100,.44,.3,500]],sturm:[[200,0,.6,900]],fanfare:[[523,0,.15],[659,.16,.15],[784,.32,.15],[1047,.48,.5]]}[art]||[];
  noten.forEach(([f,t,d,z])=>{const q=ac.createOscillator(),g=ac.createGain(),a=ac.currentTime+t;q.type=z?'sawtooth':'triangle';q.frequency.setValueAtTime(f,a);if(z)q.frequency.exponentialRampToValueAtTime(z,a+d);
    g.gain.setValueAtTime(.09,a);g.gain.exponentialRampToValueAtTime(.001,a+d);q.connect(g).connect(ac.destination);q.start(a);q.stop(a+d);});
}
function konfetti(){for(let i=0;i<36;i++){const s=document.createElement('span');s.className='konfetti';s.textContent=['🎉','🐟','⭐','🐚','🏆'][i%5];s.style.left=Math.random()*96+'vw';s.style.animationDelay=Math.random()*1.5+'s';document.body.appendChild(s);setTimeout(()=>s.remove(),5200);}}

let gerechnet='',gefeiert='',meinPling=-1,sturmMein=null;
let start=false,modus=null,modusZug=-1,letzterKnall=null,bild='';
function knall(e){
  ton(e.art==='klau'?'klau':e.art==='sturm'?'sturm':'pling');
  const k=$('knall');
  k.innerHTML=e.art==='klau'?'<div class="v">🐦🃏</div><div>MÖWENKLAU!</div>':`<div>${esc(e.text)}</div>`;
  clearTimeout(knall.t);knall.t=setTimeout(()=>{k.innerHTML='';},2300);
}
function setze(html){if(html===bild)return false;bild=html;app.innerHTML=html;if(window.Effekte)Effekte.anwenden(app);return true;}
let phaseVorher,abwN,abwBis=0;
function zeichne(){
  const G=S&&S.G,ich=G&&G.players.find(p=>p.pid===ICH.pid);
  $('knopfChat').hidden=!(ich&&start&&chatArt()!=='aus');
  if(chatArt()==='aus')$('chat').hidden=true;
  $('chatForm').hidden=chatArt()!=='frei';
  if(G&&G.ereignis){if(letzterKnall!==null&&G.ereignis.n>letzterKnall)knall(G.ereignis);letzterKnall=G.ereignis.n;}
  else if(G&&letzterKnall===null)letzterKnall=0;

  if(!start){ /* erste Seite: Titel */
    if($('los'))return;
    titel(`${sprachwahl()}<button class="gelb breit" id="los">${T('los')}</button>${REGELN}`);
    $('los').onclick=()=>{start=true;bild='';zeichne();};
    return;
  }
  if(!ich){ /* Name wählen */
    const laeuft=G&&G.phase!=='lobby';
    const status=!G?'Suche das Spiel …':laeuft?'Das Spiel läuft schon. Warst du dabei, gib genau deinen alten Namen ein.':G.players.length?'Schon an Bord: '+G.players.map(p=>p.name).join(', '):'Du bist die erste Person.';
    if($('nameForm')){$('status').textContent=status;return;}
    titel(`<form id="nameForm" class="box"><label for="name"><b>${T('name')}</b></label><input type="text" id="name" maxlength="16" autocomplete="nickname" value="${esc(ICH.name||gemerkt)}" placeholder="z. B. Käpt’n Kerstin" required><button class="gelb breit">${T('mitspielen')}</button><p id="status">${esc(status)}</p></form>${sprachwahl()}`);
    bild='';
    $('nameForm').onsubmit=e=>{e.preventDefault();const n=$('name').value.trim();if(!n)return;ICH.name=n;schreib('ebbe_ich_'+R+P,ICH);schreib('ebbe_name',n);tu({t:'join',name:n});};
    return;
  }
  if(ICH.name!==ich.name){ICH.name=ich.name;schreib('ebbe_ich_'+R+P,ICH);}
  if(window.Effekte&&G.phase==='aufdecken'&&phaseVorher!=='aufdecken'&&(phaseVorher!==undefined||G.players.every(p=>!Ebbe.offen(p.grid))))Effekte.neueRunde();
  phaseVorher=G.phase;
  /* weggeworfene Karte bleibt ein paar Sekunden stehen */
  const abw=G.abwurf,nr=abw?abw.n:0;
  if(nr!==abwN){if(abwN!==undefined&&abw){abwBis=Date.now()+ABWURF_MS;setTimeout(zeichne,ABWURF_MS+50);}abwN=nr;}
  const chef=!!HOST,gastgeber=G.players.find(p=>p.pid===S.host);
  const weg=!chef&&Date.now()-letzterStand>13000;
  const wegText=weg?`<div class="hinweis">⚠️ Keine Verbindung zu ${esc(gastgeber?gastgeber.name:'der Gastgeberin')}. Das Spiel muss dort geöffnet bleiben.</div>`:'';

  if(G.phase==='lobby'){
    const bot=G.players.some(p=>p.pid===Ebbe.BOT),o=G.opt;
    const an=SCHALTER.filter(([k])=>o[k]).map(x=>x[0]==='quiz'?x[1]+': LF '+(o.lf||4):x[1]).concat('💬 Chat: '+CHATS[o.chat]);
    const chats=KLASSE?['schnell','aus'].concat(o.chat==='frei'?['frei']:[]):['frei','schnell','aus'];
    const schalter=chef?`<div class="box"><div class="schalter"><label><input type="checkbox" id="botK"${bot?' checked':''}>🐦 Computer-Möwe spielt mit</label></div>${!KLASSE&&bot?`<p><label>Stärke der Möwe <select id="staerkeK"><option value="anfaenger"${o.staerke!=='profi'?' selected':''}>Anfänger</option><option value="profi"${o.staerke==='profi'?' selected':''}>Profi</option></select></label></p>`:''}${HOST.fest?`<p><small>Von der Lehrkraft eingestellt:<br>${an.join('<br>')}</small></p>`:`<details${HOST.offen?' open':''} id="opt"><summary>⚙️ Spiel einstellen</summary>${schalterHtml(o,chats)}</details>`}</div>`:`<div class="box"><small>${an.join('<br>')}</small></div>`;
    if(setze(`${wegText}<div class="mitte"><h2>Wer ist an Bord?</h2><ul class="namen">${G.players.map(p=>`<li>${esc(p.name)}${p.pid===ICH.pid?' (du)':''}<span>${p.pid===S.host?'⚓ Gastgeber:in':p.pid===Ebbe.BOT?'🤖':S.online.includes(p.pid)?'🟢':'⚪'}</span></li>`).join('')}</ul>
    ${chef?`<button class="gelb breit" id="startK" ${G.players.length<2?'disabled':''}>${G.players.length<2?'Es fehlt noch jemand':'Spiel starten'}</button>`:`<div class="hinweis warte">${T('warte')}</div>`}${schalter}${einladen()}</div>`)){
      einladenBinden();if($('startK'))$('startK').onclick=()=>tu({t:'start'});
      if($('botK'))$('botK').onchange=e=>tu({t:'bot',an:e.target.checked});
      if($('staerkeK'))$('staerkeK').onchange=e=>tu({t:'opt',opt:{staerke:e.target.value}});
      const d=$('opt');
      if(d){d.ontoggle=()=>{HOST.offen=d.open;};
        d.onchange=e=>{const x=e.target;let opt;
          if(x.dataset.o)opt={[x.dataset.o]:x.type==='checkbox'?x.checked:x.dataset.o==='lf'?+x.value:x.value};
          else opt={module:[...d.querySelectorAll('[data-m4]:checked')].map(m=>+m.dataset.m4)};
          tu({t:'opt',opt});};}
    }
    return;
  }

  if(G.phase==='runde'||G.phase==='ende'){
    const rang=[...G.players].sort((a,b)=>a.total-b.total),best=rang[0].total;
    const sieger=rang.filter(p=>p.total===best).map(p=>p.name).join(' und ');
    const ender=G.players.find(p=>p.pid===G.ergebnis.ender);
    const bon=G.opt.preis?`<div class="bon"><div><b>Kassenbon ${esc(ich.name)}</b></div>${ich.grid.flat().map(k=>`<div><span>${k.v<0?'Leergut':FARBE[k.c][2]}</span><span>${zahl(k.v)},00 €</span></div>`).join('')}<div class="summe"><span>SUMME</span><span>${zahl(Ebbe.summe(ich.grid))},00 €</span></div></div>`:'';
    const runde=R+':'+G.runde+':'+G.zug;
    if(G.opt.rechnen&&gerechnet!==runde){
      if(setze(`${wegText}<div class="hinweis">${T('rechne')}</div><div class="ich">${tisch(ich)}</div><form id="rf" class="mitte box"><input type="number" id="rz" inputmode="numeric" required aria-label="Deine Summe"><button class="gelb breit">Prüfen</button><p id="rm"></p><button type="button" id="rl" hidden>Lösung zeigen</button></form>`)){
        let fehl=0;const fertig=()=>{gerechnet=runde;zeichne();};
        $('rf').onsubmit=e=>{e.preventDefault();if(Number($('rz').value)===Ebbe.summe(ich.grid)){ton('pling');fertig();}else{$('rm').textContent='Noch nicht richtig. Achte auf die Minuskarten.';if(++fehl>=2)$('rl').hidden=false;}};
        $('rl').onclick=fertig;
      }
      return;
    }
    const platz=[rang[1],rang[0],rang[2]],hoehe=[80,110,60],orden=['🥈','🥇','🥉'];
    const podest=G.phase==='ende'&&G.opt.ehrung?`<div class="podest" data-spaeter>${platz.map((p,i)=>p?`<div style="min-height:${hoehe[i]}px">${orden[i]}<br>${esc(p.name)}</div>`:'').join('')}</div>`:'';
    const quiz=G.opt.quiz;
    const neu=setze(`${wegText}<div class="hinweis" data-spaeter>${G.phase==='ende'?'🏆 '+esc(sieger)+(rang.filter(p=>p.total===best).length>1?' gewinnen':' gewinnt')+'! Die Möwe verneigt sich.':T('vorbei')}${G.ergebnis.doppelt&&ender?`<br><small>Zu früh gefreut: ${esc(ender.name)} bekommt doppelte Punkte.</small>`:''}</div>${podest}
    <div class="box" data-spaeter><table><tr><th>Name</th><th>diese Runde</th><th>gesamt</th>${quiz?'<th>Quiz</th>':''}</tr>${rang.map(p=>`<tr><td>${esc(p.name)}</td><td>${p.runde}</td><td><b>${p.total}</b></td>${quiz?`<td>${p.pid===Ebbe.BOT?'–':(p.richtig||0)+'/'+(p.gefragt||0)}</td>`:''}</tr>`).join('')}</table></div>${bon}
    <div class="andere">${G.players.map(p=>`<div class="box"><b>${esc(p.name)}</b>${tisch(p)}</div>`).join('')}</div>
    <div class="mitte" data-spaeter>${chef?`<button class="gelb breit" data-a="${G.phase==='ende'?'nochmal':'weiter'}">${G.phase==='ende'?'Noch ein Spiel':'Nächste Runde'}</button>`:`<div class="hinweis warte">${T('warte')}</div>`}</div>`);
    if(neu&&G.phase==='ende'&&G.opt.ehrung&&gefeiert!==runde){gefeiert=runde;setTimeout(()=>{konfetti();ton('fanfare');},window.Effekte?Effekte.rest():0);}
    return;
  }

  const dran=G.players[G.dran],ichDran=G.phase!=='aufdecken'&&dran.pid===ICH.pid,warte=!!offenA;
  /* Auswahl merken, solange sie zum Zug passt: „Ablage“ gilt ohne gezogene Karte, alles andere nur mit */
  if(modusZug!==G.zug||(modus==='ablage'&&G.drawn)||(modus==='weg'&&!G.drawn)){modus=null;modusZug=G.zug;sturmMein=null;}
  if(ichDran&&meinPling!==G.zug){meinPling=G.zug;ton('pling');}
  let hinweis='',klick=null,klau=null,knoepfe='',fragebox='',gegner=false,talk='';
  const spitz=k=>k&&!k.o&&!k.g;
  if(G.phase==='aufdecken'){
    const n=Ebbe.offen(ich.grid);
    if(n<2){hinweis=T('aufdecken');klick=k=>!k.o;talk='I turn over two cards.';}else hinweis=T('warte');
  }else if(G.phase==='quiz'||G.phase==='spicken'){
    const F=G.frage,q=FRAGEN[G.opt.lf||4][F.id],auf=G.phase==='spicken';
    if(!ichDran)hinweis=`${esc(dran.name)} ${T('andere')}`;
    else{
      hinweis=!auf?T('quiz'):F.ok?T('richtig'):T('falsch');
      if(q)fragebox=`<div class="box"><div class="frage">${esc(q.f[0])}${zusatz(q.f)}</div>${F.perm.map(i=>`<button class="antw${auf&&i===F.r?' richtig':auf&&i===F.wahl?' falsch':''}"${auf?' disabled':` data-q="${i}"`}>${esc(q.o[i][0])}${zusatz(q.o[i])}</button>`).join('')}${auf&&q.e[0]?`<p>💡 ${esc(q.e[0])}</p>`:''}</div>`;
      if(auf){if(F.ok)klick=spitz;knoepfe=`<button class="gelb" data-a="zumzug">${T('weiter')}</button>`;}
    }
  }else if(G.phase==='zug'){
    const sonder=G.drawn&&G.drawn.s;
    if(!ichDran)hinweis=`${esc(dran.name)} ${T('andere')}`;
    else if(sonder){
      knoepfe=`<button data-a="verfallen">${T('verfallen')}</button>`;
      if(sonder==='f'){hinweis=T('fernglas');klick=spitz;talk='I use the binoculars.';}
      else if(!sturmMein){hinweis=T('sturm1');klick=k=>!!k;talk='I would like to swap a card.';}
      else{hinweis=T('sturm2');gegner=true;talk='Can I have this card, please?';}
    }else if(!G.drawn){
      if(modus==='ablage'){hinweis=T('welche');klick=k=>!!k;knoepfe='<button data-m="">Doch nicht</button>';talk='I’ll take the card from the discard pile.';}
      else{hinweis=T('dran');talk='It’s my turn.';}
    }else{
      if(modus==='weg'){hinweis=T('deck');klick=k=>k&&!k.o;knoepfe='<button data-m="">Zurück</button>';talk='I don’t need this card. I turn over a card.';}
      else{hinweis=T('ersetze');klick=k=>!!k;knoepfe=`<button class="gelb" data-m="weg">${T('wegwerfen')}</button>`;talk='I draw a card. I’d like to exchange this one.';}
    }
  }else if(G.phase==='hilo'){
    const H=G.hilo;
    if(!ichDran)hinweis=`${esc(dran.name)} ${T('andere')}`;
    else if(H.schieben){hinweis=T('schieben');knoepfe='<button class="gelb" data-s="hoch">⬆ nach oben</button><button class="gelb" data-s="seit">➡ nach rechts</button>';}
    else{
      klau=new Set();H.linien.forEach(l=>l.z.forEach(z=>klau.add(z.join(','))));
      hinweis=T('klau');talk='Three of the same colour! I can throw them away.';
      const art={reihe:'Reihe',spalte:'Spalte',diagonal:'Diagonale'};
      knoepfe=H.linien.map((l,i)=>`<button class="gelb" data-k="${i}">${art[l.art]} abwerfen ${l.z.map(([r,c])=>zahl(ich.grid[r][c].v)).join(' · ')}</button>`).join('')+(H.pflicht?'':'<button data-a="liegen">Liegen lassen</button>');
    }
  }
  if(warte){klick=null;knoepfe='';gegner=false;fragebox='';hinweis='Wird gesendet …';}
  const meinZug=ichDran&&G.phase==='zug'&&!warte;
  const oben=G.ablage[0];
  const ziehStapel=`<div>${karte({o:false},{klick:meinZug&&!G.drawn&&!modus?'ziehen':'',btn:true})}Ziehstapel</div>`;
  const ablageStapel=`<div>${oben?karte(Object.assign({o:true},oben),{klick:meinZug&&!G.drawn&&!modus?'ablage':'',btn:true,platz:'ablage'}):'<div class="k leer"></div>'}Ablage</div>`;
  const gezogen=G.drawn?`<div>${ichDran?karte(Object.assign({o:true},G.drawn),{platz:'gezogen'}):karte({o:false})}gezogen</div>`:'';
  const fehlt=G.phase!=='aufdecken'&&!S.online.includes(dran.pid)&&dran.pid!==ICH.pid&&dran.pid!==Ebbe.BOT;
  setze(`${wegText}<div class="kopf"><span>Runde ${G.runde}</span><span>${G.players.map(p=>`${esc(p.name)}: <b>${p.total}</b>`).join(' · ')}</span>${G.opt.ehrung?`<button id="tonK" aria-label="Ton an oder aus">${stumm?'🔇':'🔊'}</button>`:''}</div>
  <div class="andere">${G.players.filter(p=>p.pid!==ICH.pid).map(p=>`<div class="box${G.phase!=='aufdecken'&&p===dran?' dran':''}"><b>${esc(p.name)}</b> ${p.pid===Ebbe.BOT||S.online.includes(p.pid)?'':'⚪'}${tisch(p,gegner?()=>true:null,null,true)}<small>offen: ${Ebbe.offeneSumme(p.grid)}</small></div>`).join('')}</div>
  <div class="stapel">${ziehStapel}${ablageStapel}${gezogen}${abw&&Date.now()<abwBis?`<div class="abwurf">${karte({o:true,c:abw.c,v:abw.v})}${esc((G.players.find(p=>p.pid===abw.pid)||{}).name)}<br>wirft weg</div>`:''}</div>
  <div class="hinweis${ichDran||(G.phase==='aufdecken'&&klick)?'':' warte'}" role="status">${hinweis}</div>
  ${G.opt.talk&&talk?`<div class="talk">🗣️ Say: <b>“${talk}”</b></div>`:''}${fragebox}
  ${knoepfe?`<div class="reihe">${knoepfe}</div>`:''}
  <div class="ich">${tisch(ich,klick,klau)}<p class="log">deine offenen Punkte: <b>${Ebbe.offeneSumme(ich.grid)}</b></p></div>
  <p class="log">${G.log.slice(-3).map(esc).join('<br>')}</p>
  ${chef&&(fehlt||G.phase==='aufdecken')?`<div class="reihe"><button id="auto">⏭ ${G.phase==='aufdecken'?'Für Fehlende aufdecken':esc(dran.name)+' ist weg – Zug übernehmen'}</button></div>`:''}`);
  if($('tonK'))$('tonK').onclick=()=>{stumm=!stumm;schreib('ebbe_stumm',stumm);zeichne();};
  if($('auto'))$('auto').onclick=()=>{if(confirm('Wirklich für die anderen weiterspielen?')){const vorher=HOST.G.phase;Ebbe.automatisch(HOST.G);pokalPruefen(vorher);hostStand();}};
}

app.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||!S||offenA)return;
  const G=S.G,d=b.dataset;
  if(d.q!==undefined)tu({t:'antwort',i:+d.q});
  else if(d.g){const [pid2,r2,c2]=d.g.split(',');tu({t:'sturm',r:sturmMein[0],c:sturmMein[1],pid2,r2:+r2,c2:+c2});}
  else if(d.a)tu({t:d.a});
  else if(d.m!==undefined){modus=d.m||null;zeichne();}
  else if(d.s)tu({t:'schieben',d:d.s});
  else if(d.k!==undefined)tu({t:'klau',i:+d.k});
  else if(d.z){
    if(d.z==='ziehen')tu({t:'ziehen'});
    else if(d.z==='ablage'){modus='ablage';zeichne();}
    else{const [r,c]=d.z.split(',').map(Number);
      if(G.phase==='zug'&&G.drawn&&G.drawn.s==='s'){sturmMein=[r,c];zeichne();return;}
      const t=G.phase==='aufdecken'?'aufdecken':G.phase==='spicken'?'spicke':G.drawn?(G.drawn.s?'fernglas':modus==='weg'?'weg':'tausch'):'ablage';
      tu({t,r,c});}
  }
});

(async function(){
  const h=[...new Uint8Array(await hash('raum:'+R))].map(x=>x.toString(16).padStart(2,'0')).join('');
  raum=h.slice(0,20);
  schluessel=await crypto.subtle.importKey('raw',await hash('schluessel:'+R),'AES-GCM',false,['encrypt','decrypt']);
  let an=false;
  net=new LiveNet.Net(empfang,c=>{
    const jetzt=c.up>0;
    if(jetzt&&!an){if(HOST)hostStand();else sende('a',{pid:ICH.pid,a:{t:'hallo'}});}
    an=jetzt;
  });
  net.sub(raum+'/c');net.sub(raum+(HOST?'/a':'/s'));
  if(HOST){(HOST.chat||[]).forEach(chatRein);S={seq:HOST.seq,G:sicht(HOST.G),acks:[],online:online(),host:ICH.pid};}
  if(LiveNet.broker==='bc'){if(HOST)hostStand();else sende('a',{pid:ICH.pid,a:{t:'hallo'}});}
  zeichne();
  if(HOST){
    Ebbe.optSetzen(HOST.G,{});if(FEST)HOST.fest=true;
    let botSah=0,botAb=0;
    setInterval(()=>{const n=HOST.G.abwurf?HOST.G.abwurf.n:0;if(n!==botSah){botSah=n;botAb=Date.now()+ABWURF_MS;}
      if(Date.now()>=botAb&&Ebbe.botWartet(HOST.G)){const vorher=HOST.G.phase;Ebbe.botZug(HOST.G);pokalPruefen(vorher);hostStand();}},1300);
  }
  /* Punktekonto: bei Fragen aus LF 3 oder 5 unter diesem Lernfeld buchen (LF 4 behält den Dateinamen als Titel) */
  if(KLASSE)window.PKK_TITEL=()=>{const o=S&&S.G&&S.G.opt;return o&&o.quiz&&o.lf&&o.lf!==4?'LF'+o.lf+' · EBBE! Quiz-Möwe':'';};
  if(KLASSE&&window.PKK)PKK.teams(()=>{
    const G=S&&S.G,ich=G&&G.players.find(p=>p.pid===ICH.pid);
    return G&&G.phase==='ende'&&ich&&G.opt.quiz&&(ich.gefragt||0)>=5?[{name:ich.name,r:ich.richtig||0,n:ich.gefragt}]:null;
  });
  let n=0;
  setInterval(()=>{n++;
    if(HOST){if(n%2===0)hostStand();}
    else{sende('a',{pid:ICH.pid,a:{t:S?'ping':'hallo'}});zeichne();}
  },3000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden){if(HOST)hostStand();else sende('a',{pid:ICH.pid,a:{t:'hallo'}});}});
})();
})();
