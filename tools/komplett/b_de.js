// Im Browser: liefert zu jedem TX-Schlüssel (LF7–LF10) den deutschen Text.
module.exports=()=>{const o={};const c=s=>String(s).replace(/\[\[|\]\]|\{\{|\}\}/g,'').replace(/<\/?[a-zA-Z][^>]*>/g,'');
document.querySelectorAll('[data-k]').forEach(e=>{const k=e.cloneNode(true);k.querySelectorAll('[data-k],.tl,.tlb,.ti,button.tb').forEach(x=>x.remove());const t=k.textContent.trim();if(t&&!o[e.dataset.k])o[e.dataset.k]=t;});
ITEMS.forEach(i=>{(i.h||[]).forEach((h,n)=>o[i.id+'.h'+n]=h);o[i.id+'.q']=i.q;o[i.id+'.s']=i.sol;(i.o||[]).forEach((x,n)=>o[i.id+'.o'+n]=typeof x==='string'?x:x.t);});
READ.forEach((s,i)=>{['t','task','x','q'].forEach(n=>o[`r${i}.${n}`]=c(s[n]));s.o.forEach((x,j)=>o[`r${i}.o${j}`]=x);});
for(const k in CAT)o['cat_'+k]=CAT[k];o.wg_h='Wortgeländer';o.ws_h='Wortspeicher';
return Object.fromEntries(Object.entries(o).filter(([k])=>TX[k]).map(([k,v])=>[k,c(v).replace(/\s+/g,' ').trim()]));};
