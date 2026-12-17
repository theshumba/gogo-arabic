import { lettersByJob } from './letters.js';
import { mix } from '../../expedition/routes.js';

const outcomes = ['clue', 'meaning', 'read', 'alone'];
export const validOutcome = (value) => outcomes.includes(value);
export const filed = (value) => value === 'read' || value === 'alone';
export function postage(id) {
  const seed = mix(id + 34187);
  const order = [0, 1, 2];
  for (let i = 2; i > 0; i--) {
    const j = (seed >>> (6 * i)) % (i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  const note = lettersByJob[id];
  return { ...note, choices: order.map((k) => note.choices[k]), right: order.indexOf(0) };
}
// A first independent answer is distinct from reading a translation, a
// guided attempt or a retry. Finish the repair in either case.
export function reply(id, previous, event) {
  if (filed(previous) || !lettersByJob[id]) return previous;
  if (event === 'meaning') return 'meaning';
  if (/^reply[012]$/.test(event)) {
    if (postage(id).right === Number(event.slice(-1))) return previous ? 'read' : 'alone';
  } else if (event !== 'clue') return previous;
  return previous || 'clue';
}
export function matchesFilter(filter, c, completed, id) {
  if (filter === 'mail') return !!c.best[id] && !filed(c.mail[id]);
  if (filter === 'pair') return !!completed[id] && !c.best[id];
  if (filter === 'gold') return !c.gold[id];
  if (filter === 'left') return !c.best[id];
  return true;
}
