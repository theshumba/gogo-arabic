import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { webcrypto } from 'node:crypto';
beforeEach(() => vi.stubGlobal('crypto', webcrypto));
afterEach(() => vi.unstubAllGlobals());
import { createWorldStreamingBytes } from '../worldStreamingBytes.js';
import { worldContentPacksSHA } from '../worldContentPacksManifest.js';

async function fixture(responseBody, headers = {}) {
  const original = new Uint8Array([1, 2, 3]);
  const asset = { path: 'assets/test.png', bytes: 3, sha256: await worldContentPacksSHA(original) };
  const response = new Response(responseBody ?? original, { headers });
  const network = vi.fn().mockResolvedValue(response);
  const read = createWorldStreamingBytes({
    baseURL: 'https://game.example/',
    sourceCohort: 'test',
    network,
  });
  return {
    asset,
    response,
    network,
    read: () =>
      read(asset, { manifest: { id: 'test', version: 'test-version', sourceCohort: 'test' } }),
  };
}

describe('bounded media downloads', () => {
  it('accepts exact decoded bytes when an encoded transfer is larger', async () => {
    const f = await fixture(undefined, { 'content-length': '23', 'content-encoding': 'gzip' });
    expect(new Uint8Array(await f.read())).toEqual(new Uint8Array([1, 2, 3]));
  });

  it('reports an HTML fallback as a missing media file', async () => {
    const f = await fixture('<html>Application</html>', {
      'content-type': 'text/html; charset=utf-8',
    });
    await expect(f.read()).rejects.toThrow('Place media is missing: assets/test.png');
    expect(f.response.bodyUsed).toBe(true);
  });

  it('rejects an oversized uncompressed Content-Length', async () => {
    const f = await fixture(undefined, { 'content-length': '4' });
    await expect(f.read()).rejects.toThrow('exceeds its declared bound');
    expect(f.response.bodyUsed).toBe(true);
  });

  it.each([{}, { 'content-encoding': 'gzip' }])(
    'bounds streamed bytes with headers %j',
    async (headers) => {
      const f = await fixture(new Uint8Array([1, 2, 3, 4]), headers);
      await expect(f.read()).rejects.toThrow('exceeds its declared bound');
    }
  );

  it('rejects truncated files and same-size changed content', async () => {
    for (const data of [
      [1, 2],
      [3, 2, 1],
    ]) {
      const f = await fixture(new Uint8Array(data));
      await expect(f.read()).rejects.toThrow('hash or size changed');
    }
  });
});
