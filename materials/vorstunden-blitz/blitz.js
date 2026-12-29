/* Vorstunden-Blitz: 5-Minuten-Wiederholung. Daten je Modul stehen in window.BLITZ (gebaut von tools/vorstunden-blitz/build.py). */
(function(){
var D=window.BLITZ, DAUER=300;
var NAMEN={de:'Deutsch',vi:'Tiếng Việt',ar:'العربية',tr:'Türkçe',es:'Español',pt:'Português',ru:'Русский',uk:'Українська'};
var K=['start','allein','teams','richtig','falsch','weiter','paare','folge','pruefen','loesung','ende','nochmal','container','dran','qr','zu','sieger','gleich','zahl','nochm'];
var U={
de:['Los geht’s!','Allein (Handy / iPad)','2 Teams (Tafel)','Richtig!','Leider falsch.','Weiter','Verbinde die Paare.','Tippe in der richtigen Reihenfolge.','Prüfen','Richtige Lösung','Schiff beladen!','Noch einmal','Container an Bord','ist dran','QR-Code für die Klasse','Schließen','gewinnt!','Unentschieden!','Zahl eingeben','Diese Frage kommt noch einmal.'],
vi:['Bắt đầu!','Một mình (điện thoại / iPad)','2 đội (bảng)','Đúng!','Chưa đúng.','Tiếp','Nối các cặp.','Chạm theo đúng thứ tự.','Kiểm tra','Đáp án đúng','Tàu đã chất hàng!','Chơi lại','Container trên tàu','đến lượt','Mã QR cho lớp','Đóng','thắng!','Hòa!','Nhập số','Câu này sẽ hỏi lại.'],
ar:['هيا نبدأ!','وحدك (هاتف / آيباد)','فريقان (السبورة)','صحيح!','خطأ للأسف.','التالي','صِل الأزواج.','اضغط بالترتيب الصحيح.','تحقّق','الحل الصحيح','تم تحميل السفينة!','مرة أخرى','حاويات على متن السفينة','دوره الآن','رمز QR للصف','إغلاق','يفوز!','تعادل!','أدخل الرقم','سيأتي هذا السؤال مرة أخرى.'],
tr:['Başla!','Tek başına (telefon / iPad)','2 takım (tahta)','Doğru!','Maalesef yanlış.','İleri','Çiftleri eşleştir.','Doğru sırayla dokun.','Kontrol et','Doğru çözüm','Gemi yüklendi!','Bir daha','gemideki konteyner','sırada','Sınıf için QR kod','Kapat','kazandı!','Berabere!','Sayıyı yaz','Bu soru tekrar gelecek.'],
es:['¡Vamos!','Solo (móvil / iPad)','2 equipos (pizarra)','¡Correcto!','Lo siento, es incorrecto.','Siguiente','Une las parejas.','Toca en el orden correcto.','Comprobar','Solución correcta','¡Barco cargado!','Otra vez','contenedores a bordo','tiene el turno','Código QR para la clase','Cerrar','¡gana!','¡Empate!','Escribe el número','Esta pregunta volverá a salir.'],
pt:['Vamos lá!','Sozinho (telemóvel / iPad)','2 equipas (quadro)','Certo!','Infelizmente está errado.','Seguinte','Liga os pares.','Toca pela ordem certa.','Verificar','Solução correta','Navio carregado!','Outra vez','contentores a bordo','é a vez','Código QR para a turma','Fechar','ganha!','Empate!','Escreve o número','Esta pergunta vai voltar.'],
ru:['Начали!','Один (телефон / iPad)','2 команды (доска)','Верно!','К сожалению, неверно.','Дальше','Соедини пары.','Нажимай в правильном порядке.','Проверить','Правильный ответ','Корабль загружен!','Ещё раз','контейнеров на борту','ходит','QR-код для класса','Закрыть','побеждает!','Ничья!','Введи число','Этот вопрос будет ещё раз.'],
uk:['Почали!','Наодинці (телефон / iPad)','2 команди (дошка)','Правильно!','На жаль, неправильно.','Далі','З’єднай пари.','Натискай у правильному порядку.','Перевірити','Правильна відповідь','Корабель завантажено!','Ще раз','контейнерів на борту','ходить','QR-код для класу','Закрити','перемагає!','Нічия!','Введи число','Це питання буде ще раз.']};
var JA={de:'✔ Stimmt',vi:'✔ Đúng',ar:'✔ صحيح',tr:'✔ Doğru',es:'✔ Verdadero',pt:'✔ Verdadeiro',ru:'✔ Верно',uk:'✔ Правильно'};
var NEIN={de:'✘ Stimmt nicht',vi:'✘ Sai',ar:'✘ خطأ',tr:'✘ Yanlış',es:'✘ Falso',pt:'✘ Falso',ru:'✘ Неверно',uk:'✘ Неправильно'};
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}catch(e){}return null;}
var params=new URLSearchParams(location.search);
var lang=ls('blitzLang')||'de'; if(D.langs.indexOf(lang)<0)lang='de';
var modus='allein', S=null, takt=null;
var main=document.querySelector('main');
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e;}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
/* Fachinhalt: immer Deutsch, darunter die gewählte Sprache */
function t(o){var d=esc(o.de),x=lang!=='de'&&o[lang];return x&&o[lang]!==o.de?d+'<span class="tr" dir="auto" lang="'+lang+'">'+esc(x)+'</span>':d;}
function ui(k){var i=K.indexOf(k),d=U.de[i];return lang==='de'?d:d+'<span class="tr" dir="auto">'+U[lang][i]+'</span>';}
function misch(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.random()*(i+1)|0,h=a[i];a[i]=a[j];a[j]=h;}return a;}
function btn(h,c,fn){var b=el('button',c,h);b.type='button';b.onclick=fn;return b;}

