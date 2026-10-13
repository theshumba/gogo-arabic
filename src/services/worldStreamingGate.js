import { worldStreamingAbortable } from './worldStreamingAbort.js';
// No source fixtures award access. Host canEnter is the unchanged authoritative normal/demo rule.
export function createWorldStreamingGate({
  loader,
  cache,
  selectManifest,
  describe,
  canEnter,
  context,
  draw,
  validate,
  commit,
  rollback,
  beforeDraw,
  onStatus = () => {},
}) {
  let revision = 0,
    pending = null,
    current = null,
    destroyed = false,
    recoveryFailed = false;
  const report = (status) => {
    try {
      onStatus(status);
    } catch {
      /* Observers cannot undo acknowledged state. */
    }
  };
  const waitForCancel = async () => {
    if (pending) {
      pending.controller.abort();
      loader.cancel();
      await pending.done.catch(() => {});
    }
  };
  return {
    current: () => current,
    async cancel() {
      revision++;
      await waitForCancel();
    },
    async destroy() {
      destroyed = true;
      revision++;
      const done = waitForCancel();
      if (current) {
        cache.unpin(current.token);
        current = null;
      }
      await done;
      cache.clear();
    },
    async enter(scene, id, position) {
      // Access precedes selection, requests, loader, output and scene changes.
      if (destroyed || recoveryFailed || !canEnter(id, context()))
        throw Error('This journey is not ready');
      if (scene.map && !current) throw Error('Existing place has no verified streaming receipt');
      const epoch = ++revision;
      await waitForCancel();
      if (epoch !== revision || destroyed || !canEnter(id, context()))
        throw Error('Journey changed before media selection');
      const original = {
        map: scene.map?.id,
        position: scene.walker?.position && { ...scene.walker.position },
        frozen: scene.frozen,
        context: context(),
        current,
      };
      const token = Symbol('prepared-place'),
        controller = new AbortController();
      scene.worldStreamingResumeFrozen = original.frozen;
      scene.frozen = true;
      scene.worldStreamingBusy = true;
      report({ phase: 'loading', map: id, previous: original.map });
      const job = { controller, done: null };
      pending = job;
      job.done = (async () => {
        let receipt = null,
          drawn = false,
          newPinned = false,
          committed = false;
        try {
          const projected = describe(scene, id, position),
            m = await worldStreamingAbortable(selectManifest(id), controller.signal);
          receipt = await loader.prepare(
            m,
            { mapId: id, pictures: projected.pictures, models: [] },
            { signal: controller.signal }
          );
          if (
            controller.signal.aborted ||
            epoch !== revision ||
            destroyed ||
            !canEnter(id, context()) ||
            context() !== original.context ||
            scene.map?.id !== original.map ||
            JSON.stringify(scene.walker?.position) !== JSON.stringify(original.position)
          )
            throw Error('Journey or pose changed while media loaded');
          cache.pin(token, receipt.keys);
          newPinned = true;
          if (beforeDraw) {
            await worldStreamingAbortable(beforeDraw(scene, id, { signal: controller.signal }), controller.signal);
            // Presentation is asynchronous too. Recheck the same access and
            // previous-place guarantees before replacing anything visible.
            if (controller.signal.aborted || epoch !== revision || destroyed ||
              !canEnter(id, context()) || context() !== original.context ||
              scene.map?.id !== original.map ||
              JSON.stringify(scene.walker?.position) !== JSON.stringify(original.position))
              throw Error('Journey or pose changed during the room transition');
          }
          drawn = true;
          const outcome = draw(scene, id, position);
          validate(scene, receipt);
          // Commit is synchronous and host-controlled; media readiness cannot grant words/pages/ending.
          commit(scene, outcome);
          committed = true;
          if (original.current) cache.unpin(original.current.token);
          current = {
            token,
            keys: receipt.keys,
            map: id,
            position: { ...scene.walker.position },
            receipt,
          };
          let cleanupError = null;
          try {
            cache.trim(receipt.keys);
          } catch (error) {
            cleanupError = error.message;
          }
          scene.frozen = scene.worldStreamingResumeFrozen ?? false;
          scene.worldStreamingBusy = false;
          report({
            phase: 'ready',
            map: id,
            loaderComplete: receipt.loaderComplete,
            nativeSceneReady: true,
            cacheCleanupPending: Boolean(cleanupError),
            cleanupError,
          });
          return receipt;
        } catch (error) {
          // A committed host result must never be undone by texture housekeeping or observers.
          if (committed) throw error;
          const failures = [error];
          if (newPinned) cache.unpin(token);
          try {
            if (drawn && !destroyed) {
              if (original.map) rollback(scene, original, original.current?.receipt);
              else {
                for (const d of scene.displays || []) d.destroy();
                scene.displays = [];
                scene.map = null;
                scene.walker = null;
              }
            }
          } catch (recoveryError) {
            failures.push(recoveryError);
            recoveryFailed = true;
          }
          try {
            if (receipt) cache.rollback(receipt.addedKeys);
          } catch (cleanupError) {
            failures.push(cleanupError);
          }
          scene.frozen =
            destroyed || recoveryFailed ? true : (scene.worldStreamingResumeFrozen ?? false);
          scene.worldStreamingBusy = false;
          const failure =
            failures.length === 1
              ? error
              : new AggregateError(
                  failures,
                  'Streaming failed; ' +
                    (recoveryFailed
                      ? 'previous native place could not be restored'
                      : 'texture cleanup remains pending')
                );
          if (!destroyed)
            report({
              phase: recoveryFailed ? 'recovery-failed' : 'failed',
              map: id,
              previous: original.map,
              nativeSceneReady: false,
              message: failure.message,
            });
          throw failure;
        } finally {
          if (pending === job) pending = null;
        }
      })();
      return job.done;
    },
  };
}
