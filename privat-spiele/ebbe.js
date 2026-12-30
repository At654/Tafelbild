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
const FARBE=[['#d93a3a','🦀','Krabbe'],['#e8761a','🦐','Garnele'],['#c79a00','⭐','Seestern'],['#2e9e56','🐢','Schildkröte'],['#0f97a8','🐳','Wal'],['#2b5cc4','⚓','Anker'],['#8a4bc4','🐙','Krake'],['#d0478e','🐚','Muschel']];
const zahl=v=>v<0?'−'+(-v):String(v);

/* ---------- Titelseite ---------- */
function titel(inhalt){
  app.innerHTML=`<div class="mitte"><h1>EBBE!</h1><p class="unter">Die Möwe will weniger.<br>Das Kartenspiel, bei dem Angeber verlieren.</p>${TITELBILD}${inhalt}</div>`;
}
const REGELN=`<details class="box"><summary>So wird gespielt</summary><ul>
<li><b>Ziel:</b> so wenige Punkte wie möglich. Die Karten zählen −1 bis 11.</li>
<li>Alle haben 9 verdeckte Karten (3 × 3) und decken 2 auf. Die höchste Summe beginnt.</li>
<li><b>Dein Zug:</b> die offene Ablagekarte gegen eine deiner Karten tauschen <b>oder</b> ziehen. Die gezogene Karte tauschst du ein oder wirfst sie weg und deckst dafür eine Karte auf.</li>
<li><b>Möwenklau:</b> 3 gleiche Farben in einer Reihe, Spalte oder Diagonale darfst du sofort abwerfen.</li>
<li>Hat jemand alles offen, sind die anderen noch einmal dran. Hat diese Person dann <b>nicht allein</b> die wenigsten Punkte, zählen ihre Punkte doppelt (nur bei Punkten über 0).</li>
<li>Hat jemand 100 Punkte oder mehr, ist Schluss. Die wenigsten Punkte gewinnen.</li></ul></details>`;

if(!R){
  if(!Zugang.ok()){
    titel(`<div class="box"><p>Zum Mitspielen brauchst du den <b>Einladungslink</b>. Frag die Person, die das Spiel eröffnet.</p><p><a href="index.html">Ich bin die Gastgeberin →</a></p></div>`);
    return;
  }
  const alt=lies('ebbe_letzter');
  titel(`<button class="gelb breit" id="neu">Neues Spiel eröffnen</button>${alt&&lies('ebbe_host_'+alt)?'<button class="breit" id="weiterspielen">Letztes Spiel fortsetzen</button>':''}${REGELN}`);
  const los=r=>{location.hash='r='+r;location.reload();};
  $('neu').onclick=()=>{const r=LiveNet.rnd(16);schreib('ebbe_host_'+r,{G:Ebbe.neu(),seq:0,chat:[]});schreib('ebbe_letzter',r);los(r);};
  if($('weiterspielen'))$('weiterspielen').onclick=()=>los(alt);
  return;
}
window.addEventListener('hashchange',()=>location.reload());

/* ---------- Identität, Schlüssel, Netz ---------- */
const P=Q.get('p')||''; /* nur zum Testen: zwei Personen in einem Browser */
let ICH=lies('ebbe_ich_'+R+P);
if(!ICH){ICH={pid:'p'+LiveNet.rnd(10),name:''};schreib('ebbe_ich_'+R+P,ICH);}
const gemerkt=(lies('ebbe_name')||'');
const HOST=P?null:lies('ebbe_host_'+R);
const einladung=location.origin+location.pathname+'#r='+R;

