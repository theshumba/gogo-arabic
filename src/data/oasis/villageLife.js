import { householdBreadServed } from './life.js';

export const POND_WORDS = ['birka', 'nakhla', 'sakhra'];
export const STOCK_WORDS = ['jarra', 'zabib'];
export const HOST_TURNS = [
  { id: 'greeting', audio: 'salam', answer: 'salamReply', choices: ['salamReply', 'sabahReply', 'shukran'], title: 'Answer Jaddah’s greeting', type: 'phrase' },
  { id: 'request', audio: 'wantWater', answer: 'maa', choices: ['maa', 'khubz', 'tamr'], title: 'Listen to what Jaddah would like', type: 'word' },
  { id: 'offering', audio: 'tafaddali', answer: 'tafaddali', choices: ['tafaddali', 'shukran', 'salamReply'], title: 'Offer the water', type: 'phrase', modelReply: true },
  { id: 'thanks', audio: 'shukran', answer: null, title: 'Hear Jaddah’s thanks', type: 'heard' },
];
export const freshVillageLife = () => ({ version: 1,
  pond: { order: [], index: 0, heard: false, assisted: false, complete: false, lastCorrect: null },
  stock: { placed: [], heard: null, assisted: false, complete: false, lastCorrect: null },
  host: { stage: 0, heard: false, assisted: false, waterServed: false, complete: false, lastCorrect: null },
  attempts: [],
});
export const pondTarget = (village) => village.pond.order[village.pond.index] || null;
export const stockTarget = (village) => STOCK_WORDS.find((word) => !village.stock.placed.includes(word)) || null;
export function villageObjective(map, village, town, deliveryMinute = null) {
  if (map === 'pondedge') return village.pond.complete ? 'The picnic is ready. Visit Layla or follow the path north back to the village.' : village.pond.order.length ? village.pond.heard ? 'Find the thing Layla said. Walk up and look at it.' : 'Visit Layla or the picnic table to hear the next word.' : 'Meet Layla beside the picnic table for a listening walk.';
  if (map === 'salmahome') return village.host.complete ? 'Jaddah remembers your visit. The water is on the table; the mat leads back outside.' : 'Greet Jaddah beside the low table and share water.';
  if (map === 'noorhome') return village.stock.complete ? 'Noor’s goods are on their shelves. Return through the mat, or visit again after the stall closes.' : 'Look at the workbench and help prepare Noor’s stall goods.';
  if (map === 'hassanhome') return householdBreadServed(town, deliveryMinute) ? 'Today’s bread reached the family table. Look at it to hear how the neighbours remember your help.' : town?.lastDeliveryDay === Math.floor(town?.minute / 1440) ? 'Today’s bread is on its way from the workyard. Look at the family table or visit again shortly.' : 'Look at the family table, then visit Hassan and Yasmin in the workyard.';
  return null;
}

export function validateVillageLife(value) {
  const fail = () => { throw new Error('This village visit record is invalid. Your current game has not changed.'); };
  const bools = (object, keys) => object && keys.every((key) => typeof object[key] === 'boolean');
  const answer = (value) => value === null || typeof value === 'boolean';
  if (!value || value.version !== 1 || !Array.isArray(value.attempts) || value.attempts.length > 48) return fail();
  const { pond, stock, host } = value;
  if (!bools(pond, ['heard', 'assisted', 'complete']) || !answer(pond.lastCorrect) || !Array.isArray(pond.order) || ![0, 3].includes(pond.order.length) || new Set(pond.order).size !== pond.order.length || pond.order.some((word) => !POND_WORDS.includes(word)) || !Number.isInteger(pond.index) || pond.index < 0 || pond.index > pond.order.length || pond.complete !== (pond.index === 3) || (pond.heard && !pondTarget(value))) return fail();
  if (!bools(stock, ['assisted', 'complete']) || !answer(stock.lastCorrect) || !Array.isArray(stock.placed) || new Set(stock.placed).size !== stock.placed.length || stock.placed.some((word) => !STOCK_WORDS.includes(word)) || stock.complete !== (stock.placed.length === 2) || stock.heard !== null && stock.heard !== stockTarget(value)) return fail();
  if (!bools(host, ['heard', 'assisted', 'waterServed', 'complete']) || !answer(host.lastCorrect) || !Number.isInteger(host.stage) || host.stage < 0 || host.stage > 4 || host.waterServed !== (host.stage >= 3) || host.complete !== (host.stage === 4) || host.complete && host.heard) return fail();
  const tokens = new Set();
  const attempts = value.attempts.map((entry) => {
    if (!entry || !['pond', 'stock', 'host'].includes(entry.activity) || typeof entry.token !== 'string' || !entry.token.length || entry.token.length > 128 || tokens.has(entry.token) || typeof entry.prompt !== 'string' || typeof entry.selected !== 'string' || !['pondedge', 'noorhome', 'salmahome'].includes(entry.context) || !Number.isFinite(entry.at) || entry.at <= 0 || !bools(entry, ['correct', 'assisted']) || entry.modality !== 'heard-with-world-cues') return fail();
    const turn = HOST_TURNS.find((item) => item.audio === entry.prompt && item.answer);
    const prompts = entry.activity === 'pond' ? POND_WORDS : entry.activity === 'stock' ? STOCK_WORDS : HOST_TURNS.filter((item) => item.answer).map((item) => item.audio);
    const choices = entry.activity === 'pond' ? POND_WORDS : entry.activity === 'stock' ? [...STOCK_WORDS, 'tamr'] : turn?.choices || [];
    const expected = entry.activity === 'host' ? turn?.answer : entry.prompt;
    if (!prompts.includes(entry.prompt) || !choices.includes(entry.selected) || entry.correct !== (entry.selected === expected) || entry.context !== ({ pond: 'pondedge', stock: 'noorhome', host: 'salmahome' })[entry.activity]) return fail();
    tokens.add(entry.token);
    return Object.fromEntries(['activity', 'token', 'prompt', 'selected', 'context', 'at', 'correct', 'assisted', 'modality'].map((key) => [key, entry[key]]));
  });
  const pick = (source, defaults) => Object.fromEntries(Object.keys(defaults).map((key) => [key, source[key]]));
  return { version: 1, pond: pick(pond, freshVillageLife().pond), stock: pick(stock, freshVillageLife().stock), host: pick(host, freshVillageLife().host), attempts };
}
