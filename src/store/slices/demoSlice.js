import { createSlice } from '@reduxjs/toolkit';

const demoSlice = createSlice({
  name: 'demo',
  initialState: { version: 1, initialized: false, profile: 'beginner', completedChecks: {} },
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
  },
});
export const { initializeDemo, setDemoProfile, completeDemoCheck } = demoSlice.actions;
export default demoSlice.reducer;
