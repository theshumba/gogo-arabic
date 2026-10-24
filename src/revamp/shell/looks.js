import { LOOK_KEY } from './save.js';

// The looks a player can pick for themselves, all faceless 16x24 walkers from the cast atlas
// (public/assets/opening/people.png, 16 frames a row: down, left, right, up, four steps each).
// Row 0 is the original player; the others are rows no rebuilt place uses, so nobody in the
// world looks like you. `cast` is the row's name in placements.json peopleRows (checked by a test).
export const PLAYER_LOOKS = [
  { id: 'hijab', row: 0, cast: 'amal', label: 'Hijab and dress' },
  { id: 'kufi', row: 106, cast: 'hamidcaretaker', label: 'Kufi and tunic' },
  { id: 'ghutra', row: 212, cast: 'quayadilsailor', label: 'Ghutra and thobe' },
  { id: 'patterned', row: 140, cast: 'muniraguest', label: 'Patterned hijab' },
  { id: 'bare', row: 214, cast: 'quayfadilclerk', label: 'Bare head and thobe' },
  { id: 'khimar', row: 213, cast: 'quaybasmakeeper', label: 'Khimar and dress' },
];
export const DEFAULT_LOOK = PLAYER_LOOKS[0];
export const lookById = (id) => PLAYER_LOOKS.find((l) => l.id === id) || DEFAULT_LOOK;

export function readLook(storage = globalThis.localStorage) {
  try { return lookById(storage?.getItem(LOOK_KEY)); } catch { return DEFAULT_LOOK; }
}

export function writeLook(id, storage = globalThis.localStorage) {
  try { storage?.setItem(LOOK_KEY, lookById(id).id); } catch { /* not remembered this time */ }
}

export const CAST_URL = `${import.meta.env.BASE_URL}assets/opening/people.png`;
export const DIRECTIONS = ['down', 'left', 'up', 'right'];
const COLUMN = { down: 0, left: 1, right: 2, up: 3 };
// Source rectangle of one walking frame in the atlas.
export const frameRect = (row, dir = 'down', step = 0) => ({ x: (COLUMN[dir] * 4 + step) * 16, y: row * 24, w: 16, h: 24 });
