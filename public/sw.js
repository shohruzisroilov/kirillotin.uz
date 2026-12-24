const CACHE_NAME = 'kirillotin-v1.3.2';

// Essential static resources to pre-cache on install
const PRECACHE_ASSETS = [
  '/',
  '/manifest.webmanifest',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/icons/icon-maskable.png',
  '/logo-kl.png',
  '/icon.png'
];

// The home page's scripts, styles and fonts have a new name after every build,
// so their names are read from the page itself. One visit is then enough offline.
async function cacheHomeFiles(cache) {
  const page = await cache.match('/');
  if (!page) return;
  const files = new Set((await page.text()).match(/\/_next\/static\/[\w./%()[\]-]+\.(?:js|css|woff2)/g));
  await Promise.all([...files].map((file) => cache.add(file).catch(() => {})));
}

// Install Event: Pre-cache core shell
self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      try {
        await cache.addAll(PRECACHE_ASSETS);
        await cacheHomeFiles(cache);
      } catch (err) {
        console.warn('Pre-cache error (non-fatal):', err);
      }
    })
  );
});

// Activate Event: Clean up legacy caches & take control immediately
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch Event: Offline fallback & caching strategies
self.addEventListener('fetch', (event) => {
  const request = event.request;

  // Only handle GET requests
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Skip browser extensions or cross-origin analytics if needed
  if (url.protocol === 'chrome-extension:' || url.hostname.includes('googletagmanager.com') || url.hostname.includes('google-analytics.com')) {
    return;
  }

  // 1. Navigation requests (HTML pages): Network First -> Fallback to Cache / Root
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const responseClone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, responseClone));
          }
          return networkResponse;
        })
        .catch(async () => {
          const cachedResponse = await caches.match(request);
          if (cachedResponse) return cachedResponse;
          
          // Fallback to root index page for SPA/PWA client routing
          const rootCached = await caches.match('/');
          if (rootCached) return rootCached;

          return new Response(
            '<!doctype html><html lang="uz"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Internet yoʻq</title></head><body><h2>Internet yoʻq</h2><p>Internetga ulaning va qayta urinib koʻring.</p><button onclick="location.reload()">Qayta urinish</button></body></html>',
            { headers: { 'Content-Type': 'text/html; charset=utf-8' } }
          );
        })
    );
    return;
  }

  // 2. Page data for moving between pages: always fresh, so an old version never shows after an update.
  if (url.searchParams.has('_rsc')) return;

  // 3. Static Assets (JS, CSS, Images, Fonts): Stale-While-Revalidate / Cache First
  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      const fetchPromise = fetch(request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
            const responseClone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, responseClone));
          }
          return networkResponse;
        })
        .catch(() => {
          // Silent catch for static assets when offline
        });

      return cachedResponse || fetchPromise;
    })
  );
});
