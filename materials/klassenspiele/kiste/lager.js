/* Das unsichtbare Lager – 1 bis 4 Personen, Fachlageristen (nur Deutsch). */
(function(){
const W=Kiste.W,N=6,ZIEL=5;
const DIR=[[0,-1],[1,0],[0,1],[-1,0]],PFEIL=['⬆️','➡️','⬇️','⬅️'];
const START=[0,N*N-1,N-1,N*(N-1)];
const FARBE=['#ffd34d','#5ec8ff','#8ee39a','#ff9d94'];
const WARE=[['📦','Kartons'],['🔩','Schrauben'],['🛢️','Fässer'],['🧴','Reiniger'],['🔋','Batterien'],['🧻','Papierrollen'],['🪛','Werkzeug'],['🧤','Handschuhe'],['💡','Leuchtmittel'],['🛞','Reifen'],['🥫','Konserven'],['🎨','Farbeimer']];
/* [Frage, richtig, falsch, falsch] */
const FRAGEN=[
['Wie berechnet man den Meldebestand?','Tagesverbrauch × Lieferzeit + Mindestbestand','Höchstbestand − Mindestbestand','Tagesverbrauch + Lieferzeit'],
['Tagesverbrauch 20 Stück, Lieferzeit 5 Tage, Mindestbestand 40 Stück. Meldebestand?','140 Stück','100 Stück','240 Stück'],
['Tagesverbrauch 15 Stück, Lieferzeit 4 Tage, Mindestbestand 30 Stück. Meldebestand?','90 Stück','60 Stück','49 Stück'],
['Meldebestand 200, Mindestbestand 50, Tagesverbrauch 30. Wie lang darf die Lieferzeit höchstens sein?','5 Tage','6 Tage','8 Tage'],
['Wozu dient der Mindestbestand (eiserne Bestand)?','Reserve für Lieferprobleme und Störungen','Platz sparen im Lager','Er wird jeden Tag zuerst verkauft'],
['Was passiert, wenn der Meldebestand erreicht ist?','Es wird nachbestellt','Das Lager wird geschlossen','Die Inventur beginnt'],
['Höchstbestand 500, aktueller Bestand 180. Wie viel passt noch ins Lager?','320 Stück','380 Stück','680 Stück'],
['Anfangsbestand 100, Endbestand 60. Durchschnittlicher Lagerbestand (einfach)?','80 Stück','160 Stück','40 Stück'],
['Jahresverbrauch 1200, durchschnittlicher Lagerbestand 100. Umschlagshäufigkeit?','12','100','1100'],
['Umschlagshäufigkeit 12. Durchschnittliche Lagerdauer (360 Tage)?','30 Tage','12 Tage','48 Tage'],
['Auf eine Palette passen 4 Lagen mit je 8 Kartons. Wie viele Kartons?','32','12','28'],
['200 Kartons, je Palette 40 Kartons. Wie viele Paletten?','5','4','8'],
['130 Kartons, je Palette 24. Wie viele Paletten brauchst du?','6','5','7'],
['Welche Grundfläche hat eine Europalette?','1200 × 800 mm','1000 × 1000 mm','1200 × 1000 mm'],
['Eine Palette wiegt 25 kg, darauf 30 Kartons zu je 10 kg. Gesamtgewicht?','325 kg','300 kg','55 kg'],
['Regalfach trägt 600 kg. Eine Kiste wiegt 45 kg. Wie viele Kisten höchstens?','13','14','15'],
['Ein Karton ist 40 × 30 cm. Wie viele passen in einer Lage auf eine Europalette?','8','6','12'],
['Was bedeutet FIFO?','Zuerst eingelagert, zuerst ausgelagert','Zuletzt eingelagert, zuerst ausgelagert','Das Schwerste nach oben'],
['Was bedeutet FEFO?','Was zuerst abläuft, geht zuerst raus','Was am teuersten ist, geht zuerst raus','Was zuletzt kam, geht zuerst raus'],
['Was steht auf einer Pickliste?','Artikel, Menge und Lagerplatz für den Auftrag','Die Urlaubstage der Mitarbeiter','Nur der Verkaufspreis'],
['Was ist „Kommissionieren“?','Ware nach Auftrag zusammenstellen','Ware beim Zoll anmelden','Leere Paletten reparieren'],
['Prinzip „Mann zur Ware“ heißt:','Die Person geht zum Lagerplatz','Die Ware fährt automatisch zur Person','Nur Männer dürfen kommissionieren'],
['Bei der chaotischen Lagerhaltung …','bekommt Ware irgendeinen freien Platz, das System merkt ihn sich','liegt alles ungeordnet auf dem Boden','hat jeder Artikel immer denselben Platz'],
['Wo liegen Schnelldreher am besten?','Nah am Versand, in Griffhöhe','Ganz oben hinten','Im Keller'],
['GHS-Zeichen „Flamme“ bedeutet:','entzündbar','ätzend','giftig'],
['GHS-Zeichen „Totenkopf“ bedeutet:','akut giftig','explosiv','umweltgefährlich'],
['GHS-Zeichen mit Flüssigkeit, die Hand und Metall angreift:','ätzend','entzündbar','Gas unter Druck'],
['GHS-Zeichen „toter Fisch und Baum“:','gewässergefährdend','brandfördernd','ätzend'],
['GHS-Zeichen „explodierende Bombe“:','explosiv','Gas unter Druck','giftig'],
['Welche Farbe und Form hat ein Verbotszeichen?','rot, rund','gelb, dreieckig','blau, rund'],
['Welche Farbe und Form hat ein Warnzeichen?','gelb, dreieckig','grün, viereckig','rot, rund'],
['Welche Farbe haben Rettungszeichen (z. B. Notausgang)?','grün','blau','gelb'],
['Du prüfst bei der Warenannahme zuerst, noch beim Fahrer:','Anschrift, Anzahl der Packstücke und äußere Schäden','jedes einzelne Stück im Karton','den Verkaufspreis'],
['Eine Palette ist bei der Anlieferung beschädigt. Was tust du?','Schaden auf dem Frachtbrief vermerken und unterschreiben lassen','Ohne Vermerk unterschreiben','Die Ware wegwerfen'],
['Was ist bei der Inventur zu tun?','Bestände zählen, messen, wiegen','Nur neue Ware bestellen','Die Regale streichen'],
['Wer darf im Betrieb einen Gabelstapler fahren?','Ausgebildete Personen mit schriftlichem Auftrag, ab 18','Jeder mit Pkw-Führerschein','Jede Person ab 16'],
];
const rc=p=>[p%N,Math.floor(p/N)];
const nach=(p,d)=>{const [x,y]=rc(p),a=x+DIR[d][0],b=y+DIR[d][1];return a<0||b<0||a>=N||b>=N?-1:b*N+a;};
const kante=(a,b)=>Math.min(a,b)+'-'+Math.max(a,b);
function weg(von,ziel,waende,folge){
  const erst={[von]:-1},q=[von];
  while(q.length){const p=q.shift();for(const d of folge){const n=nach(p,d);if(n<0||n in erst||waende.has(kante(p,n)))continue;erst[n]=p===von?d:erst[p];if(n===ziel)return erst[n];q.push(n);}}
  return -1;
}
function waendeBauen(ctx){
  const alle=[];for(let p=0;p<N*N;p++)for(const d of [1,2]){const n=nach(p,d);if(n>=0)alle.push(kante(p,n));}
  const w=new Set();
  for(const k of ctx.misch(alle)){if(w.size>=14)break;w.add(k);
    for(let p=1;p<N*N;p++)if(weg(0,p,w,[0,1,2,3])<0){w.delete(k);break;}}
  return [...w];
}
function neuerAuftrag(s,i,ctx){
  const frei=[];for(let p=0;p<N*N;p++)if(!START.includes(p)&&p!==s.pos[i])frei.push(p);
  s.auftrag[i]={feld:frei[ctx.rnd(frei.length)],ware:ctx.rnd(WARE.length)};
}
function weiter(s){s.schritte=0;s.dran=(s.dran+1)%s.n;}

const CSS=`
.lg-brett{display:grid;grid-template-columns:repeat(6,1fr);gap:4px;max-width:420px;margin:10px auto;direction:ltr}
.lg-feld{position:relative;aspect-ratio:1;background:#19294f;border-radius:6px;display:flex;align-items:center;justify-content:center;flex-wrap:wrap;font-size:clamp(18px,6vw,30px);line-height:1}
.lg-ziel{outline:3px dashed #ffd34d;outline-offset:-3px}
.lg-start{box-shadow:inset 0 -5px 0 var(--f)}
.lg-figur{width:58%;height:58%;border-radius:50%;background:var(--f);color:#14264f;font:900 15px system-ui,sans-serif;display:flex;align-items:center;justify-content:center;border:2px solid #fff;z-index:2}
.lg-figur+.lg-figur{position:absolute;right:0;bottom:0;width:45%;height:45%}
.lg-ware{position:absolute;opacity:.95}
.lg-figur~.lg-ware,.lg-ware.lg-klein{top:1px;left:1px;font-size:14px;z-index:3}
.lg-wand{position:absolute;background:#ff5a47;border-radius:4px;z-index:4;animation:lgWeg 2.8s forwards}
@keyframes lgWeg{0%,70%{opacity:1}100%{opacity:0}}
.lg-liste{display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin:8px 0}
.lg-karte{background:#19294f;border-radius:10px;padding:8px;border-left:8px solid var(--f);font-size:14px}
.lg-pad{display:grid;grid-template-columns:repeat(3,72px);gap:8px;justify-content:center;direction:ltr}
.lg-pad button{min-height:56px;border:0;border-radius:12px;background:#e8edfb;font-size:26px;cursor:pointer}
.lg-pad button:disabled{opacity:.3}
.lg-info{text-align:center;font-weight:700;min-height:1.4em}`;

let zuletzt=[];
function lagerfrage(esc,ton,cb){
  let k;do{k=Math.floor(Math.random()*FRAGEN.length);}while(zuletzt.includes(k));
  zuletzt.push(k);if(zuletzt.length>15)zuletzt.shift();
  const [f,...o]=FRAGEN[k],perm=[0,1,2].sort(()=>Math.random()-.5);
  const d=document.createElement('div');d.className='kiOverlay';
  d.innerHTML=`<div class="kiKarte" role="dialog" aria-modal="true"><p class="kiKopf">Lagerfrage · richtig = 1 Schritt extra</p><h3>${esc(f)}</h3>${perm.map(j=>`<button class="kiBtn kiHell" data-k="${j}">${esc(o[j])}</button>`).join('')}<div aria-live="polite"></div></div>`;
  document.body.appendChild(d);
  d.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{
    const ok=b.dataset.k==='0';
    d.querySelectorAll('[data-k]').forEach(x=>{x.disabled=true;if(x.dataset.k==='0')x.classList.add('kiGut');});
    if(!ok)b.classList.add('kiSchlecht');ton(ok?660:200,.25);
    const e=d.querySelector('[aria-live]');e.innerHTML=`<p><b>${ok?'Richtig!':'Leider falsch. Richtig ist: '+esc(o[0])}</b></p><button class="kiBtn">Würfeln</button>`;
    e.firstElementChild.nextElementSibling.onclick=()=>{d.remove();cb(ok);};
    e.scrollIntoView({block:'nearest'});
  });
}

Kiste.spiel({
  stufen:true,
  icon:'📦',name:W('Das unsichtbare Lager'),nurDeutsch:true,min:1,max:4,botPause:900,
  kurz:W('Hole deine Aufträge aus dem Lager. Aber Vorsicht: Die Regalwände sind unsichtbar!'),
  regeln:W('<li>Würfle und gehe Feld für Feld zu deiner Ware.</li><li>Zwischen manchen Feldern steht eine unsichtbare Wand.</li><li>Stößt du dagegen, leuchtet sie kurz auf. Du musst zurück zu deinem Startplatz.</li><li>Merke dir alle Wände, auch die von den anderen!</li><li>Ware erreicht: 1 Auftrag fertig. Danach ist die nächste Person dran.</li><li>Wer zuerst 5 Aufträge hat, gewinnt.</li><li>Im Unterricht: Beantworte die Lagerfrage richtig, dann darfst du 1 Schritt mehr gehen.</li>'),
  start(n,ctx){
    const s={n,dran:0,schritte:0,wurf:0,waende:waendeBauen(ctx),bekannt:[],blitz:null,meldung:'',pos:START.slice(0,n),punkte:Array(n).fill(0),auftrag:[],sieger:-1};
    for(let i=0;i<n;i++)neuerAuftrag(s,i,ctx);
    return s;
  },
  dran(s){return [s.dran];},
  sicht(s){const c=Object.assign({},s);delete c.waende;return c;},
  zug(s,i,a,ctx){
    if(!a||i!==s.dran||s.sieger>=0)return false;
    if(a.a==='wurf'&&s.schritte===0){
      s.wurf=1+ctx.rnd(4);s.schritte=s.wurf+(a.bonus===true?1:0);s.blitz=null;s.meldung='';return true;
    }
    if(a.a==='halt'&&s.schritte>0){weiter(s);return true;}
    if(a.a!=='geh'||!s.schritte||![0,1,2,3].includes(a.d))return false;
    const von=s.pos[i],nz=nach(von,a.d);
    if(nz<0)return false;
    const k=kante(von,nz);
    if(s.waende.includes(k)){
      if(!s.bekannt.includes(k))s.bekannt.push(k);
      s.blitz=k;s.pos[i]=START[i];s.meldung='bumm';s.wer=i;weiter(s);return true;
    }
    s.pos[i]=nz;s.schritte--;s.meldung='';
    if(nz===s.auftrag[i].feld){
      s.punkte[i]++;s.meldung='ware';s.wer=i;
      if(s.punkte[i]>=ZIEL){s.sieger=i;s.schritte=0;return true;}
      neuerAuftrag(s,i,ctx);weiter(s);return true;
    }
    if(!s.schritte)weiter(s);
    return true;
  },
  bot(s,i,ctx){
    if(!s.schritte)return {a:'wurf'};
    const von=s.pos[i];
    const moeglich=[0,1,2,3].filter(d=>nach(von,d)>=0);
    /* Der Computer merkt sich nur gezeigte Wände und vergisst manchmal eine. */
    const w=new Set(s.bekannt.filter(()=>ctx.profi||ctx.rnd(10)<(ctx.anfaenger?7:8)));
    let d=ctx.profi||ctx.rnd(ctx.anfaenger?6:12)?weg(von,s.auftrag[i].feld,w,ctx.misch([0,1,2,3])):-1;
    if(d<0)d=moeglich[ctx.rnd(moeglich.length)];
    return {a:'geh',d};
  },
  ende(s){return s.sieger<0?null:{sieger:[s.sieger],text:W('{z} Aufträge erledigt.'),vars:{z:ZIEL}};},
  zeichne(el,s,api){
    if(!document.getElementById('lg-css')){const st=document.createElement('style');st.id='lg-css';st.textContent=CSS;document.head.appendChild(st);}
    const zeigIch=api.ich>=0&&api.ich<s.n?api.ich:s.dran;
    const felder=[];
    for(let p=0;p<N*N;p++){
      let h='',kl='lg-feld',stil='';
      const si=START.indexOf(p);if(si>=0&&si<s.n){kl+=' lg-start';stil=`--f:${FARBE[si]}`;}
      s.pos.forEach((q,i)=>{if(q===p)h+=`<span class="lg-figur" style="--f:${FARBE[i]}">${i+1}</span>`;});
      s.auftrag.forEach((a,i)=>{if(a.feld!==p||s.sieger>=0)return;if(i===zeigIch){kl+=' lg-ziel';h+=`<span class="lg-ware" aria-label="${WARE[a.ware][1]}">${WARE[a.ware][0]}</span>`;}});
      if(s.blitz){const [a,b]=s.blitz.split('-').map(Number);
        if(p===a)h+=`<span class="lg-wand" style="${b-a===1?'right:-5px;top:0;bottom:0;width:6px':'bottom:-5px;left:0;right:0;height:6px'}"></span>`;}
      felder.push(`<div class="${kl}" style="${stil}">${h}</div>`);
    }
    const karten=s.pos.map((_,i)=>{const a=s.auftrag[i];return `<div class="lg-karte" style="--f:${FARBE[i]}"><b>${i+1} · ${api.esc(api.spieler[i].name)}</b><br>${'✅'.repeat(s.punkte[i])}${'⬜'.repeat(ZIEL-s.punkte[i])}<br>holt ${WARE[a.ware][0]} ${WARE[a.ware][1]}</div>`;}).join('');
    const info=s.meldung==='bumm'?`💥 ${api.esc(api.spieler[s.wer].name)}: Wand! Zurück zum Start.`:s.meldung==='ware'?`✅ ${api.esc(api.spieler[s.wer].name)}: Auftrag erledigt!`:s.schritte?`🎲 ${s.wurf} gewürfelt · noch ${s.schritte} Schritt${s.schritte===1?'':'e'}`:'';
    let tasten='';
    if(api.darf){
      if(!s.schritte)tasten='<button class="kiBtn" id="lg-wurf">🎲 Würfeln</button>';
      else{const von=s.pos[s.dran];
        tasten=`<div class="lg-pad">${[null,0,null,3,'h',1,null,2,null].map(d=>d===null?'<span></span>':d==='h'?'<button id="lg-halt" aria-label="Zug beenden" title="Zug beenden">✋</button>':`<button data-d="${d}" aria-label="${['hoch','rechts','runter','links'][d]}" ${nach(von,d)<0?'disabled':''}>${PFEIL[d]}</button>`).join('')}</div>`;}
    }
    el.innerHTML=`<p class="lg-info" aria-live="polite">${info}</p><div class="lg-brett">${felder.join('')}</div>${tasten}<div class="lg-liste">${karten}</div>`;
    const w=el.querySelector('#lg-wurf');
    if(w)w.onclick=()=>{
      if(!api.klasse){api.send({a:'wurf'});return;}
      if(document.querySelector('.kiOverlay'))return;
      lagerfrage(api.esc,api.ton,ok=>api.send({a:'wurf',bonus:ok}));
    };
    const h=el.querySelector('#lg-halt');if(h)h.onclick=()=>api.send({a:'halt'});
    el.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>api.send({a:'geh',d:+b.dataset.d}));
    if(s.meldung==='bumm')api.ton(150,.3);else if(s.meldung==='ware')api.ton(780,.25);
  },
});
})();
