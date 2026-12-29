/* Gemeinsam für Würfelrunde und Fallkarten: Hilfe-Wahl, Rollen, Satzstarter, Vorbereitungsminute, Abschlussrunde. */
const LN={vi:"Tiếng Việt",ar:"العربية",tr:"Türkçe",es:"Español",pt:"Português",uk:"Українська",ru:"Русский"};
const LANGS=Object.keys(LN);
const COL=["#1f6feb","#d1497b","#1a8f4c","#7a3fc4"];
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const tx=(s,l)=>`<span class="tx" lang="${l}" dir="${l==="ar"?"rtl":"ltr"}">${esc(s)}</span>`;
/* Reihenfolge je Zeile: de, vi, ar, tr, es, pt, uk, ru */
const U={
 help:["Brauchst du Hilfe?","Bạn có cần trợ giúp không?","هل تحتاج إلى مساعدة؟","Yardıma ihtiyacın var mı?","¿Necesitas ayuda?","Precisas de ajuda?","Тобі потрібна допомога?","Тебе нужна помощь?"],
 s1:["In meinem Betrieb …","Ở doanh nghiệp của tôi …","في الشركة التي أعمل فيها …","Benim işletmemde …","En mi empresa …","Na minha empresa …","На моєму підприємстві …","На моём предприятии …"],
 s2:["Ich würde der Kundin sagen: …","Tôi sẽ nói với khách: …","سأقول للزبونة: …","Müşteriye şunu derdim: …","A la clienta le diría: …","Diria à cliente: …","Я сказав(ла) б покупчині: …","Я бы сказал(а) покупательнице: …"],
 s3:["Das bedeutet, dass …","Điều đó có nghĩa là …","هذا يعني أن …","Bu şu demek: …","Eso significa que …","Isso significa que …","Це означає, що …","Это значит, что …"],
 s4:["Zum Beispiel …","Ví dụ …","على سبيل المثال …","Örneğin …","Por ejemplo …","Por exemplo …","Наприклад …","Например …"],
 s5:["Das ist wichtig, weil …","Điều này quan trọng vì …","هذا مهم لأن …","Bu önemli, çünkü …","Es importante porque …","Isto é importante porque …","Це важливо, тому що …","Это важно, потому что …"],
 r1:["Nachfragen: Stelle eine Nachfrage („Warum?“, „Ein Beispiel bitte.“).","Hỏi thêm: đặt một câu hỏi phụ („Tại sao?“, „Cho ví dụ.“).","الأسئلة الإضافية: اطرح سؤالًا إضافيًا («لماذا؟»، «مثالًا من فضلك»).","Ek soru: bir soru daha sor (“Neden?”, “Bir örnek lütfen.”).","Repreguntas: haz una pregunta más («¿Por qué?», «Un ejemplo, por favor»).","Perguntas extra: faz mais uma pergunta («Porquê?», «Um exemplo, por favor»).","Уточнення: постав додаткове запитання («Чому?», «Приклад, будь ласка»).","Уточнения: задай дополнительный вопрос («Почему?», «Пример, пожалуйста»)."],
 r2:["Fachbegriffe: Welche Fachwörter hast du gehört?","Thuật ngữ: bạn đã nghe thấy những từ chuyên môn nào?","المصطلحات: ما الكلمات المهنية التي سمعتها؟","Meslek terimleri: hangi terimleri duydun?","Vocabulario: ¿qué términos técnicos has oído?","Vocabulário: que termos técnicos ouviste?","Фахові слова: які терміни ти почув(ла)?","Термины: какие профессиональные слова ты услышал(а)?"],
 r3:["Auftreten: Blickkontakt? Ganze Sätze?","Phong thái: có nhìn vào mắt không? Nói thành câu không?","الأداء: هل هناك تواصل بصري؟ جمل كاملة؟","Duruş: göz teması var mı? Tam cümleler mi?","Actitud: ¿contacto visual? ¿frases completas?","Postura: contacto visual? Frases completas?","Поведінка: зоровий контакт? Повні речення?","Поведение: зрительный контакт? Полные предложения?"],
 prep:["1 Minute Stichworte notieren","1 phút ghi từ khóa","دقيقة واحدة لتدوين رؤوس أقلام","1 dakika anahtar sözcük yaz","1 minuto para anotar palabras clave","1 minuto para anotar palavras-chave","1 хвилина на ключові слова","1 минута на ключевые слова"],
 hard:["Abschlussrunde: Welche Frage war am schwersten? Antippen!","Vòng cuối: câu nào khó nhất? Hãy chạm vào!","الجولة الختامية: أي سؤال كان الأصعب؟ اضغط عليه!","Kapanış turu: en zor soru hangisiydi? Dokun!","Ronda final: ¿qué pregunta fue la más difícil? ¡Tócala!","Ronda final: qual foi a pergunta mais difícil? Toca nela!","Підсумок: яке запитання було найважчим? Торкнися!","Итог: какой вопрос был самым трудным? Нажми!"]
};
const UI={};["de",...LANGS].forEach((l,i)=>{UI[l]={};for(const k in U)UI[l][k]=U[k][i]});
const both=(k,l)=>esc(UI.de[k])+(l?tx(UI[l][k],l):"");

