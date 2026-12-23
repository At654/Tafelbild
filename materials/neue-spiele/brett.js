/* Brettspiel-Maschine für Lagerlauf und Karriereleiter: Würfeln, Feld-Karten (Fragen, Ereignisse), Rangliste.
   Aufruf: BRETT.init(config)   config: {titel,intro,regeln,zonen:[{ab,name,farbe}],kat:{key:{ic,n}},fragen:{key:[{q,o:[],a,e}]},ereignisse:[{t,fx,v}],
   langLaenge:[kurz,lang], ziel:'Ziel-Text', einheit:'P.'} */
(function(){
var app=document.getElementById('app'),C,G;
window.BRETT={init:function(cfg){C=cfg;
 document.getElementById('hrg').onclick=function(){NSP.hilfe(C.titel,C.regeln);};
 var sv=NSP.save.get(C.titel);
 if(sv&&sv.o&&sv.o.pl&&!sv.o.over){var m=NSP.modal('<h3>💾 Gespeicherter Spielstand</h3><p>Es gibt ein angefangenes Spiel ('+sv.o.pl.map(function(p){return NSP.esc(p.name);}).join(', ')+'). Weiterspielen?</p>',
   [{t:'Neu beginnen',cls:'grey',f:function(){NSP.save.del(C.titel);}},{t:'▶ Weiterspielen',cls:'ok',f:function(){NSP.teamModus=true;G=sv.o;G.busy=false;build();turn();}}]);}
 NSP.setup(app,{titel:C.titel,intro:C.intro,min:2,max:4,bots:true,defBots:[0,0,1,1],teams:true,regeln:C.regeln,
  optionen:[{id:'len',label:'Länge des Spielplans',def:C.langLaenge[0],werte:[[C.langLaenge[0],'Kurz ('+C.langLaenge[0]+' Felder, ca. 15 Min.)'],[C.langLaenge[1],'Lang ('+C.langLaenge[1]+' Felder, ca. 30 Min.)']]}]},start);}};
function start(pl,o){
 var N=+o.len,cats=Object.keys(C.kat),fields=[],i,ev=0,ci=0,order=NSP.shuffle(cats);
 for(i=0;i<N;i++){
  if(i===0)fields.push({t:'s'});
  else if(i===N-1)fields.push({t:'z'});
  else if(i%5===0)fields.push({t:'e'});
  else{fields.push({t:'q',c:order[ci%order.length]});ci++;}
 }
 G={pl:pl,N:N,f:fields,pos:pl.map(function(){return 0;}),skip:pl.map(function(){return 0;}),fin:[],cur:0,pool:{},evp:NSP.shuffle(C.ereignisse.map(function(_,k){return k;})),busy:false,runde:0};
 pl.forEach(function(p){p.score=0;});
 build();turn();
}
function cell(i){var f=G.f[i],h='<div class="bz'+(f.t==='z'?' ziel':'')+'" style="background:'+zone(i).farbe+'" id="c'+i+'"><span class="nr">'+(i)+'</span><span class="ic">'+(f.t==='s'?'🚩':f.t==='z'?'🏁':f.t==='e'?'⚡':C.kat[f.c].ic)+'</span><span class="pw" id="p'+i+'"></span></div>';return h;}
function zone(i){var z=C.zonen[0];C.zonen.forEach(function(x){if(i/(G.N-1)>=x.ab)z=x;});return z;}
function build(){
 var cols=8,rows=Math.ceil(G.N/cols),h='<div id="sb"></div><div class="zonen">'+C.zonen.map(function(z){return '<span style="background:'+z.farbe+'">'+z.name+'</span>';}).join('')+'</div><div class="brett" style="grid-template-columns:repeat('+cols+',minmax(0,1fr))">';
 for(var r=0;r<rows;r++){var idx=[];for(var c=0;c<cols;c++){var k=r*cols+c;if(k<G.N)idx.push(k);}if(r%2)idx.reverse();
  idx.forEach(function(k){h+=cell(k);});
  for(var e=idx.length;e<cols;e++)h+='<div></div>';}
 h+='</div><div class="card" id="ctrl" style="text-align:center;margin-top:10px"></div><div class="legende">'+Object.keys(C.kat).map(function(k){return '<span>'+C.kat[k].ic+' '+C.kat[k].n+'</span>';}).join('')+'<span>⚡ Ereignis</span></div>';
 app.innerHTML=h;pawns();
}
function pawns(){
 G.f.forEach(function(_,i){var e=document.getElementById('p'+i);if(e)e.innerHTML='';});
 G.pl.forEach(function(p,k){var e=document.getElementById('p'+G.pos[k]);if(e)e.innerHTML+='<i class="pawn" style="background:'+p.col+'" title="'+NSP.esc(p.name)+'">'+p.av+'</i>';});
 document.getElementById('sb').innerHTML=NSP.board(G.pl,G.cur,function(p){return p.score;});
}
function turn(){
 if(!G.over)NSP.save.put(C.titel,G);
 if(G.pl.every(function(p,k){return G.fin.indexOf(k)>-1;})||G.fin.length>=G.pl.length-0)return end();
 if(G.fin.indexOf(G.cur)>-1){G.cur=(G.cur+1)%G.pl.length;return turn();}
 var p=G.pl[G.cur];pawns();
 if(G.skip[G.cur]>0){G.skip[G.cur]--;document.getElementById('ctrl').innerHTML='<b>'+p.av+' '+NSP.esc(p.name)+'</b> setzt eine Runde aus.<br><button class="btn" id="ok">OK ▶</button>';document.getElementById('ok').onclick=function(){next();};if(p.bot)setTimeout(next,1200);return;}
 document.getElementById('ctrl').innerHTML='<div style="font-size:1.3rem;font-weight:800">'+p.av+' '+NSP.esc(p.name)+' ist dran</div><div class="wf" id="dc">🎲</div>'+(p.bot?'<p>Der Computer würfelt …</p>':'<button class="btn gold" id="rl" style="font-size:1.3rem;padding:14px 32px">🎲 Würfeln</button>');
 var b=document.getElementById('rl');if(b)b.onclick=roll;if(p.bot)setTimeout(roll,900);
}
function next(){G.cur=(G.cur+1)%G.pl.length;turn();}
function roll(){
 if(G.busy)return;G.busy=true;var d=1+NSP.rnd(6),dc=document.getElementById('dc'),b=document.getElementById('rl');if(b)b.disabled=true;NSP.snd.wuerfel();
 var t=0,iv=setInterval(function(){dc.textContent=['⚀','⚁','⚂','⚃','⚄','⚅'][NSP.rnd(6)];if(++t>8){clearInterval(iv);dc.textContent=['⚀','⚁','⚂','⚃','⚄','⚅'][d-1];dc.classList.add('popin');setTimeout(function(){go(d);},450);}},70);
}
function go(d,fromEvent){
 var k=G.cur,steps=d;
 (function step(){
  if(steps===0)return land();
  G.pos[k]=Math.min(G.N-1,G.pos[k]+1);steps--;pawns();NSP.snd.tick();
  if(G.pos[k]>=G.N-1){steps=0;return setTimeout(land,300);}
  setTimeout(step,230);})();
}
function moveBy(v,cb){var k=G.cur;G.pos[k]=Math.max(0,Math.min(G.N-1,G.pos[k]+v));pawns();if(G.pos[k]>=G.N-1)setTimeout(function(){finish(k);cb();},500);else setTimeout(cb,500);}
function land(){
 var k=G.cur,p=G.pl[k],i=G.pos[k],f=G.f[i];G.busy=false;
 if(i>=G.N-1)return finish(k),setTimeout(next,1500);
 if(f.t==='q')return frage(f.c,function(ok){if(ok){moveBy(1,function(){setTimeout(next,300);});}else moveBy(0,function(){setTimeout(next,300);});});
 if(f.t==='e')return ereignis();
 next();
}
function finish(k){if(G.fin.indexOf(k)>-1)return;G.fin.push(k);var bonus=[5,3,2,1][G.fin.length-1]||0;G.pl[k].score+=bonus;NSP.snd.fanfare();
 NSP.toast('🏁 '+NSP.esc(G.pl[k].name)+' ist im Ziel! +'+bonus+' Bonus',2600);pawns();}
function holeFrage(c){var pool=G.pool[c];if(!pool||!pool.length)pool=G.pool[c]=NSP.shuffle(C.fragen[c].map(function(_,k){return k;}));return C.fragen[c][pool.pop()];}
function frage(c,cb,opts){
 opts=opts||{};var p=G.pl[G.cur],q=holeFrage(c),idx=NSP.shuffle(q.o.map(function(_,k){return k;}));
 if(p.bot){var ok=Math.random()<(opts.bot||.62);setTimeout(function(){reveal(ok);},1400);
  NSP.modal('<h3>'+C.kat[c].ic+' '+C.kat[c].n+' – '+p.av+' '+NSP.esc(p.name)+'</h3><p style="font-size:1.2rem"><b>'+NSP.esc(q.q)+'</b></p><p>Der Computer überlegt …</p>',[]);
  return;}
 var m=NSP.modal('<h3>'+C.kat[c].ic+' '+C.kat[c].n+' – '+p.av+' '+NSP.esc(p.name)+(opts.risiko?' · ⚠️ Risiko-Frage':'')+'</h3><p style="font-size:1.25rem"><b>'+NSP.esc(q.q)+'</b></p><div id="op" style="display:grid;gap:8px">'+idx.map(function(k){return '<button class="btn grey optb" data-k="'+k+'" style="text-align:left;font-weight:700">'+NSP.esc(q.o[k])+'</button>';}).join('')+'</div>',[]);
 m.querySelectorAll('.optb').forEach(function(b){b.onclick=function(){var ok=(+b.dataset.k===q.a);m.querySelectorAll('.optb').forEach(function(x){x.disabled=true;if(+x.dataset.k===q.a)x.className='btn ok optb';});if(!ok)b.className='btn bad optb';reveal(ok,m);};});
 function reveal(ok,mm){
  NSP.quiz(G.pl[G.cur],!!ok);if(ok){G.pl[G.cur].score+=(opts.pts||2);NSP.snd.ok();}else{NSP.snd.fail();if(opts.risiko)G.pl[G.cur].score-=2;}
  var html='<h3>'+(ok?'✅ Richtig! +'+(opts.pts||2):'❌ Leider falsch'+(opts.risiko?' (−2)':''))+'</h3><p style="font-size:1.15rem"><b>Antwort:</b> '+NSP.esc(q.o[q.a])+'</p><p style="background:#f1f5f9;border-radius:10px;padding:8px 12px">'+NSP.esc(q.e)+'</p>';
  if(mm)mm.remove();else document.querySelectorAll('.modal').forEach(function(x){x.remove();});
  NSP.modal(html,[{t:'Weiter ▶',cls:'ok',f:function(){pawns();cb(ok);}}]);if(p.bot)setTimeout(function(){var bt=document.querySelector('.modal button');if(bt)bt.click();},1800);
 }
}
function ereignis(){
 var p=G.pl[G.cur];if(!G.evp.length)G.evp=NSP.shuffle(C.ereignisse.map(function(_,k){return k;}));var e=C.ereignisse[G.evp.pop()];
 function done(){pawns();setTimeout(next,200);}
 function apply(){
  if(e.fx==='move'){NSP.snd[e.v>0?'ok':'fail']();moveBy(e.v,done);}
  else if(e.fx==='skip'){G.skip[G.cur]=e.v||1;NSP.snd.fail();done();}
  else if(e.fx==='pts'){p.score=Math.max(0,p.score+e.v);NSP.snd[e.v>0?'ok':'fail']();done();}
  else if(e.fx==='again'){NSP.snd.ok();G.cur=(G.cur+G.pl.length-1)%G.pl.length;done();}
  else if(e.fx==='risk'){
    if(p.bot){risk(Math.random()<.5);}
    else NSP.modal('<h3>⚡ '+NSP.esc(e.t)+'</h3><p>Richtig gelöst: <b>+4 Punkte</b>. Falsch: <b>−2 Punkte</b>.</p>',[{t:'Wagen!',cls:'gold',f:function(){risk(true);}},{t:'Lieber nicht',cls:'grey',f:function(){risk(false);}}]);
  }
 }
 function risk(go){if(!go)return done();var c=NSP.pick(Object.keys(C.kat));frage(c,function(){done();},{pts:4,risiko:true,bot:.55});}
 if(p.bot){NSP.modal('<h3>⚡ Ereignis – '+p.av+' '+NSP.esc(p.name)+'</h3><p style="font-size:1.25rem">'+NSP.esc(e.t)+'</p>',[]);setTimeout(function(){document.querySelectorAll('.modal').forEach(function(x){x.remove();});apply();},1800);}
 else if(e.fx==='risk'){apply();}
 else NSP.modal('<h3>⚡ Ereignis – '+p.av+' '+NSP.esc(p.name)+'</h3><p style="font-size:1.3rem">'+NSP.esc(e.t)+'</p><p style="font-weight:800;color:'+(e.v>0||e.fx==='again'?'var(--ok)':'var(--bad)')+'">'+fxText(e)+'</p>',[{t:'OK ▶',cls:'ok',f:apply}]);
}
function fxText(e){return e.fx==='move'?(e.v>0?'➡ '+e.v+' Felder vor':'⬅ '+(-e.v)+' Felder zurück'):e.fx==='skip'?'⏸ Eine Runde aussetzen':e.fx==='pts'?(e.v>0?'+'+e.v+' Punkte':e.v+' Punkte'):e.fx==='again'?'🎲 Nochmal würfeln!':'';}
function end(){G.over=true;NSP.save.del(C.titel);var n=G.pl.length;NSP.ende(app,G.pl,{einheit:' '+(C.einheit||'P.'),extra:'<p style="color:var(--mut)">Zielreihenfolge: '+G.fin.map(function(k,i){return (i+1)+'. '+G.pl[k].name;}).join(' · ')+'</p>'});}
})();
