/* Dame (8×8, fliegende Dame, Schlagzwang) – 2 Personen, privat. */
(function(){
const W=Kiste.W;
const CSS=`.da{display:grid;grid-template-columns:repeat(8,1fr);max-width:440px;margin:8px auto;direction:ltr;border:4px solid #9fb4e8;border-radius:6px}
.da button{aspect-ratio:1;border:0;padding:0;min-width:0;background:#e8d9b8;display:flex;align-items:center;justify-content:center;cursor:pointer}
.da button.dkl{background:#7a5c43}
.da button.wahl{box-shadow:inset 0 0 0 4px #ffd34d}
.da button.ziel{background:#4f8f62}
.da i{width:78%;height:78%;border-radius:50%;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:clamp(16px,5vw,28px);box-shadow:0 3px 0 rgba(0,0,0,.45)}
.da .s0{background:#fff4d6;color:#7a5c43}.da .s1{background:#1c2340;color:#ffd34d}
.da-info{text-align:center;font-weight:700;min-height:1.4em}`;
const D=[[-1,-1],[1,-1],[-1,1],[1,1]];
const drin=(x,y)=>x>=0&&x<8&&y>=0&&y<8;
/* Steine: {w:0|1, d:Dame}. Weiß (0) zieht nach oben. */
function fuer(s,von){
  const st=s.f[von],ruhig=[],schlag=[],x=von%8,y=von>>3;
  for(const [dx,dy] of D){
    const vor=st.w===0?dy<0:dy>0;
    if(st.d){
      let a=x+dx,b=y+dy,opfer=-1;
      while(drin(a,b)){const p=b*8+a,z=s.f[p];
        if(z){if(z.w===st.w||opfer>=0||s.weg.includes(p))break;opfer=p;}
        else if(opfer<0)ruhig.push({von,p});else schlag.push({von,p,o:opfer});
        a+=dx;b+=dy;}
    }else if(vor){
      const a=x+dx,b=y+dy;if(!drin(a,b))continue;const p=b*8+a,z=s.f[p];
      if(!z){ruhig.push({von,p});continue;}
      const c=a+dx,e=b+dy;if(z.w!==st.w&&drin(c,e)&&!s.f[e*8+c])schlag.push({von,p:e*8+c,o:p});
    }
  }
  return {ruhig,schlag};
}
function zuege(s,i){
  if(s.kette>=0)return fuer(s,s.kette).schlag;
  const r=[],k=[];s.f.forEach((st,p)=>{if(st&&st.w===i){const z=fuer(s,p);r.push(...z.ruhig);k.push(...z.schlag);}});
  return k.length?k:r;
}
/* Ein Schritt auf einer Kopie (auch Mehrfachschlag) – für die Suche des Computers */
function probe(s,z){
  const c={f:s.f.slice(),dran:s.dran,kette:-1,weg:s.weg,ruhe:s.ruhe,sieger:-1,remis:false};
  const st=c.f[z.von],i=c.dran;c.f[z.p]={w:st.w,d:st.d};c.f[z.von]=null;
  c.ruhe=z.o!==undefined||!st.d?0:c.ruhe+1;
  if(z.o!==undefined){c.f[z.o]=null;if(fuer(c,z.p).schlag.length){c.kette=z.p;return c;}}
  if((z.p>>3)===(st.w===0?0:7))c.f[z.p].d=true;
  c.dran=1-i;
  if(!zuege(c,c.dran).length)c.sieger=i;else if(c.ruhe>=60)c.remis=true;
  return c;
}
function wert(s,i){
  let w=0;s.f.forEach((st,p)=>{if(!st)return;const y=p>>3,x=p%8;
    let v=st.d?300:100+4*(st.w===0?7-y:y)+(y===(st.w===0?7:0)?8:0);
    if(x>1&&x<6&&y>1&&y<6)v+=5;
    w+=st.w===i?v:-v;});
  return w;
}
function suche(s,i,tiefe,a,b){
  if(s.sieger>=0)return s.sieger===i?1e6+tiefe:-1e6-tiefe;
  if(s.remis)return 0;
  const l=zuege(s,s.dran);
  /* nie mitten in einem Schlagabtausch bewerten */
  if(tiefe<=0&&(tiefe<-6||!l.length||l[0].o===undefined))return wert(s,i);
  const max=s.dran===i;let best=max?-1e9:1e9;
  for(const z of l){
    const w=suche(probe(s,z),i,tiefe-1,a,b);
    if(max){if(w>best)best=w;if(w>a)a=w;}else{if(w<best)best=w;if(w<b)b=w;}
    if(a>=b)break;
  }
  return best;
}
function profiZug(s,i,ctx){
  let best=-1e9,l=[];
  for(const z of zuege(s,i)){const w=suche(probe(s,z),i,5,best-1,1e9);if(w>best){best=w;l=[z];}else if(w===best)l.push(z);}
  return l[ctx.rnd(l.length)];
}
Kiste.spiel({
  stufen:true,
  icon:'👑',name:W('Dame'),nurDeutsch:true,min:2,max:2,botPause:900,
  kurz:W('Der Brettspiel-Klassiker auf den dunklen Feldern.'),
  regeln:W('<li>Steine ziehen ein Feld schräg nach vorn.</li><li>Schlagen: über einen fremden Stein auf das freie Feld dahinter springen.</li><li>Wer schlagen kann, muss schlagen – auch mehrmals hintereinander.</li><li>Wer die letzte Reihe erreicht, bekommt eine Dame. Sie zieht beliebig weit schräg.</li><li>Verloren hat, wer nicht mehr ziehen kann.</li><li>60 Züge ohne Schlagen und ohne Steinzug: unentschieden.</li>'),
  start(){const f=Array(64).fill(null);for(let p=0;p<64;p++){const y=p>>3;if((p%8+y)%2&&(y<3||y>4))f[p]={w:y<3?1:0,d:false};}
    return {f,dran:0,kette:-1,weg:[],ruhe:0,letzt:[],sieger:-1,remis:false};},
  dran(s){return [s.dran];},
  zug(s,i,a){
    if(!a||i!==s.dran||s.sieger>=0||s.remis)return false;
    const z=zuege(s,i).find(z=>z.von===a.von&&z.p===a.p);if(!z)return false;
    const st=s.f[z.von];s.f[z.p]=st;s.f[z.von]=null;s.letzt=s.kette>=0?[...s.letzt,z.p]:[z.von,z.p];
    s.ruhe=z.o!==undefined||!st.d?0:s.ruhe+1;
    if(z.o!==undefined){s.f[z.o]=null;if(fuer(s,z.p).schlag.length){s.kette=z.p;return true;}}
    s.kette=-1;
    if((z.p>>3)===(st.w===0?0:7))st.d=true;
    s.dran=1-i;
    if(!zuege(s,s.dran).length)s.sieger=i;else if(s.ruhe>=60)s.remis=true;
    return true;
  },
  bot(s,i,ctx){
    if(ctx.profi){const z=profiZug(s,i,ctx);return {von:z.von,p:z.p};}
    const l=ctx.misch(zuege(s,i));
    if(ctx.anfaenger&&ctx.rnd(10)<7)return {von:l[0].von,p:l[0].p};
    const sicher=l.find(z=>{const c=JSON.parse(JSON.stringify(s));c.f[z.p]=c.f[z.von];c.f[z.von]=null;if(z.o!==undefined)c.f[z.o]=null;c.kette=-1;return !zuege(c,1-i).some(x=>x.o===z.p);});
    const z=sicher||l[0];return {von:z.von,p:z.p};
  },
  ende(s){return s.sieger>=0?{sieger:[s.sieger]}:s.remis?{remis:true}:null;},
  zeichne(el,s,api){
    if(!document.getElementById('da-css')){const st=document.createElement('style');st.id='da-css';st.textContent=CSS;document.head.appendChild(st);}
    const L=api.lokal,z=api.darf?zuege(s,s.dran):[];
    if(s.kette>=0&&api.darf)L.von=s.kette;else if(!z.some(x=>x.von===L.von))delete L.von;
    const ziel=new Set(z.filter(x=>x.von===L.von).map(x=>x.p));
    const dreh=api.ich===1;
    const felder=Array.from({length:64},(_,n)=>{const p=dreh?63-n:n,st=s.f[p];
      return `<button data-p="${p}" class="${(p%8+(p>>3))%2?'dkl':''} ${p===L.von||(!api.darf&&s.letzt.includes(p))?'wahl':''} ${ziel.has(p)?'ziel':''}" aria-label="${'ABCDEFGH'[p%8]}${8-(p>>3)}">${st?`<i class="s${st.w}">${st.d?'👑':''}</i>`:''}</button>`;}).join('');
    const info=api.ende?'':api.darf?(z.some(x=>x.o!==undefined)?'Du musst schlagen!':L.von===undefined?'Tippe deinen Stein an.':'Tippe das Ziel an.'):'';
    el.innerHTML=`<p class="da-info">${api.spieler.map((p,n)=>`${n?'⚫':'⚪'} ${api.esc(p.name)}: ${s.f.filter(x=>x&&x.w===n).length}`).join(' &nbsp; ')}</p><div class="da">${felder}</div><p class="da-info" aria-live="polite">${info}</p>`;
    el.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{
      const p=+b.dataset.p;if(!api.darf)return;
      if(z.some(x=>x.von===p)){L.von=p;api.neu();return;}
      if(ziel.has(p)){const von=L.von;delete L.von;api.ton(520,.1);api.send({von,p});}
    });
  },
});
})();
