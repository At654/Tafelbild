/* Möwenmarkt-Domino: Jede Person baut ihren Markt aus Zweier-Kärtchen. Passende Nachbarn bringen Möwennester. */
(function(){
"use strict";
const W=Kiste.W;
const N=5,RUNDEN=8,ANGEBOT=4,START=12,DIR=[[0,1],[1,0],[0,-1],[-1,0]];
const ART=[
 ['🍎','#8a2f3c',W('Obst','Trái cây','فواكه','Fruta','Fruta','Фрукти','Фрукты','Meyve')],
 ['🥖','#8a5a1e',W('Backwaren','Bánh','مخبوزات','Panadería','Padaria','Випічка','Выпечка','Fırın')],
 ['🧃','#1f6a4a',W('Getränke','Đồ uống','مشروبات','Bebidas','Bebidas','Напої','Напитки','İçecek')],
 ['🧀','#7d6a00',W('Molkerei','Đồ sữa','ألبان','Lácteos','Laticínios','Молочне','Молочное','Süt ürünü')],
 ['🐟','#1d5788',W('Fisch','Cá','أسماك','Pescado','Peixe','Риба','Рыба','Balık')]
];
const HAFEN=W('Hafen','Cảng','الميناء','Puerto','Porto','Порт','Порт','Liman');
const T={
 runde:W('Runde {r} von {n}','Vòng {r}/{n}','الجولة {r} من {n}','Ronda {r} de {n}','Ronda {r} de {n}','Раунд {r} з {n}','Раунд {r} из {n}','Tur {r}/{n}'),
 waehle:W('1. Kärtchen wählen  2. drehen  3. gelbes Feld antippen','1. Chọn thẻ  2. xoay  3. chạm ô vàng','1. اختر بطاقة  2. أدرها  3. المس مربعاً أصفر','1. Elige  2. gira  3. toca una casilla amarilla','1. Escolhe  2. roda  3. toca numa casa amarela','1. Обери картку  2. поверни  3. торкнись жовтого поля','1. Выбери карточку  2. поверни  3. нажми жёлтое поле','1. Kart seç  2. çevir  3. sarı kareye dokun'),
 drehen:W('Drehen','Xoay','تدوير','Girar','Rodar','Повернути','Повернуть','Çevir'),
 nichts:W('Nichts passt. Kärtchen weglegen','Không đặt được. Bỏ thẻ','لا شيء يناسب. ضع البطاقة جانباً','Nada encaja. Descartar','Nada encaixa. Pôr de lado','Нічого не підходить. Відкласти','Ничего не подходит. Отложить','Uymuyor. Kartı bırak'),
 kueken:W('Küken','Chim non','فراخ','Polluelos','Pintos','Пташенята','Птенцы','Yavru'),
 federn:W('Federn','Lông vũ','ريش','Plumas','Penas','Пір’їни','Перья','Tüy'),
 gebiet:W('Größtes Gebiet','Vùng lớn nhất','أكبر منطقة','Zona más grande','Maior zona','Найбільша зона','Самая большая зона','En büyük bölge'),
 punkte:W('Punkte','Điểm','نقاط','Puntos','Pontos','Бали','Очки','Puan'),
 schluepf:W('{n}: Nester {k}, geschlüpfte Küken {c}','{n}: {k} tổ, {c} chim non nở','{n}: الأعشاش {k}، الفراخ {c}','{n}: {k} nidos, {c} polluelos','{n}: {k} ninhos, {c} pintos','{n}: гнізд {k}, пташенят {c}','{n}: гнёзд {k}, птенцов {c}','{n}: {k} yuva, {c} yavru'),
 ergebnis:W('{p} Punkte','{p} điểm','{p} نقطة','{p} puntos','{p} pontos','{p} балів','{p} очков','{p} puan')
};
const neben=i=>DIR.map(d=>{const r=Math.floor(i/N)+d[0],c=i%N+d[1];return r>=0&&r<N&&c>=0&&c<N?r*N+c:-1;}).filter(j=>j>=0);
function zweites(i,d){const r=Math.floor(i/N)+DIR[d][0],c=i%N+DIR[d][1];return r>=0&&r<N&&c>=0&&c<N?r*N+c:-1;}
/* Passende Kanten; null = Zug nicht erlaubt. Der Hafen passt zu allem, bringt aber kein Nest. */
function pruefe(b,k,i,d){
 if(!Number.isInteger(i)||i<0||i>=N*N||![0,1,2,3].includes(d))return null;
 const j=zweites(i,d);if(j<0||b[i]!==null||b[j]!==null)return null;
 let hafen=false;const nester=[];
 [[i,k[0],j],[j,k[1],i]].forEach(([p,a,q])=>neben(p).forEach(x=>{if(x===q)return;if(b[x]===-1)hafen=true;else if(b[x]===a)nester.push([p,x]);}));
 return hafen||nester.length?{j,nester}:null;
}
function alle(s,i){const a=[];s.offen.forEach((k,n)=>{for(let z=0;z<N*N;z++)for(let d=0;d<4;d++){const p=pruefe(s.p[i].b,k,z,d);if(p)a.push({k:n,i:z,d,n:p.nester.length});}});return a;}
function gebiet(b){const da=new Set();let max=0;for(let i=0;i<N*N;i++){if(da.has(i)||b[i]===null||b[i]<0)continue;const st=[i];da.add(i);let g=0;
 while(st.length){const x=st.pop();g++;neben(x).forEach(y=>{if(!da.has(y)&&b[y]===b[i]){da.add(y);st.push(y);}});}max=Math.max(max,g);}return max;}
const punkte=p=>p.kueken+p.federn+gebiet(p.b);
const dranI=s=>(s.runde+s.pos)%s.p.length;
const fertig=s=>s.runde>=RUNDEN;

const CSS=`.md-info{text-align:center;font-size:14px;margin:6px 0}
.md-angebot{display:flex;gap:6px;justify-content:center;flex-wrap:wrap}
.md-karte{display:flex;border:3px solid #4a5d8f;border-radius:10px;padding:2px;gap:2px;background:#19294f;cursor:pointer;min-height:48px}
.md-karte[aria-pressed=true]{border-color:#ffd34d;box-shadow:0 0 0 2px #ffd34d}
.md-karte:disabled{cursor:default}
.md-brett{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:3px;max-width:400px;margin:8px auto;position:relative}
.md-feld{aspect-ratio:1;border:2px solid transparent;border-radius:9px;background:#19294f;color:#fff;padding:0;display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative;overflow:hidden;font:700 10px system-ui,sans-serif;min-width:0}
.md-feld b,.md-halb b{font-size:24px;font-weight:400;line-height:1.1}
.md-feld span,.md-halb span{max-width:100%;text-align:center;line-height:1.05;overflow-wrap:anywhere}
.md-halb{width:54px;min-height:48px;border-radius:7px;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;font:700 9px system-ui,sans-serif}
.md-geht{border:2px dashed #ffd34d;background:#33406a;cursor:pointer}
.md-nest{position:absolute;top:1px;right:1px;width:17px;height:17px}
.md-knopf{display:block;margin:8px auto;min-height:44px;border:0;border-radius:10px;padding:8px 18px;background:#e8edfb;color:#14264f;font:800 16px system-ui,sans-serif;cursor:pointer}
.md-stand{width:100%;border-collapse:collapse;font-size:13px;margin-top:8px}.md-stand td,.md-stand th{padding:4px 2px;text-align:center;border-bottom:1px solid #4a5d8f}
.md-stand .md-ich{background:#19294f}
.md-andere{display:flex;gap:12px;flex-wrap:wrap;justify-content:center;margin-top:8px;font-size:12px;text-align:center}
.md-mini{display:grid;grid-template-columns:repeat(5,14px);gap:1px;margin:2px auto}.md-mini i{width:14px;height:14px;background:#19294f;border-radius:2px}`;
/* eigenes Nest mit Küken oder leerer Eierschale */
const nest=kueken=>`<svg class="md-nest" viewBox="0 0 20 20" aria-hidden="true">${kueken?'<circle cx="10" cy="9" r="6" fill="#ffd34d"/><circle cx="8" cy="8" r="1" fill="#14264f"/><circle cx="12" cy="8" r="1" fill="#14264f"/><path d="M8.5 10h3L10 12.5z" fill="#e8741c"/>':'<path d="M5 12a5 7 0 0 1 10 0l-2.500-2-2.5 2-2.500-2z" fill="#eef"/>'}<path d="M2 12q8 9 16 0z" fill="#b07a3a" stroke="#fff" stroke-width=".7"/></svg>`;

Kiste.spiel({
 stufen:true,
 icon:'🐣',
 name:W('Möwenmarkt-Domino','Domino Chợ Hải Âu','دومينو سوق النورس','Dominó del mercado de gaviotas','Dominó do mercado das gaivotas','Доміно чайчиного ринку','Домино чаячьего рынка','Martı Pazarı Dominosu'),
 kurz:W('Baue deinen eigenen Markt. Gleiche Waren nebeneinander bringen Möwennester.','Xây chợ của riêng bạn. Hàng giống nhau nằm cạnh nhau sẽ có tổ hải âu.','ابنِ سوقك. البضائع المتشابهة المتجاورة تعطيك أعشاش نورس.','Construye tu mercado. Productos iguales juntos dan nidos de gaviota.','Constrói o teu mercado. Produtos iguais lado a lado dão ninhos de gaivota.','Збудуй свій ринок. Однакові товари поруч дають чайчині гнізда.','Построй свой рынок. Одинаковые товары рядом дают чаячьи гнёзда.','Kendi pazarını kur. Yan yana aynı ürünler martı yuvası getirir.'),
 regeln:W(
  '<li>Du startest beim Hafen 🏠 in der Mitte.</li><li>Nimm ein Kärtchen mit zwei Feldern und lege es an.</li><li>Eine Seite muss zur gleichen Ware oder zum Hafen passen.</li><li>Jede gleiche Nachbarschaft gibt ein Möwennest. Aus manchen Nestern schlüpft ein Küken: 1 Punkt.</li><li>Richtige Fachfrage: 1 Feder = 1 Punkt.</li><li>Am Ende zählt auch dein größtes Gebiet: 1 Punkt pro Feld.</li><li>Nach 8 Runden gewinnt, wer die meisten Punkte hat.</li>',
  '<li>Bạn bắt đầu từ cảng 🏠 ở giữa.</li><li>Lấy một thẻ hai ô và đặt cạnh.</li><li>Một cạnh phải khớp cùng loại hàng hoặc cảng.</li><li>Mỗi cạnh cùng loại cho một tổ hải âu. Có tổ nở chim non: 1 điểm.</li><li>Trả lời đúng câu hỏi: 1 lông vũ = 1 điểm.</li><li>Cuối trò chơi tính cả vùng lớn nhất: mỗi ô 1 điểm.</li><li>Sau 8 vòng, ai nhiều điểm nhất thắng.</li>',
  '<li>تبدأ من الميناء 🏠 في الوسط.</li><li>خذ بطاقة بمربعين وضعها بجانب غيرها.</li><li>يجب أن يلامس أحد الأطراف نفس البضاعة أو الميناء.</li><li>كل تجاور متشابه يعطي عش نورس. من بعض الأعشاش يخرج فرخ: نقطة.</li><li>إجابة صحيحة: ريشة = نقطة.</li><li>في النهاية تُحسب أيضاً أكبر منطقة: نقطة لكل مربع.</li><li>بعد 8 جولات يفوز صاحب أكثر النقاط.</li>',
  '<li>Empiezas en el puerto 🏠 en el centro.</li><li>Toma una ficha de dos casillas y colócala.</li><li>Un lado debe coincidir con el mismo producto o con el puerto.</li><li>Cada vecino igual da un nido. De algunos nidos sale un polluelo: 1 punto.</li><li>Respuesta correcta: 1 pluma = 1 punto.</li><li>Al final cuenta tu zona más grande: 1 punto por casilla.</li><li>Tras 8 rondas gana quien tenga más puntos.</li>',
  '<li>Começas no porto 🏠 no centro.</li><li>Pega numa peça de duas casas e coloca-a.</li><li>Um lado tem de combinar com o mesmo produto ou com o porto.</li><li>Cada vizinho igual dá um ninho. De alguns ninhos nasce um pinto: 1 ponto.</li><li>Resposta certa: 1 pena = 1 ponto.</li><li>No fim conta a tua maior zona: 1 ponto por casa.</li><li>Após 8 rondas ganha quem tiver mais pontos.</li>',
  '<li>Ти починаєш від порту 🏠 у центрі.</li><li>Візьми картку з двох полів і приклади її.</li><li>Одна сторона має збігатися з тим самим товаром або портом.</li><li>Кожне однакове сусідство дає гніздо. З деяких гнізд вилуплюється пташеня: 1 бал.</li><li>Правильна відповідь: 1 пір’їна = 1 бал.</li><li>Наприкінці рахується найбільша зона: 1 бал за поле.</li><li>Після 8 раундів перемагає той, у кого найбільше балів.</li>',
  '<li>Ты начинаешь от порта 🏠 в центре.</li><li>Возьми карточку из двух полей и приложи её.</li><li>Одна сторона должна совпадать с тем же товаром или портом.</li><li>Каждое одинаковое соседство даёт гнездо. Из некоторых вылупляется птенец: 1 очко.</li><li>Правильный ответ: 1 перо = 1 очко.</li><li>В конце считается самая большая зона: 1 очко за поле.</li><li>После 8 раундов побеждает тот, у кого больше очков.</li>',
  '<li>Ortadaki limandan 🏠 başlarsın.</li><li>İki kareli bir kart al ve yanına koy.</li><li>Bir kenar aynı ürüne veya limana denk gelmeli.</li><li>Her aynı komşuluk bir yuva verir. Bazı yuvalardan yavru çıkar: 1 puan.</li><li>Doğru cevap: 1 tüy = 1 puan.</li><li>Sonda en büyük bölgen de sayılır: kare başına 1 puan.</li><li>8 turdan sonra en çok puanı olan kazanır.</li>'),
 min:1,max:4,geheim:false,botPause:1300,
 start(n,ctx){
  const karte=()=>[ctx.rnd(ART.length),ctx.rnd(ART.length)];
  return {runde:0,pos:0,offen:Array.from({length:ANGEBOT},karte),
   stapel:Array.from({length:n*RUNDEN},karte),letzter:null,
   p:Array.from({length:n},()=>({b:Array.from({length:N*N},(_,i)=>i===START?-1:null),kueken:0,federn:0,nester:{}}))};
 },
 dran(s){return fertig(s)?[]:[dranI(s)];},
 zug(s,i,a,ctx){
  if(!a||typeof a!=='object'||fertig(s)||i!==dranI(s))return false;
  const p=s.p[i];
  if(a.weg===true){
   if(alle(s,i).length||!Number.isInteger(a.k)||!s.offen[a.k])return false;
   s.letzter=null;
  }else{
   if(!Number.isInteger(a.k)||!s.offen[a.k])return false;
   const k=s.offen[a.k],r=pruefe(p.b,k,a.i,a.d);if(!r)return false;
   p.b[a.i]=k[0];p.b[r.j]=k[1];
   let c=0;r.nester.forEach(([feld])=>{const k2=ctx.rnd(3)>0;if(k2){p.kueken++;c++;}(p.nester[feld]=p.nester[feld]||[]).push(k2?1:0);});
   if(a.bonus===true)p.federn++;
   s.letzter={i,k:r.nester.length,c};
  }
  if(s.stapel.length)s.offen[a.k]=s.stapel.pop();else s.offen.splice(a.k,1);
  if(++s.pos>=s.p.length){s.pos=0;s.runde++;}
 },
 sicht(s){return Object.assign({},s,{stapel:[]});},
 bot(s,i,ctx){
  const L=alle(s,i);if(!L.length)return {weg:true,k:0};
  if(ctx.anfaenger&&ctx.rnd(10)<7){const z=L[ctx.rnd(L.length)];return {k:z.k,i:z.i,d:z.d};}
  let best=null,w=-1;
  L.forEach(z=>{const b=s.p[i].b.slice(),k=s.offen[z.k];b[z.i]=k[0];b[zweites(z.i,z.d)]=k[1];
   let v=z.n*3+gebiet(b)*2+ctx.rnd(100)/40;
   /* Profi: hält den Markt offen – wie viele Sorten passen danach noch an freie Felder? */
   if(ctx.profi){let frei=0;b.forEach((a,f)=>{if(a!==null)return;const um=neben(f);if(um.some(x=>b[x]===null))frei+=new Set(um.map(x=>b[x]).filter(x=>x!==null)).size;});
    v=z.n*4+gebiet(b)*3+frei*.5+ctx.rnd(100)/400;}if(v>w){w=v;best=z;}});
  return {k:best.k,i:best.i,d:best.d};
 },
 ende(s){
  if(!fertig(s))return null;
  const P=s.p.map(punkte),max=Math.max(...P);
  return {sieger:P.map((v,i)=>v===max?i:-1).filter(i=>i>=0),text:T.ergebnis,vars:{p:max}};
 },
 zeichne(el,s,api){
  if(!document.getElementById('md-css')){const st=document.createElement('style');st.id='md-css';st.textContent=CSS;document.head.appendChild(st);}
  const t=api.t,esc=api.esc,L=api.lokal;
  const wer=api.ich>=0?api.ich:(api.ende?0:dranI(s));
  const p=s.p[wer],name=i=>esc(api.spieler[i]?api.spieler[i].name:'');
  const stand=s.runde*s.p.length+s.pos;
  if(L.stand!==stand){L.stand=stand;L.k=0;}
  if(L.d===undefined)L.d=0;
  const k=s.offen[L.k]||s.offen[0];
  const halb=a=>`<span class="md-halb" style="background:${ART[a][1]}"><b>${ART[a][0]}</b><span>${esc(t(ART[a][2]))}</span></span>`;
  const geht=api.darf&&s.offen.some((_,n)=>{for(let z=0;z<N*N;z++)for(let d=0;d<4;d++)if(pruefe(p.b,s.offen[n],z,d))return true;return false;});
  /* Vorschau-Richtung: 0 rechts, 1 unten, 2 links, 3 oben – zweite Hälfte liegt dort */
  const flex=['row','column','row-reverse','column-reverse'][L.d];
  const felder=p.b.map((a,i)=>{
   const ok=api.darf&&k&&!!pruefe(p.b,k,i,L.d);
   const inhalt=a===-1?`<b>🏠</b><span>${esc(t(HAFEN))}</span>`:a===null?'':`<b>${ART[a][0]}</b><span>${esc(t(ART[a][2]))}</span>`;
   const n=(p.nester[i]||[]);
   return `<button class="md-feld${ok?' md-geht':''}" data-i="${i}" ${ok?'':'tabindex="-1"'} style="${a!==null&&a>=0?'background:'+ART[a][1]:''}" aria-label="${a===null?(Math.floor(i/N)+1)+'/'+(i%N+1):esc(t(a<0?HAFEN:ART[a][2]))}">${inhalt}${n.length?nest(n.includes(1)):''}</button>`;}).join('');
  const angebot=s.offen.map((c,n)=>`<button class="md-karte" data-k="${n}" style="flex-direction:${flex}" aria-pressed="${api.darf&&n===L.k}" ${api.darf?'':'disabled'}>${halb(c[0])}${halb(c[1])}</button>`).join('');
  const andere=s.p.map((q,i)=>i===wer?'':`<div>${name(i)}<div class="md-mini" dir="ltr">${q.b.map(a=>`<i style="${a===null?'':'background:'+(a<0?'#ffd34d':ART[a][1])}"></i>`).join('')}</div></div>`).join('');
  el.innerHTML=`<p class="md-info">${api.ende?'':esc(t(T.runde,{r:s.runde+1,n:RUNDEN}))}${s.letzter?'<br>🪺 '+esc(t(T.schluepf,{n:api.spieler[s.letzter.i].name,k:s.letzter.k,c:s.letzter.c})):''}</p>
   ${api.ende?'':`<div class="md-angebot" dir="ltr">${angebot}</div>`}
   ${api.darf?(geht?`<button class="md-knopf" data-dreh>↻ ${esc(t(T.drehen))}</button><p class="md-info">${esc(t(T.waehle))}</p>`:`<button class="md-knopf" data-weg>${esc(t(T.nichts))}</button>`):''}
   <p class="md-info"><b>${name(wer)}</b></p><div class="md-brett" dir="ltr">${felder}</div>
   <table class="md-stand"><tr><th></th><th>🐣<br>${esc(t(T.kueken))}</th><th>🪶<br>${esc(t(T.federn))}</th><th>🗺️<br>${esc(t(T.gebiet))}</th><th>⭐<br>${esc(t(T.punkte))}</th></tr>${s.p.map((q,i)=>`<tr class="${i===wer?'md-ich':''}"><td>${name(i)}</td><td>${q.kueken}</td><td>${q.federn}</td><td>${gebiet(q.b)}</td><td><b>${punkte(q)}</b></td></tr>`).join('')}</table>
   <div class="md-andere">${andere}</div>`;
  if(!api.darf)return;
  el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{L.k=+b.dataset.k;api.neu();});
  const dreh=el.querySelector('[data-dreh]');if(dreh)dreh.onclick=()=>{L.d=(L.d+1)%4;api.neu();};
  const weg=el.querySelector('[data-weg]');if(weg)weg.onclick=()=>api.send({weg:true,k:L.k});
  el.querySelectorAll('.md-geht').forEach(b=>b.onclick=()=>{
   const a={k:L.k,i:+b.dataset.i,d:L.d};api.ton(600,.12);
   if(api.klasse)api.frage(ok=>api.send(Object.assign(a,{bonus:ok===true})));else api.send(a);});
 }
});
})();
