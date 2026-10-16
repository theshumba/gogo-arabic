import { describe, it, expect, vi } from 'vitest';
import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { newTown, act, advanceTown } from '../game/living/simulation.js';
import openingReducer from '../store/slices/openingSlice.js';
import demoReducer from '../store/slices/demoSlice.js';
import { createDemoGuard } from '../store/demoGuard.js';
import { withLoadSave } from '../store/loadSave.js';
import oasisLifeReducer from '../store/slices/oasisLifeSlice.js';
import { freshOasisLife } from '../data/oasis/life.js';
import { freshOpeningLearning } from '../data/opening/learning.js';
import {
  courtyardCampaignPreview,
  courtyardCampaignReadTown,
  courtyardCampaignReadFile,
  courtyardCampaignExportCopy,
  courtyardCampaignSourceKey,
} from './courtyardCampaignBoundary.js';
import { freshCourtyardCampaign, validateCourtyardCampaign } from './courtyardCampaignState.js';
import {
  courtyardCampaignWrap,
  courtyardCampaignProtected,
  courtyardCampaignApplySave,
  COURTYARD_CAMPAIGN_ACTION,
} from './courtyardCampaignIntegration.js';
import { createCourtyardCampaignController } from './courtyardCampaignController.js';
import { buildBackup, readBackup } from './saveManager.js';
const root = (profile = 'beginner', mode = 'normal') => ({
  opening: {
    ...freshOpeningLearning(),
    profile,
    started: true,
    facts: { delivered: true, trialPassed: true },
    words: { maa: { heardAt: 10 } },
    letters: { alif: { taughtAt: 20 } },
    attempts: ['previous'],
    trialHistory: [],
  },
  oasisLife: freshOasisLife(),
  time: { totalGameMinutes: 540 },
  courtyardCampaign: freshCourtyardCampaign(mode),
});
const realTown = () => {
  let s = newTown();
  s = act(s, 'water').state;
  s = act(s, 'supply').state;
  s = advanceTown(s, 12);
  s = act(s, 'collect').state;
  s = act(s, 'deliver').state;
  return act(s, 'repair').state;
};
const original = () => JSON.stringify(realTown());
const harness = (mode = 'normal', profile = 'beginner') => {
  const before = root(profile, mode);
  before.demo = { ...demoReducer(undefined, { type: 'fixture' }), profile };
  const base = withLoadSave(
    combineReducers({
      demo: demoReducer,
      opening: openingReducer,
      oasisLife: oasisLifeReducer,
      time: (s = before.time) => s,
    })
  );
  const store = configureStore({
    reducer: courtyardCampaignWrap(base, mode),
    preloadedState: before,
    middleware: (g) => g({ serializableCheck: false }).prepend(createDemoGuard(mode === 'demo')),
  });
  const rows = new Map([
    [courtyardCampaignSourceKey(mode), original()],
    ['gogo_save_1', 'normal-sentinel'],
  ]);
  const storage = { getItem: (k) => rows.get(k) ?? null, setItem: vi.fn(), removeItem: vi.fn() };
  const sendTravel = vi.fn(async (command) =>
    store.dispatch({
      type: mode === 'demo' ? 'demo/setDemoOpeningPosition' : 'opening/setOpeningPosition',
      payload: command,
    })
  );
  const controller = createCourtyardCampaignController({
    store,
    storage,
    mode,
    canEnter: () => true,
    sendTravel,
    now: () => 1000,
  });
  return { store, rows, storage, sendTravel, controller };
};
describe('courtyard campaign preparation, real reducers with explicit source fixtures', () => {
  it.each(['beginner', 'letters', 'reader'])(
    'copies physical work and preserves every protected slice for %s',
    (profile) => {
      const h = harness('normal', profile),
        before = courtyardCampaignProtected(h.store.getState()),
        raw = h.rows.get(courtyardCampaignSourceKey('normal'));
      const preview = h.controller.previewDevice();
      expect(preview.legacyLabelExposure.every((e) => e.audioEnded === false)).toBe(true);
      h.controller.commit();
      const current = h.store.getState();
      expect(current.oasisLife.town.deliveries).toBe(1);
      expect(current.oasisLife.town.heard).toEqual([]);
      expect(courtyardCampaignProtected(current)).toBe(before);
      expect(h.rows.get(courtyardCampaignSourceKey('normal'))).toBe(raw);
      expect(h.storage.setItem).not.toHaveBeenCalled();
      expect(h.storage.removeItem).not.toHaveBeenCalled();
    }
  );
  it('rejects malformed, oversized, contradictory and hidden evidence records', () => {
    for (const value of [
      '{bad',
      'x'.repeat(100001),
      JSON.stringify({ ...newTown(), learned: ['maa'] }),
      JSON.stringify({ ...newTown(), deliveries: 1, lastDeliveryDay: 0 }),
      JSON.stringify({ ...newTown(), stock: { flour: 2, water: 0, bread: 3 } }),
    ])
      expect(() => courtyardCampaignReadTown(value)).toThrow();
    expect(() =>
      courtyardCampaignReadTown(' '.repeat(40000) + '"' + 'م'.repeat(40000) + '"')
    ).toThrow(/large/);
  });
  it('rejects old or nested versions and wrong-mode envelope imports', () => {
    expect(() => courtyardCampaignReadFile(original(), 'demo')).toThrow(/normal/);
    expect(() =>
      courtyardCampaignReadFile(courtyardCampaignExportCopy(original(), 'normal'), 'demo')
    ).toThrow(/mode/);
    expect(() => courtyardCampaignReadTown(JSON.stringify({ ...newTown(), version: 2 }))).toThrow();
  });
  it('uses only the scoped demo original and never touches normal rows', () => {
    const h = harness('demo');
    h.rows.set(courtyardCampaignSourceKey('normal'), 'normal-protected');
    h.controller.previewDevice();
    h.controller.commit();
    expect(h.rows.get(courtyardCampaignSourceKey('normal'))).toBe('normal-protected');
    expect(h.controller.exportCopy().text).toContain('"mode":"demo"');
    expect(h.controller.exportOriginal().text).toBe(original());
  });
  it('retains exact original bytes through original export and tagged copy import', () => {
    const h = harness(),
      text = '\n' + original() + '\n';
    h.rows.set(courtyardCampaignSourceKey('normal'), text);
    expect(h.controller.exportOriginal().text).toBe(text);
    h.controller.previewDevice();
    h.controller.commit();
    expect(courtyardCampaignReadFile(h.controller.exportCopy().text, 'normal')).toBe(text);
  });
  it('refuses a device original changed after preview without changing campaign', () => {
    const h = harness();
    h.controller.previewDevice();
    const before = JSON.stringify(h.store.getState());
    h.rows.set(courtyardCampaignSourceKey('normal'), JSON.stringify(newTown()));
    expect(() => h.controller.commit()).toThrow(/changed/);
    expect(JSON.stringify(h.store.getState())).toBe(before);
  });
  it('refuses physical progress or support/profile changes after preview', () => {
    const h = harness();
    h.controller.previewDevice();
    h.store.dispatch({ type: 'opening/setOpeningProfile', payload: 'reader' });
    const before = JSON.stringify(h.store.getState());
    expect(() => h.controller.commit()).toThrow(/preview changed/);
    expect(JSON.stringify(h.store.getState())).toBe(before);
  });
  it('refuses repeat copy and stale revision; keeps one previous physical record', () => {
    const h = harness();
    h.controller.previewDevice();
    h.controller.commit();
    h.controller.previewDevice();
    expect(() => h.controller.commit()).toThrow(/already/);
    expect(() =>
      h.store.dispatch({ type: COURTYARD_CAMPAIGN_ACTION, payload: { type: 'enter', revision: 0 } })
    ).toThrow(/changed/);
    expect(h.store.getState().oasisLife.importBackup.importBackup).toBeNull();
  });
  it('undo preserves learning and makes no time-away supply windfall', () => {
    const h = harness(),
      before = courtyardCampaignProtected(h.store.getState());
    h.controller.previewDevice();
    h.controller.commit();
    h.controller.undoCopy();
    expect(h.store.getState().oasisLife.town).toBeNull();
    expect(courtyardCampaignProtected(h.store.getState())).toBe(before);
    expect(h.store.getState().courtyardCampaign.copy).toBeNull();
  });
  it.each(['beginner', 'letters', 'reader'])(
    'enters and returns through the supplied actual arrival interface for %s',
    async (profile) => {
      const h = harness('normal', profile),
        pose = { ...h.store.getState().opening.position };
      await h.controller.route('enter');
      expect(h.store.getState().courtyardCampaign.visit.phase).toBe('visiting');
      expect(h.store.getState().opening.map).toBe('backlanes');
      await h.controller.route('return');
      expect(h.store.getState().opening.map).toBe('bedroom');
      expect(h.store.getState().opening.position).toEqual(pose);
      expect(h.store.getState().courtyardCampaign.visit).toBeNull();
      expect(h.sendTravel).toHaveBeenCalledTimes(2);
    }
  );
  it('retains pending return across reload and refuses invented arrival', () => {
    const h = harness();
    h.store.dispatch({ type: COURTYARD_CAMPAIGN_ACTION, payload: { type: 'enter', revision: 0 } });
    const restored = courtyardCampaignApplySave(
      JSON.parse(JSON.stringify(h.store.getState())),
      'normal'
    );
    expect(restored.courtyardCampaign.visit.phase).toBe('entering');
    expect(() => h.controller.confirmArrival()).toThrow(/actual scene/);
    expect(h.store.getState().opening.map).toBe('bedroom');
  });
  it('rolls back a failed route and keeps the captured return point', async () => {
    const h = harness();
    h.sendTravel.mockRejectedValueOnce(Error('picture unavailable'));
    await expect(h.controller.route('enter')).rejects.toThrow(/picture/);
    expect(h.store.getState().courtyardCampaign.visit).toBeNull();
  });
  it('does not grant normal access or mutate original source without the real opening fact', () => {
    const r = root();
    r.opening.facts = {};
    const before = JSON.stringify(r);
    expect(() => courtyardCampaignPreview(original(), r, { mode: 'normal' })).not.toThrow();
    const base = (s) => s,
      store = configureStore({ reducer: courtyardCampaignWrap(base, 'normal'), preloadedState: r });
    const controller = createCourtyardCampaignController({
      store,
      storage: { getItem: () => original() },
      mode: 'normal',
      canEnter: () => false,
      sendTravel: vi.fn(),
    });
    controller.previewDevice();
    expect(() => controller.commit()).toThrow(/delivery/);
    expect(JSON.stringify(store.getState())).toBe(before);
  });
  it('rejects provenance upgraded into audio, teaching or spoken evidence', () => {
    const h = harness();
    h.controller.previewDevice();
    h.controller.commit();
    const leaf = JSON.parse(JSON.stringify(h.store.getState().courtyardCampaign));
    leaf.copy.legacyLabelExposure[0].audioEnded = true;
    expect(() => validateCourtyardCampaign(leaf, 'normal')).toThrow(/learning/);
  });
  it('supports actual public backup codec roundtrip without writes or progress grants', () => {
    const h = harness();
    h.controller.previewDevice();
    h.controller.commit();
    const current = h.store.getState(),
      backup = buildBackup(current),
      restored = readBackup(backup).data;
    expect(courtyardCampaignApplySave(restored, 'normal').courtyardCampaign).toEqual(
      current.courtyardCampaign
    );
    expect(restored.opening.words).toEqual(current.opening.words);
    expect(h.storage.setItem).not.toHaveBeenCalled();
  });
  it('blocks direct old import bypass and demo reset in normal mode', () => {
    const h = harness();
    expect(() =>
      h.store.dispatch({
        type: 'oasisLife/importCourtyard',
        payload: { text: original(), minute: 540, at: 1000 },
      })
    ).toThrow(/previewed/);
    expect(() => h.controller.resetDemo()).toThrow(/demo only/);
  });
});

