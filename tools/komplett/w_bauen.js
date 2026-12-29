// Sprachauswahl (es, uk, ru, pt, vi, ar, tr) in die interaktiven WiSo-Blätter einbauen. Aufruf: node tools/komplett/w.js bauen
const fs=require('fs');
const N={de:'🇩🇪 Deutsch',es:'🇪🇸 Español',uk:'🇺🇦 Українська',ru:'🇷🇺 Русский',pt:'🇵🇹 Português',vi:'🇻🇳 Tiếng Việt',ar:'🇸🇦 العربية',tr:'🇹🇷 Türkçe'};
// Feste Bedientexte: deutsch, spanisch, uk, ru, pt, vi, ar, tr
const ST=`Übersetzung|Traducción|Переклад|Перевод|Tradução|Bản dịch|الترجمة|Çeviri
Antippen|Tocar|Натиснути|Нажать|Tocar|Chạm|اضغط|Dokun
Unterlegt|Debajo|Під текстом|Под текстом|Por baixo|Bên dưới|تحت النص|Metnin altında
Aus|No|Вимк.|Выкл.|Desligado|Tắt|إيقاف|Kapalı
Schrift|Letra|Шрифт|Шрифт|Letra|Cỡ chữ|الخط|Yazı
Ebene|Nivel|Рівень|Уровень|Nível|Mức độ|المستوى|Düzey
Vertiefung|Profundización|Поглиблення|Углубление|Aprofundamento|Nâng cao|التعمّق|İleri düzey
Ton|Sonido|Звук|Звук|Som|Âm thanh|الصوت|Ses
Neu starten|Reiniciar|Почати знову|Начать заново|Recomeçar|Làm lại|ابدأ من جديد|Yeniden başlat
Tipp|Pista|Підказка|Подсказка|Dica|Gợi ý|تلميح|İpucu
Noch ein Tipp|Otra pista|Ще одна підказка|Ещё подсказка|Outra dica|Thêm gợi ý|تلميح آخر|Bir ipucu daha
Alles löschen und neu starten?|¿Borrar todo y empezar de nuevo?|Видалити все й почати знову?|Удалить всё и начать заново?|Apagar tudo e recomeçar?|Xóa hết và làm lại?|هل تحذف كل شيء وتبدأ من جديد؟|Her şey silinip yeniden başlansın mı?
Ja|Sí|Так|Да|Sim|Có|نعم|Evet
Nein|No|Ні|Нет|Não|Không|لا|Hayır
Super!|¡Muy bien!|Чудово!|Отлично!|Muito bem!|Tuyệt vời!|ممتاز!|Harika!
Noch etwas Übung|Un poco más de práctica|Ще трохи попрактикуйся|Ещё немного практики|Mais um pouco de prática|Cần luyện thêm chút|تحتاج مزيدًا من التدريب|Biraz daha alıştırma
Übungsbedarf|Necesitas practicar|Треба потренуватися|Нужна практика|Precisas de praticar|Cần luyện tập|تحتاج إلى التدريب|Alıştırma gerekli
✔ kopiert|copiado|скопійовано|скопировано|copiado|đã sao chép|تم النسخ|kopyalandı
Code markiert – bitte kopieren|Código seleccionado|Код виділено|Код выделен|Código selecionado|Đã chọn mã|تم تحديد الرمز|Kod seçildi
an|on|увімк.|вкл.|ligado|bật|تشغيل|açık
aus|off|вимк.|выкл.|desligado|tắt|إيقاف|kapalı`.split('\n').map(z=>z.split('|'));

function runtime(XW,ST,N){
  var O=['uk','ru','pt','vi','ar','tr'],L='es',seen=new Set(),data=[],ui=[],nodes=[];
  function c(s){return s.replace(/\[\[|\]\]|\{\{|\}\}/g,'').replace(/\s+/g,' ').trim()}
  (function w(x){if(!x||typeof x!=='object'||seen.has(x))return;seen.add(x);if(typeof x.d==='string'&&typeof x.s==='string')data.push([x,x.s]);Object.keys(x).forEach(function(k){w(x[k])})})(window.DATA);
  Object.keys(window.UI).forEach(function(k){ui.push([window.UI[k],window.UI[k][1]])});
  function tr(d,es){if(L==='es')return es;var t=XW[c(d)];return t&&t[L]||es}
  function st(d,es){if(L==='es')return es;for(var i=0;i<ST.length;i++)if(ST[i][0]===d&&ST[i][1]===es)return ST[i][2+O.indexOf(L)];return es}
  ['#menu','#mtip .mbox','#mreset'].forEach(function(q){var e=document.querySelector(q);if(!e)return;var it=document.createTreeWalker(e,4),n;while((n=it.nextNode()))if(n.nodeValue.indexOf(' / ')>=0)nodes.push([n,n.nodeValue])});
  window.WL={
    code:function(){return L},name:function(){return N[L].slice(N[L].indexOf(' ')+1)},
    bi:function(d,es){return d+' / '+st(d,es)},
    set:function(l){L=O.indexOf(l)>=0?l:'es';
      data.forEach(function(a){a[0].s=tr(a[0].d,a[1])});
      ui.forEach(function(a){a[0][1]=tr(a[0][0],a[1])});
      nodes.forEach(function(a){var t=a[1];ST.forEach(function(z){var alt=' / '+z[1],i=t.indexOf(alt);if(i>=0&&t.slice(0,i).slice(-z[0].length)===z[0])t=t.slice(0,i)+' / '+st(z[0],z[1])+t.slice(i+alt.length)});a[0].nodeValue=t})}
  };
}

