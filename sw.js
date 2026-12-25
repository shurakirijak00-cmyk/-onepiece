const key='op-'+self.registration.scope+'-2'
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(['./','./index.html','./192.png','./512.png','./manifest.webmanifest'])))
self.onfetch=e=>e.respondWith(caches.open(key).then(async c=>await c.match(e.request)||fetch(e.request)))
