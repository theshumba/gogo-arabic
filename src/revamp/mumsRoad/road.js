import { letter } from './invitation.js';
import { ids, isMumsRoad, key, places, whole, validLeaves } from './archive.js';
export const destinations = [
  'Oasis',
  'Library',
  'Marketplace',
  'Farmland',
  'Camp',
  'Mountain',
  'Coast',
  'Palace',
];
export const where = (id) => places.indexOf(id.split('-')[1]);
export const blank = () => ({ at: 0, answers: [], written: 0 });
export const start = () => ({ v: 1, active: ids[0], records: {} });
export const sitting = (state, id = state.active) => state.records[id] || blank();
export const heard = (record) => record?.answers?.length === 12;
export const finished = (state) => Object.values(state.records).filter(heard).length;
export const canEnter = (o) => Boolean(o?.facts?.boundManuscript && o?.facts?.heardMumRoad);
export const indexWords = (record) =>
  Array.from({ length: Math.floor(record.answers.length / 2) }, (_, j) => j);
export const written = (record, n) => !!(record.written & (1 << n));
export function nextLine(record) {
  return indexWords(record).find((i) => !written(record, i)) ?? null;
}
// A playing order that stays the same on reload, scattering the eight regions
// while keeping every finished or partly read account available at the shelf.
export function nextStory(s) {
  const current = ids.indexOf(s.active);
  const others = [...ids.slice(current + 1), ...ids.slice(0, current)];
  const unknown = others.filter((id) => !heard(s.records[id]));
  return (
    unknown.find((id) => s.records[id]) ||
    unknown.find((id) => where(id) !== where(s.active)) ||
    unknown[0]
  );
}
export function boxes(s) {
  return places.map((p) =>
    Array.from({ length: 6 }, (_, j) => {
      const r = s.records['MUM-' + p + '-' + (j + 1)];
      return !r ? 0 : heard(r) ? 2 : 1;
    })
  );
}
export function change(s, op, value) {
  const id = s.active,
    r = sitting(s),
    { at, answers } = r;
  const keep = (edit) => ({ ...s, records: { ...s.records, [id]: { ...r, ...edit } } });
  if (op === 'open' && ids.includes(value) && value !== s.active) return { ...s, active: value };
  if (id === letter && !s.records[id]) return op === 'invite' ? keep({}) : s;
  if (op === 'answer' && at < 12 && [0, 1, 2].includes(value) && answers[at] !== value) {
    const replies = answers.slice();
    replies[at] = value;
    return keep({ answers: replies });
  }
  if (
    op === 'page' &&
    Number.isInteger(value) &&
    value >= 0 &&
    value <= answers.length &&
    value !== at
  )
    return keep({ at: value });
  if (op === 'write' && indexWords(r).includes(value) && !written(r, value))
    return keep({ written: r.written | (1 << value) });
  if (
    op === 'bind' &&
    finished(s) === whole &&
    [0, 1].includes(value?.hand) &&
    validLeaves(value.leaves)
  ) {
    if (s.hand === value.hand && value.leaves.every((n, i) => n === s.leaves?.[i])) return s;
    return { ...s, hand: value.hand, leaves: value.leaves.slice() };
  }
  if (op === 'sign' && finished(s) === whole && [0, 1].includes(value))
    return { ...s, hand: value };
  return s;
}
export function read(entry, storage) {
  try {
    const raw = (storage || globalThis.localStorage).getItem(key);
    const value = raw === null ? start() : JSON.parse(raw);
    if (!isMumsRoad(value)) throw Error('Unknown edition');
    return { state: change(value, 'open', entry) };
  } catch {
    return { state: change(start(), 'open', entry), locked: true };
  }
}
export function save(s, storage) {
  try {
    if (!isMumsRoad(s)) return false;
    (storage || globalThis.localStorage).setItem(key, JSON.stringify(s));
    return true;
  } catch {
    return false;
  }
}
export const speaker = (story, at) => (story.id === letter && at === 11 ? 'In the kitchen' : 'Mum');
export function copyText(story, r, note) {
  const lines = [story.title, destinations[where(story.id)]];
  for (let j = 0; j < r.answers.length; j++) {
    const [title, ar, en, a, b, slip] = story.body[j],
      chosen = [a, b][r.answers[j]];
    lines.push('', title, ar, en);
    if (chosen)
      lines.push('', 'My turn', chosen[0], chosen[1], speaker(story, j), chosen[2], chosen[3]);
    if (slip && written(r, Math.floor(j / 2))) lines.push('', 'In my notebook', ...slip);
  }
  if (note?.trim()) lines.push('', 'My own words', note.trim());
  return lines.join('\n');
}