describe('public campaign restore preparation', () => {
  it('rejects oversized and other-mode backups before a host restore', async () => {
    const { courtyardCampaignImportBackup } = await import('./courtyardCampaignBackup.js'),
      applySave = vi.fn(),
      dispatch = vi.fn();
    await expect(
      courtyardCampaignImportBackup('x'.repeat(4 * 1024 * 1024 + 1), 'normal', {
        applySave,
        dispatch,
      })
    ).rejects.toThrow(/large/);
    await expect(
      courtyardCampaignImportBackup(JSON.stringify({ mode: 'demo' }), 'normal', {
        applySave,
        dispatch,
      })
    ).rejects.toThrow(/mode/);
    expect(applySave).not.toHaveBeenCalled();
    expect(dispatch).not.toHaveBeenCalled();
  });
  it('restores an older backup with a fresh leaf instead of mixing the previous copied visit', async () => {
    const { courtyardCampaignExportBackup, courtyardCampaignImportBackup } =
      await import('./courtyardCampaignBackup.js');
    const h = harness(),
      older = courtyardCampaignExportBackup(h.store.getState(), 'normal');
    h.controller.previewDevice();
    h.controller.commit();
    const restored = await courtyardCampaignImportBackup(older, 'normal', {
      applySave: (data) => h.store.dispatch({ type: 'save/load', payload: data }),
    });
    expect(restored.data.courtyardCampaign.copy).toBeNull();
    expect(h.store.getState().courtyardCampaign.copy).toBeNull();
  });
  it('rejects conflicts between copied original and workyard provenance at the save boundary', () => {
    const h = harness();
    h.controller.previewDevice();
    h.controller.commit();
    const r = JSON.parse(JSON.stringify(h.store.getState()));
    r.oasisLife.importSource.sourceMinute++;
    expect(() => courtyardCampaignApplySave(r, 'normal')).toThrow(/provenance/);
  });
});

