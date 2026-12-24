// Network first, so updates arrive at once; the cache answers when offline or slow.
const C='ligretto-score-v1',F=['./','manifest.webmanifest','lilita.woff2','figtree.woff2','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ligretto-score-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  const hit=()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('./'):undefined));
  const net=fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r});
  const slow=new Promise(ok=>setTimeout(ok,2500)).then(hit).then(r=>r||net);
  e.respondWith(Promise.race([net,slow]).catch(async()=>(await hit())||Response.error()));
});
