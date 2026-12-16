const fs=require('fs');
const out=[];
for(let n=1;n<=11;n++){
  const t=fs.readFileSync(`/home/user/Tafelbild/LF5_M_${n}_Selbsttest.html`,'utf8');
  const g=(re)=>{const m=t.match(re);return m?m[1]:null;};
  const arr=(name)=>{const m=t.match(new RegExp('var '+name+'\\s*=\\s*(\\[[\\s\\S]*?\\n?\\s*\\]);\\s*\\n'));return m?eval('('+m[1]+')'):null;};
  const P=t.match(/window\.PRUEFUNG=(\{[\s\S]*?\});<\/script>/);
  out.push({n,title:g(/<title>([^<]*)<\/title>/),mod:g(/<div class="mod">(.*?)<\/div>/),lf:g(/<div class="lf">(.*?)<\/div>/),lftxt:g(/<div class="lftxt">(.*?)<\/div>/),h1:g(/<h1>(.*?)<\/h1>/),unter:g(/<p class="unter">(.*?)<\/p>/),
   hinweis:[...t.matchAll(/<p class="hinweis">(.*?)<\/p>/g)].map(x=>x[1]),th:[...t.matchAll(/<th>(.*?)<\/th>/g)].map(x=>x[1]),h2:[...t.matchAll(/<h2>(.*?)<\/h2>/g)].map(x=>x[1]),
   MC:arr('MC'),ZUORD:arr('ZUORD'),LUECKEN:arr('LUECKEN'),SPEICHER:arr('SPEICHER'),TEXT:arr('TEXT'),
   LP:g(/var LP\s*=\s*(\d+)/),P:P?JSON.parse(P[1]):null});
}
process.stdout.write(JSON.stringify(out));
