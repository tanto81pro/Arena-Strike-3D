// Oyun /blokvarn/ adresine taşındı: eski kopyayı sil, çekil.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('as3d-')).map(x=>caches.delete(x)))).then(()=>self.registration.unregister())));
