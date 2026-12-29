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
    var wv=o.werte.filter(function(w){return String(w[0])===b.dataset.v;})[0][0];opts[o.id]=wv;if(o.onwahl)o.onwahl(wv);draw();};});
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
NSP.kopf=function(titel,tag){document.write('<header class="nsp"><h1>'+titel+'</h1><span class="tag">'+tag+'</span><button class="hbtn" id="hrg">📖 Regeln</button><button class="hbtn" onclick="location.reload()">↺ Neu</button></header>');
 var f=decodeURIComponent(location.pathname.split('/').pop()).replace(/\.html$/,'');
 if(NSP.MIT_WOERTERBUCH.indexOf(f)>=0){var b=BASIS;document.write('<script src="'+b+'tr/_gemein.js"><\/script><script src="'+b+'tr/'+encodeURIComponent(f)+'.js"><\/script><script src="'+b+'nsp_sprache.js"><\/script>');}};
var BASIS=(document.currentScript&&document.currentScript.src||'').replace(/nsp\.js.*$/,'');
NSP.MIT_WOERTERBUCH=['Lagerlauf','Karriereleiter','LF7_M6-9_Lager-Dobble','Fachwort-Dobble','LF9_M4-5_Zuschlags-Kniffel','Kalkulations-Kniffel','Raetsel-Regal','LF10_M4-5_Reklamations-Detektiv','WiSo2_M1-6_Sozialversicherungs-Lauf','Schnaeppchenjagd','LF9_M7_Winterjacken-Runde','LF6_M7-8_Bezugs-Auktion','LF10_M3-5_Reklamations-Lauf'];
})();

/* Sprachhilfe: Übersetzung unter dem deutschen Text (vi, ar, tr, es, pt, ru) */
NSP.LANGNAMES={vi:'Tiếng Việt',ar:'العربية',tr:'Türkçe',es:'Español',pt:'Português',ru:'Русский',"uk":"Українська"};
NSP.spr=function(codes){return {id:'sprache',label:'🌍 Übersetzung anzeigen',def:'de',werte:[['de','Nur Deutsch']].concat(codes.map(function(c){return [c,NSP.LANGNAMES[c]];}))};};
NSP.tl=function(txt,lang){return (txt&&lang&&lang!=='de')?'<div class="tl" lang="'+lang+'"'+(lang==='ar'?' dir="rtl"':'')+'>'+NSP.esc(txt)+'</div>':'';};
NSP.rl=function(regeln,tr,lang){return regeln.map(function(r,i){return r+((tr&&lang&&lang!=='de'&&tr[lang]&&tr[lang][i])?NSP.tl(tr[lang][i],lang):'');});};

