// The ?sw keeps this apart from the page's own copy. Sharing one address made the page's load fail now and then when offline.
importScripts('files.js?sw');
const CACHE = 'bk-academy-' + self.ACADEMY_VERSION;
const FILES = ['./', 'index.html', 'style.css', 'app.js', 'art.js', 'fonts/gabarito.woff2', 'files.js', 'manifest.json', 'icon-192.png', 'icon-512.png', ...self.ACADEMY_SUBJECT_FILES, ...(self.ACADEMY_AUDIO ? [self.ACADEMY_AUDIO, 'audio/sample.mp3'] : [])];
self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())
));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('bk-academy-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())
));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(e.request, { ignoreSearch: true });
    if (hit) return hit;
    try { return await fetch(e.request); }
    catch (err) {
      if (e.request.mode === 'navigate') return (await cache.match('index.html')) || Response.error();
      return Response.error();
    }
  })());
});
