import { describe, it, expect, afterEach, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent, waitFor, cleanup } from '@testing-library/react';
import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import SpringMoment from './SpringMoment.jsx';
import openingReducer from '../../store/slices/openingSlice.js';
import journeyReducer from '../../store/slices/oasisJourneySlice.js';
import demoReducer from '../../store/slices/demoSlice.js';
import { freshOpeningLearning } from '../../data/opening/learning.js';
import { freshOasisJourney } from '../../data/oasis/journey.js';
beforeEach(() => vi.useRealTimers()); afterEach(cleanup);
function mount(activity, audio, extra = {}) {
  const opening = { ...freshOpeningLearning(), profile: 'beginner', map: 'reedbanks', words: { maa: { taughtAt: 10, modalities: {} } } }, oasisJourney = freshOasisJourney(); oasisJourney.spring.supply = 'requested';
  const store = configureStore({ reducer: { opening: openingReducer, oasisJourney: journeyReducer, demo: demoReducer }, preloadedState: { opening, oasisJourney } });
  render(<Provider store={store}><SpringMoment moment={{ id: 'test', map: 'reedbanks', activity, supply: 'maa', ...extra }} audio={audio} onClose={() => {}} /></Provider>); return store;
}
describe('Spring listening and optional recording', () => {
  it('retains an unheard request after audio failure, then permits choosing only after full playback', async () => {
    let fail = true; const store = mount('spring-supply', { stop: () => {}, play: () => fail ? Promise.reject(new Error('Missing request')) : Promise.resolve() });
    fireEvent.click(screen.getByRole('button', { name: 'Hear Khadija’s request' })); await screen.findByText('Missing request');
    expect(screen.getByRole('button', { name: 'Choose this supply' }).disabled).toBe(true); expect(store.getState().oasisJourney.spring.requestHeard).toBe(false);
    fail = false; fireEvent.click(screen.getByRole('button', { name: 'Hear Khadija’s request' })); await waitFor(() => expect(screen.getByRole('button', { name: 'Choose this supply' }).disabled).toBe(false));
    fireEvent.click(screen.getByRole('button', { name: 'Choose this supply' })); expect(store.getState().oasisJourney.spring.supply).toBe('carrying'); expect(store.getState().opening.words.maa.modalities).toEqual({});
  });
  it('allows an echo visit without recording or model success and keeps recording evidence empty', async () => {
    const store = mount('spring-echo', { stop: () => {}, play: () => Promise.reject(new Error('Missing model')) });
    fireEvent.click(screen.getByRole('button', { name: 'water', exact: true })); fireEvent.click(screen.getByRole('button', { name: 'Hear the model voice' })); await screen.findByText('The model voice could not play.');
    fireEvent.click(screen.getByRole('button', { name: 'Continue', exact: true })); expect(store.getState().oasisJourney.spring.echoVisited).toBe(true); expect(store.getState().oasisJourney.spring.recorded).toEqual({});
  });
});
