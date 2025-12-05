const PRECACHE = 'precache-v1';
const RUNTIME = 'runtime';
const API_CACHE = 'api-cache-v1';
const IMAGE_CACHE = 'image-cache-v1';

const PRECACHE_URLS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/favicon.ico',
  '/icons/icon_1.png',
  '/icons/icon_2.png',
  '/static/js/main.ec91c8f2.js',
  '/static/css/main.05729f4f.css'
];

self.addEventListener('install', event => {
  console.log('[Service Worker] Install event: Pre-caching App Shell');
  event.waitUntil(
    caches.open(PRECACHE)
      .then(cache => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
      .catch(err => console.error('[Service Worker] Pre-cache failed:', err))
  );
});

self.addEventListener('activate', event => {
  console.log('[Service Worker] Activate event: Cleaning up old caches');
  const currentCaches = [PRECACHE, RUNTIME, API_CACHE, IMAGE_CACHE];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (!currentCaches.includes(cacheName)) {
            console.log('[Service Worker] Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);

  if (request.mode === 'navigate') {
    event.respondWith(
      caches.match('/index.html').then(cached => cached || fetch(request))
        .catch(() => new Response('<h1>Offline</h1><p>You appear to be offline. The main content could not be loaded.</p>', {
          headers: { 'Content-Type': 'text/html' },
          status: 503
        }))
    );
    return;
  }

  if (url.origin === 'https://rickandmortyapi.com' && url.pathname.startsWith('/api/character')) {
    event.respondWith(
      caches.open(API_CACHE).then(cache =>
        fetch(request)
          .then(response => {
            if (response && response.status === 200) cache.put(request, response.clone());
            return response;
          })
          .catch(() =>
            cache.match(request).then(cached => cached || new Response(JSON.stringify({ error: 'Offline. No cached data available.' }), {
              headers: { 'Content-Type': 'application/json' },
              status: 503
            }))
          )
      )
    );
    return;
  }
 
  if (request.destination === 'image' || /\.(png|jpg|jpeg|gif|webp|svg)$/.test(url.pathname)) {
    event.respondWith(
      caches.open(IMAGE_CACHE).then(cache =>
        cache.match(request).then(cached =>
          cached || fetch(request)
            .then(response => { 
              if (response && response.status === 200) cache.put(request, response.clone());
              return response; 
            })
            .catch(() => new Response('', { status: 404 })) 
        )
      )
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(cached => cached || fetch(request)
      .then(response => {
        return caches.open(RUNTIME).then(cache => {
          if (response && response.status === 200) cache.put(request, response.clone());
          return response;
        });
      })
      .catch(() => new Response('Offline', { status: 503 }))
    )
  );
});