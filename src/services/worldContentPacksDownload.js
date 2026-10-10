import {
  worldContentPacksVerifyManifest,
  worldContentPacksSHA,
  worldContentPacksURL,
} from './worldContentPacksManifest.js';
import {
  worldContentPacksBegin,
  worldContentPacksProgress,
  worldContentPacksPhase,
  worldContentPacksCommit,
  worldContentPacksDiscardPending,
  worldContentPacksPrune,
  worldContentPacksRemove,
} from './worldContentPacksState.js';
export async function worldContentPacksReadResponseBytes(response, size, signal) {
  if (!response.ok || response.type === 'opaque' || response.redirected)
    throw Error('This download is unavailable. Retry when connected.');
  const length = response.headers.get('content-length');
  if (length !== null && Number(length) !== size) throw Error('Download edition changed');
  if (!response.body) {
    const b = await response.arrayBuffer();
    if (b.byteLength !== size) throw Error('Incomplete download');
    return b;
  }
  const reader = response.body.getReader(),
    chunks = [];
  let total = 0;
  try {
    while (true) {
      if (signal?.aborted) throw new DOMException('Download paused', 'AbortError');
      const r = await reader.read();
      if (r.done) break;
      total += r.value.byteLength;
      if (total > size) throw Error('Downloaded file exceeds its verified size');
      chunks.push(r.value);
    }
    if (total !== size) throw Error('Incomplete download');
    const out = new Uint8Array(total);
    let at = 0;
    for (const b of chunks) {
      out.set(b, at);
      at += b.byteLength;
    }
    return out.buffer;
  } finally {
    await reader.cancel().catch(() => {});
  }
}
export function createWorldContentPacksDownload({
  storage,
  baseURL,
  fetch = globalThis.fetch,
  locks = globalThis.navigator?.locks,
  onChange = () => {},
  isPackInUse = () => true,
}) {
  const jobs = new Map();
  const notify = async () => {
    const s = await storage.read();
    onChange(s);
    return s;
  };
  const run = async (raw, { expectedVersion = raw.version } = {}) => {
    const manifest = await worldContentPacksVerifyManifest(raw, expectedVersion);
    if (jobs.has(manifest.id)) throw Error('This place is already downloading');
    if (!locks?.request)
      throw Error(
        'This browser cannot safely coordinate offline downloads. Your current download is unchanged.'
      );
    const controller = new AbortController();
    jobs.set(manifest.id, controller);
    try {
      return await locks.request(
        'worldContentPacks:' + manifest.id,
        { mode: 'exclusive', signal: controller.signal },
        async () => {
          await storage.atomic((s) => ({ state: worldContentPacksBegin(s, manifest) }));
          await notify();
          let snapshot = await storage.read();
          if (
            [snapshot.packs[manifest.id]?.active, snapshot.packs[manifest.id]?.previous].some(
              (edition) => edition?.version === manifest.version
            )
          )
            return snapshot;
          for (const a of manifest.assets) {
            if (controller.signal?.aborted) throw new DOMException('Download paused', 'AbortError');
            snapshot = await storage.read();
            if (snapshot.packs[manifest.id]?.pending?.manifest.version !== manifest.version)
              throw Error('Download edition changed');
            if (snapshot.packs[manifest.id].pending.received.includes(a.path)) {
              const cached = await storage.bytes(a.sha256);
              if (
                cached &&
                cached.byteLength === a.bytes &&
                (await worldContentPacksSHA(cached)) === a.sha256
              )
                continue;
            }
            const response = await fetch(worldContentPacksURL(a.path, baseURL), {
                signal: controller.signal,
                credentials: 'omit',
                redirect: 'error',
                cache: 'no-store',
              }),
              bytes = await worldContentPacksReadResponseBytes(
                response,
                a.bytes,
                controller.signal
              );
            if ((await worldContentPacksSHA(bytes)) !== a.sha256)
              throw Error('Downloaded file does not match this edition');
            if (controller.signal?.aborted) throw new DOMException('Download paused', 'AbortError');
            await storage.atomic((s) => ({
              state: worldContentPacksProgress(s, manifest.id, manifest.version, a.path),
              put: [{ sha256: a.sha256, bytes }],
            }));
            await notify();
          }
          if (controller.signal?.aborted) throw new DOMException('Download paused', 'AbortError');
          await storage.atomic((s) => ({
            state: worldContentPacksCommit(s, manifest.id, manifest.version),
          }));
          return await notify();
        }
      );
    } catch (error) {
      await storage.atomic((s) => ({
        state: worldContentPacksPhase(
          s,
          manifest.id,
          manifest.version,
          error.name === 'AbortError' ? 'paused' : 'failed',
          error.message
        ),
      }));
      await notify();
      throw error;
    } finally {
      jobs.delete(manifest.id);
    }
  };
  return {
    run,
    retry: run,
    remove: async (id) => {
      if (jobs.size || isPackInUse(id))
        throw Error('Leave this place and pause downloads before removing its offline copy');
      return storage.atomic((s) => worldContentPacksRemove(s, id));
    },
    resume: async (id) => {
      const p = (await storage.read()).packs[id]?.pending;
      if (!p) throw Error('No paused download for this place');
      return run(p.manifest, { expectedVersion: p.manifest.version });
    },
    pause(id) {
      jobs.get(id)?.abort();
    },
    cancel: async (id) => {
      jobs.get(id)?.abort();
      if (jobs.has(id)) throw Error('Pause the download before cancelling its unfinished edition');
      const next = await storage.atomic((s) =>
        worldContentPacksPrune(worldContentPacksDiscardPending(s, id))
      );
      onChange(next);
      return next;
    },
    prune: async () => {
      if (jobs.size) throw Error('Pause downloads before making room');
      return storage.atomic(worldContentPacksPrune);
    },
    read: () => storage.read(),
    hasJob: (id) => jobs.has(id),
  };
}
// Used by the service worker and loader. Never serve partial packs or another source cohort.
export async function worldContentPacksResponse(storage, path, { version, sourceCohort } = {}) {
  const s = await storage.read(),
    edition = Object.values(s.packs)
      .flatMap((p) => [p.active, p.previous])
      .filter(Boolean)
      .find(
        (p) =>
          p.version === version &&
          p.sourceCohort === sourceCohort &&
          p.assets.some((a) => a.path === path)
      );
  if (!edition) return null;
  await worldContentPacksVerifyManifest(edition, version);
  const a = edition.assets.find((a) => a.path === path),
    bytes = await storage.bytes(a.sha256);
  if (!bytes || bytes.byteLength !== a.bytes || (await worldContentPacksSHA(bytes)) !== a.sha256)
    throw Error('Offline file is damaged; previous download metadata is retained');
  return new Response(bytes, {
    headers: {
      'Content-Type':
        a.kind === 'audio'
          ? 'audio/' + (path.endsWith('.wav') ? 'wav' : path.endsWith('.ogg') ? 'ogg' : 'mpeg')
          : a.kind === 'font'
            ? 'font/woff2'
            : 'image/' + (path.endsWith('.png') ? 'png' : path.endsWith('.webp') ? 'webp' : 'jpeg'),
      'X-Gogo-Content-SHA256': a.sha256,
      'Cache-Control': 'no-store',
    },
  });
}
