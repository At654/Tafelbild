/* Punktekonto: „Fit für die Prüfung“, Sterne, Stufen, Abzeichen, Klassenziel und Urkunde.
   Sterne und Klassenziel erscheinen erst, wenn update_8.sql in Supabase ausgeführt ist. */
(function(){
  /* 0 Titel Ampel, 1 Verkauf, 2 Warenwirtschaft, 3 WiSo, 4 Tests {a}/{b}, 5 nächster Schritt, 6 wiederholen, 7 Übung aussuchen,
     8 Meine Sterne, 9 Regel, 10 noch {n} bis {s}, 11–15 Stufen, 16–19 Abzeichen, 20 Klassenziel {a}/{b}, 21 Belohnung, 22 Urkunde */
  var T={
  de:['Fit für die Prüfung','Verkauf und Werbung','Warenwirtschaft und Rechnen','Wirtschaft und Soziales','{a} von {b} Selbsttests geschafft','Dein nächster Schritt (5 Minuten)','{t} wiederholen und einen ⭐ holen','Eine Übung aussuchen','Meine Sterne','Wiederhole nach 3 Tagen einen Test oder ein Spiel, das schon in deinem Konto steht, mit mindestens 80 %. 5 Sterne = 1 Punkt (höchstens 10 je Lernfeld).','Noch {n} ⭐ bis {s}','Praktikum','Azubi','Verkaufsprofi','Abteilungsleitung','Filialleitung','Erster Stern','10 Sterne','3 Wochen in Folge','25 Sterne','Klassenziel: {a} von {b} ⭐','Belohnung','Urkunde drucken'],
  en:['Ready for the exam','Sales and advertising','Stock control and calculation','Economics and society','{a} of {b} self-tests passed','Your next step (5 minutes)','Repeat {t} and get a ⭐','Choose an exercise','My stars','After 3 days, repeat a test or game that is already in your account and reach at least 80 %. 5 stars = 1 point (at most 10 per learning field).','{n} ⭐ to go until {s}','Intern','Apprentice','Sales pro','Department manager','Store manager','First star','10 stars','3 weeks in a row','25 stars','Class goal: {a} of {b} ⭐','Reward','Print certificate'],
  ar:['جاهز للامتحان','البيع والإعلان','إدارة البضائع والحساب','الاقتصاد والمجتمع','اجتزت {a} من {b} اختبارات ذاتية','خطوتك التالية (5 دقائق)','أعد {t} واحصل على ⭐','اختر تمرينًا','نجومي','بعد 3 أيام أعد اختبارًا أو لعبة مسجلة في حسابك وحقق 80٪ على الأقل. 5 نجوم = نقطة واحدة (10 نقاط كحد أقصى لكل مجال تعلّم).','بقي {n} ⭐ حتى {s}','تدريب','متدرّب مهني','محترف البيع','رئاسة القسم','إدارة الفرع','أول نجمة','10 نجوم','3 أسابيع متتالية','25 نجمة','هدف الصف: {a} من {b} ⭐','المكافأة','طباعة الشهادة'],
  vi:['Sẵn sàng cho kỳ thi','Bán hàng và quảng cáo','Quản lý hàng hóa và tính toán','Kinh tế và xã hội','đã đạt {a} trên {b} bài tự kiểm tra','Bước tiếp theo của bạn (5 phút)','Làm lại {t} và nhận một ⭐','Chọn một bài luyện','Sao của tôi','Sau 3 ngày, làm lại một bài kiểm tra hoặc trò chơi đã có trong tài khoản và đạt ít nhất 80 %. 5 sao = 1 điểm (tối đa 10 điểm cho mỗi lĩnh vực học tập).','Còn {n} ⭐ để đến {s}','Thực tập','Học viên nghề','Chuyên gia bán hàng','Trưởng bộ phận','Quản lý cửa hàng','Ngôi sao đầu tiên','10 sao','3 tuần liên tiếp','25 sao','Mục tiêu của lớp: {a} trên {b} ⭐','Phần thưởng','In giấy khen'],
  pt:['Pronto para o exame','Venda e publicidade','Gestão de mercadorias e cálculo','Economia e sociedade','{a} de {b} autotestes superados','O teu próximo passo (5 minutos)','Repete {t} e ganha uma ⭐','Escolher um exercício','As minhas estrelas','Passados 3 dias, repete um teste ou jogo que já está na tua conta e alcança pelo menos 80 %. 5 estrelas = 1 ponto (no máximo 10 por campo de aprendizagem).','Faltam {n} ⭐ até {s}','Estágio','Aprendiz','Profissional de vendas','Chefia de secção','Gerência de loja','Primeira estrela','10 estrelas','3 semanas seguidas','25 estrelas','Objetivo da turma: {a} de {b} ⭐','Recompensa','Imprimir diploma'],
  es:['Listo para el examen','Venta y publicidad','Gestión de mercancías y cálculo','Economía y sociedad','{a} de {b} autotests superados','Tu siguiente paso (5 minutos)','Repite {t} y consigue una ⭐','Elegir un ejercicio','Mis estrellas','Después de 3 días, repite un test o juego que ya está en tu cuenta y logra al menos un 80 %. 5 estrellas = 1 punto (máximo 10 por campo de aprendizaje).','Faltan {n} ⭐ para {s}','Prácticas','Aprendiz','Profesional de ventas','Jefatura de sección','Gerencia de tienda','Primera estrella','10 estrellas','3 semanas seguidas','25 estrellas','Meta de la clase: {a} de {b} ⭐','Premio','Imprimir diploma'],
  uk:['Готовність до іспиту','Продаж і реклама','Товарний облік і розрахунки','Економіка і суспільство','складено {a} з {b} тестів','Твій наступний крок (5 хвилин)','Повтори {t} і отримай ⭐','Вибрати вправу','Мої зірки','Через 3 дні повтори тест або гру, що вже є у твоєму рахунку, і набери щонайменше 80 %. 5 зірок = 1 бал (не більше 10 за навчальне поле).','Ще {n} ⭐ до «{s}»','Практика','Учень','Профі з продажу','Керівництво відділу','Керівництво філії','Перша зірка','10 зірок','3 тижні поспіль','25 зірок','Мета класу: {a} з {b} ⭐','Нагорода','Надрукувати грамоту'],
  ru:['Готовность к экзамену','Продажи и реклама','Товарный учёт и расчёты','Экономика и общество','сдано {a} из {b} тестов','Твой следующий шаг (5 минут)','Повтори {t} и получи ⭐','Выбрать упражнение','Мои звёзды','Через 3 дня повтори тест или игру, которые уже есть в твоём счёте, и набери не меньше 80 %. 5 звёзд = 1 балл (не больше 10 за учебное поле).','Ещё {n} ⭐ до «{s}»','Практика','Ученик','Профи продаж','Руководство отдела','Руководство филиала','Первая звезда','10 звёзд','3 недели подряд','25 звёзд','Цель класса: {a} из {b} ⭐','Награда','Распечатать грамоту'],
  tr:['Sınava hazır mısın','Satış ve reklam','Mal yönetimi ve hesaplama','Ekonomi ve toplum','{b} testten {a} tanesi başarıldı','Sıradaki adımın (5 dakika)','{t} tekrar et ve bir ⭐ kazan','Bir alıştırma seç','Yıldızlarım','3 gün sonra hesabında olan bir testi veya oyunu tekrar et ve en az %80 yap. 5 yıldız = 1 puan (her öğrenme alanında en fazla 10).','{s} için {n} ⭐ kaldı','Staj','Çırak','Satış uzmanı','Bölüm yöneticiliği','Şube yöneticiliği','İlk yıldız','10 yıldız','Art arda 3 hafta','25 yıldız','Sınıf hedefi: {a} / {b} ⭐','Ödül','Belgeyi yazdır']
  };
  var STUFEN=[0,5,15,30,50];
  var BEREICHE=[['LF2','LF4','LF5','LF10'],['LF3','LF6','LF7','LF8','LF9'],['LF1','WiSo1','WiSo2']];
  function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
  function f(s,o){return s.replace(/\{(\w)\}/g,function(_,k){return o[k];});}
  function teil(t){return String(t||'').match(/^(LF\d+|WiSo\d) M(\d+) · (.*)$/);}
  function balken(p,farbe){return '<div class="balken" aria-hidden="true"><i style="width:'+Math.min(100,p)+'%'+(farbe?';background:'+farbe:'')+'"></i></div>';}

  /* Ampel: geschaffte Selbsttests im Verhältnis zu den Modulen bis zum neuesten Eintrag des Lernfelds */
  function ampel(k,x){
    var mod={},test={},alt=[],jetzt=Date.now();
    (k.eintraege||[]).forEach(function(e){
      var m=teil(e.titel);if(!m)return;
      mod[m[1]]=Math.max(mod[m[1]]||0,Number(m[2]));
      if(m[3]==='Selbsttest'&&Number(e.punkte)>0){
        test[m[1]+' '+m[2]]=m[1];
        var zuletzt=(k.sterne||[]).reduce(function(d,s){return s.titel===e.titel&&s.datum>d?s.datum:d;},String(e.datum));
        if(e.quelle==='auto'&&jetzt-Date.parse(zuletzt)>=3*864e5)alt.push({lf:m[1],nr:m[2],seit:zuletzt});
      }
    });
    var h='<div class="karte"><h2>🚦 '+esc(x[0])+'</h2>',schwach=null;
    BEREICHE.forEach(function(lfs,i){
      var a=0,b=0;lfs.forEach(function(l){b+=mod[l]||0;});
      for(var t in test)if(lfs.indexOf(test[t])>=0)a++;
      var q=b?a/b:null,farbe=q===null?'⚪':q>=0.8?'🟢':q>=0.5?'🟡':'🔴';
      h+='<div class="zeile"><span>'+farbe+' <b>'+esc(x[1+i])+'</b>'+(b?'<span class="d">'+esc(f(x[4],{a:a,b:b}))+'</span>':'')+'</span></div>';
      if(q!==null&&(!schwach||q<schwach.q))schwach={q:q,lfs:lfs};
    });
    alt.sort(function(a,b){var s=schwach?schwach.lfs:[];return (s.indexOf(b.lf)>=0)-(s.indexOf(a.lf)>=0)||a.seit.localeCompare(b.seit);});
    var z=alt[0],href='../uebersicht.html',txt=x[7];
    if(z&&k.sterne){href='../'+z.lf+'_M_'+z.nr+'_Selbsttest'+(x!==T.de&&/^LF/.test(z.lf)?'_mehrsprachig':'')+'.html';txt=f(x[6],{t:z.lf+' M'+z.nr});}
    return h+'<p class="hinweis"><b>'+esc(x[5])+'</b></p><a class="btn gross" style="margin:6px 0 0" href="'+href+'">▶ '+esc(txt)+'</a></div>';
  }
  /* Kalenderwochen (Montag) mit mindestens einem Stern: längste Reihe */
  function wochen(sterne){
    var w={};sterne.forEach(function(s){w[Math.floor((Date.parse(s.datum)/864e5+3)/7)]=1;});
    var best=0,n=0,alt=null;Object.keys(w).map(Number).sort(function(a,b){return a-b;}).forEach(function(v){n=v===alt+1?n+1:1;alt=v;best=Math.max(best,n);});
    return best;
  }
  function stufe(n){var i=0;while(i+1<STUFEN.length&&n>=STUFEN[i+1])i++;return i;}
  function sterne(k,x){
    if(!k.sterne)return '';
    var n=k.sterne.length,i=stufe(n),h='<div class="karte"><h2>⭐ '+esc(x[8])+'</h2><div class="gesamt"><span class="zahl">'+n+'</span><span class="von">'+esc(x[11+i])+'</span></div>';
    if(i<4)h+=balken(Math.round((n-STUFEN[i])/(STUFEN[i+1]-STUFEN[i])*100),'#d9a400')+'<p class="hinweis"><b>'+esc(f(x[10],{n:STUFEN[i+1]-n,s:x[12+i]}))+'</b></p>';
    var ab=[n>=1,n>=10,wochen(k.sterne)>=3,n>=25];
    h+='<p>'+ab.map(function(da,j){return '<span style="display:inline-block;border:1px solid var(--linie);border-radius:999px;padding:4px 10px;margin:3px;'+(da?'background:#fff3b0':'opacity:.45')+'">'+(da?'🏅':'🔒')+' '+esc(x[16+j])+'</span>';}).join('')+'</p>';
    h+='<p class="hinweis">'+esc(x[9])+'</p>';
    if(k.ziel)h+='<p><b>🎯 '+esc(f(x[20],{a:k.ziel.stand,b:k.ziel.ziel}))+'</b></p>'+balken(Math.round(k.ziel.stand/k.ziel.ziel*100))+(k.ziel.belohnung?'<p class="hinweis">'+esc(x[21])+': '+esc(k.ziel.belohnung)+'</p>':'');
    if(n)h+='<button class="btn zweit" id="urk">🏆 '+esc(x[22])+'</button>';
    return h+'</div>';
  }
  /* Die Urkunde ist bewusst deutsch: Sie kann im Ausbildungsbetrieb gezeigt werden. */
  function urkunde(k){
    var d=document.getElementById('urkunde'),n=k.sterne.length;
    if(!d){d=document.createElement('div');d.id='urkunde';document.body.appendChild(d);}
    d.dir='ltr';d.innerHTML='<h1>🏆 Urkunde</h1><p class="name">'+esc(k.kuerzel)+'</p><p>aus der Klasse '+esc(k.klasse)+' hat freiwillig geübt und dabei</p><p class="name">'+n+(n===1?' Stern':' Sterne')+'</p><p>gesammelt. Erreichte Stufe: <b>'+T.de[11+stufe(n)]+'</b></p><p>Datum: '+new Date().toLocaleDateString('de-DE')+'</p><p class="u">Unterschrift der Lehrkraft</p>';
    document.body.classList.add('urk');window.print();
  }
  var st=document.createElement('style');
  st.textContent='#urkunde{display:none}@media print{body.urk>header,body.urk>main{display:none!important}body.urk #urkunde{display:block;text-align:center;border:6px double #13275a;padding:60px 30px;font-size:22px}#urkunde h1{font-size:44px;color:#13275a}#urkunde .name{font-size:32px;font-weight:800}#urkunde .u{margin-top:90px;border-top:1px solid #000;display:inline-block;padding:6px 60px;font-size:16px}}';
  document.head.appendChild(st);
  window.addEventListener('afterprint',function(){document.body.classList.remove('urk');});
  window.PKStern={
    html:function(k,lang){var x=T[lang]||T.de;return ampel(k,x)+sterne(k,x);},
    binden:function(k){var b=document.getElementById('urk');if(b)b.onclick=function(){urkunde(k);};}
  };
})();
