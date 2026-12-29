/* Bewegte Grafiken zum Modulfilm (modulfilm.js). Jede Funktion bekommt den Fortschritt p (0–1)
   und die Sekunden s der Szene und liefert ein SVG. Alles hängt nur an der Zeit: Tafel und Handys zeigen dasselbe. */
(function(){"use strict";
const c=v=>Math.max(0,Math.min(1,v));
const ein=(p,a,d=.08)=>c((p-a)/d);
const T=(x,y,t,o={})=>`<text x="${x}" y="${y}" font-size="${o.g||14}" fill="${o.f||'#111'}" font-weight="${o.w||700}" text-anchor="${o.a||'middle'}" opacity="${o.o==null?1:o.o}">${t}</text>`;
const R=(x,y,w,h,f,o={})=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r==null?8:o.r}" fill="${f}" opacity="${o.o==null?1:o.o}" ${o.s?`stroke="${o.s}" stroke-width="${o.sw||3}"`:''}/>`;
const G=(o,i,dy=0)=>`<g opacity="${o}" transform="translate(0 ${dy+(1-o)*14})">${i}</g>`;
const svg=i=>`<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg">${R(0,0,400,220,'#fff',{r:14})}${i}</svg>`;
const frage=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${1+.12*Math.sin(s*4)})">${T(0,12,'❓',{g:36})}</g>`;

/* ---- Modul 6: Grundriss ---- */
function laden(extra){
 let o=R(10,10,380,200,'#f8fafc',{s:'#334155'});
 for(const x of [90,160,230]) o+=R(x,62,34,96,'#cbd5e1');
 o+=R(60,18,260,22,'#cbd5e1')+R(352,48,26,108,'#cbd5e1')+R(22,48,26,108,'#cbd5e1');
 return o+(extra||'')+R(270,168,62,24,'#f5b301')+T(301,185,'Kasse',{g:12})+T(358,206,'Eingang ⬆',{g:11});
}
const WEG=[[362,196],[338,160],[338,52],[200,52],[66,52],[66,170],[200,176],[260,180],[300,200]];
function punkt(q){
 const l=WEG.slice(1).map((b,i)=>Math.hypot(b[0]-WEG[i][0],b[1]-WEG[i][1]));
 let d=c(q)*l.reduce((a,b)=>a+b);
 for(let i=0;i<l.length;i++){if(d<=l[i]){const a=WEG[i],b=WEG[i+1],f=d/l[i];return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];}d-=l[i];}
 return WEG[WEG.length-1];
}
const spur=q=>{const n=40,a=[];for(let i=0;i<=n;i++)a.push(punkt(q*i/n).join(','));return `<polyline points="${a.join(' ')}" fill="none" stroke="#e11d48" stroke-width="3" stroke-dasharray="7 6"/>`;};
const kunde=q=>{const [x,y]=punkt(q);return T(x,y+9,'🚶',{g:26});};

