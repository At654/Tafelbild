/* Hafenrennen – Würfel-Wettlauf, 2 bis 4 Personen, privat. */
(function(){
const W=Kiste.W,N=28,HEIM=3,FARBE=['#ffd34d','#5ec8ff','#8ee39a','#ff9d94'],FIG=['🦀','🐟','🐸','🐙'];
/* Rundweg: Rand eines 8×8-Feldes, Start jeder Person an einer Ecke */
const WEG=[];for(let x=0;x<7;x++)WEG.push([x,0]);for(let y=0;y<7;y++)WEG.push([7,y]);for(let x=7;x>0;x--)WEG.push([x,7]);for(let y=7;y>0;y--)WEG.push([0,y]);
const HAFEN=[[[1,1],[2,2],[3,3]],[[6,1],[5,2],[4,3]],[[6,6],[5,5],[4,4]],[[1,6],[2,5],[3,4]]];
/* Stelle je Figur: -1 = Anleger (Start), 0..27 = Rundweg ab eigenem Start, 28..30 = Hafen */
const CSS=`.hr{display:grid;grid-template-columns:repeat(8,1fr);gap:3px;max-width:440px;margin:8px auto;direction:ltr}
.hr div{aspect-ratio:1;border-radius:7px;display:flex;align-items:center;justify-content:center;font-size:clamp(20px,6.5vw,34px);position:relative;line-height:1}
.hr .w{background:#24396b}.hr .h{border:3px solid var(--f)}.hr .s{box-shadow:inset 0 -5px 0 var(--f)}
.hr small{position:absolute;right:1px;bottom:0;font-size:11px;font-weight:900;color:#fff}
.hr-info{text-align:center;font-weight:700;min-height:1.4em}`;
const platz=s=>[0,1,2,3].filter(k=>k<s.n);
const ecke=(s,i)=>(s.n===2?[0,2]:[0,1,2,3])[i];
const feld=(s,i,v)=>(ecke(s,i)*7+v)%N;
function geht(s,i,f){
  const v=s.pos[i][f],z=v<0?(s.wurf===6?0:-1):v+s.wurf;
  if(z<0||z>=N+HEIM||s.pos[i].some((x,k)=>k!==f&&x===z))return -1;
  return z;
}
const moegl=(s,i)=>s.wurf?[0,1,2].filter(f=>geht(s,i,f)>=0):[];
function naechste(s){s.wurf=0;s.versuch=0;s.dran=(s.dran+1)%s.n;}
Kiste.spiel({
  stufen:true,
  icon:'⚓',name:W('Hafenrennen'),nurDeutsch:true,min:2,max:4,botPause:800,
  kurz:W('Bringe deine drei Tiere einmal ums Becken und in den Hafen – und schubse die anderen zurück.'),
  regeln:W('<li>Würfle. Mit einer 6 kommt ein Tier an den Start.</li><li>Ziehe eines deiner Tiere so viele Felder, wie du gewürfelt hast.</li><li>Landest du auf einem fremden Tier, muss es zurück zum Anleger.</li><li>Nach einer Runde geht es in deinen Hafen (3 Plätze).</li><li>Nach einer 6 darfst du noch einmal. Ist kein Tier unterwegs, hast du 3 Versuche.</li><li>Wer alle 3 Tiere im Hafen hat, gewinnt.</li>'),
  start(n){return {n,dran:0,wurf:0,letzter:0,versuch:0,pos:Array.from({length:n},()=>[-1,-1,-1]),sieger:-1};},
  dran(s){return [s.dran];},
  zug(s,i,a,ctx){
    if(!a||i!==s.dran||s.sieger>=0)return false;
    if(a.a==='wurf'){
      if(s.wurf)return false;
      s.wurf=s.letzter=1+ctx.rnd(6);
      if(!moegl(s,i).length){
        const niemand=s.pos[i].every(v=>v<0||(v>=N&&[N+2,N+1,N].slice(0,s.pos[i].filter(x=>x>=N).length).includes(v)));
        if(niemand&&s.wurf!==6&&++s.versuch<3)s.wurf=0;else if(s.wurf===6)s.wurf=0;else naechste(s);
      }
      return true;
    }
    if(a.a!=='zieh'||!moegl(s,i).includes(a.f))return false;
    const z=geht(s,i,a.f);s.pos[i][a.f]=z;
    if(z<N){const p=feld(s,i,z);for(let j=0;j<s.n;j++)if(j!==i)s.pos[j]=s.pos[j].map(v=>v>=0&&v<N&&feld(s,j,v)===p?-1:v);}
    if(s.pos[i].every(v=>v>=N)){s.sieger=i;s.wurf=0;return true;}
    if(s.wurf===6){s.wurf=0;s.versuch=0;}else naechste(s);
    return true;
  },
  bot(s,i,ctx){
    if(!s.wurf)return {a:'wurf'};
    if(ctx.anfaenger&&ctx.rnd(10)<7){const m=moegl(s,i);return {a:'zieh',f:m[ctx.rnd(m.length)]};}
    /* Profi: Wie viele fremde Figuren stehen 1 bis 6 Felder hinter diesem Feld? */
    const gefahr=p=>s.pos.reduce((n,l,j)=>j===i?n:n+l.filter(x=>x>=0&&x<N&&(p-feld(s,j,x)+N)%N>=1&&(p-feld(s,j,x)+N)%N<=6&&x+(p-feld(s,j,x)+N)%N<N).length,0);
    const wert=f=>{const z=geht(s,i,f),v=s.pos[i][f];let w=z;if(z>=N)w+=50;if(v<0)w+=40;
      if(z<N){const p=feld(s,i,z);if(s.pos.some((l,j)=>j!==i&&l.some(x=>x>=0&&x<N&&feld(s,j,x)===p)))w+=100;}
      if(ctx.profi){if(z<N)w-=gefahr(feld(s,i,z))*(8+z);else if(v<N)w+=v;if(v>=0&&v<N)w+=gefahr(feld(s,i,v))*(8+v);}
      return w+ctx.rnd(ctx.profi?2:5);};
    return {a:'zieh',f:moegl(s,i).map(f=>[wert(f),f]).sort((a,b)=>b[0]-a[0])[0][1]};
  },
  ende(s){return s.sieger<0?null:{sieger:[s.sieger]};},
  zeichne(el,s,api){
    if(!document.getElementById('hr-css')){const st=document.createElement('style');st.id='hr-css';st.textContent=CSS;document.head.appendChild(st);}
    const da={};
    s.pos.forEach((l,i)=>l.forEach((v,f)=>{if(v<0)return;const k=(v<N?WEG[feld(s,i,v)]:HAFEN[ecke(s,i)][v-N]).join();da[k]={i,f};}));
    let h='';
    for(let y=0;y<8;y++)for(let x=0;x<8;x++){
      const k=x+','+y,w=WEG.findIndex(p=>p.join()===k);let kl='',st='',t='';
      if(w>=0){kl='w';for(let i=0;i<s.n;i++)if(ecke(s,i)*7===w){kl+=' s';st=`--f:${FARBE[i]}`;}}
      for(let i=0;i<s.n;i++)if(HAFEN[ecke(s,i)].some(p=>p.join()===k)){kl='h';st=`--f:${FARBE[i]}`;}
      if(da[k])t=`${FIG[da[k].i]}<small>${da[k].f+1}</small>`;
      h+=`<div class="${kl}" style="${st}">${t}</div>`;
    }
    const m=api.darf?moegl(s,s.dran):[];
    const liste=s.pos.map((l,i)=>`<span style="color:${FARBE[i]}">${FIG[i]} ${api.esc(api.spieler[i].name)} · Anleger ${l.filter(v=>v<0).length} · Hafen ${l.filter(v=>v>=N).length}</span>`).join('<br>');
    let tasten='';
    if(api.darf)tasten=!s.wurf?'<button class="kiBtn" data-w>🎲 Würfeln</button>':m.map(f=>{const v=s.pos[s.dran][f];return `<button class="kiBtn kiHell" data-f="${f}">Tier ${f+1}: ${v<0?'an den Start':geht(s,s.dran,f)>=N?'in den Hafen':s.wurf+' Felder (noch '+(N-v)+' bis zum Hafen)'}</button>`;}).join('');
    el.innerHTML=`<p class="hr-info">${liste}</p><div class="hr">${h}</div><p class="hr-info" aria-live="polite">${s.letzter?'🎲 '+s.letzter:''}</p>${tasten}`;
    const w=el.querySelector('[data-w]');if(w)w.onclick=()=>{api.ton(400,.1);api.send({a:'wurf'});};
    el.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>api.send({a:'zieh',f:+b.dataset.f}));
  },
});
})();
