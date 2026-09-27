/**
 * Service Worker — Gogo Arabic PWA
 * Phase 72: Offline & PWA
 *
 * Strategies:
 * - Cache-first: static assets (sprites, fonts, audio, images)
 * - Network-only: API calls are NEVER cached. /api/ responses are auth-bound, so
 *   caching them leaks one user's data to the next on a shared device (Phase 103-04).
 * - Stale-while-revalidate: JS/CSS bundles
 */

// scripts/generate-precache.mjs stamps the build version and full file list in front of this file.
const BUILD = self.__GOGO_BUILD__ || { version: 'v1', files: [] };
const CACHE_VERSION = `gogo-arabic-${BUILD.version}`;
const STATIC_CACHE = `${CACHE_VERSION}-static`;

// Static asset extensions for cache-first strategy
const STATIC_EXTENSIONS = [
  '.png', '.jpg', '.jpeg', '.gif', '.webp', '.svg',
  '.ttf', '.woff', '.woff2', '.otf',
  '.mp3', '.ogg', '.wav', '.m4a',
  '.json',
];

// Servers add `Vary: Origin`, and module scripts send an Origin header that the precache did not,
// so lookups must ignore Vary or nothing precached would ever be found offline.
const MATCH = { ignoreVary: true };

// API path prefix
const API_PREFIX = '/api/';

// Assets to precache on install
// Relative to the SW scope so they resolve correctly under both a root deploy
// ('/') and a GitHub Pages project path ('/gogo-arabic/').
const PRECACHE_URLS = [
  './',
  './index.html',
];

// ─── INSTALL ───────────────────────────────────────────────────────────────────
// The shell must cache or install fails; the rest of the game is fetched in small batches so a
// single missing file never blocks offline play for everything else.
self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(STATIC_CACHE);
    await cache.addAll(PRECACHE_URLS);
    const files = BUILD.files.filter((f) => !PRECACHE_URLS.includes(f));
    for (let i = 0; i < files.length; i += 25) {
      await Promise.all(files.slice(i, i + 25).map((f) => cache.add(f).catch(() => {})));
    }
    await self.skipWaiting();
  })());
});

// ─── ACTIVATE ──────────────────────────────────────────────────────────────────
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          // Delete every gogo cache except the current static cache. This also
          // purges any legacy `${CACHE_VERSION}-api` cache from older SW versions,
          // clearing data that may have leaked across users (Phase 103-04).
          .filter((key) => key.startsWith('gogo-arabic-') && key !== STATIC_CACHE)
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

// ─── FETCH ─────────────────────────────────────────────────────────────────────
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Only handle same-origin requests
  if (url.origin !== self.location.origin) return;

  // API calls: NetworkOnly — never read or write a cache. /api/ responses are
  // auth-bound; caching them would leak data across users on shared devices.
  if (url.pathname.startsWith(API_PREFIX)) {
    event.respondWith(networkOnly(request));
    return;
  }

  // Static assets: cache-first
  if (isStaticAsset(url.pathname)) {
    event.respondWith(cacheFirst(request, STATIC_CACHE));
    return;
  }

  // JS/CSS bundles: stale-while-revalidate
  if (url.pathname.match(/\.(js|css)$/)) {
    event.respondWith(staleWhileRevalidate(request, STATIC_CACHE));
    return;
  }

  // Navigation requests: network-first (SPA fallback to index.html)
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request).catch(() => caches.match('./index.html', MATCH))
    );
    return;
  }
});

// ─── STRATEGIES ────────────────────────────────────────────────────────────────

/**
 * Cache-first: check cache, fall back to network and cache the response
 */
async function cacheFirst(request, cacheName) {
  const cached = await caches.match(request, MATCH);
  if (cached) return cached;

  try {
    const response = await fetch(request);
    if (response.ok) {
      const cache = await caches.open(cacheName);
      cache.put(request, response.clone());
    }
    return response;
  } catch {
    return new Response('Offline', { status: 503, statusText: 'Service Unavailable' });
  }
}

/**
 * Network-only: go to the network and never touch any cache. On failure return a
 * fresh 503 — we must NOT fall back to cached, auth-bound /api/ data (Phase 103-04).
 */
async function networkOnly(request) {
  try {
    return await fetch(request);
  } catch {
    return new Response(JSON.stringify({ error: 'offline' }), {
      status: 503,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}

/**
 * Stale-while-revalidate: return cache immediately, update in background
 */
async function staleWhileRevalidate(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request, MATCH);

  const networkPromise = fetch(request).then((response) => {
    if (response.ok) {
      cache.put(request, response.clone());
    }
    return response;
  }).catch(() => cached);

  return cached || networkPromise;
}

// ─── HELPERS ───────────────────────────────────────────────────────────────────

function isStaticAsset(pathname) {
  return STATIC_EXTENSIONS.some((ext) => pathname.endsWith(ext));
}

// ─── OFFLINE SYNC QUEUE (message-based) ────────────────────────────────────────
// The app posts messages to the SW to queue offline review results.
// When back online, the SW syncs them.

const SYNC_DB_NAME = 'gogo-arabic-offline-sync';
const SYNC_STORE = 'review-queue';

function openSyncDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(SYNC_DB_NAME, 1);
    request.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(SYNC_STORE)) {
        db.createObjectStore(SYNC_STORE, { keyPath: 'id', autoIncrement: true });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function enqueueReview(data) {
  const db = await openSyncDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(SYNC_STORE, 'readwrite');
    const store = tx.objectStore(SYNC_STORE);
    store.add({ ...data, timestamp: Date.now() });
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function getQueuedReviews() {
  const db = await openSyncDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(SYNC_STORE, 'readonly');
    const store = tx.objectStore(SYNC_STORE);
    const request = store.getAll();
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function clearQueue() {
  const db = await openSyncDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(SYNC_STORE, 'readwrite');
    const store = tx.objectStore(SYNC_STORE);
    store.clear();
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

// Handle messages from the app
self.addEventListener('message', (event) => {
  const { type, payload } = event.data || {};

  if (type === 'QUEUE_REVIEW') {
    enqueueReview(payload).then(() => {
      event.source?.postMessage({ type: 'REVIEW_QUEUED', payload });
    });
  }

  if (type === 'GET_QUEUED_REVIEWS') {
    getQueuedReviews().then((reviews) => {
      event.source?.postMessage({ type: 'QUEUED_REVIEWS', payload: reviews });
    });
  }

  if (type === 'CLEAR_REVIEW_QUEUE') {
    clearQueue().then(() => {
      event.source?.postMessage({ type: 'QUEUE_CLEARED' });
    });
  }

  if (type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});
