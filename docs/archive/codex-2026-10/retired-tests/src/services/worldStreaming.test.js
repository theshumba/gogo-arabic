// Source-only fixture bytes/events. Installed Phaser loader/texture classes run, no actual image/browser/renderer acceptance.
import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest';
import { createRequire } from 'node:module';
import { webcrypto } from 'node:crypto';
import { createWorldStreamingCache } from './worldStreamingCache.js';
import { createWorldStreamingPhaserLoader } from './worldStreamingPhaserLoader.js';
import { createWorldStreamingBytes } from './worldStreamingBytes.js';
import { worldStreamingNativeTextures } from './worldStreamingNative.js';
import { worldContentPacksSHA, worldContentPacksStableJSON } from './worldContentPacksManifest.js';
import { worldStreamingGuardFile } from './worldStreamingAbort.js';
import { createWorldStreamingHostBindings } from './worldStreamingHost.js';
const require = createRequire(import.meta.url),
  LoaderPlugin = require('phaser/src/loader/LoaderPlugin.js'),
  File = require('phaser/src/loader/File.js'),
  Texture = require('phaser/src/textures/Texture.js'),
  parseImage = require('phaser/src/textures/parsers/Image.js'),
  parseSheet = require('phaser/src/textures/parsers/SpriteSheet.js'),
  EventEmitter = require('eventemitter3');
Object.defineProperty(globalThis, 'crypto', { value: webcrypto, configurable: true });
const cohort = 'a'.repeat(64),
  bytes = (s) => new TextEncoder().encode(s).buffer;
