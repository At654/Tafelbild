// Klickt im Lesetext jede Sprache an und zählt die Zeilen ohne Übersetzung.
const fs=require('fs'),path=require('path'),os=require('os');const {chromium}=require('playwright');
(async()=>{
  const plan=JSON.parse(fs.readFileSync(path.join(os.tmpdir(),'infotext_wplan.json')));
  const b=await chromium.launch(),ctx=await b.newContext({viewport:{width:390,height:800},isMobile:true,hasTouch:true});let F=0;
  for(const f of Object.keys(plan)){
    const p=await ctx.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));
    await p.goto('file://'+path.resolve(f));
    const bad=await p.evaluate(()=>{const bad=[];
      for(const l of ['uk','ru','pt','vi','es','ar','tr']){const k=document.querySelector('.xlbar button[data-xl="'+l+'"]');if(!k){bad.push('kein Knopf '+l);continue;}k.click();
        const x=[...document.querySelectorAll('.xl')];const leer=x.filter(e=>e.hidden||!e.textContent).length;if(!x.length||leer)bad.push(l+' leer '+leer+'/'+x.length);k.click();}
      document.querySelector('.xlbar button[data-xl="ar"]').click();
      if(document.documentElement.scrollWidth>window.innerWidth+1)bad.push('zu breit '+document.documentElement.scrollWidth);
      return bad;});
    if(bad.length||err.length){F++;console.log(f,bad,err);}
    if(/M_10_/.test(f)){await p.evaluate(()=>document.querySelector('.xlbar').scrollIntoView());await p.screenshot({path:process.argv[2]||os.tmpdir()+'/w.png'});}
    await p.close();
  }
  console.log('Fehler:',F);await b.close();
})();
