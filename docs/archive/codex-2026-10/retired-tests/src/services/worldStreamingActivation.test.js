// Explicit local source fixtures, never an actual profile or earned ending.
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { webcrypto } from 'node:crypto';
import { worldStreamingIndex, createWorldStreamingActivation } from './worldStreamingActivation.js';
import { worldContentPacksSHA, worldContentPacksStableJSON } from './worldContentPacksManifest.js';
Object.defineProperty(globalThis, 'crypto', { value: webcrypto, configurable: true });
beforeEach(() => vi.useRealTimers());
afterEach(() => vi.useRealTimers());
const cohort = 'a'.repeat(64);
async function fixture() {
  const assets = [
      {
        key: 'opening:people',
        path: 'assets/opening/people.png',
        width: 256,
        height: 24,
        frameWidth: 16,
        frameHeight: 24,
        bytes: 1,
        sha256: 'b'.repeat(64),
        kind: 'image',
        maps: ['*'],
      },
    ],
    body = {
      schema: 1,
      id: 'fixture:district',
      world: 'fixture',
      district: 'fixture:district',
      sourceCohort: cohort,
      maps: ['one'],
      assets,
      models: [],
      bytes: 1,
      nativePeopleAtlas: { frameWidth: 16, frameHeight: 24, columns: 16, rows: ['fixture-only'] },
    };
  const manifest = {
      ...body,
      version: await worldContentPacksSHA(
        new TextEncoder().encode(worldContentPacksStableJSON(body))
      ),
    },
    graph = { places: { one: { district: body.district } }, packs: { [body.district]: manifest } },
    index = worldStreamingIndex(graph),
    manifestFor = vi.fn(async () => manifest);
  let allowed = true,
    stamp = 'fixture-reader';
  const activation = createWorldStreamingActivation({
    index,
    sourceCohort: cohort,
    canEnter: () => allowed,
    context: () => stamp,
    manifestFor,
  });
  return {
    manifest,
    index,
    manifestFor,
    activation,
    setAccess: (v) => (allowed = v),
    setContext: (v) => (stamp = v),
  };
}
describe('WorldStreaming finite native/legacy district activation', () => {
  it('derives only exact small map/pack/source bindings, with no eager pictures or voices', async () => {
    const e = await fixture();
    expect(Object.keys(e.index.one)).toEqual(['map', 'pack', 'version', 'sourceCohort', 'legacy']);
    const result = await e.activation.selectManifest('one');
    expect(result.version).toBe(e.manifest.version);
    expect(Object.isFrozen(result.assets)).toBe(true);
    expect(e.activation.inspect()).toEqual({ manifestClosures: 1, metadataOnly: true });
  });
  it.each(['reader', 'letters', 'beginner'])(
    'rejects missing normal access for %s before selecting/requesting/output',
    async (profile) => {
      const e = await fixture();
      e.setContext('fixture-' + profile);
      e.setAccess(false);
      await expect(e.activation.selectManifest('one')).rejects.toThrow('not ready');
      expect(e.manifestFor).not.toHaveBeenCalled();
      expect(e.activation.inspect().manifestClosures).toBe(0);
    }
  );
  it('rejects arbitrary unregistered maps, changed source/index versions and altered manifest bytes', async () => {
    const e = await fixture();
    await expect(e.activation.selectManifest('unknown')).rejects.toThrow('not ready');
    e.manifestFor.mockResolvedValue({ ...e.manifest, bytes: 2 });
    await expect(e.activation.selectManifest('one')).rejects.toThrow();
    expect(e.activation.inspect().manifestClosures).toBe(0);
    expect(() =>
      createWorldStreamingActivation({
        index: e.index,
        sourceCohort: 'c'.repeat(64),
        canEnter: () => true,
        context: () => '',
        manifestFor: () => {},
      })
    ).toThrow('index changed');
  });
  it('cancels stalled selection and refuses stale callbacks without creating a metadata cache entry', async () => {
    const e = await fixture();
    let release;
    e.manifestFor.mockImplementation(() => new Promise((r) => (release = r)));
    const job = e.activation.selectManifest('one'),
      rejected = expect(job).rejects.toMatchObject({ name: 'AbortError' });
    e.activation.cancel();
    await rejected;
    release(e.manifest);
    await Promise.resolve();
    expect(e.activation.inspect().manifestClosures).toBe(0);
  });
  it('rejects a changed same-profile revision after verified selection and permanently closes after dispose', async () => {
    const e = await fixture();
    e.manifestFor.mockImplementation(async () => {
      e.setContext('fixture-changed');
      return e.manifest;
    });
    await expect(e.activation.selectManifest('one')).rejects.toThrow('changed');
    e.activation.dispose();
    await expect(e.activation.selectManifest('one')).rejects.toThrow('not ready');
  });
  it('bounds metadata selection at its own finite deadline', async () => {
    const e = await fixture(),
      activation = createWorldStreamingActivation({
        index: e.index,
        sourceCohort: cohort,
        canEnter: () => true,
        context: () => '',
        manifestFor: () => new Promise(() => {}),
        timeoutMs: 2,
      });
    await expect(activation.selectManifest('one')).rejects.toMatchObject({ name: 'AbortError' });
    expect(activation.inspect().manifestClosures).toBe(0);
  });
  it('reuses a verified immutable selected manifest while preserving caller and save state', async () => {
    const e = await fixture(),
      first = await e.activation.selectManifest('one');
    e.manifest.assets[0].width = 999;
    const second = await e.activation.selectManifest('one');
    expect(first).toBe(second);
    expect(second.assets[0].width).toBe(256);
    expect(e.manifestFor).toHaveBeenCalledOnce();
  });
});
