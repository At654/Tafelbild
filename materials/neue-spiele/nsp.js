/* Gemeinsame Bausteine der „Neuen Spiele zum Testen“: Sounds, Spielerwahl, Übergabe, Hilfe, Konfetti */
(function(){
var NSP=window.NSP={};
NSP.$=function(s,r){return (r||document).querySelector(s);};
NSP.esc=function(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});};
NSP.shuffle=function(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;};
NSP.rnd=function(n){return Math.floor(Math.random()*n);};
NSP.pick=function(a){return a[NSP.rnd(a.length)];};
NSP.eur=function(c){return (c/100).toLocaleString('de-DE',{minimumFractionDigits:2,maximumFractionDigits:2})+' €';}; /* Cent → Text */
NSP.eurf=function(x){return x.toLocaleString('de-DE',{minimumFractionDigits:2,maximumFractionDigits:2})+' €';};
NSP.AV=['🦊','🐼','🐸','🦁'];
NSP.COL=['#e11d48','#2563eb','#16a34a','#f59e0b'];
NSP.COLN=['Rot','Blau','Grün','Orange'];

/* ---------- Sound (Web Audio, keine Dateien nötig) ---------- */
var ac=null,muted=false;try{muted=localStorage.getItem('nsp:mute')==='1';}catch(e){}
function ctx(){if(!ac){var C=window.AudioContext||window.webkitAudioContext;if(C)ac=new C();}if(ac&&ac.state==='suspended')ac.resume();return ac;}
function tone(f,t0,d,vol,type){var a=ctx();if(!a||muted)return;var o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.value=f;
 var t=a.currentTime+(t0||0);g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol||.3,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);
 o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d+.05);}
NSP.snd={
 /* Tisch-Klingel: heller „Ding-Ding“ mit Obertönen */
 klingel:function(){[0,.17].forEach(function(t){tone(2093,t,.9,.28);tone(3136,t,.6,.14);tone(4186,t,.35,.07);tone(1568,t,1,.2);});},
 ding:function(){tone(1318,0,.5,.25);tone(1976,0,.35,.1);},
 ok:function(){tone(660,0,.14,.25,'triangle');tone(880,.12,.14,.25,'triangle');tone(1320,.24,.3,.25,'triangle');},
 fail:function(){tone(220,0,.25,.3,'sawtooth');tone(165,.2,.4,.3,'sawtooth');},
 tick:function(){tone(900,0,.05,.12,'square');},
 wuerfel:function(){for(var i=0;i<6;i++)tone(300+Math.random()*400,i*.06,.05,.12,'square');},
 fanfare:function(){[523,659,784,1047].forEach(function(f,i){tone(f,i*.13,.3,.25,'triangle');});tone(1568,.55,.7,.25,'triangle');},
 kasse:function(){tone(1500,0,.08,.2,'square');tone(2000,.08,.08,.2,'square');tone(900,.2,.35,.25,'triangle');},
 hammer:function(){tone(180,0,.12,.4,'square');tone(120,.05,.18,.4,'square');}
};
NSP.unlock=function(){ctx();};
document.addEventListener('pointerdown',function(){ctx();},{once:true});
function muteBtn(){var b=document.createElement('button');b.id='nspmute';b.setAttribute('aria-label','Ton an/aus');
 function sh(){b.textContent=muted?'🔇':'🔊';}sh();b.onclick=function(){muted=!muted;try{localStorage.setItem('nsp:mute',muted?'1':'0');}catch(e){}sh();if(!muted)NSP.snd.ding();};document.body.appendChild(b);}
window.addEventListener('DOMContentLoaded',muteBtn);

/* ---------- Toast, Modal ---------- */
NSP.toast=function(t,ms){var d=document.createElement('div');d.className='toast popin';d.innerHTML=t;document.body.appendChild(d);setTimeout(function(){d.remove();},ms||2200);};
NSP.modal=function(html,btns){
 var m=document.createElement('div');m.className='modal';var h='<div class="popin">'+html+'<div class="row" style="margin-top:14px;justify-content:flex-end">';
 (btns||[{t:'OK'}]).forEach(function(b,i){h+='<button class="btn '+(b.cls||'')+'" data-i="'+i+'">'+b.t+'</button>';});
 m.innerHTML=h+'</div></div>';document.body.appendChild(m);
 m.addEventListener('click',function(e){var b=e.target.closest('button[data-i]');if(!b)return;var f=(btns||[{}])[+b.dataset.i];m.remove();if(f&&f.f)f.f();});
 return m;};
