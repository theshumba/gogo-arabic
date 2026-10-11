import {
  worldStreamingAbortable,
  worldStreamingGuardFile,
  WORLD_STREAMING_LOADER_LEASES,
} from './worldStreamingAbort.js';
import { worldStreamingSelection, WORLD_STREAMING_LIMITS } from './worldStreamingManifest.js';
import { worldStreamingNativeTextures } from './worldStreamingNative.js';
import { worldContentPacksSHA } from './worldContentPacksManifest.js';
const leases = WORLD_STREAMING_LOADER_LEASES;
// Existing Phaser loader, verified blob URLs and real COMPLETE / FILE_COMPLETE / LOAD_ERROR events.
export function createWorldStreamingPhaserLoader({
  scene,
  cache,
  readBytes,
  sourceCohort,
  objectURLs = URL,
  limits = WORLD_STREAMING_LIMITS,
  select = worldStreamingSelection,
}) {
  let revision = 0,
    active = null;
  const abortError = () => new DOMException('Place media loading cancelled', 'AbortError');
  return {
    cancel() {
      revision++;
      active?.abort();
    },
    async prepare(manifest, selection, { signal } = {}) {
      if (
        active ||
        leases.has(scene.load) ||
        scene.load.isLoading() ||
        scene.load.list?.size ||
        scene.load.inflight?.size ||
        scene.load.queue?.size ||
        scene.load.prefix ||
        scene.load.path
      )
        throw Error('Native loader is owned by another transaction');
      const epoch = ++revision,
        controller = new AbortController(),
        lease = { epoch };
      active = controller;
      leases.set(scene.load, lease);
      const abort = () => controller.abort();
      signal?.addEventListener('abort', abort, { once: true });
      if (signal?.aborted) controller.abort();
      const urls = [],
        added = [],
        stopFiles = [];
      let queued = false,
        timer = null;
      const deadline = setTimeout(() => controller.abort(), limits.timeoutMs);
      try {
        const chosen = await worldStreamingAbortable(
          select(manifest, selection, sourceCohort),
          controller.signal
        );
        if (controller.signal.aborted || epoch !== revision) throw abortError();
        cache.reserve(chosen.assets);
        const missing = chosen.assets.filter((a) => !cache.assertBinding(a));
        if (missing.reduce((n, a) => n + a.bytes, 0) > limits.encodedBytes)
          throw Error('Encoded media exceeds the staging bound');
        // One verified file is read at a time. Total blob bytes remain inside the encoded staging bound.
        for (const a of missing) {
          const bytes = await worldStreamingAbortable(
            readBytes(a, { signal: controller.signal, manifest }),
            controller.signal
          );
          if (bytes.byteLength !== a.bytes || (await worldContentPacksSHA(bytes)) !== a.sha256)
            throw Error('Unverified media bytes');
          if (controller.signal.aborted || epoch !== revision) throw abortError();
          urls.push({
            a,
            url: objectURLs.createObjectURL(new Blob([bytes], { type: 'image/png' })),
          });
        }
        // Even an all-cached selection waits for this actual LoaderPlugin COMPLETE cycle.
        await new Promise((resolve, reject) => {
          let settled = false;
          const completed = new Set(),
            errors = [];
          const clean = () => {
            clearTimeout(timer);
            scene.load.off('complete', complete);
            scene.load.off('filecomplete', filecomplete);
            scene.load.off('loaderror', error);
            controller.signal.removeEventListener('abort', cancel);
          };
          const finish = (e) => {
            if (settled) return;
            settled = true;
            clean();
            e ? reject(e) : resolve();
          };
          const filecomplete = (key, type) => {
            if (missing.some((a) => a.key === key) && ['image', 'spritesheet'].includes(type))
              completed.add(key);
          };
          const error = (file) => {
            if (missing.some((a) => a.key === file.key)) errors.push(file.key);
          };
          const complete = (loader, totalComplete, totalFailed) => {
            if (loader !== scene.load) return finish(Error('Foreign loader completion'));
            if (controller.signal.aborted || epoch !== revision) return finish(abortError());
            if (totalFailed || errors.length || completed.size !== missing.length)
              return finish(Error('Required native media failed or never completed'));
            try {
              worldStreamingNativeTextures(scene.textures, chosen);
              finish();
            } catch (e) {
              finish(e);
            }
          };
          const cancel = () => finish(abortError());
          scene.load.on('complete', complete);
          scene.load.on('filecomplete', filecomplete);
          scene.load.on('loaderror', error);
          controller.signal.addEventListener('abort', cancel, { once: true });
          timer = setTimeout(
            () => finish(Error('Native loader completion timed out')),
            limits.timeoutMs
          );
          try {
            queued = true;
            for (const { a, url } of urls) {
              if (a.frameWidth)
                scene.load.spritesheet(a.key, url, {
                  frameWidth: a.frameWidth,
                  frameHeight: a.frameHeight,
                });
              else scene.load.image(a.key, url);
            }
            for (const file of scene.load.list?.entries || [])
              if (missing.some((a) => a.key === file.key))
                stopFiles.push(
                  worldStreamingGuardFile(
                    file,
                    () =>
                      !controller.signal.aborted &&
                      epoch === revision &&
                      leases.get(scene.load) === lease
                  )
                );
            if (controller.signal.aborted) return cancel();
            scene.load.start();
          } catch (e) {
            finish(e);
          }
        });
        if (controller.signal.aborted || epoch !== revision) throw abortError();
        for (const a of missing) {
          cache.remember(a);
          added.push(a.key);
        }
        cache.touch(chosen.keys);
        return { ...chosen, loaderComplete: true, nativeTexturesReady: true, addedKeys: added };
      } catch (error) {
        // Reset only our exclusive loader, never a foreign scene's queue. Preserve all pinned old keys.
        controller.abort();
        for (const stop of stopFiles) stop();
        if (queued && leases.get(scene.load) === lease) scene.load.reset();
        for (const { a } of urls)
          if (scene.textures.exists(a.key) && !cache.owned().has(a.key))
            scene.textures.remove(a.key);
        cache.rollback(added);
        throw error;
      } finally {
        clearTimeout(deadline);
        clearTimeout(timer);
        for (const { url } of urls) objectURLs.revokeObjectURL(url);
        signal?.removeEventListener('abort', abort);
        if (leases.get(scene.load) === lease) leases.delete(scene.load);
        if (active === controller) active = null;
      }
    },
  };
}
