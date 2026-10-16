import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import fs from 'node:fs/promises';
import { webcrypto } from 'node:crypto';
import { IDBFactory } from 'fake-indexeddb';
import {
  worldContentPacksSHA,
  worldContentPacksStableJSON,
} from './worldContentPacksManifest.js';
import { worldContentPacksStorage } from './worldContentPacksStorage.js';
import {
  worldContentPacksFresh,
  worldContentPacksBegin,
  worldContentPacksProgress,
  worldContentPacksCommit,
} from './worldContentPacksState.js';
import { createWorldContentPacksAudio } from './worldContentPacksLoader.js';
import { createWorldStreamingIntegrationAudio } from './worldStreamingIntegrationAudio.js';

Object.defineProperty(globalThis, 'crypto', { value: webcrypto, configurable: true });
const sourceRoot = '.local/nativeOfflineIntegration/preparation12/current231/source/public/';
const edition = JSON.parse(
  await fs.readFile(
    '.local/nativeOfflineIntegration/preparation12/reproduction/.local/nativeRuntimeEdition/editions/current231/nativeRuntimeEdition.json',
    'utf8'
  )
);
const base = edition.packs[edition.maps.backlanes.district];
const model = edition.models.mhUnderstood;
const { version: _oldVersion, ...baseBody } = base;
// Controlled complete downloaded-selection fixture, using exact existing images and one familiar WAV.
// This does not assert that a player has installed the pack or learned the model.
const body = {
  ...baseBody,
  assets: [
    ...base.assets,
    { path: model.path, sha256: model.sha256, bytes: model.bytes, kind: 'audio' },
  ],
  models: [model],
  bytes: base.bytes + model.bytes,
};
const manifest = {
  ...body,
  version: await worldContentPacksSHA(new TextEncoder().encode(worldContentPacksStableJSON(body))),
};
const put = [];
let installedState = worldContentPacksBegin(worldContentPacksFresh(), manifest);
for (const asset of manifest.assets) {
  const bytes = await fs.readFile(sourceRoot + asset.path);
  const buffer = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
  expect(buffer.byteLength).toBe(asset.bytes);
  expect(await worldContentPacksSHA(buffer)).toBe(asset.sha256);
  put.push({ sha256: asset.sha256, bytes: buffer });
  installedState = worldContentPacksProgress(
    installedState, manifest.id, manifest.version, asset.path
  );
}
installedState = worldContentPacksCommit(installedState, manifest.id, manifest.version);