const chips=(x,y,g=1)=>`<g transform="translate(${x} ${y}) scale(${g})"><path d="M-15-32 L15-32 L19 4 L-19 4Z" fill="#dc2626"/>${R(-15,-22,30,14,'#fde047',{r:3})}${T(0,-11,'CHIPS',{g:9})}</g>`;
const B={
m6_raetsel:(p,s)=>svg(laden(T(40,36,'🥛',{g:24})+frage(200,112,s))+spur(ein(p,.2,.7))+kunde(ein(p,.2,.7))),
m6_lauf:p=>{const q=ein(p,.08,.8);return svg(laden()+spur(q)+kunde(q));},
m6_zonen:p=>{const a=ein(p,.1),b=ein(p,.5);return svg(laden(
 G(a,R(320,46,62,112,'#f97316',{o:.55})+R(86,146,184,16,'#f97316',{o:.55})+R(262,160,78,40,'#f97316',{o:.55})+T(351,106,'🔥',{g:28}))+
 G(b,R(16,14,60,150,'#38bdf8',{o:.55})+R(124,66,104,76,'#38bdf8',{o:.55})+T(46,110,'❄️',{g:28})+T(176,112,'❄️',{g:28})))+spur(1));},
m6_plan:p=>{const a=ein(p,.08),b=ein(p,.45);return svg(laden(
 G(a,R(16,14,70,40,'#fff',{s:'#0284c7'})+T(51,44,'🥛',{g:26}))+
 G(b,T(301,163,'🍫🍬',{g:20})+T(177,176,'🍪',{g:20})+T(107,176,'🥤',{g:20})))+spur(ein(p,.1,.75))+kunde(ein(p,.1,.75)));},

/* ---- Modul 7 ---- */
m7_raetsel:(p,s)=>svg(G(ein(p,.05),T(110,100,'🍝',{g:64})+T(196,100,'🥫',{g:64}))+G(ein(p,.4),chips(110,178,1.3)+T(160,180,'➡️',{g:26})+R(196,140,80,50,'#f5b301')+T(236,172,'Kasse'))+frage(330,100,s)),
m7_traeger:p=>{let o='';
 const n=(i,x,name,bild)=>o+=G(ein(p,.06+i*.18),R(x,20,88,180,'#f1f5f9')+bild+T(x+44,192,name,{g:14}));
 let r='';for(let y=50;y<=140;y+=30)r+=R(22,y+16,70,5,'#475569',{r:2})+T(57,y+14,'🥫🥫🥫',{g:15});
 n(0,13,'Regal',r);
 n(1,109,'Gondel',R(148,48,10,112,'#475569',{r:2})+[60,92,124].map(y=>R(119,y+14,68,5,'#475569',{r:2})+T(136,y+12,'🧴',{g:17})+T(170,y+12,'🧴',{g:17})).join(''));
 n(2,205,'Vitrine',R(216,62,66,70,'#bae6fd',{s:'#475569',o:.8})+T(249,108,'⌚💍',{g:22})+R(224,132,50,30,'#475569',{r:2}));
 n(3,301,'Ständer',R(343,62,5,100,'#475569',{r:2})+R(312,62,66,5,'#475569',{r:2})+T(328,100,'👕',{g:26})+T(362,100,'🧥',{g:26})+R(322,160,46,5,'#475569',{r:2}));
 return svg(o);},
m7_verbund:p=>{const a=ein(p,.08),b=ein(p,.45);return svg(
 G(a,R(14,18,176,184,'#f1f5f9')+T(102,44,'Warengruppe')+T(102,104,'🍝🍝🍝',{g:40})+T(102,160,'🍝🍝🍝',{g:40}))+
 G(b,R(210,18,176,184,'#dcfce7')+T(298,44,'Verbund')+T(254,120,'🍝',{g:48})+T(298,114,'➕',{g:20})+T(342,120,'🥫',{g:48})+T(298,178,'🧀',{g:40})));},
m7_zweit:p=>{const q=ein(p,.25,.3),q2=ein(p,.65,.25);
 return svg(R(20,30,150,170,'#f1f5f9')+[70,120,170].map(y=>R(30,y+6,130,5,'#475569',{r:2})).join('')+[58,95,132].map(x=>chips(x,74)).join('')+T(95,120,'🥫🥫🥫',{g:28})+T(95,170,'🥤🥤🥤',{g:28})+T(95,23,'Stammplatz',{g:13})+
 R(268,140,112,60,'#f5b301')+T(324,176,'Kasse')+chips(95+229*q,74+62*q-40*Math.sin(Math.PI*q))+T(324,100,'2. Platz',{g:13,o:q})+
 G(q2,R(190,130,60,70,'#fecaca')+chips(220,168)+T(220,192,'Display',{g:12})));},

/* ---- Modul 8: Regal ---- */
m8_raetsel:(p,s)=>svg(regal()+T(70,130,'🧍',{g:120})+`<line x1="95" y1="65" x2="${95+105*ein(p,.15,.25)}" y2="${65+22*ein(p,.15,.25)}" stroke="#e11d48" stroke-width="4" stroke-dasharray="8 6"/>`+G(ein(p,.45),T(262,92,'🥣 4,99 €',{g:19}))+G(ein(p,.65),T(262,194,'🥣 1,99 €',{g:19}))+frage(372,110,s)),
m8_zonen:p=>{const z=[['Reckzone','über 1,70 m','#bae6fd',''],['Sichtzone','1,20 – 1,70 m','#fdba74','🔥'],['Greifzone','0,70 – 1,20 m','#fdba74','🔥'],['Bückzone','unter 0,70 m','#bae6fd','']];
 return svg(z.map((x,i)=>G(ein(p,.08+i*.18),R(40,14+i*50,320,44,x[2])+T(56,42+i*50,x[0],{a:'start',g:18})+T(270,41+i*50,x[1],{g:14,w:600})+T(344,44+i*50,x[3],{g:22}))).join(''));},
m8_was:p=>{const z=[['','Reck'],['💎 🆕 🏷️','Sicht'],['🍫 🍬','Greif'],['🧃 🥔 🧂','Bück']];
 return svg(regal()+z.map((x,i)=>x[0]?G(ein(p,i===1?.1:i===2?.4:.65),T(260,45+i*50,x[0],{g:28})):'').join('')+z.map((x,i)=>T(60,44+i*50,x[1])).join(''));},
m8_band:p=>{const q=ein(p,.45,.12),F=['#ef4444','#22c55e','#3b82f6','#a855f7'];let o='';
 for(let z=0;z<4;z++)for(let k=0;k<4;k++){o+=R(62+k*72,12+z*46,64,38,F[z],{o:1-q,r:5})+R(62+k*72,12+z*46,64,38,F[k],{o:q,r:5});}
 return svg(o+T(200,211,q<.5?'➡️ Bandplatzierung':'⬇️ Blockplatzierung'));},
m8_pflege:p=>{const q=ein(p,.25,.4);let o=regal();
 for(let k=0;k<6;k++){const l=k===2||k===4;o+=T(96+k*46,95+(l?0:-12*(1-q)),'🧴',{g:30,o:l?q:1});}
 return svg(o+G(ein(p,.7),T(200,190,'✅ voll · vorne · sauber',{g:18,f:'#166534'})));},

/* ---- Modul 9 ---- */
m9_raetsel:(p,s)=>svg(R(14,18,160,184,'#f1f5f9')+T(94,44,'nur Socken')+[0,1,2,3].map(i=>G(ein(p,.1+i*.1),T(94,84+i*36,'🧦🧦🧦',{g:28}))).join('')+R(226,18,160,184,'#f1f5f9')+T(306,44,'fast alles')+['👕📺🧸','🍎🛋️📚','⚽💄🔧','🧦🍫🎧'].map((e,i)=>G(ein(p,.45+i*.1),T(306,84+i*36,e,{g:28}))).join('')+frage(200,110,s)),
m9_breit:p=>svg(T(200,28,'← breit: viele Warengruppen →',{o:ein(p,.1)})+['👕','📺','🧸','🍎','🛋️','⚽'].map((e,i)=>G(ein(p,.12+i*.05),R(20+i*62,38,54,46,'#dbeafe')+T(47+i*62,72,e,{g:28}))).join('')+
 G(ein(p,.55),T(120,150,'↓ tief: viele Sorten ↓')+[0,1,2].map(j=>T(268+j*40,120,['👕','👚','🎽'][j],{g:30})).join(''))+[0,1].map(z=>G(ein(p,.65+z*.1),T(268,155+z*36,'👕',{g:30})+T(308,155+z*36,'👚',{g:30})+T(348,155+z*36,'🎽',{g:30}))).join('')),
m9_kern:p=>svg(T(200,30,'Sportgeschäft',{g:18})+[['👟👟👟','Kern','Hauptumsatz','#dcfce7'],['🧴🧦','Rand','ergänzt','#fef9c3'],['⛷️🏂','Saison','Winter','#dbeafe']].map((x,i)=>G(ein(p,.1+i*.25),R(14+i*128,46,116,150,x[3])+T(72+i*128,102,x[0],{g:i?32:26})+T(72+i*128,145,x[1],{g:19})+T(72+i*128,172,x[2],{g:12,w:600}))).join('')),
m9_marke:p=>svg(G(ein(p,.05),R(40,40,130,150,'#dcfce7')+T(105,105,'🧃',{g:52})+T(105,142,'HANSA',{g:17,f:'#166534'})+T(105,170,'Eigenmarke',{g:13}))+G(ein(p,.2),R(230,40,130,150,'#fef9c3')+T(295,105,'🧃',{g:52})+T(295,142,'★ MARKE',{g:17})+T(295,170,'Markenartikel',{g:13}))+G(ein(p,.45),T(200,105,'🔗',{g:28}))+G(ein(p,.6),T(200,150,'💰⬆',{g:22}))),

/* ---- Modul 10 ---- */
m10_raetsel:(p,s)=>svg([['A','375 g','2,25 €',.08],['B','500 g','2,75 €',.3]].map((x,i)=>G(ein(p,x[3]),R(30+i*220,24,120,172,'#fef9c3',{s:'#a16207'})+T(90+i*220,90,'🥣',{g:50})+T(90+i*220,120,'Müsli '+x[0])+T(90+i*220,145,x[1],{g:18})+T(90+i*220,178,x[2],{g:24}))).join('')+frage(200,110,s)),
m10_schild:p=>svg(R(40,20,320,180,'#fffbeb',{s:'#111'})+G(ein(p,.1),T(60,58,'Fruchtmüsli',{a:'start',g:22}))+G(ein(p,.3),T(60,90,'500 g',{a:'start',g:18,w:600}))+G(ein(p,.5),T(340,142,'2,75 €',{a:'end',g:48})+T(340,162,'inkl. USt.',{a:'end',g:11,w:600}))+G(ein(p,.7),R(56,152,130,34,'#fdba74')+T(121,174,'1 kg = 5,50 €'))),
m10_rechnung:p=>svg(G(ein(p,.1),T(200,48,'A:  2,25 € : 0,375 kg = 6,00 € je kg',{g:18}))+G(ein(p,.4),T(200,96,'B:  2,75 € : 0,500 kg = 5,50 € je kg',{g:18}))+G(ein(p,.65),R(90,125,220,70,'#dcfce7',{s:'#166534'})+T(200,170,'✅ B ist günstiger',{g:22,f:'#166534'}))),
m10_falsch:p=>svg(G(ein(p,.08),R(30,30,140,90,'#fef9c3',{s:'#a16207'})+T(100,60,'am Regal',{g:13})+T(100,102,'1,99 €',{g:34}))+G(ein(p,.3),R(230,30,140,90,'#fee2e2',{s:'#b91c1c'})+T(300,60,'an der Kasse',{g:13})+T(300,102,'2,49 €',{g:34}))+G(ein(p,.3),T(200,90,'≠',{g:36}))+G(ein(p,.6),T(200,168,'🙅 kein Anspruch auf 1,99 €',{g:20,f:'#b91c1c'})+T(200,196,'Schild = noch kein Angebot',{g:13,w:600})))
,
/* ---- Fehlersuch-Film: die Bilder zeigen den Fehler, benennen ihn aber nicht ---- */
f_laden:(p,s)=>svg(laden(T(52,44,'📦',{g:24})+T(112,180,'🧴',{g:22})+T(300,36,'🍝',{g:22}))+G(ein(p,.3),T(200,120,'5 × ❓',{g:44}))),
f_regal:p=>svg(regal()+T(200,45,'💧📦 💧📦 💧📦',{g:28})+T(200,95,'🧴 🧴 🧴 🧴 🧴',{g:28})+T(200,145,'🍪 🍪 🍪 🍪 🍪',{g:28})+[140,200,260].map(x=>chips(x,200,1)).join('')),
f_preis:p=>svg(T(95,135,'🧃',{g:96})+R(175,40,200,140,'#fffbeb',{s:'#111'})+T(195,76,'Orangensaft',{a:'start',g:21})+T(195,104,'0,75 l',{a:'start',g:17,w:600})+T(360,150,'2,19 €',{a:'end',g:40})+T(360,170,'inkl. USt.',{a:'end',g:11,w:600})),
f_kasse:p=>svg(R(60,130,280,70,'#f5b301')+T(200,175,'Kasse',{g:24})+[100,165,235,300].map((x,i)=>G(ein(p,.05+i*.06),R(x-24,76,48,56,'#e7d3b0',{s:'#8a6d3b'})+T(x,110,'MEHL',{g:12}))).join('')+T(200,50,'25 kg · 25 kg · 25 kg · 25 kg',{g:13,w:600})),
f_nudel:p=>svg(R(16,30,110,160,'#f1f5f9')+T(71,90,'🍝🍝',{g:34})+T(71,140,'🍝🍝',{g:34})+T(71,210,'Gang 1',{g:13})+R(274,30,110,160,'#f1f5f9')+T(329,90,'🥫🥫',{g:34})+T(329,140,'🥫🥫',{g:34})+T(329,210,'Gang 9',{g:13})+`<line x1="134" y1="110" x2="${134+132*ein(p,.2,.4)}" y2="110" stroke="#e11d48" stroke-width="4" stroke-dasharray="9 7"/>`+T(200,95,'40 m',{g:18,o:ein(p,.5)})),
f_joghurt:p=>svg(R(30,20,340,185,'#e0f2fe')+T(48,45,'hinten',{a:'start',g:13})+[80,160,240,320].map(x=>R(x-28,52,56,48,'#fff',{s:'#0369a1'})+T(x,71,'Joghurt',{g:11})+T(x,91,'03.01.',{g:14,f:'#b91c1c'})).join('')+[80,160,320].map(x=>R(x-28,128,56,48,'#fff',{s:'#0369a1'})+T(x,147,'Joghurt',{g:11})+T(x,167,'28.01.',{g:14,f:'#166534'})).join('')+T(48,198,'vorne',{a:'start',g:13})),
f_ende:p=>svg(['📦 ⬇ Schweres nach unten','🧮 Grundpreis angeben','🍬 Impulsartikel an die Kasse','🤝 Verbundplatzierung','📅 Älteres nach vorne'].map((x,i)=>G(ein(p,.1+i*.13),R(40,10+i*41,320,34,'#dcfce7')+T(56,33+i*41,'✅ '+x,{a:'start',g:16}))).join(''))
};
function regal(){let o='';for(let i=0;i<4;i++)o+=R(30,12+i*50,340,46,i===1||i===2?'#ffedd5':'#f1f5f9',{r:4})+R(30,56+i*50,340,4,'#475569',{r:1});return o;}
window.FILMBILD=B;
})();
