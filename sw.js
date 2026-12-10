const CACHE="rt-planner-v10";
const SHELL=["./","./index.html","./manifest.json"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(u.hostname.indexOf("script.google.com")>-1 || u.hostname.indexOf("googleusercontent.com")>-1){ return; }
  if(e.request.method!=="GET"){ return; }
  if(u.origin===location.origin){
    e.respondWith(caches.match(e.request).then(r=>r|| fetch(e.request).then(resp=>{const cc=resp.clone();caches.open(CACHE).then(c=>c.put(e.request,cc));return resp;}).catch(()=>caches.match("./index.html"))));
  } else {
    e.respondWith(caches.match(e.request).then(r=> r || fetch(e.request).then(resp=>{const cc=resp.clone();caches.open(CACHE).then(c=>c.put(e.request,cc));return resp;}).catch(()=>r)));
  }
});
