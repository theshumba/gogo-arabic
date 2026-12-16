import { CAMPAIGN_WORLDS } from '../../data/oasis/campaignJourney.js';

// The eight manuscript pages, one per world, in story order. Each master scholar gives a page when
// their challenge is passed (the fact). `line` is what the page stands for and `next` is where the road
// goes, both taken word for word from the master's own lines in their story file (checked by
// src/revamp/__tests__/manuscript.test.js). `short` is how Sakina names the world in the manuscript hall.
const PAGES = [
  { id: 'oasis', short: 'Oasis', fact: 'oasisMasterPassed', trial: 'oasisMaster', who: 'Nabil', whoAr: 'نَبِيل', place: 'caravan-road', talk: 'nabil', file: 'caravan.js',
    line: 'Every word of the Oasis, and not one missed.', next: 'Beyond these stones is the Ancient Library, and its scholars are expecting you.' },
  { id: 'library', short: 'Library', fact: 'libraryMasterPassed', trial: 'libraryMaster', who: 'Ilyas', whoAr: 'إِلْيَاس', place: 'archive-gate', talk: 'ilyas', file: 'archives.js',
    line: 'Every word of the Library.', next: 'The Desert Marketplace lies beyond, when its road is open.' },
  { id: 'market', short: 'Marketplace', fact: 'marketMasterPassed', trial: 'marketMaster', who: 'Tahir', whoAr: 'طَاهِر', place: 'contract-room', talk: 'tahir', file: 'marketplace.js',
    line: 'Every word of the Marketplace.', next: 'The Farmland road begins at the council court.' },
  { id: 'farmland', short: 'Farmland', fact: 'farmlandMasterPassed', trial: 'farmlandMaster', who: 'Akram', whoAr: 'أَكْرَم', place: 'seed-library', talk: 'akram', file: 'farmland.js',
    line: 'Every word of the Farmland.', next: 'The camp road leads to the Bedouin Camp.' },
  { id: 'camp', short: 'Camp', fact: 'campMasterPassed', trial: 'campMaster', who: 'Sufyan', whoAr: 'سُفْيَان', place: 'council-tent', talk: 'sufyan', file: 'camp.js',
    line: 'Every word of the camp.', next: 'The road west climbs to the mountains.' },
  { id: 'mountain', short: 'Mountain', fact: 'mountainMasterPassed', trial: 'mountainMaster', who: 'Adila', whoAr: 'عَادِلَة', place: 'scholar-house', talk: 'adila', file: 'mountain.js',
    line: 'Every word of the mountain.', next: 'The pass leads down to the coast.' },
  { id: 'coast', short: 'Coast', fact: 'coastalMasterPassed', trial: 'coastalMaster', who: 'Maryam', whoAr: 'مَرْيَم', place: 'coastal-scholar-room', talk: 'maryam', file: 'coast.js',
    line: 'Every word of the coast.', next: 'The land road leads on to the palace.' },
  { id: 'palace', short: 'Palace', fact: 'royalMasterPassed', trial: 'palaceMaster', who: 'Rashida', whoAr: 'رَشِيدَة', place: 'palace-scholar-room', talk: 'rashida', file: 'palace.js',
    line: 'Every word of the palace.', next: 'Take it to Sakina in the manuscript hall, and see the whole manuscript together.' },
];
const ORDINALS = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth'];
const ARABIC_DIGITS = '٠١٢٣٤٥٦٧٨٩';

export const MANUSCRIPT_PAGES = PAGES.map((p, i) => ({ ...p, n: i + 1, world: CAMPAIGN_WORLDS[i].name, ordinal: ORDINALS[i], numeral: ARABIC_DIGITS[i + 1] }));
export const MANUSCRIPT_AR = 'مَخْطُوطَةٌ';

export const pageById = (id) => MANUSCRIPT_PAGES.find((p) => p.id === id) || null;
export const pageForTrial = (trial) => MANUSCRIPT_PAGES.find((p) => p.trial === trial) || null;
export const pageForTalk = (place, key) => MANUSCRIPT_PAGES.find((p) => p.place === place && p.talk === key) || null;
export const pagesEarned = (opening) => MANUSCRIPT_PAGES.filter((p) => opening?.facts?.[p.fact]).length;

/** Every page slot as the book shows it: earned, reached (its world's road is open) or ahead. */
export function manuscriptSlots(opening) {
  const facts = opening?.facts || {};
  return MANUSCRIPT_PAGES.map((p, i) => ({
    ...p,
    state: facts[p.fact] ? 'earned' : i === 0 || facts[MANUSCRIPT_PAGES[i - 1].fact] ? 'reached' : 'ahead',
  }));
}

// Which pages the player has watched arrive. Kept beside the place save; if storage is blocked,
// this visit still remembers them so a page never arrives twice in one sitting.
const SEEN_KEY = 'gogo-revamp:pages-seen';
const seenNow = new Set();
export const clearSeenPages = () => seenNow.clear();
function readSeen() {
  try { return new Set([...JSON.parse(localStorage.getItem(SEEN_KEY) || '[]'), ...seenNow]); } catch { return new Set(seenNow); }
}
export const pageSeen = (id) => readSeen().has(id);
export function markPageSeen(id) {
  seenNow.add(id);
  try { localStorage.setItem(SEEN_KEY, JSON.stringify([...readSeen()])); } catch { /* remembered for this visit only */ }
}

/** The page step to show now, if a master challenge has just been passed and its page not yet seen. */
export function earnedPageStep(opening) {
  if (opening?.trial?.status !== 'passed') return [];
  const page = pageForTrial(opening.trial.district);
  return page && opening.facts?.[page.fact] && !pageSeen(page.id) ? [{ kind: 'pageEarned', page: page.id }] : [];
}