/* ================= Erweiterungen: Punktekonto, Tafel/Zoom, Vorlesen, Fehlerstatistik, Spielstand, Druck ================= */
(function(){
var SB_URL='https://ujbeugydrnmgawdubmts.supabase.co',SB_KEY='sb_publishable_GVxSlGG1oK5aZL2A18goWw_eHBh526H',SPIEL_MAX=1;
/* Schalter der Lehrkraft („🏅 Buchen“) und Punkteschlüssel */
(function(){var me=document.currentScript,s=document.createElement('script');s.src=me.src.replace(/materials\/neue-spiele\/nsp\.js.*$/,'punkte_konto.js');document.head.appendChild(s);})();
NSP.lang='de';
/* Sprache merken, sobald im Setup gewählt */
var _setup=NSP.setup;
NSP.setup=function(host,c,cb){NSP.teamModus=!!c.teams;
 if(window.NSPTR&&!(c.optionen||[]).some(function(o){return o.id==='sprache';})){c.optionen=[NSP.spr(['vi','ar','tr','uk','es','pt','ru'])].concat(c.optionen||[]);c.optionen[0].onwahl=NSP.uebersetzen;}
 return _setup(host,c,function(pl,o){NSP.lang=(o&&o.sprache)||'de';cb(pl,o);});};

/* ---------- Fehlerstatistik (Lehrer-Blick am Ende der Partie) ---------- */
NSP._st={};
NSP.stat=function(label,ok){var s=NSP._st[label]||(NSP._st[label]={f:0,n:0});s.n++;if(!ok)s.f++;};
NSP.statHtml=function(){var a=Object.keys(NSP._st).map(function(k){return [k,NSP._st[k]];}).filter(function(x){return x[1].f>0;}).sort(function(a,b){return b[1].f-a[1].f;}).slice(0,5);
 if(!a.length)return '';
 return '<div class="statbox"><b>👩‍🏫 Zum Besprechen – hier gab es die meisten Fehler:</b><ol>'+a.map(function(x){return '<li>'+NSP.esc(x[0])+' <span class="cnt">'+x[1].f+' von '+x[1].n+' falsch</span></li>';}).join('')+'</ol></div>';};

/* ---------- Punktekonto ---------- */
var TX={
 de:['Punkte ins Punktekonto buchen','Dein Code','Buchen','Eingetragen:','Hier sind schon Punkte eingetragen.','Code nicht gefunden. Prüfe Buchstaben und Zahlen.','Keine Verbindung. Versuche es noch einmal.','weiterer Code','Punkte','Schon gebucht. Jedes Spiel und jeder Test zählt nur einmal.'],
 ar:['سجّل النقاط في رصيد النقاط','رمزك','تسجيل','تم التسجيل:','سُجّلت نقاط هنا بالفعل.','لم يتم العثور على الرمز. تحقق من الحروف والأرقام.','لا يوجد اتصال. حاول مرة أخرى.','رمز آخر','نقاط','تم التسجيل من قبل. كل لعبة وكل اختبار يُحتسب مرة واحدة فقط.'],
 vi:['Ghi điểm vào tài khoản điểm','Mã của bạn','Ghi','Đã ghi:','Đã có điểm ở đây rồi.','Không tìm thấy mã. Hãy kiểm tra chữ cái và số.','Không có kết nối. Hãy thử lại.','mã khác','điểm','Đã ghi rồi. Mỗi trò chơi và bài kiểm tra chỉ tính một lần.'],
 pt:['Registar pontos na conta de pontos','O teu código','Registar','Registado:','Já há pontos registados aqui.','Código não encontrado. Verifica as letras e os números.','Sem ligação. Tenta outra vez.','outro código','pontos','Já registado. Cada jogo e cada teste só conta uma vez.'],
 es:['Anotar puntos en la cuenta de puntos','Tu código','Anotar','Anotado:','Ya hay puntos anotados aquí.','Código no encontrado. Revisa las letras y los números.','Sin conexión. Inténtalo de nuevo.','otro código','puntos','Ya está anotado. Cada juego y cada test solo cuenta una vez.'],
 ru:['Записать баллы в счёт баллов','Твой код','Записать','Записано:','Баллы здесь уже записаны.','Код не найден. Проверь буквы и цифры.','Нет соединения. Попробуй ещё раз.','ещё код','баллов','Уже записано. Каждая игра и каждый тест засчитываются только один раз.'],
 tr:['Puanları puan hesabına yaz','Kodun','Yaz','Yazıldı:','Burada zaten puan var.','Kod bulunamadı. Harfleri ve sayıları kontrol et.','Bağlantı yok. Tekrar dene.','başka kod','puan','Zaten yazıldı. Her oyun ve test yalnızca bir kez sayılır.']
,"uk":["Зарахувати бали на рахунок","Твій код","Зарахувати","Зараховано:","Тут бали вже зараховано.","Код не знайдено. Перевір літери та цифри.","Немає з’єднання. Спробуй ще раз.","ще один код","бали",'Уже записано. Кожна гра й кожен тест враховуються лише один раз.']};
function X(i){return (TX[NSP.lang]||TX.de)[i];}
function fmt(x){return String(x).replace('.',',');}
function spielTitel(){var d=decodeURIComponent(location.pathname.split('/').pop()||'').replace(/\.html?$/i,'');return d.replace(/_/g,' ').slice(0,110);}
/* Jedes Spiel und jeder Test zählt nur einmal: steht der Titel schon im Konto, wird nichts gebucht. */
function einmal(code,titel,senden){
  function n(t){return String(t||'').slice(0,120).replace(/ (mehrsprachig|uebersetzt|ES|PT)(?= |$)/gi,'').trim();}
  return fetch(SB_URL+'/rest/v1/rpc/pk_konto',{method:'POST',headers:{'apikey':SB_KEY,'Content-Type':'application/json'},body:JSON.stringify({p_code:code})})
    .then(function(x){if(!x.ok)throw 0;return x.json();}).then(function(k){
      var e=((k&&k.eintraege)||[]).filter(function(x){return n(x.titel)===n(titel);})[0];
      return e?(e.quelle==='auto'?'schon':'vorhanden'):senden();
    });
}
/* entries: [{name, pts, team}] – pts = vorgeschlagene Punkte (0,5 … 2) */
NSP.konto=function(card,entries){
 if(!entries.length||!card||!window.PKK||!window.PKK.an())return;
 var saved='';try{saved=localStorage.getItem('pkCode')||'';}catch(e){}
 var h='<div class="konto nur-schueler"><h3>🏅 '+NSP.esc(X(0))+'</h3>';
 entries.forEach(function(e,i){
  h+='<div class="krow" data-i="'+i+'"><div class="kn"><b>'+NSP.esc(e.name)+'</b> <span class="kp">+'+fmt(e.pts)+' '+X(8)+'</span></div><div class="kc">'+
   '<input type="text" maxlength="12" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="K7M2QX" aria-label="'+NSP.esc(X(1))+'" value="'+(entries.length===1?NSP.esc(saved):'')+'">'+
   '<button class="btn ok kb" type="button">'+NSP.esc(X(2))+'</button>'+(e.team?'<button class="btn grey kplus" type="button" title="'+NSP.esc(X(7))+'">➕</button>':'')+'</div><div class="km" role="status"></div></div>';
 });
 card.insertAdjacentHTML('beforeend',h+'</div>');
 var box=card.querySelector('.konto');
 box.onclick=function(ev){
  var row=ev.target.closest('.krow');if(!row)return;var e=entries[+row.dataset.i];
  if(ev.target.closest('.kplus')){var kc=row.querySelector('.kc'),inp=document.createElement('input');inp.type='text';inp.maxLength=12;inp.placeholder='K7M2QX';inp.autocapitalize='characters';kc.insertBefore(inp,row.querySelector('.kb'));return;}
  if(!ev.target.closest('.kb'))return;
  var btn=row.querySelector('.kb'),msg=row.querySelector('.km'),codes=[].slice.call(row.querySelectorAll('input')).map(function(i){return i.value.toUpperCase().replace(/[^A-Z0-9]/g,'');}).filter(Boolean);
  if(!codes.length){msg.className='km err';msg.textContent=X(5);return;}
  btn.disabled=true;msg.className='km';msg.textContent='…';
  var res=[];
  (function nxt(k){
   if(k>=codes.length){var ok=res.filter(function(r){return r==='ok';}).length,vo=res.filter(function(r){return r==='vorhanden';}).length,sc=res.filter(function(r){return r==='schon';}).length,bad=res.length-ok-vo-sc;
    if(bad){btn.disabled=false;msg.className='km err';msg.textContent=(res.indexOf('netz')>-1?X(6):X(5));}
    else{msg.className='km ok';msg.textContent=ok?('✅ '+X(3)+' +'+fmt(e.pts)+' '+X(8)):('ℹ️ '+X(sc?9:4));try{localStorage.setItem('pkCode',codes[0]);}catch(_){}}
    return;}
   einmal(codes[k],spielTitel(),function(){return fetch(SB_URL+'/rest/v1/rpc/pk_auto_buchen',{method:'POST',headers:{'apikey':SB_KEY,'Content-Type':'application/json'},body:JSON.stringify({p_code:codes[k],p_titel:spielTitel(),p_kategorie:'spiel',p_punkte:e.pts,p_max:e.max||SPIEL_MAX})}).then(function(r){if(!r.ok)throw 0;return r.json();});})
   .then(function(r){res.push(r);nxt(k+1);}).catch(function(){res.push('netz');nxt(k+1);});
  })(0);
 };
};
/* 1 Punkt ab 80 % richtigen Antworten. Spiele melden jede Antwort mit NSP.quiz(spieler, richtig). */
NSP.quiz=function(p,ok){if(!p)return;p.qn=(p.qn||0)+1;if(ok)p.qr=(p.qr||0)+1;};
var AB80='Ab 80 % richtigen Antworten gibt es 1 Punkt.';
function hinweis(card,t){if(card&&window.PKK&&window.PKK.an())card.insertAdjacentHTML('beforeend','<div class="konto nur-schueler"><p>🏅 '+NSP.esc(t)+'</p></div>');}
NSP.quizPunkte=function(pl){return pl.filter(function(p){return !p.bot&&p.qn>0&&p.qr/p.qn>=0.8-1e-9;}).map(function(p){return {name:p.name+' ('+p.qr+'/'+p.qn+' richtig)',pts:1,team:!!NSP.teamModus};});};
NSP.kontoAnteil=function(card,anteil,name){if(!window.PKK)return;if(anteil>=0.8-1e-9)NSP.konto(card,[{name:name||'Team',pts:1,team:true}]);else hinweis(card,AB80);};

/* Rangliste um Fehlerstatistik + Punktekonto ergänzen */
var _ende=NSP.ende;
NSP.ende=function(host,pl,opt){_ende(host,pl,opt);var card=host.querySelector('.card');if(!card)return;
 var row=card.querySelector('.row:last-child'),st=NSP.statHtml();if(st&&row)row.insertAdjacentHTML('beforebegin',st);
 var kk=document.createElement('div');if(row)card.insertBefore(kk,row);else card.appendChild(kk);
 if(pl.some(function(p){return !p.bot&&p.qn>0;})){var q=NSP.quizPunkte(pl);if(q.length)NSP.konto(kk,q);else hinweis(kk,AB80);}
 else if(/Mau-Mau|Quartett|Handels-Runde|Winterjacken/i.test(decodeURIComponent(location.pathname))){var top=Math.max.apply(null,pl.map(function(p){return p.score;}));
  var w=pl.filter(function(p){return !p.bot&&p.score===top;}).map(function(p){return {name:p.name+' (Sieg)',pts:1,team:!!NSP.teamModus};});if(w.length)NSP.konto(kk,w);}};

/* ---------- Tafel-Modus / Größensteuerung (CSS zoom auf Kopf + Inhalt, Leiste bleibt unten rechts unverzoomt) ---------- */
var ZS=[60,75,90,100,110,125,150,175,200,250,300],ZK='nsp:tafel',st={z:100,t:false,aus:false};
try{var _s=JSON.parse(localStorage.getItem(ZK)||'null');if(_s&&ZS.indexOf(_s.z)>-1)st={z:_s.z,t:!!_s.t,aus:!!_s.aus};}catch(e){}
function zoom(){var r=document.documentElement,L=document.getElementById('tzLeiste');if(!L)return;
 r.style.setProperty('--tz',st.z/100);r.classList.toggle('tafel',st.t);
 L.querySelector('#tzWert').textContent=st.z+' %';var i=ZS.indexOf(st.z);
 L.querySelector('#tzMinus').disabled=i<=0;L.querySelector('#tzPlus').disabled=i>=ZS.length-1;
 var tb=L.querySelector('#tzTafel');tb.setAttribute('aria-pressed',String(st.t));tb.textContent=st.t?'Tafel-Modus beenden':'📺 Tafel-Modus';
 L.querySelector('#tzVoll').hidden=!(st.t&&document.fullscreenEnabled);
 L.classList.toggle('klein',st.aus);try{localStorage.setItem(ZK,JSON.stringify(st));}catch(e){}}
function tools(){var d=document.createElement('div');d.id='tzLeiste';d.className='nsptools';d.setAttribute('role','toolbar');d.setAttribute('aria-label','Größe und Tafel-Modus');
 d.innerHTML='<span class="tzg"><button id="tzMinus" type="button" aria-label="Kleiner">A−</button><span id="tzWert" aria-live="polite">100 %</span><button id="tzPlus" type="button" aria-label="Größer">A+</button><button id="tzTafel" type="button" aria-pressed="false">📺 Tafel-Modus</button><button id="tzVoll" type="button" hidden>Vollbild</button></span><button id="tzAus" type="button" aria-label="Größensteuerung ein/aus" title="Größensteuerung ein-/ausblenden">Aa</button>';
 d.onclick=function(e){var b=e.target.closest('button');if(!b)return;var i=ZS.indexOf(st.z);
  if(b.id==='tzMinus'&&i>0)st.z=ZS[i-1];else if(b.id==='tzPlus'&&i<ZS.length-1)st.z=ZS[i+1];
  else if(b.id==='tzTafel'){st.t=!st.t;st.z=st.t?150:100;if(!st.t&&document.fullscreenElement)document.exitFullscreen().catch(function(){});}
  else if(b.id==='tzVoll'){var h=function(){b.textContent='Vollbild: F11';setTimeout(function(){b.textContent='Vollbild';},3000);};try{var p=document.documentElement.requestFullscreen();if(p&&p.catch)p.catch(h);}catch(x){h();}}
  else if(b.id==='tzAus')st.aus=!st.aus;
  zoom();};
 document.body.appendChild(d);zoom();}
var tzAusgeschaltet=false;try{tzAusgeschaltet=localStorage.getItem('tafelleiste:aus')==='1';}catch(e){}
if(!tzAusgeschaltet)window.addEventListener('DOMContentLoaded',tools);

/* ---------- Vorlesen: Tipp auf eine Übersetzung liest sie vor ---------- */
var VL={vi:'vi-VN',ar:'ar-SA',tr:'tr-TR',es:'es-ES',pt:'pt-PT',ru:'ru-RU',"uk":"uk-UK"};
document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('.tl[lang]');if(!t||t.closest('button'))return;
 if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){NSP.toast('🔇 Vorlesen geht auf diesem Gerät nicht.');return;}
 var l=t.getAttribute('lang'),code=VL[l]||l,u=new SpeechSynthesisUtterance(t.textContent);u.lang=code;u.rate=.9;
 var v=speechSynthesis.getVoices().filter(function(x){return x.lang&&x.lang.toLowerCase().indexOf(l)===0;});if(v.length)u.voice=v[0];
 else if(speechSynthesis.getVoices().length)NSP.toast('🔇 Für '+(NSP.LANGNAMES[l]||l)+' ist keine Stimme installiert.');
 speechSynthesis.cancel();speechSynthesis.speak(u);},true);

