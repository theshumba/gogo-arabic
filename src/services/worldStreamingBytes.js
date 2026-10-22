import { worldStreamingAbortable } from './worldStreamingAbort.js';
import { worldContentPacksURL, worldContentPacksSHA } from './worldContentPacksManifest.js';
// Reuse the existing pack store. Online reads are transient, never a second persistent cache.
export function createWorldStreamingBytes({
  storage,
  baseURL,
  network = globalThis.fetch,
  offline = false,
  sourceCohort,
  url = worldContentPacksURL,
}) {
  return async (asset, { signal, manifest } = {}) => {
    if (signal?.aborted) throw new DOMException('Media request cancelled', 'AbortError');
    if (manifest.sourceCohort !== sourceCohort) throw Error('Source edition changed');
    const pack = storage && (await storage.read()).packs[manifest.id];
    const active = [pack?.active, pack?.previous].some((p) => p?.version === manifest.version);
    let bytes = active ? await storage.bytes(asset.sha256) : null;
    const valid = async (b) =>
      Boolean(
        b && b.byteLength === asset.bytes && (await worldContentPacksSHA(b)) === asset.sha256
      );
    if (bytes && !(await valid(bytes))) bytes = null;
    if (!bytes) {
      if (offline) throw Error('Complete current-place media is unavailable offline');
      const response = await network(url(asset.path, baseURL), {
        signal,
        credentials: 'omit',
        redirect: 'error',
      });
      if (!response.ok || response.type === 'opaque') throw Error('Place media request failed');
      // A missing static file can receive the SPA fallback with status 200.
      // Reject it before treating the HTML document as an oversized image.
      const contentType = response.headers.get('content-type') || '';
      if (/\btext\/html\b/i.test(contentType)) {
        await response.body?.cancel?.().catch(() => {});
        throw Error('Place media is missing: ' + asset.path);
      }
      // Read with an explicit length limit, not an unbounded arrayBuffer from an untrusted response.
      const declared = Number(response.headers.get('content-length'));
      // Fetch decodes compressed bodies. Content-Length describes the encoded
      // transfer, which can be larger than a small decoded file.
      const encoding = response.headers.get('content-encoding');
      if ((!encoding || encoding === 'identity') && declared > asset.bytes) {
        await response.body?.cancel?.().catch(() => {});
        throw Error('Place media exceeds its declared bound: ' + asset.path);
      }
      if (!response.body?.getReader) throw Error('Bounded response reader is unavailable');
      const reader = response.body.getReader(),
        parts = [];
      let size = 0;
      const cancel = () => {
        reader.cancel().catch(() => {});
      };
      signal?.addEventListener('abort', cancel, { once: true });
      try {
        for (;;) {
          if (signal?.aborted) throw new DOMException('Media request cancelled', 'AbortError');
          const { done, value } = await worldStreamingAbortable(reader.read(), signal);
          if (done) break;
          size += value.byteLength;
          if (size > asset.bytes) throw Error('Place media exceeds its declared bound: ' + asset.path);
          parts.push(value);
        }
      } catch (error) {
        await reader.cancel().catch(() => {});
        throw error;
      } finally {
        signal?.removeEventListener('abort', cancel);
        reader.releaseLock?.();
      }
      const joined = new Uint8Array(size);
      let offset = 0;
      for (const p of parts) {
        joined.set(p, offset);
        offset += p.length;
      }
      bytes = joined.buffer;
      if (!(await valid(bytes))) throw Error('Place media hash or size changed');
    }
    if (signal?.aborted) throw new DOMException('Media request cancelled', 'AbortError');
    return bytes;
  };
}
