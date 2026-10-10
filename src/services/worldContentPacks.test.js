import { worldContentPacksLegacyFetch } from './worldContentPacksLegacy.js';
import { buildBackup, readBackup } from './saveManager.js';
import { freshOasisJourney } from '../data/oasis/journey.js';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { IDBFactory } from 'fake-indexeddb';
import { webcrypto } from 'node:crypto';
import {
  worldContentPacksSHA as sha,
  worldContentPacksStableJSON,
  worldContentPacksVerifyManifest,
  worldContentPacksPath,
} from './worldContentPacksManifest.js';
import { worldContentPacksStorage } from './worldContentPacksStorage.js';
import {
  createWorldContentPacksDownload,
  worldContentPacksResponse,
} from './worldContentPacksDownload.js';
import {
  worldContentPacksFresh,
  worldContentPacksCommit,
  worldContentPacksPrune,
  worldContentPacksValidateState,
} from './worldContentPacksState.js';
import {
  createWorldContentPacksLoader,
  createWorldContentPacksAudio,
} from './worldContentPacksLoader.js';
import { createWorldContentPacksSceneGate } from './worldContentPacksSceneGate.js';
import { createWorldContentPacksShell } from './worldContentPacksShell.js';
import {
  worldContentPacksOfflineSaves,
  worldContentPacksFetchHandler,
} from './worldContentPacksOffline.js';
Object.defineProperty(globalThis, 'crypto', { value: webcrypto, configurable: true });
const bytes = (t) => new TextEncoder().encode(t).buffer,
  cohort = 'a'.repeat(64),
  locks = { request: async (_name, _opts, fn) => fn() },
  base = 'https://example.invalid/gogo-arabic/';
