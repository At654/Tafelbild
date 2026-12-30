/* Grafiken für die automatisch gebauten Modulfilme (tools/film/auto.py). Alles hängt nur an p/Sekunden. */
(function(){"use strict";
const c=v=>Math.max(0,Math.min(1,v)),ein=(p,a,d=.1)=>c((p-a)/d);
const esc=t=>String(t).replace(/[&<>"]/g,x=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[x]));
/* Text auf Zeilen verteilen und so groß wie möglich setzen */
function umbruch(t,max){const z=[""];for(const w of String(t).split(/\s+/)){const k=z[z.length-1];if(k&&(k+" "+w).length>max)z.push(w);else z[z.length-1]=k?k+" "+w:w;}return z;}
function block(t,x,y,b,h,max,f,o){
 let g=max,z;do{z=umbruch(t,Math.max(6,Math.floor(b/(g*.56))));if(z.length*g*1.25<=h&&z.every(l=>l.length*g*.56<=b))break;g-=1;}while(g>8);
 const y0=y-(z.length-1)*g*.625+g*.35;
 return z.map((l,i)=>`<text x="${x}" y="${y0+i*g*1.25}" font-size="${g}" font-weight="800" text-anchor="middle" fill="${f||"#111"}" opacity="${o==null?1:o}">${esc(l)}</text>`).join("");
}
const G=(o,i,dx=0)=>`<g opacity="${o}" transform="translate(${(1-o)*dx} ${(1-o)*14})">${i}</g>`;
const R=(x,y,w,h,f,r=14)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
const svg=i=>`<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg">${i}</svg>`;
const bild=(s,d)=>s.foto?`<image href="https://images.unsplash.com/${s.foto.p}?w=900&q=60&auto=format&fit=crop" x="0" y="0" width="400" height="220" preserveAspectRatio="xMidYMid slice"/>${R(0,0,400,220,"rgba(8,12,26,"+d+")",0)}`:R(0,0,400,220,"#1d3f8f");
const foto=s=>s.foto?`<text x="394" y="214" font-size="8" fill="#fff" text-anchor="end" opacity=".8">Foto: ${esc(s.foto.n)} / Unsplash</text>`:"";
window.FILMBILD=Object.assign(window.FILMBILD||{},{
 a_start:(p,sek,s)=>svg(bild(s,.55)+G(ein(p,.02,.15),block(s.gross,200,85,360,110,34,"#fff"))+
   `<g transform="translate(200 172) scale(${ein(p,.3)*(1+.12*Math.sin(sek*4))})"><text y="14" font-size="42" text-anchor="middle">❓</text></g>`+foto(s)),
 a_punkt:(p,sek,s)=>svg(R(0,0,400,220,"#fff")+
   `<g transform="translate(48 ${110+5*Math.sin(sek*2.5)}) scale(${ein(p,0,.12)})"><text y="20" font-size="56" text-anchor="middle">${s.zeichen}</text></g>`+
   (s.paare?s.paare.map((x,i)=>G(ein(p,.08+i*.2),R(94,14+i*66,140,58,"#dbeafe")+block(x[0],164,43+i*66,130,50,19)+R(248,14+i*66,144,58,"#dcfce7")+block(x[1],320,43+i*66,134,50,17),40)).join("")
     :G(ein(p,.12,.15),R(94,20,298,180,"#fef3c7")+block(s.gross,243,110,278,164,34),60))),
 a_fehler:(p,sek,s)=>svg(R(0,0,400,220,"#fff")+R(16,14,368,192,"#fee2e2")+G(ein(p,.05),block(s.oben,200,52,344,62,19,"#111"))+G(ein(p,.3),block("„"+s.gross+"“",200,128,344,80,28,"#b91c1c"))+
   `<g transform="translate(350 182) rotate(${8*Math.sin(sek*3)})" opacity="${ein(p,.55)}"><text y="10" font-size="34" text-anchor="middle">🕵️</text></g>`),
 a_ende:(p,sek,s)=>{const h=Math.min(52,208/s.liste.length);return svg(bild(s,.7)+s.liste.map((x,i)=>G(ein(p,.05+i*.12),R(16,6+i*h,368,h-6,"#dcfce7",9)+block("✅ "+x,200,6+i*h+(h-6)/2,350,h-10,18),50)).join("")+(s.liste.length<4?foto(s):""));}
});
})();

/* Bausteine für die eigenen Lernfeld-Grafiken (modulfilm_lf<n>.js). */
(function(){"use strict";
const c=v=>Math.max(0,Math.min(1,v)),ein=(p,a,d=.1)=>c((p-a)/d);
const T=(x,y,t,g=14,f="#111",a="middle",w=700)=>`<text x="${x}" y="${y}" font-size="${g}" fill="${f}" font-weight="${w}" text-anchor="${a}">${t}</text>`;
const R=(x,y,w,h,f="#f1f5f9",r=8,s)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"${s?` stroke="${s}" stroke-width="3"`:""}/>`;
const L=(x1,y1,x2,y2,f="#334155",w=3,d)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${f}" stroke-width="${w}"${d?` stroke-dasharray="${d}"`:""}/>`;
const G=(o,i)=>`<g opacity="${o}" transform="translate(0 ${(1-o)*14})">${i}</g>`;
const svg=i=>`<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg">${R(0,0,400,220,"#fff",14)}${i}</svg>`;
const GR="#dcfce7",BL="#dbeafe",GE="#fef9c3",RO="#fee2e2",OR="#fdba74",dg="#166534",dr="#b91c1c";

/* ---------- Bausteine ---------- */
/* Karten nebeneinander: [Zeichen, Titel, Zeile1, Zeile2, Farbe] */
const karten=(p,l)=>{const n=l.length,w=(388-(n-1)*8)/n;return svg(l.map((k,i)=>{const x=6+i*(w+8),m=x+w/2;return G(ein(p,.05+i*.2),R(x,14,w,192,k[4]||BL)+T(m,76,k[0],42)+T(m,118,k[1],k[1].length*9>w?w/k[1].length*1.75:17)+[k[2],k[3]].map((z,j)=>z?T(m,150+j*24,z,Math.min(14,w/z.length*1.8),"#334155","middle",600):"").join(""));}).join(""));};
/* Ablauf mit Pfeilen: [Zeichen, Wort]; hervor = Nummer des wichtigen Schritts */
const ablauf=(p,l,hervor,unten)=>{const n=l.length,w=(388-(n-1)*22)/n;return svg(l.map((k,i)=>{const x=6+i*(w+22),m=x+w/2;return G(ein(p,.05+i*.2),R(x,44,w,112,i===hervor?OR:BL)+T(m,98,k[0],36)+T(m,138,k[1],Math.min(15,w/k[1].length*1.75))+(i?T(x-11,108,"➜",20):""));}).join("")+(unten?G(ein(p,.7),T(200,192,unten,17,dg)):""));};
/* Rechenweg Zeile für Zeile, Ergebnis grün */
const rechnen=(p,titel,zeilen,erg,zeichen)=>svg(T(200,30,titel,17,"#334155")+zeilen.map((z,i)=>G(ein(p,.08+i*.2),T(zeichen?180:200,72+i*34,z,z.length>30?17:22))).join("")+(zeichen?T(372,100,zeichen,40):"")+G(ein(p,.12+zeilen.length*.2),R(60,156,280,46,GR,10,dg)+T(200,187,erg,erg.length>24?18:24,dg)));
/* Waage / Gegenüberstellung mit großem Ergebnis */
const zwei=(p,a,b,unten)=>svg(G(ein(p,.05),R(12,16,180,150,BL)+T(102,70,a[0],40)+T(102,110,a[1],18)+T(102,138,a[2],13,"#334155","middle",600))+G(ein(p,.3),R(208,16,180,150,GE)+T(298,70,b[0],40)+T(298,110,b[1],18)+T(298,138,b[2],13,"#334155","middle",600))+G(ein(p,.6),T(200,200,unten,18,dg)));
const K=(x,y,r,f,s)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${s?` stroke="${s}" stroke-width="3"`:""}/>`;
const unten=(p,t,f=dg,a=.65)=>G(ein(p,a),T(200,206,t,t.length>44?14:16,f));
/* Sprechblase mit 1–3 Zeilen, Zipfel links oder rechts */
const blase=(x,y,w,zeilen,f=BL,rechts,g=14)=>{const h=zeilen.length*(g+6)+14,z=rechts?x+w-34:x+18;return R(x,y,w,h,f,14)+`<path d="M${z} ${y+h-2} l${rechts?18:-4} 18 l${rechts?-2:18} -18 z" fill="${f}"/>`+zeilen.map((t,i)=>T(x+w/2,y+g+9+i*(g+6),t,g)).join("");};
/* Kunde fragt / sagt etwas, Antwort der Verkäuferin */
const gespraech=(p,a,b,text,farbe)=>svg(G(ein(p,.05),blase(20,14,260,a,GE)+T(46,a.length*20+80,"🧑",40))+(b?G(ein(p,.4),blase(130,88,250,b,GR,true)+T(352,b.length*20+154,"🧑‍💼",40)):"")+unten(p,text,farbe,b?.7:.5));
/* Liste mit Haken oder Kreuz */
const liste=(p,titel,l,x)=>svg(T(200,30,titel,17,"#334155")+l.map((z,i)=>G(ein(p,.08+i*.15),R(60,44+i*(x||38),280,(x||38)-6,z[1]||BL,8)+T(200,44+i*(x||38)+((x||38)-6)/2+6,z[0],16))).join(""));
/* Zahlenstrahl: teile [von,bis,Text,Farbe], marke = hervorgehobener Wert */
const skala=(p,oben,max,teile,marken,marke,einheit)=>{const x=a=>20+a*(360/max);return svg(T(200,32,oben,17)+teile.map((t,i)=>G(ein(p,.08+i*.2),R(x(t[0]),86,x(t[1])-x(t[0])-3,44,t[3],6)+T((x(t[0])+x(t[1]))/2,112,t[2],Math.min(14,(x(t[1])-x(t[0]))/t[2].length*1.8)))).join("")+marken.map(a=>T(x(a),152,a,13)+L(x(a),130,x(a),138)).join("")+(marke!=null?G(ein(p,.6),T(x(marke),78,"▼",24,dr)+T(Math.max(60,Math.min(340,x(marke))),56,marke+" "+einheit,16,dr)):""));};
window.FILMH={skala,K,unten,blase,gespraech,liste,c,ein,T,R,L,G,svg,GR,BL,GE,RO,OR,dg,dr,karten,ablauf,rechnen,zwei};
})();

/* Kurzschreibweise für Lernfeld-Grafiken: FILMH.bilder("lf6", {"1_1":["k",…]})
   k Karten [Zeichen,Titel,Zeile1,Zeile2,Farbe b|g|y|r|o] · a Ablauf [[Zeichen,Wort]], hervorgehoben, Merksatz
   r Rechenweg Titel,[Zeilen],Ergebnis,Zeichen · z Gegenüber [Z,T,Text],[Z,T,Text],Merksatz
   s Schild Zeichen,Titel,Merksatz,Farbe · l Liste Titel,[[Text,Farbe]] · f eigene Funktion */
(function(){"use strict";
const H=window.FILMH,{ein,T,R,G,svg,unten,karten,ablauf,rechnen,zwei,liste}=H,F={b:H.BL,g:H.GR,y:H.GE,r:H.RO,o:H.OR};
const schild=(p,z,titel,text,f)=>svg(R(50,18,300,150,F[f]||H.GE,14,"#334155")+T(200,80,z,52)+G(ein(p,.3),T(200,138,titel,titel.length>26?15:titel.length>20?18:21))+unten(p,text));
const art={k:(p,l)=>karten(p,l.map((k,i)=>[k[0],k[1],k[2]||"",k[3]||"",F[k[4]]||[H.BL,H.GE,H.GR,H.BL][i%4]])),
 a:ablauf,r:(p,t,z,e,i)=>rechnen(p,t,z,e,typeof i==="string"?i:""),z:zwei,s:schild,l:(p,t,l)=>liste(p,t,l.map(x=>[x[0],F[x[1]]||H.GR])),f:(p,fn,s)=>fn(p,s)};
H.schild=schild;
H.bilder=(fach,B)=>{window.FILMBILD=Object.assign(window.FILMBILD||{},Object.fromEntries(Object.entries(B).map(([k,d])=>[fach+"_"+k,(p,sek)=>art[d[0]](p,...d.slice(1),sek)])));};
})();
