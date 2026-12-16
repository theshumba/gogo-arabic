// Isolate this static release from the legacy game, analytics and account services.
import { configureStore } from '@reduxjs/toolkit';
import opening from '../../../src/store/slices/openingSlice.js';

const key = 'gogo-revamp:story-v1';
let preloadedState;
try {
  const saved = JSON.parse(localStorage.getItem(key));
  if (saved?.facts && saved?.words && Array.isArray(saved.attempts))
    preloadedState = { opening: saved };
} catch {
  /* A blocked storage area must still allow play. */
}
export const store = configureStore({ reducer: { opening }, preloadedState });
let prior = store.getState().opening;
store.subscribe(() => {
  const next = store.getState().opening;
  if (prior === next) return;
  prior = next;
  try {
    localStorage.setItem(key, JSON.stringify(next));
  } catch {
    document.getElementById('save-warning').hidden = false;
  }
});
