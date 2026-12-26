const versi = "devvault-1.0.0";
self.addEventListener("activate", (e) =>
  e.waitUntil(
    Promise.all([self.clients.claim(), caches.delete("devvault-rc1")]),
  ),
);
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (
    u.origin !== location.origin ||
    e.request.method !== "GET" ||
    u.search ||
    !(
      e.request.mode === "navigate" ||
      u.pathname.startsWith("/assets/") ||
      u.pathname === "/favicon.svg"
    )
  )
    return;
  e.respondWith(
    (async () => {
      const cache = await caches.open(versi);
      try {
        const r = await fetch(e.request);
        if (r.ok) await cache.put(e.request, r.clone());
        return r;
      } catch {
        return (await cache.match(e.request)) || Response.error();
      }
    })(),
  );
});
