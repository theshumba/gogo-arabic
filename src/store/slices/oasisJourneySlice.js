import { createSlice } from '@reduxjs/toolkit';
import { freshOasisJourney } from '../../data/oasis/journey.js';
import { IS_DEMO } from '../../services/playMode.js';
const slice = createSlice({ name: 'oasisJourney', initialState: freshOasisJourney(), reducers: {
  introduceRoadRun(state) { state.road.introduced = true; },
  landRoadStep(state, { payload }) {
    if (payload?.map !== 'northroad') return;
    if (payload.running && state.road.introduced && payload.kind === 'step') state.road.runSteps = Math.min(6, state.road.runSteps + 1);
    if (payload.kind === 'jump') state.road.ledgeCrossed = true;
  },
  findRoadStraw(state) { state.road.strawFound = true; },
  skipDemoRoad(state, { payload }) {
    if (!IS_DEMO) return;
    if (payload === 'run') { state.road.introduced = true; state.road.runSteps = 6; }
    if (payload === 'ledge') state.road.ledgeCrossed = true;
    if (payload === 'straw') state.road.strawFound = true;
  },
  resetDemoRoad() { if (IS_DEMO) return freshOasisJourney(); },
} });
export const { introduceRoadRun, landRoadStep, findRoadStraw, skipDemoRoad, resetDemoRoad } = slice.actions;
export default slice.reducer;
