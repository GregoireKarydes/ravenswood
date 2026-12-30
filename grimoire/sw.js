// Garde la page en mémoire pour qu'elle s'ouvre sans Wi-Fi
const C='grimoire-12';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',e=>{if(e.request.mode!=='navigate')return;
  e.respondWith(fetch(e.request).then(r=>{const k=r.clone();if(r.ok)caches.open(C).then(c=>c.put('./',k));return r}).catch(()=>caches.match('./')))});
