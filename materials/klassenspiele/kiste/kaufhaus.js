/* Nachts im Kaufhaus: gemeinsam den Langfinger finden, Regalwände sind unsichtbar. */
(function(){
const W=Kiste.W,N=6,FELDER=N*N;
const RICHT={n:-N,s:N,w:-1,o:1};
const FIGUREN=[['🦊','#ff8a3d'],['🐼','#7fd1ff'],['🐸','#8ee39a'],['🦉','#d9a6ff'],['🐙','#ff8fb0'],['🐝','#ffe066']];
const WARE=['🍎','🥖','🧀','👕','👟','🧸','📱','🎧','🧴','📚','🍫','🧦','⌚','🕶️','🎒','🧢','🥫','🪥'];
/* Nächte je Spielerzahl (1..6): Züge und nötige Funde */
const ZIEL=[1,2,2,2,3,3], ZUEGE=[14,20,21,22,30,30];

const kante=(a,b)=>a<b?a+'-'+b:b+'-'+a;
function nachbar(c,d){if(!RICHT.hasOwnProperty(d))return -1;if(d==='w'&&c%N===0||d==='o'&&c%N===N-1)return -1;const z=c+RICHT[d];return z>=0&&z<FELDER?z:-1;}
const nachbarn=(c,w)=>Object.keys(RICHT).map(d=>nachbar(c,d)).filter(z=>z>=0&&!w.includes(kante(c,z)));
const abstand=(a,b)=>Math.abs(a%N-b%N)+Math.abs((a/N|0)-(b/N|0));
const laut=d=>d<=1?2:d<=3?1:0;
function erreichbar(von,w){const s=new Set([von]),q=[von];while(q.length){for(const z of nachbarn(q.shift(),w))if(!s.has(z)){s.add(z);q.push(z);}}return s.size;}
function waende(ctx){
  const alle=[];for(let c=0;c<FELDER;c++)for(const d of['s','o']){const z=nachbar(c,d);if(z>=0)alle.push(kante(c,z));}
  const w=[];for(const k of ctx.misch(alle)){if(w.length>=14)break;w.push(k);if(erreichbar(0,w)<FELDER)w.pop();}
  return w;
}
const alleFelder=()=>Array.from({length:FELDER},(_,i)=>i);
function verstecke(s,ctx){
  let fern=alleFelder().filter(c=>s.pos.every(p=>abstand(p,c)>=3));
  if(!fern.length)fern=alleFelder().filter(c=>!s.pos.includes(c));
  s.dieb=fern[ctx.rnd(fern.length)];s.moegl=fern;
  hoeren(s);
}
/* Was alle hören, grenzt die möglichen Verstecke ein (öffentliches Wissen, nutzt der Computer). */
function hoeren(s){
  s.hint=s.pos.map(p=>laut(abstand(p,s.dieb)));
  s.moegl=s.moegl.filter(c=>s.pos.every((p,i)=>p!==c&&laut(abstand(p,c))===s.hint[i]));
}
function ereignis(s,k,wer){s.ev={k,wer,nr:(s.ev?s.ev.nr:0)+1};}
function zugEnde(s,ctx){
  s.zuege--;s.am=(s.am+1)%s.pos.length;s.rest=s.klasse?null:2;
  if(s.zuege<=0)return;
  if(ctx.rnd(2)){const z=nachbarn(s.dieb,s.waende).filter(c=>!s.pos.includes(c));if(z.length)s.dieb=z[ctx.rnd(z.length)];}
  const m=new Set(s.moegl);s.moegl.forEach(c=>nachbarn(c,s.bekannt).forEach(z=>m.add(z)));
  s.moegl=[...m];hoeren(s);
}

function bot(s,i,ctx){
  if(s.rest==null)return{a:'start',bonus:false};
  const von=s.pos[i],ziele=new Set(s.moegl),q=[[von,null]],gesehen=new Set([von]);
  let gut=[],tiefe=Infinity;const t=new Map([[von,0]]);
  while(q.length){const[c,erst]=q.shift();if(t.get(c)>tiefe)break;
    if(c!==von&&ziele.has(c)){tiefe=t.get(c);gut.push(erst);continue;}
    for(const d of ctx.misch(Object.keys(RICHT))){const z=nachbar(c,d);if(z<0||s.bekannt.includes(kante(c,z))||gesehen.has(z))continue;gesehen.add(z);t.set(z,t.get(c)+1);q.push([z,erst||d]);}}
  if(!gut.length)gut=Object.keys(RICHT).filter(d=>{const z=nachbar(von,d);return z>=0&&!s.bekannt.includes(kante(von,z));});
  return{a:'geh',d:gut[ctx.rnd(gut.length)]};
}

/* ---------- Anzeige ---------- */
const TXT={
  funde:W('Gefunden','Đã bắt được','تم العثور','Encontrado','Encontrado','Знайдено','Найдено','Bulundu'),
  zuege:W('Züge bis zum Morgen','Lượt đi còn lại đến sáng','الأدوار حتى الصباح','Turnos hasta la mañana','Jogadas até de manhã','Ходів до ранку','Ходов до утра','Sabaha kalan tur'),
  schritte:W('Schritte: {x}','Số bước: {x}','الخطوات: {x}','Pasos: {x}','Passos: {x}','Кроків: {x}','Шагов: {x}','Adım: {x}'),
  los:W('Zug starten: Fachfrage für 1 Schritt mehr','Bắt đầu lượt: trả lời đúng được thêm 1 bước','ابدأ الدور: سؤال لخطوة إضافية','Empezar turno: pregunta por 1 paso más','Começar a jogada: pergunta por mais 1 passo','Почати хід: запитання за ще 1 крок','Начать ход: вопрос за ещё 1 шаг','Tura başla: 1 fazla adım için soru'),
  h2:W('ganz nah','rất gần','قريب جدًا','muy cerca','muito perto','зовсім близько','совсем близко','çok yakın'),
  h1:W('in der Nähe','ở gần','قريب','cerca','perto','поруч','рядом','yakında'),
  h0:W('weit weg','ở xa','بعيد','lejos','longe','далеко','далеко','uzakta'),
  wand:W('Rums! Da steht ein Regal. Der Zug ist vorbei.','Bộp! Có một cái kệ. Hết lượt.','طاخ! هناك رف. انتهى الدور.','¡Pum! Hay una estantería. Fin del turno.','Pum! Há uma estante. A jogada acabou.','Бах! Тут стелаж. Хід закінчено.','Бах! Здесь стеллаж. Ход окончен.','Güm! Burada raf var. Tur bitti.'),
  gefangen:W('Erwischt! Aber da ist noch ein Langfinger.','Bắt được rồi! Nhưng vẫn còn một tên trộm vặt nữa.','أمسكتم به! لكن ما زال هناك لص آخر.','¡Pillado! Pero queda otro ladronzuelo.','Apanhado! Mas há mais um.','Спіймали! Але є ще один злодюжка.','Поймали! Но есть ещё один воришка.','Yakalandı! Ama bir hırsız daha var.'),
  sieg:W('Die Kasse ist sicher. Gute Nachtschicht!','Quầy thu ngân an toàn. Ca đêm tuyệt vời!','الصندوق في أمان. مناوبة ليلية رائعة!','La caja está a salvo. ¡Buen turno de noche!','A caixa está segura. Bom turno da noite!','Каса в безпеці. Чудова нічна зміна!','Касса в безопасности. Отличная ночная смена!','Kasa güvende. İyi gece vardiyası!'),
  morgen:W('Es ist Morgen. Der Langfinger war hier: ⭕','Trời sáng rồi. Tên trộm trốn ở đây: ⭕','طلع الصباح. كان اللص هنا: ⭕','Ya es de día. El ladronzuelo estaba aquí: ⭕','Já é de manhã. Ele estava aqui: ⭕','Настав ранок. Злодюжка був тут: ⭕','Наступило утро. Воришка был здесь: ⭕','Sabah oldu. Hırsız buradaydı: ⭕'),
};
const CSS=`.kh-info{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;font-weight:700}
.kh-brett{display:block;width:100%;max-width:480px;margin:8px auto;background:#19294f;border-radius:14px}
.kh-feld{fill:#24386b;stroke:#0e1a38;stroke-width:2}.kh-weg{fill:#3a5598;cursor:pointer}
.kh-msg{text-align:center;color:#ffd34d;font-weight:700;margin:6px 0}
.kh-pfeile{display:grid;grid-template-columns:repeat(3,64px);gap:6px;justify-content:center;margin:8px 0}
.kh-pfeile button{min-height:52px;font-size:24px;border:0;border-radius:12px;background:#ffd34d;color:#14264f;cursor:pointer}
.kh-pfeile button:disabled{opacity:.3;cursor:default}
.kh-hoer{list-style:none;padding:0;margin:8px 0;display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
.kh-hoer li{background:#19294f;border-radius:10px;padding:6px 10px;border:2px solid transparent}`;
function zeichne(el,s,api){
  if(!document.getElementById('kh-css')){const st=document.createElement('style');st.id='kh-css';st.textContent=CSS;document.head.appendChild(st);}
  const E=api.esc,i=s.am,darf=api.darf,kann=darf&&s.rest!=null,von=s.pos[i],xy=c=>[c%N*60,(c/N|0)*60];
  if(s.ev&&api.lokal.nr!==s.ev.nr){api.lokal.nr=s.ev.nr;
    if(s.ev.k==='wand')api.ton(130,.35);else if(s.ev.k==='gefangen'){api.ton(660,.2);setTimeout(()=>api.ton(990,.35),180);}else api.ton(330,.08);}
  const ziele={};if(kann)for(const d in RICHT){const z=nachbar(von,d);if(z>=0&&!s.bekannt.includes(kante(von,z)))ziele[d]=z;}
  let svg='';
  for(let c=0;c<FELDER;c++){const[x,y]=xy(c),d=Object.keys(ziele).find(k=>ziele[k]===c);
    svg+=`<rect class="kh-feld${d?' kh-weg':''}" x="${x}" y="${y}" width="60" height="60" rx="6" ${d?`data-d="${d}"`:''}/><text x="${x+30}" y="${y+40}" font-size="24" text-anchor="middle" opacity=".35" style="pointer-events:none">${WARE[(c*7+3)%WARE.length]}</text>`;}
  for(const k of s.bekannt){const[a,b]=k.split('-').map(Number),[x,y]=xy(b);
    svg+=b-a===N?`<path d="M${x+3} ${y}h54" stroke="#ffd34d" stroke-width="8" stroke-linecap="round"/>`:`<path d="M${x} ${y+3}v54" stroke="#ffd34d" stroke-width="8" stroke-linecap="round"/>`;}
  s.pos.forEach((p,k)=>{const[x,y]=xy(p),vor=s.pos.slice(0,k).filter(q=>q===p).length,dx=30+(s.pos.filter(q=>q===p).length>1?(vor%3-1)*16:0),dy=30+(vor>2?14:0);
    svg+=`<g style="pointer-events:none"><circle cx="${x+dx}" cy="${y+dy}" r="${k===i&&!api.ende?20:16}" fill="${FIGUREN[k][1]}" stroke="${k===i&&!api.ende?'#fff':'#0e1a38'}" stroke-width="4"/><text x="${x+dx}" y="${y+dy+8}" font-size="22" text-anchor="middle">${FIGUREN[k][0]}</text><text x="${x+dx+17}" y="${y+dy-9}" font-size="17" text-anchor="middle">${['','👂','❗'][s.hint[k]]}</text></g>`;});
  if(api.ende&&s.dieb>=0){const[x,y]=xy(s.dieb);svg+=`<circle cx="${x+30}" cy="${y+30}" r="26" fill="none" stroke="#ff5a4a" stroke-width="6"/><text x="${x+30}" y="${y+40}" font-size="30" text-anchor="middle">🥷</text>`;}
  const msg=api.ende?api.t(s.funde>=s.ziel?TXT.sieg:TXT.morgen):s.ev&&TXT[s.ev.k]?api.t(TXT[s.ev.k]):'';
  const pf=(d,z)=>`<button data-d="${d}" ${ziele[d]===undefined?'disabled':''} aria-label="${d}">${z}</button>`;
  el.innerHTML=`<div class="kh-info"><span>🥷 ${E(api.t(TXT.funde))}: ${s.funde}/${s.ziel}</span><span>🌙 ${E(api.t(TXT.zuege))}: ${s.zuege}</span></div>
   <svg class="kh-brett" viewBox="-6 -6 372 372" dir="ltr">${svg}</svg>
   ${msg?`<p class="kh-msg" aria-live="polite">${E(msg)}</p>`:''}
   ${darf&&s.rest==null?`<button class="kiBtn" id="kh-los">❓ ${E(api.t(TXT.los))}</button>`:''}
   ${kann?`<p class="kh-msg">👣 ${E(api.t(TXT.schritte,{x:s.rest}))}</p><div class="kh-pfeile" dir="ltr"><span></span>${pf('n','⬆️')}<span></span>${pf('w','⬅️')}${pf('s','⬇️')}${pf('o','➡️')}</div>`:''}
   <ul class="kh-hoer">${s.pos.map((_,k)=>`<li style="${k===i&&!api.ende?'border-color:#ffd34d':''}">${FIGUREN[k][0]} ${E(api.spieler[k]?api.spieler[k].name:'')}: ${['🤫','👂','❗'][s.hint[k]]} ${E(api.t(TXT['h'+s.hint[k]]))}</li>`).join('')}</ul>`;
  el.querySelectorAll('[data-d]').forEach(b=>b.addEventListener('click',()=>{if(kann)api.send({a:'geh',d:b.dataset.d});}));
  const los=el.querySelector('#kh-los');if(los)los.onclick=()=>api.frage(ok=>api.send({a:'start',bonus:ok===true}));
}

Kiste.spiel({
  icon:'🔦',
  name:W('Nachts im Kaufhaus','Đêm ở trung tâm mua sắm','ليلة في المتجر الكبير','Noche en los grandes almacenes','Noite no armazém','Ніч в універмазі','Ночь в универмаге','Mağazada gece'),
  kurz:W('Alle zusammen: Findet den Langfinger, bevor der Morgen kommt. Die Regale seht ihr erst, wenn ihr dagegenlauft.',
    'Cả đội cùng chơi: tìm tên trộm vặt trước khi trời sáng. Kệ hàng chỉ hiện ra khi bạn đụng vào.',
    'العبوا معًا: اعثروا على اللص قبل الصباح. لا ترون الرفوف إلا عندما تصطدمون بها.',
    'Todos juntos: encontrad al ladronzuelo antes de que amanezca. Las estanterías solo se ven al chocar.',
    'Todos juntos: encontrem o ladrãozinho antes da manhã. Só veem as estantes quando chocam nelas.',
    'Разом: знайдіть злодюжку до ранку. Стелажі видно лише тоді, коли в них врізатися.',
    'Все вместе: найдите воришку до утра. Стеллажи видно только тогда, когда в них врезаться.',
    'Hep birlikte: sabah olmadan hırsızı bulun. Rafları ancak çarpınca görürsünüz.'),
  regeln:W(
    '<li>Ihr spielt zusammen. Alle gewinnen oder verlieren.</li><li>Wer dran ist, geht 2 Schritte: Pfeil oder Nachbarfeld antippen.</li><li>Mit Fachfrage: richtig = 3 Schritte.</li><li>Unsichtbare Regale: Läufst du dagegen, ist dein Zug vorbei. Das Regal bleibt sichtbar.</li><li>Hört genau: ❗ ganz nah (1 Feld oder weniger), 👂 in der Nähe (2–3 Felder), 🤫 weit weg.</li><li>Betrittst du sein Feld, ist er erwischt. Er schleicht nach jedem Zug vielleicht weiter.</li>',
    '<li>Cả đội chơi chung. Cùng thắng hoặc cùng thua.</li><li>Đến lượt, bạn đi 2 bước: chạm mũi tên hoặc ô bên cạnh.</li><li>Có câu hỏi chuyên môn: trả lời đúng = 3 bước.</li><li>Kệ vô hình: đụng vào là hết lượt. Kệ đó sẽ hiện ra.</li><li>Lắng nghe: ❗ rất gần (cách tối đa 1 ô), 👂 ở gần (2–3 ô), 🤫 ở xa.</li><li>Bước vào ô của hắn là bắt được. Sau mỗi lượt hắn có thể lẻn đi.</li>',
    '<li>تلعبون معًا. تفوزون جميعًا أو تخسرون جميعًا.</li><li>صاحب الدور يمشي خطوتين: اضغط على سهم أو على مربع مجاور.</li><li>مع سؤال التخصص: إجابة صحيحة = 3 خطوات.</li><li>رفوف غير مرئية: إذا اصطدمت برف انتهى دورك، ويبقى الرف ظاهرًا.</li><li>أنصتوا: ❗ قريب جدًا (مربع أو أقل)، 👂 قريب (2–3 مربعات)، 🤫 بعيد.</li><li>إذا دخلت مربعه أمسكت به. قد يتسلل إلى مكان آخر بعد كل دور.</li>',
    '<li>Jugáis juntos. Todos ganan o todos pierden.</li><li>En tu turno das 2 pasos: toca una flecha o una casilla vecina.</li><li>Con pregunta: acierto = 3 pasos.</li><li>Estanterías invisibles: si chocas, termina tu turno. La estantería queda visible.</li><li>Escuchad: ❗ muy cerca (1 casilla o menos), 👂 cerca (2–3 casillas), 🤫 lejos.</li><li>Si entras en su casilla, lo pillas. Después de cada turno puede moverse.</li>',
    '<li>Jogam juntos. Todos ganham ou todos perdem.</li><li>Na tua vez dás 2 passos: toca numa seta ou numa casa ao lado.</li><li>Com pergunta: resposta certa = 3 passos.</li><li>Estantes invisíveis: se chocares, a jogada acaba. A estante fica visível.</li><li>Ouçam: ❗ muito perto (1 casa ou menos), 👂 perto (2–3 casas), 🤫 longe.</li><li>Se entrares na casa dele, está apanhado. Depois de cada jogada ele pode mudar de sítio.</li>',
    '<li>Ви граєте разом. Всі виграють або програють.</li><li>Хто ходить, робить 2 кроки: натисни стрілку або сусідню клітинку.</li><li>Із запитанням: правильно = 3 кроки.</li><li>Невидимі стелажі: врізався – хід закінчено. Стелаж стає видимим.</li><li>Слухайте: ❗ зовсім близько (до 1 клітинки), 👂 поруч (2–3 клітинки), 🤫 далеко.</li><li>Зайшов на його клітинку – спіймав. Після кожного ходу він може перебігти.</li>',
    '<li>Вы играете вместе. Все выигрывают или проигрывают.</li><li>Кто ходит, делает 2 шага: нажми стрелку или соседнюю клетку.</li><li>С вопросом: правильно = 3 шага.</li><li>Невидимые стеллажи: врезался – ход окончен. Стеллаж становится виден.</li><li>Слушайте: ❗ совсем близко (до 1 клетки), 👂 рядом (2–3 клетки), 🤫 далеко.</li><li>Зашёл на его клетку – поймал. После каждого хода он может перебежать.</li>',
    '<li>Birlikte oynarsınız. Herkes kazanır ya da kaybeder.</li><li>Sırası gelen 2 adım atar: oka veya yandaki kareye dokun.</li><li>Sorulu oyunda: doğru cevap = 3 adım.</li><li>Görünmez raflar: çarparsan turun biter. Raf görünür kalır.</li><li>Dinleyin: ❗ çok yakın (en fazla 1 kare), 👂 yakında (2–3 kare), 🤫 uzakta.</li><li>Onun karesine girersen yakalarsın. Her turdan sonra yer değiştirebilir.</li>'),
  min:1,max:6,geheim:false,botPause:900,
  start(n,ctx){
    const ecken=ctx.misch([0,N-1,FELDER-N,FELDER-1,2,FELDER-3]);
    const s={klasse:!!ctx.klasse,pos:ecken.slice(0,n),am:0,rest:ctx.klasse?null:2,waende:waende(ctx),bekannt:[],funde:0,ziel:ZIEL[n-1],zuege:ZUEGE[n-1],ev:null,dieb:0,moegl:[],hint:[]};
    verstecke(s,ctx);return s;
  },
  dran(s){return[s.am];},
  zug(s,i,a,ctx){
    if(!a||i!==s.am||s.funde>=s.ziel||s.zuege<=0)return false;
    if(a.a==='start'){if(s.rest!=null)return false;s.rest=a.bonus===true?3:2;s.ev=null;return true;}
    if(a.a!=='geh'||s.rest==null)return false;
    const von=s.pos[i],z=nachbar(von,a.d);
    if(z<0||s.bekannt.includes(kante(von,z)))return false;
    if(s.waende.includes(kante(von,z))){s.bekannt.push(kante(von,z));ereignis(s,'wand',i);zugEnde(s,ctx);return true;}
    s.pos[i]=z;s.rest--;
    if(z===s.dieb){
      s.funde++;ereignis(s,'gefangen',i);
      if(s.funde>=s.ziel)return true;
      verstecke(s,ctx);zugEnde(s,ctx);return true;
    }
    ereignis(s,'schritt',i);hoeren(s);
    if(s.rest<=0)zugEnde(s,ctx);
    return true;
  },
  sicht(s){
    const aus=s.funde>=s.ziel||s.zuege<=0,v=Object.assign({},s);
    if(!aus){v.dieb=-1;v.waende=[];}
    return v;
  },
  bot,
  ende(s){return s.funde>=s.ziel?{coop:true,gewonnen:true}:s.zuege<=0?{coop:true,gewonnen:false}:null;},
  zeichne
});
})();
