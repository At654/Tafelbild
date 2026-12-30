/* Der erste Laden: Waren beim Großhandel holen, verdeckte Regalpläne merken, drei Regale einrichten. */
(function(){
"use strict";
const W=Kiste.W;
const WAREN=['🍎','🥖','🧃','🧼'];
const NAMEN=[W('Obst','Hoa quả','فواكه','Fruta','Fruta','Фрукти','Фрукты','Meyve'),W('Brot','Bánh mì','خبز','Pan','Pão','Хліб','Хлеб','Ekmek'),
  W('Saft','Nước ép','عصير','Zumo','Sumo','Сік','Сок','Meyve suyu'),W('Seife','Xà phòng','صابون','Jabón','Sabão','Мило','Мыло','Sabun')];
/* Feld: 0-3 = Ware, 4 = eigener Laden, 5 = Tausch */
const FELDER=[4,0,1,2,4,3,5,0,4,1,2,3];
/* Lage der 12 Felder am Rand eines 4x4-Rasters [Zeile,Spalte] */
const LAGE=[[1,1],[1,2],[1,3],[1,4],[2,4],[3,4],[4,4],[4,3],[4,2],[4,1],[3,1],[2,1]];
const FIGUR=['#ff6b6b','#4dabf7','#69db7c','#da77f2'];
const TIER=['🦀','🐸','🦉','🦔'];
const MAXWARE=8,ZIEL=3,PLAETZE=6,MAXZUG=600;

function neuerPlan(ctx){
  const n=2+ctx.rnd(2),k=[0,0,0,0];
  for(let i=0;i<n;i++)k[ctx.rnd(4)]++;
  return k;
}
const passt=(vorrat,plan)=>plan.every((n,w)=>vorrat[w]>=n);
const summe=a=>a.reduce((x,y)=>x+y,0);
function weiter(s){
  s.zuege++;
  if(s.zuege>=MAXZUG){s.schluss=true;return;}
  s.wer=(s.wer+1)%s.p.length;s.phase='wurf';s.wurf=0;
}
function lande(s,i){
  const p=s.p[i],f=FELDER[p.pos];
  if(f<4){
    const voll=summe(p.ware)>=MAXWARE;
    if(!voll)p.ware[f]++;
    s.log={art:voll?'voll':'ware',i,w:f};weiter(s);
  }else if(f===4){s.phase='regal';s.log={art:'laden',i};}
  else if(summe(p.ware)){s.phase='tausch';s.log={art:'tausch',i};}
  else{s.log={art:'leer',i};weiter(s);}
}

const T={
  wurf:W('🎲 Würfeln','🎲 Tung xúc xắc','🎲 ارمِ النرد','🎲 Tirar el dado','🎲 Lançar o dado','🎲 Кинути кубик','🎲 Бросить кубик','🎲 Zar at'),
  geh:W('{n} Felder gehen','Đi {n} ô','تقدّم {n} خانات','Avanzar {n}','Andar {n}','Пройти {n}','Пройти {n}','{n} kare ilerle'),
  bonus:W('Richtig! Du darfst ein Feld mehr gehen.','Đúng! Bạn được đi thêm một ô.','صحيح! يمكنك التقدم خانة إضافية.','¡Correcto! Puedes avanzar una casilla más.','Certo! Podes andar mais uma casa.','Правильно! Можна пройти на клітинку більше.','Правильно! Можно пройти на клетку больше.','Doğru! Bir kare fazla gidebilirsin.'),
  waehle:W('Dein Laden: Decke einen Regalplan auf.','Cửa hàng của bạn: lật một kế hoạch kệ.','متجرك: اقلب مخطط رف.','Tu tienda: destapa un plan de estante.','A tua loja: vira um plano de prateleira.','Твоя крамниця: відкрий план полиці.','Твой магазин: открой план полки.','Dükkânın: bir raf planı aç.'),
  lassen:W('Nichts machen','Bỏ qua','تخطَّ','Pasar','Passar','Пропустити','Пропустить','Pas geç'),
  gib:W('Tausch: Du gibst …','Đổi hàng: bạn đưa …','تبديل: تعطي …','Cambio: das …','Troca: dás …','Обмін: ти віддаєш …','Обмен: ты отдаёшь …','Takas: veriyorsun …'),
  nimm:W('… und bekommst …','… và nhận …','… وتأخذ …','… y recibes …','… e recebes …','… і отримуєш …','… и получаешь …','… ve alıyorsun …'),
  tauschen:W('Tauschen','Đổi','بدّل','Cambiar','Trocar','Обміняти','Обменять','Takas et'),
  ware:W('{n} bekommt {w}.','{n} nhận {w}.','{n} يحصل على {w}.','{n} recibe {w}.','{n} recebe {w}.','{n} отримує {w}.','{n} получает {w}.','{n} {w} aldı.'),
  voll:W('{n}: Das Lager ist voll.','{n}: Kho đã đầy.','{n}: المخزن ممتلئ.','{n}: El almacén está lleno.','{n}: O armazém está cheio.','{n}: Склад повний.','{n}: Склад полон.','{n}: Depo dolu.'),
  laden:W('{n} ist im eigenen Laden.','{n} đang ở cửa hàng của mình.','{n} في متجره.','{n} está en su tienda.','{n} está na sua loja.','{n} у своїй крамниці.','{n} в своём магазине.','{n} kendi dükkânında.'),
  tausch:W('{n} darf tauschen.','{n} được đổi hàng.','{n} يمكنه التبديل.','{n} puede cambiar.','{n} pode trocar.','{n} може обміняти.','{n} может обменять.','{n} takas yapabilir.'),
  leer:W('{n} hat nichts zum Tauschen.','{n} không có gì để đổi.','{n} ليس لديه ما يبدّله.','{n} no tiene nada que cambiar.','{n} não tem nada para trocar.','{n} не має що обміняти.','{n} нечего обменять.','{n} takas edecek bir şeye sahip değil.'),
  gebaut:W('✅ {n} richtet ein Regal ein!','✅ {n} đã lắp được một kệ!','✅ {n} جهّز رفاً!','✅ ¡{n} monta un estante!','✅ {n} monta uma prateleira!','✅ {n} облаштовує полицю!','✅ {n} оборудует полку!','✅ {n} bir raf kurdu!'),
  fehlt:W('{n}: Es fehlen Waren. Merkt euch den Plan!','{n}: Còn thiếu hàng. Hãy nhớ kế hoạch này!','{n}: تنقص بضائع. احفظوا المخطط!','{n}: Faltan productos. ¡Recordad el plan!','{n}: Faltam produtos. Memorizem o plano!','{n}: Бракує товарів. Запам’ятайте план!','{n}: Не хватает товаров. Запомните план!','{n}: Ürün eksik. Planı aklınızda tutun!'),
  passt:W('{n} macht nichts.','{n} bỏ qua.','{n} تخطى.','{n} pasa.','{n} passa.','{n} пропускає.','{n} пропускает.','{n} pas geçti.'),
  getauscht:W('{n} hat getauscht.','{n} đã đổi hàng.','{n} قام بالتبديل.','{n} ha cambiado.','{n} trocou.','{n} зробив обмін.','{n} сделал обмен.','{n} takas yaptı.'),
  plaene:W('Regalpläne','Kế hoạch kệ','مخططات الرفوف','Planes de estantes','Planos de prateleiras','Плани полиць','Планы полок','Raf planları'),
  regale:W('Regale','Kệ','الرفوف','Estantes','Prateleiras','Полиці','Полки','Raflar'),
  plan:W('Regalplan {n}','Kế hoạch kệ {n}','مخطط الرف {n}','Plan de estante {n}','Plano de prateleira {n}','План полиці {n}','План полки {n}','Raf planı {n}'),
};

const CSS=`
.el-brett{display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(4,minmax(62px,auto));gap:4px;max-width:520px;margin:8px auto}
.el-feld{background:#19294f;border-radius:10px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:28px;min-width:0;padding:2px}
.el-feld small{font-size:11px;color:#cdd6ee;text-align:center;overflow-wrap:anywhere}
.el-laden{background:#5a4200}.el-tausch{background:#3b2a63}
.el-ziel{outline:3px dashed #ffd34d}
.el-figur{display:inline-block;font-size:17px;border-radius:50%;width:24px;height:24px;line-height:24px;text-align:center;border:2px solid #fff}
.el-mitte{grid-area:2/2/4/4;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;font-size:14px;padding:4px;min-width:0}
.el-wuerfel{font-size:40px;font-weight:900;background:#fff;color:#14264f;border-radius:12px;width:56px;height:56px;line-height:56px}
.el-plaene{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:520px;margin:6px auto}
.el-plan{min-height:68px;border-radius:12px;border:3px solid #fff;font-size:22px;cursor:pointer;color:#14264f;background:#fff;padding:4px}
.el-zu{background:repeating-linear-gradient(45deg,#14264f 0 8px,#2a4a8c 8px 16px);color:#fff}
.el-plan:disabled{cursor:default}
.el-knoepfe{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;max-width:520px;margin:6px auto}
.el-knopf{min-width:56px;min-height:48px;border:0;border-radius:12px;padding:8px 14px;font:800 17px system-ui,sans-serif;background:#e8edfb;color:#14264f;cursor:pointer}
.el-knopf.el-gelb{background:#ffd34d}
.el-knopf.el-an{background:#ffd34d;outline:3px solid #fff}
.el-knopf:disabled{opacity:.35;cursor:default}
.el-spieler{background:#19294f;border-radius:12px;padding:8px 12px;margin:8px auto;max-width:520px;display:flex;flex-wrap:wrap;gap:4px 12px;align-items:center}
.el-spieler.el-dran{outline:3px solid #ffd34d}
.el-spieler b{overflow-wrap:anywhere}
.el-mitteh{text-align:center;margin:10px 0 4px;font-weight:800}`;
function stil(){
  if(document.getElementById('el-stil'))return;
  const s=document.createElement('style');s.id='el-stil';s.textContent=CSS;document.head.appendChild(s);
}

Kiste.spiel({
  stufen:true,
  icon:'🏪',
  name:W('Der erste Laden','Cửa hàng đầu tiên','المتجر الأول','La primera tienda','A primeira loja','Перша крамниця','Первый магазин','İlk dükkân'),
  kurz:W('Holt Waren beim Großhandel, merkt euch die Regalpläne und richtet euren Laden ein.','Lấy hàng ở chợ đầu mối, nhớ kế hoạch kệ và sắp xếp cửa hàng.','اجلبوا البضائع من تاجر الجملة، احفظوا مخططات الرفوف وجهّزوا متجركم.',
    'Coged productos del mayorista, recordad los planes y montad vuestra tienda.','Vão buscar produtos ao grossista, memorizem os planos e montem a vossa loja.','Беріть товари на оптовому складі, запам’ятовуйте плани й облаштуйте крамницю.','Берите товары на оптовом складе, запоминайте планы и обустройте магазин.','Toptancıdan ürün alın, raf planlarını aklınızda tutun ve dükkânınızı kurun.'),
  regeln:W('<li>Würfle und gehe im Kreis.</li><li>🍎 🥖 🧃 🧼: Du bekommst diese Ware. Höchstens 8 Waren.</li><li>🔁: Du darfst 1 Ware tauschen.</li><li>🏪: Decke einen Regalplan auf. Hast du alle Waren? Dann steht dein Regal.</li><li>Die Pläne liegen verdeckt. Merkt sie euch!</li><li>Wer zuerst 3 Regale hat, gewinnt.</li>',
    '<li>Tung xúc xắc và đi theo vòng.</li><li>🍎 🥖 🧃 🧼: Bạn nhận món hàng đó. Tối đa 8 món.</li><li>🔁: Bạn được đổi 1 món.</li><li>🏪: Lật một kế hoạch kệ. Đủ hàng thì bạn lắp được kệ.</li><li>Các kế hoạch nằm úp. Hãy ghi nhớ!</li><li>Ai có 3 kệ trước thì thắng.</li>',
    '<li>ارمِ النرد وتحرك في دائرة.</li><li>🍎 🥖 🧃 🧼: تحصل على هذه البضاعة. 8 بضائع كحد أقصى.</li><li>🔁: يمكنك تبديل بضاعة واحدة.</li><li>🏪: اقلب مخطط رف. هل لديك كل البضائع؟ إذن يُبنى رفك.</li><li>المخططات مقلوبة. احفظوها!</li><li>من يبني 3 رفوف أولاً يفوز.</li>',
    '<li>Tira el dado y avanza en círculo.</li><li>🍎 🥖 🧃 🧼: recibes ese producto. Máximo 8.</li><li>🔁: puedes cambiar 1 producto.</li><li>🏪: destapa un plan de estante. Si tienes todo, montas el estante.</li><li>Los planes están boca abajo. ¡Recordadlos!</li><li>Gana quien tenga primero 3 estantes.</li>',
    '<li>Lança o dado e anda em círculo.</li><li>🍎 🥖 🧃 🧼: recebes esse produto. No máximo 8.</li><li>🔁: podes trocar 1 produto.</li><li>🏪: vira um plano de prateleira. Se tiveres tudo, montas a prateleira.</li><li>Os planos estão virados para baixo. Memorizem-nos!</li><li>Ganha quem tiver primeiro 3 prateleiras.</li>',
    '<li>Кидай кубик і йди по колу.</li><li>🍎 🥖 🧃 🧼: ти отримуєш цей товар. Не більше 8.</li><li>🔁: можна обміняти 1 товар.</li><li>🏪: відкрий план полиці. Є всі товари? Тоді полиця готова.</li><li>Плани лежать закриті. Запам’ятовуйте!</li><li>Перемагає той, хто першим має 3 полиці.</li>',
    '<li>Бросай кубик и иди по кругу.</li><li>🍎 🥖 🧃 🧼: ты получаешь этот товар. Не больше 8.</li><li>🔁: можно обменять 1 товар.</li><li>🏪: открой план полки. Есть все товары? Тогда полка готова.</li><li>Планы лежат закрытыми. Запоминайте!</li><li>Побеждает тот, у кого первым будет 3 полки.</li>',
    '<li>Zar at ve daire boyunca ilerle.</li><li>🍎 🥖 🧃 🧼: o ürünü alırsın. En fazla 8 ürün.</li><li>🔁: 1 ürün takas edebilirsin.</li><li>🏪: bir raf planı aç. Tüm ürünler varsa rafın kurulur.</li><li>Planlar kapalı durur. Aklınızda tutun!</li><li>İlk 3 raf kuran kazanır.</li>'),
  min:1,max:4,geheim:false,botPause:1500,
  start(n,ctx){
    return {p:Array.from({length:n},()=>({pos:0,ware:[0,0,0,0],regale:0})),wer:0,phase:'wurf',wurf:0,zuege:0,schluss:false,
      karten:Array.from({length:PLAETZE},()=>neuerPlan(ctx)),gesehen:Array(PLAETZE).fill(false),auf:null,log:null};
  },
  dran(s){return [s.wer];},
  zug(s,i,a,ctx){
    if(!a||i!==s.wer||this.ende(s))return false;
    const p=s.p[i];
    if(s.phase==='wurf'&&a.a==='wurf'){
      s.auf=null;s.wurf=1+ctx.rnd(3);
      if(a.bonus===true){s.phase='ziehen';s.log=null;}
      else{p.pos=(p.pos+s.wurf)%FELDER.length;lande(s,i);}
      return true;
    }
    if(s.phase==='ziehen'&&a.a==='geh'&&(a.n===s.wurf||a.n===s.wurf+1)){
      p.pos=(p.pos+a.n)%FELDER.length;lande(s,i);return true;
    }
    if((s.phase==='regal'||s.phase==='tausch')&&a.a==='lassen'){s.log={art:'passt',i};weiter(s);return true;}
    if(s.phase==='regal'&&a.a==='regal'&&Number.isInteger(a.k)&&a.k>=0&&a.k<PLAETZE){
      const k=a.k,plan=s.karten[k],ok=passt(p.ware,plan);
      s.auf={k,plan,ok};
      if(ok){plan.forEach((n,w)=>p.ware[w]-=n);p.regale++;s.karten[k]=neuerPlan(ctx);s.gesehen[k]=false;}
      else s.gesehen[k]=true;
      s.log={art:ok?'gebaut':'fehlt',i};
      if(p.regale<ZIEL)weiter(s);
      return true;
    }
    if(s.phase==='tausch'&&a.a==='tausch'&&Number.isInteger(a.geb)&&Number.isInteger(a.nimm)&&a.geb!==a.nimm&&p.ware[a.geb]>0&&a.nimm>=0&&a.nimm<4){
      p.ware[a.geb]--;p.ware[a.nimm]++;s.log={art:'getauscht',i};weiter(s);return true;
    }
    return false;
  },
  /* verdeckte Pläne verlassen den Host nicht: merken muss man sich selbst */
  sicht(s){return Object.assign({},s,{karten:s.karten.map(()=>null)});},
  /* Der Computer kennt nur schon gezeigte Pläne und vergisst manchmal einen. */
  bot(s,i,ctx){
    const p=s.p[i];
    const bekannt=s.gesehen.map((g,k)=>g&&s.karten[k]&&(ctx.profi||ctx.rnd(ctx.anfaenger?10:4)>(ctx.anfaenger?6:0))?s.karten[k]:null);
    const fehlt=plan=>plan.reduce((x,n,w)=>x+Math.max(0,n-p.ware[w]),0);
    if(s.phase==='wurf')return {a:'wurf'};
    if(s.phase==='ziehen'){
      if(!ctx.profi)return {a:'geh',n:s.wurf+ctx.rnd(2)};
      /* Profi: baubaren Plan nutzen, sonst die fehlende Ware holen */
      const gut=n=>{const f=FELDER[(p.pos+n)%FELDER.length];
        if(f===4)return bekannt.some(x=>x&&passt(p.ware,x))?100:summe(p.ware)>=4?5:0;
        if(f<4)return summe(p.ware)>=MAXWARE?0:10+bekannt.reduce((a,x)=>a+(x&&p.ware[f]<x[f]?5:0),0)-p.ware[f];
        return summe(p.ware)?3:0;};
      return {a:'geh',n:gut(s.wurf+1)>gut(s.wurf)?s.wurf+1:s.wurf};
    }
    if(s.phase==='regal'){
      let k=bekannt.findIndex(x=>x&&passt(p.ware,x));
      if(k<0){
        if(summe(p.ware)<2)return {a:'lassen'};
        const neu=s.gesehen.map((g,j)=>g?-1:j).filter(j=>j>=0);
        k=neu.length?neu[ctx.rnd(neu.length)]:ctx.rnd(PLAETZE);
      }
      return {a:'regal',k};
    }
    const ziele=bekannt.filter(x=>x&&fehlt(x)>0).sort((x,y)=>fehlt(x)-fehlt(y));
    for(const z of ziele){
      const nimm=z.findIndex((n,w)=>p.ware[w]<n),geb=p.ware.findIndex((n,w)=>n>z[w]);
      if(nimm>=0&&geb>=0)return {a:'tausch',geb,nimm};
    }
    const geb=p.ware.indexOf(Math.max(...p.ware)),nimm=p.ware.indexOf(Math.min(...p.ware));
    return p.ware[geb]-p.ware[nimm]>1?{a:'tausch',geb,nimm}:{a:'lassen'};
  },
  ende(s){
    const n=s.p.findIndex(p=>p.regale>=ZIEL);
    if(n>=0)return {sieger:[n]};
    if(!s.schluss)return null;
    const wert=p=>p.regale*100+summe(p.ware),best=Math.max(...s.p.map(wert));
    return {sieger:s.p.map((p,i)=>wert(p)===best?i:-1).filter(i=>i>=0)};
  },
  zeichne(el,s,api){
    stil();
    const e=api.esc,t=api.t,darf=api.darf,ich=s.wer,p=s.p[ich];
    const name=i=>api.spieler[i]?api.spieler[i].name:'?';
    const figur=i=>`<span class="el-figur" style="background:${FIGUR[i]}" title="${e(name(i))}">${TIER[i]}</span>`;
    const liste=plan=>plan.map((n,w)=>WAREN[w].repeat(n)).join('');
    const ziele=darf&&s.phase==='ziehen'?[s.wurf,s.wurf+1].map(n=>(p.pos+n)%FELDER.length):[];
    const felder=FELDER.map((f,k)=>{
      const [z,sp]=LAGE[k];
      const bild=f<4?WAREN[f]:f===4?'🏪':'🔁';
      return `<div class="el-feld ${f===4?'el-laden':f===5?'el-tausch':''} ${ziele.includes(k)?'el-ziel':''}" style="grid-area:${z}/${sp}"><span>${bild}</span>${f<4?`<small>${e(t(NAMEN[f]))}</small>`:''}<span>${s.p.map((q,i)=>q.pos===k?figur(i):'').join('')}</span></div>`;
    }).join('');
    let text='';
    if(s.log&&T[s.log.art])text=e(t(T[s.log.art],{n:name(s.log.i),w:s.log.w!=null?WAREN[s.log.w]+' '+t(NAMEN[s.log.w]):''}));
    const mitte=`<div class="el-mitte">${s.wurf||(s.log&&s.phase==='wurf')?`<div class="el-wuerfel" aria-hidden="${!s.wurf}">${s.wurf||'🎲'}</div>`:'<div style="font-size:44px">🏪</div>'}<p>${text}</p></div>`;
    let knoepfe='';
    if(darf&&!api.ende){
      if(s.phase==='wurf')knoepfe=`<button class="el-knopf el-gelb" data-wurf>${e(t(T.wurf))}</button>`;
      else if(s.phase==='ziehen')knoepfe=`<p class="el-mitteh" style="width:100%">${e(t(T.bonus))}</p>`+[s.wurf,s.wurf+1].map(n=>`<button class="el-knopf el-gelb" data-geh="${n}">${e(t(T.geh,{n}))} ${(f=>f<4?WAREN[f]:f===4?'🏪':'🔁')(FELDER[(p.pos+n)%FELDER.length])}</button>`).join('');
      else if(s.phase==='regal')knoepfe=`<p class="el-mitteh" style="width:100%">${e(t(T.waehle))}</p><button class="el-knopf" data-lassen>${e(t(T.lassen))}</button>`;
      else{
        const L=api.lokal;
        if(L.zug!==s.zuege){L.zug=s.zuege;L.geb=L.nimm=null;}
        const reihe=(art,an,aus)=>`<div class="el-knoepfe" dir="ltr">${WAREN.map((w,k)=>`<button class="el-knopf ${an===k?'el-an':''}" data-${art}="${k}" ${aus(k)?'disabled':''} aria-pressed="${an===k}" aria-label="${e(t(NAMEN[k]))}">${w}</button>`).join('')}</div>`;
        knoepfe=`<div style="width:100%"><p class="el-mitteh">${e(t(T.gib))}</p>${reihe('geb',L.geb,k=>!p.ware[k])}<p class="el-mitteh">${e(t(T.nimm))}</p>${reihe('nimm',L.nimm,k=>k===L.geb)}</div>
          <button class="el-knopf el-gelb" data-tausch ${L.geb==null||L.nimm==null||L.geb===L.nimm?'disabled':''}>${e(t(T.tauschen))}</button><button class="el-knopf" data-lassen>${e(t(T.lassen))}</button>`;
      }
    }
    const waehlbar=darf&&!api.ende&&s.phase==='regal';
    const plaene=Array.from({length:PLAETZE},(_,k)=>{
      const offen=s.auf&&s.auf.k===k;
      return `<button class="el-plan ${offen?'':'el-zu'}" data-plan="${k}" ${waehlbar?'':'disabled'} aria-label="${e(t(T.plan,{n:k+1}))}">${offen?(s.auf.ok?'✅ ':'')+liste(s.auf.plan):k+1}</button>`;
    }).join('');
    const spieler=s.p.map((q,i)=>`<div class="el-spieler ${i===s.wer&&!api.ende?'el-dran':''}">${figur(i)}<b dir="auto">${e(name(i))}</b><span aria-label="${e(t(T.regale))}">${'🗄️'.repeat(q.regale)}${'▫️'.repeat(Math.max(0,ZIEL-q.regale))}</span><span dir="ltr">${q.ware.map((n,w)=>WAREN[w]+n).join(' ')}</span></div>`).join('');
    el.innerHTML=`<div class="el-brett" dir="ltr">${felder}${mitte}</div><div class="el-knoepfe">${knoepfe}</div><p class="el-mitteh">${e(t(T.plaene))}</p><div class="el-plaene" dir="ltr">${plaene}</div>${spieler}`;
    const an=(sel,fn)=>el.querySelectorAll(sel).forEach(b=>b.onclick=()=>fn(b.dataset));
    an('[data-wurf]',()=>{
      const los=ok=>{api.ton(440,.1);api.send({a:'wurf',bonus:ok===true});};
      if(api.klasse)api.frage(los);else los(null);
    });
    an('[data-geh]',d=>api.send({a:'geh',n:+d.geh}));
    an('[data-plan]',d=>api.send({a:'regal',k:+d.plan}));
    an('[data-lassen]',()=>api.send({a:'lassen'}));
    an('[data-geb]',d=>{api.lokal.geb=+d.geb;if(api.lokal.nimm===api.lokal.geb)api.lokal.nimm=null;api.neu();});
    an('[data-nimm]',d=>{api.lokal.nimm=+d.nimm;api.neu();});
    an('[data-tausch]',()=>api.send({a:'tausch',geb:api.lokal.geb,nimm:api.lokal.nimm}));
  },
});
})();
