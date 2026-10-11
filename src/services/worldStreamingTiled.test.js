// Real installed LoaderPlugin + TilemapJSONFile populated-data processing, explicit fixture JSON and texture presence.
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { createRequire } from 'node:module';
import { webcrypto } from 'node:crypto';
import { createWorldStreamingTiled } from './worldStreamingTiled.js';
import { worldContentPacksSHA } from './worldContentPacksManifest.js';
Object.defineProperty(globalThis, 'crypto', { value: webcrypto, configurable: true });
const require = createRequire(import.meta.url),
  Loader = require('phaser/src/loader/LoaderPlugin.js'),
  BaseCache = require('phaser/src/cache/BaseCache.js'),
  Emitter = require('eventemitter3');
require('phaser/src/loader/filetypes/TilemapJSONFile.js');
beforeEach(() => vi.useRealTimers());
afterEach(() => vi.useRealTimers());
async function setup() {
  const json = {
      width: 2,
      height: 2,
      tilewidth: 16,
      tileheight: 16,
      layers: [],
      tilesets: [{ name: 'verified-ground' }],
    },
    bytes = new TextEncoder().encode(JSON.stringify(json)).buffer,
    asset = {
      kind: 'tilemap',
      key: 'map-fixture',
      path: 'assets/maps/fixture.json',
      bytes: bytes.byteLength,
      sha256: await worldContentPacksSHA(bytes),
    },
    cache = { tilemap: new BaseCache() },
    textures = { exists: (k) => k === 'verified-ground' },
    sys = {
      game: {
        config: { loaderMaxParallelDownloads: 32, loaderLocalScheme: ['file://'] },
        scene: {},
      },
      settings: { loader: {} },
      cache,
      textures,
      events: new Emitter(),
    },
    scene = { sys, cache, textures };
  scene.load = new Loader(scene);
  const service = createWorldStreamingTiled({ scene, readBytes: async () => bytes });
  return { service, scene, json, bytes, asset };
}
describe('WorldStreaming installed Tiled cache contracts, source fixture not player readiness', () => {
  it('uses actual raw JSON file pipeline/complete/cache and never requests an absent map', async () => {
    const e = await setup(),
      receipt = await e.service.prepare(e.asset, {});
    expect(receipt.loaderComplete).toBe(true);
    expect(e.scene.load.totalComplete).toBe(1);
    expect(e.scene.cache.tilemap.get(e.asset.key).data).toEqual(e.json);
    expect(await e.service.prepare(null, {})).toEqual({ procedural: true, tiledReady: false });
  });
  it('rejects an absent tileset before actual native cache readiness', async () => {
    const e = await setup();
    e.scene.textures.exists = () => false;
    await expect(e.service.prepare(e.asset, {})).rejects.toThrow('tileset');
    expect(e.scene.cache.tilemap.has(e.asset.key)).toBe(false);
  });
  it('rejects foreign or changed Tiled bindings while leaving an earlier verified map', async () => {
    const e = await setup();
    await e.service.prepare(e.asset, {});
    await expect(e.service.prepare({ ...e.asset, sha256: 'f'.repeat(64) }, {})).rejects.toThrow(
      'Changed'
    );
    expect(e.scene.cache.tilemap.has(e.asset.key)).toBe(true);
    e.scene.cache.tilemap.add('foreign', { data: {} });
    await expect(e.service.prepare({ ...e.asset, key: 'foreign' }, {})).rejects.toThrow('Foreign');
  });
  it('releases only managed old Tiled cache rows', async () => {
    const e = await setup();
    e.scene.cache.tilemap.add('foreign', { data: {} });
    await e.service.prepare(e.asset, {});
    e.service.releaseExcept([]);
    expect(e.scene.cache.tilemap.has('foreign')).toBe(true);
    expect(e.scene.cache.tilemap.has(e.asset.key)).toBe(false);
  });
});
