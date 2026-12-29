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
