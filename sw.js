// Eerst het netwerk (zodat updates meteen binnenkomen), anders de bewaarde kopie.
// Verhoog bij een nieuwe versie dit nummer en ?v= in index.html.
const CACHE = 'moppie-3';
const FILES = ['./', 'css/app.css', 'fonts/baloo2.woff2', 'js/settings.js', 'js/art.js', 'js/sound.js', 'js/games.js', 'js/more.js', 'js/draw.js', 'js/stories.js', 'js/extra.js', 'js/app.js',
  'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png'];
const plain = r => { const u = new URL(r.url); u.search = u.hash = ''; return u.href; };

self.addEventListener('install', e => e.waitUntil(caches.open(CACHE)
  .then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(all => Promise.all(all.filter(k => k.startsWith('moppie-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok && r.status === 200 && !r.redirected) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(plain(e.request), copy))); }
    return r;
  }).catch(() => caches.match(plain(e.request)).then(r => r || Response.error())));
});
