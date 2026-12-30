/* Punktewand – 1 bis 8 Personen oder Teams, Quizwand aus den Fachfragen. */
(function(){
const W=Kiste.W,WERT=[100,200,300,400];
const CSS=`.pw{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin:10px 0}
.pw b{font-size:13px;text-align:center;align-self:end;overflow-wrap:anywhere}
.pw button{min-height:56px;border:0;border-radius:10px;background:#24396b;color:#ffd34d;font-size:clamp(18px,5vw,30px);font-weight:900;cursor:pointer;min-width:0}
.pw button:disabled{opacity:.3;cursor:default}
.pw-frage{background:#19294f;border-radius:14px;padding:12px}
.pw-frage small,.pw-frage .kiBtn small{display:block;opacity:.75;font-weight:400}
.pw-stand{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
.pw-stand span{background:#19294f;border-radius:10px;padding:6px 10px}`;
const F=()=>window.KISTE_FRAGEN||{};
const themen=()=>Object.keys(F()).slice(0,4);
Kiste.spiel({
  icon:'🧱',ohneThema:true,min:1,max:8,botPause:1600,
  name:W('Die Punktewand','Bức tường điểm','جدار النقاط','El muro de puntos','A parede dos pontos','Стіна балів'),
  kurz:W('Wählt Thema und Punkte. Wer weiß am meisten?','Chọn chủ đề và số điểm. Ai biết nhiều nhất?','اختاروا الموضوع والنقاط. من يعرف أكثر؟','Elegid tema y puntos. ¿Quién sabe más?','Escolham o tema e os pontos. Quem sabe mais?','Оберіть тему й бали. Хто знає найбільше?'),
  regeln:W('<li>Wer dran ist, wählt ein Thema und eine Zahl.</li><li>100: 2 Antworten zur Auswahl. 200: 3 Antworten. 300 und 400: alle Antworten.</li><li>Richtig: Du bekommst die Punkte.</li><li>Falsch: Es gibt nichts. Bei 400 verlierst du 200 Punkte.</li><li>Wenn die Wand leer ist, gewinnt die höchste Punktzahl.</li>',
    '<li>Đến lượt ai thì chọn chủ đề và số.</li><li>100: 2 đáp án. 200: 3 đáp án. 300 và 400: tất cả đáp án.</li><li>Đúng: được điểm.</li><li>Sai: không được gì. Ô 400 sai bị trừ 200 điểm.</li><li>Hết ô, ai nhiều điểm nhất thắng.</li>',
    '<li>صاحب الدور يختار موضوعاً ورقماً.</li><li>100: إجابتان. 200: ثلاث إجابات. 300 و400: كل الإجابات.</li><li>صحيح: تحصل على النقاط.</li><li>خطأ: لا شيء. في 400 تخسر 200 نقطة.</li><li>عندما يفرغ الجدار يفوز الأعلى نقاطاً.</li>',
    '<li>A quien le toca elige tema y número.</li><li>100: 2 respuestas. 200: 3 respuestas. 300 y 400: todas.</li><li>Correcto: ganas los puntos.</li><li>Incorrecto: nada. En 400 pierdes 200 puntos.</li><li>Cuando el muro está vacío, gana quien tenga más puntos.</li>',
    '<li>Quem tem a vez escolhe tema e número.</li><li>100: 2 respostas. 200: 3 respostas. 300 e 400: todas.</li><li>Certo: ganhas os pontos.</li><li>Errado: nada. No 400 perdes 200 pontos.</li><li>Quando a parede estiver vazia, ganha quem tiver mais pontos.</li>',
    '<li>Хто ходить, обирає тему й число.</li><li>100: 2 відповіді. 200: 3 відповіді. 300 і 400: усі.</li><li>Правильно: отримуєш бали.</li><li>Неправильно: нічого. На 400 втрачаєш 200 балів.</li><li>Коли стіна порожня, перемагає найбільша кількість балів.</li>'),
  start(n,ctx){
    const th=themen();
    return {n,dran:0,th,wahl:th.map(k=>ctx.misch(F()[k].fragen.map((_,i)=>i)).slice(0,4)),weg:[],offen:null,auf:null,punkte:Array(n).fill(0)};
  },
  dran(s){return [s.dran];},
  zug(s,i,a,ctx){
    if(!a||i!==s.dran)return false;
    if(a.a==='wahl'){
      if(s.offen||s.auf||!Number.isInteger(a.t)||!Number.isInteger(a.w)||a.t<0||a.t>=s.th.length||a.w<0||a.w>3||s.weg.includes(a.t*4+a.w))return false;
      const q=F()[s.th[a.t]].fragen[s.wahl[a.t][a.w]];
      const falsch=ctx.misch(q.o.map((_,k)=>k).filter(k=>k!==q.r)).slice(0,a.w<2?a.w+1:9);
      s.offen={t:a.t,w:a.w,opt:ctx.misch([q.r,...falsch])};return true;
    }
    if(a.a==='antwort'){
      if(!s.offen||!s.offen.opt.includes(a.k))return false;
      const o=s.offen,ok=a.k===F()[s.th[o.t]].fragen[s.wahl[o.t][o.w]].r;
      s.punkte[i]+=ok?WERT[o.w]:o.w===3?-200:0;s.weg.push(o.t*4+o.w);s.auf={t:o.t,w:o.w,opt:o.opt,k:a.k,ok};s.offen=null;return true;
    }
    if(a.a!=='weiter'||!s.auf)return false;
    s.auf=null;s.dran=(s.dran+1)%s.n;return true;
  },
  bot(s,i,ctx){
    if(s.auf)return {a:'weiter'};
    if(s.offen){const o=s.offen,r=F()[s.th[o.t]].fragen[s.wahl[o.t][o.w]].r;return {a:'antwort',k:ctx.rnd(2)?r:o.opt[ctx.rnd(o.opt.length)]};}
    const frei=[];s.th.forEach((_,t)=>[0,1,2,3].forEach(w=>{if(!s.weg.includes(t*4+w))frei.push({a:'wahl',t,w});}));
    return frei[ctx.rnd(frei.length)];
  },
  ende(s){if(s.weg.length<s.th.length*4||s.auf)return null;const m=Math.max(...s.punkte);
    return {sieger:s.punkte.map((p,i)=>p===m?i:-1).filter(i=>i>=0),text:W('{p} Punkte','{p} điểm','{p} نقطة','{p} puntos','{p} pontos','{p} балів'),vars:{p:m}};},
  zeichne(el,s,api){
    if(!document.getElementById('pw-css')){const st=document.createElement('style');st.id='pw-css';st.textContent=CSS;document.head.appendChild(st);}
    const zwei=o=>api.lang==='de'||!o[api.lang]?api.esc(o.de):api.esc(o[api.lang])+'<small lang="de" dir="ltr">'+api.esc(o.de)+'</small>';
    const stand=`<p class="pw-stand">${s.punkte.map((p,i)=>`<span>${api.esc(api.spieler[i].name)}: <b>${p}</b></span>`).join('')}</p>`;
    const o=s.offen||s.auf;
    let h=stand;
    if(o){
      const q=F()[s.th[o.t]].fragen[s.wahl[o.t][o.w]];
      h+=`<div class="pw-frage"><p>${api.esc(F()[s.th[o.t]].name)} · ${WERT[o.w]}</p><h3>${zwei(q.f)}</h3>${o.opt.map(k=>`<button class="kiBtn kiHell ${s.auf&&k===q.r?'kiGut':''} ${s.auf&&!s.auf.ok&&k===s.auf.k?'kiSchlecht':''}" data-k="${k}" ${s.offen&&api.darf?'':'disabled'}>${s.auf&&k===q.r?'✅ ':s.auf&&k===s.auf.k?'❌ ':''}${zwei(q.o[k])}</button>`).join('')}${s.auf&&q.e&&q.e.de?`<p>${zwei(q.e)}</p>`:''}</div>${s.auf&&api.darf?`<button class="kiBtn" id="pw-weiter">${api.esc(api.t(W('Weiter','Tiếp','متابعة','Seguir','Continuar','Далі')))}</button>`:''}`;
    }else{
      h+=`<div class="pw" style="grid-template-columns:repeat(${s.th.length},1fr)">${s.th.map(k=>`<b>${api.esc(F()[k].name)}</b>`).join('')}${[0,1,2,3].map(w=>s.th.map((_,t)=>`<button data-t="${t}" data-w="${w}" ${api.darf&&!s.weg.includes(t*4+w)?'':'disabled'}>${s.weg.includes(t*4+w)?'–':WERT[w]}</button>`).join('')).join('')}</div>`;
    }
    el.innerHTML=h;
    el.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>api.send({a:'wahl',t:+b.dataset.t,w:+b.dataset.w}));
    el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>api.send({a:'antwort',k:+b.dataset.k}));
    const w=el.querySelector('#pw-weiter');if(w)w.onclick=()=>api.send({a:'weiter'});
  },
});
})();