NSP.hilfe=function(titel,punkte){NSP.modal('<h3>📖 Spielregeln – '+NSP.esc(titel)+'</h3><ol>'+punkte.map(function(p){return '<li>'+p+'</li>';}).join('')+'</ol>',[{t:'Los geht’s',cls:'ok'}]);};

/* ---------- Spielerwahl ----------
 NSP.setup(host,{titel,intro,min,max,bots:true,defBots:[0,1,1,1],optionen:[{id,label,werte:[[wert,text],..],def}],regeln:[..]},cb(players,opts)) */
NSP.setup=function(host,c,cb){
 var min=c.min||2,max=c.max||4,n=Math.max(min,Math.min(c.n||min,max)),bots=c.defBots||[0,0,0,0],opts={};
 (c.optionen||[]).forEach(function(o){opts[o.id]=o.def;});
 var names=[];
 function draw(){
  var h='<div class="card setup popin"><h2>'+NSP.esc(c.titel)+'</h2><p style="margin:0 0 10px;color:var(--mut)">'+(c.intro||'')+'</p>';
  h+='<div class="opt"><b>Wie viele spielen?</b><div class="seg" id="sn">';for(var i=min;i<=max;i++)h+='<button data-n="'+i+'" class="'+(i===n?'on':'')+'">'+i+'</button>';h+='</div></div>';
  for(var k=0;k<n;k++){h+='<div class="seat pc'+k+'"><span class="av">'+NSP.AV[k]+'</span><input type="text" data-k="'+k+'" maxlength="14" value="'+NSP.esc(names[k]||((c.teams?'Team ':'Spieler ')+(k+1)))+'" aria-label="Name">';
   if(c.bots)h+='<span class="seg" data-b="'+k+'"><button data-v="0" class="'+(!bots[k]?'on':'')+'">👤 Mensch</button><button data-v="1" class="'+(bots[k]?'on':'')+'">💻 Computer</button></span>';
   h+='</div>';}
  (c.optionen||[]).forEach(function(o){h+='<div class="opt"><b>'+o.label+'</b><div class="seg" data-o="'+o.id+'">';o.werte.forEach(function(w){h+='<button data-v="'+NSP.esc(w[0])+'" class="'+(String(opts[o.id])===String(w[0])?'on':'')+'">'+w[1]+'</button>';});h+='</div></div>';});
  h+='<div class="row" style="margin-top:14px"><button class="btn ok" id="go">▶ Spiel starten</button>'+(c.regeln?'<button class="btn grey" id="rg">📖 Spielregeln</button>':'')+'</div></div>';
  host.innerHTML=h;
  host.querySelectorAll('input[data-k]').forEach(function(i){i.oninput=function(){names[+i.dataset.k]=i.value;};});
  host.querySelector('#sn').onclick=function(e){var b=e.target.closest('button');if(!b)return;n=+b.dataset.n;draw();};
  host.querySelectorAll('[data-b]').forEach(function(s){s.onclick=function(e){var b=e.target.closest('button');if(!b)return;bots[+s.dataset.b]=+b.dataset.v;draw();};});
  host.querySelectorAll('[data-o]').forEach(function(s){s.onclick=function(e){var b=e.target.closest('button');if(!b)return;var o=(c.optionen||[]).filter(function(x){return x.id===s.dataset.o;})[0];
    var wv=o.werte.filter(function(w){return String(w[0])===b.dataset.v;})[0][0];opts[o.id]=wv;draw();};});
  var rg=host.querySelector('#rg');if(rg)rg.onclick=function(){NSP.hilfe(c.titel,c.regeln);};
  host.querySelector('#go').onclick=function(){
   NSP.unlock();var pl=[];for(var k=0;k<n;k++)pl.push({id:k,name:((names[k]||'').trim()||((c.teams?'Team ':'Spieler ')+(k+1))),bot:!!(c.bots&&bots[k]),score:0,av:NSP.AV[k],col:NSP.COL[k]});
   if(c.bots&&pl.every(function(p){return p.bot;})){pl[0].bot=false;}
   cb(pl,opts);};
 }
 draw();
};
/* Anzeigetafel */
NSP.board=function(pl,cur,fmt){return '<div class="score">'+pl.map(function(p,i){return '<div class="pl pc'+i+(i===cur?' cur':'')+'"><span>'+p.av+' '+NSP.esc(p.name)+(p.bot?' 💻':'')+'</span><b>'+(fmt?fmt(p):p.score)+'</b></div>';}).join('')+'</div>';};
/* Übergabe-Bildschirm: verhindert Mitlesen, wenn das Gerät weitergegeben wird */
NSP.cover=function(p,text,cb,btn){NSP.unlock();var d=document.createElement('div');d.className='cover';d.style.background='rgba(15,23,42,.97)';
 d.innerHTML='<div style="font-size:4rem">'+p.av+'</div><h2 style="color:'+p.col+';filter:brightness(1.6)">'+NSP.esc(p.name)+'</h2><p>'+(text||'Bitte das Gerät weitergeben. Die anderen schauen weg!')+'</p><button class="btn ok" style="font-size:1.3rem;padding:16px 34px">'+(btn||'Ich bin dran – anzeigen')+'</button>';
 document.body.appendChild(d);d.querySelector('button').onclick=function(){d.remove();cb();};};
