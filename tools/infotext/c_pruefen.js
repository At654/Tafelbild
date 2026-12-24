// Klickt in jeder Datei jede Sprache an und prüft die Übersetzungs-Blase an allen Infotext-Sätzen.
const fs=require('fs'),path=require('path'),os=require('os');const {chromium}=require('playwright');
(async()=>{
  const plan=JSON.parse(fs.readFileSync(path.join(os.tmpdir(),'infotext_plan.json')));
  const b=await chromium.launch(),ctx=await b.newContext({viewport:{width:390,height:800},hasTouch:true,isMobile:true});let F=0;
  for(const [f,r] of Object.entries(plan)){
    if(r.byLang||!r.items.length)continue;
    const p=await ctx.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));
    await p.goto('file://'+path.resolve(f));
    const bad=await p.evaluate(ids=>{const bad=[];
      for(const l of ['uk','ru','pt','vi','es','ar','tr']){
        const k=document.querySelector('.lang-pill[data-lang="'+l+'"]');if(!k){bad.push('kein Knopf '+l);continue;}k.click();
        for(const id of ids){const el=document.querySelector('.tr[data-id="'+id+'"]');if(!el){bad.push('kein span '+id);continue;}
          el.click();const t=document.getElementById('tooltip');
          if(!t.classList.contains('show')||t.textContent.length<3)bad.push(l+' '+id);
          if((t.getAttribute('dir')==='rtl')!==(l==='ar'))bad.push('dir '+l);
          el.click();}
      }
      if(document.documentElement.scrollWidth>window.innerWidth+1)bad.push('zu breit '+document.documentElement.scrollWidth);
      return [...new Set(bad)];},r.items.map(i=>i.id));
    if(bad.length||err.length){F++;console.log(f,bad.slice(0,5),err);}
    await p.close();
  }
  console.log('Fehler:',F);await b.close();
})();
