const C='english-games-v1';
const F=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('english-games-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(r,{ignoreSearch:true});
const net=fetch(r,{cache:'no-cache'}).then(async s=>{if(s.ok)await c.put(r,s.clone());return s});
if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net}))});
