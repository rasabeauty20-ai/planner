const CACHE="rt-planner-v25";
const SHELL=["./","./index.html","./manifest.json","./vp.js?v=1"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(u.hostname.indexOf("script.google.com")>-1 || u.hostname.indexOf("googleusercontent.com")>-1){ return; }
  if(e.request.method!=="GET"){ return; }
  if(u.origin===location.origin){
    // network-first: always try the latest when online (updates show on first refresh), fall back to cache offline
    e.respondWith(
      fetch(e.request).then(resp=>{const cc=resp.clone();caches.open(CACHE).then(c=>c.put(e.request,cc));return resp;})
      .catch(()=>caches.match(e.request).then(r=>r||caches.match("./index.html")))
    );
  } else {
    e.respondWith(caches.match(e.request).then(r=> r || fetch(e.request).then(resp=>{const cc=resp.clone();caches.open(CACHE).then(c=>c.put(e.request,cc));return resp;}).catch(()=>r)));
  }
});
self.addEventListener("notificationclick",e=>{
  e.notification.close();
  const t=(e.notification.data&&e.notification.data.text)||"";
  e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(cs=>{
    for(const c of cs){ if(c.url.indexOf(self.registration.scope)===0){ c.postMessage({fd:"open",text:t}); return c.focus(); } }
    return self.clients.openWindow("./index.html?fd=1");
  }));
});