describe('actual native event adapter with explicit event/scene fixtures', () => {
  const setup = async () => {
    const { createCourtyardCampaignSceneBridge } =
        await import('./courtyardCampaignSceneBridge.js'),
      h = harness(),
      listeners = new Map(),
      events = { OPENING_READY: 'ready', OPENING_COMMAND: 'command' };
    const scene = {
      map: { id: 'bedroom' },
      walker: { position: h.store.getState().opening.position, motion: null },
      frozen: false,
      loadFailed: false,
      workers: { occupied: () => false },
    };
    const bus = {
      on: (e, f) => listeners.set(e, f),
      off: (e, f) => {
        if (listeners.get(e) === f) listeners.delete(e);
      },
      emit: vi.fn(),
    };
    const adapter = createCourtyardCampaignSceneBridge({
      bus,
      events,
      store: h.store,
      getScene: () => scene,
      mode: 'normal',
      canEnter: () => true,
    });
    return { ...h, bus, events, scene, listeners, adapter };
  };
  it('waits for current saved native scene, never settles from a fake wrong-map event', async () => {
    const h = await setup(),
      p = h.adapter.sendTravel({
        command: 'travel',
        map: 'backlanes',
        position: { x: 3, y: 15, dir: 'right' },
      });
    h.listeners.get('ready')({ map: 'village' });
    expect(h.listeners.has('ready')).toBe(true);
    h.store.dispatch({
      type: 'opening/setOpeningPosition',
      payload: { map: 'backlanes', position: { x: 3, y: 15, dir: 'right' } },
    });
    h.scene.map = { id: 'backlanes' };
    h.scene.walker.position = h.store.getState().opening.position;
    h.listeners.get('ready')({ map: 'backlanes' });
    expect((await p).actualSceneEvent).toBe(true);
    expect(h.listeners.has('ready')).toBe(false);
  });
  it('rejects occupied native reservations and removes its event listener', async () => {
    const h = await setup(),
      p = h.adapter.sendTravel({
        command: 'travel',
        map: 'backlanes',
        position: { x: 3, y: 15, dir: 'right' },
      });
    h.store.dispatch({
      type: 'opening/setOpeningPosition',
      payload: { map: 'backlanes', position: { x: 3, y: 15, dir: 'right' } },
    });
    h.scene.map = { id: 'backlanes' };
    h.scene.walker.position = h.store.getState().opening.position;
    h.scene.workers.occupied = () => true;
    h.listeners.get('ready')({ map: 'backlanes' });
    await expect(p).rejects.toThrow(/safe saved/);
    expect(h.listeners.has('ready')).toBe(false);
  });
  it('rejects concurrent routes and preserves evidence on disposed route', async () => {
    const h = await setup(),
      p = h.adapter.sendTravel({
        command: 'travel',
        map: 'backlanes',
        position: { x: 3, y: 15, dir: 'right' },
      });
    await expect(h.adapter.sendTravel({ command: 'travel', map: 'backlanes' })).rejects.toThrow(
      /already/
    );
    h.adapter.dispose();
    await expect(p).rejects.toThrow(/retained/);
    expect(h.listeners.has('ready')).toBe(false);
  });
});

