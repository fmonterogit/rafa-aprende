/*
 * Service worker de Rafa aprende.
 * Estrategia "primero la red": siempre intenta traer la versión más nueva del sitio
 * y guarda una copia; si no hay internet, usa la copia. Así funciona sin conexión
 * y nunca se queda pegado en una versión vieja.
 */
const CACHE = 'rafa-aprende-v1';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;                          // los envíos a la hoja pasan directo
  const url = new URL(req.url);
  const propio = url.origin === self.location.origin;
  const fuentes = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!propio && !fuentes) return;
  e.respondWith(
    fetch(req)
      .then(res => {
        if (res.ok || res.type === 'opaque') {
          const copia = res.clone();
          caches.open(CACHE).then(c => c.put(req, copia));
        }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }))
  );
});
