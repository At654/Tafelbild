/* Strandgut: geheimes Motiv mit Fundstücken nachlegen, die anderen raten die Nummer.
   Inhalte (window.INHALT.motive = [{w:'Wort' | [8 Sprachen], b:'SVG-Innenleben 100×100'}]) kommen aus strandgut_klasse.js / strandgut_privat.js. */
(function(){
"use strict";
const M=window.INHALT.motive,TYPEN=['raster','holz','schnur'];
const FARBEN=['#d9483b','#2f7fd1','#f2c230','#2f9e5b','#33333d'],LAENGE=[20,36,58];
const MAXSTEIN=9,MAXHOLZ=8,MAXPUNKT=80,MAXKIESEL=3,GNADE=7000;

/* Texte: de, es, pt, ru, vi, ar, tr, uk (maschinennah, bitte gegenlesen) */
const X={
raster:['Muschelraster','Cuadrícula de conchas','Grelha de conchas','Сетка из ракушек','Lưới vỏ sò','شبكة الأصداف','Deniz kabuğu ızgarası','Сітка з мушель'],
holz:['Treibholz','Madera de playa','Madeira da praia','Плавник (палочки)','Gỗ trôi dạt','أعواد خشب','Sahil dalları','Палички з берега'],
schnur:['Schnur und Kiesel','Cuerda y piedras','Corda e pedrinhas','Верёвка и камешки','Dây và sỏi','حبل وحصى','İp ve çakıl','Мотузка та камінці'],
raster_h:['Farbe wählen, dann Felder antippen. Höchstens 9 Muscheln.','Elige un color y toca las casillas. Máximo 9 conchas.','Escolhe uma cor e toca nas casas. No máximo 9 conchas.','Выбери цвет и нажимай на клетки. Не больше 9 ракушек.','Chọn màu rồi chạm vào ô. Tối đa 9 vỏ sò.','اختر لونًا ثم المس الخانات. 9 أصداف على الأكثر.','Bir renk seç, karelere dokun. En fazla 9 kabuk.','Обери колір і торкайся клітинок. Не більше 9 мушель.'],
holz_h:['Stöckchen dazulegen, ziehen und drehen. Höchstens 8.','Añade palitos, muévelos y gíralos. Máximo 8.','Junta paus, move-os e roda-os. No máximo 8.','Добавляй палочки, двигай и поворачивай. Не больше 8.','Thêm que, kéo và xoay. Tối đa 8 que.','أضف الأعواد واسحبها ودوّرها. 8 على الأكثر.','Dal ekle, sürükle ve döndür. En fazla 8.','Додавай палички, рухай і обертай. Не більше 8.'],
schnur_h:['Mit dem Finger eine Linie ziehen. Dazu bis zu 3 Kiesel legen.','Dibuja una línea con el dedo. Pon hasta 3 piedras.','Desenha uma linha com o dedo. Põe até 3 pedrinhas.','Проведи пальцем одну линию. Положи до 3 камешков.','Dùng ngón tay kéo một đường. Đặt tối đa 3 viên sỏi.','ارسم خطًا واحدًا بإصبعك. وضع حتى 3 حصيات.','Parmağınla bir çizgi çek. En fazla 3 çakıl koy.','Проведи пальцем одну лінію. Поклади до 3 камінців.'],
linie:['Schnur ziehen','Dibujar cuerda','Desenhar corda','Тянуть верёвку','Kéo dây','ارسم الحبل','İp çek','Тягнути мотузку'],
kiesel:['Kiesel legen','Poner piedra','Pôr pedrinha','Класть камешек','Đặt sỏi','ضع حصاة','Çakıl koy','Класти камінець'],
kurz:['kurz','corto','curto','короткая','ngắn','قصير','kısa','коротка'],
mittel:['mittel','mediano','médio','средняя','vừa','متوسط','orta','середня'],
lang:['lang','largo','comprido','длинная','dài','طويل','uzun','довга'],
drehen:['drehen','girar','rodar','повернуть','xoay','تدوير','döndür','повернути'],
loeschen:['löschen','borrar','apagar','удалить','xoá','حذف','sil','видалити'],
zurueck:['rückgängig','deshacer','anular','отменить','hoàn tác','تراجع','geri al','скасувати'],
fertig:['Fertig!','¡Listo!','Pronto!','Готово!','Xong!','انتهيت!','Hazır!','Готово!'],
aendern:['Noch ändern','Cambiar','Alterar','Изменить','Sửa lại','تعديل','Değiştir','Змінити'],
dein:['Dein geheimes Motiv','Tu motivo secreto','O teu motivo secreto','Твоя тайная картинка','Hình bí mật của bạn','صورتك السرية','Gizli resmin','Твій таємний малюнок'],
nachlegen:['Lege es nach. Zeig es niemandem!','Recréalo. ¡No lo enseñes!','Recria-o. Não mostres a ninguém!','Выложи её. Никому не показывай!','Hãy xếp lại. Đừng cho ai xem!','أعد تكوينها. لا تُرِها لأحد!','Onu diz. Kimseye gösterme!','Виклади його. Нікому не показуй!'],
alle:['Alle Motive','Todos los motivos','Todos os motivos','Все картинки','Tất cả hình','كل الصور','Tüm resimler','Усі малюнки'],
raten:['Welche Nummer ist das?','¿Qué número es?','Que número é?','Какой это номер?','Đây là số mấy?','ما هو الرقم؟','Bu kaç numara?','Який це номер?'],
senden:['Tipps abschicken','Enviar respuestas','Enviar palpites','Отправить ответы','Gửi đáp án','أرسل التخمينات','Tahminleri gönder','Надіслати відповіді'],
zeitaus:['Zeit ist um!','¡Se acabó el tiempo!','Acabou o tempo!','Время вышло!','Hết giờ!','انتهى الوقت!','Süre doldu!','Час вийшов!'],
ohne:['Ohne die Fehlenden weiter','Seguir sin los que faltan','Continuar sem os que faltam','Дальше без остальных','Tiếp tục không chờ','تابع بدون المتأخرين','Eksikler olmadan devam','Далі без відсутніх'],
auf:['Auflösung','Solución','Solução','Ответы','Đáp án','الحل','Çözüm','Відповіді'],
werk:['Gelegt','Creado','Criado','Выложено','Đã xếp','العمل','Yapılan','Викладено'],
motiv:['Motiv','Motivo','Motivo','Картинка','Hình','الصورة','Resim','Малюнок'],
erraten:['Richtig geraten:','Acertaron:','Acertaram:','Угадали:','Đoán đúng:','خمّنوا صح:','Doğru bilenler:','Вгадали:'],
keiner:['niemand','nadie','ninguém','никто','không ai','لا أحد','kimse','ніхто'],
punkte:['Punkte','Puntos','Pontos','Очки','Điểm','النقاط','Puan','Бали'],
weiter:['Nächste Runde','Siguiente ronda','Próxima ronda','Следующий раунд','Vòng tiếp','الجولة التالية','Sonraki tur','Наступний раунд'],
endstand:['Zum Endstand','Resultado final','Resultado final','Итоги','Kết quả cuối','النتيجة النهائية','Sonuç','Підсумок'],
sieg:['Gewonnen hat:','Ha ganado:','Ganhou:','Победитель:','Người thắng:','الفائز:','Kazanan:','Переможець:'],
runde:['Runde','Ronda','Ronda','Раунд','Vòng','جولة','Tur','Раунд'],
spaeter:['Du bist neu dabei. Gleich darfst du raten.','Eres nuevo. Pronto podrás adivinar.','Entraste agora. Já podes adivinhar.','Ты только пришёл. Скоро сможешь угадывать.','Bạn mới vào. Sắp được đoán rồi.','انضممت الآن. ستخمّن قريبًا.','Yeni katıldın. Birazdan tahmin edeceksin.','Ти щойно приєднався. Скоро вгадуватимеш.'],
nichts:['Für dich gibt es nichts zu raten.','No tienes nada que adivinar.','Não tens nada para adivinhar.','Тебе нечего угадывать.','Bạn không có gì để đoán.','لا يوجد ما تخمّنه.','Tahmin edeceğin bir şey yok.','Тобі нема що вгадувати.'],
warte:['Warte auf die anderen.','Espera a los demás.','Espera pelos outros.','Подожди остальных.','Hãy đợi những người khác.','انتظر الآخرين.','Diğerlerini bekle.','Зачекай на інших.']
};

/* ---------- Zeichnen ---------- */
const svgBild=(innen,klasse,label)=>`<svg class="${klasse}" viewBox="0 0 100 100" role="img" aria-label="${label}">${innen}</svg>`;
const motivSvg=i=>svgBild('<rect width="100" height="100" fill="#f3f8fb"/>'+(M[i]?M[i].b:''),'sg-motiv','Motiv');
const muschel=(x,y,f)=>`<g transform="translate(${x} ${y})"><path d="M-3.5 9 L-10 -1 Q-10 -10 0 -10 Q10 -10 10 -1 L3.5 9 Z" fill="${f}" stroke="#4a3a22" stroke-width="1" stroke-linejoin="round"/><path d="M0 8 V-8 M-1.5 8 L-6 -6 M1.5 8 L6 -6" stroke="#fff" stroke-width="1" opacity=".55" fill="none"/></g>`;
const kieselSvg=(x,y,i)=>`<g data-k="${i}"><ellipse cx="${x}" cy="${y}" rx="6.5" ry="5.5" fill="#7b8494" stroke="#2f3542" stroke-width="1.2"/><ellipse cx="${x-2}" cy="${y-2}" rx="2" ry="1.3" fill="#c6ccd6"/></g>`;
const zahl=v=>Math.max(0,Math.min(100,Math.round(Number(v)||0)));
/* Baut das Bild ausschließlich aus Zahlen auf – nie Fremd-SVG übernehmen. */
function werkInnen(typ,d,sel){
  let s='<rect width="100" height="100" fill="#efdcae"/>';
  if(typ==='raster'){
    for(let i=0;i<16;i++){const x=2+(i%4)*24,y=2+Math.floor(i/4)*24,f=+String(d||'')[i]||0;
      s+=`<rect data-z="${i}" x="${x}" y="${y}" width="23.2" height="23.2" rx="4" fill="#f8ebc8" stroke="#c9ac6e" stroke-width=".8"/>`;
      if(f>=1&&f<=5)s+=`${muschel(x+11.6,y+12,FARBEN[f-1])}`;}
  }else if(typ==='holz'){
    (Array.isArray(d)?d:[]).slice(0,MAXHOLZ).forEach((h,i)=>{
      const l=LAENGE[h[2]]||LAENGE[0],w=(Number(h[3])||0)*15;
      s+=`<g data-h="${i}" transform="translate(${zahl(h[0])} ${zahl(h[1])}) rotate(${w})">${i===sel?`<rect x="${-l/2-4}" y="-7" width="${l+8}" height="14" rx="7" fill="#ffd34d" stroke="#14264f" stroke-width=".8" stroke-dasharray="3 2"/>`:''}<path d="M${-l/2} 0 H${l/2}" stroke="#6d4523" stroke-width="6" stroke-linecap="round"/><path d="M${-l/2+2} -1 H${l/2-4} M${-l/6} 1.4 H${l/5}" stroke="#b98a58" stroke-width="1.1" stroke-linecap="round"/></g>`;});
  }else{
    const l=(d&&d.l)||[];let p='';
    for(let i=0;i+1<l.length;i+=2)p+=(i?' L':'M')+zahl(l[i])+' '+zahl(l[i+1]);
    if(p)s+=`<path d="${p}" fill="none" stroke="#8a4b2a" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/><path d="${p}" fill="none" stroke="#f0c48a" stroke-width="1" stroke-dasharray="2 2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
    ((d&&d.k)||[]).slice(0,MAXKIESEL).forEach((k,i)=>s+=kieselSvg(zahl(k[0]),zahl(k[1]),i));
  }
  return s;
}
const werkSvg=(typ,d)=>svgBild(werkInnen(TYPEN[typ],d,-1),'sg-werk','Werk');

/* ---------- Prüfen (Gastgeber) ---------- */
const ganz=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b;
function pruefe(typ,d){
  if(typ==='raster'){
    if(typeof d!=='string'||!/^[0-5]{16}$/.test(d))return null;
    const n=d.replace(/0/g,'').length;return n>=1&&n<=MAXSTEIN?d:null;
  }
  if(typ==='holz'){
    if(!Array.isArray(d)||!d.length||d.length>MAXHOLZ)return null;
    if(!d.every(h=>Array.isArray(h)&&h.length===4&&ganz(h[0],0,100)&&ganz(h[1],0,100)&&ganz(h[2],0,2)&&ganz(h[3],0,11)))return null;
    return d.map(h=>h.slice());
  }
  if(!d||!Array.isArray(d.l)||!Array.isArray(d.k))return null;
  const l=d.l,k=d.k;
  if(l.length>MAXPUNKT*2||l.length%2||l.length===2||!l.every(v=>ganz(v,0,100)))return null;
  if(k.length>MAXKIESEL||!k.every(p=>Array.isArray(p)&&p.length===2&&ganz(p[0],0,100)&&ganz(p[1],0,100)))return null;
  return l.length||k.length?{l:l.slice(),k:k.map(p=>p.slice())}:null;
}

/* ---------- Spielablauf (Gastgeber) ---------- */
const misch=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const phaseStart=(G,ph)=>{const s=G.s;s.phase=ph;s.dauer=ph==='aufl'?0:(+G.opt.zeit||0);s.bis=s.dauer?Date.now()+s.dauer*1000:0;s.zeitAus=false;};
function zuteilen(G,pid){
  const s=G.s,frei=[];for(let i=0;i<12;i++)if(!Object.values(s.ziel).includes(i))frei.push(i);
  s.ziel[pid]=frei[Math.floor(Math.random()*frei.length)];
  s.typ[pid]=(G.players.findIndex(p=>p.pid===pid)+G.runde-1)%3;
}
function neueRunde(G){
  const s=G.s;G.runde++;
  let frei=M.map((_,i)=>i).filter(i=>!s.benutzt.includes(i));
  if(frei.length<12){s.benutzt=[];frei=M.map((_,i)=>i);}
  s.motive=misch(frei).slice(0,12);s.benutzt=s.benutzt.concat(s.motive);
  s.ziel={};s.typ={};s.werk={};s.tipp={};s.gewinn={};
  G.players.forEach(p=>zuteilen(G,p.pid));
  phaseStart(G,'bauen');
}
const fremde=(s,pid)=>Object.keys(s.werk).filter(q=>q!==pid);
function aufloesen(G){
  const s=G.s;s.gewinn={};
  const plus=(pid,n)=>{const p=G.players.find(p=>p.pid===pid);if(p){p.punkte+=n;s.gewinn[pid]=(s.gewinn[pid]||0)+n;}};
  Object.keys(s.tipp).forEach(pid=>Object.keys(s.tipp[pid]).forEach(q=>{
    if(s.werk[q]!==undefined&&q!==pid&&s.tipp[pid][q]===s.ziel[q]+1){plus(pid,1);plus(q,1);}
  }));
  phaseStart(G,'aufl');
}
function zuRaten(G){if(Object.keys(G.s.werk).length){phaseStart(G,'raten');pruefeRaten(G);}else aufloesen(G);}
function pruefeBauen(G){if(G.players.every(p=>G.s.werk[p.pid]!==undefined))zuRaten(G);}
function pruefeRaten(G){const s=G.s;if(G.players.every(p=>s.tipp[p.pid]||!fremde(s,p.pid).length))aufloesen(G);}

/* Leichte Verschleierung: das eigene Gerät kann das Motiv lesen, auf einen Blick sieht man es nicht. */
const streu=t=>{let h=7;for(const c of t)h=(h*31+c.charCodeAt(0))%9973;return h;};
const verdeckt=(s,pid,z)=>(z+streu(pid+s.salt))%12;
const meins=(s,pid)=>s.g&&s.g[pid]!==undefined?((s.g[pid]-streu(pid+s.salt))%12+12)%12:null;

/* ---------- Editor: bleibt als DOM-Element erhalten, damit Neuzeichnen das Ziehen nicht abbricht ---------- */
let ED=null,CTX=null;
const leer=typ=>typ==='raster'?'0000000000000000':typ==='holz'?[]:{l:[],k:[]};
function editor(key,typ,c){
  const lokal=c.lokal;
  if(!lokal.entwurf||lokal.entwurf.key!==key){lokal.entwurf={key,d:leer(typ)};c.merke();}
  let d=lokal.entwurf.d,farbe=1,sel=-1,modus='linie',zug=null;const alt=[];
  const el=document.createElement('div');el.className='sg-editor';
  const T=CTX.T,k=(a,inhalt,extra)=>`<button type="button" data-a="${a}" ${extra||''}>${inhalt}</button>`;
  const oben=typ==='raster'?FARBEN.map((f,i)=>k('f'+(i+1),`<svg viewBox="-12 -12 24 24" width="30" height="30">${muschel(0,0,f)}</svg>`,`class="sg-farbe" aria-label="Farbe ${i+1}"`)).join('')
    :typ==='holz'?['kurz','mittel','lang'].map((n,i)=>k('h'+i,`<svg viewBox="-32 -6 64 12" width="56" height="11"><path d="M${-LAENGE[i]/2} 0 H${LAENGE[i]/2}" stroke="#c08a55" stroke-width="7" stroke-linecap="round"/></svg><br>+ ${T(X[n])}`)).join('')
    :k('linie','〰️ '+T(X.linie))+k('kiesel','🪨 '+T(X.kiesel));
  el.innerHTML=`<p class="sg-hilfe">${T(X[typ+'_h'])}</p><div class="reihe">${oben}</div><p class="sg-zahl" dir="ltr"></p><svg class="sg-pad" viewBox="0 0 100 100" aria-label="Legefläche"></svg><div class="reihe">${typ==='holz'?k('drehen','↻ '+T(X.drehen)):''}${k('weg','🗑 '+T(X.loeschen))}${k('undo','↶ '+T(X.zurueck))}</div><button type="button" class="gelb breit" data-a="fertig">${T(X.fertig)}</button>`;
  const pad=el.querySelector('.sg-pad'),anz=el.querySelector('.sg-zahl');
  const merken=vorher=>{alt.push(vorher);if(alt.length>40)alt.shift();};
  const sichern=()=>{lokal.entwurf={key,d};CTX.merke();};
  function mal(){
    pad.innerHTML=werkInnen(typ,d,sel);
    anz.textContent=typ==='raster'?`🐚 ${d.replace(/0/g,'').length} / ${MAXSTEIN}`:typ==='holz'?`🪵 ${d.length} / ${MAXHOLZ}`:`🪨 ${d.k.length} / ${MAXKIESEL}`;
    el.querySelectorAll('[data-a]').forEach(b=>{const a=b.dataset.a;
      b.classList.toggle('an',a===(typ==='raster'?'f'+farbe:modus));
      if(a[0]==='h')b.disabled=d.length>=MAXHOLZ;
      if(a==='drehen')b.disabled=sel<0;
      if(a==='undo')b.disabled=!alt.length;
      if(a==='fertig')b.disabled=!pruefe(typ,d);
    });
  }
  const punkt=e=>{const r=pad.getBoundingClientRect();return [zahl((e.clientX-r.left)/r.width*100),zahl((e.clientY-r.top)/r.height*100)];};
  /* Treffer selbst berechnen: die Figuren im Feld werden ständig neu gezeichnet und taugen nicht als Ziel. */
  const trefferKiesel=(x,y)=>{for(let i=d.k.length-1;i>=0;i--)if(Math.hypot(x-d.k[i][0],y-d.k[i][1])<=8)return i;return -1;};
  const abstand=(x,y,h)=>{const w=h[3]*Math.PI/12,cx=Math.cos(w),cy=Math.sin(w),t=Math.max(-LAENGE[h[2]]/2,Math.min(LAENGE[h[2]]/2,(x-h[0])*cx+(y-h[1])*cy));return Math.hypot(x-h[0]-t*cx,y-h[1]-t*cy);};
  const trefferHolz=(x,y)=>{if(d[sel]&&abstand(x,y,d[sel])<=7)return sel;let best=-1,min=7;d.forEach((h,i)=>{const a=abstand(x,y,h);if(a<=min){min=a;best=i;}});return best;};
  pad.addEventListener('pointerdown',e=>{
    if(!e.isPrimary)return;e.preventDefault();
    const [x,y]=punkt(e),vorher=JSON.stringify(d);
    if(typ==='raster'){
      const i=Math.min(3,Math.floor(x/25))+4*Math.min(3,Math.floor(y/25)),a=d.split('');
      if(a[i]===String(farbe))a[i]='0';else if(a[i]!=='0'||d.replace(/0/g,'').length<MAXSTEIN)a[i]=String(farbe);else return;
      merken(vorher);d=a.join('');sichern();
    }else if(typ==='holz'){
      const i=trefferHolz(x,y);
      if(i<0){sel=-1;mal();return;}
      sel=i;zug={art:'holz',dx:d[sel][0]-x,dy:d[sel][1]-y,vorher,neu:false};
    }else{
      const i=trefferKiesel(x,y);
      if(i>=0){zug={art:'kiesel',i,vorher,neu:false,x,y};}
      else if(modus==='kiesel'){if(d.k.length>=MAXKIESEL)return;merken(vorher);d.k.push([x,y]);zug={art:'kiesel',i:d.k.length-1,vorher,neu:true,x,y};sichern();}
      else zug={art:'linie',vorher,pts:[x,y],neu:false};
    }
    mal();
  });
  const bewegen=e=>{
    if(!zug||!e.isPrimary)return;const [x,y]=punkt(e);
    if(zug.art==='holz'){const h=d[sel],nx=zahl(x+zug.dx),ny=zahl(y+zug.dy);if(!h||(h[0]===nx&&h[1]===ny))return;h[0]=nx;h[1]=ny;zug.neu=true;}
    else if(zug.art==='kiesel'){if(!zug.gezogen&&Math.hypot(x-zug.x,y-zug.y)<3)return;zug.gezogen=true;d.k[zug.i]=[x,y];}
    else{const p=zug.pts,n=p.length;if(n>=MAXPUNKT*2||Math.hypot(x-p[n-2],y-p[n-1])<2.5)return;p.push(x,y);d.l=p;zug.neu=true;}
    mal();
  };
  const los=()=>{
    if(!zug)return;const z=zug;zug=null;
    if(z.art==='kiesel'){
      if(z.gezogen&&!z.neu)merken(z.vorher);
      else if(!z.gezogen&&!z.neu&&modus==='kiesel'){merken(z.vorher);d.k.splice(z.i,1);} /* Antippen nimmt den Kiesel weg */
    }else if(z.neu)merken(z.vorher);
    sichern();mal();
  };
  el.addEventListener('click',e=>{
    const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const a=b.dataset.a;
    if(/^f[1-5]$/.test(a))farbe=+a[1];
    else if(/^h[0-2]$/.test(a)){if(d.length>=MAXHOLZ)return;merken(JSON.stringify(d));const n=d.length;d.push([30+(n%3)*20,25+(Math.floor(n/3)*25),+a[1],0]);sel=n;}
    else if(a==='linie'||a==='kiesel')modus=a;
    else if(a==='drehen'){if(d[sel]){merken(JSON.stringify(d));d[sel][3]=(d[sel][3]+1)%12;}}
    else if(a==='weg'){
      if(typ==='holz'&&d[sel]){merken(JSON.stringify(d));d.splice(sel,1);sel=-1;}
      else{merken(JSON.stringify(d));d=leer(typ);sel=-1;}
    }else if(a==='undo'){if(alt.length){d=JSON.parse(alt.pop());sel=-1;}}
    else if(a==='fertig'){const w=pruefe(typ,d);if(w)CTX.tu({t:'werk',w});return;}
    sichern();mal();
  });
  mal();
  return {key,el,bewegen,los,werk:()=>pruefe(typ,d)};
}
window.addEventListener('pointermove',e=>{if(ED)ED.bewegen(e);});
window.addEventListener('pointerup',()=>{if(ED)ED.los();});
window.addEventListener('pointercancel',()=>{if(ED)ED.los();});

/* ---------- Ansichten ---------- */
const kennung=c=>`${c.G.partie||0}-${c.s.salt}-${c.G.runde}`;
const galerie=(c,opt)=>`<div class="sg-galerie">${c.s.motive.map((m,i)=>{
  const inhalt=`${motivSvg(m)}<b>${i+1}</b>`;
  if(!opt.wahl)return `<div class="sg-karte${i===opt.mein?' mein':''}">${inhalt}</div>`;
  return `<button type="button" class="sg-karte${i===opt.mein?' mein':''}${opt.gewaehlt===i+1?' gew':''}" data-n="${i+1}"${i===opt.mein?' disabled':''}>${inhalt}</button>`;
}).join('')}</div>`;
const kopf=c=>`<div class="kopf"><span><b dir="ltr">${c.G.runde} / ${c.opt.runden}</b> ${c.T(X.runde)}</span>${c.s.dauer&&c.s.phase!=='aufl'?'<b id="sgZeit" dir="ltr"></b>':''}</div>${c.s.zeitAus?`<div class="hinweis">⏰ ${c.T(X.zeitaus)}</div>`:''}`;
const chips=(c,fertig)=>`<p style="text-align:center">${c.G.players.map(p=>`<span class="chip">${fertig.includes(p.pid)?'✅':'⏳'} ${c.esc(p.name)}</span>`).join('')}</p>`;
const chefKnopf=(c,a,text,klasse)=>c.chef?`<button class="${klasse||''} breit" data-tu="${c.esc(JSON.stringify(a))}">${c.T(text)}</button>`:'';
const stand=c=>`<table>${c.G.players.slice().sort((a,b)=>b.punkte-a.punkte).map(p=>`<tr><td>${c.esc(p.name)}</td><td dir="ltr">${c.s.gewinn&&c.s.gewinn[p.pid]?`<small>+${c.s.gewinn[p.pid]}</small> `:''}<b>${p.punkte}</b></td></tr>`).join('')}</table>`;
function wort(c,i){
  const w=M[i]&&M[i].w;if(!w)return '';
  if(!Array.isArray(w))return `<p class="sg-wort"><b>${c.esc(w)}</b></p>`;
  if(!c.klasse)return `<p class="sg-wort"><b>${c.esc(w[0])}</b></p>`;
  const spr=['de','es','pt','ru','vi','ar','tr','uk'];
  return `<ul class="sg-wort">${w.map((x,j)=>`<li class="${j===0?'de':spr[j]===c.sprache?'du':''}"><small>${spr[j].toUpperCase()}</small> <span lang="${spr[j]}" dir="${j===5?'rtl':'ltr'}">${c.esc(x)}</span></li>`).join('')}</ul>`;
}
function bauen(c){
  const s=c.s,me=c.ich.pid,z=meins(s,me),fertig=s.fertig||[];
  if(z===null)return `${kopf(c)}<div class="hinweis warte">${c.T(X.spaeter)}</div>${galerie(c,{})}`;
  const ichFertig=fertig.includes(me);
  return `${kopf(c)}<div class="box sg-dein"><div class="sg-gross"><b>${z+1}</b>${motivSvg(s.motive[z])}</div><div><b>${c.T(X.dein)}</b><p>${c.T(X.nachlegen)}</p><p class="sg-art">🧺 ${c.T(X[TYPEN[s.typ[me]]])}</p></div></div>
  ${ichFertig?`<div class="box" style="text-align:center">${c.lokal.entwurf?werkSvg(s.typ[me],c.lokal.entwurf.d):''}<p class="hinweis warte">${c.T(X.warte)}</p>${s.zeitAus?'':`<button data-tu='{"t":"zurueck"}'>${c.T(X.aendern)}</button>`}</div>`:'<div id="sgPad"></div>'}
  ${chips(c,fertig)}${chefKnopf(c,{t:'weiter',von:'bauen'},X.ohne)}<h3>${c.T(X.alle)}</h3>${galerie(c,{mein:z})}`;
}
function tippStand(c){
  const k=kennung(c);
  if(!c.lokal.tipp||c.lokal.tipp.key!==k)c.lokal.tipp={key:k,z:{},w:null};
  return c.lokal.tipp;
}
function raten(c){
  const s=c.s,me=c.ich.pid,liste=c.G.players.filter(p=>p.pid!==me&&s.werk[p.pid]!==undefined),fertig=s.fertig||[];
  const unten=chips(c,c.G.players.map(p=>p.pid).filter(id=>fertig.includes(id)))+chefKnopf(c,{t:'weiter',von:'raten'},X.ohne);
  if(!liste.length||fertig.includes(me))return `${kopf(c)}<div class="hinweis warte">${c.T(liste.length?X.warte:X.nichts)}</div>${unten}${galerie(c,{mein:meins(s,me)})}`;
  const t=tippStand(c);
  const akt=liste.find(p=>p.pid===t.w)||liste.find(p=>!t.z[p.pid])||liste[0];t.w=akt.pid;
  const voll=liste.every(p=>t.z[p.pid]);
  return `${kopf(c)}<div class="reihe sg-reiter">${liste.map(p=>`<button type="button" data-w="${c.esc(p.pid)}" class="${p.pid===akt.pid?'an':''}">${c.esc(p.name)} <b>${t.z[p.pid]||'?'}</b></button>`).join('')}</div>
  <div class="sg-frage"><b>${c.T(X.raten)}</b>${werkSvg(s.typ[akt.pid],s.werk[akt.pid])}<small>${c.T(X[TYPEN[s.typ[akt.pid]]])}</small></div>
  ${galerie(c,{wahl:true,mein:meins(s,me),gewaehlt:t.z[akt.pid]})}
  <button class="gelb breit" id="sgSenden"${voll?'':' disabled'}>${c.T(X.senden)}</button>${unten}`;
}
function aufloesung(c){
  const s=c.s;
  return c.G.players.filter(p=>s.werk[p.pid]!==undefined).map(p=>{
    const z=s.ziel[p.pid],richtig=Object.keys(s.tipp).filter(q=>q!==p.pid&&s.tipp[q][p.pid]===z+1).map(q=>c.esc(c.name(q)));
    return `<div class="box sg-auf"><h3>${c.esc(p.name)}</h3><div class="sg-paar"><figure>${werkSvg(s.typ[p.pid],s.werk[p.pid])}<figcaption>${c.T(X.werk)}</figcaption></figure><figure><div class="sg-gross"><b>${z+1}</b>${motivSvg(s.motive[z])}</div><figcaption>${c.T(X.motiv)}</figcaption></figure></div>${wort(c,s.motive[z])}<div>✅ ${c.T(X.erraten)} <b>${richtig.length?richtig.join(', '):'–'}</b></div></div>`;
  }).join('');
}
const sieger=G=>{const max=Math.max(0,...G.players.map(p=>p.punkte));return max?G.players.filter(p=>p.punkte===max).map(p=>p.name):[];};

/* ---------- Aussehen ---------- */
const stil=document.createElement('style');
stil.textContent=`
.sg-motiv,.sg-werk{display:block;width:100%;height:auto;border-radius:8px}
.sg-galerie{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:8px 0;direction:ltr}
.sg-karte{position:relative;background:#f3f8fb;border-radius:10px;padding:2px;border:3px solid transparent;min-width:0}
.sg-karte>b,.sg-gross>b{position:absolute;left:2px;top:2px;background:#14264f;color:#fff;border-radius:7px;min-width:23px;padding:1px 5px;font-size:15px;text-align:center}
button.sg-karte{padding:2px;background:#f3f8fb}
button.sg-karte:disabled{opacity:.35}
.sg-karte.mein{border-color:#e0453a}
.sg-karte.gew{border-color:#ffd34d;box-shadow:0 0 0 3px #ffd34d}
.sg-dein{display:flex;gap:12px;align-items:flex-start}.sg-dein p{margin:6px 0}
.sg-gross{position:relative;width:120px;flex:none;border:3px solid #e0453a;border-radius:11px}
.sg-art{font-weight:800;color:#ffd34d}
.sg-editor{max-width:420px;margin:0 auto;text-align:center}
.sg-editor button.an,.sg-reiter button.an{outline:3px solid #ffd34d;outline-offset:1px;background:#41599a}
.sg-editor .sg-farbe{padding:8px 10px}
.sg-pad *{pointer-events:none}
.sg-zahl{margin:6px 0;font-weight:800}
.sg-pad{display:block;width:min(100%,360px);aspect-ratio:1;height:auto;margin:6px auto 10px;border-radius:14px;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;cursor:crosshair}
.sg-box .sg-werk,.box>.sg-werk{max-width:240px;margin:0 auto}
.sg-reiter{margin:8px 0}
.sg-frage{text-align:center;max-width:250px;margin:0 auto}.sg-frage .sg-werk{margin:6px 0}
.sg-paar{display:grid;grid-template-columns:1fr 1fr;gap:10px;max-width:420px;margin:0 auto}
.sg-paar figure{margin:0;text-align:center;font-size:13px}.sg-paar .sg-gross{width:auto;border-width:0}
.sg-auf h3{margin:0 0 8px}
ul.sg-wort{list-style:none;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:4px;font-size:15px}
ul.sg-wort li{background:#2b3f70;border-radius:8px;padding:4px 8px;overflow-wrap:anywhere}
ul.sg-wort li.de{background:#fff;color:#14264f;font-weight:800}
ul.sg-wort li.du{background:#ffd34d;color:#14264f;font-weight:800}
p.sg-wort{text-align:center;font-size:20px;margin:8px 0}
`;
document.head.appendChild(stil);

const TITELBILD=(function(){
  const stern=(x,y,d,f)=>`<path transform="translate(${x} ${y}) rotate(${d})" d="M0 -26 L7 -8 L26 -7 L11 5 L16 24 L0 13 L-16 24 L-11 5 L-26 -7 L-7 -8 Z" fill="${f}" stroke="${f}" stroke-width="6" stroke-linejoin="round"/>`;
  return `<svg viewBox="0 0 400 300" role="img" aria-label="Strand mit Muschel, Seestern, Treibholz, Flaschenpost und einer Möwe">
<rect width="400" height="300" rx="22" fill="#8fd0ee"/><circle cx="330" cy="58" r="30" fill="#ffd34d"/>
<path d="M0 120 q25 -12 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 V200 H0 Z" fill="#1f6fb2"/>
<path d="M0 150 q25 -10 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 V200 H0 Z" fill="#2b86c9"/>
<path d="M0 178 Q100 158 200 180 T400 174 V278 Q400 300 378 300 H22 Q0 300 0 278 Z" fill="#efdcae"/>
<path d="M0 178 Q100 158 200 180 T400 174" fill="none" stroke="#fff" stroke-width="6"/>
<g stroke="#6d4523" stroke-width="13" stroke-linecap="round" fill="none"><path d="M40 268 L160 246"/><path d="M96 258 L124 232"/></g><path d="M48 264 L150 246" stroke="#b98a58" stroke-width="3" stroke-linecap="round"/>
${stern(196,252,14,'#e8743b')}
<g transform="translate(70 214) scale(2.6)">${muschel(0,0,'#e9879b')}</g>
<g transform="translate(300 244) rotate(-24)"><rect x="-42" y="-17" width="70" height="34" rx="14" fill="#9fd8b4" opacity=".92"/><rect x="26" y="-8" width="20" height="16" fill="#9fd8b4"/><rect x="45" y="-9" width="11" height="18" rx="3" fill="#8a5a34"/><rect x="-28" y="-9" width="42" height="18" rx="3" fill="#fff"/><path d="M-22 -3 H8 M-22 3 H2" stroke="#8d98ad" stroke-width="2.5"/></g>
<path d="M130 284 q26 -18 56 -4 t58 -2" fill="none" stroke="#8a4b2a" stroke-width="5" stroke-linecap="round"/>
<ellipse cx="254" cy="274" rx="11" ry="8" fill="#7b8494"/><ellipse cx="357" cy="215" rx="10" ry="7" fill="#7b8494"/>
<g class="moewe"><path d="M176 172 v24 m-8 0 h16 M204 172 v24 m-8 0 h16" stroke="#f29b1d" stroke-width="5" stroke-linecap="round" fill="none"/>
<path d="M140 140 L108 122 L124 156 L106 166 L150 166 Z" fill="#8d98ad"/><ellipse cx="184" cy="148" rx="52" ry="32" fill="#fff"/><circle cx="222" cy="112" r="27" fill="#fff"/>
<path d="M200 132 Q220 156 242 122 Z" fill="#fff"/><path d="M148 136 Q190 122 214 156 Q178 180 138 158 Z" fill="#b9c2d3"/>
<circle cx="230" cy="106" r="4.5" fill="#111"/><path d="M246 110 L282 120 Q280 130 268 127 L244 123 Z" fill="#f29b1d"/><circle cx="268" cy="122" r="3" fill="#e0453a"/></g>
</svg>`;})();

let UHR=null;
window.SPIEL={
  id:'strandgut',name:'Strandgut',
  unter:['Leg es nach – die anderen raten!','Créalo: ¡los demás adivinan!','Recria: os outros adivinham!','Выложи – другие угадают!','Bạn xếp, người khác đoán!','كوّن الصورة والآخرون يخمّنون!','Sen diz, diğerleri bilsin!','Виклади – інші вгадають!'],
  titelbild:TITELBILD,
  regeln:[
    ['12 Bilder liegen offen. Du bekommst geheim eines davon.','Hay 12 imágenes. Recibes una en secreto.','Há 12 imagens. Recebes uma em segredo.','На столе 12 картинок. Тебе тайно достаётся одна.','Có 12 hình. Bạn bí mật nhận một hình.','هناك 12 صورة. تحصل على واحدة سرًّا.','12 resim açık. Gizlice birini alırsın.','Відкрито 12 малюнків. Ти таємно отримуєш один.'],
    ['Lege es nach – mit Muscheln, Treibholz oder Schnur. Jede Runde anderes Material.','Créalo con conchas, palitos o cuerda. Cada ronda, otro material.','Recria-a com conchas, paus ou corda. Cada ronda, outro material.','Выложи её ракушками, палочками или верёвкой. Каждый раунд – другой материал.','Xếp lại bằng vỏ sò, que hoặc dây. Mỗi vòng một loại.','كوّنها بالأصداف أو الأعواد أو الحبل. مادة مختلفة كل جولة.','Kabuk, dal veya iple diz. Her turda başka malzeme.','Виклади його мушлями, паличками чи мотузкою. Щораунду інший матеріал.'],
    ['Dann raten alle: Welche Nummer haben die anderen gelegt?','Después todos adivinan el número de los demás.','Depois todos adivinham o número dos outros.','Потом все угадывают номера чужих картинок.','Sau đó mọi người đoán số của người khác.','ثم يخمّن الجميع رقم صور الآخرين.','Sonra herkes diğerlerinin numarasını tahmin eder.','Потім усі вгадують номери інших.'],
    ['1 Punkt für jeden richtigen Tipp. 1 Punkt für jede Person, die dein Werk errät.','1 punto por cada acierto. 1 punto por cada persona que adivina el tuyo.','1 ponto por cada acerto. 1 ponto por cada pessoa que adivinha o teu.','1 очко за каждый верный ответ. 1 очко за каждого, кто угадал твою.','1 điểm mỗi lần đoán đúng. 1 điểm cho mỗi người đoán đúng hình của bạn.','نقطة لكل تخمين صحيح. ونقطة لكل شخص يخمّن عملك.','Her doğru tahmin 1 puan. Seninkini bilen her kişi için 1 puan.','1 бал за кожну правильну відповідь. 1 бал за кожного, хто вгадав твою.']
  ],
  min:3,max:8,
  schalter:[{k:'runden',name:'Runden',std:4,werte:[[3,'3'],[4,'4'],[5,'5']]},{k:'zeit',name:'Zeitlimit',std:0,werte:[[0,'aus'],[90,'90 s'],[150,'150 s']]}],
  start(G){G.s={salt:Math.random().toString(36).slice(2,8),benutzt:[]};G.runde=0;neueRunde(G);},
  neuDabei(G,pid){if(G.phase==='spiel'&&G.s.phase==='bauen')zuteilen(G,pid);},
  aktion(G,pid,a,{chef}){
    const s=G.s;
    if(a.t==='werk'&&s.phase==='bauen'&&s.ziel[pid]!==undefined&&s.werk[pid]===undefined){
      const w=pruefe(TYPEN[s.typ[pid]],a.w);if(w===null)return;s.werk[pid]=w;pruefeBauen(G);
    }else if(a.t==='zurueck'&&s.phase==='bauen'&&!s.zeitAus)delete s.werk[pid];
    else if(a.t==='tipp'&&s.phase==='raten'&&!s.tipp[pid]&&a.z&&typeof a.z==='object'){
      const z={};fremde(s,pid).forEach(q=>{if(Object.prototype.hasOwnProperty.call(a.z,q)&&ganz(a.z[q],1,12))z[q]=a.z[q];});
      s.tipp[pid]=z;pruefeRaten(G);
    }else if(a.t==='weiter'&&chef&&a.von===s.phase){
      if(s.phase==='bauen')zuRaten(G);
      else if(s.phase==='raten')aufloesen(G);
      else if(G.runde>=G.opt.runden)G.phase='ende';
      else neueRunde(G);
    }
  },
  takt(G,jetzt){
    const s=G.s;if(!s.bis||(s.phase!=='bauen'&&s.phase!=='raten'))return false;
    if(!s.zeitAus&&jetzt>=s.bis){s.zeitAus=true;return true;} /* Geräte schicken jetzt ihren Zwischenstand */
    if(s.zeitAus&&jetzt>=s.bis+GNADE){if(s.phase==='bauen')zuRaten(G);else aufloesen(G);return true;}
    return false;
  },
  sicht(G){
    const s=G.s,o={salt:s.salt,phase:s.phase,motive:s.motive,typ:s.typ,dauer:s.dauer,zeitAus:s.zeitAus,gewinn:s.gewinn,g:{}};
    Object.keys(s.ziel||{}).forEach(pid=>o.g[pid]=verdeckt(s,pid,s.ziel[pid]));
    if(s.phase==='bauen')o.fertig=Object.keys(s.werk);
    else{o.werk=s.werk;if(s.phase==='raten')o.fertig=Object.keys(s.tipp);else{o.ziel=s.ziel;o.tipp=s.tipp;}}
    return o;
  },
  zeige(c){
    CTX=c;
    const s=c.s;
    if(c.G.phase==='ende'){
      const w=sieger(c.G);
      return `<div class="mitte"><h2 style="text-align:center">🏆 ${c.T(X.sieg)} ${w.length?w.map(c.esc).join(', '):c.T(X.keiner)}</h2>${stand(c)}<h3>${c.T(X.auf)}</h3>${aufloesung(c)}</div>`;
    }
    if(s.phase==='bauen')return `<div class="mitte">${bauen(c)}</div>`;
    if(s.phase==='raten')return `<div class="mitte">${raten(c)}</div>`;
    return `<div class="mitte">${kopf(c)}<h2>${c.T(X.auf)}</h2>${aufloesung(c)}<h3>${c.T(X.punkte)}</h3>${stand(c)}${chefKnopf(c,{t:'weiter',von:'aufl'},c.G.runde>=c.opt.runden?X.endstand:X.weiter,'gelb')}${c.chef?'':`<div class="hinweis warte">${c.T(X.warte)}</div>`}</div>`;
  },
  binden(c,app){
    CTX=c;
    const s=c.s,me=c.ich.pid,spiel=c.G.phase==='spiel';
    const platz=app.querySelector('#sgPad');
    if(platz){
      const typ=TYPEN[s.typ[me]],key=kennung(c)+'-'+typ;
      if(!ED||ED.key!==key)ED=editor(key,typ,c);
      platz.appendChild(ED.el);
    }else if(!spiel||s.phase!=='bauen')ED=null;
    app.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{tippStand(c).w=b.dataset.w;c.merke();c.neu();});
    app.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{
      const t=tippStand(c);if(!t.w)return;const war=t.w;t.z[war]=+b.dataset.n;
      const offen=c.G.players.find(p=>p.pid!==me&&s.werk[p.pid]!==undefined&&!t.z[p.pid]);
      if(offen)t.w=offen.pid;c.merke();c.neu();
    });
    const senden=app.querySelector('#sgSenden');
    if(senden)senden.onclick=()=>c.tu({t:'tipp',z:tippStand(c).z});
    /* Zeit um: Zwischenstand einmal automatisch abschicken (nach dem Zeichnen) */
    if(spiel&&s.zeitAus&&!(s.fertig||[]).includes(me)){
      const marke=kennung(c)+s.phase;
      if(c.lokal.auto!==marke){
        const a=s.phase==='bauen'?(()=>{const w=ED&&ED.werk();return w&&{t:'werk',w};})():s.phase==='raten'?{t:'tipp',z:tippStand(c).z}:null;
        if(a){c.lokal.auto=marke;setTimeout(()=>c.tu(a),50);}
      }
    }
    /* Uhr: läuft auf jedem Gerät selbst, ohne die Seite neu zu zeichnen */
    clearInterval(UHR);
    if(spiel&&s.dauer&&s.phase!=='aufl'){
      const k=kennung(c)+s.phase;
      if(!c.lokal.uhr||c.lokal.uhr.k!==k){c.lokal.uhr={k,t0:Date.now()};c.merke();}
      const tick=()=>{const el=app.querySelector('#sgZeit');if(!el)return;const r=s.zeitAus?0:Math.max(0,Math.ceil(s.dauer-(Date.now()-c.lokal.uhr.t0)/1000));el.textContent='⏱ '+Math.floor(r/60)+':'+String(r%60).padStart(2,'0');};
      tick();UHR=setInterval(tick,500);
    }
  },
  sieger
};
})();
