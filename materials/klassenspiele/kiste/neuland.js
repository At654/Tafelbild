/* Neuland – Die Karte vergisst nichts. Eroberungsspiel mit Kampagne (privater Spieleabend). */
(function(){
const W=Kiste.W,D=x=>W(x);
/* Karte: Sechsecke, jede zweite Zeile um ein halbes Feld versetzt */
const KARTE=[
'.aabb....ff....',
'.aabbc..ffgg...',
'..ddcc..hfgg...',
'..ddee..hhii...',
'...ee...hhii...',
'...............',
'....kkll.......',
'...kkmll....xx.',
'...nnmmoo..xxy.',
'....nnpoo...yyz',
'......pp.....zz',
'...............',
'.qqrr.....uuv..',
'.qqrrs...uuvv..',
'..ttss....wwv..',
'..tts.....ww...'];
const NAMEN={a:'Dünenkap',b:'Strandhafer',c:'Bernsteinbucht',d:'Flugsand',e:'Leuchtturm',f:'Steilküste',g:'Adlerfels',h:'Klippenpass',i:'Echotal',
k:'Tannengrund',l:'Harzwald',m:'Lichtung',n:'Moorsteg',o:'Pilzhain',p:'Wurzeltor',q:'Salzwiese',r:'Prielland',s:'Muschelbank',t:'Schlickfeld',
u:'Aschestrand',v:'Glutberg',w:'Obsidianhof',x:'Nebelhafen',y:'Geisterriff',z:'Perlengrotte'};
const INSELN=[
{n:'Dünenland',r:'abcde',b:2,f:'#e6cf8f'},{n:'Felsenriff',r:'fghi',b:2,f:'#b9b3c9'},{n:'Tannholm',r:'klmnop',b:3,f:'#9fc48a'},
{n:'Salzmarsch',r:'qrst',b:2,f:'#a9d3cf'},{n:'Glutinsel',r:'uvw',b:1,f:'#e3a186'},{n:'Nebelinsel',r:'xyz',b:2,f:'#cfd6e4'}];
const SEE=['ch','ek','ed','il','nt','ps','pu','sw','oy','iy','vz'];
const VOLK=[
{n:'Möwenflotte',i:'🐦',f:'#f4f4f4',tx:'#14264f',k:'Angriff über einen Seeweg: bester Würfel +1.'},
{n:'Krabbenheer',i:'🦀',f:'#d94b3d',tx:'#fff',k:'Verteidigt mit nur 1 Truppe: Würfel +1.'},
{n:'Robbenrudel',i:'🦭',f:'#3d6fd9',tx:'#fff',k:'Jede Runde 1 Verstärkung mehr.'},
{n:'Fuchsbande',i:'🦊',f:'#f08a24',tx:'#14264f',k:'Erster Angriff im Zug: bester Würfel +1.'},
{n:'Froschbund',i:'🐸',f:'#3c9d4e',tx:'#fff',k:'Darf am Zugende zweimal verschieben.'}];
const SPEICHER='neuland_karte';
const leer=()=>({spiel:1,stadt:{},festung:{},feld:{},wege:[],flotte:{},chronik:[]});
function laden(){try{return Object.assign(leer(),JSON.parse(localStorage.getItem(SPEICHER)||'{}'));}catch(e){return leer();}}
function speichern(k){try{localStorage.setItem(SPEICHER,JSON.stringify(k));}catch(e){}}

/* Felder und Nachbarn aus der Zeichnung ableiten */
const HEX={},NB={};
KARTE.forEach((z,y)=>[...z].forEach((c,x)=>{if(c!=='.')(HEX[c]=HEX[c]||[]).push([x,y]);}));
const ALLE=Object.keys(NAMEN);ALLE.forEach(t=>NB[t]=new Set());
KARTE.forEach((z,y)=>[...z].forEach((c,x)=>{if(c==='.')return;const o=y%2;
  [[x-1,y],[x+1,y],[x-1+o,y-1],[x+o,y-1],[x-1+o,y+1],[x+o,y+1]].forEach(([a,b])=>{const d=KARTE[b]&&KARTE[b][a];if(d&&d!=='.'&&d!==c){NB[c].add(d);NB[d].add(c);}});}));
const insel=t=>INSELN.findIndex(i=>i.r.includes(t));
const da=(s,t)=>!!s.g[t];
const wege=s=>SEE.concat(s.k.wege).filter(w=>da(s,w[0])&&da(s,w[1]));
function nachbarn(s,t){const n=new Set([...NB[t]].filter(x=>da(s,x)));wege(s).forEach(w=>{if(w[0]===t)n.add(w[1]);if(w[1]===t)n.add(w[0]);});return [...n];}
const uebersee=(s,a,b)=>!NB[a].has(b);
const meine=(s,p)=>Object.keys(s.g).filter(t=>s.g[t].p===p);
const inselnVon=(s,p)=>INSELN.filter(i=>da(s,i.r[0])&&[...i.r].every(t=>s.g[t].p===p));
const punkte=(s,p)=>s.haupt.filter(t=>s.g[t].p===p).length+inselnVon(s,p).length+s.stern[p];
const volk=(s,p)=>s.volk[p];
const tname=(s,t)=>(s.k.stadt[t]&&s.k.stadt[t]!==true?s.k.stadt[t]:NAMEN[t]);
function nachschub(s,p){const m=meine(s,p);return Math.max(3,Math.floor(m.length/3))+inselnVon(s,p).reduce((a,i)=>a+i.b,0)+m.filter(t=>s.k.stadt[t]).length+(volk(s,p)===2?1:0);}
function meld(s,x){s.log.unshift(x);s.log.length=Math.min(s.log.length,6);}

function beginn(s){s.ph='setzen';s.rest=nachschub(s,s.z);s.erobert=false;s.angriffe=0;s.schub=0;s.wurf=null;}
function weiter(s){
  if(s.erobert){s.muschel[s.z]++;if(s.muschel[s.z]>=4){s.muschel[s.z]=0;s.stern[s.z]++;meld(s,'⭐ '+s.nam[s.z]+' tauscht 4 Muscheln gegen einen Stern.');}}
  do{s.z=(s.z+1)%s.n;if(s.z===0){s.runde++;flut(s);}}while(!meine(s,s.z).length);
  if(s.runde>30){const w=[...Array(s.n).keys()].sort((a,b)=>punkte(s,b)-punkte(s,a)||meine(s,b).length-meine(s,a).length)[0];sieg(s,w);return;}
  /* Sieg durch Punkte erst, wenn man sie eine Runde lang gehalten hat */
  if(punkte(s,s.z)>=s.ziel){sieg(s,s.z);return;}
  beginn(s);
}
/* Kapitel 2: ab der 3. Partie kommt jede Runde eine Sturmflut */
function flut(s){if(s.k.spiel<3)return;const ts=Object.keys(s.g).filter(t=>s.g[t].n>1);if(!ts.length)return;
  const t=ts[s.flutzahl=(s.flutzahl*31+17)%997,s.flutzahl%ts.length];s.g[t].n--;meld(s,'🌊 Sturmflut: '+tname(s,t)+' verliert 1 Truppe.');}
function sieg(s,p){s.sieger=p;s.ph='erbe';s.z=p;s.wurf=null;}
function pruefe(s){
  const lebt=[...Array(s.n).keys()].filter(p=>meine(s,p).length);
  if(lebt.length===1){sieg(s,lebt[0]);return true;}
  return false;
}
function start(n,ctx){
  const k=laden();
  const ts=ALLE.filter(t=>k.spiel>=5||insel(t)!==5);   /* Kapitel 3: Nebelinsel taucht auf */
  const s={n,k,g:{},nam:ctx.spieler.map(p=>p.name),volk:ctx.misch([0,1,2,3,4]).slice(0,n),haupt:[],stern:Array(n).fill(0),muschel:Array(n).fill(0),
    z:0,runde:1,ziel:n===2?5:4,log:[],flutzahl:ctx.rnd(997),sieger:null,gewaehlt:false};
  ts.forEach(t=>s.g[t]={p:-1,n:1});
  /* Hauptstädte möglichst weit auseinander */
  const weit=(a,b)=>{let front=[a],seen={[a]:0};while(front.length){const v=front.shift();for(const w of nachbarn(s,v))if(!(w in seen)){seen[w]=seen[v]+1;front.push(w);}}return seen[b]||0;};
  s.haupt.push(ts[ctx.rnd(ts.length)]);
  while(s.haupt.length<n){let best=-1,wahl=[];for(const t of ts){if(s.haupt.includes(t))continue;const d=Math.min(...s.haupt.map(h=>weit(h,t)));if(d>best){best=d;wahl=[t];}else if(d===best)wahl.push(t);}s.haupt.push(wahl[ctx.rnd(wahl.length)]);}
  s.haupt.forEach((t,p)=>s.g[t]={p,n:3});
  ctx.misch(ts.filter(t=>!s.haupt.includes(t))).forEach((t,i)=>s.g[t].p=(n-1-i%n));
  const summe={2:38,3:30,4:26,5:22}[n];
  for(let p=0;p<n;p++){const m=meine(s,p);let frei=summe-m.reduce((a,t)=>a+s.g[t].n,0)+(k.flotte[s.volk[p]]||0);while(frei-->0)s.g[m[ctx.rnd(m.length)]].n++;}
  meld(s,'Partie '+k.spiel+' beginnt.'+(k.spiel>=3?' Sturmfluten sind möglich.':''));
  beginn(s);return s;
}
/* Ein Würfelwurf: bis zu 3 gegen bis zu 2, Gleichstand hält der Verteidiger */
function kampf(s,von,nach,ctx){
  const a=s.g[von],d=s.g[nach],w6=()=>1+ctx.rnd(6),ab=(x,y)=>y-x;
  const wa=Array.from({length:Math.min(3,a.n-1)},w6).sort(ab),wd=Array.from({length:Math.min(2,d.n)},w6).sort(ab);
  if(volk(s,a.p)===0&&uebersee(s,von,nach))wa[0]++;
  if(volk(s,a.p)===3&&s.angriffe===0)wa[0]++;
  if(volk(s,d.p)===1&&d.n===1)wd[0]++;
  if(s.k.festung[nach])wd[0]++;
  if(s.k.feld[nach])wd[0]--;
  let va=0,vd=0;for(let i=0;i<Math.min(wa.length,wd.length);i++)if(wa[i]>wd[i])vd++;else va++;
  a.n-=va;d.n-=vd;s.tote[nach]=(s.tote[nach]||0)+va+vd;
  s.wurf={von,nach,wa,wd,va,vd};return wa.length;
}
function zug(s,i,a,ctx){
  if(!a||typeof a!=='object'||i!==s.z)return false;
  const m=t=>typeof t==='string'&&Object.prototype.hasOwnProperty.call(s.g,t);
  const ganz=(x,min,max)=>Number.isInteger(x)&&x>=min&&x<=max;
  if(s.ph==='setzen'){
    if(a.a!=='setzen'||!m(a.t)||s.g[a.t].p!==i||!ganz(a.n,1,s.rest))return false;
    s.g[a.t].n+=a.n;s.rest-=a.n;if(!s.rest)s.ph='angriff';return true;
  }
  if(s.ph==='angriff'){
    if(a.a==='fertig'){s.ph='ziehen';s.schub=volk(s,i)===4?2:1;s.wurf=null;return true;}
    if(a.a!=='angriff'||!m(a.von)||!m(a.nach)||s.g[a.von].p!==i||s.g[a.nach].p===i||s.g[a.von].n<2||!nachbarn(s,a.von).includes(a.nach))return false;
    s.tote=s.tote||{};const gegner=s.g[a.nach].p;let w;
    do{w=kampf(s,a.von,a.nach,ctx);s.angriffe++;}while(a.alle===true&&s.g[a.von].n>1&&s.g[a.nach].n>0);
    if(s.g[a.nach].n<=0){
      const mit=Math.min(w,s.g[a.von].n-1);s.g[a.nach]={p:i,n:mit};s.g[a.von].n-=mit;s.erobert=true;
      meld(s,VOLK[volk(s,i)].i+' '+s.nam[i]+' erobert '+tname(s,a.nach)+'.');
      if(!meine(s,gegner).length)meld(s,'💀 '+s.nam[gegner]+' ist ausgeschieden.');
      if(pruefe(s))return true;
      if(s.g[a.von].n>1){s.ph='nach';s.weg=[a.von,a.nach];}
    }
    return true;
  }
  if(s.ph==='nach'){
    const [von,nach]=s.weg;if(a.a!=='nach'||!ganz(a.n,0,s.g[von].n-1))return false;
    s.g[von].n-=a.n;s.g[nach].n+=a.n;s.ph='angriff';return true;
  }
  if(s.ph==='ziehen'){
    if(a.a==='ende'){weiter(s);return true;}
    if(a.a!=='zug'||!m(a.von)||!m(a.nach)||a.von===a.nach||s.g[a.von].p!==i||s.g[a.nach].p!==i||!ganz(a.n,1,s.g[a.von].n-1)||!kette(s,a.von).includes(a.nach))return false;
    s.g[a.von].n-=a.n;s.g[a.nach].n+=a.n;if(!--s.schub)weiter(s);return true;
  }
  if(s.ph==='erbe'){
    if(a.a!=='erbe'||s.gewaehlt)return false;
    const k=s.k,nm=s.nam[i],v=volk(s,i);let was;
    if(a.art==='stadt'){if(!m(a.t)||k.stadt[a.t])return false;const name=String(a.name||'').trim().slice(0,16);k.stadt[a.t]=name||true;was=nm+' gründet die Stadt '+tname(s,a.t)+'.';}
    else if(a.art==='festung'){if(!m(a.t)||k.festung[a.t])return false;k.festung[a.t]=true;was=nm+' baut eine Festung in '+tname(s,a.t)+'.';}
    else if(a.art==='seeweg'){if(!m(a.t)||!m(a.u)||a.t===a.u||nachbarn(s,a.t).includes(a.u)||insel(a.t)===insel(a.u))return false;k.wege.push(a.t+a.u);was=nm+' eröffnet den Seeweg '+tname(s,a.t)+' – '+tname(s,a.u)+'.';}
    else if(a.art==='volk'){if((k.flotte[v]||0)>=6)return false;k.flotte[v]=(k.flotte[v]||0)+2;was='Die '+VOLK[v].n+' wächst: ab jetzt 2 Starttruppen mehr.';}
    else return false;
    k.chronik.unshift('Partie '+k.spiel+' ('+nm+', '+VOLK[v].n+'): '+was);
    const blutig=Object.keys(s.tote||{}).filter(t=>!k.feld[t]&&!k.festung[t]).sort((x,y)=>s.tote[y]-s.tote[x])[0];
    if(blutig&&s.tote[blutig]>=8){k.feld[blutig]=true;k.chronik.unshift('Partie '+k.spiel+': '+tname(s,blutig)+' wird zum Schlachtfeld.');}
    k.spiel++;
    if(k.spiel===3)k.chronik.unshift('📜 Kapitel 2: Ab jetzt kommen Sturmfluten.');
    if(k.spiel===5)k.chronik.unshift('📜 Kapitel 3: Die Nebelinsel taucht aus dem Meer auf!');
    k.chronik.length=Math.min(k.chronik.length,30);
    s.gewaehlt=true;s.neu=k.chronik[0];speichern(k);return true;
  }
  return false;
}
/* alle eigenen Gebiete, die über eigene Gebiete erreichbar sind */
function kette(s,von){const p=s.g[von].p,seen=new Set([von]),front=[von];while(front.length)for(const w of nachbarn(s,front.shift()))if(s.g[w].p===p&&!seen.has(w)){seen.add(w);front.push(w);}seen.delete(von);return [...seen];}

/* ---------- Computer ---------- */
function bot(s,i,ctx){
  const m=meine(s,i),feinde=t=>nachbarn(s,t).filter(x=>s.g[x].p!==i),druck=t=>feinde(t).reduce((a,x)=>a+s.g[x].n,0);
  const front=m.filter(t=>feinde(t).length),zufall=a=>a[ctx.rnd(a.length)];
  const wert=t=>{const o=s.g[t].p,ins=INSELN[insel(t)];return (s.haupt.includes(t)?5:0)+([...ins.r].filter(x=>x!==t&&da(s,x)).every(x=>s.g[x].p===i)?4:0)
    +([...ins.r].every(x=>da(s,x)&&s.g[x].p===o)?3:0)+(s.k.stadt[t]?1:0);};
  if(s.ph==='setzen'){
    if(!front.length)return {a:'setzen',t:m[0],n:s.rest};
    if(ctx.anfaenger)return {a:'setzen',t:zufall(front),n:Math.min(s.rest,1+ctx.rnd(3))};
    const droht=o=>o!==i&&punkte(s,o)>=s.ziel;
    const note=t=>Math.max(...feinde(t).map(x=>(droht(s.g[x].p)?6:0)+wert(x)*2+s.g[t].n-s.g[x].n))+(s.haupt.includes(t)&&druck(t)>s.g[t].n?8:0);
    return {a:'setzen',t:front.slice().sort((a,b)=>note(b)-note(a))[0],n:s.rest};
  }
  if(s.ph==='angriff'){
    const L=[];for(const von of front)if(s.g[von].n>1)for(const nach of feinde(von)){const vor=s.g[von].n-s.g[nach].n,stopp=!ctx.anfaenger&&punkte(s,s.g[nach].p)>=s.ziel&&(s.haupt.includes(nach)||INSELN[insel(nach)].r.split('').every(x=>da(s,x)&&s.g[x].p===s.g[nach].p));
      if(vor>=(ctx.anfaenger?2:1)||(!ctx.anfaenger&&vor>=0&&wert(nach)>=4&&s.g[von].n>2)||(stopp&&s.g[von].n>2))L.push({von,nach,note:(stopp?20:0)+vor+wert(nach)*(ctx.anfaenger?0:2)+ctx.rnd(3)});}
    if(!L.length||(ctx.anfaenger&&s.angriffe>2&&ctx.rnd(3)===0))return {a:'fertig'};
    L.sort((a,b)=>b.note-a.note);return {a:'angriff',von:L[0].von,nach:L[0].nach,alle:true};
  }
  if(s.ph==='nach'){const [von,nach]=s.weg,frei=s.g[von].n-1,dv=druck(von),dn=druck(nach);return {a:'nach',n:!dv?frei:!dn?0:Math.round(frei*dn/(dn+dv))};}
  if(s.ph==='ziehen'){
    const quellen=m.filter(t=>!feinde(t).length&&s.g[t].n>1).sort((a,b)=>s.g[b].n-s.g[a].n);
    for(const von of quellen){const ziele=kette(s,von).filter(t=>feinde(t).length);if(ziele.length){ziele.sort((a,b)=>druck(b)-s.g[b].n-(druck(a)-s.g[a].n));return {a:'zug',von,nach:ziele[0],n:s.g[von].n-1};}}
    return {a:'ende'};
  }
  const frei=m.filter(t=>!s.k.stadt[t]);
  if(frei.length)return {a:'erbe',art:'stadt',t:zufall(frei)};
  const f=Object.keys(s.g).filter(t=>!s.k.festung[t]);
  return f.length?{a:'erbe',art:'festung',t:zufall(f)}:{a:'erbe',art:'volk'};
}

/* ---------- Bild ---------- */
const R=12,B=R*Math.sqrt(3);
const mitte=(x,y)=>[B*(x+.5+(y%2)/2),R*(1+1.5*y)];
const sechs=(cx,cy)=>[...Array(6).keys()].map(i=>{const w=Math.PI/180*(60*i-30);return (cx+(R+.4)*Math.cos(w)).toFixed(1)+','+(cy+(R+.4)*Math.sin(w)).toFixed(1);}).join(' ');
const anker=t=>{const P=HEX[t].map(h=>mitte(...h)),mx=P.reduce((a,p)=>a+p[0],0)/P.length,my=P.reduce((a,p)=>a+p[1],0)/P.length;
  return P.slice().sort((a,b)=>Math.hypot(a[0]-mx,a[1]-my)-Math.hypot(b[0]-mx,b[1]-my))[0];};
function karte(s,wahl,ziele){
  const W_=B*15.5,H=R*(1.5*KARTE.length+.5);
  let o=`<svg viewBox="0 0 ${W_.toFixed(0)} ${H.toFixed(0)}" class="nlKarte" dir="ltr" role="group" aria-label="Inselkarte"><rect width="100%" height="100%" rx="10" fill="#17416b"/>`;
  wege(s).forEach(w=>{const a=anker(w[0]),b=anker(w[1]);o+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#cfe8ff" stroke-width="1.4" stroke-dasharray="3 3"/>`;});
  Object.keys(s.g).forEach(t=>{const g=s.g[t],v=VOLK[volk(s,g.p)],ins=INSELN[insel(t)];
    o+=`<g data-t="${t}" tabindex="0" role="button" aria-label="${Kiste.esc(tname(s,t))}, ${Kiste.esc(s.nam[g.p])}, ${g.n} Truppen" class="${wahl===t?'nlWahl':ziele.includes(t)?'nlZiel':''}">`;
    HEX[t].forEach(h=>{const [x,y]=mitte(...h);o+=`<polygon points="${sechs(x,y)}" fill="${ins.f}"/>`;});
    /* Grenzen: nur Kanten zu anderem Gebiet */
    HEX[t].forEach(([hx,hy])=>{const [x,y]=mitte(hx,hy),o2=hy%2,nb=[[hx+1,hy],[hx+o2,hy+1],[hx-1+o2,hy+1],[hx-1,hy],[hx-1+o2,hy-1],[hx+o2,hy-1]];
      nb.forEach(([a,b],i)=>{if(KARTE[b]&&KARTE[b][a]===t)return;const p=k=>{const w=Math.PI/180*(60*k-30);return [(x+R*Math.cos(w)).toFixed(1),(y+R*Math.sin(w)).toFixed(1)];},A=p(i),E=p(i+1);
        o+=`<line class="nlRand" x1="${A[0]}" y1="${A[1]}" x2="${E[0]}" y2="${E[1]}"/>`;});});
    const [x,y]=anker(t),zeichen=(s.haupt.includes(t)?'👑':'')+(s.k.stadt[t]?'🏠':'')+(s.k.festung[t]?'🏰':'')+(s.k.feld[t]?'💥':'');
    o+=`<circle cx="${x}" cy="${y}" r="10" fill="${v.f}" stroke="#14264f" stroke-width="1.5"/><text x="${x}" y="${y+4}" class="nlZahl" fill="${v.tx}">${g.n}</text>`;
    if(zeichen)o+=`<text x="${x}" y="${y-9}" class="nlSym">${zeichen}</text>`;
    o+='</g>';});
  return o+'</svg>';
}
const CSS='.nlKarte{display:block;width:100%;max-width:640px;margin:auto;touch-action:manipulation}.nlKarte g{cursor:pointer}.nlRand{stroke:#5a4a3a;stroke-width:1.3;stroke-linecap:round}'
+'.nlKarte .nlWahl polygon{fill:#ffd34d}.nlKarte .nlZiel polygon{fill:#ff9d94}.nlZahl{font:800 11px system-ui,sans-serif;text-anchor:middle}.nlSym{font-size:9px;text-anchor:middle}'
+'.nlLeiste{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:8px 0}.nlP{background:#19294f;border-radius:10px;padding:5px 9px;font-size:14px;border:3px solid transparent}.nlP.nlAn{border-color:#ffd34d}'
+'.nlTat{background:#19294f;border-radius:14px;padding:10px;margin:8px auto;max-width:640px;text-align:center}.nlTat .kiBtn{display:inline-block;width:auto;margin:4px}'
+'.nlTat input{margin:4px}.nlWurf{font-size:18px;font-weight:800}.nlWurf b{display:inline-block;width:30px;height:30px;line-height:30px;border-radius:7px;margin:2px;background:#d93a2b}.nlWurf b.v{background:#fff;color:#14264f}'
+'.nlLog{max-width:640px;margin:8px auto;font-size:14px;color:#cdd6ee}';
const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);

function zeichne(el,s,api){
  const L=api.lokal,e=api.esc,marke=s.z+s.ph+s.runde;
  if(L.marke!==marke){L.marke=marke;L.von=null;L.nach=null;L.art=null;}
  const darf=api.darf,i=s.z,ziele=[];
  const droht=s.ph!=='erbe'?s.nam.filter((n,p)=>punkte(s,p)>=s.ziel):[];
  if(darf&&L.von){if(s.ph==='angriff')ziele.push(...nachbarn(s,L.von).filter(t=>s.g[t].p!==i));if(s.ph==='ziehen')ziele.push(...kette(s,L.von));}
  const leiste=s.nam.map((n,p)=>{const v=VOLK[volk(s,p)],kurz=punkte(s,p)>=s.ziel?' ⚠️':'';return `<div class="nlP ${p===i?'nlAn':''}" style="${meine(s,p).length?'':'opacity:.4'}"><span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:${v.f}"></span> ${v.i} ${e(n)} · 🎯 ${punkte(s,p)}/${s.ziel}${kurz} · 🐚 ${s.muschel[p]}</div>`;}).join('');
  const K=(id,txt,hell)=>`<button class="kiBtn ${hell?'kiHell':''}" data-k="${id}">${txt}</button>`;
  let tat='',wurf='';
  if(s.wurf&&s.ph!=='erbe')wurf=`<p class="nlWurf">${e(tname(s,s.wurf.von))} → ${e(tname(s,s.wurf.nach))}<br>${s.wurf.wa.map(x=>`<b>${x}</b>`).join('')} gegen ${s.wurf.wd.map(x=>`<b class="v">${x}</b>`).join('')}<br>Verluste: Angriff ${s.wurf.va}, Verteidigung ${s.wurf.vd}</p>`;
  if(s.ph==='erbe'&&s.gewaehlt)tat=`<p>📜 ${e(s.neu)}</p><p>Die Karte merkt sich das für die nächste Partie.</p>`;
  else if(!darf)tat=s.ph==='erbe'?'<p>Der Sieg verändert die Karte …</p>':'';
  else if(s.ph==='setzen')tat=`<p><b>Verstärkung: ${s.rest}</b><br>Tippe auf ein eigenes Gebiet.</p>${L.von?`<p>${e(tname(s,L.von))}</p>${K('s1','+1')}${s.rest>=5?K('s5','+5',1):''}${K('sa','alle '+s.rest,1)}`:''}`;
  else if(s.ph==='angriff')tat=`<p>${!L.von?'Angreifen: Tippe auf ein eigenes Gebiet mit mindestens 2 Truppen.':!L.nach?'Von '+e(tname(s,L.von))+': Tippe auf ein rotes Ziel.':e(tname(s,L.von))+' ('+s.g[L.von].n+') → '+e(tname(s,L.nach))+' ('+s.g[L.nach].n+')'}</p>${L.von&&L.nach&&s.g[L.von].n>1?K('a1','🎲 Einmal würfeln')+K('aa','⚔️ Bis zur Entscheidung',1):''}${K('fertig','Angriffe beenden ➜',1)}`;
  else if(s.ph==='nach'){const frei=s.g[s.weg[0]].n-1;tat=`<p>Erobert! Wie viele Truppen ziehen noch nach ${e(tname(s,s.weg[1]))}?</p>${K('n'+frei,'alle '+frei)}${frei>1?K('n'+Math.ceil(frei/2),'die Hälfte ('+Math.ceil(frei/2)+')',1):''}${K('n0','keine',1)}`;}
  else if(s.ph==='ziehen')tat=`<p>Verschieben (noch ${s.schub}×): ${!L.von?'Tippe auf das Start-Gebiet.':!L.nach?'Tippe auf ein rotes Ziel.':e(tname(s,L.von))+' → '+e(tname(s,L.nach))}</p>${L.von&&L.nach&&s.g[L.von].n>1?K('za','alle '+(s.g[L.von].n-1))+(s.g[L.von].n>2?K('zh','die Hälfte',1):''):''}${K('ende','Zug beenden ➜',1)}`;
  else {
    const arten=[['stadt','🏠 Stadt gründen','+1 Verstärkung für den Besitzer'],['festung','🏰 Festung bauen','Verteidiger: bester Würfel +1'],['seeweg','⛵ Seeweg eröffnen','neue Verbindung zweier Inseln']];
    if((s.k.flotte[volk(s,i)]||0)<6)arten.push(['volk','💪 Volk stärken','2 Starttruppen mehr']);
    tat=`<p><b>🏆 Sieg! Verändere die Karte für immer:</b></p>${arten.map(a=>K('w-'+a[0],a[1],L.art!==a[0])).join('')}`;
    const a=arten.find(x=>x[0]===L.art);
    if(a){tat+=`<p>${a[2]}</p>`;
      if(L.art==='volk')tat+=K('ok','Bestätigen');
      else{tat+=`<p>${!L.von?'Tippe auf ein Gebiet.':e(tname(s,L.von))+(L.art==='seeweg'?' → '+(L.nach?e(tname(s,L.nach)):'zweites Gebiet auf anderer Insel antippen'):'')}</p>`;
        if(L.art==='stadt'&&L.von)tat+=`<input id="nlName" maxlength="16" placeholder="Name der Stadt" value="${e(L.name||'')}">`;
        if(L.von&&(L.art!=='seeweg'||L.nach))tat+=K('ok','Bestätigen');}}
  }
  el.innerHTML=`<div class="nlLeiste">${leiste}</div>${droht.length?`<p class="kiHinweis">⚠️ ${droht.map(e).join(', ')}: Punkteziel erreicht. Jetzt aufhalten!</p>`:''}${karte(s,L.von,L.nach?[L.nach]:ziele)}<div class="nlTat" aria-live="polite">${wurf}${tat}</div>
   <div class="nlLog">${s.log.map(x=>'<div>'+e(x)+'</div>').join('')}
   <details class="kiRegeln" ${L.buch?'open':''}><summary>📖 Völker, Inseln, Chronik</summary>
   ${s.nam.map((n,p)=>`<p>${VOLK[volk(s,p)].i} <b>${VOLK[volk(s,p)].n}</b> (${e(n)}): ${VOLK[volk(s,p)].k}</p>`).join('')}
   <p>${INSELN.filter(x=>da(s,x.r[0])).map(x=>`<span style="color:${x.f}">■</span> ${x.n} +${x.b}`).join(' · ')}</p>
   <p><b>Chronik (Partie ${s.k.spiel}):</b></p>${s.k.chronik.map(x=>'<p>'+e(x)+'</p>').join('')||'<p>Noch unbeschrieben.</p>'}
   ${api.ich===0?'<button class="kiBtn kiKlein" data-k="reset">Neue Kampagne (Karte zurücksetzen)</button>':''}</details></div>`;
  const d=el.querySelector('details');d.ontoggle=()=>{L.buch=d.open;};
  const nm=el.querySelector('#nlName');if(nm)nm.oninput=()=>{L.name=nm.value;};
  el.querySelectorAll('[data-t]').forEach(g=>{const tippe=()=>{
    if(!api.darf)return;const t=g.dataset.t,mein=s.g[t].p===i;
    if(s.ph==='setzen'){if(mein)L.von=t;}
    else if(s.ph==='angriff'){if(mein){L.von=s.g[t].n>1?t:null;L.nach=null;}else if(L.von&&nachbarn(s,L.von).includes(t))L.nach=t;}
    else if(s.ph==='ziehen'){if(!mein)return;if(L.von&&t!==L.von&&kette(s,L.von).includes(t))L.nach=t;else{L.von=s.g[t].n>1?t:null;L.nach=null;}}
    else if(s.ph==='erbe'&&L.art){if(L.art==='seeweg'&&L.von&&insel(t)!==insel(L.von)&&!nachbarn(s,L.von).includes(t))L.nach=t;else{L.von=t;L.nach=null;}}
    api.neu();};
    g.onclick=tippe;g.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();tippe();}};});
  el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k;
    if(k==='reset'){if(confirm('Städte, Festungen, Seewege und Chronik löschen? Das gilt ab der nächsten Partie.')){try{localStorage.removeItem(SPEICHER);}catch(x){}b.textContent='Gelöscht ✓';}return;}
    if(k.startsWith('w-')){L.art=k.slice(2);L.von=L.nach=null;api.neu();return;}
    if(!api.darf)return;
    if(k==='s1')api.send({a:'setzen',t:L.von,n:1});else if(k==='s5')api.send({a:'setzen',t:L.von,n:5});else if(k==='sa')api.send({a:'setzen',t:L.von,n:s.rest});
    else if(k==='a1'||k==='aa'){api.ton(180,.15);api.send({a:'angriff',von:L.von,nach:L.nach,alle:k==='aa'});}
    else if(k==='fertig'||k==='ende')api.send({a:k});
    else if(k[0]==='n')api.send({a:'nach',n:+k.slice(1)});
    else if(k==='za'||k==='zh')api.send({a:'zug',von:L.von,nach:L.nach,n:k==='za'?s.g[L.von].n-1:Math.ceil((s.g[L.von].n-1)/2)});
    else if(k==='ok')api.send({a:'erbe',art:L.art,t:L.von,u:L.nach,name:L.name});});
}

