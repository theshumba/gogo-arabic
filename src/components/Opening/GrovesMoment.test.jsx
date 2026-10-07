import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor, cleanup } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import GrovesMoment from './GrovesMoment.jsx';
import opening from '../../store/slices/openingSlice.js';
import oasisJourney from '../../store/slices/oasisJourneySlice.js';
import demo from '../../store/slices/demoSlice.js';
import oasisLife from '../../store/slices/oasisLifeSlice.js';

function mount(audio) {
  const store = configureStore({ reducer: { opening, oasisJourney, demo, oasisLife } });
  render(<Provider store={store}><GrovesMoment moment={{ id: 'lost-ring', activity: 'grove-ring', map: 'groveshelter', word: 'khatam' }} audio={audio} onClose={() => {}} /></Provider>);
  return store;
}
beforeEach(() => vi.useRealTimers());
afterEach(cleanup);
describe('hearing a Groves word before teaching', () => {
  it('records completed playback as heard without teaching or independent recall', async () => {
    const audio = { play: vi.fn(() => Promise.resolve()) }, store = mount(audio);
    fireEvent.click(screen.getByRole('button', { name: 'Hear the word', exact: true }));
    await waitFor(() => expect(store.getState().opening.words.khatam?.heardAt).toEqual(expect.any(Number)));
    expect(audio.play).toHaveBeenCalledWith('khatam');
    expect(store.getState().opening.words.khatam.taughtAt).toBeUndefined();
    expect(store.getState().opening.words.khatam.modalities).toEqual({});
    expect(store.getState().oasisJourney.groves.ring).toBe('missing');
  });
  it('retains an unheard word when the model fails', async () => {
    const store = mount({ play: () => Promise.reject(new Error('Model unavailable')) });
    fireEvent.click(screen.getByRole('button', { name: 'Hear the word', exact: true }));
    await screen.findByText('Model unavailable'); expect(store.getState().opening.words.khatam).toBeUndefined();
  });
});
