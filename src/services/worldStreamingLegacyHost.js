import { createWorldStreamingCache } from './worldStreamingCache.js';
import { createWorldStreamingPhaserLoader } from './worldStreamingPhaserLoader.js';
import { worldStreamingLegacySelection } from './worldStreamingLegacy.js';
import { createWorldStreamingTiled } from './worldStreamingTiled.js';
import {
  worldStreamingLegacyNative,
  worldStreamingLegacyTransition,
} from './worldStreamingLegacyScene.js';
// One finite managed texture cache for this existing legacy Phaser Game, no catalogue preload or save store.
export function createWorldStreamingLegacyHost(options) {
  for (const key of ['canEnter', 'context', 'selectManifest', 'readBytes', 'avatar', 'commit'])
    if (typeof options?.[key] !== 'function')
      throw Error('Actual legacy streaming binding is missing: ' + key);
  if (!/^[a-f0-9]{64}$/.test(options.sourceCohort || ''))
    throw Error('Actual legacy source cohort is required');
  if (typeof options.context() !== 'string')
    throw Error('Actual legacy profile/access revision is required');
  const loaders = new Map(),
    tilemaps = new Map(),
    jobs = new Set();
  let cache = null,
    optionsTextures = null,
    prepared = null,
    disposed = false,
    revision = 0;
  const host = {
    ...options,
    current: null,
    get cache() {
      return cache;
    },
    generation: () => revision,
    async prepare(scene, manifest, selection) {
      if (disposed || jobs.size) throw Error('Legacy session is disposed or already loading');
      if (manifest.sourceCohort !== options.sourceCohort)
        throw Error('Legacy source cohort changed');
      if (cache && scene.textures !== optionsTextures)
        throw Error('Legacy loader belongs to another game renderer');
      if (!cache) optionsTextures = scene.textures;
      if (!cache)
        cache = createWorldStreamingCache({ textures: scene.textures, limits: options.limits });
      if (!loaders.has(scene))
        loaders.set(
          scene,
          createWorldStreamingPhaserLoader({
            scene,
            cache,
            sourceCohort: options.sourceCohort,
            readBytes: options.readBytes,
            select: worldStreamingLegacySelection,
            limits: options.limits,
          })
        );
      const job = loaders.get(scene).prepare(manifest, selection);
      jobs.add(job);
      try {
        const receipt = await job;
        prepared = receipt;
        return receipt;
      } finally {
        jobs.delete(job);
      }
    },
    async prepareTiled(scene, asset, manifest) {
      if (disposed) throw Error('Legacy session is disposed');
      if (!tilemaps.has(scene))
        tilemaps.set(scene, createWorldStreamingTiled({ scene, readBytes: options.readBytes }));
      const job = tilemaps.get(scene).prepare(asset, manifest);
      jobs.add(job);
      try {
        return await job;
      } finally {
        jobs.delete(job);
      }
    },
    initialReady(scene) {
      if (disposed || !prepared || host.current)
        throw Error('Initial legacy source receipt is missing or already acknowledged');
      worldStreamingLegacyNative(scene, prepared);
      const pin = Symbol('legacy-current');
      cache.pin(pin, prepared.keys);
      host.current = { pin, receipt: prepared };
      return { map: prepared.map, nativeSceneReady: true, loaderComplete: prepared.loaderComplete };
    },
    async transition(scene, id, x, y) {
      const receipt = await worldStreamingLegacyTransition(scene, host, id, x, y);
      for (const tiled of tilemaps.values())
        tiled.releaseExcept(receipt.tiled ? [receipt.tiled.key] : []);
      return receipt;
    },
    cancel() {
      revision++;
      for (const loader of loaders.values()) loader.cancel();
      for (const tiled of tilemaps.values()) tiled.cancel();
    },
    async destroy() {
      disposed = true;
      host.cancel();
      await Promise.allSettled([...jobs]);
      if (host.current) cache.unpin(host.current.pin);
      host.current = null;
      cache?.clear();
      for (const tiled of tilemaps.values()) tiled.releaseExcept([]);
      loaders.clear();
      tilemaps.clear();
    },
  };
  return host;
}
