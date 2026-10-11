import { worldContentPacksSHA, worldContentPacksStableJSON } from './worldContentPacksManifest.js';
import { WORLD_STREAMING_LIMITS, worldStreamingCost } from './worldStreamingManifest.js';
export function worldStreamingLegacyURL(path, base) {
  if (
    typeof path !== 'string' ||
    !path.startsWith('assets/') ||
    path.includes('..') ||
    /[\\?#%]/.test(path) ||
    path.startsWith('//')
  )
    throw Error('Untrusted legacy media path');
  const root = new URL(base),
    url = new URL(path, root);
  if (
    !/^https?:$/.test(root.protocol) ||
    !root.pathname.endsWith('/') ||
    root.search ||
    root.hash ||
    url.origin !== root.origin ||
    !url.pathname.startsWith(root.pathname)
  )
    throw Error('Legacy media escaped application scope');
  return url.href;
}
export async function worldStreamingLegacySelection(
  raw,
  { mapId, bodyKey = 'body-simple-thobe', headKey = 'head-kufi' },
  sourceCohort
) {
  const { version, ...body } = raw;
  if (
    raw.id !== 'legacy:' + mapId ||
    raw.sourceCohort !== sourceCohort ||
    (await worldContentPacksSHA(new TextEncoder().encode(worldContentPacksStableJSON(body)))) !==
      version
  )
    throw Error('Legacy place source changed');
  if (
    !raw.assets.some((a) => a.key === bodyKey) ||
    !raw.assets.some((a) => a.key === headKey) ||
    !bodyKey.startsWith('body-') ||
    !headKey.startsWith('head-')
  )
    throw Error('Selected avatar media is unavailable');
  const assets = raw.assets.filter(
    (a) =>
      (!a.key.startsWith('body-') && !a.key.startsWith('head-')) ||
      [bodyKey, headKey].includes(a.key)
  );
  if (
    new Set(assets.map((a) => a.key)).size !== assets.length ||
    assets.some(
      (a) =>
        !Number.isSafeInteger(a.width) ||
        !Number.isSafeInteger(a.height) ||
        !Number.isSafeInteger(a.bytes) ||
        a.bytes <= 0 ||
        !/^[a-f0-9]{64}$/.test(a.sha256)
    )
  )
    throw Error('Invalid finite legacy closure');
  if (
    assets.length > WORLD_STREAMING_LIMITS.residentEntries ||
    assets.reduce((n, a) => n + worldStreamingCost(a), 0) > WORLD_STREAMING_LIMITS.residentBytes
  )
    throw Error('Legacy place exceeds the native texture bound');
  return {
    map: mapId,
    version,
    sourceCohort,
    assets,
    keys: assets.map((a) => a.key),
    decodedBytes: assets.reduce((n, a) => n + worldStreamingCost(a), 0),
    encodedBytes: assets.reduce((n, a) => n + a.bytes, 0),
    nativePeopleAtlas: { rows: [] },
    tiled: raw.tiled,
    procedural: raw.procedural,
  };
}
// Strict initial BootScene prepare proposal. create() is awaited explicitly; async preload is never used.
export async function worldStreamingLegacyBoot(scene, host, { fonts }) {
  if (!host || !host.canEnter(host.destination, host.context()))
    throw Error('Legacy journey is not ready');
  const stamp = host.context(),
    generation = host.generation?.();
  await fonts;
  if (
    generation !== host.generation?.() ||
    !host.canEnter(host.destination, host.context()) ||
    stamp !== host.context()
  )
    throw Error('Legacy world changed before selection');
  const manifest = await host.selectManifest(host.destination);
  if (
    generation !== host.generation?.() ||
    !host.canEnter(host.destination, host.context()) ||
    stamp !== host.context()
  )
    throw Error('Legacy world changed before preparation');
  const receipt = await host.prepare(scene, manifest, {
    mapId: host.destination,
    ...host.avatar(),
  });
  if (
    generation !== host.generation?.() ||
    !host.canEnter(host.destination, host.context()) ||
    stamp !== host.context() ||
    !receipt.loaderComplete ||
    !receipt.nativeTexturesReady
  )
    throw Error('Legacy world changed before native entry');
  if (receipt.tiled) await host.prepareTiled(scene, receipt.tiled, manifest); // Exact installed Tiled loader/cache contract, no absent JSON request.
  scene._generatePanelTextures();
  scene.scene.start('WorldScene');
  // SCENE_READY belongs to actual WorldScene.create after native build; BootScene never synthesizes it.
  return receipt;
}
