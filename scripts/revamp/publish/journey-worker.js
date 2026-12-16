// Only enabled after a player asks to keep an offline copy in Settings.
// This worker never writes saves or adds network responses to the game cache.
const root = self.registration.scope;
const pointer = new URL('installed-copy.json', root).href;
const cachedPages = new Set();
self.addEventListener('install', (e) => e.waitUntil(self.skipWaiting()));
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

async function installed() {
  const directory = await caches.open('gogo-journey-index-v1');
  const r = await directory.match(pointer);
  if (!r) return null;
  const item = await r.json();
  if (!/^[a-f0-9]{24}$/.test(item.stamp) || !/^gogo-journey-pack-[a-z0-9-]{24,78}$/.test(item.name))
    return null;
  return { stamp: item.stamp, cache: await caches.open(item.name) };
}

async function landing(e, url) {
  let online, saved;
  if (navigator.onLine !== false) {
    try {
      online = await fetch(e.request);
      if (online.ok) {
        // A network navigation gets the newest build. Its assets may come from
        // the local copy only if the two versions are identical.
        saved = await installed();
        if (saved && e.resultingClientId && (await online.clone().text()).includes(saved.stamp)) {
          cachedPages.add(e.resultingClientId);
        }
        return online;
      }
    } catch {
      /* fall through to the last complete version */
    }
  }
  saved ||= await installed();
  const copy = await saved?.cache.match(
    new URL(url.pathname.includes('/play') ? 'play/index.html' : 'index.html', root).href
  );
  if (copy) {
    if (e.resultingClientId) cachedPages.add(e.resultingClientId);
    return copy;
  }
  return online || fetch(e.request);
}
async function partial(r, spec) {
  const slice = /^bytes=(\d*)-(\d*)$/.exec(spec.trim());
  if (!slice || (!slice[1] && !slice[2])) return r;
  const bytes = await r.arrayBuffer();
  const n = bytes.byteLength;
  const from = slice[1] ? Number(slice[1]) : Math.max(0, n - Number(slice[2]));
  const to = slice[2] && slice[1] ? Math.min(n - 1, Number(slice[2])) : n - 1;
  if (!Number.isSafeInteger(from) || !Number.isSafeInteger(to) || from > to || from >= n)
    return new Response(null, { status: 416, headers: { 'content-range': 'bytes */' + n } });
  const headers = new Headers(r.headers);
  headers.set('accept-ranges', 'bytes');
  headers.set('content-range', 'bytes ' + from + '-' + to + '/' + n);
  headers.set('content-length', String(to - from + 1));
  return new Response(bytes.slice(from, to + 1), { status: 206, headers });
}
async function asset(e, url) {
  const preferCache = cachedPages.has(e.clientId) || navigator.onLine === false;
  let online;
  if (!preferCache) {
    try {
      online = await fetch(e.request);
      if (online.ok) return online;
    } catch {
      /* an offline client may have outlived the worker */
    }
  }
  const saved = await installed();
  url.search = '';
  const item = await saved?.cache.match(url.href);
  if (item) {
    const range = e.request.headers.get('range');
    return range ? partial(item, range) : item;
  }
  return online || fetch(e.request);
}
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(root)) return;
  const path = e.request.url.slice(root.length).split('?')[0];
  const url = new URL(e.request.url);
  if (
    e.request.mode === 'navigate' &&
    ['', 'index.html', 'play', 'play/', 'play/index.html'].includes(path)
  ) {
    e.respondWith(landing(e, url).catch(() => fetch(e.request)));
  } else if (/^(?:assets\/|revamp\/|basket\.svg$|journey\.webmanifest$)/.test(path)) {
    e.respondWith(asset(e, url).catch(() => fetch(e.request)));
  }
});
