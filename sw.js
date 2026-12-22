// Service worker de Analog Editions: las páginas ya visitadas se pueden leer sin conexión.
// Al cambiar la web, subir el número de VERSION para que se renueve la caché.
const VERSION = 'ae-v26';
const BASICO = ['/', '/estilo.css', '/datos.js', '/catalogo.js', '/fotos.js', '/comun.js', '/guias', '/icon-192.png'];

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
    // 'no-cache': pregunta siempre al servidor si hay versión nueva (si no la hay, responde 304 y no descarga nada).
    fetch(r, { cache: 'no-cache' }).then(res => {
      if (res.ok) { const copia = res.clone(); caches.open(VERSION).then(c => c.put(r, copia)); }
      return res;
    }).catch(() => caches.match(r).then(c => c || caches.match('/')))
  );
});
