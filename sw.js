const C='garage-v3';
const CORE=['./','./index.html','./manifest.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).catch(()=>{}));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C&&k!=='garage-pics').map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);
 if(u.hostname.endsWith('fandom.com'))return;
 if(u.hostname.includes('nocookie.net')||u.hostname==='unpkg.com'||u.hostname==='cdn.jsdelivr.net'||u.hostname.includes('fonts.g')){e.respondWith(caches.open('garage-pics').then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(res=>{c.put(e.request,res.clone());return res}))));return}
 if(u.origin===location.origin){e.respondWith(fetch(e.request,{cache:'no-cache'}).then(res=>{const c=res.clone();caches.open(C).then(x=>x.put(e.request,c));return res}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html'))))}});
