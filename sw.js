// Permite usar la app sin internet. Abre siempre la copia guardada y, si hay red,
// baja la versión nueva por detrás: los cambios se ven la próxima vez que se abre.
const CACHE = "contador-celulas";
const ARCHIVOS = ["./", "manifest.webmanifest", "iconos/icono-180.png", "iconos/icono-192.png",
  "iconos/icono-512.png", "fuente/atkinson-400.woff2", "fuente/atkinson-700.woff2"];

self.addEventListener("install", e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS.map(a => new Request(a, { cache: "reload" })))));
});
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || !r.url.startsWith(self.registration.scope)) return;
  const clave = r.mode === "navigate" ? self.registration.scope : r.url;
  const red = fetch(clave, { cache: "no-cache" }).then(async res => {
    if (res.ok) await (await caches.open(CACHE)).put(clave, res.clone());
    return res;
  });
  e.waitUntil(red.catch(() => {}));
  e.respondWith(caches.open(CACHE).then(c => c.match(clave)).then(g => g || red));
});
