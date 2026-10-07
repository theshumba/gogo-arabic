import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor, cleanup } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { GroveArticle, GroveTalk } from './GroveStudy.jsx';
import opening from '../../store/slices/openingSlice.js';
import oasisJourney from '../../store/slices/oasisJourneySlice.js';
import demo from '../../store/slices/demoSlice.js';
import { freshOpeningLearning } from '../../data/opening/learning.js';
function mount(Component, audio) {
  const store = configureStore({ reducer: { opening, oasisJourney, demo }, preloadedState: { opening: { ...freshOpeningLearning(), profile: 'reader', words: Object.fromEntries(['bayt','khatam','khubz'].map((id) => [id,{ taughtAt: 1000, modalities: {} }])) } } });
  render(<Provider store={store}><Component audio={audio} onClose={() => {}} onDone={() => {}} /></Provider>); return store;
}
beforeEach(() => vi.useRealTimers()); afterEach(cleanup);
describe('Groves study hearing and failed model recovery', () => {
  it('does not unlock a conversation reply after failed prompt playback', async () => {
    const store = mount(GroveTalk, { play: () => Promise.reject(new Error('Missing model')), stop: () => {} });
    fireEvent.click(screen.getByRole('button', { name: 'Hear Omar’s complete prompt' }));
    await screen.findByText('Missing model'); expect(screen.getByRole('button', { name: /^Choose Yes/ }).disabled).toBe(true);
    expect(store.getState().oasisJourney.groves.reading).toMatchObject({ talkStage: 0, talkHeard: false, attempts: [] });
  });
  it('requires both article forms and recovers from a failed second form', async () => {
    let fail = true; const store = mount(GroveArticle, { play: (id) => id === 'grove_the_bayt' && fail ? Promise.reject(new Error('Missing definite form')) : Promise.resolve(), stop: () => {} });
    fireEvent.click(screen.getByRole('button', { name: 'Hear the noun' })); await waitFor(() => expect(store.getState().oasisJourney.groves.reading.articleHeard).toEqual(['noun']));
    fireEvent.click(screen.getByRole('button', { name: 'Hear the definite form' })); await screen.findByText('Missing definite form');
    expect(screen.getByRole('button', { name: 'اَلْبَيْتُ', exact: true }).disabled).toBe(true);
    fail = false; fireEvent.click(screen.getByRole('button', { name: 'Hear the definite form' })); await waitFor(() => expect(screen.getByRole('button', { name: 'اَلْبَيْتُ', exact: true }).disabled).toBe(false));
    fireEvent.click(screen.getByRole('button', { name: 'اَلْبَيْتُ', exact: true })); expect(store.getState().oasisJourney.groves.reading.articleIndex).toBe(1);
    expect(store.getState().opening.words.bayt.modalities).toEqual({});
  });
});
