// Body Motion: funziona anche offline. Mostra subito la copia salvata e la aggiorna in background.
const CACHE="auditortools-ac-v22";
const FILES=["./","./i18n.js","./app.js","./reg.js","./manifest.webmanifest","./icon-192.png","./icon-512.png","./apple-touch-icon.png","./favicon-32.png",
 "./fonts/figtree-latin-400-normal.woff2","./fonts/figtree-latin-500-normal.woff2","./fonts/figtree-latin-600-normal.woff2","./fonts/figtree-latin-700-normal.woff2",
 "./fonts/sora-latin-600-normal.woff2","./fonts/sora-latin-700-normal.woff2","./fonts/jetbrains-mono-latin-500-normal.woff2","./fonts/jetbrains-mono-latin-700-normal.woff2"];
// Il server reindirizza index.html su ./ : una risposta "reindirizzata" non si può usare per aprire la pagina,
// quindi salviamo sempre una copia pulita.
const clean=r=>r&&r.redirected?r.blob().then(b=>new Response(b,{status:r.status,statusText:r.statusText,headers:r.headers})):Promise.resolve(r);
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(FILES.map(f=>fetch(f,{cache:"reload"}).then(clean).then(r=>{if(r.ok)return c.put(f,r);})))).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
  const req=e.request;if(req.method!=="GET")return;
  const url=new URL(req.url);if(url.origin!==location.origin||!url.pathname.startsWith(new URL("./",self.location).pathname))return;
  const key=req.mode==="navigate"?"./":req;
  e.respondWith(caches.open(CACHE).then(async c=>{
    const hit=await clean(await c.match(key,{ignoreSearch:true}));
    const net=fetch(req).then(clean).then(r=>{if(r.ok)c.put(key,r.clone());return r;}).catch(()=>hit);
    return hit||net;
  }));
});
