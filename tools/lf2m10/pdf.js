/* PDF aus den erzeugten HTML-Dateien (Playwright, A4). Aufruf: node tools/lf2m10/pdf.js */
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
 const jobs=[['_waren.html','LF2_M_10_Warenkarten_20_DE-AR-TR-VI.pdf',false],['_loesung.html','LF2_M_10_Warenkarten_Loesungen.pdf',false]];
 for(const [h,o,l] of jobs){await p.goto('file://'+path.join(__dirname,h));await p.waitForTimeout(500);
  await p.pdf({path:path.join(__dirname,'..','..',o),format:'A4',printBackground:true,preferCSSPageSize:true});console.log(o);}
 await b.close();})();