/* ---------- Spielstand speichern (Brettspiele) ---------- */
NSP.save={key:function(k){return 'nsp:save:'+k;},
 put:function(k,o){try{localStorage.setItem(NSP.save.key(k),JSON.stringify({t:Date.now(),o:o}));}catch(e){}},
 get:function(k){try{var s=JSON.parse(localStorage.getItem(NSP.save.key(k))||'null');return s&&Date.now()-s.t<14*864e5?s:null;}catch(e){return null;}},
 del:function(k){try{localStorage.removeItem(NSP.save.key(k));}catch(e){}}};

/* ---------- Druck: Kartensatz in neuem Fenster ---------- */
NSP.druck=function(titel,cards,css,spalten){var w=window.open('','_blank');if(!w){NSP.toast('Bitte Pop-ups erlauben, dann nochmal tippen.');return;}
 w.document.write('<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><title>'+NSP.esc(titel)+'</title><style>body{font:14px system-ui,Arial,sans-serif;margin:10mm}h1{font-size:16px;margin:0 0 6px}.hint{color:#555;margin-bottom:8px}.g{display:grid;grid-template-columns:repeat('+(spalten||3)+',1fr);gap:6mm}.g>*{break-inside:avoid;page-break-inside:avoid}@media print{.hint,.pb{display:none}body{margin:6mm}}.pb{padding:10px 18px;font-size:16px;margin-bottom:8px}'+(css||'')+'</style></head><body><h1>'+NSP.esc(titel)+'</h1><div class="hint">Ausdrucken (A4), ausschneiden, laminieren – fertig. Tipp: „Hintergrundgrafiken“ im Druckdialog einschalten.</div><button class="pb" onclick="print()">🖨 Drucken</button><div class="g">'+cards.join('')+'</div></body></html>');
 w.document.close();};
NSP.druckBtn=function(fn){window.addEventListener('DOMContentLoaded',function(){var h=document.querySelector('header.nsp');if(!h)return;var b=document.createElement('button');b.className='hbtn';b.textContent='🖨 Karten';b.title='Kartensatz zum Ausdrucken';b.onclick=fn;h.appendChild(b);});};
})();
