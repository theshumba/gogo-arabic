import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { webcrypto } from 'node:crypto';
import {
  worldStreamingLegacySelection,
  worldStreamingLegacyURL,
  worldStreamingLegacyBoot,
} from './worldStreamingLegacy.js';
import { createWorldStreamingModels } from './worldStreamingModels.js';
import { worldContentPacksStableJSON, worldContentPacksSHA } from './worldContentPacksManifest.js';
Object.defineProperty(globalThis, 'crypto', { value: webcrypto, configurable: true });
beforeEach(() => vi.useRealTimers());
afterEach(() => vi.useRealTimers());
const cohort = 'a'.repeat(64);
async function manifest() {
  const body = {
    schema: 1,
    id: 'legacy:one',
    world: 'one',
    sourceCohort: cohort,
    assets: ['body-simple-thobe', 'body-blue-thobe', 'head-kufi', 'head-hijab', 'ground'].map(
      (key) => ({
        key,
        path: 'assets/' + key + '.png',
        width: 16,
        height: 16,
        bytes: 3,
        sha256: 'c'.repeat(64),
      })
    ),
    tiled: null,
    procedural: true,
  };
  return {
    ...body,
    version: await worldContentPacksSHA(
      new TextEncoder().encode(worldContentPacksStableJSON(body))
    ),
  };
}
describe('WorldStreaming legacy/teaching adapters, every callback below is a source fixture', () => {
  it('selects only the current exact avatar beside the finite place closure', async () => {
    const m = await manifest(),
      selected = await worldStreamingLegacySelection(
        m,
        { mapId: 'one', bodyKey: 'body-blue-thobe', headKey: 'head-hijab' },
        cohort
      );
    expect(selected.keys).toEqual(['body-blue-thobe', 'head-hijab', 'ground']);
    expect(selected.procedural).toBe(true);
    expect(selected.tiled).toBeNull();
  });
  it('rejects stale edition, unknown avatar and altered closure', async () => {
    const m = await manifest();
    await expect(worldStreamingLegacySelection(m, { mapId: 'two' }, cohort)).rejects.toThrow();
    await expect(
      worldStreamingLegacySelection(m, { mapId: 'one', bodyKey: 'unregistered' }, cohort)
    ).rejects.toThrow('avatar');
    await expect(
      worldStreamingLegacySelection({ ...m, assets: [] }, { mapId: 'one' }, cohort)
    ).rejects.toThrow('changed');
  });
  it('preserves real registered legacy paths with spaces while rejecting escapes/API/other origins', () => {
    expect(
      worldStreamingLegacyURL(
        'assets/tilesets/Desert Tileset/tile.png',
        'https://example.invalid/gogo/'
      )
    ).toBe('https://example.invalid/gogo/assets/tilesets/Desert%20Tileset/tile.png');
    for (const p of [
      '../assets/a.png',
      'assets/../auth',
      'https://x/a',
      'api/me',
      'assets/%2e%2e/x',
      'assets/a.png?q=1',
    ])
      expect(() => worldStreamingLegacyURL(p, 'https://example.invalid/gogo/')).toThrow();
  });
  it('does not start WorldScene or synthesize readiness from fonts/loader alone', async () => {
    const m = await manifest(),
      scene = { _generatePanelTextures: vi.fn(), scene: { start: vi.fn() } },
      host = {
        destination: 'one',
        canEnter: () => true,
        context: () => cohort,
        selectManifest: async () => m,
        avatar: () => ({}),
        prepare: async () => ({ loaderComplete: true, nativeTexturesReady: false }),
        prepareTiled: vi.fn(),
      };
    await expect(
      worldStreamingLegacyBoot(scene, host, { fonts: Promise.resolve() })
    ).rejects.toThrow('changed');
    expect(scene.scene.start).not.toHaveBeenCalled();
  });
  it('rejects legacy access before manifest/output and font or selected-media failures before starting', async () => {
    const scene = { _generatePanelTextures: vi.fn(), scene: { start: vi.fn() } },
      host = {
        destination: 'one',
        canEnter: () => false,
        context: () => cohort,
        selectManifest: vi.fn(),
      };
    await expect(
      worldStreamingLegacyBoot(scene, host, { fonts: Promise.resolve() })
    ).rejects.toThrow('ready');
    expect(host.selectManifest).not.toHaveBeenCalled();
  });
  it('keeps model load separate from actual existing player end, canonical alias row reused', async () => {
    let finish;
    const audio = { play: vi.fn(() => new Promise((r) => (finish = r))), stop: vi.fn() },
      selectManifest = vi.fn(async () => ({ models: [{ id: 'mhUnderstood' }] })),
      models = createWorldStreamingModels({
        audio,
        selectManifest,
        canUse: () => true,
        context: () => cohort,
      });
    let ended = false;
    const result = models.play('caUnderstood').then(() => (ended = true));
    await vi.waitFor(() => expect(finish).toBeTypeOf('function'));
    expect(ended).toBe(false);
    expect(selectManifest).toHaveBeenCalledWith('mhUnderstood');
    expect(audio.play.mock.calls[0][1]).toBe('mhUnderstood');
    finish();
    await result;
    expect(ended).toBe(true);
  });
  it('rejects blocked/stale/disposed models and never grants teaching or speaking', async () => {
    const audio = { play: vi.fn(), stop: vi.fn() },
      selectManifest = vi.fn(),
      models = createWorldStreamingModels({
        audio,
        selectManifest,
        canUse: () => false,
        context: () => cohort,
      });
    await expect(models.play('id')).rejects.toThrow('outside');
    expect(audio.play).not.toHaveBeenCalled();
    expect(selectManifest).not.toHaveBeenCalled();
    models.dispose();
    await expect(models.play('id')).rejects.toThrow('outside');
  });
  it('invalidates a model after original player end if profile/context changed', async () => {
    let finish,
      stamp = cohort;
    const audio = { play: () => new Promise((r) => (finish = r)), stop: () => {} },
      models = createWorldStreamingModels({
        audio,
        selectManifest: async () => ({}),
        canUse: () => true,
        context: () => stamp,
      });
    const result = models.play('word'),
      rejected = expect(result).rejects.toThrow('changed');
    await vi.waitFor(() => expect(finish).toBeTypeOf('function'));
    stamp = 'changed-profile';
    finish();
    await rejected;
  });
});
