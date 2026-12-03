// shortcut: caché manual por versión; sube VERSION cada vez que cambie cualquier archivo, o los jugadores verán la versión vieja.
const VERSION = 'v3';
const ARCHIVOS = ['./', 'index.html', 'style.css', 'game.js', 'engine.js', 'cards.json', 'siluetas.js', 'manifest.json',
  'fonts/rubik-dirt.woff2', 'fonts/spectral.woff2', 'fonts/spectral-italic.woff2',
  'icons/icon.svg', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request)));
});
