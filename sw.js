// 一度開けば、次からはネットなしで動く。版はファイルの中身から作る
const C='gear-e42aac1f38',APP=['./','index.html','grammar.js','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(APP.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('gear-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:e.request.mode==='navigate'}).then(hit=>hit||fetch(e.request).then(r=>{if(r.ok&&/fonts\.(googleapis|gstatic)\.com$/.test(new URL(e.request.url).hostname))c.put(e.request,r.clone());return r}))))});
