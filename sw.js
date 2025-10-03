const CACHE_NAME = 'parade-v1';
const STATIC_ASSETS = [
  '/',
  '/index.html',
  // add other static assets you rely on (if you have css/js files)
];

// Install: cache shell
self.addEventListener('install', evt => {
  evt.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(STATIC_ASSETS))
  );
  self.skipWaiting();
});

// Activate: cleanup old caches
self.addEventListener('activate', evt => {
  evt.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Fetch: network-first for API requests, cache-first for static
self.addEventListener('fetch', evt => {
  const url = new URL(evt.request.url);

  // For Open-Meteo / NASA API calls - try network first
  if (url.hostname.includes('open-meteo.com') || url.hostname.includes('power.larc.nasa.gov')) {
    evt.respondWith(
      fetch(evt.request).catch(() => caches.match(evt.request))
    );
    return;
  }

  // For local static resources - cache first
  evt.respondWith(
    caches.match(evt.request).then(cached => cached || fetch(evt.request))
  );
});