async function pack(label = 'first') {
  const data = {
      people: bytes('people' + label),
      ground: bytes('ground' + label),
      voice: bytes('voice' + label),
    },
    assets = [];
  for (const [name, b] of Object.entries(data))
    assets.push({
      path: 'assets/opening/' + name + (name === 'voice' ? '.wav' : '.png'),
      sha256: await sha(b),
      bytes: b.byteLength,
      kind: name === 'voice' ? 'audio' : 'image',
      ...(name === 'voice'
        ? {}
        : {
            key: name === 'people' ? 'opening:people' : 'opening:ground:quay',
            width: name === 'people' ? 256 : 32,
            height: 24,
            ...(name === 'people' ? { frameWidth: 16, frameHeight: 24 } : {}),
            maps: ['*'],
          }),
    });
  const body = {
    schema: 1,
    id: 'coastal_port:arrival:reader',
    world: 'coastal_port',
    district: 'coastal_port:arrival',
    sourceCohort: cohort,
    maps: ['quay'],
    assets,
    models: [
      {
        id: 'model',
        ar: 'قَرَأَ',
        en: 'read',
        source: 'authored-test-source-fixture',
        path: assets[2].path,
        sha256: assets[2].sha256,
      },
    ],
    bytes: assets.reduce((n, a) => n + a.bytes, 0),
    nativePeopleAtlas: {
      frameWidth: 16,
      frameHeight: 24,
      columns: 16,
      rows: ['source-fixture-cast'],
    },
  };
  return {
    manifest: {
      ...body,
      version: await sha(new TextEncoder().encode(worldContentPacksStableJSON(body))),
    },
    data,
  };
}
function service(storage, p, extra = {}) {
  const fetched = [];
  return {
    fetched,
    controller: createWorldContentPacksDownload({
      storage,
      baseURL: base,
      locks,
      fetch: async (url, opts) => {
        fetched.push({ url, opts });
        const key = url.split('/').at(-1).split('.')[0];
        return new Response(p.data[key]);
      },
      ...extra,
    }),
  };
}
let storage;
beforeEach(() => {
  vi.useRealTimers();
  storage = worldContentPacksStorage(new IDBFactory());
});
describe('WorldContentPacks source/cache preparation, no browser or hardware acceptance', () => {
  it('checks manifest fingerprint, path scope and native frames', async () => {
    const p = await pack();
    await expect(worldContentPacksVerifyManifest(p.manifest, p.manifest.version)).resolves.toEqual(
      p.manifest
    );
    await expect(
      worldContentPacksVerifyManifest(
        { ...p.manifest, models: [{ ...p.manifest.models[0], ar: 'changed' }] },
        p.manifest.version
      )
    ).rejects.toThrow('version');
    for (const path of [
      '../api/user',
      'assets/../auth.wav',
      'assets/%2e%2e/a.png',
      'https://a/a.png',
      'assets/a.png?q=1',
    ])
      expect(() => worldContentPacksPath(path)).toThrow();
  });
  it('commits exact blobs and serves only complete same-source packs', async () => {
    const p = await pack(),
      s = service(storage, p);
    await s.controller.run(p.manifest);
    expect(s.fetched).toHaveLength(3);
    expect(s.fetched.every((r) => r.opts.credentials === 'omit')).toBe(true);
    const result = await worldContentPacksResponse(storage, p.manifest.assets[2].path, {
      version: p.manifest.version,
      sourceCohort: cohort,
    });
    expect(await result.arrayBuffer()).toEqual(p.data.voice);
    expect(
      await worldContentPacksResponse(storage, p.manifest.assets[2].path, {
        version: p.manifest.version,
        sourceCohort: 'b'.repeat(64),
      })
    ).toBeNull();
  });
  it('retains active edition after hash failure and resumes only missing verified bytes', async () => {
    const first = await pack(),
      second = await pack('second');
    await service(storage, first).controller.run(first.manifest);
    let calls = 0;
    const failing = service(storage, second, {
      fetch: async (url) => {
        calls++;
        const key = url.split('/').at(-1).split('.')[0];
        return new Response(key === 'ground' ? bytes('wrong') : second.data[key]);
      },
    });
    await expect(failing.controller.run(second.manifest)).rejects.toThrow();
    let state = await storage.read();
    expect(state.packs[first.manifest.id].active.version).toBe(first.manifest.version);
    expect(state.packs[first.manifest.id].pending.received).toHaveLength(1);
    const retry = service(storage, second);
    await retry.controller.resume(second.manifest.id);
    expect(retry.fetched).toHaveLength(2);
    expect((await storage.read()).packs[first.manifest.id].active.version).toBe(
      second.manifest.version
    );
    expect((await storage.read()).packs[first.manifest.id].previous.version).toBe(
      first.manifest.version
    );
    const prior = await worldContentPacksResponse(storage, first.manifest.assets[0].path, {
      version: first.manifest.version,
      sourceCohort: cohort,
    });
    expect(await prior.arrayBuffer()).toEqual(first.data.people);
  });
  it('rejects version replacement, cancels pending without altering active and prunes only unreferenced own blobs', async () => {
    const p = await pack(),
      q = await pack('q'),
      r = await pack('r');
    await service(storage, p).controller.run(p.manifest);
    const s = service(storage, q, {
      fetch: async () => {
        throw Error('Offline source fixture');
      },
    });
    await expect(s.controller.run(q.manifest)).rejects.toThrow();
    await expect(service(storage, r).controller.run(r.manifest)).rejects.toThrow('unfinished');
    await s.controller.cancel(p.manifest.id);
    const state = await storage.read();
    expect(state.packs[p.manifest.id].active.version).toBe(p.manifest.version);
    expect(state.packs[p.manifest.id].pending).toBeNull();
    expect(worldContentPacksPrune(state).remove).toEqual([]);
  });
  it('keeps atomic state and blob storage unchanged on transaction failure', async () => {
    const before = await storage.read();
    await expect(
      storage.atomic((s) => ({ state: s, put: [{ sha256: 'a'.repeat(64), bytes: bytes('bad') }] }))
    ).rejects.toThrow();
    expect(await storage.read()).toEqual(before);
    expect(await storage.bytes('a'.repeat(64))).toBeUndefined();
    expect(() =>
      worldContentPacksCommit(worldContentPacksFresh(), 'missing', 'a'.repeat(64))
    ).toThrow();
  });
  it('pauses after one persisted file and resumes without discarding the earlier active pack', async () => {
    const p = await pack();
    let controller;
    controller = service(storage, p, {
      onChange: (s) => {
        if (s.packs[p.manifest.id]?.pending?.received.length === 1)
          controller.controller.pause(p.manifest.id);
      },
    });
    await expect(controller.controller.run(p.manifest)).rejects.toMatchObject({
      name: 'AbortError',
    });
    expect((await storage.read()).packs[p.manifest.id].pending.phase).toBe('paused');
    const resumed = service(storage, p);
    await resumed.controller.resume(p.manifest.id);
    expect(resumed.fetched).toHaveLength(2);
  });
  it('rejects missing cross-document coordination without network or save changes', async () => {
    const p = await pack(),
      before = await storage.read(),
      s = service(storage, p, { locks: null });
    await expect(s.controller.run(p.manifest)).rejects.toThrow('coordinate');
    expect(s.fetched).toHaveLength(0);
    expect(await storage.read()).toEqual(before);
  });
  it('aborts an actual IndexedDB transaction after a queued blob write without partial metadata', async () => {
    const hash = 'd'.repeat(64),
      b = bytes('queued');
    await expect(
      storage.atomic((s) => {
        s.assets[hash] = { bytes: b.byteLength };
        return {
          state: s,
          put: [
            { sha256: hash, bytes: b },
            { sha256: 'e'.repeat(64), bytes: b },
          ],
        };
      })
    ).rejects.toThrow();
    expect(await storage.bytes(hash)).toBeUndefined();
    expect(await storage.read()).toEqual(worldContentPacksFresh());
  });
  it('serializes concurrent metadata transactions without losing another pack state', async () => {
    await Promise.all(
      Array.from({ length: 4 }, () =>
        storage.atomic((s) => {
          s.revision++;
          return { state: s };
        })
      )
    );
    expect((await storage.read()).revision).toBe(4);
  });
  it('bounds storage and rejects forged metadata', () => {
    const s = worldContentPacksFresh();
    s.assets['c'.repeat(64)] = { bytes: 17 * 1024 * 1024 };
    expect(() => worldContentPacksValidateState(s)).toThrow();
    const total = worldContentPacksFresh();
    for (let i = 0; i < 15; i++)
      total.assets[String(i).padStart(64, '0')] = { bytes: 13 * 1024 * 1024 };
    expect(() => worldContentPacksValidateState(total)).toThrow('limit');
  });
  it('loads required native textures only and preserves exact full cast frames', async () => {
    const p = await pack();
    await service(storage, p).controller.run(p.manifest);
    const added = [],
      removed = [],
      textures = {
        exists: () => false,
        addImage: (key, image) => {
          added.push({ key, image });
          return {};
        },
        addSpriteSheet: (key, image, frames) => {
          added.push({ key, image, frames });
          return {};
        },
        remove: (key) => removed.push(key),
      },
      loader = createWorldContentPacksLoader({
        textures,
        storage,
        sourceCohort: cohort,
        decodeImage: async (_bytes, a) => ({ width: a.width, height: a.height }),
      });
    const receipt = await loader.prepare(p.manifest, { mapId: 'quay' });
    expect(added).toHaveLength(2);
    expect(added[0].frames).toEqual({ frameWidth: 16, frameHeight: 24 });
    expect(receipt.actualNativeRows).toEqual(['source-fixture-cast']);
    loader.pin(['opening:people']);
    loader.releaseExcept([]);
    expect(removed).toEqual(['opening:ground:quay']);
    await expect(loader.prepare(p.manifest, { mapId: 'unknown' })).rejects.toThrow();
  });
  it('rolls back newly registered pictures if Phaser adapter registration fails', async () => {
    const p = await pack();
    await service(storage, p).controller.run(p.manifest);
    const removed = [],
      loader = createWorldContentPacksLoader({
        storage,
        sourceCohort: cohort,
        textures: {
          exists: () => false,
          addSpriteSheet: () => ({}),
          addImage: () => null,
          remove: (k) => removed.push(k),
        },
        decodeImage: async (_b, a) => ({ width: a.width, height: a.height }),
      });
    await expect(loader.prepare(p.manifest, { mapId: 'quay' })).rejects.toThrow('registration');
    expect(removed).toEqual(['opening:people']);
  });
  it('does not move scene/save when picture preparation or normal access fails', async () => {
    let enters = 0;
    const scene = {
        map: { id: 'earlier' },
        walker: { position: { x: 4, y: 5 } },
        frozen: false,
        enter: () => enters++,
      },
      gate = createWorldContentPacksSceneGate({
        loader: {
          prepare: async () => {
            throw Error('missing');
          },
          cancel: () => {},
        },
        selectManifest: async () => ({}),
        canEnter: () => true,
        requiredSelection: () => ({}),
      });
    await expect(gate.enter(scene, 'quay', { x: 1, y: 2 })).rejects.toThrow();
    expect(enters).toBe(0);
    expect(scene.frozen).toBe(false);
    expect(scene.walker.position).toEqual({ x: 4, y: 5 });
  });
  it('source shell cache keeps earlier complete shell after interruption and never owns unrelated cache', async () => {
    const maps = new Map(),
      caches = {
        keys: async () => ['gogo-save-unrelated', ...maps.keys()],
        open: async (name) => {
          if (!maps.has(name)) maps.set(name, new Map());
          const data = maps.get(name);
          return { match: async (u) => data.get(u)?.clone(), put: async (u, r) => data.set(u, r) };
        },
        delete: async (name) => maps.delete(name),
      },
      b = bytes('shell-fixture'),
      files = [{ path: 'index.html', bytes: b.byteLength, sha256: await sha(b) }],
      m = {
        version: await sha(new TextEncoder().encode(worldContentPacksStableJSON(files))),
        files,
      },
      shell = createWorldContentPacksShell({
        caches,
        baseURL: base,
        fetch: async () => new Response(b),
      });
    await shell.install(m);
    expect(await (await shell.response(base + 'index.html', m)).text()).toBe('shell-fixture');
    const n = { files: [{ ...files[0], sha256: 'd'.repeat(64) }] };
    n.version = await sha(new TextEncoder().encode(worldContentPacksStableJSON(n.files)));
    const failing = createWorldContentPacksShell({
      caches,
      baseURL: base,
      fetch: async () => {
        throw Error('Offline');
      },
    });
    await expect(failing.install(n, { currentVersion: m.version })).rejects.toThrow();
    expect(await (await shell.response(base + 'index.html', m)).text()).toBe('shell-fixture');
  });
  it('preserves actual saveManager backup bytes and validates them without any account', async () => {
    const fixture = { oasisJourney: freshOasisJourney() },
      original = buildBackup(fixture);
    let restored;
    const saves = worldContentPacksOfflineSaves({
      buildBackup: () => original,
      readBackup,
      applySave: async (body) => {
        restored = body;
      },
    });
    expect(saves.export(fixture)).toBe(original);
    await saves.import(original);
    expect(restored.data.oasisJourney).toEqual(fixture.oasisJourney);
  });
  it('native audio service resolves only its model end handler, rejects error and cancels stale plays', async () => {
    const p = await pack();
    await service(storage, p).controller.run(p.manifest);
    const oldCreate = URL.createObjectURL,
      oldRevoke = URL.revokeObjectURL;
    URL.createObjectURL = () => 'blob:source-fixture';
    URL.revokeObjectURL = () => {};
    let audio;
    const player = createWorldContentPacksAudio({
      storage,
      sourceCohort: cohort,
      createAudio: () => {
        audio = { play: () => Promise.resolve(), pause: () => {}, onended: null, onerror: null };
        return audio;
      },
    });
    try {
      const promise = player.play(p.manifest, 'model');
      await vi.waitFor(() => expect(audio?.onended).toBeTypeOf('function'));
      let ended = false;
      promise.then(() => (ended = true));
      await Promise.resolve();
      expect(ended).toBe(false);
      audio.onended();
      await promise;
      expect(ended).toBe(true);
      const failed = player.play(p.manifest, 'model');
      const rejected = expect(failed).rejects.toThrow('could not play');
      await vi.waitFor(() => expect(audio?.onerror).toBeTypeOf('function'));
      audio.onerror();
      await rejected;
      const stopped = player.play(p.manifest, 'model');
      const cancelled = expect(stopped).rejects.toThrow('stopped');
      await vi.waitFor(() => expect(audio?.onended).toBeTypeOf('function'));
      player.stop();
      await cancelled;
    } finally {
      URL.createObjectURL = oldCreate;
      URL.revokeObjectURL = oldRevoke;
    }
  });
  it('adopts only exact legacy file bytes without removing an earlier cache or requesting an account', async () => {
    const p = await pack(),
      voice = p.manifest.assets.find((a) => a.kind === 'audio');
    let networks = 0;
    const fetched = worldContentPacksLegacyFetch({
      manifest: p.manifest,
      baseURL: base,
      cacheNames: ['gogo-arabic-old-static'],
      caches: { open: async () => ({ match: async () => new Response(p.data.voice) }) },
      network: async () => {
        networks++;
        return new Response('network');
      },
    });
    expect(await (await fetched(base + voice.path, {})).arrayBuffer()).toEqual(p.data.voice);
    expect(networks).toBe(0);
    await expect(fetched(base + 'api/me', {})).rejects.toThrow('outside');
  });
  it('uses account-free public save callbacks and keeps auth/API out of offline content', async () => {
    let restored;
    const saves = worldContentPacksOfflineSaves({
      buildBackup: (s) => ({ format: 'source-fixture', data: s }),
      readBackup: (t) => JSON.parse(t).data,
      applySave: async (s) => {
        restored = s;
      },
    });
    await saves.import(saves.export({ pages: ['earlier'], words: { kept: true } }));
    expect(restored.pages).toEqual(['earlier']);
    let cacheReads = 0;
    const fetcher = worldContentPacksFetchHandler({
      baseURL: base,
      shell: {
        response: () => {
          cacheReads++;
        },
      },
      shellManifest: {},
      contentResponse: () => {
        cacheReads++;
      },
      resolveSelection: () => null,
      network: async () => new Response('network'),
    });
    expect(await (await fetcher(new Request(base + 'api/me'))).text()).toBe('network');
    expect(cacheReads).toBe(0);
    expect((await fetcher(new Request(base + 'assets/opening/absent.png'))).status).toBe(503);
  });
});
