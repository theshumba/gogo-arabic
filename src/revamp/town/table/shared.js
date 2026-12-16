import { neighbours } from '../town.js';
import { record } from '../society.js';
import { voice } from './voices.js';
import { page } from './table.js';
import { together, themeOf } from './subjects.js';

// A page belongs to its editor. Each resident can edit one, and can appear
// beside several other writers. Never put the same two residents in twice.
const stamped = (s, id) => page(s, id).marked != null;
const sameBook = (s, a, b) =>
  Number.isInteger(a) &&
  Number.isInteger(b) &&
  neighbours[a] &&
  neighbours[b] &&
  stamped(s, a) &&
  together(a).some((p) => p.id === b);
const dayOK = (s, d, min = 0) => Number.isSafeInteger(d) && d >= min && d <= s.day;
function describe(editor, partner) {
  const first = neighbours[editor],
    second = neighbours[partner];
  return { editor, partner, pair: [first, second], theme: themeOf(first) };
}
export function bound(s, id = s.id) {
  const f = s.civic?.folios?.[id];
  if (
    !f ||
    !sameBook(s, id, f.partner) ||
    !stamped(s, f.partner) ||
    ![0, 1].includes(f.first) ||
    !dayOK(s, f.day, Math.max(page(s, id).marked, page(s, f.partner).marked))
  )
    return null;
  return { ...describe(id, f.partner), day: f.day, first: f.first };
}
export function shelf(s) {
  return Object.keys(s.civic?.folios ?? {})
    .map(Number)
    .map((id) => bound(s, id))
    .filter(Boolean)
    .sort((a, b) => b.day - a.day || a.editor - b.editor);
}
// Hold one possible collaboration for every future editor. Otherwise a
// popular guest can exhaust all their pairings before starting a page.
// Reopen the reserved link as soon as its editor chooses another writer.
const partners = neighbours.map((p) => together(p.id));
const reserve = [];
const available = partners.map((row) => row.length);
for (const { id } of [...neighbours].sort((a, b) => available[a.id] - available[b.id])) {
  const options = partners[id].filter((p) => reserve[p.id] !== id);
  const next = options.sort((a, b) => available[b.id] - available[a.id])[0];
  if (next) {
    reserve[id] = next.id;
    available[next.id]--;
  }
}
export function suggestions(s, id = s.id) {
  const occupied = bound(s, id);
  if (occupied || !stamped(s, id)) return [];
  return partners[id]
    .filter((p) => {
      const edited = bound(s, p.id);
      return edited ? edited.partner !== id : reserve[p.id] !== id;
    })
    .sort(
      (a, b) =>
        Number(stamped(s, b.id)) - Number(stamped(s, a.id)) ||
        ((a.id * 47 + s.day * 13) % 503) - ((b.id * 47 + s.day * 13) % 503)
    );
}
export function draft(s) {
  const f = s.civic?.folio;
  if (
    !f ||
    !sameBook(s, f.editor, f.partner) ||
    bound(s, f.editor) ||
    bound(s, f.partner)?.partner === f.editor ||
    !dayOK(s, f.started, page(s, f.editor).marked)
  )
    return null;
  const both = stamped(s, f.partner);
  const mask = both && [1, 2, 3].includes(f.mask) ? f.mask : 0;
  return {
    ...describe(f.editor, f.partner),
    mask,
    started: f.started,
    stage: !both ? 'call' : mask === 3 ? 'order' : 'label',
  };
}
export function startPage(s, partner) {
  if (draft(s) || !suggestions(s).some((p) => p.id === partner)) return s;
  return { ...s, civic: { ...s.civic, folio: { editor: s.id, partner, started: s.day, mask: 0 } } };
}
export function releasePage(s) {
  if (!draft(s)) return s;
  return { ...s, civic: { ...s.civic, folio: null } };
}
export function attach(s, side, word) {
  const f = draft(s);
  if (
    f?.stage !== 'label' ||
    ![0, 1].includes(side) ||
    !f.pair.some((p) => p.id === s.id) ||
    f.mask & (1 << side) ||
    voice(f.pair[side]).word !== word
  )
    return s;
  return { ...s, civic: { ...s.civic, folio: { ...s.civic.folio, mask: f.mask | (1 << side) } } };
}
export function bind(s, side) {
  const f = draft(s);
  if (f?.stage !== 'order' || ![0, 1].includes(side) || !f.pair.some((p) => p.id === s.id))
    return s;
  const friends = { ...s.friends };
  for (const { id } of f.pair) {
    const r = record(s, id);
    friends[id] = { ...r, points: Math.min(20, r.points + 1) };
  }
  const written = { partner: f.partner, day: s.day, first: side };
  const folios = { ...s.civic.folios, [f.editor]: written };
  return { ...s, friends, civic: { ...s.civic, folio: null, folios } };
}
export function signature(s, id) {
  const result = bound(s, id);
  if (result && result.day === s.day)
    return (
      'I finished a page with ' +
      neighbours[result.partner].name +
      '. You can find us together in the notebook.'
    );
  const pair = draft(s);
  if (pair?.editor === id)
    return (
      'I saved the facing page for ' +
      neighbours[pair.partner].name +
      '. We can come back to it whenever you like.'
    );
  if (pair?.partner === id)
    return (
      'I hear ' +
      neighbours[pair.editor].name +
      ' has a page for me. Let me show you why our stories belong together.'
    );
  return '';
}
