import { createSlice } from '@reduxjs/toolkit';
import { freshOasisJourney, freshGroves } from '../../data/oasis/journey.js';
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
  resetDemoRoad(state) { if (IS_DEMO) state.road = freshOasisJourney().road; },
  requestGroveRing(state) { state.groves ??= freshGroves(); state.groves.request = true; },
  takeGroveRing(state) { state.groves ??= freshGroves(); if (state.groves.ring === 'missing') state.groves.ring = 'carried'; },
  returnGroveRing(state) { state.groves ??= freshGroves(); if (state.groves.ring === 'carried') state.groves.ring = 'returned'; },
  seeGroveSeedling(state) { state.groves ??= freshGroves(); state.groves.seedlingSeen = true; },
  waterGroveRows(state) { state.groves ??= freshGroves(); state.groves.watered = true; },
  beginGroveCount(state, { payload }) {
    state.groves ??= freshGroves(); const h = state.groves.harvest;
    if (!state.groves.watered || h.order.length || !Array.isArray(payload) || payload.length !== 10 || new Set(payload).size !== 10 || payload.some((n) => !Number.isInteger(n) || n < 1 || n > 10)) return;
    h.order = payload;
  },
  hearGroveCount(state, { payload }) { const h = state.groves?.harvest; if (h && h.order[h.index] === payload) h.heard = true; },
  supportGroveCount(state) { if (state.groves?.harvest) state.groves.harvest.supported = true; },
  fillGroveBasket(state, { payload }) {
    const h = state.groves?.harvest; if (!h?.heard || ![1, -1].includes(payload) || h.index === 10) return;
    h.filled = Math.max(0, Math.min(10, h.filled + payload));
  },
  checkGroveBasket(state, { payload }) {
    const g = state.groves, h = g?.harvest;
    if (IS_DEMO || !h?.heard || !h.order[h.index] || typeof payload?.token !== 'string' || !Number.isFinite(payload.at) || g.attempts.some((a) => a.token === payload.token)) return;
    const correct = h.filled === h.order[h.index];
    g.attempts = [...g.attempts, { token: payload.token, at: payload.at, target: h.order[h.index], selected: h.filled, correct, supported: h.supported, task: 'heard-quantity-with-world-cues' }].slice(-40);
    if (correct) { h.index++; h.heard = false; h.supported = false; h.filled = 0; }
    else h.supported = true;
  },
  takeGroveBasket(state) { const h = state.groves?.harvest; if (h?.index === 10 && !h.delivered) h.carried = true; },
  deliverGroveBasket(state) { const h = state.groves?.harvest; if (h?.carried && !h.delivered) { h.carried = false; h.delivered = true; } },
  skipDemoGroves(state, { payload }) {
    if (!IS_DEMO) return; state.groves ??= freshGroves(); const g = state.groves;
    if (payload === 'seedling') g.seedlingSeen = true;
    if (payload === 'water') g.watered = true;
    if (payload === 'ring' && g.ring === 'missing') g.ring = 'carried';
    if (payload === 'count' && !g.harvest.delivered) g.harvest = { order: [1,2,3,4,5,6,7,8,9,10], index: 10, heard: false, supported: false, filled: 0, carried: true, delivered: false };
    if (payload === 'delivery') { g.harvest = { order: [1,2,3,4,5,6,7,8,9,10], index: 10, heard: false, supported: false, filled: 0, carried: false, delivered: true }; }
  },
  resetDemoGroves(state) { if (IS_DEMO) state.groves = freshGroves(); },
} });
export const { introduceRoadRun, landRoadStep, findRoadStraw, skipDemoRoad, resetDemoRoad } = slice.actions;
export default slice.reducer;
export const { requestGroveRing, takeGroveRing, returnGroveRing, seeGroveSeedling, waterGroveRows, beginGroveCount, hearGroveCount, supportGroveCount, fillGroveBasket, checkGroveBasket, takeGroveBasket, deliverGroveBasket, skipDemoGroves, resetDemoGroves } = slice.actions;
export const waterGroves = () => (dispatch, getState) => {
  const state = getState(), map = IS_DEMO ? state.demo.opening?.map : state.opening.map;
  if (map === 'datefarm' && state.oasisLife.town?.channelRepaired) dispatch(waterGroveRows());
};
