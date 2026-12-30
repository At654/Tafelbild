/* node tools/kiste/browser.js – Raum mit Gast (broker=bc), Computer-Partien bis zum Ende, private Seiten. */
const {chromium}=require('playwright');const path=require('path'),fs=require('fs'),vm=require('vm');
const R=path.resolve(__dirname,'../..');
const SP=eval('({'+fs.readFileSync(path.join(__dirname,'bauen.py'),'utf8').match(/SPIELE = \{([\s\S]*?)\n\}/)[1].replace(/#.*$/gm,'').replace(/\('/g,"['").replace(/'\),/g,"'],")+'})');
(async()=>{
  const b=await chromium.launch();let fehler=0;
  const hash='86658974808eb034ecc19e0d6231afe6de8eea1c8fdadf8ecf5eea818cbbbdde';
  for(const [id,[datei,,nur]] of Object.entries(SP)){
    if(process.argv.length>2&&!process.argv.includes(id))continue;
    const err=[];const melde=m=>err.push(m);
    const ctx=await b.newContext({viewport:{width:390,height:800}});
    const neu=async(u)=>{const p=await ctx.newPage();p.on('pageerror',e=>melde(e.message));p.on('console',m=>{if(['error','warning'].includes(m.type())&&!/ERR_|WebSocket|Failed to load/.test(m.text()))melde(m.text());});await p.goto(u);return p;};
    const breit=async(p,w)=>{const x=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(x>1)melde('Querscrollen '+w+' '+x);};
    try{
      for(const [url,priv] of [['file://'+R+'/materials/klassenspiele/'+datei,false],['file://'+R+'/privat-spiele/'+id+'.html',true]].filter(([,pr])=>nur!==(pr?'klasse':'privat'))){
        const u=url+'?broker=bc&schnell=1';
        if(priv){const p=await neu(u);await p.waitForURL(/index\.html/,{timeout:4000});await p.evaluate(h=>localStorage.setItem('spieleabend_ok',h),hash);await p.close();}
        /* Raum mit Gast */
        const h=await neu(u);await h.fill('#kiName','Ali');await h.click('#kiNeu');
        const link=await h.textContent('.kiLink');const g=await neu(link);
        await g.fill('#kiName','Bea');await g.click('#kiBei');
        await h.waitForFunction(()=>document.querySelectorAll('.kiListe li').length===2,null,{timeout:4000});
        while(await h.evaluate(()=>Kiste._S.sp.length<3&&!!document.getElementById('kiBot')))await h.click('#kiBot');
        await h.click('#kiStart');
        await g.waitForSelector('#kiBrett > *',{timeout:5000});await h.waitForSelector('#kiBrett > *',{timeout:3000});
        await breit(h,'host');await breit(g,'gast');
        await g.selectOption('#kiLang','ar').catch(()=>{});await breit(g,'gast ar');
        if(!priv)await g.screenshot({path:(process.env.SCHIRM||require('os').tmpdir())+'/gast_'+id+'.png'});
        await h.close();await g.close();
        /* nur Computer, Tafel schaut zu */
        const t=await neu(u);await t.check('#kiTafel');await t.click('#kiNeu');
        const n=await t.evaluate(()=>0);for(let i=0;i<4;i++)if(await t.$('#kiBot'))await t.click('#kiBot');
        await t.click('#kiStart');await t.waitForSelector('.kiEnde',{timeout:60000});await t.close();
      }
    }catch(e){melde(e.message.split('\n')[0]);}
    await ctx.close();if(err.length)fehler++;console.log(err.length?'FEHLER':'OK',id,[...new Set(err)].slice(0,5).join(' | '));
  }
  await b.close();process.exit(fehler?1:0);
})();
