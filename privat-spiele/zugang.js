/* Türsteher für die private Spiele-Seite (nur Hürde gegen neugierige Blicke, kein Tresor). */
window.Zugang={ok(){try{return localStorage.getItem('spieleabend_ok')==='86658974808eb034ecc19e0d6231afe6de8eea1c8fdadf8ecf5eea818cbbbdde';}catch(e){return false;}},
async pruefe(w){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('spieleabend:'+String(w).trim().toLowerCase()));
const h=[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');if(h!=='86658974808eb034ecc19e0d6231afe6de8eea1c8fdadf8ecf5eea818cbbbdde')return false;try{localStorage.setItem('spieleabend_ok',h);}catch(e){}return true;},
ab(){try{localStorage.removeItem('spieleabend_ok');}catch(e){}}};
