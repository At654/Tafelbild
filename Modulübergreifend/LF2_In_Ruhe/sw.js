// LF 2 in Ruhe lernen – installierbar und ohne Internet nutzbar
const V="lf2ruhe-v1";
self.window=self;importScripts("LF2_In_Ruhe_Audio.js");
const CORE=["LF2_In_Ruhe_lernen.html","LF2_In_Ruhe_Daten.js","LF2_In_Ruhe_Audio.js","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png","../../ipad_touch.css","../../punkte_konto.js"];
const TON=Object.values(self.INRUHE_AUDIO).map(k=>"audio/"+k+".mp3");
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>c.addAll(TON).catch(()=>{}))).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("lf2ruhe-")&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
// Safari holt Töne in Teilstücken (Range) – aus dem Speicher passend zuschneiden
async function teil(req,res){
 const m=/bytes=(\d+)-(\d*)/.exec(req.headers.get("range")||"");if(!m)return res;
 const b=await res.arrayBuffer(),a=+m[1],z=m[2]?Math.min(+m[2],b.byteLength-1):b.byteLength-1;
 return new Response(b.slice(a,z+1),{status:206,headers:{"Content-Type":"audio/mpeg","Content-Range":`bytes ${a}-${z}/${b.byteLength}`,"Content-Length":String(z-a+1),"Accept-Ranges":"bytes"}});
}
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
 const holen=()=>caches.match(r.url,{ignoreSearch:true});
 // Töne ändern sich nie (Name = Inhalt): zuerst Speicher. Alles andere: zuerst Netz.
 if(r.url.endsWith(".mp3"))e.respondWith(holen().then(m=>m?teil(r,m):fetch(r)));
 else e.respondWith(fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(x=>x.put(r,c));}return res;}).catch(()=>holen()));
});
