import { createSlice } from '@reduxjs/toolkit';
import { freshOasisLife, townAtMinute, alignTown, performOasisWork, previewCourtyardImport } from '../../data/oasis/life.js';
import { IS_DEMO } from '../../services/playMode.js';
const slice = createSlice({ name: 'oasisLife', initialState: freshOasisLife(), reducers: {
  startOasisLife(state, { payload }) { if (!state.town) state.town = townAtMinute(payload); },
  resetDemoOasisWork(_state, { payload }) { if (IS_DEMO) return { ...freshOasisLife(), town: townAtMinute(payload) }; },
  supplyDemoOasisWork(state) { if (IS_DEMO && state.town) state.town.stock = { flour: 3, water: 3, bread: 3 }; },
  syncOasisMinute(state, { payload }) { if (state.town) state.town = alignTown(state.town, payload); },
  doOasisWork(state, { payload }) {
    if (!state.town) return;
    const result = performOasisWork(state.town, payload.action, payload.map);
    if (result.state.deliveries > state.town.deliveries) state.deliveryMinute = result.state.minute;
    state.town = result.state; state.lastResult = result.message;
  },
  saveOasisWorker(state, { payload }) {
    const { id, position } = payload || {};
    if (!['yasmin', 'omar', 'hassan'].includes(id) || !Number.isInteger(position?.x) || !Number.isInteger(position?.y) || !['up', 'down', 'left', 'right'].includes(position.dir)) return;
    state.workers[id] = position;
  },
  importCourtyard(state, { payload }) {
    const { town, sourceMinute } = previewCourtyardImport(payload.text, payload.minute);
    const { importBackup, ...previous } = JSON.parse(JSON.stringify(state));
    return { ...freshOasisLife(), town, importBackup: previous, importSource: { key: 'gogo-living-courtyard-v1', sourceMinute, importedAt: payload.at } };
  },
  undoCourtyardImport(state, { payload }) {
    if (!state.importBackup) return;
    const previous = state.importBackup;
    return { ...previous, town: previous.town ? alignTown(previous.town, payload) : null };
  },
} });
export const { startOasisLife, syncOasisMinute, doOasisWork, saveOasisWorker, importCourtyard, undoCourtyardImport, resetDemoOasisWork, supplyDemoOasisWork } = slice.actions;
export default slice.reducer;
