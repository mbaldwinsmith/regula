const release="dcb0162903b9036c28", files=["index.html","manifest.json","app.js","styles.css","icon-192.png","icon-512.png","assets/cloister.svg","assets/lora-500.woff2","assets/mark.svg","assets/react-dom.js","assets/react.js","assets/source-sans-3-400.woff2","assets/source-sans-3-600.woff2"];
const scope = self.registration.scope;
const prefix = "regula:" + scope + ":";
const cacheName = prefix + release;
const assets = new Set(files.map((f) => new URL(f, scope).href));
self.addEventListener("install", (event) =>
  event.waitUntil(
    (async () => {
      const cache = await caches.open(cacheName);
      await cache.addAll(
        [...assets].map((url) => new Request(url, { cache: "reload" })),
      );
    })(),
  ),
);
self.addEventListener("activate", (event) =>
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys())
        if (key.startsWith(prefix) && key !== cacheName)
          await caches.delete(key);
      await self.clients.claim();
    })(),
  ),
);
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || !req.url.startsWith(scope)) return;
  const url = new URL(req.url);
  url.search = "";
  if (url.href === scope) url.pathname += "index.html";
  if (!assets.has(url.href)) return;
  event.respondWith(
    caches
      .open(cacheName)
      .then(async (cache) => (await cache.match(url.href)) || fetch(req)),
  );
});
