// Outside Careers, read just the passport for perks. The work dialogue
// belongs to the Careers screen and need never load for other activities.
import { cleanShelf } from './souvenirs.js';
import { restoreCases } from './service.js';
import { cleanChoices } from './lessons.js';
import { eligible, pinLevel } from './exhibitions.js';
import { limits } from './skills.js';
import { domains, validCount } from './practice.js';
import { blankJob } from './fieldwork.js';
import { careers } from './guilds.js';
export const key = 'gogo-revamp:careers-v1';
export const backgrounds = [
  ['Caravan helper', 'Start with 4 extra energy'],
  ['Market runner', 'Earn 1 extra token per order'],
  ['School assistant', 'Gain 1 extra point every 4 orders'],
  ['Workshop apprentice', 'Raise resource capacity by 1 and earn 2 units per correct order'],
  ['Courtyard host', 'Earn 1 extra career XP on commissions with a partner'],
  ['Trail reader', 'Allow 2 extra moves for gold on every commission'],
];
export const initial = { career: 0, background: null, books: {} };
function cleanRuns(raw) {
  const runs = {};
  for (const spec of [0, 1, 2, 3, 4, 5]) {
    const run = raw?.[spec];
    if (
      !Array.isArray(run?.moves) ||
      run.moves.length > 180 ||
      run.moves.some((n) => !validCount(n) || n >= 25)
    )
      continue;
    runs[spec] = {
      moves: run.moves,
      hints: validCount(run.hints) ? run.hints : 0,
      clue: run.clue === true,
      boost: run.boost === true,
      ultimate: run.ultimate === true,
      guided: validCount(run.guided) && run.guided <= 3 ? run.guided : 0,
    };
  }
  return runs;
}
function checked(b, career) {
  const tuple = (a, n, max) =>
    Array.isArray(a) && a.length === n && a.every((v) => validCount(v) && v <= max);
  if (
    !b ||
    ![b.earned, b.orders, b.spent, b.tokens, b.sequence, b.study, b.rest].every(validCount) ||
    !tuple(b.ranks, 12, 10) ||
    !tuple(b.gear, 3, 5) ||
    b.gear[2] > 1
  )
    return null;
  const out = { ...blankJob(), ...b };
  if ('workshops' in b) out.workshops = restoreCases(b.workshops, career);
  if ('learned' in b) out.learned = cleanChoices(b, career);
  for (const [key, max] of Object.entries({
    focus: 2,
    prestige: limits.prestige,
    power: limits.resource,
    tools: 3,
    equipped: 2,
  })) {
    if (!validCount(out[key]) || out[key] > max) out[key] = blankJob()[key];
  }
  if (out.equipped && !(out.tools & out.equipped)) out.equipped = 0;
  if (!tuple(out.completed, 3, Number.MAX_SAFE_INTEGER)) out.completed = [0, 0, 0];
  if (!tuple(out.ratings, 3, 3)) out.ratings = [0, 0, 0];
  if (
    !tuple(out.shown, 3, Number.MAX_SAFE_INTEGER) ||
    out.shown.some((v, i) => v > out.completed[i])
  )
    out.shown = [0, 0, 0];
  if (!tuple(out.showcase, 3, 3)) out.showcase = [0, 0, 0];
  out.showcase = out.showcase.map((n, i) => (out.shown[i] ? n : 0));
  out.exhibit = out.exhibit === true && eligible(out);
  out.dispatches = cleanRuns(out.dispatches);
  if (
    out.last &&
    ![
      out.last.spec,
      out.last.stars,
      out.last.xp,
      out.last.tokens,
      out.last.moves,
      out.last.helping,
    ].every(validCount)
  )
    delete out.last;
  return out;
}
export function readPassport(raw, restoreRequests) {
  try {
    const s = JSON.parse(raw);
    if (
      !s ||
      !validCount(s.career) ||
      !careers[s.career] ||
      !(s.background === null || (validCount(s.background) && backgrounds[s.background])) ||
      !s.books ||
      typeof s.books !== 'object' ||
      Array.isArray(s.books)
    )
      return initial;
    const books = {};
    for (const [id, b] of Object.entries(s.books)) {
      if (!validCount(+id) || id !== String(+id) || !careers[id]) continue;
      const clean = checked(b, +id);
      if (clean) books[id] = clean;
    }
    if (!validCount(s.pin) || !pinLevel(books[s.pin])) delete s.pin;
    if ('claimed' in s)
      s.claimed = Object.fromEntries(
        Object.entries(s.claimed || {}).filter(
          ([k, n]) => Object.hasOwn(domains, k) && validCount(n)
        )
      );
    if ('requests' in s) {
      if (restoreRequests) s.requests = restoreRequests(s.requests, s.career);
      else delete s.requests;
    }
    if ('shelf' in s) s.shelf = cleanShelf(s.shelf, books);
    return { ...s, books };
  } catch {
    return initial;
  }
}
