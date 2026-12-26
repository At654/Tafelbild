// Baut in die "Großen Selbsttests" (eigenes Format mit QS/UI/TITS/LT je Sprache) weitere Sprachen ein: Deutsch mit Übersetzung darunter.
//   node tools/selbsttest-mehr/gross.js <Datei...>   (Übersetzungen: tm/<name>.<sprache>.json)
const fs=require('fs'),path=require('path'),vm=require('vm');
const TM={};for(const f of fs.readdirSync(path.join(__dirname,'tm')).sort()){const l=f.split('.').at(-2);TM[l]??={};Object.assign(TM[l],JSON.parse(fs.readFileSync(path.join(__dirname,'tm',f))))}
const KNOPF={vi:'Tiếng Việt',ar:'العربية',tr:'Türkçe',uk:'Українська',pt:'Português',ru:'Русский'};
const LTX={
vi:['1 trên 5','2 trên 6','Nhập','Hết giờ – bạn vẫn chấm bài được',' và ','không có','Câu','đúng','½ điểm','sai','Câu trả lời của bạn:','Đáp án:',['rất tốt','tốt','khá','đạt','kém','rất kém'],'trên','điểm','Thời gian làm:','phút',['Mô-đun','Chủ đề','Điểm']],
ar:['1 من 5','2 من 6','إدخال','انتهى الوقت – يمكنك التقييم مع ذلك',' و ','لا شيء','السؤال','صحيح','½ نقطة','خطأ','إجابتك:','الحل:',['ممتاز','جيد','مقبول','كافٍ','ضعيف','ضعيف جدًا'],'من','نقطة','مدة العمل:','دقيقة',['الوحدة','الموضوع','النقاط']],
tr:['5’ten 1','6’dan 2','Yazın','Süre doldu – yine de değerlendirebilirsin',' ve ','yok','Soru','doğru','½ puan','yanlış','Cevabın:','Çözüm:',['çok iyi','iyi','orta','yeterli','zayıf','yetersiz'],'/','puan','Süre:','dakika',['Modül','Konu','Puan']],
uk:['1 з 5','2 з 6','Введення','Час вийшов — можна все одно оцінити',' і ','немає','Завдання','правильно','½ бала','неправильно','Твоя відповідь:','Розв’язок:',['відмінно','добре','задовільно','достатньо','погано','незадовільно'],'із','балів','Час роботи:','хвилин',['Модуль','Тема','Бали']],
pt:['1 de 5','2 de 6','Escrever','Acabou o tempo – ainda podes avaliar',' e ','nenhuma','Tarefa','certo','½ ponto','errado','A tua resposta:','Solução:',['muito bom','bom','satisfatório','suficiente','insuficiente','mau'],'de','pontos','Tempo gasto:','minutos',['Módulo','Tema','Pontos']],
ru:['1 из 5','2 из 6','Ввод','Время вышло — всё равно можно проверить',' и ','нет','Задание','верно','½ балла','неверно','Твой ответ:','Решение:',['отлично','хорошо','удовлетворительно','достаточно','слабо','плохо'],'из','баллов','Время:','минут',['Модуль','Тема','Баллы']]};
const txt=s=>typeof s==='string'&&/[A-Za-zÄÖÜäöü]{2}/.test(s);
const norm=s=>s.replace(/\s+/g,' ').trim();
const CSS='<style>/*GROSS-UEB*/.gt{display:block;font-weight:normal;color:#7a4a00;font-size:.92em}.gi{font-weight:normal;color:#7a4a00}label.opt .gt{margin-left:36px}.sprachwahl{position:static;flex-wrap:wrap;justify-content:center;padding:8px}</style>';
for(const f of process.argv.slice(2)){
  let h=fs.readFileSync(f,'utf8');
  const zeile=(n)=>{const m=new RegExp('^((?:const|let) '+n+' = )(\\{.*\\})(;.*)$','m').exec(h);if(!m)throw new Error(f+': '+n+' fehlt');return m};
  const lies=m=>vm.runInNewContext('('+m[2]+')');
  const setz=(m,v)=>{h=h.replace(m[0],()=>m[1]+JSON.stringify(v).replace(/<\//g,'<\\/')+m[3])};
  const tr=(s,l)=>{const t=TM[l]?.[norm(s)];if(t===undefined)throw new Error(f+' ['+l+'] fehlt: '+s);return t};
  const sp=(t,l,cls)=>'<span class="'+cls+'" lang="'+l+'"'+(l==='ar'?' dir="rtl"':'')+'>'+t+'</span>';
  const block=(s,l)=>{if(!txt(s))return s;const t=tr(s,l);return t===norm(s)?s:s+' '+sp(t,l,'gt')};
  const inline=(s,l)=>{if(!txt(s))return s;const t=tr(s,l);return t===norm(s)?s:s+' · '+t};
  let m=zeile('QS');const QS=lies(m);
  for(const l in KNOPF)QS[l]=QS.de.map(q=>({...q,q:inline(q.q,l),t:block(q.t,l),...(q.o?{o:q.o.map(x=>block(x,l))}:{}),...(q.e?{e:block(q.e,l)}:{}),...(q.hint?{hint:q.hint}:{})}));
  setz(m,QS);
  m=zeile('UI');const UI=lies(m);
  for(const l in KNOPF){UI[l]={};for(const [k,v] of Object.entries(UI.de)){
    UI[l][k]=!txt(v)?v:k==='title'?v:(k==='li'||k==='mi'||k==='konto')?v+sp(tr(v,l),l,'gt'):['btn','print','restart','rest','done','von','ph','name'].includes(k)?inline(v,l):block(v,l)}}
  setz(m,UI);
  m=zeile('TITS');const TITS=lies(m);
  for(const l in KNOPF){TITS[l]={};for(const [k,v] of Object.entries(TITS.de))TITS[l][k]=inline(v,l)}
  setz(m,TITS);
  const x=/^const LT = \{de:\{[^\n]*$/m.exec(h);
  const ende=h.indexOf('};\n',x.index)+2;const LT=vm.runInNewContext(h.slice(x.index,ende).replace('const LT =','(').replace(/;$/,')'));
  const D=LT.de,z=(a,b)=>a.trim()+' / '+b;
  for(const [l,a] of Object.entries(LTX))LT[l]={e:z(D.e,a[0]),m:z(D.m,a[1]),z:z(D.z,a[2]),zeit:z(D.zeit,a[3]),und:D.und,keine:z(D.keine,a[5]),aufg:z(D.aufg,a[6])+' ',ok:z(D.ok,a[7]),halb:z(D.halb,a[8]),falsch:z(D.falsch,a[9]),deine:z(D.deine,a[10])+' ',loes:z(D.loes,a[11]),
    noten:D.noten.map((n,i)=>z(n,a[12][i])),von:D.von,punkten:D.punkten.replace(' · ','')+' / '+a[14]+' · ',min:z(D.min,a[15])+' ',minuten:D.minuten+' / '+a[16],th:D.th.map((n,i)=>z(n,a[17][i]))};
  h=h.slice(0,x.index)+'const LT = '+JSON.stringify(LT)+';'+h.slice(ende);
  // Lösungstext: Übersetzung der Antwort mit Trennstrich
  h=h.replace("q.o[k-1].replace(/<[^>]+>/g,'')","q.o[k-1].replace(/ <span class=\"gt\"/g,' / <span class=\"gt\"').replace(/<[^>]+>/g,'')");
  h=h.replace(/(<!-- SPRACHWAHL -->[\s\S]*?)(<\/nav>)/,(m0,a,b)=>a.replace(/<button type="button" data-l="(?!de|es)[\s\S]*?<\/button>/g,'')+Object.entries(KNOPF).map(([l,n])=>'<button type="button" data-l="'+l+'" aria-pressed="false">'+n+'</button>').join('')+b);
  if(!h.includes('/*GROSS-UEB*/'))h=h.replace('</head>',()=>CSS+'\n</head>');
  fs.writeFileSync(f,h);console.log(f,'ok');
}
