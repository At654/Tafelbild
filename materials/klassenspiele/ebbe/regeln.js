/* EBBE! – reine Spielregeln (ohne Oberfläche, ohne Netz). Läuft im Browser und in Node (Tests). */
(function(root){
"use strict";
const FARBEN=8, WERTE=[-1,0,1,2,3,4,5,6,7,8,9,10,11], ENDE_AB=100, MAX=6, BOT='bot', SONDER_JE=4;
/* Schalter: quiz, sonder, kurz (bis 50), preis, rechnen, talk, ehrung, chat ('frei'|'schnell'|'aus'), lf (3, 4, 5), module des Lernfelds */
const STANDARD={quiz:false,sonder:false,kurz:false,preis:false,rechnen:false,talk:false,ehrung:true,chat:'frei',lf:4,module:[1,2,3,4,5,6,7,8,9,10,11]};
const MODULE={3:18,4:11,5:11};
const alleModule=lf=>Array.from({length:MODULE[lf]},(_,i)=>i+1);
const endeAb=G=>G.opt&&G.opt.kurz?50:ENDE_AB;
function optSetzen(G,o){
  const n=Object.assign({},STANDARD,G.opt);
  for(const k of ['quiz','sonder','kurz','preis','rechnen','talk','ehrung'])if(typeof o[k]==='boolean')n[k]=o[k];
  if(['frei','schnell','aus'].includes(o.chat))n.chat=o.chat;
  if(['anfaenger','profi'].includes(o.staerke))n.staerke=o.staerke;
  if(MODULE[o.lf]&&+o.lf!==n.lf){n.lf=+o.lf;n.module=alleModule(n.lf);}
  if(Array.isArray(o.module)){const m=o.module.map(Number).filter(x=>x>=1&&x<=MODULE[n.lf]);if(m.length)n.module=m;}
  G.opt=n;
}

function mischen(a,rnd){for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function deck(rnd){const d=[];for(let c=0;c<FARBEN;c++)for(const v of WERTE)d.push({c,v});return mischen(d,rnd);}

function neu(){return {phase:'lobby',players:[],ziel:[],ablage:[],runde:0,dran:0,drawn:null,ender:null,rest:0,hilo:null,log:[],ereignis:null,nr:0,zug:0,opt:Object.assign({},STANDARD),quiz:null,frage:null};}
function spieler(G,pid){return G.players.find(p=>p.pid===pid);}
function sag(G,text){G.log.push(text);if(G.log.length>8)G.log.shift();}
function ereignis(G,art,pid,text){G.ereignis={n:++G.nr,art,pid,text};}

function ziehKarte(G,rnd){
  if(!G.ziel.length){const top=G.ablage.pop();G.ziel=mischen(G.ablage.map(k=>({c:k.c,v:k.v})),rnd);G.ablage=top?[top]:[];sag(G,'Der Nachziehstapel wurde neu gemischt.');}
  return G.ziel.pop();
}
function ablegen(G,k){G.ablage.push({c:k.c,v:k.v});}
/* eine Karte, die jemand wegwirft: wird kurz für alle hervorgehoben */
function abwerfen(G,p,k){ablegen(G,k);G.abwurf={n:++G.nr,pid:p.pid,c:k.c,v:k.v};}

function starteRunde(G,rnd){
  G.runde++;G.abwurf=null;G.ziel=deck(rnd);G.ablage=[];G.drawn=null;G.ender=null;G.rest=0;G.hilo=null;G.ergebnis=null;G.zug++;
  G.frage=null;
  for(const p of G.players){p.grid=[];for(let r=0;r<3;r++){const z=[];for(let c=0;c<3;c++){const k=G.ziel.pop();z.push({c:k.c,v:k.v,o:false});}p.grid.push(z);}p.runde=null;}
  G.ablage.push(G.ziel.pop());G.phase='aufdecken';
  if(G.opt&&G.opt.sonder){for(let i=0;i<SONDER_JE;i++)G.ziel.push({s:'f'},{s:'s'});mischen(G.ziel,rnd);}
  sag(G,'Runde '+G.runde+': Jede:r deckt 2 Karten auf.');
}

const karten=g=>g.reduce((a,z)=>a.concat(z),[]);
const offen=g=>karten(g).filter(k=>k.o).length;
const offeneSumme=g=>karten(g).reduce((s,k)=>s+(k.o?k.v:0),0);
const summe=g=>karten(g).reduce((s,k)=>s+k.v,0);
const alleOffen=g=>karten(g).every(k=>k.o);

/* Alle 3er-Linien einer Farbe (nur offene Karten) */
function linien(g){
  const R=g.length,C=R?g[0].length:0,L=[];
  if(C===3)for(let r=0;r<R;r++)L.push({art:'reihe',z:[[r,0],[r,1],[r,2]]});
  if(R===3)for(let c=0;c<C;c++)L.push({art:'spalte',z:[[0,c],[1,c],[2,c]]});
  if(R===3&&C===3){L.push({art:'diagonal',z:[[0,0],[1,1],[2,2]]});L.push({art:'diagonal',z:[[0,2],[1,1],[2,0]]});}
  return L.filter(l=>{const k=l.z.map(([r,c])=>g[r][c]);return k.every(x=>x.o&&x.c===k[0].c);});
}

/* Linie entfernen; bei Diagonale bleibt g mit Lücken (null), bis geschoben wird */
function entfernen(G,p,l){
  const weg=l.z.map(([r,c])=>p.grid[r][c]).sort((a,b)=>b.v-a.v);
  weg.forEach(k=>ablegen(G,k)); /* niedrigste liegt oben */
  if(l.art==='reihe')p.grid.splice(l.z[0][0],1);
  else if(l.art==='spalte')p.grid.forEach(z=>z.splice(l.z[0][1],1));
  else l.z.forEach(([r,c])=>{p.grid[r][c]=null;});
  if(p.grid.every(z=>!z.length))p.grid=[];
}
function schieben(g,richtung){
  if(richtung==='hoch'){ /* Karten rutschen senkrecht zusammen: 2 Reihen × 3 */
    const sp=[0,1,2].map(c=>g.map(z=>z[c]).filter(Boolean));
    return [0,1].map(r=>sp.map(s=>s[r]));
  }
  return g.map(z=>z.filter(Boolean)); /* seitlich: 3 Reihen × 2 */
}

function hatLuecke(g){return g.some(z=>z.some(k=>!k));}

function auswerten(G){
  /* alle aufdecken, entstehende Möwenklaus räumen (die wertvollste Linie zuerst) */
  for(const p of G.players){
    p.grid.forEach(z=>z.forEach(k=>{k.o=true;}));
    for(;;){
      const L=linien(p.grid);if(!L.length)break;
      const wert=l=>l.z.reduce((s,[r,c])=>s+p.grid[r][c].v,0);
      L.sort((a,b)=>wert(b)-wert(a));
      entfernen(G,p,L[0]);
      if(hatLuecke(p.grid)){const h=schieben(p.grid,'hoch');p.grid=linien(h).length?h:(linien(schieben(p.grid,'seit')).length?schieben(p.grid,'seit'):h);}
    }
    p.runde=summe(p.grid);
  }
  const e=spieler(G,G.ender);let doppelt=false;
  if(e){const rest=G.players.filter(p=>p!==e).map(p=>p.runde);
    if(e.runde>0&&rest.some(x=>x<=e.runde)){e.runde*=2;doppelt=true;}}
  G.players.forEach(p=>{p.verlauf.push(p.runde);p.total+=p.runde;});
  G.ergebnis={ender:G.ender,doppelt};
  G.frage=null;G.phase=G.players.some(p=>p.total>=endeAb(G))?'ende':'runde';
  if(doppelt){sag(G,'Zu früh gefreut! '+e.name+' bekommt doppelte Punkte.');ereignis(G,'doppelt',e.pid,e.name+': Punkte verdoppelt!');}
  else ereignis(G,'runde',G.ender,'Runde vorbei!');
}

/* Beginn eines Zuges: bei Quiz-Ebbe erst die Fachfrage (nicht für die Computer-Möwe) */
function beginneZug(G,rnd){
  G.zug++;G.frage=null;G.phase='zug';
  const p=G.players[G.dran];
  if(!G.opt||!G.opt.quiz||!G.quiz||p.pid===BOT)return;
  if(!G.quiz.stapel.length)G.quiz.stapel=mischen(G.quiz.alle.map(x=>x.id),rnd);
  const id=G.quiz.stapel.pop(),q=G.quiz.alle.find(x=>x.id===id);
  G.frage={id,r:q.r,perm:mischen([...Array(q.n).keys()],rnd),wahl:null};G.phase='quiz';
}
function zugEnde(G,rnd){
  const p=G.players[G.dran];G.drawn=null;G.hilo=null;
  if(G.ender===null){
    if(!p.grid.length||alleOffen(p.grid)){G.ender=p.pid;G.rest=G.players.length-1;sag(G,p.name+' hat alles offen – alle anderen sind noch einmal dran!');ereignis(G,'letzte',p.pid,p.name+' ist fertig – letzte Runde!');}
  }else G.rest--;
  if(G.ender!==null&&G.rest<=0){auswerten(G);return;}
  G.dran=(G.dran+1)%G.players.length;beginneZug(G,rnd);
}

/* nach einer Aktion: liegt ein Möwenklau da? Auch früher liegen gelassene Linien werden wieder angeboten. */
function pruefeKlau(G,p,rnd){
  G.drawn=null;
  const L=linien(p.grid);
  if(L.length){G.phase='hilo';G.hilo={linien:L,pflicht:false,schieben:false};}else zugEnde(G,rnd);
}

/* a = {t, ...}; pid = handelnde Person. Gibt true zurück, wenn sich etwas geändert hat. */
function aktion(G,pid,a,rnd){
  rnd=rnd||Math.random;
  const p=spieler(G,pid);
  if(a.t==='join'){
    const name=String(a.name||'').trim().slice(0,16);if(!name)return false;
    if(p){if(G.phase==='lobby'&&p.name!==name){p.name=name;return true;}return false;}
    const gleich=G.players.find(x=>x.name.toLowerCase()===name.toLowerCase());
    if(G.phase!=='lobby'){ /* Wiedereinstieg mit gleichem Namen (anderes Gerät) */
      if(!gleich||!a.uebernehmen)return false;
      if(G.ender===gleich.pid)G.ender=pid;
      if(G.ergebnis&&G.ergebnis.ender===gleich.pid)G.ergebnis.ender=pid;
      gleich.pid=pid;sag(G,name+' ist wieder da.');return true;}
    if(G.players.filter(x=>x.pid!==BOT).length>=MAX-(spieler(G,BOT)?1:0))return false;
    G.players.push({pid,name:gleich?name+' 2':name,grid:[],total:0,verlauf:[],runde:null});
    sag(G,name+' ist an Bord.');return true;
  }
  if(!p)return false;
  if(a.t==='opt'){if(G.phase!=='lobby')return false;optSetzen(G,a.opt||{});return true;}
  if(a.t==='bot'){
    if(G.phase!=='lobby')return false;const b=spieler(G,BOT);
    if(a.an&&!b&&G.players.length<MAX){G.players.push({pid:BOT,name:'Möwe Uschi',grid:[],total:0,verlauf:[],runde:null});return true;}
    if(!a.an&&b){G.players.splice(G.players.indexOf(b),1);return true;}
    return false;
  }
  if(a.t==='start'){
    if(G.phase!=='lobby'||G.players.length<2)return false;
    G.quiz=null;
    if(G.opt.quiz&&Array.isArray(a.fragen)&&a.fragen.length)G.quiz={alle:a.fragen,stapel:[]};
    G.players.forEach(x=>{x.richtig=0;x.gefragt=0;});starteRunde(G,rnd);return true;
  }
  if(a.t==='weiter'){if(G.phase!=='runde')return false;starteRunde(G,rnd);return true;}
  if(a.t==='nochmal'){if(G.phase!=='ende')return false;G.players.forEach(x=>{x.total=0;x.verlauf=[];x.richtig=0;x.gefragt=0;});G.runde=0;G.log=[];starteRunde(G,rnd);return true;}
  const karte=()=>p.grid[a.r]&&p.grid[a.r][a.c];
  if(a.t==='aufdecken'){
    if(G.phase!=='aufdecken'||offen(p.grid)>=2)return false;const k=karte();if(!k||k.o)return false;k.o=true;
    if(G.players.every(x=>offen(x.grid)>=2)){
      const max=Math.max(...G.players.map(x=>offeneSumme(x.grid)));
      const beste=G.players.map((x,i)=>[x,i]).filter(([x])=>offeneSumme(x.grid)===max);
      G.dran=beste[Math.floor(rnd()*beste.length)][1];beginneZug(G,rnd);
      sag(G,G.players[G.dran].name+' beginnt (höchste Summe: '+max+').');
    }
    return true;
  }
  if(G.players[G.dran]!==p)return false;
  if(G.phase==='quiz'){
    const F=G.frage;if(a.t!=='antwort'||F.wahl!==null||!F.perm.includes(a.i))return false;
    F.wahl=a.i;F.ok=a.i===F.r;p.gefragt=(p.gefragt||0)+1;if(F.ok)p.richtig=(p.richtig||0)+1;
    G.phase='spicken';return true;
  }
  if(G.phase==='spicken'){
    if(a.t==='zumzug'){G.phase='zug';G.frage=null;return true;}
    if(a.t==='spicke'){const k=karte();if(!G.frage.ok||!k||k.o||k.g)return false;k.g=true;G.phase='zug';G.frage=null;return true;}
    return false;
  }
  if(G.phase==='zug'){
    if(G.drawn&&G.drawn.s){ /* Sonderkarte: benutzen oder verfallen lassen, danach ist der Zug vorbei */
      const art=G.drawn.s;
      if(a.t==='verfallen'){zugEnde(G,rnd);return true;}
      if(a.t==='fernglas'&&art==='f'){const k=karte();if(!k||k.o||k.g)return false;k.g=true;sag(G,p.name+' schaut durchs Fernglas.');zugEnde(G,rnd);return true;}
      if(a.t==='sturm'&&art==='s'){
        const q=spieler(G,a.pid2),mein=karte(),dein=q&&q!==p&&q.grid[a.r2]&&q.grid[a.r2][a.c2];
        if(!mein||!dein)return false;
        delete mein.g;delete dein.g;p.grid[a.r][a.c]=dein;q.grid[a.r2][a.c2]=mein;G.drawn=null;
        sag(G,'STURMFLUT! '+p.name+' tauscht eine Karte mit '+q.name+'.');ereignis(G,'sturm',p.pid,'STURMFLUT!');
        pruefeKlau(G,p,rnd);return true;
      }
      return false;
    }
    if(a.t==='ziehen'){if(G.drawn)return false;G.drawn=ziehKarte(G,rnd);return true;}
    if(a.t==='ablage'){ /* offene Ablagekarte gegen eigene Karte tauschen */
      if(G.drawn||!karte()||!G.ablage.length)return false;
      const alt=karte(),n=G.ablage.pop();p.grid[a.r][a.c]={c:n.c,v:n.v,o:true};abwerfen(G,p,alt);
      sag(G,p.name+' nimmt die '+n.v+' vom Ablagestapel.');pruefeKlau(G,p,rnd);return true;
    }
    if(a.t==='tausch'){
      if(!G.drawn||!karte())return false;
      const alt=karte(),n=G.drawn;p.grid[a.r][a.c]={c:n.c,v:n.v,o:true};abwerfen(G,p,alt);
      sag(G,p.name+' tauscht die gezogene Karte ein.');pruefeKlau(G,p,rnd);return true;
    }
    if(a.t==='weg'){ /* gezogene Karte ablegen und eine verdeckte aufdecken */
      const k=karte();if(!G.drawn||!k||k.o)return false;
      abwerfen(G,p,G.drawn);k.o=true;sag(G,p.name+' wirft die gezogene Karte weg und deckt auf.');pruefeKlau(G,p,rnd);return true;
    }
    return false;
  }
  if(G.phase==='hilo'){
    const H=G.hilo;
    if(a.t==='liegen'){if(H.pflicht||H.schieben)return false;zugEnde(G,rnd);return true;}
    if(a.t==='klau'){
      const l=H.linien[a.i];if(H.schieben||!l)return false;
      entfernen(G,p,l);sag(G,'MÖWENKLAU! '+p.name+' wird 3 Karten los.');ereignis(G,'klau',p.pid,'MÖWENKLAU!');
      if(hatLuecke(p.grid)){G.hilo={linien:[],pflicht:false,schieben:true};}else zugEnde(G,rnd);
      return true;
    }
    if(a.t==='schieben'){
      if(!H.schieben||(a.d!=='hoch'&&a.d!=='seit'))return false;
      p.grid=schieben(p.grid,a.d);const L=linien(p.grid);
      if(L.length)G.hilo={linien:L,pflicht:true,schieben:false};else zugEnde(G,rnd);
      return true;
    }
  }
  return false;
}

/* Für abwesende Mitspielende: ein harmloser Zug */
function automatisch(G,rnd){
  rnd=rnd||Math.random;
  if(G.phase==='aufdecken'){
    for(const p of G.players)while(offen(p.grid)<2&&G.phase==='aufdecken'){
      let ok=false;for(let r=0;r<3&&!ok;r++)for(let c=0;c<3&&!ok;c++)ok=aktion(G,p.pid,{t:'aufdecken',r,c},rnd);
    }
    return true;
  }
  const p=G.players[G.dran];if(!p)return false;
  if(G.phase==='quiz'){G.phase='zug';G.frage=null;return true;}
  if(G.phase==='spicken')return aktion(G,p.pid,{t:'zumzug'},rnd);
  if(G.phase==='hilo')return aktion(G,p.pid,G.hilo.schieben?{t:'schieben',d:'hoch'}:{t:'klau',i:0},rnd);
  if(G.phase!=='zug')return false;
  if(!G.drawn)aktion(G,p.pid,{t:'ziehen'},rnd);
  if(G.drawn.s)return aktion(G,p.pid,{t:'verfallen'},rnd);
  for(let r=0;r<p.grid.length;r++)for(let c=0;c<p.grid[r].length;c++)if(!p.grid[r][c].o)return aktion(G,p.pid,{t:'weg',r,c},rnd);
  return aktion(G,p.pid,{t:'tausch',r:0,c:0},rnd);
}

/* Computer-Möwe: kennt nur offene Karten. botWartet = sie ist am Zug; botZug = ein einzelner Schritt. */
function botWartet(G){
  const b=spieler(G,BOT);if(!b)return false;
  if(G.phase==='aufdecken')return offen(b.grid)<2;
  return (G.phase==='zug'||G.phase==='hilo')&&G.players[G.dran]===b;
}
/* Profi: schätzt für jede Karte, was Tauschen oder Aufdecken bringt – inklusive Möwenklau.
   Verdeckte Karten zählen mit dem Durchschnitt (5). */
const ERWARTET=5;
function profiSumme(g){
  const L=linien(g).map(l=>l.z.reduce((s,[r,c])=>s+g[r][c].v,0)),klau=Math.max(0,...L);
  let s=karten(g).reduce((a,k)=>a+(k.o||k.g?k.v:ERWARTET),0)-klau;
  /* zwei gleiche Farben in einer Linie: Chance auf einen späteren Klau */
  const R=g.length,C=R?g[0].length:0,reihen=[];
  if(C===3)for(let r=0;r<R;r++)reihen.push([0,1,2].map(c=>g[r][c]));
  if(R===3)for(let c=0;c<C;c++)reihen.push([0,1,2].map(r=>g[r][c]));
  for(const z of reihen){const o=z.filter(k=>k&&k.o);if(o.length===2&&o[0].c===o[1].c&&!klau)s-=Math.max(0,o[0].v+o[1].v)/4;}
  return s;
}
function profiPlatz(p,karte){
  let best=null;
  p.grid.forEach((z,r)=>z.forEach((k,c)=>{if(!k)return;
    const g=p.grid.map(x=>x.slice());g[r][c]={c:karte.c,v:karte.v,o:true};
    const w=profiSumme(g);if(!best||w<best.w)best={r,c,w};}));
  return best;
}
function profiZug(G,p,tu,rnd){
  const H=G.hilo;
  if(G.phase==='hilo'){
    if(H.schieben){const w=d=>profiSumme(schieben(p.grid,d));return tu({t:'schieben',d:w('seit')<w('hoch')?'seit':'hoch'});}
    let i=0,best=-Infinity;
    H.linien.forEach((l,j)=>{const s=l.z.reduce((a,[r,c])=>a+p.grid[r][c].v,0);if(s>best){best=s;i=j;}});
    return best<=0&&!H.pflicht?tu({t:'liegen'}):tu({t:'klau',i});
  }
  const jetzt=profiSumme(p.grid);
  if(!G.drawn){
    const t=G.ablage[G.ablage.length-1];
    if(t){const x=profiPlatz(p,t);if(x&&jetzt-x.w>=3)return tu({t:'ablage',r:x.r,c:x.c});}
    return tu({t:'ziehen'});
  }
  if(G.drawn.s==='f')for(let r=0;r<p.grid.length;r++)for(let c=0;c<p.grid[r].length;c++){const k=p.grid[r][c];if(k&&!k.o&&!k.g)return tu({t:'fernglas',r,c});}
  if(G.drawn.s)return tu({t:'verfallen'});
  const x=profiPlatz(p,G.drawn),zu=[];
  p.grid.forEach((z,r)=>z.forEach((k,c)=>{if(k&&!k.o)zu.push({r,c,k});}));
  if(x&&(jetzt-x.w>=1||!zu.length))return tu({t:'tausch',r:x.r,c:x.c});
  /* lieber eine unbekannte Karte aufdecken als eine angeschaute */
  const y=zu.find(z=>!z.k.g)||zu[0];
  return tu({t:'weg',r:y.r,c:y.c});
}

function botZug(G,rnd){
  rnd=rnd||Math.random;if(!botWartet(G))return false;
  const p=spieler(G,BOT),tu=a=>aktion(G,BOT,a,rnd);
  const zellen=[];p.grid.forEach((z,r)=>z.forEach((k,c)=>k&&zellen.push({r,c,k})));
  const zu=zellen.filter(x=>!x.k.o),zufall=l=>l[Math.floor(rnd()*l.length)];
  if(G.phase==='aufdecken'){const x=zufall(zu);return tu({t:'aufdecken',r:x.r,c:x.c});}
  const stufe=G.opt&&G.opt.staerke;
  if(stufe==='profi')return profiZug(G,p,tu,rnd);
  const anfaenger=stufe==='anfaenger'&&rnd()<.5;
  if(G.phase==='hilo')return tu(G.hilo.schieben?{t:'schieben',d:'hoch'}:{t:'klau',i:0});
  const hoch=zellen.filter(x=>x.k.o).sort((a,b)=>b.k.v-a.k.v)[0];
  const platz=v=>hoch&&hoch.k.v>=v+3?hoch:(zu.length?zufall(zu):hoch||zellen[0]);
  if(!G.drawn){
    const t=G.ablage[G.ablage.length-1];
    if(t&&t.v<=3&&!anfaenger){const x=platz(t.v);return tu({t:'ablage',r:x.r,c:x.c});}
    return tu({t:'ziehen'});
  }
  if(G.drawn.s)return tu({t:'verfallen'});
  if(anfaenger){ /* planlos: irgendwohin tauschen oder wegwerfen */
    if(zu.length&&rnd()<.5){const x=zufall(zu);return tu({t:'weg',r:x.r,c:x.c});}
    const x=zufall(zellen);return tu({t:'tausch',r:x.r,c:x.c});}
  if(G.drawn.v<=5){const x=platz(G.drawn.v);return tu({t:'tausch',r:x.r,c:x.c});}
  if(zu.length){const x=zufall(zu);return tu({t:'weg',r:x.r,c:x.c});}
  return tu({t:'tausch',r:hoch.r,c:hoch.c});
}

const API={neu,aktion,automatisch,botWartet,botZug,optSetzen,endeAb,STANDARD,BOT,linien,schieben,summe,offen,offeneSumme,auswerten,deck,MAX,ENDE_AB};
if(typeof module!=='undefined'&&module.exports)module.exports=API;else root.Ebbe=API;
})(this);
