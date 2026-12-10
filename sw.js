// UorS service worker: app radi offline. Povećaj VERSION pri svakoj izmeni fajlova.
const VERSION = 'uors-v2.12.0';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/favicon-32.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  // Stranica: prvo mreža (da stignu izmene), pa keš ako nema interneta.
  if (req.mode === 'navigate') {
    e.respondWith(
      // no-cache: uvek proveri na serveru (GitHub Pages inače keširа stranicu ~10 min)
      fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' }).then(res => {
        const copy = res.clone();
        caches.open(VERSION).then(c => c.put('./index.html', copy));
        return res;
      }).catch(() => caches.match('./index.html'))
    );
    return;
  }
  // Ostalo: keš, pa mreža.
  e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});
