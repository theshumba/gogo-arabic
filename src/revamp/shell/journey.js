import { WORDS, openingDueWords } from '../../data/opening/learning.js';
import { NATIVE_TRIALS } from '../../data/oasis/districtTrials.js';
import { MANUSCRIPT_PAGES } from '../story/manuscript.js';
import { wordStatus } from './WordBook.jsx';

// How the game speaks to each kind of player (src/revamp/shell/Moment.jsx and story/opening.js):
// beginners are asked by listening and meet letters one at a time; everyone else is asked by reading;
// readers get Arabic phrases without how to say them or their English.
export const PROFILES = {
  beginner: { title: 'Starting with sounds', text: 'You hear every word before you read it, with how to say it and its meaning in English. Arabic letters come one at a time.' },
  letters: { title: 'Reading with help', text: 'You read words in Arabic, with how to say them and their meaning in English beside them.' },
  reader: { title: 'Reading Arabic', text: 'You read words in Arabic, and Arabic phrases come without how to say them or their English.' },
};

const MASTER_TRIALS = new Set(MANUSCRIPT_PAGES.map((p) => p.trial));
const DISTRICT_TRIALS = Object.entries(NATIVE_TRIALS).filter(([key]) => !MASTER_TRIALS.has(key)).map(([, trial]) => trial.fact);

/** The journey joins the menu once the first word is learned. */
export const anyLearned = (opening) => Object.entries(opening?.words || {}).some(([id, record]) => WORDS[id] && wordStatus(record) === 'learned');

/** Everything the journey screen shows, counted from the save. Nothing here is estimated. */
export function journeyNumbers(opening, at = Date.now()) {
  const o = { facts: {}, words: {}, ...(opening || {}) };
  const found = Object.entries(o.words).filter(([id, record]) => WORDS[id] && record?.heardAt);
  const pages = MANUSCRIPT_PAGES.filter((p) => o.facts[p.fact]);
  const next = MANUSCRIPT_PAGES.find((p) => !o.facts[p.fact]) || null;
  return {
    heard: found.length,
    learned: found.filter(([, record]) => wordStatus(record) === 'learned').length,
    trialsPassed: DISTRICT_TRIALS.filter((fact) => o.facts[fact]).length,
    trialsTotal: DISTRICT_TRIALS.length,
    pages: pages.length,
    pagesTotal: MANUSCRIPT_PAGES.length,
    due: openingDueWords(o, at).length,
    profile: PROFILES[o.profile] ? o.profile : 'beginner',
    next,
  };
}

/** The one next step, from the same numbers. */
export function nextStep(n) {
  if (n.due > 0) return `${n.due} ${n.due === 1 ? 'word is' : 'words are'} ready to review. Choose Review on the menu.`;
  if (n.next) return `Next page: the ${n.next.world}. ${n.next.who} sets the challenge once every word of the ${n.next.short} is strong.`;
  return 'The manuscript is whole. Go back and visit anyone you like: they will be glad to see you.';
}
