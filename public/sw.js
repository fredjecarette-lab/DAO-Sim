/* Chronicles of the Fated Dao - service worker (hand-written, no build step).
 * Bump CACHE_VERSION to force clients to drop old caches. */
const CACHE_VERSION = 'v1';
const SHELL_CACHE = `fated-dao-shell-${CACHE_VERSION}`;
const ASSET_CACHE = `fated-dao-assets-${CACHE_VERSION}`;
const IMAGE_CACHE = `fated-dao-images-${CACHE_VERSION}`;
const KNOWN_CACHES = [SHELL_CACHE, ASSET_CACHE, IMAGE_CACHE];
const SHELL_URL = '/';
const PRECACHE = [
  SHELL_URL,
  '/manifest.webmanifest',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/icons/apple-touch-icon.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(SHELL_CACHE)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith('fated-dao-') && !KNOWN_CACHES.includes(key))
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

function isCacheable(response) {
  return response && response.ok && response.type === 'basic';
}

// Network-first for page navigations; offline falls back to the cached app shell.
async function handleNavigation(request) {
  const cache = await caches.open(SHELL_CACHE);
  try {
    const response = await fetch(request);
    if (isCacheable(response)) {
      cache.put(SHELL_URL, response.clone());
    }
    return response;
  } catch (err) {
    const cached = await cache.match(SHELL_URL);
    if (cached) return cached;
    throw err;
  }
}

// Cache-first: hashed Vite bundles never change under the same URL, and the
// timestamp-named WebP art is effectively immutable, so each file downloads once.
async function cacheFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (isCacheable(response)) {
    cache.put(request, response.clone());
  }
  return response;
}

// Network-first with cache fallback for small shell files (manifest, icons).
async function networkFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  try {
    const response = await fetch(request);
    if (isCacheable(response)) {
      cache.put(request, response.clone());
    }
    return response;
  } catch (err) {
    const cached = await cache.match(request);
    if (cached) return cached;
    throw err;
  }
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/')) return;
  // Range requests (audio/video seeking) don't play well with Cache API.
  if (request.headers.has('range')) return;

  if (request.mode === 'navigate') {
    event.respondWith(handleNavigation(request));
    return;
  }

  if (url.pathname.startsWith('/assets/')) {
    event.respondWith(cacheFirst(request, ASSET_CACHE));
    return;
  }

  if (url.pathname.startsWith('/src/assets/images/')) {
    event.respondWith(cacheFirst(request, IMAGE_CACHE));
    return;
  }

  if (PRECACHE.includes(url.pathname)) {
    event.respondWith(networkFirst(request, SHELL_CACHE));
  }
});
