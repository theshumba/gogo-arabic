// Device files are independent of every save slot. The last complete copy
// remains usable until a replacement has been unpacked and verified in full.
const key = 'gogo-journey-index-v1';
const prefix = 'gogo-journey-pack-';
const label = 'installed-copy.json';
const hex24 = /^[a-f0-9]{24}$/;
const validPath =
  /^(?:index\.html|play\/index\.html|basket\.svg|journey\.webmanifest|(?:assets|revamp)\/[\w./-]+)$/;
const type =
  /^(?:text\/(?:javascript|css|html|plain)(?:;charset=utf-8)?|image\/(?:png|gif|svg\+xml)|audio\/(?:mpeg|mp4)|font\/ttf|application\/(?:manifest\+)?json(?:;charset=utf-8)?)$/;
const href = (root, path) => new URL(path, root).href;
export function offlineEdition(doc = globalThis.document) {
  const value = doc?.querySelector('meta[name="gogo-copy"]')?.content;
  if (!value || !hex24.test(value)) return null;
  return { stamp: value, root: href(doc.baseURI, import.meta.env.BASE_URL) };
}
const assert = (ok) => {
  if (!ok) throw new Error('A game file is incomplete. Try again while connected.');
};
export function checkPackList(s, stamp) {
  assert(
    s?.stamp === stamp &&
      hex24.test(stamp) &&
      Number.isSafeInteger(s.count) &&
      s.count > 0 &&
      Array.isArray(s.packs) &&
      s.packs.length < 256
  );
  const paths = new Set();
  let bytes = 0,
    size = 0;
  for (const pack of s.packs) {
    assert(/^[a-f0-9]{64}$/.test(pack.sha) && Array.isArray(pack.rows) && pack.rows.length);
    assert(Number.isSafeInteger(pack.bytes) && pack.bytes > 0 && pack.bytes <= 32 * 1024 * 1024);
    let part = 0;
    for (const [file, length, mime] of pack.rows) {
      assert(
        typeof file === 'string' &&
          validPath.test(file) &&
          !file.includes('..') &&
          !file.includes('//') &&
          !paths.has(file)
      );
      assert(
        typeof mime === 'string' && type.test(mime) && Number.isSafeInteger(length) && length >= 0
      );
      part += length;
      paths.add(file);
    }
    assert(part === pack.size && part > 0 && part <= 32 * 1024 * 1024);
    bytes += pack.bytes;
    size += part;
  }
  assert(
    paths.has('index.html') &&
      paths.has('play/index.html') &&
      paths.size === s.count &&
      bytes === s.total &&
      size <= 256 * 1024 * 1024
  );
  return { ...s, size };
}
// Recover the interrupted transfer, not the whole installation. Verification
// and cache writes happen outside this loop. A bad hash always stops the job.
function backoff(ms, signal) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      signal.removeEventListener('abort', stop);
      resolve();
    }, ms);
    function stop() {
      clearTimeout(timer);
      reject(signal.reason);
    }
    signal.addEventListener('abort', stop, { once: true });
    if (signal.aborted) stop();
  });
}
export async function download(address, signal, notice) {
  for (let retry = 0; ; retry++) {
    signal.throwIfAborted();
    let wait = retry ? 2000 : 500;
    try {
      const response = await fetch(address, {
        cache: 'no-store',
        credentials: 'omit',
        mode: 'same-origin',
        redirect: 'error',
        signal,
      });
      if (response.ok) return await response.arrayBuffer();
      const transient = [408, 429, 500, 502, 503, 504].includes(response.status);
      const pause = Number(response.headers.get('Retry-After') || 0);
      if (!transient || retry >= 2 || !(pause >= 0 && pause <= 10))
        throw new Error('Reload the game while connected and try again.');
      wait = Math.max(wait, pause * 1000);
    } catch (error) {
      signal.throwIfAborted();
      if (retry >= 2 || !(error instanceof TypeError || error?.name === 'NetworkError'))
        throw error;
    }
    notice?.(retry + 1);
    await backoff(wait, signal);
  }
}
export async function offlineStatus({ root }) {
  if (!('caches' in globalThis)) return null;
  const r = await (await caches.open(key)).match(href(root, label));
  if (!r) return null;
  const entry = await r.json();
  if (
    !hex24.test(entry.stamp) ||
    !/^gogo-journey-pack-[a-z0-9-]{24,78}$/.test(entry.name) ||
    !(await caches.has(entry.name))
  )
    return null;
  const cache = await caches.open(entry.name);
  if (!(await cache.match(href(root, 'play/index.html')))) return null;
  return entry;
}
export async function catalogue({ root, stamp }, signal) {
  const data = await download(href(root, 'packs/' + stamp + '.json'), signal);
  return checkPackList(JSON.parse(new TextDecoder().decode(data)), stamp);
}
export function capable() {
  return (
    typeof navigator !== 'undefined' &&
    globalThis.isSecureContext &&
    !!navigator.serviceWorker &&
    !!globalThis.caches &&
    !!globalThis.DecompressionStream &&
    !!globalThis.crypto?.subtle
  );
}
async function exclusive(action) {
  if (navigator.locks)
    return navigator.locks.request(key, { ifAvailable: true }, (lock) => {
      if (!lock) throw new Error('Another tab is already keeping a copy of your game.');
      return action();
    });
  return action();
}
export async function expandPack(packed, part) {
  const hash = await crypto.subtle.digest('SHA-256', packed);
  const hex = Array.from(new Uint8Array(hash), (n) => n.toString(16).padStart(2, '0')).join('');
  assert(hex === part.sha && part.bytes === packed.byteLength);
  const stream = new Blob([packed]).stream().pipeThrough(new DecompressionStream('gzip'));
  const reader = stream.getReader(),
    bytes = new Uint8Array(part.size);
  let cursor = 0;
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    if (cursor + value.byteLength > bytes.length) {
      await reader.cancel();
      assert(false);
    }
    bytes.set(value, cursor);
    cursor += value.byteLength;
  }
  assert(cursor === bytes.length);
  return bytes;
}
function activeWorker(signal) {
  signal.throwIfAborted();
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      cleanup();
      reject(new Error('Offline worker could not start.'));
    }, 20000);
    const cancel = () => {
      cleanup();
      reject(signal.reason);
    };
    function cleanup() {
      clearTimeout(timer);
      signal.removeEventListener('abort', cancel);
    }
    signal.addEventListener('abort', cancel);
    navigator.serviceWorker.ready.then(
      (reg) => {
        cleanup();
        resolve(reg);
      },
      (e) => {
        cleanup();
        reject(e);
      }
    );
  });
}
export async function keepOffline(edition, list, signal, report) {
  const { stamp, root } = edition;
  return exclusive(async () => {
    const index = await caches.open(key);
    const old = await offlineStatus(edition);
    const p = checkPackList(list, stamp);
    const name = prefix + stamp + '-' + crypto.randomUUID();
    const staging = await caches.open(name);
    let released = false,
      count = 0,
      done = 0;
    try {
      for (const part of p.packs) {
        signal.throwIfAborted();
        const packed = await download(href(root, 'packs/' + part.sha + '.pack'), signal, (retry) =>
          report({ count, total: p.count, ratio: done / p.total, retry })
        );
        const bytes = await expandPack(packed, part);
        let start = 0;
        // Small batches keep memory bounded on phones, including a thousand tiny drawings.
        for (let i = 0; i < part.rows.length; i += 10) {
          signal.throwIfAborted();
          const tasks = [];
          for (const [path, n, mime] of part.rows.slice(i, i + 10)) {
            const data = bytes.slice(start, start + n);
            start += n;
            const response = new Response(data, {
              headers: {
                'content-type': mime,
                'content-length': String(n),
                'accept-ranges': 'bytes',
              },
            });
            tasks.push(staging.put(href(root, path), response));
            count++;
          }
          await Promise.all(tasks);
          report({
            count,
            total: p.count,
            ratio: (done + part.bytes * (start / part.size)) / p.total,
          });
        }
        done += part.bytes;
      }
      signal.throwIfAborted();
      assert(count === p.count && (await staging.keys()).length === p.count);
      assert((await (await staging.match(href(root, 'play/index.html'))).text()).includes(stamp));
      await navigator.serviceWorker.register(href(root, 'journey-worker.js'), {
        scope: root,
        updateViaCache: 'none',
      });
      const ready = await activeWorker(signal);
      assert(ready.scope === root);
      signal.throwIfAborted();
      const entry = { name, stamp, count, size: p.size };
      await index.put(href(root, label), Response.json(entry));
      released = true;
      if (old && old.name !== name) await caches.delete(old.name).catch(() => false);
      return entry;
    } finally {
      if (!released) await caches.delete(name).catch(() => false);
    }
  });
}
export function forgetOffline(edition) {
  return exclusive(async () => {
    const old = await offlineStatus(edition);
    const index = await caches.open(key);
    await index.delete(href(edition.root, label));
    if (old) await caches.delete(old.name);
    const reg = await navigator.serviceWorker.getRegistration(edition.root);
    if (
      reg?.scope === edition.root &&
      reg.active?.scriptURL === href(edition.root, 'journey-worker.js')
    )
      await reg.unregister();
  });
}
