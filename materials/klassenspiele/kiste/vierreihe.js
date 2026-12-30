/* Vier auf dem Regal – 2 Personen oder Teams. */
(function(){
const W=Kiste.W,SP=7,ZE=6,FARBE=['#ffd34d','#5ec8ff'];
const CSS=`.vr{display:grid;grid-template-columns:repeat(7,1fr);gap:3px;max-width:430px;margin:10px auto;background:#19294f;padding:6px;border-radius:12px;direction:ltr}
.vr button{border:0;background:none;padding:0;min-height:44px;cursor:pointer;display:flex;flex-direction:column;gap:3px}
.vr button:disabled{cursor:default}
.vr i{display:flex;align-items:center;justify-content:center;aspect-ratio:1;width:100%;border-radius:50%;background:#0e1a38;font-style:normal;font-weight:900;color:#14264f}
.vr i.neu{outline:3px solid #fff;outline-offset:-3px}
.vr b{color:#ffd34d;font-size:20px}
.vr-info{text-align:center;font-weight:700;min-height:1.4em}`;
const hoehe=(f,x)=>{for(let y=ZE-1;y>=0;y--)if(f[y*SP+x]<0)return y;return -1;};
function vier(f,p){
  for(let y=0;y<ZE;y++)for(let x=0;x<SP;x++)for(const [dx,dy] of [[1,0],[0,1],[1,1],[1,-1]]){
    let k=0;while(k<4){const a=x+dx*k,b=y+dy*k;if(a<0||a>=SP||b<0||b>=ZE||f[b*SP+a]!==p)break;k++;}
    if(k===4)return true;}
  return false;
}
function gewinnt(f,x,p){const y=hoehe(f,x);if(y<0)return false;const c=f.slice();c[y*SP+x]=p;return vier(c,p);}
/* Profi: Minimax mit Alpha-Beta; bewertet alle Viererfenster */
const FENSTER=[];for(let y=0;y<ZE;y++)for(let x=0;x<SP;x++)for(const [dx,dy] of [[1,0],[0,1],[1,1],[1,-1]]){
  const a=x+dx*3,b=y+dy*3;if(a>=0&&a<SP&&b>=0&&b<ZE)FENSTER.push([0,1,2,3].map(k=>(y+dy*k)*SP+x+dx*k));}
function wert(f,p){
  let w=0;for(const z of FENSTER){let m=0,g=0;for(const q of z){if(f[q]===p)m++;else if(f[q]>=0)g++;}
    if(!g)w+=m===3?50:m===2?5:0;else if(!m)w-=g===3?60:g===2?5:0;}
  for(let y=0;y<ZE;y++)if(f[y*SP+3]>=0)w+=f[y*SP+3]===p?3:-3;
  return w;
}
const ORDNUNG=[3,2,4,1,5,0,6];
function suche(f,p,tiefe,a,b){
  let best=-1e9,leer=true;
  for(const x of ORDNUNG){const y=hoehe(f,x);if(y<0)continue;leer=false;f[y*SP+x]=p;
    const w=vier(f,p)?1e6+tiefe:tiefe>1?-suche(f,1-p,tiefe-1,-b,-a):wert(f,p);
    f[y*SP+x]=-1;if(w>best)best=w;if(w>a)a=w;if(a>=b)break;}
  return leer?0:best;
}
function profiZug(s,i,ctx){
  const f=s.f.slice();let best=-1e9,l=[];
  for(const x of ORDNUNG){const y=hoehe(f,x);if(y<0)continue;f[y*SP+x]=i;
    const w=vier(f,i)?1e7:-suche(f,1-i,6,-1e9,1e9);f[y*SP+x]=-1;
    if(w>best){best=w;l=[x];}else if(w===best)l.push(x);}
  return l[ctx.rnd(l.length)];
}
Kiste.spiel({
  stufen:true,
  icon:'🔴',min:2,max:2,botPause:900,
  name:W('Vier auf dem Regal','Bốn trên kệ','أربعة على الرف','Cuatro en el estante','Quatro na prateleira','Чотири на полиці'),
  kurz:W('Lege 4 Dosen in eine Reihe – vor den anderen!','Xếp 4 lon thành một hàng – trước đối thủ!','ضع 4 علب في صف قبل منافسك!','¡Pon 4 latas en fila antes que el otro!','Põe 4 latas em linha antes do adversário!','Постав 4 банки в ряд раніше за суперника!'),
  regeln:W('<li>Tippe auf eine Spalte. Deine Dose fällt nach unten.</li><li>4 in einer Reihe (quer, hoch oder schräg) gewinnt.</li><li>Im Unterricht: Erst die Fachfrage. Falsch = die Dose bleibt in deiner Hand.</li>',
    '<li>Chạm vào một cột. Lon của bạn rơi xuống.</li><li>4 lon thẳng hàng (ngang, dọc, chéo) là thắng.</li><li>Trên lớp: trả lời câu hỏi trước. Sai = mất lượt.</li>',
    '<li>اضغط على عمود، فتسقط علبتك إلى الأسفل.</li><li>4 في صف (أفقياً أو عمودياً أو مائلاً) تفوز.</li><li>في الحصة: أجب عن السؤال أولاً. الإجابة الخاطئة تعني ضياع دورك.</li>',
    '<li>Toca una columna. Tu lata cae hacia abajo.</li><li>Gana quien tenga 4 en fila (horizontal, vertical o diagonal).</li><li>En clase: primero la pregunta. Si fallas, pierdes el turno.</li>',
    '<li>Toca numa coluna. A tua lata cai.</li><li>Ganha quem fizer 4 em linha (horizontal, vertical ou diagonal).</li><li>Na aula: primeiro a pergunta. Se errares, perdes a vez.</li>',
    '<li>Торкнися стовпця. Банка падає вниз.</li><li>4 в ряд (горизонтально, вертикально чи по діагоналі) – перемога.</li><li>На уроці: спочатку запитання. Помилка = пропуск ходу.</li>'),
  start(){return {f:Array(SP*ZE).fill(-1),dran:0,letzt:-1,aus:false,sieger:-1,voll:false};},
  dran(s){return [s.dran];},
  zug(s,i,a){
    if(!a||i!==s.dran||s.sieger>=0||s.voll)return false;
    if(a.a==='pass'){s.aus=true;s.letzt=-1;s.dran=1-i;return true;}
    if(a.a!=='leg'||!Number.isInteger(a.x)||a.x<0||a.x>=SP)return false;
    const y=hoehe(s.f,a.x);if(y<0)return false;
    s.f[y*SP+a.x]=i;s.letzt=y*SP+a.x;s.aus=false;
    if(vier(s.f,i))s.sieger=i;else if(!s.f.includes(-1))s.voll=true;else s.dran=1-i;
    return true;
  },
  bot(s,i,ctx){
    const frei=ctx.misch([0,1,2,3,4,5,6].filter(x=>hoehe(s.f,x)>=0));
    if(ctx.profi)return {a:'leg',x:profiZug(s,i,ctx)};
    /* Anfänger übersieht oft die eigene Chance und die Gefahr */
    let x=!ctx.anfaenger||ctx.rnd(10)<6?frei.find(x=>gewinnt(s.f,x,i)):undefined;
    if(x===undefined&&(!ctx.anfaenger||ctx.rnd(10)<4))x=frei.find(x=>gewinnt(s.f,x,1-i));
    if(x===undefined)x=!ctx.anfaenger&&ctx.rnd(2)&&frei.includes(3)?3:frei[0];
    return {a:'leg',x};
  },
  ende(s){return s.sieger>=0?{sieger:[s.sieger]}:s.voll?{remis:true}:null;},
  zeichne(el,s,api){
    if(!document.getElementById('vr-css')){const st=document.createElement('style');st.id='vr-css';st.textContent=CSS;document.head.appendChild(st);}
    const info=s.aus?api.t(W('Frage falsch: Dieser Zug fällt aus.','Sai câu hỏi: mất lượt.','إجابة خاطئة: ضاع الدور.','Respuesta incorrecta: turno perdido.','Resposta errada: perde-se a vez.','Неправильна відповідь: хід пропущено.')):'';
    const spalten=[0,1,2,3,4,5,6].map(x=>`<button data-x="${x}" aria-label="${x+1}" ${api.darf&&hoehe(s.f,x)>=0?'':'disabled'}><b>▼</b>${[0,1,2,3,4,5].map(y=>{const n=y*SP+x,v=s.f[n];return `<i class="${n===s.letzt?'neu':''}" ${v>=0?`style="background:${FARBE[v]}"`:''}>${v>=0?v+1:''}</i>`;}).join('')}</button>`).join('');
    el.innerHTML=`<p class="vr-info">${api.spieler.map((p,i)=>`<span style="color:${FARBE[i]}">● ${i+1} ${api.esc(p.name)}</span>`).join(' &nbsp; ')}</p><div class="vr">${spalten}</div><p class="vr-info" aria-live="polite">${api.esc(info)}</p>`;
    el.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>{
      const x=+b.dataset.x;
      if(!api.klasse){api.send({a:'leg',x});return;}
      api.frage(ok=>api.send(ok===false?{a:'pass'}:{a:'leg',x}));
    });
  },
});
})();
