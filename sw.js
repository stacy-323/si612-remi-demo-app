// Offline support for the REMI demo. Bump V when you want every device to refresh its cache.
const V = 'remi-v1';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== V).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin === location.origin) {
    // Your own files: try the network first so updates show up, fall back to the saved copy offline.
    e.respondWith(
      fetch(r)
        .then(res => { const copy = res.clone(); caches.open(V).then(c => c.put(r, copy)); return res; })
        .catch(() => caches.match(r).then(m => m || caches.match('index.html')))
    );
  } else if (/fonts\.(googleapis|gstatic)\.com$/.test(u.host)) {
    // Inter font: serve the saved copy and refresh it in the background.
    e.respondWith(
      caches.open(V).then(c => c.match(r).then(m => {
        const net = fetch(r).then(res => { c.put(r, res.clone()); return res; }).catch(() => m);
        return m || net;
      }))
    );
  }
});
