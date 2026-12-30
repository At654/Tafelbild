(function(){
const W=Kiste.W;
const L=25;                    // Felder auf dem Weg; Position L = im Regal, -1 = noch im Lager
const START=14, ZU=20;         // Ladenuhr
const WARE=['🍎','🥛','🧦','🧴','🧸'];
const KISTEN=5;
const FARBEN=[
  {c:'#e5484d',z:'●',n:W('Rot','Đỏ','أحمر','Rojo','Vermelho','Червоний','Красный','Kırmızı')},
  {c:'#3b82f6',z:'■',n:W('Blau','Xanh dương','أزرق','Azul','Azul','Синій','Синий','Mavi')},
  {c:'#2fa866',z:'▲',n:W('Grün','Xanh lá','أخضر','Verde','Verde','Зелений','Зелёный','Yeşil')},
  {c:'#ffd34d',z:'★',n:W('Gelb','Vàng','أصفر','Amarillo','Amarelo','Жовтий','Жёлтый','Sarı')},
  {c:'#a86ee8',z:'◆',n:W('Lila','Tím','بنفسجي','Morado','Roxo','Фіолетовий','Фиолетовый','Mor')}
];
const UHR=5;                   // Würfelseite 6: Uhr
const T={
  wurf:W('Würfeln','Đổ xúc xắc','ارمِ النرد','Tirar el dado','Lançar o dado','Кинути кубик','Бросить кубик','Zar at'),
  quiz:W('Richtige Antwort = 2 Würfel!','Trả lời đúng = 2 xúc xắc!','إجابة صحيحة = نردان!','¡Respuesta correcta = 2 dados!','Resposta certa = 2 dados!','Правильна відповідь = 2 кубики!','Верный ответ = 2 кубика!','Doğru cevap = 2 zar!'),
  waehle:W('Welche Kiste soll ziehen?','Thùng nào sẽ đi?','أي صندوق يتحرك؟','¿Qué caja avanza?','Que caixa avança?','Який ящик рухати?','Какой ящик двигать?','Hangi koli ilerlesin?'),
  wuerfel:W('Wähle zuerst einen Würfel.','Hãy chọn một xúc xắc.','اختر نرداً أولاً.','Primero elige un dado.','Escolhe primeiro um dado.','Спочатку вибери кубик.','Сначала выбери кубик.','Önce bir zar seç.'),
  regal:W('Regal','Kệ hàng','الرف','Estante','Prateleira','Полиця','Полка','Raf'),
  lager:W('Lager','Kho','المخزن','Almacén','Armazém','Склад','Склад','Depo'),
  feld:W('Feld {n}','Ô {n}','الخانة {n}','Casilla {n}','Casa {n}','Поле {n}','Поле {n}','Kare {n}'),
  insRegal:W('ins Regal!','lên kệ!','إلى الرف!','¡al estante!','para a prateleira!','на полицю!','на полку!','rafa!'),
  uhrW:W('🕐 {n}: Die Uhr rückt vor!','🕐 {n}: Đồng hồ chạy thêm!','🕐 {n}: الساعة تتقدم!','🕐 {n}: ¡El reloj avanza!','🕐 {n}: O relógio avança!','🕐 {n}: Годинник іде вперед!','🕐 {n}: Часы идут вперёд!','🕐 {n}: Saat ilerliyor!'),
  zog:W('{n} bringt {w} weiter ({f}).','{n} đưa {w} đi tiếp ({f}).','{n} يحرك {w} ({f}).','{n} mueve {w} ({f}).','{n} avança {w} ({f}).','{n} рухає {w} ({f}).','{n} двигает {w} ({f}).','{n}: {w} ilerledi ({f}).'),
  rest:W('Noch {n} Stunden bis Ladenschluss','Còn {n} giờ nữa là đóng cửa','بقي {n} ساعات على الإغلاق','Quedan {n} horas para cerrar','Faltam {n} horas para fechar','До закриття {n} год.','До закрытия {n} ч.','Kapanışa {n} saat'),
  sieg:W('Alle Kisten sind im Regal. Feierabend!','Tất cả thùng đã lên kệ. Tan làm!','كل الصناديق على الرف. انتهى العمل!','Todas las cajas están en el estante. ¡Fin del turno!','Todas as caixas estão na prateleira. Fim do turno!','Усі ящики на полиці. Робочий день скінчено!','Все ящики на полке. Конец смены!','Tüm koliler rafta. Paydos!'),
  aus:W('20 Uhr: Der Laden ist zu. {n} von 5 Kisten sind im Regal.','20 giờ: Cửa hàng đóng cửa. {n}/5 thùng đã lên kệ.','الساعة 20: المتجر مغلق. {n} من 5 صناديق على الرف.','Las 20:00: la tienda cierra. {n} de 5 cajas en el estante.','20h: a loja fechou. {n} de 5 caixas na prateleira.','20:00: магазин зачинено. {n} з 5 ящиків на полиці.','20:00: магазин закрыт. {n} из 5 ящиков на полке.','Saat 20: Mağaza kapandı. 5 koliden {n} tanesi rafta.')
};

/* nächstes freies Feld der Farbe vor der Kiste; keins mehr -> Regal (L) */
function ziel(s,k,f){
  for(let p=s.kisten[k]+1;p<L;p++)if(s.feld[p]===f&&!s.kisten.includes(p))return p;
  return L;
}
const wahlen=s=>s.kisten.map((p,k)=>p<L?k:-1).filter(k=>k>=0);
function weiter(s){s.dran=(s.dran+1)%s.n;s.phase='wurf';s.wurf=[];}

/* ---------- Grafik ---------- */
const xy=p=>{const r=Math.floor(p/5),c=p%5,sp=r%2?4-c:c;return[44+sp*68,424-r*70+(c===2?(r%2?9:-9):c%2?(r%2?5:-5):0)];};
const lagerXY=k=>[52+k*64,484];
const regalXY=k=>[140+k*44,44];
const ort=(s,k)=>s.kisten[k]<0?lagerXY(k):s.kisten[k]>=L?regalXY(k):xy(s.kisten[k]);
function kiste(x,y,k,extra){
  return `<g class="ls-k ${extra||''}" data-k="${k}" transform="translate(${x},${y})"><g><rect x="-22" y="-22" width="44" height="44" fill="transparent"/><rect class="ls-b" x="-19" y="-15" width="38" height="32" rx="4" fill="#c98f52" stroke="#6b4423" stroke-width="2"/><path d="M-19 -6H19" stroke="#6b4423" stroke-width="1.5"/><rect x="-4" y="-15" width="8" height="9" fill="#f0d9a8"/><text y="14" text-anchor="middle" font-size="20">${WARE[k]}</text></g></g>`;
}
function uhr(zeit){
  let t='';for(let h=0;h<12;h++){const a=h*Math.PI/6;t+=`<line x1="${40*Math.sin(a)}" y1="${-40*Math.cos(a)}" x2="${45*Math.sin(a)}" y2="${-45*Math.cos(a)}" stroke="#14264f" stroke-width="2"/>`;}
  const a=(zeit%12)*Math.PI/6, a0=(START%12)*Math.PI/6, a1=(ZU%12)*Math.PI/6;
  const P=w=>`${36*Math.sin(w)} ${-36*Math.cos(w)}`;
  return `<svg class="ls-uhr" viewBox="-52 -52 104 104" aria-hidden="true"><circle r="50" fill="#fff" stroke="${ZU-zeit<=2?'#e5484d':'#ffd34d'}" stroke-width="5"/><path d="M0 0L${P(a0)}A36 36 0 ${(ZU-START)>6?1:0} 1 ${P(a1)}Z" fill="#e8edfb"/>${t}<line x2="${24*Math.sin(a)}" y2="${-24*Math.cos(a)}" stroke="#14264f" stroke-width="6" stroke-linecap="round"/><line y2="-34" stroke="#14264f" stroke-width="3" stroke-linecap="round"/><circle r="4" fill="#e5484d"/></svg>`;
}
function wuerfelBild(f){
  if(f===UHR)return '<span class="ls-wf" style="background:#fff">🕐</span>';
  return `<span class="ls-wf" style="background:${FARBEN[f].c};color:${f===3?'#14264f':'#fff'}">${FARBEN[f].z}</span>`;
}
const CSS=`
.ls-kopf{display:flex;align-items:center;justify-content:center;gap:14px;margin:6px 0}
.ls-uhr{width:96px;height:96px;flex:none}
.ls-zeit{font:900 30px ui-monospace,monospace;color:#ffd34d}
.ls-brett{display:block;width:100%;max-width:520px;margin:0 auto;border-radius:18px}
.ls-wahl{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:8px 0}
.ls-wf{display:inline-flex;align-items:center;justify-content:center;width:56px;height:56px;border-radius:12px;font-size:30px;border:3px solid #fff;box-shadow:0 4px 0 #0006}
.ls-wb{background:none;border:3px solid transparent;border-radius:16px;padding:5px;cursor:pointer;color:#fff;font:700 14px system-ui,sans-serif;min-width:76px}
.ls-wb .ls-wf{display:flex;margin:0 auto 4px}
.ls-wb[aria-pressed=true]{border-color:#ffd34d;background:#19294f}
.ls-wb:disabled{cursor:default;opacity:1}
.ls-knoepfe{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px}
.ls-knoepfe .kiBtn{margin:0}
.ls-k.ls-darf{cursor:pointer}
.ls-k.ls-darf .ls-b{stroke:#fff;stroke-width:4}
.ls-neu>g{animation:lsPop .6s ease}
@keyframes lsPop{0%{transform:translateY(-22px) scale(1.4)}60%{transform:translateY(3px) scale(.95)}100%{transform:none}}
.ls-info{text-align:center;margin:6px 0;min-height:1.4em}`;

Kiste.spiel({
  icon:'🕗',
  name:W('Ladenschluss!','Sắp đóng cửa!','وقت الإغلاق!','¡Hora de cerrar!','Hora de fechar!','Час зачиняти!','Пора закрывать!','Kapanış saati!'),
  kurz:W('Alle zusammen: Bringt 5 Warenkisten ins Regal, bevor es 20 Uhr ist.','Cùng nhau: đưa 5 thùng hàng lên kệ trước 20 giờ.','معاً: أوصلوا 5 صناديق بضاعة إلى الرف قبل الساعة 20.','Todos juntos: llevad 5 cajas al estante antes de las 20:00.','Todos juntos: levem 5 caixas para a prateleira antes das 20h.','Разом: доставте 5 ящиків на полицю до 20:00.','Все вместе: доставьте 5 ящиков на полку до 20:00.','Hep birlikte: saat 20 olmadan 5 koliyi rafa götürün.'),
  regeln:W(
    '<li>Ihr spielt alle zusammen.</li><li>Würfle. Der Würfel zeigt eine Farbe oder die Uhr.</li><li>Farbe: Wähle eine Kiste. Sie springt zum nächsten freien Feld in dieser Farbe.</li><li>Kein freies Feld mehr davor: Die Kiste kommt ins Regal.</li><li>Uhr: Eine Stunde vergeht.</li><li>Mit Fachfragen: Richtige Antwort = 2 Würfel, du wählst einen.</li><li>Alle 5 Kisten im Regal vor 20 Uhr: gewonnen!</li>',
    '<li>Mọi người chơi cùng một đội.</li><li>Đổ xúc xắc. Xúc xắc hiện một màu hoặc đồng hồ.</li><li>Màu: chọn một thùng. Thùng nhảy đến ô trống tiếp theo cùng màu.</li><li>Phía trước không còn ô trống: thùng lên kệ.</li><li>Đồng hồ: trôi qua một giờ.</li><li>Có câu hỏi: trả lời đúng = 2 xúc xắc, bạn chọn một.</li><li>Cả 5 thùng lên kệ trước 20 giờ: thắng!</li>',
    '<li>تلعبون جميعاً كفريق واحد.</li><li>ارمِ النرد. يظهر لون أو ساعة.</li><li>لون: اختر صندوقاً. يقفز إلى أقرب خانة فارغة بهذا اللون.</li><li>لا توجد خانة فارغة أمامه: يذهب الصندوق إلى الرف.</li><li>ساعة: تمر ساعة واحدة.</li><li>مع الأسئلة: إجابة صحيحة = نردان وتختار واحداً.</li><li>الصناديق الخمسة على الرف قبل الساعة 20: فزتم!</li>',
    '<li>Jugáis todos en equipo.</li><li>Tira el dado. Sale un color o el reloj.</li><li>Color: elige una caja. Salta a la siguiente casilla libre de ese color.</li><li>Si no hay casilla libre delante: la caja va al estante.</li><li>Reloj: pasa una hora.</li><li>Con preguntas: respuesta correcta = 2 dados y eliges uno.</li><li>Las 5 cajas en el estante antes de las 20:00: ¡ganáis!</li>',
    '<li>Jogam todos em equipa.</li><li>Lança o dado. Sai uma cor ou o relógio.</li><li>Cor: escolhe uma caixa. Ela salta para a próxima casa livre dessa cor.</li><li>Se não houver casa livre à frente: a caixa vai para a prateleira.</li><li>Relógio: passa uma hora.</li><li>Com perguntas: resposta certa = 2 dados e escolhes um.</li><li>As 5 caixas na prateleira antes das 20h: vitória!</li>',
    '<li>Ви граєте всі разом.</li><li>Кинь кубик. Випадає колір або годинник.</li><li>Колір: вибери ящик. Він стрибає на наступне вільне поле цього кольору.</li><li>Попереду немає вільного поля: ящик потрапляє на полицю.</li><li>Годинник: минає година.</li><li>Із запитаннями: правильна відповідь = 2 кубики, ти вибираєш один.</li><li>Усі 5 ящиків на полиці до 20:00: перемога!</li>',
    '<li>Вы играете все вместе.</li><li>Брось кубик. Выпадает цвет или часы.</li><li>Цвет: выбери ящик. Он прыгает на следующее свободное поле этого цвета.</li><li>Впереди нет свободного поля: ящик попадает на полку.</li><li>Часы: проходит час.</li><li>С вопросами: верный ответ = 2 кубика, выбираешь один.</li><li>Все 5 ящиков на полке до 20:00: победа!</li>',
    '<li>Hepiniz aynı takımdasınız.</li><li>Zar at. Bir renk veya saat gelir.</li><li>Renk: bir koli seç. O renkteki sıradaki boş kareye atlar.</li><li>Önünde boş kare kalmadıysa: koli rafa gider.</li><li>Saat: bir saat geçer.</li><li>Sorularla: doğru cevap = 2 zar, birini seçersin.</li><li>Saat 20 olmadan 5 koli de rafta: kazandınız!</li>'),
  min:1,max:6,botPause:1300,
  start(n,ctx){
    const feld=[];
    for(let r=0;r<L/5;r++){let b;do{b=ctx.misch([0,1,2,3,4]);}while(r&&b[0]===feld[feld.length-1]);feld.push(...b);}
    return {n,feld,kisten:Array(KISTEN).fill(-1),zeit:START,dran:0,phase:'wurf',wurf:[],nr:0,letzte:null};
  },
  dran(s){return [s.dran];},
  zug(s,i,a,ctx){
    if(!a||i!==s.dran||this.ende(s))return false;
    if(a.a==='wurf'&&s.phase==='wurf'){
      const w=[ctx.rnd(6)];if(a.bonus===true)w.push(ctx.rnd(6));
      s.nr++;
      if(w.every(f=>f===UHR)){s.zeit++;s.letzte={art:'uhr',i,w};weiter(s);}
      else{s.phase='zieh';s.wurf=w;s.letzte=null;}
      return true;
    }
    if(a.a==='zieh'&&s.phase==='zieh'){
      const f=s.wurf[a.d],k=a.k;
      if(!Number.isInteger(a.d)||!Number.isInteger(k)||f===undefined||f===UHR||!wahlen(s).includes(k))return false;
      s.kisten[k]=ziel(s,k,f);s.nr++;s.letzte={art:'zug',i,k,f};weiter(s);return true;
    }
    return false;
  },
  /* Computer: weitester Sprung; kurz vor dem Regal bevorzugt fertig machen */
  bot(s){
    if(s.phase==='wurf')return {a:'wurf'};
    let best=null,wert=-1e9;
    s.wurf.forEach((f,d)=>{if(f===UHR)return;for(const k of wahlen(s)){const z=ziel(s,k,f),w=(z-s.kisten[k])*10+(z===L?25:0)-s.kisten[k]*.1;if(w>wert){wert=w;best={a:'zieh',d,k};}}});
    return best;
  },
  ende(s){
    const drin=s.kisten.filter(p=>p>=L).length;
    if(drin===KISTEN)return {coop:true,gewonnen:true,text:T.sieg};
    if(s.zeit>=ZU)return {coop:true,gewonnen:false,text:T.aus,vars:{n:drin}};
    return null;
  },
  zeichne(el,s,api){
    const t=api.t,e=api.esc,lk=api.lokal;
    if(!document.getElementById('ls-css')){const c=document.createElement('style');c.id='ls-css';c.textContent=CSS;document.head.appendChild(c);}
    const frisch=lk.nr!==s.nr;
    if(frisch){lk.d=null;if(lk.nr!==undefined){if(s.letzte&&s.letzte.art==='uhr'){api.ton(440,.15);api.ton(220,.4);}else api.ton(s.letzte?660:520,.15);}lk.nr=s.nr;}
    const zieh=s.phase==='zieh'&&!api.ende;
    const farbW=s.wurf.map((f,d)=>f!==UHR?d:-1).filter(d=>d>=0);
    let d=zieh&&farbW.length===1?farbW[0]:zieh&&farbW.length===2&&s.wurf[farbW[0]]===s.wurf[farbW[1]]?farbW[0]:lk.d;
    if(d==null||!farbW.includes(d))d=null;
    const f=d==null?null:s.wurf[d];
    const wahl=zieh&&f!=null?wahlen(s):[];
    /* Weg */
    const pts=Array.from({length:L},(_,p)=>xy(p));
    let weg='M52 484 L'+pts[0].join(' ');
    for(let p=1;p<L;p++){const[a,b]=pts[p-1],[x,y]=pts[p];
      if(p%5===0){const aus=a>180?a+40:a-40;weg+=` C${aus} ${b} ${aus} ${y} ${x} ${y}`;}else weg+=` Q${(a+x)/2} ${(b+y)/2+(p%2?7:-7)} ${x} ${y}`;}
    weg+=` C${pts[L-1][0]+40} 90 ${pts[L-1][0]} 70 ${Math.min(pts[L-1][0],316)} 62`;
    let svg=`<svg class="ls-brett" viewBox="0 0 360 522" role="img" aria-label="${e(t(T.regal))}"><rect width="360" height="522" rx="18" fill="#19294f"/>
      <path d="${weg}" fill="none" stroke="#3d5488" stroke-width="30" stroke-linecap="round"/><path d="${weg}" fill="none" stroke="#cdd6ee" stroke-width="2" stroke-dasharray="6 8"/>
      <rect x="112" y="10" width="236" height="60" rx="8" fill="#7a5230"/><rect x="118" y="16" width="224" height="48" fill="#4a3019"/><rect x="112" y="64" width="236" height="8" fill="#a9763f"/>
      <text x="56" y="38" text-anchor="middle" fill="#ffd34d" font-size="17" font-weight="800">🏁 ${e(t(T.regal))}</text>
      <rect x="14" y="460" width="332" height="60" rx="10" fill="#0e1a38"/><text x="180" y="515" text-anchor="middle" fill="#8fa0cc" font-size="11">${e(t(T.lager))}</text>`;
    pts.forEach(([x,y],p)=>{const fa=FARBEN[s.feld[p]];svg+=`<circle cx="${x}" cy="${y}" r="22" fill="${fa.c}" stroke="#fff" stroke-width="2"/><text x="${x}" y="${y+7}" text-anchor="middle" font-size="19" fill="${s.feld[p]===3?'#14264f':'#fff'}">${fa.z}</text><text x="${x}" y="${y+32}" text-anchor="middle" font-size="10" fill="#cdd6ee">${p+1}</text>`;});
    /* Zielvorschau */
    for(const k of wahl){const z=ziel(s,k,f);if(z<L){const[x,y]=xy(z);svg+=`<g opacity=".75" pointer-events="none"><circle cx="${x+15}" cy="${y-17}" r="11" fill="#fff" stroke="#14264f"/><text x="${x+15}" y="${y-12}" text-anchor="middle" font-size="13">${WARE[k]}</text></g>`;}}
    for(let k=0;k<KISTEN;k++){const[x,y]=ort(s,k);const neu=frisch&&s.letzte&&s.letzte.art==='zug'&&s.letzte.k===k;svg+=kiste(x,y,k,(wahl.includes(k)&&api.darf?'ls-darf ':'')+(neu?'ls-neu':''));}
    svg+='</svg>';
    let unten='';
    const l=s.letzte;
    let info='';
    if(l&&l.art==='uhr')info=t(T.uhrW,{n:e(api.spieler[l.i]?api.spieler[l.i].name:'')});
    else if(l)info=t(T.zog,{n:e(api.spieler[l.i]?api.spieler[l.i].name:''),w:WARE[l.k],f:e(t(FARBEN[l.f].n))});
    if(zieh){
      unten+=`<div class="ls-wahl">${s.wurf.map((w,j)=>`<button class="ls-wb" data-d="${j}" aria-pressed="${j===d}" ${!api.darf||w===UHR?'disabled':''}>${wuerfelBild(w)}${w===UHR?'&nbsp;':e(t(FARBEN[w].n))}</button>`).join('')}</div>`;
      if(api.darf)unten+=d==null?`<p class="ls-info">${e(t(T.wuerfel))}</p>`:`<p class="ls-info"><b>${e(t(T.waehle))}</b></p><div class="ls-knoepfe">${wahl.map(k=>{const z=ziel(s,k,f);return `<button class="kiBtn kiHell" data-zk="${k}">${WARE[k]} ${api.lang==='ar'?'←':'→'} ${e(z>=L?t(T.insRegal):t(T.feld,{n:z+1}))}</button>`;}).join('')}</div>`;
    }else if(api.darf){
      unten+=`<button class="kiBtn" id="ls-wurf">🎲 ${e(t(T.wurf))}</button>${api.klasse?`<p class="ls-info">${e(t(T.quiz))}</p>`:''}`;
    }
    el.innerHTML=`<div class="ls-kopf" dir="ltr">${uhr(s.zeit)}<div><div class="ls-zeit">${s.zeit}:00</div><div>${e(t(T.rest,{n:Math.max(0,ZU-s.zeit)}))}</div></div></div>
      <p class="ls-info" aria-live="polite">${info}</p>${unten}<div dir="ltr">${svg}</div>`;
    const ziehe=k=>api.send({a:'zieh',d,k});
    const wb=el.querySelector('#ls-wurf');
    if(wb)wb.onclick=()=>{if(api.klasse)api.frage(ok=>api.send({a:'wurf',bonus:ok===true}));else api.send({a:'wurf'});};
    if(api.darf){
      el.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{lk.d=+b.dataset.d;api.neu();});
      el.querySelectorAll('[data-zk]').forEach(b=>b.onclick=()=>ziehe(+b.dataset.zk));
      el.querySelectorAll('.ls-darf').forEach(g=>g.onclick=()=>ziehe(+g.dataset.k));
    }
  }
});
})();
