// Ergänzt Ukrainisch im Lesetext der LFX-Blätter. Übersetzungen: tm/x_uk.json. node tools/infotext/x_einbauen.js
const fs=require('fs'),path=require('path');
const tm={};for(const f of fs.readdirSync(path.join(__dirname,'tm')))Object.entries(JSON.parse(fs.readFileSync(path.join(__dirname,'tm',f)))).forEach(([d,v])=>Object.assign(tm[d]||(tm[d]={}),v));
for(let n=1;n<=6;n++){
  const f=`LFX_M_${n}_Arbeitsblatt_online.html`;let src=fs.readFileSync(f,'utf8');
  const i=src.indexOf('var DATA=')+9,e=src.indexOf('\n',i),line=src.slice(i,e),semi=/;\s*$/.exec(line);
  const D=JSON.parse(semi?line.slice(0,semi.index):line);let neu=0,offen=0;
  for(const r of D.WS.read)for(const x of [r.h,...r.s]){if(x<0)continue;const d=D.SEG[x],t=D.T[x]||(D.T[x]={});if(t.uk)continue;const uk=tm[d]&&tm[d].uk;if(uk){t.uk=uk;neu++;}else offen++;}
  src=src.slice(0,i)+JSON.stringify(D).replace(/<\//g,'<\\/')+(semi?';':'')+src.slice(e);
  if(!src.includes('["uk","Українська"]'))src=src.replace('["ru","Русский"]','["uk","Українська"],["ru","Русский"]');
  src=src.replace('if(!t)t="⚠ "+de(i);','if(!t){if(st.lang==="uk")return "";t="⚠ "+de(i);}'); // Ukrainisch gibt es nur im Lesetext
  fs.writeFileSync(f,src);console.log(f,'neu',neu,'offen',offen);
}
