/* Spieleabend-Pokal: gemeinsame Siegerwertung über alle privaten Spiele. Gespeichert auf dem Gerät, das die Spiele eröffnet. */
window.Pokal=(function(){
  const lies=()=>{try{return JSON.parse(localStorage.getItem('spieleabend_pokal'))||{};}catch(e){return {};}};
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  return {
    an(){try{return localStorage.getItem('spieleabend_pokal_aus')!=='1';}catch(e){return true;}},
    setze(an){try{localStorage.setItem('spieleabend_pokal_aus',an?'0':'1');}catch(e){}},
    sieg(namen){if(!this.an())return;const p=lies();for(const n of namen)p['$'+n]=(p['$'+n]||0)+1;try{localStorage.setItem('spieleabend_pokal',JSON.stringify(p));}catch(e){}},
    leeren(){try{localStorage.removeItem('spieleabend_pokal');}catch(e){}},
    html(){const r=Object.entries(lies()).sort((a,b)=>b[1]-a[1]);return r.length?r.map(([n,z],i)=>(['🥇','🥈','🥉'][i]||'🐢')+' '+esc(n.slice(1))+': '+z+(z===1?' Sieg':' Siege')).join('<br>'):'Noch hat niemand gewonnen.';}
  };
})();