it('keeps demo pose, copy and reset isolated from normal learning using the actual demo reducer', async () => {
  const h = harness('demo', 'reader'),
    normal = JSON.stringify(h.store.getState().opening);
  h.controller.previewDevice();
  h.controller.commit();
  await h.controller.route('enter');
  expect(h.store.getState().demo.opening.map).toBe('backlanes');
  expect(h.store.getState().courtyardCampaign.visit.profile).toBe('reader');
  await h.controller.route('return');
  h.controller.resetDemo();
  expect(h.store.getState().courtyardCampaign.copy).toBeNull();
  expect(JSON.stringify(h.store.getState().opening)).toBe(normal);
});
it('validates actual save/load before atomically replacing a prior copied leaf', () => {
  const h = harness(),
    older = JSON.parse(JSON.stringify(h.store.getState()));
  delete older.courtyardCampaign;
  h.controller.previewDevice();
  h.controller.commit();
  h.store.dispatch({ type: 'save/load', payload: older });
  expect(h.store.getState().courtyardCampaign.copy).toBeNull();
  expect(h.store.getState().oasisLife.town).toBeNull();
  const bad = JSON.parse(JSON.stringify(h.store.getState()));
  bad.courtyardCampaign.mode = 'demo';
  const before = JSON.stringify(h.store.getState());
  expect(() => h.store.dispatch({ type: 'save/load', payload: bad })).toThrow(/invalid/);
  expect(JSON.stringify(h.store.getState())).toBe(before);
});
it('rejects corrupt original positions without normalising the preserved source', () => {
  expect(() =>
    courtyardCampaignReadTown(JSON.stringify({ ...newTown(), player: [999, 999] }))
  ).toThrow(/walkable/);
});

