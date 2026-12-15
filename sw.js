/* Offline-Betrieb der Trainings-App. Build 20261215-093804 */
const CACHE = 'trainingsplan-20261215-093804';
const ASSETS = ["./", "index.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "fonts/barlow-latin-400-normal.woff2", "fonts/barlow-latin-500-normal.woff2", "fonts/barlow-latin-600-normal.woff2", "fonts/barlow-condensed-latin-600-normal.woff2", "fonts/barlow-condensed-latin-700-normal.woff2", "fonts/poppins-latin-200-normal.woff2", "fonts/poppins-latin-700-normal.woff2", "fonts/poppins-latin-900-normal.woff2"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.mode === 'navigate') {
    // Seite: erst Netz (damit Updates ankommen), ohne Netz aus dem Speicher
    e.respondWith(fetch(r).then(x => { const cp = x.clone(); caches.open(CACHE).then(c => c.put('index.html', cp)); return x; }).catch(() => caches.match('index.html')));
    return;
  }
  // Schriften, Symbole: erst Speicher, sonst Netz
  e.respondWith(caches.match(r).then(m => m || fetch(r).then(x => { if (x.ok) { const cp = x.clone(); caches.open(CACHE).then(c => c.put(r, cp)); } return x; })));
});