Kiste.spiel({
  icon:'🗺️',name:D('Neuland – Die Karte vergisst nichts'),kurz:D('Erobert die Inseln. Wer gewinnt, verändert die Karte für alle folgenden Partien. 2 bis 5, auch gegen den Computer.'),
  regeln:D('<li><b>Zug:</b> Verstärkung setzen, angreifen (so oft du willst), einmal Truppen verschieben.</li><li><b>Verstärkung:</b> 1 je 3 Gebiete (mindestens 3), dazu Insel-Boni und Städte.</li><li><b>Würfeln:</b> Angriff bis 3 Würfel, Verteidigung bis 2. Höchste gegen höchste. Gleichstand gewinnt die Verteidigung.</li><li>Gestrichelte Linien sind Seewege.</li><li><b>Siegpunkte 🎯:</b> jede Hauptstadt 👑 in deiner Hand 1, jede ganze Insel 1, je 4 Muscheln 🐚 1 (1 Muschel pro Zug mit Eroberung).</li><li>Ziel: 4 Punkte (zu zweit 5), die du beim Start deines Zuges noch hast (also eine Runde halten). Oder du bleibst als Einzige übrig. Nach 30 Runden zählt der Punktestand.</li><li><b>Kampagne:</b> Der Sieg hinterlässt Städte, Festungen oder Seewege. Umkämpfte Gebiete werden Schlachtfelder 💥 (Verteidiger −1). Ab Partie 3 Sturmfluten, ab Partie 5 eine neue Insel. Gespeichert auf dem Gerät, das das Spiel eröffnet.</li>'),
  min:2,max:5,nurDeutsch:true,ohneThema:true,stufen:true,botPause:900,
  start,zug,bot,
  dran:s=>[s.z],
  ende:s=>s.gewaehlt?{sieger:[s.sieger]}:null,
  zeichne
});
})();
