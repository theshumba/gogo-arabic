import { WORDS } from '../../data/opening/learning.js';
import { resetOpening } from '../../store/slices/openingSlice.js';
import { SETTINGS_KEY } from './settings.js';

// The rebuilt game's own save: the `opening` slice (kept by redux-persist) plus these keys.
export const SAVE_PREFIX = 'gogo-revamp:';
export const PLACE_KEY = 'gogo-revamp:place';
export const SEEN_KEY = 'gogo-revamp:last-seen';
export const LOOK_KEY = 'gogo-revamp:look';
// Settings belong to the player, not to one journey: a new game keeps them.
export const SOUND_KEY = 'gogo-revamp:sound-off';
export const KEPT_KEYS = [SETTINGS_KEY, SOUND_KEY];

const local = () => globalThis.localStorage;

export function readPlace(built, first, storage = local()) {
  try {
    const saved = JSON.parse(storage?.getItem(PLACE_KEY) || 'null');
    if (saved && built.includes(saved.id)) return saved;
  } catch { /* private window or blocked storage: start fresh */ }
  return { id: first, position: null };
}

export function writePlace(id, position, storage = local()) {
  try { storage?.setItem(PLACE_KEY, JSON.stringify({ id, position })); } catch { /* not saved this time */ }
}

export const heardWords = (opening) => Object.keys(opening?.words || {}).filter((id) => WORDS[id] && opening.words[id]?.heardAt);

// A save exists once the player has been somewhere, heard a word or moved the story on.
export function hasSave(opening, storage = local()) {
  let place = null;
  try { place = storage?.getItem(PLACE_KEY); } catch { /* storage blocked */ }
  return Boolean(place) || heardWords(opening).length > 0 || Object.values(opening?.facts || {}).some(Boolean);
}

// New game: a fresh opening slice and every gogo-revamp key gone, except the settings.
export function wipeSave(dispatch, storage = local()) {
  dispatch(resetOpening());
  try {
    const keys = [];
    for (let i = 0; i < storage.length; i += 1) keys.push(storage.key(i));
    keys.filter((k) => k?.startsWith(SAVE_PREFIX) && !KEPT_KEYS.includes(k)).forEach((k) => storage.removeItem(k));
  } catch { /* storage blocked: nothing else to clear */ }
}

// The word of the day: one of the words the player has met, the same all day, a different one
// tomorrow. On a fresh save, the book on the shelf at home.
export const STARTER_WORD = 'kitab';
export function wordOfTheDay(opening, now = Date.now()) {
  const met = heardWords(opening).sort();
  if (!met.length) return { id: STARTER_WORD, met: false };
  const d = new Date(now);
  const day = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
  return { id: met[day % met.length], met: true };
}

// Where the save is, for the Continue button: the place name from its place.json.
export async function placeLabel(id) {
  try {
    const res = await fetch(`${import.meta.env.BASE_URL}revamp/places/${id}/place.json`);
    if (!res.ok) return null;
    const place = await res.json();
    return { label: place.label, labelAr: place.labelAr };
  } catch { return null; }
}
