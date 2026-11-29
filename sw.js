// Tumbleworks 3D offline cache. Bump VERSION when the game changes.
const VERSION="tw3d-v1";
const CORE=["./", "index.html", "app.js", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "assets/break.mp3", "assets/coin.mp3", "assets/enemy_destroy.mp3", "assets/fall.mp3", "assets/impact.mp3", "assets/jump.mp3", "assets/land.mp3", "assets/placement-a.mp3", "assets/rotate.mp3", "assets/toggle.mp3", "assets/weapon_change.mp3"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("tw3d-v")&&k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
 e.respondWith(caches.open(VERSION).then(async c=>{const hit=await c.match(e.request,{ignoreSearch:true});
  const net=fetch(e.request).then(r=>{if(r&&(r.ok||r.type==="opaque"))c.put(e.request,r.clone());return r}).catch(()=>null);
  return hit||(await net)||(e.request.mode==="navigate"?c.match("index.html"):Response.error())}))});
