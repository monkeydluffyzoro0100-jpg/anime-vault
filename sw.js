self.addEventListener("install", e => {
  e.waitUntil(
    caches.open("anime-vault").then(cache => {
      return cache.addAll([
        "./",
        "./index.html",
        "./nico_robin.jpg",
        "./strawhats.jpg"
      ]);
    })
  );
});

self.addEventListener("fetch", e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});