module.exports=({FILES,pairs,tm,L,c})=>{
  for(const f of FILES){
    let h=fs.readFileSync(f,'utf8');
    if(h.includes('/*wlang*/')){console.log('schon drin',f);continue}
    const X={},fehlt=[];
    for(const [d] of pairs[f]){const v={};for(const l of L){if(tm[d]&&tm[d][l])v[l]=tm[d][l];else if(d)fehlt.push(l+':'+d)}X[d]=v}
    const sub=(a,b,n)=>{const t=h.split(a);if(t.length<2||(n&&t.length-1!==n))throw new Error(f+': '+(t.length-1)+'× '+a);h=t.join(b)};
    h=h.replace(/<!--infotext-->[\s\S]*?<!--\/infotext-->\n?/,'');
    sub('<button class="pill" data-lang="de" type="button">🇩🇪 Deutsch</button><button class="pill" data-lang="es" type="button">🇪🇸 Español</button>',
      '<select class="pill" id="wlang" aria-label="Sprache / Language">'+Object.keys(N).map(k=>`<option value="${k}">${N[k]}</option>`).join('')+'</select>',1);
    // <span> statt <button>: ein Knopf im Antwortknopf zerreißt sonst die Antwort
    sub(`<button type="button" class="tb" aria-label="Español">ES</button><span class="es" lang="es">`,`<span role="button" tabindex="0" class="tb" aria-label="'+WL.name()+'">'+WL.code().toUpperCase()+'</span><span class="es" lang="'+WL.code()+'" dir="auto">`,2);
    sub(`'Super! / ¡Muy bien!'`,`WL.bi('Super!','¡Muy bien!')`);
    sub(`'Noch etwas Übung / Un poco más de práctica'`,`WL.bi('Noch etwas Übung','Un poco más de práctica')`);
    sub(`'Übungsbedarf / Necesitas practicar'`,`WL.bi('Übungsbedarf','Necesitas practicar')`);
    sub(`'✔ kopiert / copiado'`,`WL.bi('✔ kopiert','copiado')`);
    sub(`'Code markiert – bitte kopieren / Código seleccionado'`,`WL.bi('Code markiert – bitte kopieren','Código seleccionado')`);
    sub(`'🔊 an / on':'🔇 aus / off'`,`'🔊 '+WL.bi('an','on'):'🔇 '+WL.bi('aus','off')`,1);
    sub(`$('#modeRow').style.display=`,`$('#wlang').value=S.lang==='de'?'de':(S.tl||'es');$('#modeRow').style.display=`,1);
    sub(`/* init */\nvar had=load();render();`,`/* init */
$('#wlang').addEventListener('change',function(){var v=this.value;if(v==='de')S.lang='de';else{S.lang='es';S.tl=v;WL.set(v);render();restore();progress()}view();save()});
var had=load();WL.set(S.tl||'es');render();`,1);
    const js='<script>/*wlang*/('+runtime.toString()+')('+[X,ST,N].map(o=>JSON.stringify(o).replace(/</g,'\\u003c')).join(',')+');</script>';
    sub(`<script>(function(){\n'use strict';\nvar D=window.DATA`,js+`<script>(function(){\n'use strict';\nvar D=window.DATA`,1);
    sub('</head>','<style>#wlang{max-width:11em;font:inherit;cursor:pointer}.es{unicode-bidi:plaintext}.uies{unicode-bidi:isolate}</style></head>',1);
    fs.writeFileSync(f,h);
    console.log(f,'Texte',Object.keys(X).length,'fehlt',fehlt.length,fehlt.slice(0,3));
  }
};
