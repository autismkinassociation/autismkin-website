// Autism Kin offline support (the "Add to home screen" app).
// Pages always come from the network first, so updates show right away; when there is no internet,
// the last saved copy is used. Saved boards ("My boards") live on the device and work offline.
// Videos are not stored here (they are large and stream from Cloudflare).
const CACHE = "ak-v1";
const CORE = [
  "/", "/es/", "/zh/",
  "/visual-supports/", "/es/visual-supports/", "/zh/visual-supports/",
  "/videos/", "/es/videos/", "/zh/videos/",
  "/course/", "/es/course/", "/zh/course/",
  "/fonts/fraunces.woff2", "/favicon.svg", "/apple-touch-icon.png", "/img/icon-192.png", "/img/icon-512.png", "/manifest.webmanifest"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => Promise.allSettled(CORE.map((u) => c.add(u)))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // videos, captions, forms and other services go straight to the network

  // Pages: network first, saved copy when offline.
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req).then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(url.pathname, copy)); }
        return res;
      }).catch(() => caches.match(url.pathname).then((hit) => hit || caches.match("/visual-supports/") || caches.match("/")))
    );
    return;
  }

  // Fonts, icons and small images: use the saved copy, refresh it in the background.
  if (/^\/(fonts|img)\//.test(url.pathname) || /\.(svg|ico|png|woff2|webmanifest)$/.test(url.pathname)) {
    e.respondWith(
      caches.match(req).then((hit) => {
        const net = fetch(req).then((res) => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); } return res; }).catch(() => hit);
        return hit || net;
      })
    );
  }
});
