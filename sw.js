const C='memo-v6',A=['./','index.html','manifest.webmanifest','logo.png','plate.webp','btn.webp','strip.webp','icon-192.png','icon-512.png','icon-maskable-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(A.map(u=>c.add(u).catch(()=>{})))));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==location.origin||r.headers.has('range'))return;
 const net=fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res});net.catch(()=>{});
 const t=new Promise((_,j)=>setTimeout(j,2500));
 e.respondWith(Promise.race([net,t]).catch(()=>caches.match(r).then(m=>m||net.catch(()=>r.mode==='navigate'?caches.match('index.html'):Response.error()))))});
