const V="mzp27-v2";
const CORE=["./","index.html","data.js","manifest.webmanifest","icon-192.png","icon-512.png","icon-180.png","lang/es.json","lang/pt.json","lang/ru.json","lang/uk.json","lang/vi.json","lang/ar.json","lang/tr.json"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const url=new URL(r.url);
 if(url.protocol.startsWith("ws"))return;
 // App-Dateien: erst Netz (damit Änderungen sofort ankommen), sonst Cache
 if(url.origin===location.origin){e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put(r,c));return res;}).catch(()=>caches.match(r,{ignoreSearch:true})));return;}
 // Fotos: Cache zuerst
 if(url.hostname==="images.unsplash.com"){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put(r,c));return res;})));}
});
