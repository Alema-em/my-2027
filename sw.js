// Online: always the newest version. Offline or slow: the saved copy.
const C='my2027-4',F=['./','index.html','local.js','demo.js','plan.json','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('my2027-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const u=new URL(e.request.url),own=u.origin===location.origin;
 if(!own&&!/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return;
 const key=own?u.origin+u.pathname:e.request.url;
 e.respondWith(caches.open(C).then(async c=>{
  const old=await c.match(key);
  const net=fetch(own?new Request(key,{cache:'no-cache'}):e.request).then(r=>{if(r.ok||r.type==='opaque')c.put(key,r.clone());return r});
  if(!old)return net;
  e.waitUntil(net.catch(()=>{}));
  if(!own)return old;
  return Promise.race([net.then(r=>r.ok?r:old).catch(()=>old),new Promise(r=>setTimeout(()=>r(old),3000))])}))});