let schluessel=null,raum='',net=null;
const b64=u=>{let s='';for(const x of u)s+=String.fromCharCode(x);return btoa(s);};
const unb64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const hash=t=>crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));
async function sende(topic,obj,retain){
  const iv=crypto.getRandomValues(new Uint8Array(12));
  const d=await crypto.subtle.encrypt({name:'AES-GCM',iv},schluessel,new TextEncoder().encode(JSON.stringify(obj)));
  net.pub(raum+'/'+topic,{i:b64(iv),d:b64(new Uint8Array(d))},retain);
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
  const k=x=>x?(x.o?x:{o:false}):null;
  return Object.assign({},G,{ziel:G.ziel.length,ablage:G.ablage.slice(-1),ablageN:G.ablage.length,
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
  if(a.t==='join'){const g=HOST.G.players.find(p=>p.name.toLowerCase()===String(a.name||'').trim().toLowerCase());a.uebernehmen=!!g&&!online().includes(g.pid);}
  const vorher=HOST.G.phase;
  Ebbe.aktion(HOST.G,m.pid,a);
  pokalPruefen(vorher);
  hostStand();
}

/* Sieg für den Spieleabend-Pokal merken */
function pokalPruefen(vorher){
  if(HOST.G.phase!=='ende'||vorher==='ende'||!window.Pokal)return;
  const best=Math.min(...HOST.G.players.map(p=>p.total));Pokal.sieg(HOST.G.players.filter(p=>p.total===best).map(p=>p.name));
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
const chat=new Map();let ungelesen=0;
function chatRein(m){
  if(!m||!m.id||chat.has(m.id))return;
  const n={id:String(m.id),pid:String(m.pid),name:String(m.name).slice(0,16),text:String(m.text).slice(0,240),ts:+m.ts||0};
  chat.set(n.id,n);
  if(HOST){HOST.chat.push(n);HOST.chat=HOST.chat.slice(-30);schreib('ebbe_host_'+R,HOST);}
  if($('chat').hidden&&n.pid!==ICH.pid&&Date.now()-n.ts<60000)ungelesen++;
  chatZeichnen();
}
function chatZeichnen(){
  const v=$('verlauf');
  v.innerHTML=[...chat.values()].sort((a,b)=>a.ts-b.ts).slice(-60).map(m=>`<div class="m${m.pid===ICH.pid?' ich2':''}"><b>${esc(m.name)}</b>${esc(m.text)}</div>`).join('')||'<p>Noch ist es still am Deich.</p>';
  v.scrollTop=v.scrollHeight;
  $('neuZahl').hidden=!ungelesen;$('neuZahl').textContent=ungelesen;
}
function schreibe(text){
  text=text.trim();if(!text||!ICH.name)return;
  const m={id:LiveNet.rnd(10),pid:ICH.pid,name:ICH.name,text:text.slice(0,240),ts:Date.now()};
  chatRein(m);sende('c',m);
}
$('knopfChat').onclick=()=>{$('chat').hidden=false;ungelesen=0;chatZeichnen();};
$('chatZu').onclick=()=>{$('chat').hidden=true;};
$('chatForm').onsubmit=e=>{e.preventDefault();schreibe($('chatText').value);$('chatText').value='';};
['😂','😱','👏','🙈','Moin!','Frechheit!','Gut gespielt!','Du bist dran 🕰️'].forEach(t=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=()=>schreibe(t);$('schnell').appendChild(b);});

/* ---------- Anzeige ---------- */
function karte(k,opt){
  opt=opt||{};const d=opt.klick?` data-z="${opt.klick}"`:'',cls=(opt.klick?' wahl':'')+(opt.klau?' klau':''),tag=opt.klick?'button':(opt.btn?'button':'div');
  if(!k)return `<div class="k leer"></div>`;
  if(!k.o&&k.v===undefined)return `<${tag} class="k zu${cls}"${d} aria-label="verdeckte Karte"><span>🐦</span></${tag}>`;
  const f=FARBE[k.c];
  return `<${tag} class="k${cls}"${d} aria-label="${zahl(k.v)}, ${f[2]}"><span style="background:${f[0]}">${zahl(k.v)}<i>${f[1]}</i></span></${tag}>`;
}
function tisch(p,klickbar,klau){
  if(!p.grid.length)return '<p>alles abgeräumt 🎉</p>';
  return `<div class="tisch" style="grid-template-columns:repeat(${p.grid[0].length},max-content)">${p.grid.map((z,r)=>z.map((k,c)=>karte(k,{klick:klickbar&&klickbar(k,r,c)?r+','+c:'',klau:klau&&klau.has(r+','+c)})).join('')).join('')}</div>`;
}
function einladen(){
  return `<div class="box"><b>Andere einladen:</b><div class="reihe" style="margin-top:8px"><button class="gelb" id="teilen">Link teilen</button><button id="kopieren">Link kopieren</button></div><canvas id="qr" width="330" height="330"></canvas><p class="link">${esc(einladung)}</p></div>`;
}
function einladenBinden(){
  if(!$('teilen'))return;
  const kopieren=()=>navigator.clipboard.writeText(einladung).then(()=>{$('kopieren').textContent='Kopiert ✓';},()=>{prompt('Link kopieren:',einladung);});
  $('kopieren').onclick=kopieren;
  $('teilen').onclick=()=>{if(navigator.share)navigator.share({title:'EBBE!',text:'Komm, wir spielen EBBE!',url:einladung}).catch(()=>{});else kopieren();};
  const cv=$('qr'),x=cv.getContext('2d'),q=new QRLib.QRCode(-1,QRLib.ECL.M);q.addData(einladung);q.make();
  const n=q.getModuleCount(),z=Math.floor(cv.width/(n+4)),o=Math.floor((cv.width-z*n)/2);
  x.fillStyle='#fff';x.fillRect(0,0,cv.width,cv.height);x.fillStyle='#000';
  for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(q.isDark(r,c))x.fillRect(o+c*z,o+r*z,z,z);
}

let start=false,modus=null,modusZug=-1,letzterKnall=null,bild='';
function knall(e){
  const k=$('knall');
  k.innerHTML=e.art==='klau'?'<div class="v">🐦🃏</div><div>MÖWENKLAU!</div>':`<div>${esc(e.text)}</div>`;
  clearTimeout(knall.t);knall.t=setTimeout(()=>{k.innerHTML='';},2300);
}
function setze(html){if(html===bild)return false;bild=html;app.innerHTML=html;return true;}
function zeichne(){
  const G=S&&S.G,ich=G&&G.players.find(p=>p.pid===ICH.pid);
  $('knopfChat').hidden=!(ich&&start);
  if(G&&G.ereignis){if(letzterKnall!==null&&G.ereignis.n>letzterKnall)knall(G.ereignis);letzterKnall=G.ereignis.n;}
  else if(G&&letzterKnall===null)letzterKnall=0;

  if(!start){ /* erste Seite: Titel */
    if($('los'))return;
    titel(`<button class="gelb breit" id="los">Leinen los!</button>${REGELN}`);
    $('los').onclick=()=>{start=true;bild='';zeichne();};
    return;
  }
  if(!ich){ /* Name wählen */
    const laeuft=G&&G.phase!=='lobby';
    const status=!G?'Suche das Spiel …':laeuft?'Das Spiel läuft schon. Warst du dabei, gib genau deinen alten Namen ein.':G.players.length?'Schon an Bord: '+G.players.map(p=>p.name).join(', '):'Du bist die erste Person.';
    if($('nameForm')){$('status').textContent=status;return;}
    titel(`<form id="nameForm" class="box"><label for="name"><b>Wie heißt du?</b></label><input type="text" id="name" maxlength="16" autocomplete="nickname" value="${esc(ICH.name||gemerkt)}" placeholder="z. B. Käpt’n Kerstin" required><button class="gelb breit">Mitspielen</button><p id="status">${esc(status)}</p></form>`);
    bild='';
    $('nameForm').onsubmit=e=>{e.preventDefault();const n=$('name').value.trim();if(!n)return;ICH.name=n;schreib('ebbe_ich_'+R+P,ICH);schreib('ebbe_name',n);tu({t:'join',name:n});};
    return;
  }
  if(ICH.name!==ich.name){ICH.name=ich.name;schreib('ebbe_ich_'+R+P,ICH);}
  const chef=!!HOST,gastgeber=G.players.find(p=>p.pid===S.host);
  const weg=!chef&&Date.now()-letzterStand>13000;
  const wegText=weg?`<div class="hinweis">⚠️ Keine Verbindung zu ${esc(gastgeber?gastgeber.name:'der Gastgeberin')}. Das Spiel muss dort geöffnet bleiben.</div>`:'';

  if(G.phase==='lobby'){
    if(setze(`${wegText}<div class="mitte"><h2>Wer ist an Bord?</h2><ul class="namen">${G.players.map(p=>`<li>${esc(p.name)}${p.pid===ICH.pid?' (du)':''}<span>${p.pid===S.host?'⚓ Gastgeber:in':S.online.includes(p.pid)?'🟢':'⚪'}</span></li>`).join('')}</ul>
    ${chef?`<button class="gelb breit" id="startK" ${G.players.length<2?'disabled':''}>${G.players.length<2?'Es fehlt noch jemand':'Spiel starten'}</button>`:`<div class="hinweis warte">Gleich geht’s los – die Gastgeberin startet.</div>`}${einladen()}</div>`)){
      einladenBinden();if($('startK'))$('startK').onclick=()=>tu({t:'start'});
    }
    return;
  }

  if(G.phase==='runde'||G.phase==='ende'){
    const rang=[...G.players].sort((a,b)=>a.total-b.total),best=rang[0].total;
    const sieger=rang.filter(p=>p.total===best).map(p=>p.name).join(' und ');
    const ender=G.players.find(p=>p.pid===G.ergebnis.ender);
    setze(`${wegText}<div class="hinweis">${G.phase==='ende'?'🏆 '+esc(sieger)+(rang.filter(p=>p.total===best).length>1?' gewinnen':' gewinnt')+'! Die Möwe verneigt sich.':'Runde '+G.runde+' ist vorbei'}${G.ergebnis.doppelt&&ender?`<br><small>Zu früh gefreut: ${esc(ender.name)} bekommt doppelte Punkte.</small>`:''}</div>
    <div class="box"><table><tr><th>Name</th><th>diese Runde</th><th>gesamt</th></tr>${rang.map(p=>`<tr><td>${esc(p.name)}</td><td>${p.runde}</td><td><b>${p.total}</b></td></tr>`).join('')}</table></div>
    <div class="andere">${G.players.map(p=>`<div class="box"><b>${esc(p.name)}</b>${tisch(p)}</div>`).join('')}</div>
    <div class="mitte">${chef?`<button class="gelb breit" data-a="${G.phase==='ende'?'nochmal':'weiter'}">${G.phase==='ende'?'Noch ein Spiel':'Nächste Runde'}</button>`:'<div class="hinweis warte">Die Gastgeberin macht gleich weiter.</div>'}</div>`);
    return;
  }

  const dran=G.players[G.dran],ichDran=G.phase!=='aufdecken'&&dran.pid===ICH.pid,warte=!!offenA;
  if(modusZug!==G.zug||!G.drawn){modus=null;modusZug=G.zug;}
  let hinweis='',klick=null,klau=null,knoepfe='';
  if(G.phase==='aufdecken'){
    const n=Ebbe.offen(ich.grid);
    if(n<2){hinweis=`Decke noch ${2-n} Karte${n?'':'n'} auf.`;klick=k=>!k.o;}else hinweis='Warte, bis alle 2 Karten aufgedeckt haben.';
  }else if(G.phase==='zug'){
    if(!ichDran)hinweis=`${esc(dran.name)} ist dran${G.drawn?' und hat eine Karte gezogen':''}.`;
    else if(!G.drawn){
      if(modus==='ablage'){hinweis='Welche deiner Karten soll weg?';klick=k=>!!k;knoepfe='<button data-m="">Doch nicht</button>';}
      else hinweis='Du bist dran! Tippe auf den Ziehstapel oder auf die Ablage.';
    }else{
      if(modus==='weg'){hinweis='Welche verdeckte Karte deckst du auf?';klick=k=>k&&!k.o;knoepfe='<button data-m="">Zurück</button>';}
      else{hinweis='Tippe die Karte an, die du ersetzen willst …';klick=k=>!!k;knoepfe='<button class="gelb" data-m="weg">… oder wegwerfen und eine aufdecken</button>';}
    }
  }else if(G.phase==='hilo'){
    const H=G.hilo;
    if(!ichDran)hinweis=`${esc(dran.name)} hat einen Möwenklau …`;
    else if(H.schieben){hinweis='Wie sollen die Karten zusammenrutschen?';knoepfe='<button class="gelb" data-s="hoch">↕ senkrecht (2 Reihen)</button><button class="gelb" data-s="seit">↔ waagerecht (2 Spalten)</button>';}
    else{
      klau=new Set();H.linien.forEach(l=>l.z.forEach(z=>klau.add(z.join(','))));
      hinweis='MÖWENKLAU! 3 gleiche Farben – willst du sie loswerden?';
      const art={reihe:'Reihe',spalte:'Spalte',diagonal:'Diagonale'};
      knoepfe=H.linien.map((l,i)=>`<button class="gelb" data-k="${i}">${art[l.art]} abwerfen ${l.z.map(([r,c])=>zahl(ich.grid[r][c].v)).join(' · ')}</button>`).join('')+(H.pflicht?'':'<button data-a="liegen">Liegen lassen</button>');
    }
  }
  if(warte){klick=null;knoepfe='';hinweis='Wird gesendet …';}
  const meinZug=ichDran&&G.phase==='zug'&&!warte;
  const oben=G.ablage[0];
  const ziehStapel=`<div>${karte({o:false},{klick:meinZug&&!G.drawn&&!modus?'ziehen':'',btn:true})}Ziehstapel</div>`;
  const ablageStapel=`<div>${oben?karte(Object.assign({o:true},oben),{klick:meinZug&&!G.drawn&&!modus?'ablage':'',btn:true}):'<div class="k leer"></div>'}Ablage</div>`;
  const gezogen=G.drawn?`<div>${ichDran?karte(Object.assign({o:true},G.drawn)):karte({o:false})}gezogen</div>`:'';
  const fehlt=G.phase!=='aufdecken'&&!S.online.includes(dran.pid)&&dran.pid!==ICH.pid;
  setze(`${wegText}<div class="kopf"><span>Runde ${G.runde}</span><span>${G.players.map(p=>`${esc(p.name)}: <b>${p.total}</b>`).join(' · ')}</span></div>
  <div class="andere">${G.players.filter(p=>p.pid!==ICH.pid).map(p=>`<div class="box${G.phase!=='aufdecken'&&p===dran?' dran':''}"><b>${esc(p.name)}</b> ${S.online.includes(p.pid)?'':'⚪'}${tisch(p)}<small>offen: ${Ebbe.offeneSumme(p.grid)}</small></div>`).join('')}</div>
  <div class="stapel">${ziehStapel}${ablageStapel}${gezogen}</div>
  <div class="hinweis${ichDran||(G.phase==='aufdecken'&&klick)?'':' warte'}" role="status">${hinweis}</div>
  ${knoepfe?`<div class="reihe">${knoepfe}</div>`:''}
  <div class="ich">${tisch(ich,klick,klau)}<p class="log">deine offenen Punkte: <b>${Ebbe.offeneSumme(ich.grid)}</b></p></div>
  <p class="log">${G.log.slice(-3).map(esc).join('<br>')}</p>
  ${chef&&(fehlt||G.phase==='aufdecken')?`<div class="reihe"><button id="auto">⏭ ${G.phase==='aufdecken'?'Für Fehlende aufdecken':esc(dran.name)+' ist weg – Zug übernehmen'}</button></div>`:''}`);
  if($('auto'))$('auto').onclick=()=>{if(confirm('Wirklich für die anderen weiterspielen?')){const vorher=HOST.G.phase;Ebbe.automatisch(HOST.G);pokalPruefen(vorher);hostStand();}};
}

app.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||!S||offenA)return;
  const G=S.G,d=b.dataset;
  if(d.a)tu({t:d.a});
  else if(d.m!==undefined){modus=d.m||null;zeichne();}
  else if(d.s)tu({t:'schieben',d:d.s});
  else if(d.k!==undefined)tu({t:'klau',i:+d.k});
  else if(d.z){
    if(d.z==='ziehen')tu({t:'ziehen'});
    else if(d.z==='ablage'){modus='ablage';zeichne();}
    else{const [r,c]=d.z.split(',').map(Number);
      const t=G.phase==='aufdecken'?'aufdecken':G.drawn?(modus==='weg'?'weg':'tausch'):'ablage';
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
  let n=0;
  setInterval(()=>{n++;
    if(HOST){if(n%2===0)hostStand();}
    else{sende('a',{pid:ICH.pid,a:{t:S?'ping':'hallo'}});zeichne();}
  },3000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden){if(HOST)hostStand();else sende('a',{pid:ICH.pid,a:{t:'hallo'}});}});
})();
})();
