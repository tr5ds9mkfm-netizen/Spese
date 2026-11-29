// Cambia V ad ogni release per forzare l'aggiornamento della cache.
const V='spese-v2';
const FA='https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/';
const CORE=['./','index.html','manifest.webmanifest','css/base.css','css/layout.css','css/components.css',
 'js/app.js','js/utils.js','js/categories.js','js/store.js',
 'js/views/overview.js','js/views/list.js','js/views/data.js','js/views/sheet.js',
 'assets/icons/icon-180.png','assets/icons/icon-512.png'];
const EXT=[FA+'css/all.min.css',FA+'webfonts/fa-solid-900.woff2',FA+'webfonts/fa-regular-400.woff2'];

self.addEventListener('install',e=>e.waitUntil(
 caches.open(V).then(async c=>{await c.addAll(CORE);await Promise.all(EXT.map(u=>c.add(u).catch(()=>{})))}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(
 caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(res=>{
  const ok=res.ok||res.type==='opaque';
  if(ok&&(e.request.url.startsWith(self.location.origin)||e.request.url.startsWith(FA))){const cp=res.clone();caches.open(V).then(c=>c.put(e.request,cp))}
  return res;
 })));
});
