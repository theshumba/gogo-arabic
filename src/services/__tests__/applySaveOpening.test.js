import { describe, it, expect, vi, afterEach } from 'vitest';
import { freshOasisJourney } from '../../data/oasis/journey.js';
import { freshOpeningLearning } from '../../data/opening/learning.js';
const calls = vi.hoisted(() => ({ dispatch: vi.fn(), flush: vi.fn(() => Promise.resolve()) }));
vi.mock('../../store/store.js', () => ({ store: { dispatch: calls.dispatch }, persistor: { flush: calls.flush } }));
vi.mock('../playMode.js', () => ({ PLAY_MODE: 'normal', IS_DEMO: false, modeURL: (_mode, route) => `/${route}` }));
import { applySave } from '../applySave.js';
afterEach(() => { vi.unstubAllGlobals(); vi.clearAllMocks(); });
describe('opening save recovery destination', () => {
  it('clears the previous opening when loading an older campaign save, and keeps its existing route', async () => {
    const assign = vi.fn(); vi.stubGlobal('window', { location: { assign } });
    await applySave({ player: { name: 'Old player' } });
    expect(calls.dispatch.mock.calls[0][0].payload.opening).toEqual(freshOpeningLearning());
    expect(calls.dispatch.mock.calls[0][0].payload.oasisJourney).toEqual(freshOasisJourney());
    expect(assign).toHaveBeenCalledWith('/game');
  });
  it('resumes a loaded unfinished opening after persistence has completed', async () => {
    const assign = vi.fn(); vi.stubGlobal('window', { location: { assign } });
    const opening = freshOpeningLearning(); opening.started = true;
    await applySave({ opening }); expect(calls.flush).toHaveBeenCalledOnce(); expect(assign).toHaveBeenCalledWith('/opening');
  });
  it('keeps a completed opening at the continuing campaign', async () => {
    const assign = vi.fn(); vi.stubGlobal('window', { location: { assign } });
    const opening = freshOpeningLearning(); opening.started = true; opening.facts.roadOpen = true;
    await applySave({ opening }); expect(assign).toHaveBeenCalledWith('/game');
  });
  it('resumes connected work even after the village trial, and clears another workyard when loading an older save', async () => {
    const assign = vi.fn(); vi.stubGlobal('window', { location: { assign } });
    const opening = freshOpeningLearning(); opening.started = true; opening.facts.roadOpen = true; opening.map = 'grovechannel';
    await applySave({ opening, oasisLife: { town: { minute: 372 } } });
    expect(assign).toHaveBeenLastCalledWith('/opening');
    await applySave({ player: { name: 'Older campaign' } });
    expect(calls.dispatch.mock.calls.at(-1)[0].payload.oasisLife.town).toBeNull();
  });
});
