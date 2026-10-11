import { WORLD_STREAMING_LIMITS } from './worldStreamingManifest.js';
const activeRenderers = new Set(),
  pendingDisposals = new Set();
let disposalFailure = null;
// Own Phaser instance only. Never touch an owner's browser or global media/listening settings.
export function createWorldStreamingLifecycle({
  target = window,
  createGame,
  disposeGame,
  stopMedia,
  onGame = () => {},
  onFailure = () => {},
}) {
  let game = null,
    removed = false,
    visible = true,
    epoch = 0,
    disposing = Promise.resolve();
  const report = (error) => {
    try {
      onFailure(error);
    } catch {
      /* A UI observer cannot prevent disposal. */
    }
  };
  const notify = (instance) => {
    try {
      onGame(instance);
    } catch (error) {
      report(error);
    }
  };
  const close = () => {
    epoch++;
    if (!game) return disposing;
    const previous = game;
    game = null;
    activeRenderers.delete(previous);
    notify(null);
    try {
      stopMedia();
    } catch (error) {
      report(error);
    }
    // A fresh renderer is never constructed until the previous Phaser DESTROY event has actually fired.
    try {
      disposing = Promise.resolve(disposeGame(previous));
    } catch (error) {
      disposing = Promise.reject(error);
    }
    const disposal = disposing;
    pendingDisposals.add(disposal);
    disposal.then(
      () => pendingDisposals.delete(disposal),
      (error) => {
        pendingDisposals.delete(disposal);
        disposalFailure = error;
        report(error);
      }
    );
    disposing.catch(() => {});
    return disposing;
  };
  const open = async () => {
    const generation = epoch;
    try {
      await disposing;
      await Promise.all([...pendingDisposals]);
      if (disposalFailure) throw disposalFailure;
      if (removed || !visible || game || generation !== epoch) return;
      if (activeRenderers.size)
        throw Error('Another managed renderer must finish disposal before this place opens');
      game = createGame();
      activeRenderers.add(game);
      notify(game);
    } catch (e) {
      report(e);
    }
  };
  const hide = () => {
      visible = false;
      close();
    },
    show = () => {
      visible = true;
      open();
    };
  target.addEventListener('pagehide', hide);
  target.addEventListener('pageshow', show);
  open();
  return {
    game: () => game,
    dispose() {
      if (removed) return disposing;
      removed = true;
      visible = false;
      target.removeEventListener('pagehide', hide);
      target.removeEventListener('pageshow', show);
      return close();
    },
  };
}
export function worldStreamingDestroyRenderer(
  instance,
  { timeoutMs = WORLD_STREAMING_LIMITS.timeoutMs } = {}
) {
  return new Promise((resolve, reject) => {
    let timer;
    const renderer = instance.renderer;
    // Phaser emits DESTROY before synchronous renderer/canvas teardown; check after that call stack.
    const done = () =>
      queueMicrotask(() => {
        clearTimeout(timer);
        if (renderer && renderer.game !== null)
          return reject(Error('Renderer teardown did not finish after DESTROY'));
        if (instance.canvas?.parentNode)
          return reject(Error('Owned canvas is still attached after DESTROY'));
        resolve();
      });
    instance.events.once('destroy', done);
    timer = setTimeout(() => {
      instance.events.off?.('destroy', done);
      reject(Error('Actual renderer DESTROY did not finish; a fresh document is required'));
    }, timeoutMs);
    try {
      instance.destroy(true, false);
    } catch (error) {
      clearTimeout(timer);
      instance.events.off?.('destroy', done);
      reject(error);
    }
  });
}
export async function worldStreamingDisposeOpeningGame(instance) {
  const scene = instance.scene.getScene('OpeningScene'),
    errors = [];
  if (scene) scene.worldStreamingDisposed = true;
  // Invalidates owned jobs before awaiting and removes only managed textures.
  try {
    await scene?.worldStreaming?.destroy();
  } catch (error) {
    errors.push(error);
  }
  try {
    scene?.shutdown();
  } catch (error) {
    errors.push(error);
  }
  await worldStreamingDestroyRenderer(instance);
  if (errors.length)
    throw new AggregateError(errors, 'Opening scene disposal failed after renderer destruction');
}
export function worldStreamingGameConfig(config, host) {
  if (!host) throw Error('Actual streaming host is required');
  const before = config.callbacks?.preBoot;
  return {
    ...config,
    callbacks: {
      ...config.callbacks,
      preBoot(game) {
        before?.(game);
        game.registry.set('worldStreamingOpeningHost', host);
      },
    },
  };
}

// The documented DESTROY event is the handover barrier, never private runDestroy().
export async function worldStreamingDisposeLegacyGame(instance, host) {
  for (const scene of instance.scene.getScenes(false)) scene.worldStreamingDisposed = true;
  const errors = [];
  try {
    await host.destroy();
  } catch (error) {
    errors.push(error);
  }
  for (const scene of [...instance.scene.getScenes(false)].reverse()) {
    try {
      scene.shutdown?.();
    } catch (error) {
      errors.push(error);
    }
  }
  await worldStreamingDestroyRenderer(instance);
  if (errors.length)
    throw new AggregateError(errors, 'Legacy scene disposal failed after renderer destruction');
}
