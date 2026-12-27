/* Gemeinsame Technik der Lernfeld-Einführungen (LF 1, 2, 4, 6–10). Alle Grafiken und Melodien sind eigene.
   Daten je Seite: window.SHOW = {art, farbe, grund:[a,b], held:[Emoji je Szene], fx:[Effekt je Szene], musik:{bpm,grund,form,leiter}, T:{lang:[klein,titel,hinweis,start, Überschrift,Text, …]}} */
(function(){
const S=window.SHOW, $=id=>document.getElementById(id), root=document.documentElement;
const NAMEN={de:'Deutsch',vi:'Tiếng Việt',ar:'العربية',tr:'Türkçe',es:'Español',ru:'Русский',pt:'Português',uk:'Українська'};
const N=S.held.length, DAUER=S.dauer||10;
root.style.setProperty('--f',S.farbe);
document.body.style.background=`linear-gradient(${S.grund[0]},${S.grund[1]})`;
const sprachen=Object.keys(S.T);
document.body.insertAdjacentHTML('afterbegin',`
<div class="schirm" id="start"><p class="u" id="s0"></p><h1 id="s1"></h1><p class="u" id="s2"></p>
<select id="sprache" aria-label="Sprache / Language">${sprachen.map(l=>`<option value="${l}">${NAMEN[l]}</option>`).join('')}</select>
<button class="gross" id="los"></button>${sprachen.length>1?'<button id="qr">📱 QR-Code</button>':''}</div>
<div id="spiel" class="aus"><div id="buehne"><canvas id="c"></canvas><div id="hud"></div><div id="held"></div></div><div id="text"></div>
<div id="leiste"><button id="zurueck">⏮</button><button id="pause">⏯</button><button id="weiter">⏭</button><button id="ton">🔊</button><button id="voll">⛶</button><button id="neu">↺</button></div></div>
<div id="qrbild" class="aus"><img src="${S.qr||''}" alt="QR-Code zum Intro"></div>`);
if(sprachen.length<2)$('sprache').hidden=true;
let sp='de',nr=0,zeit=0,laeuft=false,pause=false,teile=[],uhrz=0;
function texte(){const t=S.T[sp];root.lang=sp;$('start').dir=$('text').dir=sp==='ar'?'rtl':'ltr';['s0','s1','s2','los'].forEach((i,k)=>$(i).textContent=t[k]);}
function neustartAnim(el,k){el.classList.remove(k);void el.offsetWidth;el.classList.add(k);}
function zeige(){
  nr=Math.max(0,Math.min(N-1,nr));zeit=0;teile=[];
  $('held').textContent=S.held[nr];neustartAnim($('held'),'rein');
  $('text').innerHTML=`<h2>${S.T[sp][4+nr*2]}</h2><p>${S.T[sp][5+nr*2]}</p>`;neustartAnim($('text'),'ein');
  hud();effekt(S.fx[nr]);
}
function hud(){
  const h=$('hud'),n=nr+1;
  if(S.art==='boss')h.innerHTML=`<span>👾</span><i><b style="width:${100-nr/(N-1)*100}%"></b></i>`;
  else if(S.art==='akte')h.innerHTML=`<span>📁 ${n}/${N}</span>`;
  else h.innerHTML=Array.from({length:N},(_,i)=>`<em class="${i<=nr?'an':''}"></em>`).join('');
}
function effekt(f){
  const b=$('buehne');if(!f)return;
  if(f==='beben')neustartAnim($('spiel'),'beben');
  if(f==='blitz')neustartAnim(b,'blitz');
  if(f==='dunkel')neustartAnim(b,'dunkel');
  if(f==='alarm')neustartAnim(b,'alarm');
  if(f==='konfetti'||f==='bloecke'||f==='kisten'){
    const e=f==='kisten'?['📦','📦','🧦']:null,w=$('c').width;
    for(let i=0;i<(e?24:110);i++)teile.push({x:Math.random()*w,y:-Math.random()*$('c').height,v:120+Math.random()*220,r:6+Math.random()*(f==='bloecke'?22:8),f:`hsl(${Math.random()*360} 85% 62%)`,e:e&&e[i%3],d:Math.random()*6,rund:f==='konfetti'});
  }
}
/* Hintergrund je Thema */
const c=$('c'),g=c.getContext('2d');let alt=0;
const R=(i)=>{const x=Math.sin(i*91.7)*43758.5;return x-Math.floor(x)};
function bild(ms){
  const dt=Math.min(.05,(ms-alt)/1000||0);alt=ms;if(!pause)uhrz+=dt;
  if(c.width!==c.clientWidth||c.height!==c.clientHeight){c.width=c.clientWidth;c.height=c.clientHeight;}
  const w=c.width,h=c.height,t=uhrz;g.clearRect(0,0,w,h);g.globalAlpha=1;
  if(S.art==='bau'){const s=Math.max(28,w/26);for(let i=0;i<w/s;i++){const hoch=1+Math.floor(R(i)*(1+nr));for(let k=0;k<hoch;k++){g.fillStyle=`hsl(${(i*37+k*53)%360} 55% ${k===hoch-1?58:40}%)`;g.fillRect(i*s+1,h-(k+1)*s*.8,s-2,s*.8-2);}}}
  if(S.art==='boss'){for(let i=0;i<28;i++){g.globalAlpha=.12;g.fillStyle=S.farbe;g.beginPath();g.arc((R(i)*w+t*30*(1+R(i+9)))%w,h*R(i+3)+Math.sin(t*2+i)*14,20+R(i+5)*50*(1-nr/N),0,7);g.fill();}}
  if(S.art==='show'){for(let i=0;i<4;i++){const x=w*(i+.5)/4,z=x+Math.sin(t*1.3+i*2)*w*.18;g.globalAlpha=.2;g.fillStyle=['#ff5ca8','#35e0c2','#ffd166','#8f7bff'][i];g.beginPath();g.moveTo(x,0);g.lineTo(z-w*.09,h);g.lineTo(z+w*.09,h);g.fill();}}
  if(S.art==='liefer'){g.fillStyle='#2b2f3a';g.fillRect(0,h*.74,w,h*.26);g.fillStyle='#ffd166';for(let x=-(t*260%90);x<w;x+=90)g.fillRect(x,h*.87,48,6);g.font=`${h*.2}px serif`;g.save();g.translate((t*180)%(w+200)-100,h*.82);g.scale(-1,1);g.fillText('🚚',0,0);g.restore();}
  if(S.art==='nacht'){g.fillStyle='#000';g.fillRect(0,0,w,h);const x=w/2+Math.sin(t*.9)*w*.35,y=h/2+Math.cos(t*1.4)*h*.2,v=g.createRadialGradient(x,y,10,x,y,h*.7);v.addColorStop(0,'#fff6c855');v.addColorStop(1,'#0000');g.fillStyle=v;g.fillRect(0,0,w,h);g.strokeStyle='#ffffff18';g.lineWidth=5;for(let i=1;i<4;i++){g.beginPath();g.moveTo(0,h*i/4);g.lineTo(w,h*i/4);g.stroke();}}
  if(S.art==='akte'){g.strokeStyle='#e5484d';g.lineWidth=2;const P=i=>[w*(.08+.84*R(i)),h*(.12+.76*R(i+20))];g.beginPath();for(let i=0;i<=nr+2;i++){const [x,y]=P(i);i?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();for(let i=0;i<=nr+2;i++){const [x,y]=P(i);g.fillStyle='#e9dfc4';g.fillRect(x-24,y-18,48,36);g.fillStyle='#e5484d';g.beginPath();g.arc(x,y-18,6,0,7);g.fill();}}
  if(S.art==='arena'){const r=Math.max(w,h)*(1-nr/(N+1))*.55;g.strokeStyle=S.farbe;g.lineWidth=6;g.beginPath();g.arc(w/2,h/2,r+Math.sin(t*3)*5,0,7);g.stroke();g.font=`${h*.11}px serif`;for(let i=0;i<9;i++)g.fillText('🏷️',R(i)*w,(R(i+4)*h+t*40*(1+R(i)))%(h+40));}
  if(S.art==='stress'){g.strokeStyle=S.farbe;g.lineWidth=4;g.beginPath();for(let x=0;x<=w;x+=8){const p=(x+t*220)%300,a=p<40?Math.sin(p/40*Math.PI*2)*h*.3*(.4+nr/N):0;x?g.lineTo(x,h*.8-a):g.moveTo(x,h*.8-a);}g.stroke();}
  teile=teile.filter(p=>p.y<h+40);
  for(const p of teile){if(!pause){p.y+=p.v*dt;p.d+=dt*4;}g.globalAlpha=1;g.fillStyle=p.f;if(p.e){g.font='34px serif';g.fillText(p.e,p.x,p.y);}else if(p.rund)g.fillRect(p.x+Math.sin(p.d)*14,p.y,p.r,p.r*.6);else g.fillRect(p.x,p.y,p.r,p.r);}
  requestAnimationFrame(bild);
}
/* Eigene Melodien, im Browser erzeugt */
let ac,laut,uhr,takt=0,naechst=0,stumm=false;
const M=S.musik, hz=n=>440*Math.pow(2,(n-69)/12);
function note(n,w,d,art,p,ziel){const o=ac.createOscillator(),a=ac.createGain();o.type=art;o.frequency.setValueAtTime(hz(n),w);if(ziel!==undefined)o.frequency.exponentialRampToValueAtTime(hz(ziel),w+d);a.gain.setValueAtTime(0,w);a.gain.linearRampToValueAtTime(p,w+.01);a.gain.exponentialRampToValueAtTime(.001,w+d);o.connect(a).connect(laut);o.start(w);o.stop(w+d+.05);}
function plane(){const s=30/M.bpm;while(naechst<ac.currentTime+.3){const i=takt%8,akk=[0,3,4,2][(takt/8|0)%4],ton=k=>M.grund+M.leiter[(akk+k)%M.leiter.length]+12*Math.floor((akk+k)/M.leiter.length);
  note(ton(M.form[i])+12,naechst,s*1.4,M.klang,.08);
  if(i===0||i===4)note(ton(0)-12,naechst,s*3,'sine',.22);
  if(M.bumm&&i%2===0)note(40,naechst,.15,'sine',.4,24);
  if(M.bumm&&i%4===2)note(96,naechst,.04,'square',.025);
  if(takt>=16&&i%3===0)note(ton(M.form[(i+3)%8]+2)+12,naechst,s*2.5,'triangle',.07);
  takt++;naechst+=s;}}
function musik(){if(!ac){const K=window.AudioContext||window.webkitAudioContext;if(!K)return;ac=new K();laut=ac.createGain();laut.connect(ac.destination);}clearInterval(uhr);ac.resume();laut.gain.value=stumm?0:.75;takt=0;naechst=ac.currentTime+.1;uhr=setInterval(plane,100);}
function halt(){pause=!pause;if(ac)pause?ac.suspend():ac.resume();}
setInterval(()=>{if(!laeuft||pause)return;zeit+=.1;if(zeit>=DAUER){if(nr<N-1){nr++;zeige();}else{laeuft=false;clearInterval(uhr);}}},100);
function blaettern(d){nr+=d;if(!laeuft){laeuft=true;musik();}if(pause)halt();zeige();}
$('los').onclick=()=>{$('start').classList.add('aus');$('spiel').classList.remove('aus');nr=0;pause=false;laeuft=true;musik();zeige();};
$('sprache').onchange=e=>{sp=e.target.value;texte();};
$('pause').onclick=halt;$('buehne').onclick=halt;$('weiter').onclick=()=>blaettern(1);$('zurueck').onclick=()=>blaettern(-1);
$('neu').onclick=()=>{laeuft=false;clearInterval(uhr);teile=[];$('spiel').classList.add('aus');$('start').classList.remove('aus');};
$('ton').onclick=()=>{stumm=!stumm;if(laut)laut.gain.value=stumm?0:.75;$('ton').textContent=stumm?'🔇':'🔊';};
if($('qr'))$('qr').onclick=()=>$('qrbild').classList.remove('aus');$('qrbild').onclick=()=>$('qrbild').classList.add('aus');
addEventListener('keydown',e=>{if(!laeuft)return;if(e.code==='Space'){e.preventDefault();e.target.blur?.();halt();}if(e.code==='ArrowRight')blaettern(1);if(e.code==='ArrowLeft')blaettern(-1);});
const wahl=new URLSearchParams(location.search).get('lang');if(S.T[wahl]){sp=wahl;$('sprache').value=sp;}
window.INTRO={geh(l,i){sp=l;texte();nr=i;zeige();}};
texte();requestAnimationFrame(bild);
})();
