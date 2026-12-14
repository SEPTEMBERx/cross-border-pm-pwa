const CACHE_NAME = "agy-shelf-202612150546-d4e341";
const PRECACHE = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./pages/00-AGY%E6%8A%95%E5%96%82%E6%94%B6%E4%BB%B6%E7%AE%B1.html", "./pages/00-%E8%B7%A8%E5%A2%83%E4%BA%A4%E4%BB%98PM%E5%AE%9E%E6%88%98%E5%B7%A5%E4%BD%9C%E5%8F%B0-iPad%E7%A6%BB%E7%BA%BF%E7%89%88.html", "./pages/PM%E9%A2%84%E7%AE%97%E7%B3%BB%E7%BB%9F/00-PM%E9%A2%84%E7%AE%97%E4%B8%8E%E5%94%AE%E5%89%8D%E6%8A%A5%E4%BB%B7%E5%85%A8%E9%93%BE%E8%B7%AF%E6%9E%B6%E6%9E%84%E5%8F%8A%E5%86%B3%E7%AD%96%E5%B7%A5%E4%BD%9C%E5%8F%B0-iPad%E7%A6%BB%E7%BA%BF%E7%89%88.html", "./pages/00-%E8%B7%A8%E5%A2%83%E4%BA%A4%E4%BB%98PM%E5%AE%9E%E6%88%98%E5%B7%A5%E4%BD%9C%E5%8F%B0-6%E5%90%881%E5%90%88%E9%A1%B5%E7%89%88.html", "./pages/00B-%E8%B7%A8%E5%A2%83%E4%BA%A4%E4%BB%98%E6%B7%B1%E5%BA%A6%E8%BF%9B%E9%98%B6-%E8%A1%94%E6%8E%A5%C2%B7%E5%B9%B2%E7%B3%BB%E4%BA%BA%C2%B7%E6%A6%82%E5%BF%B5%E5%BA%93.html", "./pages/01-Incoterms2020-%E8%B4%B8%E6%98%93%E6%9C%AF%E8%AF%AD%E5%88%87%E5%88%86%E5%9B%BE.html", "./pages/02-LC%E4%BF%A1%E7%94%A8%E8%AF%81%E4%B8%8EBG%E4%BF%9D%E5%87%BD%E5%85%A8%E5%91%A8%E6%9C%9F%E9%9B%B7%E8%BE%BE.html", "./pages/03-3C%E5%BC%BA%E5%88%B6%E6%80%A7%E8%AE%A4%E8%AF%81%E5%89%8D%E7%BD%AE%E5%80%92%E6%8E%92.html", "./pages/04-%E4%B8%AD%E5%9B%BD%E5%85%8D%E7%A8%8E%E6%94%BF%E7%AD%96%E4%B8%8E3%E5%B9%B4%E7%9B%91%E7%AE%A1%E6%9C%9F.html", "./pages/05-%E5%9B%BD%E9%99%85%E6%B5%B7%E7%A9%BA%E8%BF%90%E6%8E%A7%E8%B4%B9%E4%B8%8E%E6%8F%90%E5%8D%95%E5%B7%A5%E4%BD%9C%E5%8F%B0.html", "./pages/06-%E4%B8%AD%E5%9B%BD%E6%B5%B7%E5%85%B3%E6%B8%85%E5%85%B3%E7%A8%8E%E8%B4%B9%E4%B8%8E%E6%AD%A2%E8%A1%80SOP.html", "./pages/AI%E5%B7%A5%E7%A8%8B/01-JEPA%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E5%8E%9F%E7%90%86%E4%B8%8E%E6%A0%B8%E6%9F%A5.html", "./pages/%E5%BC%80%E5%8F%91%E8%80%85%E5%B7%A5%E5%85%B7/01-TailRemote-0.5MB%E5%8E%9F%E7%94%9F%E4%BD%8E%E5%BB%B6%E8%BF%9F%E8%BF%9C%E7%A8%8B%E6%A1%8C%E9%9D%A2.html", "./pages/%E5%BC%80%E5%8F%91%E8%80%85%E5%B7%A5%E5%85%B7/02-Monid-Agent%E5%B7%A5%E5%85%B7%E7%BD%91%E5%85%B3%E6%9E%B6%E6%9E%84%E8%A7%A3%E6%9E%90.html"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => Promise.all(PRECACHE.map((u) => cache.add(u).catch(() => null))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(req).then((cached) => {
      const net = fetch(req).then((res) => {
        if (res && res.status === 200 && res.type === "basic") {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, clone));
        }
        return res;
      }).catch(() => cached || caches.match("./index.html"));
      return cached || net;
    })
  );
});
