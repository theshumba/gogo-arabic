// Every parent, profile, transport and state below is an explicit source fixture; no earned page or ending is manufactured.
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { createWorldStreamingGate } from './worldStreamingGate.js';
import {
  createWorldStreamingLifecycle,
  worldStreamingDisposeOpeningGame,
  worldStreamingDestroyRenderer,
  worldStreamingDisposeLegacyGame,
  worldStreamingGameConfig,
} from './worldStreamingLifecycle.js';
import { buildBackup, readBackup } from './saveManager.js';
import { freshOpeningLearning } from '../data/opening/learning.js';
beforeEach(() => vi.useRealTimers());
afterEach(() => vi.useRealTimers());
const pause = () => new Promise((resolve) => setTimeout(resolve, 0));
function setup({ profile = 'reader', demo = false } = {}) {
  const saved = { sourceOnly: true, profile, demo, opening: freshOpeningLearning() },
    scene = { map: null, walker: null, frozen: false, displays: [] },
    pins = new Map(),
    removed = [],
    calls = [],
    statuses = [];
  let stamp = 'source-fixture-' + profile + '-' + demo,
    allowed = true,
    fail = false,
    invalid = false,
    pending = null;
  const cache = {
      pin: (t, k) => pins.set(t, k),
      unpin: (t) => pins.delete(t),
      rollback: (k) => removed.push(...k),
      trim: vi.fn(),
      clear: vi.fn(),
    },
    loader = {
      cancel: vi.fn(),
      prepare: vi.fn(async (_m, { mapId }, { signal }) => {
        if (pending) await pending(signal);
        if (fail) throw Error('fixture missing media');
        return {
          map: mapId,
          keys: ['shared', 'ground:' + mapId],
          assets: [],
          addedKeys: ['ground:' + mapId],
          loaderComplete: true,
          nativeTexturesReady: true,
        };
      }),
    };
  const bindings = {
    loader,
    cache,
    canEnter: (id) => id !== 'unearned-poststory' && allowed,
    context: () => stamp,
    describe: (_s, id) => {
      calls.push('describe:' + id);
      return { pictures: [] };
    },
    selectManifest: async (id) => {
      calls.push('select:' + id);
      return { id };
    },
    draw: (s, id, position) => {
      calls.push('draw:' + id);
      s.map = { id };
      s.walker = { position: { ...position } };
      if (fail) throw Error('fixture draw error');
      return { id, position };
    },
    validate: (s) => {
      if (invalid) throw Error('fixture missing native frame');
      if (!s.walker) throw Error('no native walker');
    },
    commit: (s, r) => {
      calls.push('commit:' + r.id);
      saved.opening.map = r.id;
      saved.opening.position = { ...s.walker.position };
    },
    rollback: (s, b) => {
      calls.push('rollback:' + b.map);
      s.map = { id: b.map };
      s.walker = { position: { ...b.position } };
    },
    onStatus: (s) => statuses.push(s),
  };
  const gate = createWorldStreamingGate(bindings);
  return {
    saved,
    scene,
    gate,
    bindings,
    cache,
    loader,
    pins,
    removed,
    calls,
    statuses,
    setStamp: (v) => (stamp = v),
    setAccess: (v) => (allowed = v),
    setFail: (v) => (fail = v),
    setInvalid: (v) => (invalid = v),
    setPending: (v) => (pending = v),
  };
}
describe('WorldStreaming finite handover, normal/demo states remain source fixtures', () => {
  it.each(['reader', 'letters', 'beginner'])(
    'rejects absent genuine eight-page/played-ending parents before selection for %s',
    async (profile) => {
      const e = setup({ profile }),
        before = JSON.stringify(e.saved);
      await expect(e.gate.enter(e.scene, 'unearned-poststory', { x: 1, y: 1 })).rejects.toThrow(
        'not ready'
      );
      expect(e.calls).toEqual([]);
      expect(e.loader.prepare).not.toHaveBeenCalled();
      expect(JSON.stringify(e.saved)).toBe(before);
      expect(e.scene.frozen).toBe(false);
    }
  );
  it.each(['reader', 'letters', 'beginner'])(
    'isolates fixture demo travel and does not fabricate normal learning for %s',
    async (profile) => {
      const normal = setup({ profile }),
        demo = setup({ profile, demo: true }),
        before = JSON.stringify(normal.saved);
      await demo.gate.enter(demo.scene, 'arbitrary-registered-demo', { x: 2, y: 3 });
      expect(demo.saved.opening.map).toBe('arbitrary-registered-demo');
      expect(JSON.stringify(normal.saved)).toBe(before);
      expect(demo.saved.opening.pages).toEqual(freshOpeningLearning().pages);
    }
  );
  it('retains previous pinned native place/pose/save and public backup bytes after media failure', async () => {
    const e = setup();
    await e.gate.enter(e.scene, 'one', { x: 2, y: 3 });
    const before = buildBackup({ opening: e.saved.opening });
    e.setFail(true);
    await expect(e.gate.enter(e.scene, 'two', { x: 4, y: 5 })).rejects.toThrow('missing');
    expect(e.scene.map.id).toBe('one');
    expect(e.scene.walker.position).toEqual({ x: 2, y: 3 });
    expect(readBackup(before).data.opening).toEqual(e.saved.opening);
    expect(e.pins.size).toBe(1);
    expect(e.scene.frozen).toBe(false);
  });
  it('rejects failed native draw validation before committing pose and rebuilds last usable native place', async () => {
    const e = setup();
    await e.gate.enter(e.scene, 'one', { x: 2, y: 3 });
    const before = JSON.stringify(e.saved);
    e.setInvalid(true);
    await expect(e.gate.enter(e.scene, 'two', { x: 4, y: 5 })).rejects.toThrow('frame');
    expect(e.scene.map.id).toBe('one');
    expect(e.calls).toContain('rollback:one');
    expect(e.calls).not.toContain('commit:two');
    expect(JSON.stringify(e.saved)).toBe(before);
    expect(e.removed).toContain('ground:two');
    expect(e.pins.size).toBe(1);
  });
  it('freezes a failed recovery, retains the original pin and rejects further travel without pretending readiness', async () => {
    const e = setup(),
      bad = createWorldStreamingGate({
        ...e.bindings,
        rollback: () => {
          throw Error('fixture recovery failure');
        },
      });
    await bad.enter(e.scene, 'one', { x: 2, y: 3 });
    e.setInvalid(true);
    await expect(bad.enter(e.scene, 'two', { x: 4, y: 5 })).rejects.toThrow(
      'could not be restored'
    );
    expect(e.scene.worldStreamingBusy).toBe(false);
    expect(e.scene.frozen).toBe(true);
    expect(e.statuses.at(-1).phase).toBe('recovery-failed');
    expect(e.pins.size).toBe(1);
    await expect(bad.enter(e.scene, 'three', { x: 1, y: 1 })).rejects.toThrow('not ready');
  });
  it('does not undo an acknowledged save if texture trimming or a status observer fails', async () => {
    const e = setup();
    e.cache.trim.mockImplementation(() => {
      throw Error('fixture texture disposal');
    });
    await e.gate.enter(e.scene, 'one', { x: 2, y: 3 });
    expect(e.saved.opening.map).toBe('one');
    expect(e.gate.current().map).toBe('one');
    expect(e.statuses.at(-1).cacheCleanupPending).toBe(true);
    expect(e.calls).not.toContain('rollback:one');
    const noisy = createWorldStreamingGate({
        ...setup().bindings,
        onStatus: () => {
          throw Error('fixture observer');
        },
      }),
      scene = { map: null, frozen: false, displays: [] };
    await expect(noisy.enter(scene, 'one', { x: 1, y: 1 })).resolves.toMatchObject({
      loaderComplete: true,
    });
  });
  it('does not release old media before actual validation/commit, then keeps only the new place pinned', async () => {
    const e = setup();
    await e.gate.enter(e.scene, 'one', { x: 2, y: 3 });
    expect(e.pins.size).toBe(1);
    await e.gate.enter(e.scene, 'two', { x: 4, y: 5 });
    expect(e.pins.size).toBe(1);
    expect(e.gate.current().map).toBe('two');
    expect(e.cache.trim).toHaveBeenLastCalledWith(['shared', 'ground:two']);
  });
  it('ignores stale source/profile and access revisions before drawing or save commit', async () => {
    const e = setup();
    await e.gate.enter(e.scene, 'one', { x: 2, y: 3 });
    let release;
    e.setPending(() => new Promise((r) => (release = r)));
    const job = e.gate.enter(e.scene, 'two', { x: 1, y: 1 }),
      rejected = expect(job).rejects.toThrow('changed');
    await vi.waitFor(() => expect(release).toBeTypeOf('function'));
    e.setStamp('changed-profile');
    release();
    await rejected;
    expect(e.scene.map.id).toBe('one');
    expect(e.calls).not.toContain('draw:two');
  });
  it('honours dialog close during pending travel while movement stays frozen', async () => {
    const e = setup();
    e.scene.frozen = true;
    let release;
    e.setPending(() => new Promise((r) => (release = r)));
    const job = e.gate.enter(e.scene, 'one', { x: 1, y: 1 });
    await vi.waitFor(() => expect(release).toBeTypeOf('function'));
    expect(e.scene.frozen).toBe(true);
    e.scene.worldStreamingResumeFrozen = false;
    release();
    await job;
    expect(e.scene.frozen).toBe(false);
  });
  it('cancels an interrupted transaction and preserves old state without stale readiness', async () => {
    const e = setup();
    await e.gate.enter(e.scene, 'one', { x: 2, y: 3 });
    const before = JSON.stringify(e.saved);
    e.setPending(
      (signal) =>
        new Promise((_r, reject) =>
          signal.addEventListener(
            'abort',
            () => reject(new DOMException('cancelled', 'AbortError')),
            { once: true }
          )
        )
    );
    const job = e.gate.enter(e.scene, 'two', { x: 1, y: 1 }),
      rejected = expect(job).rejects.toMatchObject({ name: 'AbortError' });
    await vi.waitFor(() => expect(e.loader.prepare).toHaveBeenCalledTimes(2));
    await e.gate.cancel();
    await rejected;
    expect(JSON.stringify(e.saved)).toBe(before);
    expect(e.statuses.filter((s) => s.phase === 'ready').map((s) => s.map)).toEqual(['one']);
  });
  it('dispose cancels before removing owned media and cannot advance or reopen', async () => {
    const e = setup();
    await e.gate.enter(e.scene, 'one', { x: 2, y: 3 });
    await e.gate.destroy();
    expect(e.pins.size).toBe(0);
    expect(e.cache.clear).toHaveBeenCalledOnce();
    await expect(e.gate.enter(e.scene, 'two', { x: 1, y: 1 })).rejects.toThrow('not ready');
  });
  it('refuses to adopt a foreign already-visible scene without a verified receipt', async () => {
    const e = setup();
    e.scene.map = { id: 'foreign' };
    await expect(e.gate.enter(e.scene, 'one', { x: 1, y: 1 })).rejects.toThrow('receipt');
    expect(e.calls).toEqual([]);
  });
});
describe('WorldStreaming own renderer lifecycle source fixtures, no Firefox/performance claim', () => {
  it('waits for actual disposal before pageshow constructs another renderer and removes listeners on unmount', async () => {
    const target = new EventTarget(),
      made = [],
      disposed = [],
      states = [];
    let finish;
    const life = createWorldStreamingLifecycle({
      target,
      createGame: () => {
        const g = { id: made.length + 1 };
        made.push(g);
        return g;
      },
      disposeGame: (g) => {
        disposed.push(g);
        return new Promise((r) => (finish = r));
      },
      stopMedia: vi.fn(),
      onGame: (g) => states.push(g),
    });
    await pause();
    expect(made).toHaveLength(1);
    target.dispatchEvent(new Event('pagehide'));
    target.dispatchEvent(new Event('pageshow'));
    await pause();
    expect(made).toHaveLength(1);
    finish();
    await pause();
    expect(made).toHaveLength(2);
    const closing = life.dispose();
    finish();
    await closing;
    target.dispatchEvent(new Event('pageshow'));
    await pause();
    expect(made).toHaveLength(2);
    expect(states.at(-1)).toBeNull();
  });
  it('waits across unmount and a separate component mount for the same renderer handover barrier', async () => {
    const target = new EventTarget();
    let finish;
    const first = createWorldStreamingLifecycle({
      target,
      createGame: () => ({ id: 1 }),
      disposeGame: () => new Promise((resolve) => (finish = resolve)),
      stopMedia: () => {},
    });
    await pause();
    const closing = first.dispose(),
      create = vi.fn(() => ({ id: 2 })),
      second = createWorldStreamingLifecycle({
        target,
        createGame: create,
        disposeGame: async () => {},
        stopMedia: () => {},
      });
    await pause();
    expect(create).not.toHaveBeenCalled();
    finish();
    await closing;
    await pause();
    expect(create).toHaveBeenCalledOnce();
    await second.dispose();
  });
  it('legacy disposal invalidates every actual scene before cancelling jobs, and waits for actual DESTROY', async () => {
    const scenes = [{ shutdown: vi.fn() }, { shutdown: vi.fn() }],
      events = { once: vi.fn((_event, fn) => (events.end = fn)) },
      instance = { scene: { getScenes: () => scenes }, events, destroy: vi.fn() },
      host = {
        destroy: vi.fn(async () => {
          expect(scenes.every((s) => s.worldStreamingDisposed)).toBe(true);
        }),
      };
    let ended = false;
    const result = worldStreamingDisposeLegacyGame(instance, host).then(() => (ended = true));
    await pause();
    expect(instance.destroy).toHaveBeenCalledWith(true, false);
    expect(ended).toBe(false);
    events.end();
    await result;
    expect(ended).toBe(true);
    expect(scenes.every((s) => s.shutdown.mock.calls.length === 1)).toBe(true);
  });
  it('uses installed Phaser async destroy contract and waits for actual destroy event', async () => {
    const events = { once: vi.fn((_e, fn) => (events.complete = fn)) },
      destroy = vi.fn(),
      scene = { worldStreaming: { destroy: vi.fn(async () => {}) }, shutdown: vi.fn() },
      instance = { scene: { getScene: () => scene }, events, destroy };
    let finished = false;
    const promise = worldStreamingDisposeOpeningGame(instance).then(() => (finished = true));
    await pause();
    expect(scene.worldStreamingDisposed).toBe(true);
    expect(destroy).toHaveBeenCalledWith(true, false);
    expect(finished).toBe(false);
    events.complete();
    await promise;
    expect(finished).toBe(true);
  });
  it('checks the installed event order after synchronous renderer/canvas teardown, not just DESTROY notification', async () => {
    const renderer = { game: {} },
      canvas = { parentNode: {} },
      events = { once: (_event, fn) => (events.end = fn) },
      instance = {
        events,
        renderer,
        canvas,
        destroy: () => {
          events.end();
          renderer.game = null;
          canvas.parentNode = null;
        },
      };
    await expect(worldStreamingDestroyRenderer(instance)).resolves.toBeUndefined();
    const early = {
      events: { once: (_event, fn) => (early.end = fn) },
      renderer: { game: {} },
      destroy: () => early.end(),
    };
    await expect(worldStreamingDestroyRenderer(early)).rejects.toThrow('teardown did not finish');
  });
  it('fails closed at the finite actual DESTROY deadline instead of constructing a replacement', async () => {
    const events = { once: vi.fn(), off: vi.fn() },
      instance = { events, destroy: vi.fn() };
    await expect(worldStreamingDestroyRenderer(instance, { timeoutMs: 2 })).rejects.toThrow(
      'fresh document'
    );
    expect(events.off).toHaveBeenCalledOnce();
    expect(instance.destroy).toHaveBeenCalledWith(true, false);
  });
  it('UI observer errors cannot prevent an owned game being disposed', async () => {
    const dispose = vi.fn(async () => {}),
      life = createWorldStreamingLifecycle({
        target: new EventTarget(),
        createGame: () => ({}),
        disposeGame: dispose,
        stopMedia: () => {},
        onGame: () => {
          throw Error('fixture UI');
        },
        onFailure: () => {
          throw Error('fixture failed observer');
        },
      });
    await pause();
    await life.dispose();
    expect(dispose).toHaveBeenCalledOnce();
  });
  it('sets actual host registry only through installed preBoot config without another engine', () => {
    const earlier = vi.fn(),
      host = {},
      registry = { set: vi.fn() },
      config = worldStreamingGameConfig({ callbacks: { preBoot: earlier } }, host),
      game = { registry };
    config.callbacks.preBoot(game);
    expect(earlier).toHaveBeenCalledWith(game);
    expect(registry.set).toHaveBeenCalledWith('worldStreamingOpeningHost', host);
  });
});
