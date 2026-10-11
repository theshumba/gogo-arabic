import { worldContentPacksCanonicalModelID } from './worldContentPacksManifest.js';
// Existing pack audio service remains the only player. Selection/loading is never heard/taught/mastery evidence.
export function createWorldStreamingModels({ audio, selectManifest, canUse, context }) {
  if (
    !audio?.play ||
    !audio?.stop ||
    typeof canUse !== 'function' ||
    typeof context !== 'function' ||
    typeof selectManifest !== 'function'
  )
    throw Error('Actual scoped model player bindings are required');
  let generation = 0,
    disposed = false;
  const stop = () => {
    generation++;
    audio.stop();
  };
  return {
    stop,
    dispose() {
      disposed = true;
      stop();
    },
    async play(id) {
      id = worldContentPacksCanonicalModelID(id);
      if (disposed || !canUse(id, context()))
        throw Error('Model is outside the current learning moment');
      stop();
      const epoch = generation,
        stamp = context(),
        manifest = await selectManifest(id);
      if (disposed || epoch !== generation || context() !== stamp || !canUse(id, context()))
        throw Error('Learning moment changed before the model');
      // Existing real audio ended/error promise, never loader COMPLETE, synthetic timing or network idle.
      await audio.play(manifest, id);
      if (disposed || epoch !== generation || context() !== stamp || !canUse(id, context()))
        throw Error('Learning moment changed after the model');
      return undefined; // Preserve openingAudio.play promise shape. Learner evidence remains in unchanged district reducers.
    },
  };
}