describe('owned persisted-storage guard, explicit memory fixtures', () => {
  const encode = (r) =>
    JSON.stringify(Object.fromEntries(Object.entries(r).map(([k, v]) => [k, JSON.stringify(v)])));
  it('keeps corrupt inbound bytes even if the persistence library falls back to initial state', async () => {
    const { createCourtyardCampaignPersistStorage } =
        await import('./courtyardCampaignPersistStorage.js'),
      old = '{"courtyardCampaign":"{broken"}',
      base = { getItem: vi.fn(async () => old), setItem: vi.fn(), removeItem: vi.fn() },
      storage = createCourtyardCampaignPersistStorage(base, 'normal');
    await expect(storage.getItem('persist:gogo-arabic')).rejects.toThrow();
    await expect(storage.setItem('persist:gogo-arabic', encode(root()))).rejects.toThrow(
      /preserved/
    );
    await expect(storage.removeItem('persist:gogo-arabic')).rejects.toThrow(/preserved/);
    expect(base.setItem).not.toHaveBeenCalled();
    expect(base.removeItem).not.toHaveBeenCalled();
    expect(storage.blockedRecord().raw).toBe(old);
  });
  it('requires exact exported old bytes and validated replacement before explicit recovery', async () => {
    const { createCourtyardCampaignPersistStorage } =
        await import('./courtyardCampaignPersistStorage.js'),
      old = '{bad',
      base = { getItem: async () => old, setItem: vi.fn() },
      storage = createCourtyardCampaignPersistStorage(base, 'normal');
    await expect(storage.getItem('persist:gogo-arabic')).rejects.toThrow();
    await expect(
      storage.prepareExplicitRestore({ exportedOriginal: 'different', validatedBackup: root() })
    ).rejects.toThrow(/changed/);
    await storage.prepareExplicitRestore({ exportedOriginal: old, validatedBackup: root() });
    await storage.setItem('persist:gogo-arabic', encode(root()));
    expect(base.setItem).toHaveBeenCalledOnce();
  });
  it('does not alter old records without the addition, and rejects mode-conflicting additions', async () => {
    const { createCourtyardCampaignPersistStorage } =
        await import('./courtyardCampaignPersistStorage.js'),
      old = encode({ opening: root().opening }),
      base = { getItem: async () => old, setItem: vi.fn() },
      storage = createCourtyardCampaignPersistStorage(base, 'normal');
    expect(await storage.getItem('persist:gogo-arabic')).toBe(old);
    await storage.setItem('persist:gogo-arabic', old);
    await expect(
      storage.setItem('persist:gogo-arabic', encode(root('beginner', 'demo')))
    ).rejects.toThrow(/invalid/);
    expect(base.setItem).toHaveBeenCalledOnce();
  });
});
