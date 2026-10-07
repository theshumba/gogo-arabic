import { unknownIn } from '../../../experiments/five/shared/learning.js';
import { NATIVE_WORDS } from './roadCurriculum.js';
const review = 'pending-native-review';
export const GROVE_LABELS = ['nakhla', 'tamr', 'raml'];
export const GROVE_ARTICLES = [
  { id: 'bayt', ar: 'اَلْبَيْتُ', tr: 'al-bayt', en: 'the house' },
  { id: 'khatam', ar: 'اَلْخَاتَمُ', tr: 'al-khātam', en: 'the ring' },
  { id: 'khubz', ar: 'اَلْخُبْزُ', tr: 'al-khubz', en: 'the bread' },
].map((item) => ({ ...item, audio: `grove_the_${item.id}`, source: 'authored definite form of the existing noun; docs/LEARNING-JOURNEY.md#the-oasis-district-by-district; grammar facts checked against MSU Elementary Arabic I 5.3, not copied teaching material', review }));
export const GROVE_REPLIES = {
  yes: { ar: 'نَعَمْ.', tr: 'naʿam', en: 'Yes', audio: 'grove_yes' },
  no: { ar: 'لَا.', tr: 'lā', en: 'No', audio: 'grove_no' },
  tamr: { ar: NATIVE_WORDS.tamr.ar, tr: NATIVE_WORDS.tamr.tr, en: 'dates', audio: 'tamr' },
  maa: { ar: NATIVE_WORDS.maa.ar, tr: NATIVE_WORDS.maa.tr, en: 'water', audio: 'maa' },
  whatDo: { ar: 'مَاذَا أَفْعَلُ؟', tr: 'mādhā afʿalu?', en: 'What shall I do?', audio: 'grove_whatDo' },
  repeat: { ar: 'أَعِدْ، مِنْ فَضْلِكَ.', tr: 'aʿid, min faḍlika', en: 'Repeat, please', audio: 'grove_repeat' },
  thanks: { ar: 'شُكْرًا.', tr: 'shukran', en: 'Thank you', audio: 'shukran' },
};
export const GROVE_TALK = [
  { audio: 'grove_help', ar: 'هَلْ تُسَاعِدُنِي؟', tr: 'hal tusāʿidunī?', en: 'Will you help me?', instruction: 'Offer to help Omar.', choices: ['yes', 'no'], answer: 'yes' },
  { audio: 'grove_wantDates', ar: 'أُرِيدُ تَمْرًا.', tr: 'urīdu tamran', en: 'I would like dates.', instruction: 'Which harvest does Omar need?', choices: ['tamr', 'maa'], answer: 'tamr' },
  { audio: 'grove_myOrder', ar: 'هٰذَا طَلَبِي.', tr: 'hādhā ṭalabī', en: 'This is my order.', instruction: 'Ask a follow-up about what to do.', choices: ['whatDo', 'thanks'], answer: 'whatDo' },
  { audio: 'grove_countDates', ar: 'عُدَّ التَّمْرَ.', tr: 'ʿudda at-tamra', en: 'Count the dates.', instruction: 'Ask Omar to repeat his instruction.', choices: ['repeat', 'thanks'], answer: 'repeat' },
].map((item) => ({ ...item, source: 'authored fusha harvest dialogue, not a quotation; docs/complete-game/groves-reading-addition.md', review }));
export const GROVE_READING_AUDIO = {
  ...Object.fromEntries(GROVE_ARTICLES.map((item) => [item.audio, item])),
  ...Object.fromEntries(GROVE_TALK.map((item) => [item.audio, item])),
  ...Object.fromEntries(['yes', 'no', 'whatDo', 'repeat'].map((id) => [GROVE_REPLIES[id].audio, { ...GROVE_REPLIES[id], source: 'authored fusha reply, not a quotation; docs/complete-game/groves-reading-addition.md', review }])),
};
export const freshGroveReading = () => ({ articleIndex: 0, articleHeard: [], articleSupported: false, labels: [], talkStage: 0, talkHeard: false, talkSupported: false, repetitions: 0, attempts: [], recorded: {} });
export function groveReadingReady(opening, ids, extra = '') {
  const known = opening.profile && opening.profile !== 'beginner' ? null : opening.letters;
  return ids.every((id) => opening.words[id]?.taughtAt && (!known || !unknownIn(NATIVE_WORDS[id].ar + extra, known).length));
}
export function groveStudySpec(kind, id) {
  if (kind === 'article' && GROVE_ARTICLES.some((item) => item.id === id)) return { answer: 'definite', choices: ['noun', 'definite'], task: 'supported-article-study' };
  if (kind === 'label' && GROVE_LABELS.includes(id)) return { answer: id, choices: GROVE_LABELS, task: 'reading-with-world-cues' };
  const turn = kind === 'talk' && ['0','1','2','3'].includes(id) && GROVE_TALK[Number(id)];
  return turn ? { answer: turn.answer, choices: turn.choices, task: 'selected-harvest-conversation' } : null;
}
export function validateGroveReading(value = freshGroveReading()) {
  const fail = () => { throw new Error('This Groves reading record is invalid. Your current game has not changed.'); };
  if (!value || !Number.isInteger(value.articleIndex) || value.articleIndex < 0 || value.articleIndex > 3 || !Number.isInteger(value.talkStage) || value.talkStage < 0 || value.talkStage > 4 || ['articleSupported', 'talkHeard', 'talkSupported'].some((key) => typeof value[key] !== 'boolean') || !Number.isInteger(value.repetitions) || value.repetitions < 0 || value.repetitions > 20) fail();
  if (!Array.isArray(value.articleHeard) || new Set(value.articleHeard).size !== value.articleHeard.length || value.articleHeard.some((id) => !['noun','definite'].includes(id)) || value.articleIndex === 3 && value.articleHeard.length || value.talkStage === 4 && value.talkHeard) fail();
  if (!Array.isArray(value.labels) || new Set(value.labels).size !== value.labels.length || value.labels.some((id) => !GROVE_LABELS.includes(id))) fail();
  if (!Array.isArray(value.attempts) || value.attempts.length > 24 || !value.recorded || typeof value.recorded !== 'object' || Array.isArray(value.recorded)) fail();
  const tokens = new Set(), attempts = value.attempts.map((a) => {
    const spec = groveStudySpec(a?.kind, a?.id);
    if (!spec || !spec.choices.includes(a.selected) || a.correct !== (spec.answer === a.selected) || typeof a.supported !== 'boolean' || typeof a.token !== 'string' || tokens.has(a.token) || !Number.isFinite(a.at)) fail();
    tokens.add(a.token); return { kind: a.kind, id: a.id, selected: a.selected, correct: a.correct, supported: a.kind === 'article' || a.supported, token: a.token, at: a.at, task: spec.task };
  });
  const recorded = {};
  for (const [id, at] of Object.entries(value.recorded)) { if (!['yes','whatDo','repeat'].includes(id) || !Number.isFinite(at)) fail(); recorded[id] = at; }
  return { articleIndex: value.articleIndex, articleHeard: [...value.articleHeard], articleSupported: value.articleSupported, labels: [...value.labels], talkStage: value.talkStage, talkHeard: value.talkHeard, talkSupported: value.talkSupported, repetitions: value.repetitions, attempts, recorded };
}
