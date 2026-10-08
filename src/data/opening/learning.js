import { createEmptyCard, fsrs, generatorParameters, Rating } from 'ts-fsrs';
import { ALPHABET, DISTRICT } from '../../../experiments/five/shared/data.js';
import { NATIVE_WORDS as WORDS, NATIVE_LETTERS as LETTERS, nativeLetterFor } from '../oasis/roadCurriculum.js';

import { SPRING_DISTRICT } from '../oasis/springCurriculum.js';
import { GROVE_DISTRICT } from '../oasis/groveCurriculum.js';
export { WORDS, LETTERS, DISTRICT };
export const OPENING_REVIEW_DELAY = 45000;
export const OPENING_RETRY_DELAY = 30000;
const scheduler = fsrs(generatorParameters({ enable_fuzz: false }));
export const freshOpeningLearning = () => ({ version: 1, started: false, map: 'bedroom', position: { x: 7, y: 3, dir: 'down' },
  profile: null, facts: {}, words: {}, letters: {}, exchanges: {}, requests: [], attempts: [], trial: null, trialHistory: [], showSupport: true });

// Early local Farm Village saves used a second ID for the existing Craft Streets tool.
// Keep each existing canonical modality authoritative, without adding attempts or strength.
export function reuseOpeningToolWord(opening) {
  const old = opening?.words?.adaa;
  const hasTrialAlias = trial => trial?.words?.includes('adaa') || trial?.missed?.includes('adaa');
  if (!old && !hasTrialAlias(opening?.trial) && !opening?.trialHistory?.some(hasTrialAlias)) return opening;
  const words = { ...opening.words };
  if (old) {
    const current = words.adah || {};
    words.adah = { ...old, ...current, modalities: { ...old.modalities, ...current.modalities } };
    delete words.adaa;
  }
  const canonicalTrial = trial => !hasTrialAlias(trial) ? trial : {
    ...trial,
    ...(trial.words ? { words: trial.words.map(id => id === 'adaa' ? 'adah' : id) } : {}),
    ...(trial.missed ? { missed: trial.missed.map(id => id === 'adaa' ? 'adah' : id) } : {}),
  };
  return { ...opening, words, trial: canonicalTrial(opening.trial), trialHistory: opening.trialHistory?.map(canonicalTrial) };
}

export function knownOpeningLetters(opening) {
  // Self-reported reading support is distinct from verified letter attempts.
  return opening.profile && opening.profile !== 'beginner' ? Object.fromEntries(ALPHABET.map((letter) => [letter, true])) : opening.letters;
}
export function nextOpeningLetter(opening, id) {
  if (id === 'tibn' && (!opening.facts.roadOpen || !opening.words?.tibn?.taughtAt)) return null;
  return opening.profile === 'beginner' ? nativeLetterFor(id, knownOpeningLetters(opening)) : null;
}
export function wordModality(opening, id) { return opening.words[id]?.primary || (opening.profile === 'beginner' || !opening.profile ? 'listen' : 'read'); }
export function modalityStrength(record, at = Date.now()) {
  if (!record?.delayedRecallAt || !record.lastCorrect || !(record.card?.reps > 0) || !(record.card?.stability > 0)) return 0;
  const last = new Date(record.card.last_review);
  if (!Number.isFinite(last.getTime()) || last.getTime() > at) return 0;
  try { return Number(scheduler.get_retrievability(record.card, new Date(at), false)) || 0; } catch { return 0; }
}
export function openingProgress(opening, at = Date.now(), district = DISTRICT) {
  const taught = district.words.filter((id) => opening.words[id]?.taughtAt);
  const strong = taught.filter((id) => modalityStrength(opening.words[id].modalities?.[wordModality(opening, id)], at) >= district.strong);
  return { total: district.words.length, taught: taught.length, strong: strong.length, ratio: strong.length / district.words.length,
    ready: taught.length === district.words.length && strong.length / district.words.length >= district.strong };
}
export function openingDueWords(opening, at = Date.now()) {
  return Object.keys(WORDS).filter((id) => {
    const word = opening.words[id], record = word?.modalities?.[wordModality(opening, id)];
    return word?.taughtAt && (record?.dueAt ?? word.taughtAt + OPENING_REVIEW_DELAY) <= at;
  }).sort((a, b) => (opening.words[a].modalities?.[wordModality(opening, a)]?.dueAt || 0) - (opening.words[b].modalities?.[wordModality(opening, b)]?.dueAt || 0));
}
export function applyOpeningAnswer(opening, { id, modality, correct, assisted = false, at, token, context, kind = 'practice' }) {
  const word = opening.words[id];
  if (!word?.taughtAt || !['listen', 'read'].includes(modality) || !Number.isFinite(at) || at < word.taughtAt || typeof token !== 'string' || opening.attempts.includes(token)) return false;
  if (!word.modalities[modality]?.taughtAt) return false;
  const record = word.modalities[modality];
  if (record.card?.last_review && new Date(record.card.last_review).getTime() > at) return false;
  opening.attempts = [...opening.attempts, token].slice(-256);
  if (assisted) { record.assisted = (record.assisted || 0) + 1; record.lastSupportAt = at; record.dueAt = at + OPENING_REVIEW_DELAY; return true; }
  const previous = record.card || createEmptyCard(new Date(at));
  const result = scheduler.repeat(previous, new Date(at))[correct ? Rating.Good : Rating.Again];
  record.card = JSON.parse(JSON.stringify(result.card));
  const delayed = at >= Math.max(word.taughtAt, record.lastSupportAt || 0, record.lastIndependentAt || 0) + OPENING_REVIEW_DELAY;
  record.independent = (record.independent || 0) + 1; record.lastCorrect = Boolean(correct); record.lastIndependentAt = at;
  if (correct && delayed) record.delayedRecallAt = at;
  if (!correct) delete record.delayedRecallAt;
  if (correct && context && context !== word.context) record.contextRecallAt = at;
  record.dueAt = !correct ? at + OPENING_RETRY_DELAY : !record.delayedRecallAt ? at + OPENING_REVIEW_DELAY : new Date(result.card.due).getTime();
  record.lastKind = kind;
  return true;
}

export const groveProgress = (opening, at = Date.now()) => openingProgress(opening, at, GROVE_DISTRICT);

export function springProgress(opening, at = Date.now()) { return openingProgress(opening, at, SPRING_DISTRICT); }
