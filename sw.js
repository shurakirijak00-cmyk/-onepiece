const prefix='op-'+self.registration.scope+'-',key=prefix+'5'
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(['./','./index.html','./192.png','./512.png','./manifest.webmanifest'].map(p=>new Request(p,{cache:'reload'})))).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k===prefix+'2'||k===prefix+'3'||k===prefix+'4').map(k=>caches.delete(k)))).then(()=>self.clients.claim()))
self.onfetch=e=>{
 const r=e.request
 if(!r.url.startsWith(self.registration.scope)||r.method!=='GET')return
 e.respondWith((async()=>{
 const c=await caches.open(key)
 if(r.mode==='navigate'){
 try{const res=await fetch(r,{cache:'no-cache'});if(res.ok){await c.put('./index.html',res.clone());return res}}catch{}
 return await c.match('./index.html')||Response.error()
 }
 return await c.match(r)||fetch(r)
 })())
}
