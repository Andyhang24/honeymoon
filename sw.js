// Offline cache: network first, fall back to the saved copy. Version 20261231172251
const C='honeymoon-20261231172251';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./icon-180.png']).then(()=>Promise.all(["./f/fee738768eaf752a51f9dcdc.bin", "./f/c679322dd1c01b5dc33011b2.bin", "./f/313ed85c02b0490d72a90588.bin", "./f/2eaa68705761fb6024ac6f86.bin", "./f/bee094caff6a3998629d6900.bin", "./f/f083f92fe7abd2f2e0c56a74.bin", "./f/337c025913bc026323bc3def.bin", "./f/6b91e90730f33b382a12bdbc.bin", "./f/3046ebd9a6432258c405b7e0.bin", "./f/6c2d93b658f18549dc06c371.bin", "./f/919ece18b3e0e9bf944ad54b.bin", "./f/99d4a6efd08c4bcfe5fda133.bin", "./f/75f668a978a4090d2fb0cb91.bin", "./f/983e08288a918648a3b021e4.bin", "./f/9d6657287a4f63212bd7fbfe.bin", "./f/a1a129c34f0003f3d0a3af3c.bin"].map(f=>c.add(f).catch(()=>{}))))))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const u=new URL(e.request.url);
 if(u.origin!==location.origin&&!u.hostname.endsWith('gstatic.com')&&!u.hostname.endsWith('googleapis.com'))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./index.html'))));
});
