// Le journal est servi depuis la même origine : ne toucher qu'aux caches « vocalises- ».
const V='vocalises-v1';
const SHELL=['./','./manifest.webmanifest','./icons/icon-180.png','./icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('vocalises-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  const put=(k,res)=>{if(res.ok){const c=res.clone();e.waitUntil(caches.open(V).then(x=>x.put(k,c)))}return res};
  if(r.mode==='navigate'){e.respondWith(fetch(r.url,{cache:'no-store'}).then(res=>put('./',res)).catch(()=>caches.open(V).then(c=>c.match('./'))));return}
  if(u.origin===location.origin||/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))
    e.respondWith(caches.open(V).then(c=>c.match(r)).then(hit=>hit||fetch(r).then(res=>put(r,res))));
});
