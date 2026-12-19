const SHELL='basshalla-shell-v5-3',TILES='tiles-v1';
const FILES=['./','./index.html','./manifest.json','./icon.svg','./README.md',
'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.css',
'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.js',
'https://cdnjs.cloudflare.com/ajax/libs/shpjs/6.2.0/shp.min.js',
'./icon-192.png','./icon-512.png','./sw.js',
'https://cdn.jsdelivr.net/npm/maplibre-gl@4.7.1/dist/maplibre-gl.js',
'https://cdn.jsdelivr.net/npm/maplibre-gl@4.7.1/dist/maplibre-gl.css'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(SHELL).then(c=>Promise.allSettled(FILES.map(u=>c.add(u)))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==SHELL&&n!==TILES).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url),own=u.origin===self.location.origin;
  /* La propia app (HTML, JS, manifest): red primero para que las actualizaciones lleguen; caché si no hay conexión. */
  if(r.mode==='navigate'||(own&&/\.(html|json|js)$/.test(u.pathname))){
    e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(SHELL).then(c=>c.put(r,cp))}return res})
      .catch(()=>caches.match(r,{ignoreVary:true}).then(h=>h||caches.match('./index.html'))));
    return;
  }
  /* Librerías, iconos y teselas: caché primero. */
  e.respondWith(caches.match(r,{ignoreVary:true}).then(hit=>hit||fetch(r).then(res=>{
    if(res.ok&&(/ign\.es|idee\.es|amazonaws\.com|jsdelivr\.net|cdnjs\.cloudflare\.com|services-eu1\.arcgis\.com/.test(r.url))){const cp=res.clone();caches.open(TILES).then(c=>c.put(r,cp))}
    return res;
  }).catch(()=>Response.error())));
});
