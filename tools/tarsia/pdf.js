const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
 const out='materials/bastelboegen/LF_02/';
 for(const c of ['AR','VI','TR']){await p.goto('file://'+path.join(__dirname,'_tarsia_'+c+'.html'));await p.waitForTimeout(400);
  await p.pdf({path:path.join(__dirname,'..','..',out+'LF2_M09_Spiel_Tarsia_Merkmal_und_Kundennutzen_V26_2_DE-'+c+'.pdf'),format:'A4',printBackground:true,preferCSSPageSize:true});}
 await b.close();})();
