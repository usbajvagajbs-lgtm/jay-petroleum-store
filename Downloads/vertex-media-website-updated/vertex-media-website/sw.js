// Minimal service worker — required for "Add to Home Screen" / installability.
// Intentionally does NOT cache Supabase data or admin.html content, so
// your portfolio always shows the latest items instead of stale cached ones.

const CACHE_NAME = "vertex-media-shell-v1";
const SHELL_ASSETS = [
  "/index.html",
  "/manifest.json",
  "/icons/icon-192.png",
  "/icons/icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

// Network-first for navigation & data, so content stays fresh.
// Falls back to cached shell only if the network is unavailable.
self.addEventListener("fetch", (event) => {
  const { request } = event;

  if (request.method !== "GET") return;

  event.respondWith(
    fetch(request).catch(() =>
      caches.match(request).then((cached) => cached || caches.match("/index.html"))
    )
  );
});
