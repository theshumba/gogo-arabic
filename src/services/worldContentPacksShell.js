import { worldContentPacksSHA, worldContentPacksStableJSON } from './worldContentPacksManifest.js';
import { worldContentPacksReadResponseBytes } from './worldContentPacksDownload.js';
const PREFIX = 'worldContentPacks-shell-';
// Separate bounded shell cache. Existing saves, sync queues, cloud and unrelated caches are untouched.
export function createWorldContentPacksShell({ caches, fetch, baseURL }) {
  const base = new URL(baseURL);
  const validate = (m) => {
    if (
      !m ||
      !/^([a-f0-9]{64})$/.test(m.version) ||
      !Array.isArray(m.files) ||
      m.files.length < 1 ||
      m.files.length > 256 ||
      !m.files.some((f) => f.path === 'index.html') ||
      m.files.reduce((n, f) => n + f.bytes, 0) > 32 * 1024 * 1024
    )
      throw Error('Invalid offline game shell');
    for (const f of m.files)
      if (
        !/^(index\.html|bootstrap\.js|assets\/[A-Za-z0-9_./-]+\.(js|css|woff2?|ttf|otf))$/.test(f.path) ||
        f.path.includes('..') ||
        f.path.includes('//') ||
        !/^[a-f0-9]{64}$/.test(f.sha256) ||
        !Number.isSafeInteger(f.bytes) ||
        f.bytes < 1 ||
        f.bytes > 16 * 1024 * 1024
      )
        throw Error('Untrusted shell file');
  };
  const verify = async (m) => {
    validate(m);
    if (
      (await worldContentPacksSHA(
        new TextEncoder().encode(worldContentPacksStableJSON(m.files))
      )) !== m.version
    )
      throw Error('Offline shell manifest changed');
  };
  return {
    async install(m, { currentVersion, previousVersion, signal } = {}) {
      await verify(m);
      const owned = (await caches.keys()).filter((k) => k.startsWith(PREFIX));
      if (
        owned.some(
          (k) => ![m.version, currentVersion, previousVersion].some((v) => k === PREFIX + v)
        )
      )
        throw Error('An earlier shell is retained. Use explicit shell cleanup before updating.');
      const cache = await caches.open(PREFIX + m.version);
      for (const f of m.files) {
        if (signal?.aborted) throw new DOMException('Shell download paused', 'AbortError');
        const url = new URL(f.path, base).href,
          old = await cache.match(url),
          saved = old && (await old.arrayBuffer());
        if (
          saved &&
          saved.byteLength === f.bytes &&
          (await worldContentPacksSHA(saved)) === f.sha256
        )
          continue;
        const r = await fetch(url, {
          signal,
          cache: 'no-store',
          credentials: 'omit',
          redirect: 'error',
        });
        if (!r.ok || r.redirected || r.type === 'opaque')
          throw Error('Offline game update is unavailable');
        const length = r.headers.get('content-length');
        if (length && Number(length) !== f.bytes) throw Error('Game edition changed');
        const bytes = await worldContentPacksReadResponseBytes(r, f.bytes, signal);
        if (bytes.byteLength !== f.bytes || (await worldContentPacksSHA(bytes)) !== f.sha256)
          throw Error('Game shell bytes changed');
        await cache.put(
          url,
          new Response(bytes, {
            headers: {
              'Content-Type': f.path.endsWith('.html')
                ? 'text/html'
                : f.path.endsWith('.css')
                  ? 'text/css'
                  : f.path.endsWith('.js')
                    ? 'text/javascript'
                    : 'font/woff2',
            },
          })
        );
      }
      return { version: m.version, complete: true };
    },
    async response(request, m) {
      await verify(m);
      const url = new URL(typeof request === 'string' ? request : request.url);
      if (url.origin !== base.origin || !url.pathname.startsWith(base.pathname)) return null;
      let path = url.pathname.slice(base.pathname.length);
      if (!path || request.mode === 'navigate') path = 'index.html';
      const f = m.files.find((f) => f.path === path);
      if (!f) return null;
      const cache = await caches.open(PREFIX + m.version),
        r = await cache.match(new URL(path, base).href);
      if (!r) return null;
      const bytes = await worldContentPacksReadResponseBytes(r, f.bytes);
      if (bytes.byteLength !== f.bytes || (await worldContentPacksSHA(bytes)) !== f.sha256)
        throw Error('Saved game shell is damaged');
      return new Response(bytes, { headers: r.headers });
    },
    async cleanup({ currentVersion, previousVersion, stagingVersion }) {
      const keep = new Set(
        [currentVersion, previousVersion, stagingVersion].filter(Boolean).map((v) => PREFIX + v)
      );
      for (const k of await caches.keys())
        if (k.startsWith(PREFIX) && !keep.has(k)) await caches.delete(k);
    },
  };
}
