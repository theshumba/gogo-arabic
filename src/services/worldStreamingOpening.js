import { createWorldStreamingCache } from './worldStreamingCache.js';
import { createWorldStreamingPhaserLoader } from './worldStreamingPhaserLoader.js';
import { createWorldStreamingGate } from './worldStreamingGate.js';
import { worldStreamingNativeScene } from './worldStreamingNative.js';
// Compose the existing pack byte store/selector and WorldAccess controls. No new save or persistent storage.
export function createWorldStreamingOpening(scene, host) {
  for (const key of [
    'canEnter',
    'context',
    'selectManifest',
    'describe',
    'readBytes',
    'commit',
    'rollback',
  ])
    if (typeof host?.[key] !== 'function')
      throw Error('Actual streaming host binding is required: ' + key);
  if (typeof host.context() !== 'string')
    throw Error('Access/profile/source revision must be a stable string');
  const cache = createWorldStreamingCache({ textures: scene.textures, limits: host.limits }),
    loader = createWorldStreamingPhaserLoader({
      scene,
      cache,
      readBytes: host.readBytes,
      sourceCohort: host.sourceCohort,
      limits: host.limits,
    });
  const gate = createWorldStreamingGate({
    loader,
    cache,
    selectManifest: host.selectManifest,
    canEnter: host.canEnter,
    context: host.context,
    describe: host.describe,
    draw: (s, id, position) => s.enterPrepared(id, position),
    validate: worldStreamingNativeScene,
    commit: host.commit,
    rollback: host.rollback,
    onStatus: (status) => {
      host.onStatus?.(status);
      if (status.phase === 'loading') scene.worldAccess?.clear?.();
    },
  });
  return { gate, loader, cache, cancel: () => gate.cancel(), destroy: () => gate.destroy() };
}
export function worldStreamingOpeningCommit(scene, outcome, emitReady) {
  if (!outcome || scene.map?.id !== outcome.map) throw Error('Native outcome is missing');
  for (const effect of scene.worldStreamingDeferredEffects || []) effect();
  scene.worldStreamingDeferredEffects = [];
  scene.savePosition(outcome.map, outcome.position);
  try {
    emitReady({ map: outcome.map, name: outcome.name, nativeSceneReady: true });
  } catch (error) {
    scene.worldStreamingReadyObserverError = error;
  } // A ready observer cannot undo an acknowledged save.
}
export function worldStreamingOpeningRollback(scene, previous, receipt) {
  scene.worldStreamingDeferredEffects = [];
  const outcome = scene.enterPrepared(previous.map, previous.position);
  scene.worldStreamingDeferredEffects = [];
  if (!outcome || !receipt) throw Error('Last usable place could not be restored');
  worldStreamingNativeScene(scene, receipt);
}