/* Setup: je Person Name, Hilfe ja/nein, Sprache */
function setupPeople(box,set){
 const draw=()=>{box.innerHTML=Array.from({length:set.n},(_,i)=>{const p=set.p[i]||(set.p[i]={name:"",help:false,lg:""});
  return `<div class="pers" style="border-color:${COL[i]}"><input data-i="${i}" placeholder="Vorname ${i+1}" value="${esc(p.name)}">
  <div class="chips"><b>Brauchst du Hilfe?</b><button data-i="${i}" data-h="0" class="${p.help?'':'on'}">Nein</button><button data-i="${i}" data-h="1" class="${p.help?'on':''}">Ja</button></div>
  ${p.help?`<div class="chips">${LANGS.map(l=>`<button data-i="${i}" data-l="${l}" class="${p.lg===l?'on':''}">${LN[l]}</button>`).join("")}</div><div class="hint">${p.lg?tx(UI[p.lg].help,p.lg):"Wähle deine Sprache (oder nur Satzanfänge auf Deutsch)."}</div>`:""}</div>`}).join("")};
 box.oninput=e=>{if(e.target.dataset.i!==undefined&&e.target.tagName==="INPUT")set.p[+e.target.dataset.i].name=e.target.value};
 box.onclick=e=>{const b=e.target.closest("button");if(!b)return;const p=set.p[+b.dataset.i];
  if(b.dataset.h!==undefined){p.help=b.dataset.h==="1";if(!p.help)p.lg=""}else p.lg=p.lg===b.dataset.l?"":b.dataset.l;draw()};
 draw();
}
const people=set=>set.p.slice(0,set.n).map((p,i)=>({name:p.name.trim()||"Person "+(i+1),help:p.help,lg:p.help?p.lg:"",log:[]}));

function starters(p){return p.help?`<div class="starter"><b>Satzanfänge</b><ul>${["s1","s2","s3","s4","s5"].map(k=>`<li>${both(k,p.lg)}</li>`).join("")}</ul></div>`:""}
/* Rollen für den Prüfungsausschuss, wechseln mit jeder Runde */
function roles(players,cur,turn){
 const others=players.map((_,i)=>i).filter(i=>i!==cur), m=others.map(()=>[]);
 ["r1","r2","r3"].forEach((r,k)=>m[(k+turn)%others.length].push(r));
 return `<div class="roles">${others.map((i,j)=>`<div style="border-color:${COL[i]}"><b style="color:${COL[i]}">${esc(players[i].name)}</b>${m[j].length?m[j].map(r=>`<p>${both(r,players[i].lg)}</p>`).join(""):"<p>Zuhören und mitbewerten.</p>"}</div>`).join("")}</div>`;
}
let prepT=null;
function prep(box,p){
 clearInterval(prepT);
 box.innerHTML=`<button type="button" class="prepb">✏️ ${both("prep",p.lg)}</button>`;
 box.firstChild.onclick=()=>{let s=60;box.innerHTML=`<div class="prept" aria-live="off">⏱ <b>60</b> s</div><textarea rows="3" placeholder="Stichworte …" aria-label="Stichworte"></textarea>`;
  const b=box.querySelector("b");prepT=setInterval(()=>{b.textContent=--s;if(s<=0){clearInterval(prepT);box.querySelector(".prept").textContent="🗣 Jetzt antworten!"}},1000)};
}
/* Abschlussrunde: schwerste Frage des Tisches groß zeigen */
function hardRound(box,items,players){
 const lg=(players.find(p=>p.lg)||{}).lg||"";
 if(!items.length){box.innerHTML="";return}
 box.innerHTML=`<div class="box noprint"><h2>${both("hard",lg)}</h2><div class="hardlist">${items.map((x,i)=>`<button data-i="${i}">${esc(x.q)}</button>`).join("")}</div><div class="hardq hidden"></div></div>`;
 box.querySelector(".hardlist").onclick=e=>{const b=e.target.closest("button");if(!b)return;const x=items[+b.dataset.i],d=box.querySelector(".hardq");
  box.querySelectorAll(".hardlist button").forEach(y=>y.classList.toggle("on",y===b));d.classList.remove("hidden");d.innerHTML=`<p class="q">${esc(x.q)}</p>${lg&&x.t&&x.t[lg]?tx(x.t[lg],lg):""}<p class="hint">Diese Frage klärt ihr gemeinsam in der Klasse.</p>`};
}
/* Lösung: Deutsch, darunter wählbare Sprache */
function solution(box,de,tr,lg){
 const avail=LANGS.filter(l=>tr&&tr[l]);if(!avail.includes(lg))lg="";
 box.innerHTML=`<div class="chips">${avail.map(l=>`<button type="button" data-l="${l}" class="${l===lg?'on':''}">${LN[l]}</button>`).join("")}</div><ul>${de.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>${lg?`<ul class="tx" lang="${lg}" dir="${lg==="ar"?"rtl":"ltr"}">${tr[lg].map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}`;
 box.querySelector(".chips").onclick=e=>{const b=e.target.closest("button");if(b)solution(box,de,tr,b.dataset.l===lg?"":b.dataset.l)};
}
