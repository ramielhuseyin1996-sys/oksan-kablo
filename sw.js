// Oksan Kablo — uygulama kabuğunu telefonda saklar, fiyatlar her zaman canlı gelir.
var SURUM = 'oksan-v1';
var DOSYALAR = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', function (e) { self.skipWaiting(); e.waitUntil(caches.open(SURUM).then(function (c) { return c.addAll(DOSYALAR); })); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.filter(function (x) { return x !== SURUM; }).map(function (x) { return caches.delete(x); })); }));
  self.clients.claim();
});
self.addEventListener('fetch', function (e) {
  if (new URL(e.request.url).origin !== location.origin) return;   // Google tarafına dokunma
  e.respondWith(fetch(e.request).then(function (r) {
    var kopya = r.clone(); caches.open(SURUM).then(function (c) { c.put(e.request, kopya); }); return r;
  }).catch(function () { return caches.match(e.request); }));
});