/* Konfetti */
NSP.confetti=function(ms){var c=document.createElement('canvas');c.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:99';document.body.appendChild(c);
 var W=c.width=innerWidth,H=c.height=innerHeight,x=c.getContext('2d'),P=[],cols=['#e11d48','#2563eb','#16a34a','#f59e0b','#7c3aed','#06b6d4'];
 for(var i=0;i<140;i++)P.push({x:Math.random()*W,y:-Math.random()*H*.6,vx:(Math.random()-.5)*3,vy:2+Math.random()*4,s:5+Math.random()*7,c:cols[i%6],r:Math.random()*6});
 var t0=Date.now();(function f(){x.clearRect(0,0,W,H);P.forEach(function(p){p.x+=p.vx;p.y+=p.vy;p.r+=.15;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);x.restore();});
  if(Date.now()-t0<(ms||3500))requestAnimationFrame(f);else c.remove();})();};
/* Rangliste am Ende */
NSP.ende=function(host,pl,opt){opt=opt||{};var s=pl.slice().sort(function(a,b){return b.score-a.score;});var top=s[0].score;var med=['🥇','🥈','🥉','4.'];
 NSP.snd.fanfare();NSP.confetti();
 host.innerHTML='<div class="card popin" style="text-align:center"><h2 style="font-size:2rem;margin:0">🏆 '+(s.filter(function(p){return p.score===top;}).length>1?'Unentschieden!':NSP.esc(s[0].name)+' gewinnt!')+'</h2>'+
 s.map(function(p,i){return '<div class="score"><div class="pl pc'+p.id+'" style="font-size:1.2rem"><span>'+med[i]+' '+p.av+' '+NSP.esc(p.name)+'</span><b>'+(opt.fmt?opt.fmt(p):p.score)+(opt.einheit||'')+'</b></div></div>';}).join('')+
 (opt.extra||'')+'<div class="row" style="justify-content:center;margin-top:14px"><button class="btn ok" onclick="location.reload()">🔁 Nochmal spielen</button></div></div>';};
/* Spielvorlage: Kopf */
NSP.kopf=function(titel,tag){document.write('<header class="nsp"><h1>'+titel+'</h1><span class="tag">'+tag+'</span><button class="hbtn" id="hrg">📖 Regeln</button><button class="hbtn" onclick="location.reload()">↺ Neu</button></header>');};
})();

/* Sprachhilfe: Übersetzung unter dem deutschen Text (vi, ar, tr, es, pt, ru) */
NSP.LANGNAMES={vi:'Tiếng Việt',ar:'العربية',tr:'Türkçe',es:'Español',pt:'Português',ru:'Русский'};
NSP.spr=function(codes){return {id:'sprache',label:'🌍 Übersetzung anzeigen',def:'de',werte:[['de','Nur Deutsch']].concat(codes.map(function(c){return [c,NSP.LANGNAMES[c]];}))};};
NSP.tl=function(txt,lang){return (txt&&lang&&lang!=='de')?'<div class="tl" lang="'+lang+'"'+(lang==='ar'?' dir="rtl"':'')+'>'+NSP.esc(txt)+'</div>':'';};
NSP.rl=function(regeln,tr,lang){return regeln.map(function(r,i){return r+((tr&&lang&&lang!=='de'&&tr[lang]&&tr[lang][i])?NSP.tl(tr[lang][i],lang):'');});};
