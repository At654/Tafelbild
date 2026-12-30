/* Tauziehen im Lager – zwei Teams ziehen ein Seil. Fair bei ungleichen Teams: es zählt der Anteil im Team. */
(function(){
"use strict";
const W=Kiste.W;
const ZIEL=60,ZUEGE=10,MAX=15; /* Seilstellung in Zwölfteln: 12 = ein Schritt, ein Zug höchstens 2 Schritte */

const TEAM=[
 {f:'#3d8bff',d:'#1d4f9e',z:'🔵',n:W('Team Blau','Đội Xanh','الفريق الأزرق','Equipo Azul','Equipa Azul','Команда синіх','Команда синих','Mavi takım')},
 {f:'#ff8a2a',d:'#a84f0a',z:'🟠',n:W('Team Orange','Đội Cam','الفريق البرتقالي','Equipo Naranja','Equipa Laranja','Команда помаранчевих','Команда оранжевых','Turuncu takım')},
];
const U={
 zug:W('Zug {a} von {b}','Lượt kéo {a}/{b}','السحبة {a} من {b}','Tirón {a} de {b}','Puxão {a} de {b}','Ривок {a} з {b}','Рывок {a} из {b}','Çekiş {a}/{b}'),
 extra:W('Verlängerung! Gleichstand.','Hiệp phụ! Đang hòa.','وقت إضافي! تعادل.','¡Prórroga! Empate.','Prolongamento! Empate.','Додатковий час! Нічия.','Дополнительное время! Ничья.','Uzatma! Berabere.'),
 du:W('Du bist im {t}.','Bạn ở {t}.','أنت في {t}.','Estás en el {t}.','Estás na {t}.','Ти в команді: {t}.','Ты в команде: {t}.','Takımın: {t}.'),
 packen:W('🎓 Fachfrage beantworten und ziehen','🎓 Trả lời câu hỏi rồi kéo','🎓 أجب عن السؤال واسحب','🎓 Responde la pregunta y tira','🎓 Responde à pergunta e puxa','🎓 Дай відповідь і тягни','🎓 Ответь на вопрос и тяни','🎓 Soruyu cevapla ve çek'),
 takt:W('Tippe, wenn der Punkt im grünen Feld ist!','Chạm khi chấm nằm trong ô xanh!','اضغط عندما تكون النقطة في المنطقة الخضراء!','¡Toca cuando el punto esté en la zona verde!','Toca quando o ponto estiver na zona verde!','Натисни, коли точка в зеленому полі!','Нажми, когда точка в зелёном поле!','Nokta yeşil alandayken dokun!'),
 ruck:W('💪 HAU RUCK!','💪 KÉO!','💪 اسحب!','💪 ¡TIRA!','💪 PUXA!','💪 ТЯГНИ!','💪 ТЯНИ!','💪 ÇEK!'),
 warte:W('Warte auf die anderen …','Chờ những người khác …','انتظر الآخرين …','Espera a los demás …','Espera pelos outros …','Чекай на інших …','Жди остальных …','Diğerlerini bekle …'),
 letzter:W('Letzter Zug – stark gezogen:','Lượt trước – kéo mạnh:','السحبة السابقة – سحب قوي:','Último tirón – tiraron fuerte:','Último puxão – puxaram com força:','Минулий ривок – сильно тягнули:','Прошлый рывок – сильно тянули:','Son çekiş – güçlü çekenler:'),
 von:W('{a} von {b}','{a}/{b}','{a} من {b}','{a} de {b}','{a} de {b}','{a} з {b}','{a} из {b}','{a}/{b}'),
 zu:W('Das Seil geht zu {t}.','Dây bị kéo về phía {t}.','الحبل يتحرك نحو {t}.','La cuerda va hacia el {t}.','A corda vai para a {t}.','Канат рухається до команди: {t}.','Канат движется к команде: {t}.','Halat {t} tarafına gidiyor.'),
 steht:W('Gleich stark. Das Seil bleibt stehen.','Mạnh ngang nhau. Dây đứng yên.','القوة متساوية. الحبل لا يتحرك.','Igual de fuertes. La cuerda no se mueve.','Força igual. A corda não se mexe.','Сили рівні. Канат не рухається.','Силы равны. Канат не движется.','Güçler eşit. Halat yerinde.'),
 linie:W('Das Seil ist über der Linie!','Dây đã vượt qua vạch!','الحبل تجاوز الخط!','¡La cuerda ha cruzado la línea!','A corda passou a linha!','Канат перетнув лінію!','Канат пересёк линию!','Halat çizgiyi geçti!'),
 naeher:W('Alle Züge sind gemacht. Das Seil ist beim Sieger-Team.','Đã hết lượt kéo. Dây đang ở phía đội thắng.','انتهت السحبات. الحبل في جهة الفريق الفائز.','No quedan tirones. La cuerda está en el lado ganador.','Acabaram os puxões. A corda está do lado vencedor.','Ривки закінчилися. Канат на боці переможців.','Рывки закончились. Канат на стороне победителей.','Çekişler bitti. Halat kazanan takımın tarafında.'),
 los:W('Immer noch Gleichstand. Das Los entscheidet.','Vẫn hòa. Bốc thăm quyết định.','ما زال التعادل. القرعة تحسم.','Sigue el empate. Decide la suerte.','Continua o empate. Decide a sorte.','Досі нічия. Вирішує жереб.','Всё ещё ничья. Решает жребий.','Hâlâ berabere. Kura karar verdi.'),
};

const css=document.createElement('style');
css.textContent=`.tz-kopf{text-align:center;font-weight:800;margin:4px 0}
.tz-bild{display:block;width:100%;height:auto;border-radius:16px;background:#22345f}
.tz-teams{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0}
.tz-team{background:#19294f;border-radius:12px;padding:8px;border-top:6px solid;min-width:0;overflow-wrap:anywhere}
.tz-team ul{list-style:none;margin:4px 0 0;padding:0}
.tz-box{background:#19294f;border-radius:14px;padding:12px;margin:8px 0;text-align:center}
.tz-bahn{position:relative;height:42px;border-radius:21px;background:#e8edfb;margin:8px 0;overflow:hidden}
.tz-gruen{position:absolute;top:0;bottom:0;left:33%;width:34%;background:#8ee39a}
.tz-punkt{position:absolute;top:5px;width:32px;height:32px;margin-left:-16px;border-radius:50%;background:#14264f;border:3px solid #ffd34d;left:50%}
.tz-ruck{min-height:72px;font-size:24px;touch-action:manipulation}`;
document.head.appendChild(css);

const mannschaft=(n,t)=>Array.from({length:n},(_,i)=>i).filter(i=>i%2===t);

/* ---------- Bild ---------- */
function figur(x,t,jubel){
  const c=TEAM[t];
  return `<g transform="translate(${x},0) scale(${t?-1:1},1)">
  <path d="M2 130L-6 150M2 130L14 150" stroke="#1b2440" stroke-width="6" stroke-linecap="round" fill="none"/>
  <path d="M-16 151h13M11 151h12" stroke="#0b1020" stroke-width="5" stroke-linecap="round"/>
  <path d="M2 130L-6 108" stroke="${c.f}" stroke-width="14" stroke-linecap="round"/>
  <path d="M-4 122l4 -2" stroke="#ffd34d" stroke-width="3"/>
  <path d="${jubel?'M-5 110L-16 88M-3 110L10 90':'M-5 110L4 122L12 119M-5 112L-2 125L6 120'}" stroke="#e0a878" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  <circle cx="-9" cy="94" r="9" fill="#e0a878"/>
  <path d="M-19 92a10 10 0 0 1 20 -2l5 2z" fill="${c.d}"/>
  <circle cx="-5" cy="94" r="1.6" fill="#1b2440"/></g>`;
}
function regal(x){
  let h=`<g transform="translate(${x},14)"><path d="M0 0v78M76 0v78M0 26h76M0 52h76M0 78h76" stroke="#5a6d9e" stroke-width="3" fill="none"/>`;
  [[6,8,20,17],[30,12,16,13],[52,6,18,19],[10,34,26,17],[44,38,22,13],[6,62,18,15],[30,58,20,19],[56,64,14,13]].forEach(([a,b,w,d])=>{
    h+=`<rect x="${a}" y="${b}" width="${w}" height="${d}" fill="#8a7256"/><rect x="${a+w/2-2}" y="${b}" width="4" height="${d}" fill="#c9ad84"/>`;});
  return h+'</g>';
}
const versatz=p=>Math.max(-44,Math.min(44,p/ZIEL*44));
function bild(s){
  const figuren=t=>mannschaft(s.n,t).map((_,j)=>figur(t?230+j*20:130-j*20,t,s.sieger===t)).join('');
  return `<svg class="tz-bild" viewBox="0 0 360 180" direction="ltr" role="img" aria-label="🪢">
  ${regal(16)}${regal(142)}${regal(268)}
  <circle cx="180" cy="8" r="5" fill="#ffd34d"/>
  <rect y="150" width="360" height="30" fill="#6b7794"/>
  <path d="M140 150l-8 30" stroke="${TEAM[0].f}" stroke-width="6"/><path d="M220 150l8 30" stroke="${TEAM[1].f}" stroke-width="6"/>
  <path d="M180 152v24" stroke="#fff" stroke-width="2" stroke-dasharray="4 4"/>
  <g class="tz-seil" style="transform:translateX(${versatz(s.p)}px)">
   <path d="M20 119H340" stroke="#d9b26f" stroke-width="5" stroke-linecap="round"/>
   <path d="M20 119H340" stroke="#8d6a34" stroke-width="5" stroke-dasharray="2 7"/>
   ${figuren(0)}${figuren(1)}
   <circle cx="180" cy="119" r="6" fill="#d9b26f" stroke="#8d6a34" stroke-width="2"/>
   <path d="M180 124l-9 22l9 -5l9 5z" fill="#e8342a"/>
  </g></svg>`;
}

/* ---------- Takt-Spiel ohne Fachfragen ---------- */
const lage=t0=>{const x=((Date.now()-t0)%1800)/900;return x<1?x:2-x;};
function laufen(punkt,t0){
  (function schritt(){if(!punkt.isConnected)return;punkt.style.left=(5+90*lage(t0))+'%';requestAnimationFrame(schritt);})();
}

Kiste.spiel({
 icon:'🪢',
 name:W('Tauziehen im Lager','Kéo co trong kho','شد الحبل في المستودع','Tira y afloja en el almacén','Jogo da corda no armazém','Перетягування каната на складі','Перетягивание каната на складе','Depoda halat çekme'),
 kurz:W('Zwei Teams ziehen an einem Seil. Richtige Antworten ziehen stark. Welches Team zieht das Seil über die Linie?','Hai đội kéo một sợi dây. Trả lời đúng thì kéo mạnh. Đội nào kéo dây qua vạch?','فريقان يشدان حبلاً. الإجابة الصحيحة تسحب بقوة. أي فريق يسحب الحبل فوق الخط؟','Dos equipos tiran de una cuerda. Las respuestas correctas tiran fuerte. ¿Qué equipo pasa la línea?','Duas equipas puxam uma corda. Respostas certas puxam com força. Qual equipa passa a linha?','Дві команди тягнуть канат. Правильна відповідь тягне сильно. Хто перетягне канат за лінію?','Две команды тянут канат. Верный ответ тянет сильно. Кто перетянет канат за линию?','İki takım halat çeker. Doğru cevap güçlü çeker. Hangi takım halatı çizgiden geçirir?'),
 regeln:W('<li>Es gibt zwei Teams: Blau und Orange.</li><li>In jedem Zug zieht jede Person einmal.</li><li>Richtige Antwort: du ziehst stark. Falsch: du ziehst nur schwach.</li><li>Ohne Fragen: Tippe, wenn der Punkt im grünen Feld ist.</li><li>Fair: Es zählt der Anteil im Team, nicht die Zahl der Personen.</li><li>Das Seil über der Linie gewinnt. Nach 10 Zügen gewinnt die Seite, auf der das Seil ist.</li><li>Gleichstand: bis zu 5 Züge mehr, dann entscheidet das Los.</li>',
 '<li>Có hai đội: Xanh và Cam.</li><li>Mỗi lượt, mỗi người kéo một lần.</li><li>Trả lời đúng: bạn kéo mạnh. Sai: bạn chỉ kéo nhẹ.</li><li>Không có câu hỏi: chạm khi chấm nằm trong ô xanh.</li><li>Công bằng: tính theo tỷ lệ trong đội, không theo số người.</li><li>Kéo dây qua vạch là thắng. Sau 10 lượt, bên nào giữ được dây thì thắng.</li><li>Nếu hòa: thêm tối đa 5 lượt, sau đó bốc thăm.</li>',
 '<li>هناك فريقان: الأزرق والبرتقالي.</li><li>في كل سحبة يسحب كل شخص مرة واحدة.</li><li>إجابة صحيحة: تسحب بقوة. خطأ: تسحب بضعف.</li><li>بدون أسئلة: اضغط عندما تكون النقطة في المنطقة الخضراء.</li><li>عدل: تُحسب النسبة داخل الفريق وليس عدد الأشخاص.</li><li>من يسحب الحبل فوق الخط يفوز. بعد 10 سحبات تفوز الجهة التي فيها الحبل.</li><li>عند التعادل: حتى 5 سحبات إضافية، ثم القرعة.</li>',
 '<li>Hay dos equipos: Azul y Naranja.</li><li>En cada tirón, cada persona tira una vez.</li><li>Respuesta correcta: tiras fuerte. Falsa: tiras poco.</li><li>Sin preguntas: toca cuando el punto esté en la zona verde.</li><li>Justo: cuenta la parte del equipo, no el número de personas.</li><li>Gana quien pasa la cuerda por la línea. Tras 10 tirones gana el lado donde está la cuerda.</li><li>Empate: hasta 5 tirones más y luego decide la suerte.</li>',
 '<li>Há duas equipas: Azul e Laranja.</li><li>Em cada puxão, cada pessoa puxa uma vez.</li><li>Resposta certa: puxas com força. Errada: puxas pouco.</li><li>Sem perguntas: toca quando o ponto estiver na zona verde.</li><li>Justo: conta a parte da equipa, não o número de pessoas.</li><li>Ganha quem passa a corda da linha. Após 10 puxões ganha o lado onde está a corda.</li><li>Empate: até mais 5 puxões, depois decide a sorte.</li>',
 '<li>Є дві команди: сині та помаранчеві.</li><li>У кожному ривку кожен тягне один раз.</li><li>Правильна відповідь: тягнеш сильно. Неправильна: слабко.</li><li>Без запитань: натисни, коли точка в зеленому полі.</li><li>Чесно: рахується частка в команді, а не кількість людей.</li><li>Перемагає той, хто перетягне канат за лінію. Після 10 ривків перемагає бік, де канат.</li><li>Нічия: ще до 5 ривків, потім жереб.</li>',
 '<li>Есть две команды: синие и оранжевые.</li><li>В каждом рывке каждый тянет один раз.</li><li>Верный ответ: тянешь сильно. Неверный: слабо.</li><li>Без вопросов: нажми, когда точка в зелёном поле.</li><li>Честно: считается доля в команде, а не число людей.</li><li>Побеждает тот, кто перетянет канат за линию. После 10 рывков побеждает сторона, где канат.</li><li>Ничья: ещё до 5 рывков, потом жребий.</li>',
 '<li>İki takım var: Mavi ve Turuncu.</li><li>Her çekişte herkes bir kez çeker.</li><li>Doğru cevap: güçlü çekersin. Yanlış: zayıf çekersin.</li><li>Soru yoksa: nokta yeşil alandayken dokun.</li><li>Adil: kişi sayısı değil, takım içindeki oran sayılır.</li><li>Halatı çizgiden geçiren kazanır. 10 çekişten sonra halat hangi taraftaysa o kazanır.</li><li>Beraberlik: en fazla 5 çekiş daha, sonra kura.</li>'),
 min:2,max:8,botPause:900,
 start(n){return{n,r:1,p:0,z:{},letzte:null,sieger:null,grund:''};},
 dran(s){return s.sieger!==null?[]:Array.from({length:s.n},(_,i)=>i).filter(i=>s.z[i]===undefined);},
 zug(s,i,a,ctx){
  /* k: 3 = stark, 1 = schwach */
  if(!a||a.a!=='zug'||a.r!==s.r||(a.k!==1&&a.k!==3)||!this.dran(s).includes(i))return false;
  s.z[i]=a.k;
  if(this.dran(s).length)return true;
  const teams=[0,1].map(t=>mannschaft(s.n,t));
  const kraft=teams.map(m=>m.reduce((x,k)=>x+s.z[k],0)*12/m.length); /* bis 4 je Team: immer ganzzahlig */
  const d=kraft[1]-kraft[0];
  s.p+=d;
  s.letzte={stark:teams.map(m=>m.filter(k=>s.z[k]===3).length),von:teams.map(m=>m.length),zu:d<0?0:d>0?1:-1};
  const seite=s.p<0?0:1;
  if(Math.abs(s.p)>=ZIEL){s.sieger=seite;s.grund='linie';}
  else if(s.r>=ZUEGE&&s.p!==0){s.sieger=seite;s.grund='naeher';}
  else if(s.r>=MAX){s.sieger=ctx.rnd(2);s.grund='los';}
  else{s.r++;s.z={};}
  return true;
 },
 bot(s,i,ctx){return{a:'zug',r:s.r,k:ctx.rnd(100)<55?3:1};},
 ende(s){return s.sieger===null?null:{sieger:mannschaft(s.n,s.sieger),text:U[s.grund]};},
 zeichne(el,s,api){
  const t=api.t,esc=api.esc,L=api.lokal,ich=api.ich;
  const team=k=>t(TEAM[k].n);
  const l=s.letzte;
  let h=`<p class="tz-kopf">${esc(t(U.zug,{a:s.r,b:Math.max(ZUEGE,s.r)}))}${s.r>ZUEGE&&!api.ende?' · '+esc(t(U.extra)):''}</p>${bild(s)}
  <div class="tz-teams" dir="ltr">${[0,1].map(k=>`<div class="tz-team" style="border-color:${TEAM[k].f}"><b dir="auto">${TEAM[k].z} ${esc(team(k))}</b><ul>${mannschaft(s.n,k).map(i=>`<li>${api.ende?'':s.z[i]!==undefined?'✅':'⏳'} <bdi>${esc((api.spieler[i]||{}).name)}</bdi></li>`).join('')}</ul></div>`).join('')}</div>`;
  if(!api.ende){
   if(ich>=0){
    h+=`<div class="tz-box"><b>${TEAM[ich%2].z} ${esc(t(U.du,{t:team(ich%2)}))}</b>`;
    if(api.darf){
     const fragen=api.klasse&&Kiste._S&&Kiste._S.thema&&L.ohne!==s.r+':'+ich;
     h+=fragen?`<button class="kiBtn tz-ruck" data-frage>${esc(t(U.packen))}</button>`
       :`<p>${esc(t(U.takt))}</p><div class="tz-bahn" dir="ltr"><div class="tz-gruen"></div><div class="tz-punkt"></div></div><button class="kiBtn tz-ruck" data-ruck>${esc(t(U.ruck))}</button>`;
    }else if(s.z[ich]!==undefined)h+=`<p class="kiHinweis">${esc(t(U.warte))}</p>`;
    h+='</div>';
   }
  }
  if(l)h+=`<div class="tz-box">${esc(t(U.letzter))}<br>${[0,1].map(k=>`${TEAM[k].z} <bdi>${esc(t(U.von,{a:l.stark[k],b:l.von[k]}))}</bdi>`).join(' &nbsp; ')}<br><b>${esc(l.zu<0?t(U.steht):t(U.zu,{t:team(l.zu)}))}</b></div>`;
  el.innerHTML=h;
  /* Seil gleitet von der alten zur neuen Stelle */
  const seil=el.querySelector('.tz-seil'),alt=L.p;
  L.p=s.p;
  if(alt!==undefined&&alt!==s.p){
   const a=versatz(alt),b=versatz(s.p),x=v=>({transform:`translateX(${v}px)`});
   if(seil.animate&&!matchMedia('(prefers-reduced-motion:reduce)').matches)
    seil.animate([x(a),x(a-(b-a)*.25),x(b+(b-a)*.2),x(b-(b-a)*.08),x(b)],{duration:1100,easing:'ease-in-out'});
   api.ton(s.p<alt?330:392,.25);
  }
  const zieh=k=>api.send({a:'zug',r:s.r,k});
  const f=el.querySelector('[data-frage]');
  if(f)f.onclick=()=>api.frage(ok=>{
   if(ok===null){L.ohne=s.r+':'+ich;api.neu();return;} /* keine Frage da: Takt-Spiel */
   zieh(ok?3:1);
  });
  const ruck=el.querySelector('[data-ruck]');
  if(ruck){
   const key=s.r+':'+ich;
   if(L.key!==key){L.key=key;L.t0=Date.now();}
   laufen(el.querySelector('.tz-punkt'),L.t0);
   ruck.onclick=()=>{const gut=Math.abs(5+90*lage(L.t0)-50)<=18;api.ton(gut?880:220,.2);zieh(gut?3:1);};
  }
 },
});
})();
