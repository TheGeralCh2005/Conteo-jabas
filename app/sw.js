// Service Worker: guarda la app en el celular para que abra sin señal.
// Al publicar una versión nueva, cambia el número de CACHE.
var CACHE='jabas-v2.4';
var FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./logo-96.png','./wordmark.png','./fundo.jpg','./capacitor.js','./inter.woff2','./lora.woff2','./lora-italic.woff2'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(FILES)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==CACHE}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(function(r){
    return r||fetch(e.request).catch(function(){return caches.match('./index.html')});
  }));
});
