const CACHE_NAME = "my-app-cache-v2";
const PRECACHE_URLS = ["/", "/icon-192.png", "/icon-512.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) =>
        Promise.all(
          cacheNames
            .filter(
              (cacheName) =>
                (cacheName === "my-app-v1" ||
                  cacheName.startsWith("my-app-cache-")) &&
                cacheName !== CACHE_NAME
            )
            .map((cacheName) => caches.delete(cacheName))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      (async () => {
        try {
          const response = await fetch(request);
          if (response.ok && url.pathname === "/") {
            const cache = await caches.open(CACHE_NAME);
            try {
              await cache.put("/", response.clone());
            } catch (error) {
              console.error("Failed to update the cached homepage:", error);
            }
          }
          return response;
        } catch (error) {
          const cachedPage =
            (await caches.match(request)) || (await caches.match("/"));
          if (cachedPage) return cachedPage;
          throw error;
        }
      })()
    );
    return;
  }

  event.respondWith(
    (async () => {
      const cachedResponse = await caches.match(request);
      if (cachedResponse) return cachedResponse;

      const response = await fetch(request);
      if (
        response.ok &&
        (url.pathname.startsWith("/_next/static/") ||
          /\.(css|js|png|svg|ico|webp|woff2?)$/i.test(url.pathname))
      ) {
        const cache = await caches.open(CACHE_NAME);
        try {
          await cache.put(request, response.clone());
        } catch (error) {
          console.error("Failed to cache a static asset:", error);
        }
      }
      return response;
    })()
  );
});