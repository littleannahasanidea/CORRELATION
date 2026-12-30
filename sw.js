/* Cache only assets for this application and this scope. */
const PREFIX='cele-review-hq-unified:'+self.registration.scope+':';
const CACHE=PREFIX+'v2.0.0';
const ASSETS=['./','./index.html','./manifest.webmanifest','./base.css','./home.css','./schedule.css','./library.css','./focus.css','./practice.css','./seeds.js','./icons.js','./data.js','./home.js','./schedule.js','./library.js','./focus.js','./practice.js','./install.js','./icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;
 if(req.mode==='navigate'){event.respondWith(fetch(req,{cache:'no-store'}).then(r=>r.ok?r:Promise.reject(new Error('offline'))).catch(async()=>{let c=await caches.open(CACHE);return (await c.match('./index.html'))||(await c.match('./'))||Response.error()}));return}
 const rel='./'+url.pathname.slice(new URL(self.registration.scope).pathname.length);
 if(!ASSETS.includes(rel))return;
 event.respondWith(fetch(req,{cache:'no-store'}).then(async r=>{if(!r.ok)throw Error('offline');let c=await caches.open(CACHE);c.put(req,r.clone());return r}).catch(async()=>{let c=await caches.open(CACHE);return await c.match(req,{ignoreSearch:true})||Response.error()}));
});
