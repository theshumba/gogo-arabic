import { worldContentPacksSHA, worldContentPacksStableJSON } from './worldContentPacksManifest.js';
import {
  WORLD_STREAMING_LOADER_LEASES,
  worldStreamingAbortable,
  worldStreamingGuardFile,
} from './worldStreamingAbort.js';
// Exact installed tilemapTiledJSON(key, parsedObject) path. A missing JSON file is an explicit procedural branch.
export function createWorldStreamingTiled({ scene, readBytes, timeoutMs = 15000 }) {
  const installed = new Map();
  let generation = 0,
    controller = null;
  return {
    cancel() {
      generation++;
      controller?.abort();
    },
    async prepare(asset, manifest, { signal } = {}) {
      if (!asset) return { procedural: true, tiledReady: false };
      if (
        asset.kind !== 'tilemap' ||
        asset.bytes > 4 * 1024 * 1024 ||
        !asset.path.endsWith('.json')
      )
        throw Error('Tiled source exceeds finite scope');
      if (
        controller ||
        WORLD_STREAMING_LOADER_LEASES.has(scene.load) ||
        scene.load.isLoading() ||
        scene.load.list.size ||
        scene.load.prefix ||
        scene.load.path
      )
        throw Error('Native loader is owned by another transaction');
      const old = installed.get(asset.key);
      if (old) {
        if (old.sha256 !== asset.sha256) throw Error('Changed Tiled map needs a new game document');
        return { key: asset.key, tiledReady: true, previousLoaderComplete: true };
      }
      if (scene.cache.tilemap.has(asset.key)) throw Error('Foreign Tiled cache is not verified');
      if (installed.size >= 2)
        throw Error('Release unused managed Tiled maps before another place');
      const epoch = ++generation,
        lease = {},
        abort = () => controller?.abort();
      controller = new AbortController();
      WORLD_STREAMING_LOADER_LEASES.set(scene.load, lease);
      const own = controller;
      signal?.addEventListener('abort', abort, { once: true });
      if (signal?.aborted) own.abort();
      const timer = setTimeout(() => own.abort(), timeoutMs),
        stop = [];
      try {
        const bytes = await worldStreamingAbortable(
          readBytes(asset, { manifest, signal: own.signal }),
          own.signal
        );
        if (
          bytes.byteLength !== asset.bytes ||
          (await worldContentPacksSHA(bytes)) !== asset.sha256
        )
          throw Error('Tiled bytes changed');
        const data = JSON.parse(new TextDecoder().decode(bytes));
        if (
          !Number.isInteger(data.width) ||
          !Number.isInteger(data.height) ||
          !Number.isInteger(data.tilewidth) ||
          !Number.isInteger(data.tileheight) ||
          !Array.isArray(data.layers) ||
          data.width < 1 ||
          data.height < 1 ||
          data.width * data.height > 65536
        )
          throw Error('Tiled geometry is outside its finite contract');
        if ((data.tilesets || []).some((ts) => ts.source || !scene.textures.exists(ts.name)))
          throw Error('Actual Tiled tileset texture is missing');
        await new Promise((resolve, reject) => {
          const clean = () => {
            scene.load.off('complete', complete);
            scene.load.off('loaderror', error);
            own.signal.removeEventListener('abort', cancel);
          };
          const finish = (e) => {
              clean();
              e ? reject(e) : resolve();
            },
            cancel = () => finish(new DOMException('Tiled loading cancelled', 'AbortError'));
          const error = (file) => {
            if (file.key === asset.key) finish(Error('Tiled file failed'));
          };
          const complete = (loader, _count, failed) => {
            const result = scene.cache.tilemap.get(asset.key);
            if (
              loader !== scene.load ||
              failed ||
              own.signal.aborted ||
              epoch !== generation ||
              !result ||
              worldContentPacksStableJSON(result.data) !== worldContentPacksStableJSON(data)
            )
              return finish(Error('Actual Tiled cache did not become ready'));
            finish();
          };
          scene.load.on('complete', complete);
          scene.load.on('loaderror', error);
          own.signal.addEventListener('abort', cancel, { once: true });
          try {
            scene.load.tilemapTiledJSON(asset.key, data);
            for (const file of scene.load.list.entries)
              if (file.key === asset.key)
                stop.push(
                  worldStreamingGuardFile(
                    file,
                    () =>
                      !own.signal.aborted &&
                      epoch === generation &&
                      WORLD_STREAMING_LOADER_LEASES.get(scene.load) === lease
                  )
                );
            if (own.signal.aborted) return cancel();
            scene.load.start();
          } catch (e) {
            finish(e);
          }
        });
        installed.set(asset.key, asset);
        return { key: asset.key, tiledReady: true, loaderComplete: true };
      } catch (error) {
        own.abort();
        for (const cancel of stop) cancel();
        scene.load.reset();
        scene.cache.tilemap.remove(asset.key);
        throw error;
      } finally {
        clearTimeout(timer);
        signal?.removeEventListener('abort', abort);
        if (WORLD_STREAMING_LOADER_LEASES.get(scene.load) === lease)
          WORLD_STREAMING_LOADER_LEASES.delete(scene.load);
        if (controller === own) controller = null;
      }
    },
    releaseExcept(keys) {
      const keep = new Set(keys);
      for (const key of installed.keys())
        if (!keep.has(key)) {
          scene.cache.tilemap.remove(key);
          installed.delete(key);
        }
    },
    entries: () => new Map(installed),
  };
}
