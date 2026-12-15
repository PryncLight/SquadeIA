const C='sq-app-v6';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>/^sq-app-/.test(n)&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url),lib=/jsdelivr|unpkg|fonts\.g/.test(u.host);
 if(r.method!=='GET'||(u.origin!==location.origin&&!lib))return;
 e.respondWith(caches.open(C).then(async c=>{
  if(lib){const hit=await c.match(r);if(hit)return hit;const n=await fetch(r);if(n.ok)c.put(r,n.clone());return n}
  try{const n=await Promise.race([fetch(r,{cache:'no-cache'}),new Promise((_,j)=>setTimeout(j,4000))]);if(n.ok)c.put(r,n.clone());return n}
  catch(x){const hit=await c.match(r,{ignoreSearch:true});return hit||fetch(r)}}))});
