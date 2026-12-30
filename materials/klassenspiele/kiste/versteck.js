/* Versteckt im Regal – 2 Personen oder Teams, Waren per Koordinate suchen. */
(function(){
const W=Kiste.W,N=8,LANG=[4,3,3,2],ABC='ABCDEFGH';
const CSS=`.vs{display:grid;grid-template-columns:22px repeat(8,1fr);gap:2px;max-width:440px;margin:6px auto;direction:ltr;align-items:center;text-align:center}
.vs button{aspect-ratio:1;border:0;border-radius:5px;background:#24396b;font-size:clamp(14px,5vw,22px);padding:0;min-width:0;color:#fff;cursor:pointer}
.vs button:disabled{cursor:default}
.vs .w{background:#4d6bb0}.vs .t{background:#ffd34d}.vs .d{background:#0e1a38}.vs .l{outline:3px solid #fff;outline-offset:-3px}
.vs span{font-size:13px;font-weight:700}
.vs-klein{max-width:250px}
.vs-info{text-align:center;font-weight:700;min-height:1.4em}`;
function verteile(ctx){
  const f=Array(N*N).fill(0);
  LANG.forEach((l,nr)=>{for(;;){const h=ctx.rnd(2),x=ctx.rnd(h?N-l+1:N),y=ctx.rnd(h?N:N-l+1);
    const z=Array.from({length:l},(_,k)=>(y+(h?0:k))*N+x+(h?k:0));
    if(z.every(p=>!f[p])){z.forEach(p=>f[p]=nr+1);break;}}});
  return f;
}
const rest=(s,i)=>s.schuss[i].reduce((n,p)=>n-(s.feld[1-i][p]?1:0),LANG.reduce((a,b)=>a+b,0));
const nb=p=>[p%N?p-1:-1,p%N<N-1?p+1:-1,p-N,p+N].filter(q=>q>=0&&q<N*N);
/* Profi: zählt, auf welchem Feld nach allen bisherigen Schüssen am ehesten noch Ware liegt
   (weiß nur, was auch ein Mensch weiß: Treffer und Nieten der eigenen Schüsse) */
function profiTipp(s,i,ctx){
  const g=s.feld[1-i],schuss=new Set(s.schuss[i]),n=Array(N*N).fill(0);
  for(const l of LANG)for(const h of [0,1])for(let y=0;y<(h?N:N-l+1);y++)for(let x=0;x<(h?N-l+1:N);x++){
    const z=Array.from({length:l},(_,k)=>(y+(h?0:k))*N+x+(h?k:0));
    if(z.some(p=>schuss.has(p)&&!g[p]))continue;
    const t=z.filter(p=>schuss.has(p)).length;if(t===l)continue;
    for(const p of z)if(!schuss.has(p))n[p]+=1+t*t*12;
  }
  let best=-1,l=[];for(let p=0;p<N*N;p++)if(!schuss.has(p)){if(n[p]>best){best=n[p];l=[p];}else if(n[p]===best)l.push(p);}
  return l[ctx.rnd(l.length)];
}
Kiste.spiel({
  stufen:true,
  icon:'📦',min:2,max:2,geheim:true,botPause:900,
  name:W('Versteckt im Regal','Giấu trên kệ','مخبأ في الرف','Escondido en la estantería','Escondido na prateleira','Сховано на полиці'),
  kurz:W('Finde die versteckten Paletten der anderen mit Koordinaten wie C4.','Tìm kiện hàng giấu của đối thủ bằng tọa độ như C4.','اعثر على بضائع منافسك المخبأة بإحداثيات مثل C4.','Encuentra la mercancía escondida del otro con coordenadas como C4.','Encontra a mercadoria escondida do outro com coordenadas como C4.','Знайди сховані товари суперника за координатами, наприклад C4.'),
  regeln:W('<li>Jede Person versteckt 4 Waren im Regal (4, 3, 3 und 2 Fächer lang).</li><li>Tippe ein Fach an: Treffer oder leer?</li><li>Wer alle Waren der anderen findet, gewinnt.</li><li>Im Unterricht: Nach einem Treffer kannst du eine Fachfrage beantworten. Richtig = noch ein Versuch.</li><li>Privat: Nach einem Treffer bist du noch einmal dran.</li>',
    '<li>Mỗi người giấu 4 kiện hàng (dài 4, 3, 3 và 2 ô).</li><li>Chạm một ô: trúng hay trống?</li><li>Ai tìm hết hàng của đối thủ thì thắng.</li><li>Trên lớp: sau khi trúng, trả lời đúng câu hỏi = được thử thêm.</li><li>Chơi riêng: trúng thì được đi tiếp.</li>',
    '<li>يخبئ كل لاعب 4 بضائع (طولها 4 و3 و3 وخانتان).</li><li>اضغط على خانة: إصابة أم فارغة؟</li><li>يفوز من يجد كل بضائع الآخر.</li><li>في الحصة: بعد الإصابة، الإجابة الصحيحة تعطيك محاولة إضافية.</li><li>في اللعب الخاص: بعد الإصابة تلعب مرة أخرى.</li>',
    '<li>Cada persona esconde 4 mercancías (de 4, 3, 3 y 2 huecos).</li><li>Toca un hueco: ¿acierto o vacío?</li><li>Gana quien encuentre todo lo del otro.</li><li>En clase: tras un acierto, responde bien y tienes otro intento.</li><li>En privado: tras un acierto juegas otra vez.</li>',
    '<li>Cada pessoa esconde 4 mercadorias (de 4, 3, 3 e 2 lugares).</li><li>Toca num lugar: acertou ou está vazio?</li><li>Ganha quem encontrar tudo do outro.</li><li>Na aula: depois de acertar, responde certo e tens mais uma tentativa.</li><li>Em privado: depois de acertar jogas outra vez.</li>',
    '<li>Кожен ховає 4 товари (на 4, 3, 3 і 2 клітинки).</li><li>Торкнися клітинки: влучив чи порожньо?</li><li>Перемагає той, хто знайде всі товари суперника.</li><li>На уроці: після влучання правильна відповідь дає ще спробу.</li><li>Приватно: після влучання ходиш ще раз.</li>'),
  start(n,ctx){return {phase:'aufbau',feld:[verteile(ctx),verteile(ctx)],ok:[false,false],schuss:[[],[]],dran:0,nochmal:false,treffer:false,letzt:null,sieger:-1};},
  dran(s){return s.phase==='aufbau'?[0,1].filter(i=>!s.ok[i]):[s.dran];},
  sicht(s,i){
    const c=JSON.parse(JSON.stringify(s));
    c.feld=c.feld.map((f,p)=>p===i||s.sieger>=0?f:f.map((v,k)=>v&&s.schuss[1-p].includes(k)?1:0));
    return c;
  },
  zug(s,i,a,ctx){
    if(!a||s.sieger>=0||!(i===0||i===1))return false;
    if(s.phase==='aufbau'){
      if(s.ok[i])return false;
      if(a.a==='neu'){s.feld[i]=verteile(ctx);return true;}
      if(a.a!=='fertig')return false;
      s.ok[i]=true;if(s.ok[0]&&s.ok[1])s.phase='suchen';return true;
    }
    if(i!==s.dran)return false;
    if(s.phase==='suchen'){
      if(a.a!=='tipp'||!Number.isInteger(a.p)||a.p<0||a.p>=N*N||s.schuss[i].includes(a.p))return false;
      s.schuss[i].push(a.p);s.treffer=!!s.feld[1-i][a.p];s.letzt={von:i,p:a.p,t:s.treffer};
      if(!rest(s,i)){s.sieger=i;return true;}
      s.nochmal=s.treffer&&!ctx.klasse;s.phase='ergebnis';return true;
    }
    if(a.a!=='weiter')return false;
    const nochmal=s.nochmal||(s.treffer&&ctx.klasse&&a.bonus===true);
    if(!nochmal)s.dran=1-i;s.phase='suchen';s.nochmal=false;return true;
  },
  bot(s,i,ctx){
    if(s.phase==='aufbau')return {a:'fertig'};
    if(s.phase==='ergebnis')return {a:'weiter'};
    if(ctx.profi)return {a:'tipp',p:profiTipp(s,i,ctx)};
    const frei=[];for(let p=0;p<N*N;p++)if(!s.schuss[i].includes(p))frei.push(p);
    const nah=[];s.schuss[i].forEach(p=>{if(s.feld[1-i][p])nb(p).forEach(q=>{if(frei.includes(q))nah.push(q);});});
    const l=nah.length&&(ctx.anfaenger?ctx.rnd(10)<4:ctx.rnd(5))?nah:frei;
    return {a:'tipp',p:l[ctx.rnd(l.length)]};
  },
  ende(s){return s.sieger<0?null:{sieger:[s.sieger]};},
  zeichne(el,s,api){
    if(!document.getElementById('vs-css')){const st=document.createElement('style');st.id='vs-css';st.textContent=CSS;document.head.appendChild(st);}
    const T=(...a)=>api.esc(api.t(W(...a)));
    const name=i=>api.esc(api.spieler[i].name);
    const ware=api.klasse?'📦':'⛵';
    const ich=api.ich===0||api.ich===1?api.ich:-1;
    function brett(besitzer,schuetze,klickbar,klein){
      let h=`<div class="vs ${klein?'vs-klein':''}"><span></span>${[...ABC].map(c=>`<span>${c}</span>`).join('')}`;
      for(let y=0;y<N;y++){h+=`<span>${y+1}</span>`;
        for(let x=0;x<N;x++){const p=y*N+x,g=s.schuss[schuetze].includes(p),v=s.feld[besitzer][p];
          const kl=g?(v?'t':'d'):(v?'w':''),z=g?(v?ware:'·'):(v?'▪':'');
          const l=s.letzt&&s.letzt.von===schuetze&&s.letzt.p===p?' l':'';
          h+=`<button class="${kl}${l}" ${klickbar&&!g?`data-p="${p}"`:'disabled'} aria-label="${ABC[x]}${y+1}">${z}</button>`;}}
      return h+'</div>';
    }
    let h='';
    if(s.phase==='aufbau'){
      if(ich>=0&&api.darf)h=`<p class="vs-info">${T('Dein Regal','Kệ của bạn','رفك','Tu estantería','A tua prateleira','Твоя полиця')}</p>${brett(ich,1-ich,false)}<button class="kiBtn kiHell" data-a="neu">🔀 ${T('Neu verteilen','Xếp lại','توزيع جديد','Repartir de nuevo','Distribuir de novo','Розставити знову')}</button><button class="kiBtn" data-a="fertig">${T('Fertig','Xong','جاهز','Listo','Pronto','Готово')}</button>`;
      else h=`<p class="vs-info">${T('Die Waren werden versteckt …','Đang giấu hàng …','يتم إخفاء البضائع …','Escondiendo la mercancía …','A esconder a mercadoria …','Товари ховають …')}</p>`;
    }else{
      const l=s.letzt;
      const meld=l?`${name(l.von)}: ${ABC[l.p%N]}${Math.floor(l.p/N)+1} – ${l.t?ware+' '+T('Treffer!','Trúng!','إصابة!','¡Acierto!','Acertou!','Влучив!'):'💨 '+T('leer','trống','فارغ','vacío','vazio','порожньо')}`:'';
      h=`<p class="vs-info" aria-live="polite">${meld}</p>`;
      if(ich>=0){
        h+=`<p class="vs-info">${T('Regal von','Kệ của','رف','Estantería de','Prateleira de','Полиця:')} ${name(1-ich)} · ${T('noch','còn','بقي','faltan','faltam','ще')} ${rest(s,ich)}</p>${brett(1-ich,ich,api.darf&&s.phase==='suchen')}`;
        if(api.darf&&s.phase==='ergebnis'){
          if(s.treffer&&api.klasse)h+=`<button class="kiBtn" data-a="frage">${T('Fachfrage für einen Extra-Versuch','Trả lời để thử thêm','سؤال لمحاولة إضافية','Pregunta para otro intento','Pergunta para mais uma tentativa','Запитання за додаткову спробу')}</button>`;
          h+=`<button class="kiBtn kiHell" data-a="weiter">${T('Weiter','Tiếp','متابعة','Seguir','Continuar','Далі')}</button>`;
        }
        h+=`<p class="vs-info">${T('Dein Regal','Kệ của bạn','رفك','Tu estantería','A tua prateleira','Твоя полиця')}</p>${brett(ich,1-ich,false,true)}`;
      }else h+=[0,1].map(i=>`<p class="vs-info">${name(i)} ${T('sucht','đang tìm','يبحث','busca','procura','шукає')}</p>${brett(1-i,i,false,true)}`).join('');
    }
    el.innerHTML=h;
    el.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{api.ton(500,.1);api.send({a:'tipp',p:+b.dataset.p});});
    el.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{
      if(b.dataset.a==='frage')api.frage(ok=>api.send({a:'weiter',bonus:ok===true}));else api.send({a:b.dataset.a});
    });
  },
});
})();
