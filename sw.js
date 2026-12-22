// Retira la versión web antigua guardada en el celular y muestra la página de descarga.
// No borra registros (están en IndexedDB) ni la caché de la app en /app/.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil((async function () {
    var ks = await caches.keys();
    await Promise.all(ks.filter(function (k) { return k !== 'jabas-v2.4'; }).map(function (k) { return caches.delete(k); }));
    await self.registration.unregister();
    var cs = await self.clients.matchAll({ type: 'window' });
    cs.forEach(function (c) { if (c.url.indexOf('/app/') < 0) c.navigate(c.url); });
  })());
});
