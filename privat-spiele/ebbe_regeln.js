/* EBBE! – reine Spielregeln (ohne Oberfläche, ohne Netz). Läuft im Browser und in Node (Tests). */
(function(root){
"use strict";
const FARBEN=8, WERTE=[-1,0,1,2,3,4,5,6,7,8,9,10,11], ENDE_AB=100, MAX=6;

function mischen(a,rnd){for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function deck(rnd){const d=[];for(let c=0;c<FARBEN;c++)for(const v of WERTE)d.push({c,v});return mischen(d,rnd);}

function neu(){return {phase:'lobby',players:[],ziel:[],ablage:[],runde:0,dran:0,drawn:null,ender:null,rest:0,hilo:null,log:[],ereignis:null,nr:0,zug:0};}
function spieler(G,pid){return G.players.find(p=>p.pid===pid);}
function sag(G,text){G.log.push(text);if(G.log.length>8)G.log.shift();}
function ereignis(G,art,pid,text){G.ereignis={n:++G.nr,art,pid,text};}

function ziehKarte(G,rnd){
  if(!G.ziel.length){const top=G.ablage.pop();G.ziel=mischen(G.ablage.map(k=>({c:k.c,v:k.v})),rnd);G.ablage=top?[top]:[];sag(G,'Der Nachziehstapel wurde neu gemischt.');}
  return G.ziel.pop();
}
function ablegen(G,k){G.ablage.push({c:k.c,v:k.v});}

function starteRunde(G,rnd){
  G.runde++;G.ziel=deck(rnd);G.ablage=[];G.drawn=null;G.ender=null;G.rest=0;G.hilo=null;G.ergebnis=null;G.zug++;
  for(const p of G.players){p.grid=[];for(let r=0;r<3;r++){const z=[];for(let c=0;c<3;c++){const k=G.ziel.pop();z.push({c:k.c,v:k.v,o:false});}p.grid.push(z);}p.runde=null;}
  G.ablage.push(G.ziel.pop());G.phase='aufdecken';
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
  G.phase=G.players.some(p=>p.total>=ENDE_AB)?'ende':'runde';
  if(doppelt){sag(G,'Zu früh gefreut! '+e.name+' bekommt doppelte Punkte.');ereignis(G,'doppelt',e.pid,e.name+': Punkte verdoppelt!');}
  else ereignis(G,'runde',G.ender,'Runde vorbei!');
}

function zugEnde(G){
  const p=G.players[G.dran];G.drawn=null;G.hilo=null;
  if(G.ender===null){
    if(!p.grid.length||alleOffen(p.grid)){G.ender=p.pid;G.rest=G.players.length-1;sag(G,p.name+' hat alles offen – alle anderen sind noch einmal dran!');ereignis(G,'letzte',p.pid,p.name+' ist fertig – letzte Runde!');}
  }else G.rest--;
  if(G.ender!==null&&G.rest<=0){auswerten(G);return;}
  G.dran=(G.dran+1)%G.players.length;G.phase='zug';G.zug++;
}

/* nach einer Aktion: hat die geänderte Karte einen Möwenklau erzeugt? */
function pruefeKlau(G,p,r,c){
  const L=linien(p.grid).filter(l=>l.z.some(([a,b])=>a===r&&b===c));
  if(L.length){G.phase='hilo';G.hilo={linien:L,pflicht:false,schieben:false};}else zugEnde(G);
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
    if(G.players.length>=MAX)return false;
    G.players.push({pid,name:gleich?name+' 2':name,grid:[],total:0,verlauf:[],runde:null});
    sag(G,name+' ist an Bord.');return true;
  }
  if(!p)return false;
  if(a.t==='start'){if(G.phase!=='lobby'||G.players.length<2)return false;starteRunde(G,rnd);return true;}
  if(a.t==='weiter'){if(G.phase!=='runde')return false;starteRunde(G,rnd);return true;}
  if(a.t==='nochmal'){if(G.phase!=='ende')return false;G.players.forEach(x=>{x.total=0;x.verlauf=[];});G.runde=0;G.log=[];starteRunde(G,rnd);return true;}
  const karte=()=>p.grid[a.r]&&p.grid[a.r][a.c];
  if(a.t==='aufdecken'){
    if(G.phase!=='aufdecken'||offen(p.grid)>=2)return false;const k=karte();if(!k||k.o)return false;k.o=true;
    if(G.players.every(x=>offen(x.grid)>=2)){
      const max=Math.max(...G.players.map(x=>offeneSumme(x.grid)));
      const beste=G.players.map((x,i)=>[x,i]).filter(([x])=>offeneSumme(x.grid)===max);
      G.dran=beste[Math.floor(rnd()*beste.length)][1];G.phase='zug';G.zug++;
      sag(G,G.players[G.dran].name+' beginnt (höchste Summe: '+max+').');
    }
    return true;
  }
  if(G.players[G.dran]!==p)return false;
  if(G.phase==='zug'){
    if(a.t==='ziehen'){if(G.drawn)return false;G.drawn=ziehKarte(G,rnd);return true;}
    if(a.t==='ablage'){ /* offene Ablagekarte gegen eigene Karte tauschen */
      if(G.drawn||!karte()||!G.ablage.length)return false;
      const alt=karte(),n=G.ablage.pop();p.grid[a.r][a.c]={c:n.c,v:n.v,o:true};ablegen(G,alt);
      sag(G,p.name+' nimmt die '+n.v+' vom Ablagestapel.');pruefeKlau(G,p,a.r,a.c);return true;
    }
    if(a.t==='tausch'){
      if(!G.drawn||!karte())return false;
      const alt=karte(),n=G.drawn;p.grid[a.r][a.c]={c:n.c,v:n.v,o:true};ablegen(G,alt);
      sag(G,p.name+' tauscht die gezogene Karte ein.');pruefeKlau(G,p,a.r,a.c);return true;
    }
    if(a.t==='weg'){ /* gezogene Karte ablegen und eine verdeckte aufdecken */
      const k=karte();if(!G.drawn||!k||k.o)return false;
      ablegen(G,G.drawn);k.o=true;sag(G,p.name+' wirft die gezogene Karte weg und deckt auf.');pruefeKlau(G,p,a.r,a.c);return true;
    }
    return false;
  }
  if(G.phase==='hilo'){
    const H=G.hilo;
    if(a.t==='liegen'){if(H.pflicht||H.schieben)return false;zugEnde(G);return true;}
    if(a.t==='klau'){
      const l=H.linien[a.i];if(H.schieben||!l)return false;
      entfernen(G,p,l);sag(G,'MÖWENKLAU! '+p.name+' wird 3 Karten los.');ereignis(G,'klau',p.pid,'MÖWENKLAU!');
      if(hatLuecke(p.grid)){G.hilo={linien:[],pflicht:false,schieben:true};}else zugEnde(G);
      return true;
    }
    if(a.t==='schieben'){
      if(!H.schieben||(a.d!=='hoch'&&a.d!=='seit'))return false;
      p.grid=schieben(p.grid,a.d);const L=linien(p.grid);
      if(L.length)G.hilo={linien:L,pflicht:true,schieben:false};else zugEnde(G);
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
  if(G.phase==='hilo')return aktion(G,p.pid,G.hilo.schieben?{t:'schieben',d:'hoch'}:{t:'klau',i:0},rnd);
  if(G.phase!=='zug')return false;
  if(!G.drawn)aktion(G,p.pid,{t:'ziehen'},rnd);
  for(let r=0;r<p.grid.length;r++)for(let c=0;c<p.grid[r].length;c++)if(!p.grid[r][c].o)return aktion(G,p.pid,{t:'weg',r,c},rnd);
  return aktion(G,p.pid,{t:'tausch',r:0,c:0},rnd);
}

const API={neu,aktion,automatisch,linien,schieben,summe,offen,offeneSumme,auswerten,deck,MAX,ENDE_AB};
if(typeof module!=='undefined'&&module.exports)module.exports=API;else root.Ebbe=API;
})(this);
