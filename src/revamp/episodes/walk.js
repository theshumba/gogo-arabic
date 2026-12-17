import { WORLDS } from '../atlas.js';
import { comparison } from '../mumsRoad/script.js';
import { key, blank, empty, ready, done, ids, isEpisodes } from './archive.js';
import { site } from './locations.js';
import { taskFor, placeItem, interpret } from './actions.js';
import { shoreView } from './coast.js';
import { palaceView } from './palace.js';
import { fireside } from './camp.js';
import { turnFor } from './text.js';
import { books } from './stories/index.js';

export function available(o, s, id) {
  if (!ready(o) || !ids.includes(id)) return false;
  const { chapter, i, master } = site[id];
  const f = o.facts,
    w = WORLDS[chapter];
  const passed = !!(f.boundManuscript || f[w.master.fact]);
  if (master)
    return passed || w.districts.every((_, i) => done(s, 'STO-' + id.slice(4) + '-' + (i + 1)));
  return (
    passed ||
    !!(i
      ? f[w.districts[i - 1].fact]
      : !chapter || f[w.readyFact] || f[WORLDS[chapter - 1].master.fact]) ||
    !!f[w.districts[i].fact]
  );
}
export function read(o, id, storage) {
  let s = empty(),
    locked = false;
  try {
    const raw = (storage ?? globalThis.localStorage).getItem(key);
    const parsed = raw === null ? s : JSON.parse(raw);
    if (isEpisodes(parsed)) s = parsed;
    else locked = true;
  } catch {
    locked = true;
  }
  if (available(o, s, id)) s = { ...s, active: id };
  else if (!available(o, s, s.active)) s = { ...s, active: ids[0] };
  return { s, locked };
}
export function write(s, storage) {
  try {
    if (!isEpisodes(s)) return false;
    (storage ?? globalThis.localStorage).setItem(key, JSON.stringify(s));
    return true;
  } catch {
    return false;
  }
}
export function page(s, review = null, journey = null, practice = false, facts = {}) {
  const id = s.active,
    story = books[id],
    record = s.records[id] ?? blank(),
    route = record.route;
  const at = review ?? route.length;
  const turn = turnFor(story, at, route);
  const stage = review == null ? record.stage : 0;
  const action = taskFor(id, at, route, stage);
  const answers = turn?.answers.map((a, i) => {
    // Only offer visits the traveller has made. A bound record always
    // retains the subject already chosen, even in a partial restoration.
    if (
      id === 'STO-CMP-4' &&
      at === 3 &&
      route[3] === undefined &&
      fireside[i] &&
      !done(s, fireside[i])
    )
      return { ...a, hidden: true, ok: false };
    return interpret(id, at, route, stage, i, a);
  });
  const p = { id, story, at, turn, stage, route, action, answers };
  if (id.includes('-PAL')) return palaceView(s, p, facts, practice);
  return id.includes('-CST') ? shoreView(s, at, p, journey, practice) : p;
}
export function step(s, op, value, o, journey = null, practice = false) {
  if (op === 'go') return available(o, s, value) ? { ...s, active: value } : s;
  const { id, turn, stage, route, action, answers } = page(s, null, journey, practice, o?.facts);
  if (!turn) return s;
  const record = (r) => ({ ...s, records: { ...s.records, [id]: r } });
  if (op === 'item') {
    const updated = placeItem(action, stage, value);
    if (updated === stage) return s;
    return record({ route, stage: updated });
  }
  if ((action && !action.ready) || op !== turn.kind) return s;
  if (op === 'talk' && (!Number.isInteger(value) || !answers[value]?.ok)) return s;
  if (op === 'line' && (typeof value !== 'string' || comparison(value, turn.text[0]) !== -1))
    return s;
  return record({ route: route + (op === 'talk' ? value : '0'), stage: 0 });
}
export function follow(o, s) {
  const availableId = (id) => available(o, s, id) && !done(s, id);
  const pos = ids.indexOf(s.active);
  return [...ids.slice(pos + 1), ...ids.slice(0, pos)].find(availableId);
}
