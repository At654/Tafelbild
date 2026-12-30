/* Mühle – 2 Personen, privat. */
(function(){
const W=Kiste.W,FARBE=['#fff4d6','#5ec8ff'];
/* 24 Punkte: Ringe außen, Mitte, innen; je im Uhrzeigersinn ab links oben */
const XY=[];for(const r of [0,1,2]){const a=r,b=3,c=6-r;XY.push([a,a],[b,a],[c,a],[c,b],[c,c],[b,c],[a,c],[a,b]);}
const MUEHLEN=[],NB=XY.map(()=>[]);
const verb=(a,b)=>{NB[a].push(b);NB[b].push(a);};
for(let r=0;r<3;r++){const o=r*8;for(let k=0;k<8;k++)verb(o+k,o+(k+1)%8);for(const k of [0,2,4,6])MUEHLEN.push([o+k,o+k+1,o+(k+2)%8]);}
for(const k of [1,3,5,7]){verb(k,8+k);verb(8+k,16+k);MUEHLEN.push([k,8+k,16+k]);}
const CSS=`.mu{display:block;width:100%;max-width:440px;margin:8px auto;background:#19294f;border-radius:14px;touch-action:manipulation}
.mu g[data-p]{cursor:pointer}
.mu-info{text-align:center;font-weight:700;min-height:1.4em}`;
const inMuehle=(f,p)=>MUEHLEN.some(m=>m.includes(p)&&m.every(q=>f[q]===f[p]));
const anzahl=(s,i)=>s.f.filter(v=>v===i).length;
function ziele(s,von){const i=s.f[von];return anzahl(s,i)===3&&!s.setzen[i]?s.f.map((v,p)=>v<0?p:-1).filter(p=>p>=0):NB[von].filter(p=>s.f[p]<0);}
function zuege(s,i){
  if(s.nehmen){const g=s.f.map((v,p)=>v===1-i?p:-1).filter(p=>p>=0),frei=g.filter(p=>!inMuehle(s.f,p));return (frei.length?frei:g).map(p=>({a:'nimm',p}));}
  if(s.setzen[i])return s.f.map((v,p)=>v<0?{a:'setz',p}:null).filter(Boolean);
  const l=[];s.f.forEach((v,von)=>{if(v===i)for(const p of ziele(s,von))l.push({a:'zieh',von,p});});return l;
}
function weiter(s){
  const n=1-s.dran;s.dran=n;
  if(!s.setzen[n]&&(anzahl(s,n)<3||!zuege(s,n).length))s.sieger=1-n;
  if(s.ruhe>=100)s.remis=true;
}
/* Profi: Minimax mit Alpha-Beta. Schlagen nach einer Mühle gehört zum selben Zug (gleiche Person). */
function probe(s,z){
  const c={f:s.f.slice(),setzen:s.setzen.slice(),dran:s.dran,nehmen:s.nehmen,ruhe:s.ruhe,letzt:-1,sieger:-1,remis:false};
  if(z.a==='nimm'){c.f[z.p]=-1;c.nehmen=false;weiter(c);return c;}
  if(z.a==='setz'){c.f[z.p]=c.dran;c.setzen[c.dran]--;}else{c.f[z.von]=-1;c.f[z.p]=c.dran;c.ruhe++;}
  if(inMuehle(c.f,z.p))c.nehmen=true;else weiter(c);
  return c;
}
function wert(s,i){
  let w=0;
  for(const p of [0,1]){const v=p===i?1:-1;
    w+=v*100*(anzahl(s,p)+s.setzen[p]);
    s.f.forEach((x,q)=>{if(x===p)w+=v*3*NB[q].filter(n=>s.f[n]<0).length;});
    for(const m of MUEHLEN){const n=m.filter(q=>s.f[q]===p).length,frei=m.filter(q=>s.f[q]<0).length;
      if(n===3)w+=v*15;else if(n===2&&frei===1)w+=v*12;}}
  return w;
}
function suche(s,i,tiefe,a,b){
  if(s.sieger>=0)return s.sieger===i?1e6+tiefe:-1e6-tiefe;
  if(s.remis)return 0;
  if(tiefe<=0&&!s.nehmen)return wert(s,i);
  const max=s.dran===i;let best=max?-1e9:1e9;
  for(const z of zuege(s,s.dran)){
    const w=suche(probe(s,z),i,tiefe-1,a,b);
    if(max){if(w>best)best=w;if(w>a)a=w;}else{if(w<best)best=w;if(w<b)b=w;}
    if(a>=b)break;
  }
  return best;
}
function profiZug(s,i,ctx){
  let best=-1e9,l=[];const t=s.setzen[0]+s.setzen[1]>0?3:4;
  for(const z of zuege(s,i)){const w=suche(probe(s,z),i,t,best-1,1e9);if(w>best){best=w;l=[z];}else if(w===best)l.push(z);}
  return l[ctx.rnd(l.length)];
}
Kiste.spiel({
  stufen:true,
  icon:'⚪',name:W('Mühle'),nurDeutsch:true,min:2,max:2,botPause:900,
  kurz:W('Das alte Brettspiel: Drei in einer Reihe und ein fremder Stein geht raus.'),
  regeln:W('<li>Setzt abwechselnd je 9 Steine auf die Punkte.</li><li>Danach zieht ihr entlang der Linien auf freie Nachbarpunkte.</li><li>3 in einer Reihe ist eine Mühle: Nimm einen Stein weg (nicht aus einer Mühle, wenn es andere gibt).</li><li>Wer nur noch 3 Steine hat, darf springen.</li><li>Verloren hat, wer nur noch 2 Steine hat oder nicht ziehen kann.</li><li>50 Züge je Person ohne Mühle: unentschieden.</li>'),
  start(){return {f:Array(24).fill(-1),setzen:[9,9],dran:0,nehmen:false,ruhe:0,letzt:-1,sieger:-1,remis:false};},
  dran(s){return [s.dran];},
  zug(s,i,a){
    if(!a||i!==s.dran||s.sieger>=0||s.remis)return false;
    if(!zuege(s,i).some(z=>z.a===a.a&&z.p===a.p&&z.von===a.von))return false;
    if(a.a==='nimm'){s.f[a.p]=-1;s.nehmen=false;s.ruhe=0;s.letzt=-1;weiter(s);return true;}
    if(a.a==='setz'){s.f[a.p]=i;s.setzen[i]--;}else{s.f[a.von]=-1;s.f[a.p]=i;s.ruhe++;}
    s.letzt=a.p;
    if(inMuehle(s.f,a.p)){s.nehmen=true;s.ruhe=0;}else weiter(s);
    return true;
  },
  bot(s,i,ctx){
    if(ctx.profi)return profiZug(s,i,ctx);
    const l=ctx.misch(zuege(s,i));
    /* Anfänger zieht meistens ohne Plan */
    if(ctx.anfaenger&&ctx.rnd(10)<6)return l[0];
    const baut=(z,wer)=>{const f=s.f.slice();if(z.von!==undefined)f[z.von]=-1;f[z.p]=wer;return inMuehle(f,z.p);};
    if(s.nehmen)return l.find(z=>MUEHLEN.some(m=>m.includes(z.p)&&m.filter(q=>s.f[q]===1-i).length>=2))||l[0];
    return l.find(z=>baut(z,i))||l.find(z=>baut({p:z.p},1-i))||l[0];
  },
  ende(s){return s.sieger>=0?{sieger:[s.sieger]}:s.remis?{remis:true}:null;},
  zeichne(el,s,api){
    if(!document.getElementById('mu-css')){const st=document.createElement('style');st.id='mu-css';st.textContent=CSS;document.head.appendChild(st);}
    const L=api.lokal,i=s.dran,z=api.darf?zuege(s,i):[];
    if(L.von!==undefined&&!z.some(x=>x.von===L.von))delete L.von;
    const ziel=new Set(z.filter(x=>x.a!=='zieh'||x.von===L.von).map(x=>x.p));
    const k=v=>40+v*60;
    const linien=[0,1,2].map(r=>`<rect x="${k(r)}" y="${k(r)}" width="${(6-2*r)*60}" height="${(6-2*r)*60}" fill="none"/>`).join('')+[[1,9,17],[3,11,19],[5,13,21],[7,15,23]].map(([a,,c])=>`<line x1="${k(XY[a][0])}" y1="${k(XY[a][1])}" x2="${k(XY[c][0])}" y2="${k(XY[c][1])}"/>`).join('');
    const punkte=XY.map(([x,y],p)=>`<g data-p="${p}"><circle cx="${k(x)}" cy="${k(y)}" r="28" fill="transparent"/>${s.f[p]>=0?`<circle cx="${k(x)}" cy="${k(y)}" r="21" fill="${FARBE[s.f[p]]}" stroke="${p===L.von?'#ffd34d':p===s.letzt?'#ff9d94':'#0e1a38'}" stroke-width="5"/>`:`<circle cx="${k(x)}" cy="${k(y)}" r="7" fill="#9fb4e8"/>`}${ziel.has(p)?`<circle cx="${k(x)}" cy="${k(y)}" r="25" fill="none" stroke="#ffd34d" stroke-width="3" stroke-dasharray="6 5"/>`:''}</g>`).join('');
    const info=api.ende?'':s.nehmen?'Mühle! Nimm einen Stein weg.':s.setzen[i]?'Setze einen Stein.':L.von===undefined?'Tippe deinen Stein an.':'Tippe das Ziel an.';
    el.innerHTML=`<p class="mu-info">${api.spieler.map((p,n)=>`<span style="color:${FARBE[n]}">● ${api.esc(p.name)}: ${anzahl(s,n)}${s.setzen[n]?' (+'+s.setzen[n]+')':''}</span>`).join(' &nbsp; ')}</p><svg class="mu" viewBox="0 0 440 440" role="img" aria-label="Mühlebrett"><g stroke="#9fb4e8" stroke-width="4">${linien}</g>${punkte}</svg><p class="mu-info" aria-live="polite">${info}</p>`;
    el.querySelectorAll('[data-p]').forEach(g=>g.onclick=()=>{
      const p=+g.dataset.p;if(!api.darf)return;
      if(z.some(x=>x.a==='zieh'&&x.von===p)){L.von=p;api.neu();return;}
      const zug=z.find(x=>x.p===p&&(x.a!=='zieh'||x.von===L.von));
      if(zug){delete L.von;api.ton(520,.1);api.send(zug);}
    });
  },
});
})();
