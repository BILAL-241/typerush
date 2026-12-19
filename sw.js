/* TypeRush offline support: network first, so visitors always get the newest files, with a cached copy as the fallback when offline. */
const C = 'typerush-studio-v4';
const ASSETS = ['/', '/index.html', '/style.css', '/studio.css', '/studio.js', '/welcome.html', '/welcome.css', '/welcome-route.js', '/welcome-motion.js', '/review.js', '/max.js', '/script.js', '/fx.js', '/extras.js', '/footer.js', '/anim.js', '/more.js', '/neon.js', '/plus.js', '/blog.html', '/about.html', '/contact.html', '/privacy.html', '/stats.html', '/icon.svg', '/manifest.webmanifest'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(C).then((c) => Promise.all(ASSETS.map((a) => c.add(a).catch(() => {})))).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== C).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/api/')) return;
  e.respondWith(fetch(r).then((res) => { const cp = res.clone(); caches.open(C).then((c) => c.put(r, cp)); return res; }).catch(() => caches.match(r).then((m) => m || caches.match('/index.html'))));
});
