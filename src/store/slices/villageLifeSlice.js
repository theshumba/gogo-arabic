import { createSlice } from '@reduxjs/toolkit';
import { freshVillageLife, pondTarget, stockTarget, POND_WORDS, HOST_TURNS } from '../../data/oasis/villageLife.js';
import { IS_DEMO } from '../../services/playMode.js';
const record = (state, action, activity, prompt, correct, assisted) => {
  const { token, at, selected } = action;
  if (IS_DEMO) return true;
  if (typeof token !== 'string' || !token.length || token.length > 128 || !Number.isFinite(at) || at <= 0 || state.attempts.some((entry) => entry.token === token)) return false;
  state.attempts.push({ token, at, activity, prompt, selected, correct, assisted, context: { pond: 'pondedge', stock: 'noorhome', host: 'salmahome' }[activity], modality: 'heard-with-world-cues' });
  state.attempts = state.attempts.slice(-48);
  return true;
};
const slice = createSlice({ name: 'villageLife', initialState: freshVillageLife(), reducers: {
  beginPondWalk(state, { payload }) {
    if (state.pond.order.length || !Array.isArray(payload) || payload.length !== 3 || new Set(payload).size !== 3 || payload.some((word) => !POND_WORDS.includes(word))) return;
    state.pond.order = payload;
  },
  hearVillagePrompt(state, { payload }) {
    const { activity, prompt } = payload || {};
    if (activity === 'pond' && prompt && prompt === pondTarget(state)) state.pond.heard = true;
    if (activity === 'stock' && prompt && prompt === stockTarget(state)) state.stock.heard = prompt;
    if (activity === 'host' && prompt && prompt === HOST_TURNS[state.host.stage]?.audio) state.host.heard = true;
  },
  supportVillagePrompt(state, { payload }) { if (['pond', 'stock', 'host'].includes(payload)) state[payload].assisted = true; },
  observePond(state, { payload }) {
    if (!state.pond.heard || !POND_WORDS.includes(payload?.selected) || payload.map !== 'pondedge') return;
    const target = pondTarget(state), correct = payload.selected === target;
    if (!record(state, payload, 'pond', target, correct, state.pond.assisted)) return;
    state.pond.lastCorrect = correct;
    if (correct) { state.pond.index++; state.pond.heard = false; state.pond.assisted = false; state.pond.complete = state.pond.index === 3; } else state.pond.assisted = true;
  },
  placeNoorStock(state, { payload }) {
    const target = stockTarget(state);
    if (!target || state.stock.heard !== target || !['jarra', 'zabib', 'tamr'].includes(payload?.selected)) return;
    const correct = payload.selected === target;
    if (!record(state, payload, 'stock', target, correct, state.stock.assisted)) return;
    state.stock.lastCorrect = correct;
    if (correct) { state.stock.placed.push(target); state.stock.heard = null; state.stock.assisted = false; state.stock.complete = state.stock.placed.length === 2; } else state.stock.assisted = true;
  },
  answerVillageHost(state, { payload }) {
    const turn = HOST_TURNS[state.host.stage];
    if (!turn || !state.host.heard || !turn.choices?.includes(payload?.selected)) return;
    const correct = payload.selected === turn.answer;
    if (!record(state, payload, 'host', turn.audio, correct, state.host.assisted || Boolean(turn.modelReply))) return;
    state.host.lastCorrect = correct;
    if (correct) { state.host.stage++; state.host.heard = false; state.host.assisted = false; state.host.waterServed = state.host.stage >= 3; } else state.host.assisted = true;
  },
  finishVillageHost(state) { if (state.host.stage === 3 && state.host.heard) { state.host.stage = 4; state.host.heard = false; state.host.complete = true; } },
  skipVillageActivity(state, { payload }) {
    if (!IS_DEMO) return;
    if (payload === 'pond') state.pond = { ...freshVillageLife().pond, order: POND_WORDS, index: 3, complete: true };
    if (payload === 'stock') state.stock = { ...freshVillageLife().stock, placed: ['jarra', 'zabib'], complete: true };
    if (payload === 'host') state.host = { ...freshVillageLife().host, stage: 4, waterServed: true, complete: true };
  },
  resetDemoVillageVisits() { if (IS_DEMO) return freshVillageLife(); },
} });
export const { beginPondWalk, hearVillagePrompt, supportVillagePrompt, observePond, placeNoorStock, answerVillageHost, finishVillageHost, skipVillageActivity, resetDemoVillageVisits } = slice.actions;
export default slice.reducer;
