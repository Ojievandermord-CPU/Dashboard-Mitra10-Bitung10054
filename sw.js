const CACHE='m10-pwa-shell-btg-v15';
const SHELL=['./','./index.html','./manifest.json?v=btg-20261225-v2','./icon.svg?v=btg-20261225-v2','./version.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('m10-pwa-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==self.location.origin)return;
 if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put('./',copy));}return res;}).catch(async()=>{const c=await caches.open(CACHE);return (await c.match('./'))||(await c.match('./index.html'))||Response.error();}));return;}
 const u=new URL(r.url);if(u.pathname.endsWith('/manifest.json')||u.pathname.endsWith('/icon.svg'))e.respondWith(fetch(r).then(res=>{if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(r,copy));}return res;}).catch(()=>caches.match(r)));
});