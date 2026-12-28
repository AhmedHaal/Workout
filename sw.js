// Opens from the phone first, then refreshes the copy when there is internet
const N='workout-v2',F=['./','index.html','manifest.json','icon-192.png','icon-512.png','pdf.js','pdf.worker.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('workout-')&&x!==N).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 const key=r.mode==='navigate'?'./':r;
 e.respondWith(caches.open(N).then(async c=>{const hit=await c.match(key);const net=fetch(r).then(async x=>{if(x.ok)await c.put(key,x.clone());return x});
  if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net}))});
