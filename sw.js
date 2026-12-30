const SHELL='basshalla-shell-v12',TILES='basshalla-tiles-v1';
const FILES=['./','./index.html','./inventario.json','./icon-maskable.png','./manifest.json','./icon.svg','./README.md',
'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.css',
'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.js',
'https://cdnjs.cloudflare.com/ajax/libs/shpjs/6.2.0/shp.min.js',
'./icon-192.png','./icon-512.png',
'https://cdn.jsdelivr.net/npm/maplibre-gl@4.7.1/dist/maplibre-gl.js',
'https://cdn.jsdelivr.net/npm/maplibre-gl@4.7.1/dist/maplibre-gl.css'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(SHELL).then(c=>Promise.allSettled(FILES.map(u=>c.add(u)))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('basshalla-')&&n!==SHELL&&n!==TILES).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  /* Archivos propios: se sirve la copia guardada y se actualiza por detrás */
  if(r.url.endsWith('/inventario.json')){
    e.respondWith(caches.open(SHELL).then(async c=>{const h=await c.match(r,{ignoreVary:true});if(h)return h;const n=await fetch(r);if(n.ok)await c.put(r,n.clone());return n}));
    return;
  }
  if(new URL(r.url).origin===self.location.origin){
    const net=fetch(r.url,{cache:'no-cache'}).then(async res=>{
      if(res.ok){const c=await caches.open(SHELL);await c.put(r,res.clone())}
      return res;
    });
    e.waitUntil(net.catch(()=>{}));
    e.respondWith(caches.open(SHELL).then(c=>c.match(r,{ignoreVary:true})).then(hit=>hit||net.catch(async()=>
      (r.mode==='navigate'&&await caches.match('./index.html'))||Response.error())));
    return;
  }
  e.respondWith(caches.match(r,{ignoreVary:true}).then(hit=>hit||fetch(r).then(res=>{
    if(res.ok&&(/ign\.es|idee\.es|amazonaws\.com|jsdelivr\.net|cdnjs\.cloudflare\.com/.test(r.url))){const cp=res.clone();caches.open(TILES).then(c=>c.put(r,cp))}
    return res;
  }).catch(()=>r.mode==='navigate'?caches.match('./index.html'):Response.error())));
});