function kopf(uhr){
  var h=el('header');
  h.appendChild(el('div','', '<h1>🚢 Vorstunden-Blitz</h1><small>'+esc(D.code)+' · '+t(D.titel)+'</small>'));
  if(uhr)h.appendChild(el('div','uhr'));
  return h;
}
function start(){
  clearInterval(takt);S=null;main.innerHTML='';main.appendChild(kopf());
  var k=el('div','karte');
  if(D.langs.length>1){
    var z=el('div','zeile');D.langs.forEach(function(l){z.appendChild(btn(NAMEN[l],l===lang?'an':'',function(){lang=l;ls('blitzLang',l);start();}));});k.appendChild(z);
  }
  var m=el('div','zeile');['allein','teams'].forEach(function(x){m.appendChild(btn(ui(x),x===modus?'an':'',function(){modus=x;start();}));});k.appendChild(m);
  var g=el('div','zeile');g.appendChild(btn(ui('start'),'haupt',los));g.appendChild(btn('📱 '+ui('qr'),'',qr));k.appendChild(g);
  main.appendChild(k);
}
function qr(){
  var url=location.href.split('#')[0].split('?')[0]+'?s=1'+((window.PKK&&PKK.q())||'');
  var o=el('div','qr'),c=el('canvas');o.appendChild(c);o.appendChild(el('small','',esc(url)));
  o.appendChild(btn(ui('zu'),'',function(){o.remove();}));
  var q=new QRLib.QRCode(-1,QRLib.ECL.M);q.addData(url);q.make();
  var n=q.getModuleCount(),p=8;c.width=c.height=(n+8)*p;var g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.fillStyle='#000';
  for(var y=0;y<n;y++)for(var x=0;x<n;x++)if(q.isDark(y,x))g.fillRect((x+4)*p,(y+4)*p,p,p);
  document.body.appendChild(o);
}
function aufgaben(){
  if(D.gen)return window.blitzGen(D.gen,8);
  var wahl=misch(D.q.filter(function(q){return q.ty==='mc'||q.ty==='tf'||q.ty==='num';})).slice(0,7);
  var m=D.q.filter(function(q){return q.ty==='match';}),p=D.q.filter(function(q){return q.ty==='puzzle';});
  if(m.length)wahl.splice(Math.min(3,wahl.length),0,misch(m)[0]);
  if(p.length)wahl.push(misch(p)[0]);
  return wahl;
}
function los(){
  window.LANG=lang;if(window.PKK&&PKK.neu)PKK.neu();
  var a=aufgaben();
  S={liste:a.map(function(q){return {q:q,neu:true};}),n:a.length,i:0,punkte:[0,0],fracht:[],ende:Date.now()+DAUER*1000,team:0};
  clearInterval(takt);takt=setInterval(uhr,500);zeige();
}
function uhr(){
  if(!S||S.fertig)return;
  var r=Math.max(0,Math.round((S.ende-Date.now())/1000)),u=main.querySelector('.uhr');
  if(u){u.textContent='⏱ '+(r/60|0)+':'+('0'+r%60).slice(-2);u.className='uhr'+(r<=60?' knapp':'');}
  if(r===0)schluss();
}
function schiff(){
  var s=el('div','schiff'),f=el('div','fracht');
  S.fracht.forEach(function(x){f.appendChild(el('div','box'+(modus==='teams'?' t'+x:'')));});
  s.appendChild(f);s.appendChild(el('div','rumpf'));return s;
}
function zeige(){
  if(S.i>=S.liste.length)return schluss();
  var a=S.liste[S.i],q=a.q;main.innerHTML='';main.appendChild(kopf(true));
  if(modus==='teams'){
    var tm=el('div','teams');[0,1].forEach(function(i){tm.appendChild(el('div','team'+(S.team===i?' dran':''),'<b>'+(i?'🟦 Team B':'🟧 Team A')+'</b>: '+Math.round(S.punkte[i]*10)/10+(S.team===i?' · '+ui('dran'):'')));});main.appendChild(tm);
  }
  var k=el('div','karte');main.appendChild(k);main.appendChild(schiff());
  k.appendChild(el('h2','',t(q.q)));
  var fertig=false;
  function werte(anteil,loesung){
    if(fertig)return;fertig=true;
    var ok=anteil===1;
    if(a.neu){S.punkte[modus==='teams'?S.team:0]+=anteil;if(window.PKK&&PKK.tipp)PKK.tipp(ok);}
    if(ok){S.fracht.push(S.team);main.querySelector('.schiff').replaceWith(schiff());}
    var e=el('div','erkl','<b>'+(ok?'✅ '+ui('richtig'):'❌ '+ui('falsch'))+'</b>');
    if(!ok&&loesung)e.appendChild(el('div','','<b>'+ui('loesung')+':</b> '+loesung));
    if(q.x)e.appendChild(el('div','',t(q.x)));
    if(!ok&&a.neu){S.liste.push({q:q,neu:false});e.appendChild(el('div','','🔁 '+ui('nochm')));}
    k.appendChild(e);
    var z=el('div','zeile');z.appendChild(btn(ui('weiter')+' ➜','haupt',function(){S.i++;if(modus==='teams')S.team=1-S.team;zeige();}));k.appendChild(z);
    z.scrollIntoView({block:'nearest'});
  }
  if(q.ty==='mc'||q.ty==='tf'){
    var opt=q.ty==='tf'?[{t:JA,ok:q.ok?1:0},{t:NEIN,ok:q.ok?0:1}]:misch(q.o);
    var noetig=opt.filter(function(o){return o.ok;}).length,g=el('div','antw'),gew=[];
    opt.forEach(function(o){
      var b=btn(t(o.t),'',function(){
        if(fertig||gew.indexOf(o)>=0)return;gew.push(o);b.classList.add('wahl');
        if(o.ok&&gew.length<noetig)return;
        var ok=gew.every(function(x){return x.ok;})&&gew.length===noetig;
        opt.forEach(function(x,i){var c=g.children[i];c.disabled=true;if(x.ok){c.className='gut';}else if(gew.indexOf(x)>=0)c.className='schlecht';});
        werte(ok?1:0);
      });g.appendChild(b);
    });
    k.appendChild(g);
  }else if(q.ty==='match'){
    var paare=misch(q.pr).slice(0,4),links=el('div'),rechts=el('div'),sel=null,fehler={},rest=paare.length,pg=el('div','paare');
    paare.forEach(function(p,i){var b=btn(t(p.l),'',function(){if(fertig)return;[].forEach.call(links.children,function(c){c.classList.remove('wahl');});sel={i:i,b:b,p:p};b.classList.add('wahl');});links.appendChild(b);});
    misch(paare).forEach(function(p){var b=btn(t(p.r),'',function(){
      if(!sel||fertig)return;
      if(sel.p.r.de===p.r.de){sel.b.className='gut';sel.b.disabled=true;b.className='gut';b.disabled=true;sel=null;
        if(!--rest)werte((paare.length-Object.keys(fehler).length)/paare.length);}
      else{fehler[sel.i]=1;b.classList.add('schlecht');setTimeout(function(){b.classList.remove('schlecht');},600);}
    });rechts.appendChild(b);});
    pg.appendChild(links);pg.appendChild(rechts);k.appendChild(el('p','',ui('paare')));k.appendChild(pg);
  }else if(q.ty==='puzzle'){
    var soll=q.o.map(function(o){return o.t.de;}),folge=[],pz=el('div','antw'),gemischt=misch(q.o);
    if(gemischt[0].t.de===soll[0])gemischt.push(gemischt.shift());
    gemischt.forEach(function(o){var b=btn(t(o.t),'',function(){
      if(fertig)return;folge.push(o.t.de);b.disabled=true;b.className='wahl';b.insertAdjacentHTML('afterbegin','<b>'+folge.length+'. </b>');
      if(folge.length===soll.length)werte(folge.join('|')===soll.join('|')?1:0,q.o.map(function(x){return t(x.t);}).join(' → '));
    });pz.appendChild(b);});
    k.appendChild(el('p','',ui('folge')));k.appendChild(pz);
  }else{
    var z=el('div','zeile'),inp=el('input','num');inp.inputMode='decimal';inp.setAttribute('aria-label',U.de[18]);inp.placeholder=U[lang][18];
    var ab=btn(ui('pruefen'),'haupt',function(){
      var roh=inp.value.replace(/[^0-9,.\-\/]/g,'');if(!roh)return;
      if(roh.indexOf(',')>=0)roh=roh.replace(/\./g,'').replace(',','.');
      var br=roh.split('/'),v=br.length===2?br[0]/br[1]:Number(roh);
      var ok=Math.abs(v-q.ans)<=(q.tol||0.005)+1e-9&&(!q.roh||br.length===2);
      inp.disabled=ab.disabled=true;werte(ok?1:0,esc(q.zeig||String(q.ans).replace('.',',')));
    });
    inp.onkeydown=function(e){if(e.key==='Enter')ab.click();};
    z.appendChild(inp);z.appendChild(ab);k.appendChild(z);
  }
  uhr();window.scrollTo(0,0);
}
function schluss(){
  S.fertig=true;clearInterval(takt);main.innerHTML='';main.appendChild(kopf());
  var k=el('div','karte');main.appendChild(k);main.appendChild(schiff());
  var r=function(x){return String(Math.round(x*10)/10).replace('.',',');};
  k.appendChild(el('h2','','⚓ '+ui('ende')));
  if(modus==='teams'){
    var p=S.punkte;k.appendChild(el('p','','🟧 Team A: <b>'+r(p[0])+'</b> · 🟦 Team B: <b>'+r(p[1])+'</b>'));
    k.appendChild(el('h2','',p[0]===p[1]?ui('gleich'):'🏆 '+(p[0]>p[1]?'Team A ':'Team B ')+ui('sieger')));
  }else{
    k.appendChild(el('p','','<b>'+r(S.punkte[0])+' / '+S.n+'</b> · '+S.fracht.length+' '+ui('container')));
    if(window.PKK)PKK.zeige(k,S.punkte[0],S.n);
  }
  var z=el('div','zeile');z.appendChild(btn(ui('nochmal'),'haupt',start));k.appendChild(z);window.scrollTo(0,0);
}
/* ---------- Papiervariante: ein A4-Blatt zum Austeilen, Lösungsblatt für die Lehrkraft ---------- */
var P={
de:['Name','Datum','Du hast 5 Minuten. Kreuze an, verbinde und nummeriere.','Male für jede richtige Antwort einen Container an.','Schreibe den passenden Buchstaben in das Kästchen.','Schreibe die Zahlen 1, 2, 3 … in der richtigen Reihenfolge.','Antwort','Lösungsblatt','Papierversion'],
vi:['Họ tên','Ngày','Bạn có 5 phút. Đánh dấu, nối và đánh số.','Mỗi câu đúng, tô một container.','Viết chữ cái phù hợp vào ô.','Viết số 1, 2, 3 … theo đúng thứ tự.','Trả lời','Đáp án','Bản giấy'],
ar:['الاسم','التاريخ','لديك 5 دقائق. ضع علامة وصِل ورقّم.','لوّن حاوية واحدة مقابل كل إجابة صحيحة.','اكتب الحرف المناسب في المربع.','اكتب الأرقام 1، 2، 3 … بالترتيب الصحيح.','الإجابة','ورقة الحلول','النسخة الورقية'],
tr:['Ad','Tarih','5 dakikan var. İşaretle, eşleştir ve numaralandır.','Her doğru cevap için bir konteyner boya.','Uygun harfi kutuya yaz.','1, 2, 3 … sayılarını doğru sırayla yaz.','Cevap','Cevap anahtarı','Kâğıt sürümü'],
es:['Nombre','Fecha','Tienes 5 minutos. Marca, une y numera.','Colorea un contenedor por cada respuesta correcta.','Escribe la letra correcta en la casilla.','Escribe los números 1, 2, 3 … en el orden correcto.','Respuesta','Hoja de soluciones','Versión en papel'],
pt:['Nome','Data','Tens 5 minutos. Assinala, liga e numera.','Pinta um contentor por cada resposta certa.','Escreve a letra certa no quadrado.','Escreve os números 1, 2, 3 … pela ordem certa.','Resposta','Folha de soluções','Versão em papel'],
ru:['Имя','Дата','У тебя 5 минут. Отметь, соедини и пронумеруй.','За каждый правильный ответ раскрась один контейнер.','Впиши подходящую букву в клетку.','Впиши числа 1, 2, 3 … в правильном порядке.','Ответ','Лист с ответами','Бумажная версия'],
uk:['Ім’я','Дата','У тебе 5 хвилин. Познач, з’єднай і пронумеруй.','За кожну правильну відповідь розфарбуй один контейнер.','Впиши відповідну літеру в клітинку.','Впиши числа 1, 2, 3 … у правильному порядку.','Відповідь','Аркуш із відповідями','Паперова версія']};
function pt(i){return lang==='de'?P.de[i]:P.de[i]+' <span class="tr in" dir="auto">'+P[lang][i]+'</span>';}
function blattAufgaben(){
  var k=0;return aufgaben().filter(function(q){return (q.ty!=='mc'&&q.ty!=='tf')||++k<=5;}).map(function(q){
    var a={q:q};
    if(q.ty==='mc')a.o=misch(q.o);
    if(q.ty==='tf')a.o=[{t:JA,ok:q.ok?1:0},{t:NEIN,ok:q.ok?0:1}];
    if(q.ty==='match'){a.p=misch(q.pr).slice(0,4);a.r=misch(a.p);}
    if(q.ty==='puzzle'){a.o=misch(q.o);if(a.o[0].t.de===q.o[0].t.de)a.o.push(a.o.shift());}
    return a;
  });
}
function blatt(liste,loesung){
  var b=el('section','blatt'+(loesung?' lsg':''));
  b.appendChild(el('div','bkopf','<span>'+pt(0)+': ______________________</span><span>'+pt(1)+': ____________</span>'));
  b.appendChild(el('h1','','🚢 Vorstunden-Blitz'+(loesung?' – '+pt(7):'')+'<small>'+esc(D.code)+' · '+t(D.titel)+'</small>'));
  if(!loesung)b.appendChild(el('p','anw',pt(2)));
  liste.forEach(function(a,n){
    var q=a.q,f=el('div','frage');f.appendChild(el('div','ft','<b>'+(n+1)+'.</b> <div>'+t(q.q)+'</div>'));
    var box=function(x){return '<span class="kk">'+(loesung&&x!=null?x:'')+'</span>';};
    if(q.ty==='mc'||q.ty==='tf'){
      var g=el('div','opt');a.o.forEach(function(o){g.appendChild(el('div',loesung&&o.ok?'ok':'',box(o.ok?'✘':null)+'<div>'+t(o.t)+'</div>'));});f.appendChild(g);
    }else if(q.ty==='match'){
      f.appendChild(el('p','anw',pt(4)));
      var g2=el('div','opt'),l=el('div'),r=el('div');
      a.p.forEach(function(p){var i=a.r.map(function(x){return x.r.de;}).indexOf(p.r.de);l.appendChild(el('div','',box('ABCD'[i])+'<div>'+t(p.l)+'</div>'));});
      a.r.forEach(function(p,i){r.appendChild(el('div','','<b>'+'ABCD'[i]+'</b><div>'+t(p.r)+'</div>'));});
      g2.appendChild(l);g2.appendChild(r);f.appendChild(g2);
    }else if(q.ty==='puzzle'){
      f.appendChild(el('p','anw',pt(5)));var soll=q.o.map(function(o){return o.t.de;}),g3=el('div','opt');
      a.o.forEach(function(o){g3.appendChild(el('div','',box(soll.indexOf(o.t.de)+1)+'<div>'+t(o.t)+'</div>'));});f.appendChild(g3);
    }else{
      f.appendChild(el('div','antwort',pt(6)+': '+(loesung?'<b>'+esc(q.zeig||String(q.ans).replace('.',','))+'</b>'+(q.x?' &nbsp; ('+esc(q.x.de)+')':''):'______________')));
    }
    b.appendChild(f);
  });
  if(!loesung){
    b.appendChild(el('p','anw',pt(3)));
    b.appendChild(el('div','malen',liste.map(function(a,i){return '<span>'+(i+1)+'</span>';}).join('')));
  }
  return b;
}
/* jedes Blatt so weit verkleinern, dass es auf eine A4-Seite passt */
function einpassen(){
  [].forEach.call(main.querySelectorAll('.blatt'),function(b){
    b.style.zoom=1;var h=b.scrollHeight,max=277*96/25.4;
    if(h>max)b.style.zoom=Math.max(0.6,max/h*0.97);
  });
}
function papier(){
  clearInterval(takt);S=null;main.innerHTML='';document.body.classList.add('druck');window.LANG=lang;
  var bar=el('div','leiste');
  D.langs.forEach(function(l){if(D.langs.length>1)bar.appendChild(btn(NAMEN[l],l===lang?'an':'',function(){lang=l;ls('blitzLang',l);papier();}));});
  bar.appendChild(btn('🖨 Drucken (Blatt + Lösung)','haupt',function(){einpassen();window.print();}));
  bar.appendChild(btn('🔀 Andere Fragen','',papier));
  bar.appendChild(btn('🎮 Digital spielen','',function(){document.body.classList.remove('druck');start();}));
  main.appendChild(bar);
  var liste=blattAufgaben();main.appendChild(blatt(liste,false));main.appendChild(blatt(liste,true));
  einpassen();
}
/* Hintergrundfoto mit Fotonachweis */
if(D.foto){
  document.body.classList.add('foto');
  document.body.style.setProperty('--foto','url("https://images.unsplash.com/'+D.foto.p+'?auto=format&fit=crop&w=1600&q=70")');
  document.body.appendChild(el('div','nachweis','Foto: <a href="https://unsplash.com/@'+D.foto.u+'?utm_source=tafelbild&utm_medium=referral" target="_blank" rel="noopener">'+esc(D.foto.n)+'</a> / Unsplash'));
}
if(params.has('papier')&&!params.has('s'))papier();else start();
})();
