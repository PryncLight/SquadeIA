const C='sq-app-v2';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.delete('sq-app-v1').then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url),lib=/jsdelivr|unpkg|fonts\.g/.test(u.host);
 if(r.method!=='GET'||(u.origin!==location.origin&&!lib))return;
 e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(r,{ignoreSearch:!lib});
  if(lib&&hit)return hit;
  try{const n=await fetch(r,lib?{}:{cache:'no-cache'});if(n.ok)c.put(r,n.clone());return n}catch(err){if(hit)return hit;throw err}}))});
