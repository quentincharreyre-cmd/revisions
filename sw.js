// Garde l'appli disponible hors connexion. Le nom du cache change à chaque mise à jour du contenu.
const CACHE="revisions-5ffd47055f", FICHIERS=["./", "apple-touch-icon.png", "data/a.js", "data/b.js", "data/c.js", "data/d.js", "data/e.js", "data/f.js", "data/g.js", "data/x.js", "fonts/bricolage.woff2", "fonts/instrument.woff2", "icon-192.png", "icon-512.png", "index.html", "manifest.webmanifest"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FICHIERS)));self.skipWaiting();});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n))))) ;self.clients.claim();});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
  e.respondWith(fetch(e.request).then(r=>{const copie=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copie));return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true})));});
