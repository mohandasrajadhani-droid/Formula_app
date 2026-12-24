/* Made by tools/build.js. Keeps the whole app on the device, so it opens with no internet. */
const NAME='formula-app-__HASH__',FILES=__FILES__;
self.addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('formula-app-')&&n!==NAME).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data==='go')self.skipWaiting()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.open(NAME).then(async c=>await c.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'&&await c.match('./'))||fetch(e.request)))});
