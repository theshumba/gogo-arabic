// Door timing comes from docs/FEEL-GAPS.md: sixteen frames at sixty per second.
export const OPENING_DOOR_FADE_MS = 1000 * 16 / 60;

export function createOpeningPlaceTransition(scene, reducedMotion, colour) {
  const camera = scene.cameras.main;
  const rgb = Number.parseInt(colour.slice(1), 16);
  const channels = [rgb >> 16 & 255, rgb >> 8 & 255, rgb & 255];
  let phase = 'idle', disposed = false, cancelWait = null, revealDone = null;
  const reset = () => {
    if (revealDone) camera.off('camerafadeincomplete', revealDone);
    revealDone = null;
    camera.fadeEffect?.reset();
    phase = 'idle';
  };
  return {
    get blocksInput() { return phase !== 'idle'; },
    async beforeDraw(id, { signal }) {
      if (disposed || signal.aborted) throw Error('Room change cancelled');
      if (!scene.map || scene.map.id === id) return;
      if (reducedMotion()) { reset(); return; }
      reset();
      phase = 'out';
      await new Promise((resolve, reject) => {
        const cleanup = () => {
          camera.off('camerafadeoutcomplete', complete);
          signal.removeEventListener('abort', cancel);
          cancelWait = null;
        };
        const complete = () => { cleanup(); phase = 'covered'; resolve(); };
        const cancel = () => { cleanup(); reset(); reject(Error('Room change cancelled')); };
        cancelWait = cancel;
        signal.addEventListener('abort', cancel, { once: true });
        camera.once('camerafadeoutcomplete', complete);
        try { camera.fadeOut(OPENING_DOOR_FADE_MS, ...channels); }
        catch (error) { cleanup(); reset(); reject(error); }
      });
    },
    reveal() {
      if (disposed || phase !== 'covered') return;
      if (reducedMotion()) { reset(); return; }
      phase = 'in';
      revealDone = () => { revealDone = null; phase = 'idle'; };
      camera.once('camerafadeincomplete', revealDone);
      try { camera.fadeIn(OPENING_DOOR_FADE_MS, ...channels); }
      catch { reset(); }
    },
    destroy() {
      disposed = true;
      cancelWait?.();
      reset();
    },
  };
}
