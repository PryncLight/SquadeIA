const C='sq-app-v5';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>/^sq-app-/.test(n)&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url),lib=/jsdelivr|unpkg|fonts\.g/.test(u.host);
 if(r.method!=='GET'||(u.origin!==location.origin&&!lib))return;
 e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(r,{ignoreSearch:!lib});
  const net=fetch(r,lib?{}:{cache:'no-cache'}).then(n=>{if(n.ok)c.put(r,n.clone());return n});
  if(hit){e.waitUntil(net.catch(()=>{}));return hit}
  return net}))});
