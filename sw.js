const V='v8',F=['./','index.html','manifest.json','i192.png','i512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==V).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request,{ignoreSearch:!e.request.url.includes('fonts.g')}).then(r=>r||fetch(e.request).then(n=>{
  if(n.ok&&e.request.url.includes('//fonts.g')){const c=n.clone();e.waitUntil(caches.open(V).then(x=>x.put(e.request,c)))}
  return n}))));
