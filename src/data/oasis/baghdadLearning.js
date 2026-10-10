import { normalizeModelReply } from '../opening/modelReply.js';
import { BAGHDAD_STUDIES } from './baghdadCurriculum.js';
import { BAGHDAD_LINES, baghdadConversation, baghdadTurn } from './baghdad.js';
export const BAGHDAD_CONVERSATION_WORDS = Object.fromEntries([['request', 'baghdadarrival'], ['paper', 'baghdadpaperlane'], ['copy', 'baghdadcopyroom'], ['correction', 'baghdadcomparisonroom'], ['reader', 'baghdadreadingcourt']].map(([phase, map]) => [phase, BAGHDAD_STUDIES[map].words]));
export const baghdadProfile = opening => ['beginner', 'letters', 'reader'].includes(opening?.profile) ? opening.profile : 'beginner';
export const baghdadModality = (opening, id) => opening?.words?.[id]?.primary || (baghdadProfile(opening) === 'beginner' ? 'listen' : 'read');
export function baghdadWordsTaught(opening, state, demo = false) {
  return demo === true || (BAGHDAD_CONVERSATION_WORDS[state.phase] || []).every(id => {
    const w = opening?.words?.[id];
    return Boolean(w?.taughtAt && w.modalities?.[baghdadModality(opening, id)]?.taughtAt);
  });
}
export function baghdadCanWrite(opening, state, demo = false) {
  const t = baghdadTurn(state);
  return Boolean(t?.familiarWrite && baghdadProfile(opening) !== 'beginner' && state.practised.includes(t.answer) && (demo === true || (BAGHDAD_CONVERSATION_WORDS[state.phase] || []).every(id => opening?.words?.[id]?.modalities?.read?.taughtAt)));
}
export const writtenBaghdadReply = (state, text) => typeof text === 'string' && text.length <= 600 ? baghdadTurn(state)?.choices.find(id => normalizeModelReply(BAGHDAD_LINES[id].ar) === normalizeModelReply(text)) || null : null;
export function baghdadExchangeContext(state, moment) {
  return `${moment.id}:${moment.map}:${state.variant}:${state.phase}:${state.turn}:${state.revision}`;
}
export function baghdadRequiredWord(opening, state) {
  return (BAGHDAD_CONVERSATION_WORDS[state.phase] || []).find(id => !opening?.words?.[id]?.taughtAt || !opening.words[id].modalities?.[baghdadModality(opening, id)]?.taughtAt) || null;
}
export const baghdadFamiliarReplyIds = () => [...new Set(Object.values(BAGHDAD_LINES).map(line => line.id))];
