// Explicit source fixtures. No real player/save predecessor, renderer or browser acceptance.
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { worldStreamingLegacyTransition } from './worldStreamingLegacyScene.js';
import { createWorldStreamingLegacyHost } from './worldStreamingLegacyHost.js';
import { worldStreamingOpeningCommit } from './worldStreamingOpening.js';
beforeEach(() => vi.useRealTimers());
afterEach(() => vi.useRealTimers());
function fixture() {
  let generation = 0,
    context = 'fixture-reader',
    allowed = true,
    invalid = false,
    badRollback = false;
  const player = { x: 1, y: 2, body: {} },
    asset = { key: 'ground', width: 16, height: 16 },
    texture = {
      key: 'ground',
      source: [{ width: 16, height: 16 }],
      frames: { __BASE: { width: 16, height: 16 } },
    };
  const textures = { exists: (key) => key === 'ground', get: () => texture },
    receipt = (map) => ({
      map,
      assets: [asset],
      keys: ['ground'],
      nativePeopleAtlas: { rows: [] },
      addedKeys: [],
      loaderComplete: true,
      nativeTexturesReady: true,
    });
  const pins = new Map(),
    scene = {
      currentZone: 'one',
      currentMapW: 4,
      currentMapH: 4,
      frozen: false,
      children: { list: [] },
      textures,
      playerController: { getPlayer: () => player },
      loadZonePrepared(id, x, y) {
        if (id === 'one' && badRollback) throw Error('fixture recovery failed');
        scene.currentZone = id;
        player.x = x;
        player.y = y;
        scene.currentMapW = invalid && id === 'two' ? 0 : 4;
      },
    };
  const host = {
    current: { pin: Symbol('prior'), receipt: receipt('one') },
    canEnter: () => allowed,
    context: () => context,
    generation: () => generation,
    avatar: () => ({}),
    selectManifest: vi.fn(async () => ({})),
    prepare: vi.fn(async () => receipt('two')),
    prepareTiled: vi.fn(),
    commit: vi.fn(),
    cache: {
      pin: (t, k) => pins.set(t, k),
      unpin: (t) => pins.delete(t),
      trim: vi.fn(),
      rollback: vi.fn(),
    },
  };
  pins.set(host.current.pin, ['ground']);
  return {
    scene,
    host,
    pins,
    player,
    setInvalid: (v) => (invalid = v),
    setBadRollback: (v) => (badRollback = v),
    setAccess: (v) => (allowed = v),
    setContext: (v) => (context = v),
    cancel: () => generation++,
  };
}
describe('WorldStreaming actual legacy transition interfaces', () => {
  it('requires actual injected legacy host functions, no default access or whole catalogue fallback', () => {
    expect(() => createWorldStreamingLegacyHost({})).toThrow('canEnter');
  });
  it('rejects absent access or overlapping travel before selecting/requesting or changing pose', async () => {
    const e = fixture();
    e.setAccess(false);
    await expect(worldStreamingLegacyTransition(e.scene, e.host, 'two', 3, 4)).rejects.toThrow(
      'not ready'
    );
    expect(e.host.selectManifest).not.toHaveBeenCalled();
    e.setAccess(true);
    e.scene.worldStreamingBusy = true;
    await expect(worldStreamingLegacyTransition(e.scene, e.host, 'two', 3, 4)).rejects.toThrow(
      'not ready'
    );
  });
  it('invalidates a late manifest after cancellation before bytes or native output', async () => {
    const e = fixture();
    let release;
    e.host.selectManifest.mockImplementation(() => new Promise((r) => (release = r)));
    const job = worldStreamingLegacyTransition(e.scene, e.host, 'two', 3, 4),
      rejected = expect(job).rejects.toThrow('changed');
    e.cancel();
    release({});
    await rejected;
    expect(e.host.prepare).not.toHaveBeenCalled();
    expect(e.scene.currentZone).toBe('one');
    expect(e.player).toMatchObject({ x: 1, y: 2 });
  });
  it('retains the separately pinned old native place on failed target validation', async () => {
    const e = fixture();
    e.setInvalid(true);
    await expect(worldStreamingLegacyTransition(e.scene, e.host, 'two', 3, 4)).rejects.toThrow(
      'usable'
    );
    expect(e.scene.currentZone).toBe('one');
    expect(e.host.commit).not.toHaveBeenCalled();
    expect(e.pins.size).toBe(1);
    expect(e.scene.frozen).toBe(false);
  });
  it('leaves a failed native recovery frozen while releasing the travel lock', async () => {
    const e = fixture();
    e.setInvalid(true);
    e.setBadRollback(true);
    await expect(worldStreamingLegacyTransition(e.scene, e.host, 'two', 3, 4)).rejects.toThrow(
      'recovery'
    );
    expect(e.scene.frozen).toBe(true);
    expect(e.scene.worldStreamingBusy).toBe(false);
    expect(e.pins.size).toBe(1);
    await expect(worldStreamingLegacyTransition(e.scene, e.host, 'three', 3, 4)).rejects.toThrow(
      'not ready'
    );
  });
  it('acknowledges one native-valid outcome and keeps it through a texture trim error', async () => {
    const e = fixture();
    e.host.cache.trim.mockImplementation(() => {
      throw Error('fixture cleanup');
    });
    await worldStreamingLegacyTransition(e.scene, e.host, 'two', 3, 4);
    expect(e.host.commit).toHaveBeenCalledOnce();
    expect(e.host.current.receipt.map).toBe('two');
    expect(e.pins.size).toBe(1);
    expect(e.scene.worldStreamingCleanupError.message).toBe('fixture cleanup');
  });
  it('a readiness observer failure cannot roll back the already acknowledged original save effects', () => {
    const effect = vi.fn(),
      scene = {
        map: { id: 'fixture' },
        worldStreamingDeferredEffects: [effect],
        savePosition: vi.fn(),
      };
    worldStreamingOpeningCommit(
      scene,
      { map: 'fixture', position: { x: 1, y: 2 }, name: 'fixture' },
      () => {
        throw Error('fixture observer');
      }
    );
    expect(effect).toHaveBeenCalledOnce();
    expect(scene.savePosition).toHaveBeenCalledOnce();
    expect(scene.worldStreamingReadyObserverError.message).toBe('fixture observer');
  });
});
