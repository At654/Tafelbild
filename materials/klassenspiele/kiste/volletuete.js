/* Volle Tüte – 1 bis 6 Personen, Fachwörter Buchstabe für Buchstabe raten. */
(function(){
const W=Kiste.W,MAX=7,RUNDEN=5,DINGE=['🍎','🥖','🧀','🥕','🍫','🥛','🍌'],ABC='ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÜß';
const CSS=`.vt-wort{display:flex;flex-wrap:wrap;gap:2px;justify-content:center;direction:ltr;margin:10px 0}
.vt-wort i{font-style:normal;font-weight:900;font-size:clamp(14px,4vw,28px);min-width:.95em;text-align:center;border-bottom:4px solid #ffd34d;min-height:1.3em}
.vt-wort i.fehlt{color:#ff9d94}
.vt-tuete{margin:0 auto;width:220px;min-height:90px;border:4px solid #c89b6a;border-top-style:dashed;border-radius:0 0 18px 18px;display:flex;flex-wrap:wrap-reverse;gap:4px;justify-content:center;align-content:flex-start;font-size:34px;padding:6px}
.vt-abc{display:grid;grid-template-columns:repeat(auto-fill,minmax(44px,1fr));gap:5px;direction:ltr}
.vt-abc button{min-height:44px;border:0;border-radius:9px;font-size:19px;font-weight:700;cursor:pointer;background:#e8edfb;color:#14264f}
.vt-abc button:disabled{opacity:.3}
.vt-hin{text-align:center;font-size:18px}`;
/* [Artikel, Wort, Erklärung in leichter Sprache] */
const WOERTER=[
 ['die','KASSE',W('Hier bezahlt man.','Nơi trả tiền.','هنا يدفع الزبون.','Aquí se paga.','Aqui paga-se.','Тут платять.')],
 ['das','REGAL',W('Hier steht die Ware.','Nơi để hàng.','هنا توضع البضاعة.','Aquí está la mercancía.','Aqui está a mercadoria.','Тут стоїть товар.')],
 ['der','KASSENBON',W('Der Zettel nach dem Bezahlen.','Tờ giấy sau khi trả tiền.','الورقة بعد الدفع.','El papel después de pagar.','O papel depois de pagar.','Папірець після оплати.')],
 ['der','RABATT',W('Der Preis wird kleiner.','Giá được giảm.','السعر يصبح أقل.','El precio baja.','O preço baixa.','Ціна стає меншою.')],
 ['die','REKLAMATION',W('Jemand beschwert sich über eine Ware.','Khách khiếu nại về hàng.','زبون يشتكي من سلعة.','Alguien se queja de un producto.','Alguém reclama de um produto.','Скарга на товар.')],
 ['der','UMTAUSCH',W('Ware gegen andere Ware wechseln.','Đổi hàng này lấy hàng khác.','تبديل سلعة بأخرى.','Cambiar un producto por otro.','Trocar um produto por outro.','Обмін товару.')],
 ['die','INVENTUR',W('Alle Waren werden gezählt.','Đếm toàn bộ hàng.','عدّ كل البضائع.','Se cuenta toda la mercancía.','Conta-se toda a mercadoria.','Рахують усі товари.')],
 ['das','SORTIMENT',W('Alle Waren, die ein Laden verkauft.','Tất cả hàng cửa hàng bán.','كل السلع التي يبيعها المتجر.','Todo lo que vende una tienda.','Tudo o que a loja vende.','Усі товари магазину.')],
 ['die','KUNDSCHAFT',W('Die Leute, die einkaufen.','Những người mua hàng.','الناس الذين يشترون.','Las personas que compran.','As pessoas que compram.','Люди, які купують.')],
 ['die','AUSBILDUNG',W('So lernt man einen Beruf.','Cách học một nghề.','هكذا يتعلم المرء مهنة.','Así se aprende una profesión.','Assim aprende-se uma profissão.','Так вчаться професії.')],
 ['der','AUSBILDUNGSVERTRAG',W('Die Abmachung zwischen Azubi und Betrieb.','Hợp đồng giữa người học nghề và công ty.','العقد بين المتدرب والشركة.','El contrato entre aprendiz y empresa.','O contrato entre aprendiz e empresa.','Договір між учнем і підприємством.')],
 ['die','PROBEZEIT',W('Die erste Zeit im Betrieb zum Testen.','Thời gian thử việc.','فترة التجربة في البداية.','El periodo de prueba.','O período experimental.','Випробувальний термін.')],
 ['der','LIEFERSCHEIN',W('Das Papier, das mit der Ware kommt.','Giấy đi kèm hàng giao.','الورقة التي تأتي مع البضاعة.','El papel que llega con la mercancía.','O papel que vem com a mercadoria.','Документ, що приходить з товаром.')],
 ['die','RECHNUNG',W('Darauf steht, was man bezahlen muss.','Ghi số tiền phải trả.','مكتوب فيها ما يجب دفعه.','Indica lo que hay que pagar.','Indica o que se tem de pagar.','Там написано, скільки платити.')],
 ['das','SCHAUFENSTER',W('Das große Fenster vom Laden.','Cửa kính trưng bày.','واجهة العرض الزجاجية.','El escaparate de la tienda.','A montra da loja.','Вітрина магазину.')],
 ['die','WARENANNAHME',W('Hier kommt die Lieferung an.','Nơi nhận hàng.','هنا تُستلم البضاعة.','Aquí llega la entrega.','Aqui chega a entrega.','Тут приймають товар.')],
 ['das','WECHSELGELD',W('Geld, das man zurückbekommt.','Tiền thối lại.','المال الذي يُرجع للزبون.','El dinero que te devuelven.','O troco.','Решта.')],
 ['die','GARANTIE',W('Ein freiwilliges Versprechen vom Hersteller.','Cam kết tự nguyện của nhà sản xuất.','ضمان تطوعي من الشركة المصنعة.','Promesa voluntaria del fabricante.','Promessa voluntária do fabricante.','Добровільна обіцянка виробника.')],
 ['der','MINDESTLOHN',W('So viel muss man mindestens pro Stunde verdienen.','Mức lương giờ thấp nhất.','أقل أجر مسموح للساعة.','El sueldo mínimo por hora.','O salário mínimo por hora.','Мінімальна погодинна оплата.')],
 ['die','BERATUNG',W('Man hilft beim Aussuchen.','Giúp khách chọn hàng.','المساعدة في الاختيار.','Ayudar a elegir.','Ajudar a escolher.','Допомога з вибором.')],
];
const buchst=s=>[...WOERTER[s.folge[s.r]][1]];
const gelöst=s=>buchst(s).every(c=>s.getippt.includes(c));
function neu(s){s.getippt=[];s.fehler=0;s.zwischen=false;s.hilfe=false;}
Kiste.spiel({
  icon:'🛍️',min:1,max:6,botPause:900,
  name:W('Volle Tüte','Túi đầy','الكيس الممتلئ','La bolsa llena','O saco cheio','Повний пакет'),
  kurz:W('Rate das Fachwort, bevor die Einkaufstüte voll ist.','Đoán từ chuyên môn trước khi túi đầy.','خمّن الكلمة المهنية قبل أن يمتلئ الكيس.','Adivina la palabra antes de que se llene la bolsa.','Adivinha a palavra antes de o saco encher.','Вгадай слово, поки пакет не наповнився.'),
  regeln:W('<li>Tippt abwechselnd auf Buchstaben.</li><li>Richtig: 1 Punkt pro Buchstabe und du bist noch einmal dran.</li><li>Falsch: Etwas fällt in die Tüte. Die nächste Person ist dran.</li><li>Bei 7 Sachen ist die Tüte voll. Dann wird das Wort gezeigt.</li><li>Im Unterricht: Eine richtige Fachfrage nimmt 1 Sache aus der Tüte.</li><li>Nach 5 Wörtern ist Schluss.</li>',
    '<li>Lần lượt bấm chữ cái.</li><li>Đúng: mỗi chữ 1 điểm và được đi tiếp.</li><li>Sai: một món rơi vào túi. Đến người sau.</li><li>Đủ 7 món là túi đầy. Từ sẽ được hiện ra.</li><li>Trên lớp: trả lời đúng câu hỏi lấy bớt 1 món.</li><li>Sau 5 từ là hết.</li>',
    '<li>اضغطوا على الحروف بالتناوب.</li><li>صحيح: نقطة لكل حرف وتلعب مرة أخرى.</li><li>خطأ: يسقط شيء في الكيس ويأتي دور التالي.</li><li>عند 7 أشياء يمتلئ الكيس وتظهر الكلمة.</li><li>في الحصة: الإجابة الصحيحة تُخرج شيئاً من الكيس.</li><li>تنتهي اللعبة بعد 5 كلمات.</li>',
    '<li>Tocad letras por turnos.</li><li>Acierto: 1 punto por letra y juegas otra vez.</li><li>Fallo: algo cae en la bolsa. Turno del siguiente.</li><li>Con 7 cosas la bolsa está llena y se muestra la palabra.</li><li>En clase: una pregunta correcta saca 1 cosa de la bolsa.</li><li>Se juega a 5 palabras.</li>',
    '<li>Toquem em letras à vez.</li><li>Certo: 1 ponto por letra e jogas outra vez.</li><li>Errado: algo cai no saco. Joga o seguinte.</li><li>Com 7 coisas o saco está cheio e a palavra aparece.</li><li>Na aula: uma pergunta certa tira 1 coisa do saco.</li><li>São 5 palavras.</li>',
    '<li>Натискайте літери по черзі.</li><li>Правильно: 1 бал за літеру і ходиш ще раз.</li><li>Неправильно: щось падає в пакет. Ходить наступний.</li><li>7 речей – пакет повний, слово показують.</li><li>На уроці: правильна відповідь забирає 1 річ з пакета.</li><li>Гра на 5 слів.</li>'),
  start(n,ctx){const s={n,dran:0,r:0,folge:ctx.misch(WOERTER.map((_,i)=>i)).slice(0,RUNDEN),punkte:Array(n).fill(0),geschafft:0,ende:false};neu(s);return s;},
  dran(s){return [s.dran];},
  sicht(s){if(s.zwischen||s.ende)return s;const b=buchst(s);
    return Object.assign({},s,{folge:null,muster:b.map(c=>s.getippt.includes(c)?c:''),nr:s.folge[s.r]});},
  zug(s,i,a){
    if(!a||i!==s.dran||s.ende)return false;
    if(s.zwischen){
      if(a.a!=='weiter')return false;
      if(s.r+1>=RUNDEN){s.ende=true;return true;}
      s.r++;neu(s);s.dran=(s.dran+1)%s.n;return true;
    }
    if(a.a==='hilfe'){if(s.hilfe)return false;s.hilfe=true;if(a.ok===true&&s.fehler>0)s.fehler--;return true;}
    if(a.a!=='b'||typeof a.c!=='string'||a.c.length!==1||!ABC.includes(a.c)||s.getippt.includes(a.c))return false;
    s.getippt.push(a.c);const n=buchst(s).filter(c=>c===a.c).length;
    if(n){s.punkte[i]+=n;if(gelöst(s)){s.zwischen=true;s.geschafft++;}}
    else{s.fehler++;if(s.fehler>=MAX)s.zwischen=true;else s.dran=(s.dran+1)%s.n;}
    return true;
  },
  bot(s,i,ctx){
    if(s.zwischen)return {a:'weiter'};
    const frei=[...ABC].filter(c=>!s.getippt.includes(c));
    const oft=[...'ENISRATUDL'].filter(c=>frei.includes(c));
    const l=oft.length&&ctx.rnd(3)?oft:frei;
    return {a:'b',c:l[ctx.rnd(l.length)]};
  },
  ende(s){if(!s.ende)return null;
    if(s.n===1)return {coop:true,gewonnen:s.geschafft>=3,text:W('{g} von 5 Wörtern','{g}/5 từ','{g} من 5 كلمات','{g} de 5 palabras','{g} de 5 palavras','{g} з 5 слів'),vars:{g:s.geschafft}};
    const m=Math.max(...s.punkte);return {sieger:s.punkte.map((p,i)=>p===m?i:-1).filter(i=>i>=0),text:W('{p} Punkte','{p} điểm','{p} نقطة','{p} puntos','{p} pontos','{p} балів'),vars:{p:m}};},
  zeichne(el,s,api){
    if(!document.getElementById('vt-css')){const st=document.createElement('style');st.id='vt-css';st.textContent=CSS;document.head.appendChild(st);}
    const T=(...a)=>api.esc(api.t(W(...a)));
    const nr=s.folge?s.folge[s.r]:s.nr,[art,wort,hin]=WOERTER[nr];
    const offen=s.zwischen||s.ende;
    const muster=offen?[...wort].map(c=>`<i class="${s.getippt.includes(c)?'':'fehlt'}">${c}</i>`):s.muster.map(c=>`<i>${c}</i>`);
    let h=`<p class="vt-hin">${T('Wort','Từ','الكلمة','Palabra','Palavra','Слово')} ${s.r+1}/5 · ${s.punkte.map((p,i)=>api.esc(api.spieler[i].name)+': '+p).join(' · ')}</p>
      <p class="vt-hin">💡 ${api.esc(api.t(hin))}${api.lang!=='de'?`<br><small lang="de" dir="ltr">${api.esc(hin.de)}</small>`:''}</p>
      <div class="vt-wort">${offen?`<i>${art}</i>`:''}${muster.join('')}</div>
      <div class="vt-tuete" aria-label="${s.fehler}/${MAX}">${DINGE.slice(0,s.fehler).map(d=>`<span>${d}</span>`).join('')}</div><p class="vt-hin">${s.fehler}/${MAX}</p>`;
    if(s.zwischen&&!s.ende)h+=`<p class="vt-hin"><b>${s.fehler>=MAX?T('Die Tüte ist voll!','Túi đầy rồi!','امتلأ الكيس!','¡La bolsa está llena!','O saco está cheio!','Пакет повний!'):T('Geschafft!','Làm được rồi!','أحسنتم!','¡Conseguido!','Conseguido!','Вийшло!')}</b></p>${api.darf?`<button class="kiBtn" id="vt-weiter">${T('Weiter','Tiếp','متابعة','Seguir','Continuar','Далі')}</button>`:''}`;
    if(!offen){
      h+=`<div class="vt-abc">${[...ABC].map(c=>`<button data-c="${c}" ${api.darf&&!s.getippt.includes(c)?'':'disabled'}>${c}</button>`).join('')}</div>`;
      if(api.klasse&&api.darf&&s.fehler>0&&!s.hilfe)h+=`<button class="kiBtn kiHell" id="vt-hilfe">${T('Fachfrage: 1 Sache herausnehmen','Trả lời để bớt 1 món','سؤال لإخراج شيء','Pregunta: sacar 1 cosa','Pergunta: tirar 1 coisa','Запитання: забрати 1 річ')}</button>`;
    }
    el.innerHTML=h;
    el.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>api.send({a:'b',c:b.dataset.c}));
    const w=el.querySelector('#vt-weiter');if(w)w.onclick=()=>api.send({a:'weiter'});
    const x=el.querySelector('#vt-hilfe');if(x)x.onclick=()=>api.frage(ok=>{if(ok!==null)api.send({a:'hilfe',ok});});
  },
});
})();
