const C='sq-app-v11';
const F=['./','css/base.css?v=11','css/shell.css?v=11','css/superieurs.css?v=11','css/comptes.css?v=11','css/redesign.css?v=11','js/minuteries.js?v=11','js/icones-svg.js?v=11','js/app-1.js?v=11','js/app-2.js?v=11','js/app-3.js?v=11','js/app-4.js?v=11','js/emojis.js?v=11','js/complements.js?v=11','js/profil.js?v=11','js/langue.js?v=11'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>/^sq-app-/.test(n)&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url),lib=/jsdelivr|unpkg|fonts\.g/.test(u.host);
 if(r.method!=='GET'||(u.origin!==location.origin&&!lib))return;
 e.respondWith(caches.open(C).then(async c=>{
  if(lib){const hit=await c.match(r);if(hit)return hit;const n=await fetch(r);if(n.ok)c.put(r,n.clone());return n}
  try{const n=await Promise.race([fetch(r,{cache:'no-cache'}),new Promise((_,j)=>setTimeout(j,4000))]);if(n.ok)c.put(r,n.clone());return n}
  catch(x){const hit=await c.match(r,{ignoreSearch:r.mode==='navigate'});return hit||fetch(r)}}))});
