// Source fixture guards, no actual battle/interior/appearance acceptance.
import { describe, it, expect, vi } from 'vitest';
import {
  worldStreamingLegacySubscene,
  worldStreamingLegacyPictureChange,
} from './worldStreamingLegacyBoundary.js';
describe('WorldStreaming explicit legacy application boundaries', () => {
  it('blocks unintegrated interior/battle scenes before an uncontrolled loader, render or audio effect', () => {
    const scene = { registry: { get: () => ({ current: {} }) } };
    for (const key of ['InteriorScene', 'BattleScene', 'CalligraphyScene'])
      expect(() => worldStreamingLegacySubscene(scene, key, {})).toThrow('not integrated');
  });
  it('requires a root-owned finite subscene adapter and rejects disposed/busy scenes', () => {
    const admitSubscene = vi.fn(() => ({ preparedOnly: true })),
      scene = { registry: { get: () => ({ current: {}, admitSubscene }) } };
    expect(
      worldStreamingLegacySubscene(scene, 'InteriorScene', { interiorId: 'source-fixture' })
    ).toEqual({ preparedOnly: true });
    scene.worldStreamingBusy = true;
    expect(() => worldStreamingLegacySubscene(scene, 'InteriorScene')).toThrow();
    expect(admitSubscene).toHaveBeenCalledOnce();
  });
  it('does not accept an unselected body, head or equipment texture merely because it is cached', () => {
    const scene = {
      registry: { get: () => ({ current: { receipt: { keys: ['body-one'] } } }) },
      textures: { exists: () => true },
    };
    for (const keys of [['body-two'], ['head-two'], ['equipment_missing']])
      expect(() => worldStreamingLegacyPictureChange(scene, keys)).toThrow('not activated');
  });
});
