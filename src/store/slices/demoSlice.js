import { createSlice } from '@reduxjs/toolkit';
const freshOpening = () => ({ map: 'bedroom', position: { x: 7, y: 3, dir: 'down' }, facts: {} });
export const DEMO_OPENING_DEFAULT = freshOpening();

const demoSlice = createSlice({
  name: 'demo',
  initialState: { version: 1, initialized: false, profile: 'beginner', completedChecks: {}, opening: freshOpening() },
  reducers: {
    initializeDemo(state) { state.initialized = true; },
    setDemoProfile(state, action) {
      if (['beginner', 'letters', 'reader'].includes(action.payload)) state.profile = action.payload;
    },
    completeDemoCheck(state, action) {
      const id = action.payload;
      if (typeof id === 'string' && !state.completedChecks[id]) {
        state.completedChecks[id] = { completedAt: Date.now(), evidence: 'demo-only' };
      }
    },
    setDemoOpeningPosition(state, action) {
      const { map, position } = action.payload;
      if (!['bedroom', 'downstairs', 'village', 'bakery'].includes(map) || !Number.isInteger(position?.x) || !Number.isInteger(position?.y) || !['up', 'down', 'left', 'right'].includes(position.dir)) return;
      state.opening ??= freshOpening();
      state.opening.map = map;
      state.opening.position = position;
    },
    setDemoOpeningFact(state, action) {
      if (!['errand', 'bread', 'delivered', 'roadOpen'].includes(action.payload)) return;
      state.opening ??= freshOpening();
      state.opening.facts ??= {};
      state.opening.facts[action.payload] = true;
    },
    resetDemoOpening(state) {
      state.opening = freshOpening();
      state.completedChecks = Object.fromEntries(Object.entries(state.completedChecks).filter(([id]) => !id.startsWith('opening:')));
    },
  },
});
export const { initializeDemo, setDemoProfile, completeDemoCheck, setDemoOpeningPosition, setDemoOpeningFact, resetDemoOpening } = demoSlice.actions;
export default demoSlice.reducer;
