const cacheName='slab-'+self.registration.scope+'-1fa025fe1728'
self.oninstall=e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(["./core.wasm","./icon192.png","./icon512.png","./index.html","./licenses.txt","./logo.svg","./manifest.webmanifest","./assets/index-9-vmgoMf.css","./assets/index-BICnB8f2.js","./assets/worker-B1b-lHKT.js"])))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('slab-'+self.registration.scope+'-')&&k!==cacheName).map(k=>caches.delete(k)))).then(()=>clients.claim()))
self.onfetch=e=>{if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))e.respondWith(caches.open(cacheName).then(async c=>(await c.match(e.request.mode==='navigate'?'./index.html':e.request))||fetch(e.request)))}
