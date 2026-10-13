import { nativeOfflineIntegrationTransport, NATIVE_OFFLINE_SOURCE_HEADER } from './nativeOfflineIntegrationTransport.js';
import { createWorldContentPacksDownload, worldContentPacksResponse } from './worldContentPacksDownload.js';
import { worldContentPacksVerifyManifest, worldContentPacksSHA, worldContentPacksStableJSON as stable } from './worldContentPacksManifest.js';

const unavailable = () => new Response('Verified native download unavailable. Completed packs are retained.', { status: 503 });
const interruption = () => new DOMException('Download paused', 'AbortError');

// These are already validated catalog entries. No status response admits another edition.
async function admitted(catalog, source) {
  const edition = await catalog.resolve(source);
  if (!catalog.entries.includes(edition) || edition.sourceCohort !== source) throw Error('Unknown native source');
  return edition;
}
function samePack(edition, manifest) {
  const base = edition.packs[manifest.district];
  if (!base || manifest.id !== base.id || manifest.world !== base.world || manifest.sourceCohort !== edition.sourceCohort || stable(manifest.maps) !== stable(base.maps) || stable(manifest.nativePeopleAtlas) !== stable(base.nativePeopleAtlas)) return false;
  if (!base.assets.every(row => manifest.assets.some(asset => stable(asset) === stable(row)))) return false;
  if (!manifest.models.every(row => stable(row) === stable(edition.models[row.id]) && manifest.maps.some(map => edition.maps[map]?.models.includes(row.id)))) return false;
  return manifest.assets.every(asset => base.assets.some(row => stable(asset) === stable(row)) || stable(edition.projectionPictures?.[asset.path])===stable(asset) || manifest.models.some(row => stable(row.wordPicture) === stable(asset) || stable({ path: row.path, bytes: row.bytes, sha256: row.sha256, kind: 'audio' }) === stable(asset)));
}
async function completedResponse(storage, catalog, edition, selection, signal) {
  const state = await storage.read();
  for (const pack of Object.values(state.packs)) {
    for (const manifest of [pack.active, pack.previous]) {
      if (signal?.aborted) return null;
      if (!manifest || manifest.sourceCohort !== selection.requested || !manifest.assets.some(row => row.path === selection.asset.path && row.sha256 === selection.asset.sha256 && row.bytes === selection.asset.bytes)) continue;
      try {
        await (catalog.verifyManifest ? catalog.verifyManifest(edition, manifest, manifest.version) : worldContentPacksVerifyManifest(manifest, manifest.version));
        if (!samePack(edition, manifest)) continue;
        let complete = true;
        for (const row of manifest.assets) {
          if (signal?.aborted) return null;
          const bytes = await storage.bytes(row.sha256);
          if (!bytes || bytes.byteLength !== row.bytes || await worldContentPacksSHA(bytes) !== row.sha256) { complete = false; break; }
        }
        if (signal?.aborted) return null;
        if (!complete) continue;
        const response = await worldContentPacksResponse(storage, selection.asset.path, { sourceCohort: selection.requested, version: manifest.version });
        if (response && !signal?.aborted) { response.headers.set('X-Gogo-Native-Source', selection.requested); return response; }
      } catch { /* An invalid active pack cannot hide a usable retained previous pack. */ }
    }
  }
  return null;
}

