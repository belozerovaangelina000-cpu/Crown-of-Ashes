const CACHE = "crown-of-ashes-v2";
const FILES = [
  "./", "./index.html", "./manifest.webmanifest",
  "./assets/ballroom.svg", "./assets/library.svg", "./assets/gallery.svg",
  "./assets/adrian-neutral.svg", "./assets/adrian-smirk.svg", "./assets/adrian-angry.svg",
  "./assets/eleonora-neutral.svg", "./assets/eleonora-determined.svg", "./assets/eleonora-surprised.svg",
  "./assets/adrian-eleonora-final.svg"
];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)));
  self.skipWaiting();
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key)))));
  self.clients.claim();
});
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
    if (response.ok && new URL(event.request.url).origin === self.location.origin) {
      const copy = response.clone();
      caches.open(CACHE).then(cache => cache.put(event.request, copy));
    }
    return response;
  }).catch(() => caches.match("./index.html"))));
});