async function fixture() {
  const assets = [];
  const data = {};
  for (const [key, width, height, frameWidth, frameHeight] of [
    ['opening:people', 256, 24, 16, 24],
    ['opening:ground:one', 32, 24],
  ]) {
    const b = bytes(key);
    data[key] = b;
    assets.push({
      key,
      path: 'assets/opening/' + key.split(':').slice(1).join('-') + '.png',
      bytes: b.byteLength,
      sha256: await worldContentPacksSHA(b),
      kind: 'image',
      width,
      height,
      ...(frameWidth ? { frameWidth, frameHeight } : {}),
      maps: ['*'],
    });
  }
  const body = {
    schema: 1,
    id: 'test:district',
    world: 'test',
    district: 'test:district',
    sourceCohort: cohort,
    maps: ['one'],
    assets,
    models: [],
    bytes: assets.reduce((n, a) => n + a.bytes, 0),
    nativePeopleAtlas: {
      frameWidth: 16,
      frameHeight: 24,
      columns: 16,
      rows: ['source-fixture-only'],
    },
  };
  return {
    manifest: {
      ...body,
      version: await worldContentPacksSHA(bytes(worldContentPacksStableJSON(body))),
    },
    data,
  };
}
function engine(p, { fail = null, manual = false, omit = false, wrong = false } = {}) {
  const map = new Map(),
    removed = [],
    callbacks = [],
    files = [];
  const manager = {
    game: { renderer: null, config: { antialias: false } },
    exists: (key) => map.has(key),
    get: (key) => map.get(key),
    remove(key) {
      removed.push(key);
      map.get(key)?.destroy();
      map.delete(key);
    },
    removeKey: (key) => map.delete(key),
    list: map,
  };
  const scene = {
    textures: manager,
    sys: {
      game: {
        config: {
          loaderMaxParallelDownloads: 32,
          loaderLocalScheme: ['file://'],
          loaderImageLoadType: 'XHR',
        },
        scene: {},
      },
      settings: { loader: {} },
      cache: {},
      textures: manager,
      events: new EventEmitter(),
    },
  };
  scene.load = new LoaderPlugin(scene);
  // Exact installed File processing pipeline, with authored source-fixture transport and image dimensions only.
  class FixtureImage extends File {
    constructor(a) {
      super(scene.load, {
        key: a.key,
        url: 'blob:source-fixture',
        type: a.frameWidth ? 'spritesheet' : 'image',
      });
      this.asset = a;
      files.push(this);
    }
    load() {
      const done = () => this.loader.nextFile(this, this.asset.key !== fail);
      callbacks.push(done);
      if (!manual) queueMicrotask(done);
    }
    addToCache() {
      if (omit) return;
      const a = this.asset,
        t = new Texture(manager, a.key, { width: wrong ? a.width + 1 : a.width, height: a.height });
      parseImage(t, 0);
      if (a.frameWidth)
        parseSheet(t, 0, 0, 0, a.width, a.height, {
          frameWidth: a.frameWidth,
          frameHeight: a.frameHeight,
        });
      map.set(a.key, t);
    }
  }
  scene.load.image = (key) =>
    scene.load.addFile(new FixtureImage(p.manifest.assets.find((a) => a.key === key)));
  scene.load.spritesheet = scene.load.image;
  const revoked = [],
    urls = {
      createObjectURL: () => `blob:fixture-${revoked.length}`,
      revokeObjectURL: (url) => revoked.push(url),
    },
    cache = createWorldStreamingCache({ textures: manager });
  const loader = createWorldStreamingPhaserLoader({
    scene,
    cache,
    sourceCohort: cohort,
    readBytes: async (a) => p.data[a.key],
    objectURLs: urls,
  });
  return { scene, cache, loader, removed, map, callbacks, revoked, files, urls };
}
beforeEach(() => vi.useRealTimers());
afterEach(() => vi.useRealTimers());
describe('WorldStreaming actual installed loader/texture classes with explicit fixture transport', () => {
  it('waits for actual LoaderPlugin COMPLETE and all file completions/native frames', async () => {
    const p = await fixture(),
      e = engine(p, { manual: true });
    let ended = false;
    const promise = e.loader.prepare(p.manifest, { mapId: 'one' }).then((r) => {
      ended = true;
      return r;
    });
    await vi.waitFor(() => expect(e.callbacks).toHaveLength(2));
    expect(ended).toBe(false);
    e.callbacks[0]();
    await Promise.resolve();
    expect(ended).toBe(false);
    e.callbacks[1]();
    const receipt = await promise;
    expect(receipt.loaderComplete).toBe(true);
    expect(e.scene.load.totalComplete).toBe(2);
    expect(e.scene.load.totalFailed).toBe(0);
    expect(e.map.get('opening:people').frames[15].cutHeight).toBe(24);
    expect(e.revoked).toHaveLength(2);
    const again = await e.loader.prepare(p.manifest, { mapId: 'one' });
    expect(again.addedKeys).toEqual([]);
    expect(e.scene.load.totalComplete).toBe(0);
    expect(again.loaderComplete).toBe(true);
  });
  it.each([{ fail: 'opening:ground:one' }, { omit: true }, { wrong: true }])(
    'does not treat complete/error/fallback/dimensions as native readiness: %j',
    async (options) => {
      const p = await fixture(),
        e = engine(p, options);
      await expect(e.loader.prepare(p.manifest, { mapId: 'one' })).rejects.toThrow();
      expect(e.cache.inspect().entries).toBe(0);
      expect(e.map.size).toBe(0);
      expect(e.revoked).toHaveLength(2);
    }
  );
  it('rejects a missing actual native frame even when the texture exists', async () => {
    const p = await fixture(),
      e = engine(p);
    const r = await e.loader.prepare(p.manifest, { mapId: 'one' });
    delete e.map.get('opening:people').frames['15'];
    expect(() => worldStreamingNativeTextures(e.scene.textures, r)).toThrow('frame');
  });
  it('aborts owned files and ignores late add/cache/process callbacks before reset', async () => {
    const p = await fixture(),
      e = engine(p, { manual: true }),
      c = new AbortController();
    const job = e.loader.prepare(p.manifest, { mapId: 'one' }, { signal: c.signal });
    const rejected = expect(job).rejects.toMatchObject({ name: 'AbortError' });
    await vi.waitFor(() => expect(e.files).toHaveLength(2));
    c.abort();
    await rejected;
    for (const file of e.files) {
      file.addToCache();
      file.onProcessComplete();
    }
    for (const callback of e.callbacks) callback();
    expect(e.map.size).toBe(0);
    expect(e.revoked).toHaveLength(2);
    expect(e.scene.load.isReady()).toBe(true);
  });
  it('bounds a stalled verified read and allows a fresh transaction afterward', async () => {
    const p = await fixture(),
      e = engine(p);
    const blocked = createWorldStreamingPhaserLoader({
      scene: e.scene,
      cache: e.cache,
      sourceCohort: cohort,
      readBytes: () => new Promise(() => {}),
      objectURLs: e.urls,
      limits: { ...e.cache.limits, timeoutMs: 10 },
    });
    await expect(blocked.prepare(p.manifest, { mapId: 'one' })).rejects.toMatchObject({
      name: 'AbortError',
    });
    expect(e.revoked).toHaveLength(0);
    await expect(e.loader.prepare(p.manifest, { mapId: 'one' })).resolves.toHaveProperty(
      'nativeTexturesReady',
      true
    );
  });
  it('does not reset or use a foreign busy/queued/prefixed loader', async () => {
    const p = await fixture(),
      e = engine(p);
    e.scene.load.prefix = 'foreign:';
    const reset = vi.spyOn(e.scene.load, 'reset');
    await expect(e.loader.prepare(p.manifest, { mapId: 'one' })).rejects.toThrow('owned');
    expect(reset).not.toHaveBeenCalled();
  });
  it('rejects tampered/cohort media before textures or network', async () => {
    const p = await fixture(),
      e = engine(p);
    await expect(
      e.loader.prepare({ ...p.manifest, sourceCohort: 'b'.repeat(64) }, { mapId: 'one' })
    ).rejects.toThrow();
    expect(e.map.size).toBe(0);
    expect(e.revoked).toHaveLength(0);
  });
  it('preserves pinned old and foreign textures during rollback and eviction', async () => {
    const p = await fixture(),
      e = engine(p),
      r = await e.loader.prepare(p.manifest, { mapId: 'one' }),
      token = Symbol();
    e.cache.pin(token, r.keys);
    e.map.set('foreign', { destroy: vi.fn() });
    e.cache.trim([]);
    expect(e.map.has('opening:people')).toBe(true);
    expect(e.map.has('foreign')).toBe(true);
    expect(() => e.cache.clear()).toThrow('pinned');
    e.cache.unpin(token);
    e.cache.clear();
    expect([...e.map.keys()]).toEqual(['foreign']);
  });
  it('rejects changed or unverified texture bindings and over-budget places without touching pins', async () => {
    const p = await fixture(),
      e = engine(p),
      r = await e.loader.prepare(p.manifest, { mapId: 'one' });
    e.cache.pin(Symbol(), r.keys);
    expect(() => e.cache.reserve([{ ...p.manifest.assets[0], sha256: 'c'.repeat(64) }])).toThrow(
      'Changed'
    );
    const small = createWorldStreamingCache({
      textures: e.scene.textures,
      limits: { ...e.cache.limits, residentBytes: 1 },
    });
    expect(() => small.reserve(p.manifest.assets)).toThrow('Foreign');
    expect(e.removed).toHaveLength(0);
  });
});
describe('WorldStreaming transient verified bytes, existing store only', () => {
  it('reads bounded same-origin bytes/hash and does not touch account or saves', async () => {
    const p = await fixture(),
      a = p.manifest.assets[0],
      network = vi.fn(async () => new Response(p.data[a.key]));
    const read = createWorldStreamingBytes({
      baseURL: 'https://example.invalid/gogo/',
      network,
      sourceCohort: cohort,
    });
    expect(await read(a, { manifest: p.manifest })).toEqual(p.data[a.key]);
    expect(network.mock.calls[0][1].credentials).toBe('omit');
    expect(network.mock.calls[0][1].redirect).toBe('error');
  });
  it('rejects absent/corrupt offline active media without network', async () => {
    const p = await fixture(),
      network = vi.fn(),
      storage = { read: async () => ({ packs: {} }), bytes: vi.fn() };
    const read = createWorldStreamingBytes({
      baseURL: 'https://example.invalid/',
      network,
      storage,
      offline: true,
      sourceCohort: cohort,
    });
    await expect(read(p.manifest.assets[0], { manifest: p.manifest })).rejects.toThrow('offline');
    expect(network).not.toHaveBeenCalled();
  });
  it('uses existing complete same-version pack bytes without a new store/network', async () => {
    const p = await fixture(),
      a = p.manifest.assets[0],
      network = vi.fn(),
      storage = {
        read: async () => ({
          packs: { [p.manifest.id]: { active: { version: p.manifest.version } } },
        }),
        bytes: async () => p.data[a.key],
      };
    const read = createWorldStreamingBytes({
      baseURL: 'https://example.invalid/',
      network,
      storage,
      offline: true,
      sourceCohort: cohort,
    });
    expect(await read(a, { manifest: p.manifest })).toEqual(p.data[a.key]);
    expect(network).not.toHaveBeenCalled();
  });
  it.each(['oversize', 'hash'])('rejects %s response bytes', async (kind) => {
    const p = await fixture(),
      a = p.manifest.assets[0],
      read = createWorldStreamingBytes({
        baseURL: 'https://example.invalid/',
        network: async () => new Response(bytes(kind === 'oversize' ? 'x'.repeat(200) : 'wrong')),
        sourceCohort: cohort,
      });
    await expect(read(a, { manifest: p.manifest })).rejects.toThrow();
  });
  it('requires the actual host normal/demo selector and source revision, with no default unlocked gate', () => {
    expect(() =>
      createWorldStreamingHostBindings({ store: { getState: () => ({}) }, IS_DEMO: false })
    ).toThrow('missing');
    const state = { opening: { profile: 'beginner' }, retained: { page: 'unchanged' } };
    const before = JSON.stringify(state),
      canEnter = vi.fn(() => false),
      h = createWorldStreamingHostBindings({
        store: { getState: () => state },
        IS_DEMO: false,
        options: {
          canEnter,
          selectManifest: () => {},
          projectionRevision: () => 7,
          sourceCohort: cohort,
          baseURL: 'https://example.invalid/',
        },
      });
    expect(h.canEnter('one')).toBe(false);
    expect(h.context()).toContain('normal');
    expect(JSON.stringify(state)).toBe(before);
  });
});
