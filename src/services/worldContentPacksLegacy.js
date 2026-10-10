import { worldContentPacksSHA, worldContentPacksURL } from './worldContentPacksManifest.js';
// Read-only migration bridge. Never trusts old cache membership or erases an earlier usable offline game.
export function worldContentPacksLegacyFetch({
  manifest,
  baseURL,
  caches,
  cacheNames,
  network = globalThis.fetch,
}) {
  if (
    !Array.isArray(cacheNames) ||
    cacheNames.some((n) => !/^gogo-arabic-[a-zA-Z0-9-]+-static$/.test(n))
  )
    throw Error('Explicit legacy static-cache names are required');
  const paths = new Map(manifest.assets.map((a) => [worldContentPacksURL(a.path, baseURL), a]));
  return async (url, options) => {
    const asset = paths.get(String(url));
    if (!asset) throw Error('File is outside this selected content pack');
    for (const name of cacheNames) {
      const cache = await caches.open(name),
        r = await cache.match(String(url), { ignoreVary: true });
      if (!r?.ok || r.type === 'opaque') continue;
      const bytes = await r.arrayBuffer();
      if (bytes.byteLength === asset.bytes && (await worldContentPacksSHA(bytes)) === asset.sha256)
        return new Response(bytes, { headers: r.headers });
    }
    return network(url, options);
  };
}
