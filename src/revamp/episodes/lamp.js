// Postscript choices belong to the completed district story. A rehearsal
// never earns an envelope. Unknown old routes get no invented answer.
import { ids, done } from './archive.js';
import { turnFor } from './text.js';
import oasis from './after/oasis.js';
import library from './after/library.js';
import market from './after/market.js';
import farm from './after/farm.js';
import camp from './after/camp.js';
import mountain from './after/mountain.js';
import coast from './after/coast.js';
import palace from './after/palace.js';
const source = [oasis, library, market, farm, camp, mountain, coast, palace];
export const mail = new Map();
for (const batch of source) {
  let curr;
  for (const line of batch.trim().split('\n')) {
    const mark = line[0],
      parts = line.slice(1).split('|');
    if (mark === '~') {
      const [id, n, from, title] = parts;
      curr = { id, n: Number(n), from, title, echoes: [], variants: {}, options: [] };
      mail.set(id, curr);
    } else if (mark === '@') curr.echoes.push(parts);
    else if (mark === '^') {
      const [key, ...pair] = parts;
      (curr.variants[key] ??= []).push(pair);
    } else if (mark === '?') curr.question = parts;
    else if (mark === '+') {
      const [badge, a, b, c, d] = parts;
      curr.options.push({ badge, offer: [a, b], after: [c, d] });
    } else throw Error('Unknown lamp line');
  }
}
export const atHome = (o) => !!o?.facts?.boundManuscript;
export function message(s, id) {
  if (!done(s, id)) return null;
  const note = mail.get(id);
  if (!note) return null;
  const { route } = s.records[id];
  const variation = Object.keys(note.variants).find((key) => {
    const [n, value] = key.split(':');
    return route[n] === value;
  });
  const heard = (note.variants[variation] ?? note.echoes)[route[note.n]];
  if (!heard) return null;
  return { ...note, heard, response: note.options[s.lamp?.[id]] };
}
// Use the actual version of the earlier exchange, including the lines
// that changed when e.g. Yusra spoke first or Rida carried the jar.
export function recall(s, story) {
  if (!done(s, story.id)) return null;
  const { route } = s.records[story.id];
  const n = mail.get(story.id).n;
  const { speaker, text, answers } = turnFor(story, n, route);
  return { speaker, text, answers: answers.filter((a) => a.ok), chosen: Number(route[n]) };
}
export function answer(s, o, id, pick) {
  if (!atHome(o) || !Number.isInteger(pick)) return s;
  const item = message(s, id);
  if (!item || item.response || !item.options[pick]) return s;
  return { ...s, lamp: { ...s.lamp, [id]: pick } };
}
export function openDesk(s, desk) {
  const rows = source.map((_, i) =>
    ids.slice(i * 7, i * 7 + 7).map((id) => (!done(s, id) ? -1 : (s.lamp?.[id] ?? 2)))
  );
  const filled = rows.flat().filter((n) => n === 0 || n === 1).length;
  const waiting = rows.flat().filter((n) => n === 2).length;
  const { world, index } = desk;
  const local = world == null ? [] : ids.slice(world * 7, world * 7 + 7);
  return {
    rows,
    world,
    index,
    filled,
    waiting,
    complete: filled === ids.length,
    local,
    pairs: local.map((id) => mail.get(id).options.map((a) => a.badge)),
    showing: index == null ? null : message(s, local[index]),
  };
}
export function nextDesk(s, after) {
  const waiting = (id) => done(s, id) && s.lamp?.[id] === undefined;
  const n = ids.indexOf(after);
  const found = [...ids.slice(n + 1), ...ids.slice(0, n + 1)].find(waiting);
  if (!found) return null;
  const k = ids.indexOf(found);
  return { world: Math.floor(k / 7), index: k % 7 };
}

export function bookmark({ world, index }) {
  return ['home', world, index].filter((n) => n != null).join('-');
}
export function resume(s, o, entry) {
  if (!atHome(o) || typeof entry !== 'string') return null;
  const match = /^home(?:-([0-7])(?:-([0-6]))?)?$/u.exec(entry);
  if (!match) return null;
  if (match[1] == null) return {};
  const world = Number(match[1]),
    index = Number(match[2]);
  if (match[2] == null || !done(s, ids[7 * world + index])) return { world };
  return { world, index };
}
