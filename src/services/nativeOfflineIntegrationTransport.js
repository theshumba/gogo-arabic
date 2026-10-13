import { worldContentPacksPath, worldContentPacksURL, worldContentPacksSHA, worldContentPacksStableJSON as stable, WORLD_CONTENT_PACKS_LIMITS } from './worldContentPacksManifest.js';
import { worldContentPacksReadResponseBytes } from './worldContentPacksDownload.js';
export const NATIVE_OFFLINE_SOURCE_HEADER = 'X-Native-Offline-Source';
const SHA = /^[a-f0-9]{64}$/;
// Immutable source metadata only. A transport receipt is never a completed offline pack.
export function nativeOfflineIntegrationAllowlist(editions) {
  const table = new Map();
  for (const edition of editions) {
    if (!SHA.test(edition?.sourceCohort) || table.has(edition.sourceCohort)) throw Error('Distinct pinned native editions are required');
    const paths = new Map();
    const add = row => {
      worldContentPacksPath(row.path);
      if (!row.path.startsWith('assets/opening/') || !SHA.test(row.sha256) || !Number.isSafeInteger(row.bytes) || row.bytes < 1 || row.bytes > WORLD_CONTENT_PACKS_LIMITS.fileBytes) throw Error('Invalid native transport bytes');
      const value = { path: row.path, sha256: row.sha256, bytes: row.bytes, kind: row.kind || 'audio' };
      if (paths.has(row.path) && stable(paths.get(row.path)) !== stable(value)) throw Error('Native transport meanings disagree');
      paths.set(row.path, Object.freeze(value));
    };
    for (const pack of Object.values(edition.packs)) for (const row of pack.assets) add(row);
    for (const row of Object.values(edition.models)) { add(row); if (row.wordPicture) add(row.wordPicture); }
    for (const row of edition.transportAssets || []) add(row);
    table.set(edition.sourceCohort, paths);
  }
  return table;
}
export function nativeOfflineIntegrationNetwork(sourceCohort, network = globalThis.fetch) {
  if (!SHA.test(sourceCohort)) throw Error('Pinned native source required');
  return (url, options = {}) => {
    const headers = new Headers(options.headers);
    headers.set(NATIVE_OFFLINE_SOURCE_HEADER, sourceCohort);
    return network(url, { ...options, headers });
  };
}
export function nativeOfflineIntegrationTransport({ baseURL, sourceCohort, editions, network = globalThis.fetch }) {
  const base = new URL(baseURL), table = nativeOfflineIntegrationAllowlist(editions);
  if (!table.has(sourceCohort) || !/^https?:$/.test(base.protocol) || base.search || base.hash || !base.pathname.endsWith('/')) throw Error('Pinned same-origin native transport required');
  function select(request) {
    const url = new URL(request.url);
    if (request.method !== 'GET' || url.origin !== base.origin || !url.pathname.startsWith(base.pathname) || url.search || url.hash) return null;
    const path = url.pathname.slice(base.pathname.length), requested = request.headers.get(NATIVE_OFFLINE_SOURCE_HEADER) || sourceCohort;
    const asset = table.get(requested)?.get(path);
    return asset ? { asset, requested } : null;
  }
  async function verified(request, selected) {
    try {
      if (request.signal?.aborted) throw new DOMException('Transport interrupted', 'AbortError');
      const url = worldContentPacksURL(selected.asset.path, baseURL);
      const response = await network(url, { method: 'GET', credentials: 'omit', redirect: 'error', cache: 'no-store', signal: request.signal });
      if (response.url && response.url !== url) throw Error('Native transport destination changed');
      const bytes = await worldContentPacksReadResponseBytes(response, selected.asset.bytes, request.signal);
      if (request.signal?.aborted || await worldContentPacksSHA(bytes) !== selected.asset.sha256) throw Error('Native transport edition changed');
      return new Response(bytes, { headers: { 'Content-Type': selected.asset.kind === 'audio' ? 'audio/' + (url.endsWith('.wav') ? 'wav' : url.endsWith('.ogg') ? 'ogg' : url.endsWith('.m4a') ? 'mp4' : 'mpeg') : 'image/' + (url.endsWith('.png') ? 'png' : url.endsWith('.webp') ? 'webp' : 'jpeg'), 'Cache-Control': 'no-store', 'X-Gogo-Content-SHA256': selected.asset.sha256, 'X-Gogo-Native-Source': selected.requested } });
    } catch { return new Response('Verified native download unavailable. Retry when connected; completed packs are retained.', { status: 503 }); }
  }
  return { select, async resolve(request, completed) {
    const selection = select(request);
    // An explicit offered update cannot accidentally receive the old same-path bytes.
    if (selection && selection.requested !== sourceCohort) { Promise.resolve(completed).catch(() => {}); return verified(request, selection); }
    const response = await completed;
    return response.status === 503 && selection ? verified(request, selection) : response;
  } };
}
