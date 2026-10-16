import { describe, it, expect, vi, afterEach } from 'vitest';
import { loadZoneAssets, ZONE_ASSET_MANIFESTS } from '../../../data/zoneAssetManifests.js';

afterEach(() => { delete ZONE_ASSET_MANIFESTS.test_failed_download; });

describe('interrupted world download', () => {
  it('rejects a failed asset instead of marking an incomplete world available', async () => {
    ZONE_ASSET_MANIFESTS.test_failed_download = [{ key: 'required-ground', path: '/missing.png' }];
    const callbacks = {};
    const scene = { textures: { exists: () => false }, load: {
      image: vi.fn(), on: (event, fn) => { callbacks[event] = fn; },
      once: (event, fn) => { callbacks[event] = fn; }, off: vi.fn(),
      start: () => { callbacks.loaderror({ key: 'required-ground' }); callbacks.complete(); },
    } };
    await expect(loadZoneAssets(scene, 'test_failed_download')).rejects.toThrow('required-ground');
    expect(scene.load.off).toHaveBeenCalledWith('loaderror', expect.any(Function));
  });
});