describe('Streaming deadline successor with unchanged production source', () => {
  it('retains the shared frozen clock outside the exact legacy deadline case', () => {
    expect(vi.isFakeTimers()).toBe(true);
  });

  describe('actual pack storage and media event bindings, with declared decode transport', () => {
    let storage, packed, player, target, audios, activeURLs, revoked, pauses, originalURL, originalRevoke;
    let signalReady;

    beforeEach(async () => {
      // IndexedDB uses its actual asynchronous transaction scheduler. Only the deadline clock is fake.
      vi.useRealTimers();
      storage = worldContentPacksStorage(new IDBFactory());
      await storage.atomic(() => ({ state: structuredClone(installedState), put }));
      audios = [];
      activeURLs = new Map();
      revoked = [];
      pauses = 0;
      originalURL = URL.createObjectURL;
      originalRevoke = URL.revokeObjectURL;
      URL.createObjectURL = (blob) => {
        expect(blob.size).toBe(35588);
        const url = 'blob:streaming-deadline-' + audios.length;
        activeURLs.set(url, blob);
        return url;
      };
      URL.revokeObjectURL = (url) => {
        activeURLs.delete(url);
        revoked.push(url);
      };
      packed = createWorldContentPacksAudio({
        storage,
        sourceCohort: edition.sourceCohort,
        createAudio(url) {
          const audio = new Audio(url);
          // jsdom cannot decode or play media. Real DOM ended/error dispatch and source handlers stay intact.
          audio.play = () => Promise.resolve();
          audio.pause = () => { pauses++; };
          audios.push(audio);
          signalReady(audio);
          return audio;
        },
      });
      target = new EventTarget();
      target.hidden = false;
      player = createWorldStreamingIntegrationAudio({
        audio: { play: (id) => packed.play(manifest, id), stop: () => packed.stop() },
        models: edition.models,
        timeoutMs: 5,
        target,
      });
      vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'Date'] });
    });

    afterEach(async () => {
      player?.dispose();
      packed?.stop();
      vi.useRealTimers();
      await storage?.close();
      URL.createObjectURL = originalURL;
      URL.revokeObjectURL = originalRevoke;
    });

    function launch() {
      const ready = new Promise((resolve) => { signalReady = resolve; });
      const job = player.play('caUnderstood');
      let settlement = 'pending';
      // Attach both branches immediately so a deliberate rejection never becomes unhandled.
      const observed = job.then(
        () => { settlement = 'ended'; },
        () => { settlement = 'rejected'; }
      );
      return { ready, job, observed, settlement: () => settlement };
    }

    // A timeout that resolves, fires early, leaves the URL alive, or changes installed state is a bug.
    it('rejects precisely at the deadline without model-end success and releases the stored voice URL', async () => {
      const before = await storage.read();
      const pending = launch();
      const rejected = expect(pending.job).rejects.toThrow('did not end');
      const audio = await pending.ready;
      await Promise.resolve();
      expect(player.inspect().activeModel).toBe('mhUnderstood');
      expect(pending.settlement()).toBe('pending');
      await vi.advanceTimersByTimeAsync(4);
      expect(pending.settlement()).toBe('pending');
      expect(activeURLs.size).toBe(1);
      await vi.advanceTimersByTimeAsync(1);
      await rejected;
      await pending.observed;
      expect(pending.settlement()).toBe('rejected');
      expect(player.inspect()).toEqual({ closed: false, activeModel: null, deadlineActive: false });
      expect(audio.onended).toBeNull();
      expect(audio.onerror).toBeNull();
      expect(pauses).toBe(1);
      expect(activeURLs.size).toBe(0);
      expect(revoked).toEqual(['blob:streaming-deadline-0']);
      expect(vi.getTimerCount()).toBe(0);
      audio.dispatchEvent(new Event('ended'));
      expect(pending.settlement()).toBe('rejected');
      expect(await storage.read()).toEqual(before);
    });

    // Resolving Audio.play means playback started, not that the model ended.
    it('resolves only the real DOM ended handler and clears the deadline before it can stop a completed model', async () => {
      const pending = launch();
      const audio = await pending.ready;
      await Promise.resolve();
      expect(pending.settlement()).toBe('pending');
      await vi.advanceTimersByTimeAsync(4);
      expect(pending.settlement()).toBe('pending');
      audio.dispatchEvent(new Event('ended'));
      await pending.job;
      await pending.observed;
      expect(pending.settlement()).toBe('ended');
      expect(player.inspect().deadlineActive).toBe(false);
      expect(vi.getTimerCount()).toBe(0);
      await vi.advanceTimersByTimeAsync(20);
      expect(pauses).toBe(0);
      expect(activeURLs.size).toBe(0);
      expect(revoked).toEqual(['blob:streaming-deadline-0']);
    });

    // A cancelled older deadline must not stop a new model in a later learning moment.
    it('cancels on actual visibility dispatch and prevents the old clock from cancelling the next model', async () => {
      const first = launch();
      const cancelled = expect(first.job).rejects.toThrow('cancelled');
      const oldAudio = await first.ready;
      await vi.advanceTimersByTimeAsync(2);
      target.hidden = true;
      target.dispatchEvent(new Event('visibilitychange'));
      await cancelled;
      expect(oldAudio.onended).toBeNull();
      expect(activeURLs.size).toBe(0);
      target.hidden = false;
      const second = launch();
      const nextAudio = await second.ready;
      await vi.advanceTimersByTimeAsync(3);
      expect(second.settlement()).toBe('pending');
      expect(player.inspect().activeModel).toBe('mhUnderstood');
      oldAudio.dispatchEvent(new Event('ended'));
      expect(first.settlement()).toBe('rejected');
      nextAudio.dispatchEvent(new Event('ended'));
      await second.job;
      expect(activeURLs.size).toBe(0);
      expect(revoked).toEqual(['blob:streaming-deadline-0', 'blob:streaming-deadline-1']);
      expect(vi.getTimerCount()).toBe(0);
    });

    it('rejects the real DOM error handler and removes the deadline and temporary model URL', async () => {
      const pending = launch();
      const rejected = expect(pending.job).rejects.toThrow('could not play');
      const audio = await pending.ready;
      audio.dispatchEvent(new Event('error'));
      await rejected;
      expect(pending.settlement()).toBe('rejected');
      expect(player.inspect().activeModel).toBeNull();
      expect(activeURLs.size).toBe(0);
      expect(audio.onended).toBeNull();
      expect(audio.onerror).toBeNull();
      expect(vi.getTimerCount()).toBe(0);
    });
  });
});
