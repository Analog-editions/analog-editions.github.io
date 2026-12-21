// Service worker de Analog Editions: las páginas ya visitadas se pueden leer sin conexión.
// Al cambiar la web, subir el número de VERSION para que se renueve la caché.
const VERSION = 'ae-v12';
const BASICO = ['/', '/index.html', '/estilo.css', '/datos.js', '/catalogo.js', '/fotos.js', '/comun.js', '/guias.html', '/icon-192.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(BASICO)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// Primero la red (siempre lo último); si no hay conexión, lo guardado.
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(
    fetch(r).then(res => {
      if (res.ok) { const copia = res.clone(); caches.open(VERSION).then(c => c.put(r, copia)); }
      return res;
    }).catch(() => caches.match(r).then(c => c || caches.match('/index.html')))
  );
});