// Cancel a real stalled reader as well as an unfinished fetch. Size/hash checks remain in
// the existing bounded transport and download primitives.
function abortableNetwork(network) {
  return async (url, options) => {
    const signal = options.signal;
    if (signal?.aborted) throw interruption();
    const response = await new Promise((resolve, reject) => {
      const abort = () => reject(interruption());
      signal?.addEventListener('abort', abort, { once: true });
      Promise.resolve().then(() => network(url, options)).then(response => {
        if (signal?.aborted) { response.body?.cancel().catch(() => {}); reject(interruption()); }
        else resolve(response);
      }, reject).finally(() => signal?.removeEventListener('abort', abort));
    });
    if (signal?.aborted) { await response.body?.cancel().catch(() => {}); throw interruption(); }
    if (!response.ok || response.redirected || response.type === 'opaque' || response.url && response.url !== url) {
      await response.body?.cancel().catch(() => {});
      throw Error('Native transport destination unavailable or changed');
    }
    if (!response.body || !signal) return response;
    const reader = response.body.getReader();
    let abort, closed = false;
    const finish = () => { closed = true; signal.removeEventListener('abort', abort); };
    const body = new ReadableStream({
      start(controller) {
        abort = () => {
          if (closed) return;
          finish(); controller.error(interruption());
          reader.cancel(interruption()).catch(() => {});
        };
        signal.addEventListener('abort', abort, { once: true });
        if (signal.aborted) abort();
      },
      async pull(controller) {
        try {
          const row = await reader.read();
          if (closed) return;
          if (row.done) { finish(); controller.close(); }
          else controller.enqueue(row.value);
        } catch (error) { if (!closed) { finish(); controller.error(error); } }
      },
      cancel(reason) { finish(); return reader.cancel(reason); },
    }, { highWaterMark: 0 });
    return new Response(body, { status: response.status, statusText: response.statusText, headers: response.headers });
  };
}

export function createNativeOfflineIntegrationRecoveryTransport({ catalog, storage, baseURL, sourceCohort, network = globalThis.fetch }) {
  if (!Array.isArray(catalog?.entries) || typeof catalog.resolve !== 'function' || !storage?.read || !storage?.bytes) throw Error('Validated native catalog and real pack storage are required');
  const transport = nativeOfflineIntegrationTransport({ baseURL, sourceCohort, editions: catalog.entries, network: abortableNetwork(network) });
  return { select: transport.select, async resolve(request, { offline = false } = {}) {
    const selected = transport.select(request);
    if (!selected || request.signal?.aborted) return unavailable();
    let edition;
    try { edition = await admitted(catalog, selected.requested); }
    catch { return unavailable(); }
    try {
      const response = await completedResponse(storage, catalog, edition, selected, request.signal);
      if (response) return response;
    } catch { /* No unverified storage bytes are exposed. Online retry stays source bound. */ }
    if (offline || request.signal?.aborted) return unavailable();
    return transport.resolve(request, unavailable());
  } };
}
export function createNativeOfflineIntegrationRecoveryDownload({ catalog, storage, baseURL, sourceCohort, getState, getDemo = () => false, getMap = (state, demo) => (demo ? state.demo?.opening : state.opening)?.map, network = globalThis.fetch, locks, onChange, isPackInUse = () => true }) {
  if (typeof getState !== 'function' || typeof catalog?.updateManifest !== 'function') throw Error('The actual saved-place catalog guard is required');
  const transport = createNativeOfflineIntegrationRecoveryTransport({ catalog, storage, baseURL, sourceCohort, network });
  let requestedSource = null;
  const controller = createWorldContentPacksDownload({ storage, baseURL, locks, onChange, isPackInUse, fetch: async (url, options) => {
    const response = await transport.resolve(new Request(url, { ...options, method: 'GET', headers: { [NATIVE_OFFLINE_SOURCE_HEADER]: requestedSource } }));
    if (options.signal?.aborted) throw interruption();
    return response;
  } });
  const manifestFor = async (source, ids) => {
    const edition = await admitted(catalog, source), state = getState(), demo = getDemo();
    if (typeof demo !== 'boolean') throw Error('The actual normal or demo mode is required');
    return catalog.updateManifest(edition, state, demo, getMap(state, demo), ids);
  };
  const execute = async manifest => {
    if (requestedSource !== null) throw Error('A native download is already running');
    requestedSource = manifest.sourceCohort;
    try { return await controller.run(manifest, { expectedVersion: manifest.version }); }
    finally { requestedSource = null; }
  };
  const run = async (source, ids = []) => execute(await manifestFor(source, ids));
  return { run, retry: run, async resume(id) {
    const pending = (await storage.read()).packs[id]?.pending;
    if (!pending) throw Error('No paused download for this place');
    const expected = await manifestFor(pending.manifest.sourceCohort, pending.manifest.models.map(row => row.id));
    if (stable(expected) !== stable(pending.manifest)) throw Error('The pending edition is outside the actual saved place');
    return execute(pending.manifest);
  }, pause: id => controller.pause(id), cancel: id => controller.cancel(id), read: () => controller.read(), hasJob: id => controller.hasJob(id) };
}
