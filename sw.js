const CACHE="rt-planner-v27";
const SHELL=["./","./index.html","./manifest.json","./vp.js?v=1","./vp-extra.js?v=1","./planner-plus.js?v=1","./dash-skin.js?v=1","./dash-skin.css?v=1"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!=="rt-books"&&k!=="px-share").map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(u.hostname==="raw.githubusercontent.com"){ return; }
  if(u.hostname.indexOf("script.google.com")>-1 || u.hostname.indexOf("googleusercontent.com")>-1){ return; }
  if(e.request.method==="POST"&&u.origin===location.origin&&/\/share-target\/?$/.test(u.pathname)){
    // صورة جاية من زرار «مشاركة» في الموبايل: نحطها في px-share والمخطط بيضيفها للوحة الإلهام
    e.respondWith((async()=>{try{const fd=await e.request.formData();const fs=fd.getAll("images");const c=await caches.open("px-share");let i=0;for(const f of fs){if(f&&f.size){await c.put(new Request("./px-share/"+Date.now()+"-"+(i++)),new Response(f,{headers:{"Content-Type":f.type||"image/jpeg"}}));}}}catch(err){}return Response.redirect("./?share=1",303);})());
    return;
  }
  if(e.request.method!=="GET"){ return; }
  if(e.request.headers.has("range")){ return; }
  if(u.origin===location.origin){
    // سريع: بيفتح على طول من النسخة المحفوظة، ويجيب الجديد في الخلفية عشان يظهر المرة الجاية
    const key=/\/(vp|vp-extra|planner-plus)\.js$/.test(u.pathname)?new Request(u.origin+u.pathname+"?v=1"):e.request;
    const net=fetch(e.request.mode==="navigate"?e.request.url:e.request,{cache:"no-cache"}).then(resp=>{if(resp&&resp.ok&&resp.status===200){const cc=resp.clone();caches.open(CACHE).then(c=>c.put(key,cc));}return resp;});
    e.respondWith(caches.match(key).then(r=>{if(r){e.waitUntil(net.catch(()=>{}));return r;}return net.catch(()=>caches.match("./index.html"));}));
  } else {
    e.respondWith(caches.match(e.request).then(r=> r || fetch(e.request).then(resp=>{const cc=resp.clone();caches.open(CACHE).then(c=>c.put(e.request,cc));return resp;}).catch(()=>r)));
  }
});
self.addEventListener("notificationclick",e=>{
  if(e.notification.tag==="vp-water")return;
  e.notification.close();
  const t=(e.notification.data&&e.notification.data.text)||"";
  e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(cs=>{
    for(const c of cs){ if(c.url.indexOf(self.registration.scope)===0){ c.postMessage({fd:"open",text:t}); return c.focus(); } }
    return self.clients.openWindow("./index.html?fd=1");
  }));
});

/* إشعار "اشرب مية" من السيرفر — بيوصل والمخطط مقفول */
self.addEventListener("push",e=>{
  e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(cs=>{
    const v=cs.find(c=>c.visibilityState==="visible"&&c.url.indexOf(self.registration.scope)===0);
    if(v){v.postMessage("vp-water");return;}
    return self.registration.showNotification("اشرب مية 💧",{body:"وقت كوباية مية يا كيمو",tag:"vp-water",renotify:true,requireInteraction:true,silent:false,vibrate:[200,100,200,100,300],icon:"icon-192.png",badge:"icon-192.png",data:{vp:"water"}});
  }));
});
self.addEventListener("notificationclick",e=>{
  if(e.notification.tag!=="vp-water")return;
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(cs=>{
    for(const c of cs){ if(c.url.indexOf(self.registration.scope)===0) return c.focus(); }
    return self.clients.openWindow("./index.html");
  }));
});
