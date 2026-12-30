/* Stadt, Land, Ware – 2 bis 8 Personen, alle schreiben gleichzeitig. */
(function(){
const W=Kiste.W;
const CSS=`.sl-buch{font-size:64px;font-weight:900;color:#ffd34d;text-align:center;line-height:1.1}
.sl label{display:block;margin:8px 0;font-weight:700}
.sl input{display:block;width:100%;box-sizing:border-box;min-height:44px;font-size:18px;border-radius:10px;border:0;padding:0 10px;margin-top:4px}
.sl-kat{background:#19294f;border-radius:12px;padding:8px 10px;margin:8px 0}
.sl-z{display:flex;gap:8px;align-items:center;justify-content:space-between;min-height:44px}
.sl-z.weg .sl-a{text-decoration:line-through;opacity:.55}
.sl-z button{min-height:44px;min-width:52px;border:0;border-radius:10px;cursor:pointer;font-size:18px}
.sl-z button[aria-pressed=true]{background:#ff9d94}`;
/* [Kategorie, Wörter für den Computer] */
const KLASSE=[
 [W('Ware im Supermarkt','Hàng trong siêu thị','سلعة في السوبرماركت','Producto del supermercado','Produto do supermercado','Товар у супермаркеті'),'Apfel Butter Eis Fisch Gurke Honig Käse Lauch Mehl Nudeln Paprika Reis Salz Tee Vanille Wasser Zucker'],
 [W('Abteilung oder Warengruppe','Quầy hoặc nhóm hàng','قسم أو مجموعة سلع','Sección o grupo de productos','Secção ou grupo de produtos','Відділ або група товарів'),'Backwaren Elektro Fleisch Gemüse Haushalt Konserven Lebensmittel Molkerei Non-Food Parfümerie Süßwaren Textilien'],
 [W('Das tut man im Verkauf','Việc làm khi bán hàng','عمل في البيع','Algo que se hace al vender','Algo que se faz nas vendas','Дія під час продажу'),'auffüllen beraten einpacken fragen grüßen helfen kassieren liefern messen nachbestellen prüfen reinigen sortieren tauschen verkaufen wiegen zählen'],
 [W('Satz an die Kundschaft (erstes Wort zählt)','Câu nói với khách (tính từ đầu tiên)','جملة للزبون (تُحسب الكلمة الأولى)','Frase al cliente (cuenta la primera palabra)','Frase ao cliente (conta a primeira palavra)','Речення клієнтові (рахується перше слово)'),'Auf-Wiedersehen Bitte Einen-schönen-Tag Folgen-Sie-mir Guten-Tag Haben-Sie-noch-Wünsche Kann-ich-helfen Möchten-Sie-eine-Tüte Passt-es Schönen-Feierabend Vielen-Dank Zahlen-Sie-bar'],
 [W('Gegenstand im Laden','Đồ vật trong cửa hàng','شيء في المتجر','Objeto de la tienda','Objeto da loja','Предмет у магазині'),'Aufsteller Bon Einkaufswagen Förderband Gondel Hubwagen Kasse Leiter Messer Preisschild Regal Schere Theke Waage Zange'],
 [W('Beruf','Nghề nghiệp','مهنة','Profesión','Profissão','Професія'),'Apotheker Bäcker Elektriker Fleischer Gärtner Händler Koch Lagerist Maler Pfleger Richter Schneider Tischler Verkäufer Winzer Zahnarzt'],
];
const PRIVAT=[
 [W('Stadt'),'Aachen Bremen Emden Flensburg Gießen Hamburg Kiel Lübeck Mainz Nürnberg Paris Rostock Stade Tokio Verden Wien Zürich'],
 [W('Land'),'Ägypten Belgien Estland Finnland Ghana Haiti Kenia Lettland Malta Norwegen Peru Rumänien Spanien Togo Vietnam Zypern'],
 [W('Fluss oder See'),'Aller Bodensee Elbe Fulda Glan Havel Kocher Lahn Main Neckar Plauer-See Rhein Spree Trave Weser Zwickauer-Mulde'],
 [W('Tier'),'Affe Biber Elch Fuchs Gans Hase Kuh Luchs Maus Nerz Pferd Reh Schaf Taube Vogel Wal Zebra'],
 [W('Essen'),'Apfel Brot Eintopf Fisch Grütze Hering Klöße Labskaus Matjes Nudeln Pizza Rotkohl Suppe Torte Waffel Zwieback'],
 [W('Liegt im Keller'),'Akten Bohrer Eimer Fahrrad Gläser Hammer Koffer Leiter Matratze Nägel Pinsel Regal Schlitten Teppich Vase Werkzeug Zelt'],
 [W('Ausrede fürs Zuspätkommen'),'Ampel Baustelle Ebbe Fähre Glatteis Hund Katze Leute-im-Weg Möwe Nebel Panne Regen Stau Traktor Verschlafen Wecker Zug'],
];
const BUCH='ABEFGHKLMNPRSTVWZ';
const norm=x=>String(x||'').trim().toLowerCase().replace(/^(der|die|das|ein|eine)\s+/,'').replace(/^ä/,'a').replace(/^ö/,'o').replace(/^ü/,'u');
const passt=(x,b)=>norm(x).length>1&&norm(x).startsWith(b.toLowerCase());
const liste=s=>s.klasse?KLASSE:PRIVAT;
const raus=(s,p,k)=>s.nein.filter(v=>v[0]===p&&v[1]===k).length*2>s.n-1;
const zaehlt=(s,p,k)=>passt(s.antw[p][k],s.buch)&&!raus(s,p,k);
function punkte(s,p,k){
  if(!zaehlt(s,p,k))return 0;
  const andere=[];for(let q=0;q<s.n;q++)if(q!==p&&zaehlt(s,q,k))andere.push(norm(s.antw[q][k]));
  return !andere.length?20:andere.includes(norm(s.antw[p][k]))?5:10;
}
function neueRunde(s,ctx){
  let b;do{b=BUCH[ctx.rnd(BUCH.length)];}while(s.benutzt.includes(b));
  s.benutzt.push(b);s.buch=b;s.runde++;s.phase='schreiben';s.nein=[];
  s.kat=ctx.misch(liste(s).map((_,i)=>i)).slice(0,4);
  s.antw=Array(s.n).fill(null);s.fertig=Array(s.n).fill(false);
}
Kiste.spiel({
  stufen:true,icon:'🔤',ohneThema:true,min:2,max:8,geheim:true,botPause:700,
  name:W('Stadt, Land, Ware','Thành phố, đất nước, hàng hóa','مدينة، بلد، سلعة','Ciudad, país, producto','Cidade, país, produto','Місто, країна, товар'),
  kurz:W('Ein Buchstabe, vier Felder: Wer findet die besten Wörter?','Một chữ cái, bốn ô: ai tìm được từ hay nhất?','حرف واحد وأربع خانات: من يجد أفضل الكلمات؟','Una letra, cuatro casillas: ¿quién encuentra las mejores palabras?','Uma letra, quatro campos: quem encontra as melhores palavras?','Одна літера, чотири поля: хто знайде найкращі слова?'),
  regeln:W('<li>Alle bekommen denselben Buchstaben.</li><li>Schreibt zu jedem Feld ein deutsches Wort mit diesem Buchstaben.</li><li>Danach prüft ihr: Passt ein Wort nicht, tippe 👎. Sind die meisten dagegen, gibt es 0 Punkte.</li><li>Allein in einem Feld: 20 Punkte. Eigenes Wort: 10. Gleiches Wort: 5.</li><li>Nach 3 Runden gewinnt, wer die meisten Punkte hat.</li>',
    '<li>Mọi người nhận cùng một chữ cái.</li><li>Mỗi ô viết một từ tiếng Đức bắt đầu bằng chữ đó.</li><li>Sau đó kiểm tra: từ không hợp thì bấm 👎. Đa số phản đối thì 0 điểm.</li><li>Chỉ mình bạn có từ: 20 điểm. Từ riêng: 10. Trùng từ: 5.</li><li>Sau 3 vòng, ai nhiều điểm nhất thắng.</li>',
    '<li>يحصل الجميع على الحرف نفسه.</li><li>اكتبوا في كل خانة كلمة ألمانية تبدأ بهذا الحرف.</li><li>ثم تحققوا: إذا لم تناسب الكلمة اضغط 👎. إذا اعترضت الأغلبية فلا نقاط.</li><li>وحدك في الخانة: 20 نقطة. كلمة مختلفة: 10. كلمة متشابهة: 5.</li><li>بعد 3 جولات يفوز صاحب أكثر النقاط.</li>',
    '<li>Todos reciben la misma letra.</li><li>Escribe en cada casilla una palabra alemana con esa letra.</li><li>Después revisad: si una palabra no vale, toca 👎. Si la mayoría está en contra, 0 puntos.</li><li>Solo tú en la casilla: 20 puntos. Palabra propia: 10. Palabra repetida: 5.</li><li>Tras 3 rondas gana quien tenga más puntos.</li>',
    '<li>Todos recebem a mesma letra.</li><li>Escreve em cada campo uma palavra alemã com essa letra.</li><li>Depois verifiquem: se uma palavra não serve, toca 👎. Se a maioria for contra, 0 pontos.</li><li>Só tu no campo: 20 pontos. Palavra própria: 10. Palavra igual: 5.</li><li>Após 3 rondas ganha quem tiver mais pontos.</li>',
    '<li>Усі отримують ту саму літеру.</li><li>Напишіть у кожне поле німецьке слово на цю літеру.</li><li>Потім перевірте: якщо слово не підходить, натисни 👎. Якщо більшість проти – 0 балів.</li><li>Лише ти в полі: 20 балів. Власне слово: 10. Однакове: 5.</li><li>Після 3 раундів перемагає той, у кого більше балів.</li>'),
  start(n,ctx){const s={n,klasse:!!ctx.klasse,runde:0,benutzt:[],summe:Array(n).fill(0)};neueRunde(s,ctx);return s;},
  dran(s){return s.summe.map((_,i)=>i).filter(i=>!s.fertig[i]);},
  sicht(s,i){if(s.phase!=='schreiben')return s;return Object.assign({},s,{antw:s.antw.map((a,p)=>p===i?a:a&&[])});},
  zug(s,i,a,ctx){
    if(!a||!(i>=0&&i<s.n)||s.fertig[i]||s.runde>3)return false;
    if(s.phase==='schreiben'){
      if(a.a!=='abgeben'||!Array.isArray(a.w)||a.w.length!==4)return false;
      s.antw[i]=a.w.map(x=>String(x==null?'':x).slice(0,30));s.fertig[i]=true;
      if(s.fertig.every(Boolean)){s.phase='pruefen';s.fertig=Array(s.n).fill(false);}
      return true;
    }
    if(a.a==='nein'){
      if(!Number.isInteger(a.p)||a.p<0||a.p>=s.n||a.p===i||![0,1,2,3].includes(a.k))return false;
      const j=s.nein.findIndex(v=>v[0]===a.p&&v[1]===a.k&&v[2]===i);
      if(j<0)s.nein.push([a.p,a.k,i]);else s.nein.splice(j,1);return true;
    }
    if(a.a!=='ok')return false;
    s.fertig[i]=true;
    if(s.fertig.every(Boolean)){
      for(let p=0;p<s.n;p++)for(let k=0;k<4;k++)s.summe[p]+=punkte(s,p,k);
      if(s.runde>=3)s.runde=4;else{s.letzte={buch:s.buch,summe:s.summe.slice()};neueRunde(s,ctx);}
    }
    return true;
  },
  bot(s,i,ctx){
    if(s.phase==='pruefen')return {a:'ok'};
    return {a:'abgeben',w:s.kat.map(k=>{const l=liste(s)[k][1].split(' ').filter(x=>passt(x,s.buch));return l.length&&(ctx.profi||(ctx.anfaenger?ctx.rnd(2):ctx.rnd(4)))?l[ctx.rnd(l.length)].replace(/-/g,' '):'';})};
  },
  ende(s){if(s.runde<4)return null;const m=Math.max(...s.summe);return {sieger:s.summe.map((p,i)=>p===m?i:-1).filter(i=>i>=0),text:W('{p} Punkte','{p} điểm','{p} نقطة','{p} puntos','{p} pontos','{p} балів'),vars:{p:m}};},
  zeichne(el,s,api){
    if(!document.getElementById('sl-css')){const st=document.createElement('style');st.id='sl-css';st.textContent=CSS;document.head.appendChild(st);}
    const T=(...a)=>api.esc(api.t(W(...a)));
    const name=i=>api.esc(api.spieler[i].name);
    const kat=k=>{const o=liste(s)[s.kat[k]][0];return api.esc(api.t(o))+(api.lang!=='de'&&s.klasse?` <small lang="de" dir="ltr">${api.esc(o.de)}</small>`:'');};
    const runde=Math.min(s.runde,3);
    let h=`<p style="text-align:center">${T('Runde','Vòng','الجولة','Ronda','Ronda','Раунд')} ${runde}/3 · ${s.summe.map((p,i)=>name(i)+': '+p).join(' · ')}</p><div class="sl-buch">${s.buch}</div>`;
    const L=api.lokal,r=s.runde;
    if(L.r!==r){L.r=r;L.w=['','','',''];L.f=-1;}
    if(s.phase==='schreiben'&&s.runde<4){
      if(api.darf)h+=`<div class="sl">${[0,1,2,3].map(k=>`<label>${kat(k)}<input data-k="${k}" maxlength="30" dir="ltr" lang="de" autocomplete="off" autocapitalize="off" spellcheck="false" value="${api.esc(L.w[k])}"></label>`).join('')}<button class="kiBtn" id="sl-ab">${T('Abgeben','Nộp','إرسال','Entregar','Entregar','Здати')}</button></div>`;
      else h+=`<p style="text-align:center">✍️ ${s.fertig.map((f,i)=>name(i)+(f?' ✅':' …')).join(' · ')}</p>`;
    }else{
      h+=[0,1,2,3].map(k=>`<div class="sl-kat"><b>${kat(k)}</b>${s.summe.map((_,p)=>{const g=s.nein.some(v=>v[0]===p&&v[1]===k&&v[2]===api.ich),n=s.nein.filter(v=>v[0]===p&&v[1]===k).length;
        return `<div class="sl-z ${zaehlt(s,p,k)?'':'weg'}"><span>${name(p)}: <span class="sl-a" dir="ltr">${api.esc(s.antw[p][k]||'–')}</span> <b>+${punkte(s,p,k)}</b></span>${api.darf&&p!==api.ich&&passt(s.antw[p][k],s.buch)?`<button data-p="${p}" data-k="${k}" aria-pressed="${g}" aria-label="👎">👎${n||''}</button>`:''}</div>`;}).join('')}</div>`).join('');
      if(api.darf)h+=`<button class="kiBtn" id="sl-ok">${T('Geprüft','Đã kiểm tra','تم التحقق','Revisado','Verificado','Перевірено')}</button>`;
    }
    el.innerHTML=h;
    el.querySelectorAll('input[data-k]').forEach(f=>{const k=+f.dataset.k;f.oninput=()=>{L.w[k]=f.value;};f.onfocus=()=>{L.f=k;};
      if(L.f===k){f.focus();f.setSelectionRange(f.value.length,f.value.length);}});
    const ab=el.querySelector('#sl-ab');if(ab)ab.onclick=()=>api.send({a:'abgeben',w:L.w.slice()});
    el.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>api.send({a:'nein',p:+b.dataset.p,k:+b.dataset.k}));
    const ok=el.querySelector('#sl-ok');if(ok)ok.onclick=()=>api.send({a:'ok'});
  },
});
})();
