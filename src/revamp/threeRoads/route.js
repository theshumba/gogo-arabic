import { witnesses, isRoads, key, done, canOpen, blank, empty, lastStep } from './archive.js';
import { byId } from './stories/index.js';
import { orderFor } from './versions.js';
import { sceneJob } from './errands.js';
import { comparison } from '../mumsRoad/script.js';

export function read(entry, storage) {
  let s = empty(),
    locked = false;
  try {
    const raw = (storage ?? globalThis.localStorage).getItem(key);
    const data = raw === null ? s : JSON.parse(raw);
    if (isRoads(data)) s = data;
    else locked = true;
  } catch {
    locked = true;
  }
  return { s: canOpen(s, entry) ? { ...s, active: entry } : s, locked };
}
export function write(s, storage) {
  try {
    if (!isRoads(s)) return false;
    (storage ?? globalThis.localStorage).setItem(key, JSON.stringify(s));
    return true;
  } catch {
    return false;
  }
}
export function match(job, items) {
  switch (job.kind) {
    case 'count':
      return items === job.goal;
    case 'dispatch':
      return (
        Array.isArray(items) &&
        items.length === job.target.length &&
        [...items].sort().every((v, i) => v === [...job.target].sort()[i])
      );
    case 'set':
      return (
        Array.isArray(items) &&
        items.length === job.target.length &&
        job.target.every((i) => items.includes(i))
      );
    case 'buckets':
    case 'door':
    case 'watch':
    case 'amend':
    case 'relay':
    case 'order':
      return (
        Array.isArray(items) &&
        items.length === job.target.length &&
        job.target.every((i, j) => items[j] === i)
      );
    default:
      return false;
  }
}
export function page(s, step = null) {
  const id = s.active,
    story = byId[id],
    r = s.records[id] || blank(),
    order = orderFor(id, r.witness);
  const at = step ?? r.at,
    k = Math.min(5, Math.floor(at / 8)),
    part = story.parts[k],
    n = at % 8;
  const kind =
    at === lastStep ? (done(s, id) ? 'end' : 'final') : n < 3 ? 'read' : n === 7 ? 'write' : 'talk';
  const talk = kind === 'talk' ? part.talk[n - 3] : null;
  const job = kind === 'read' && n === 2 ? sceneJob(id, k, r) : null;
  const prompt = kind === 'final' ? order.rounds[r.trail.length] : null;
  return { id, r, story, k, part, n, at, kind, order, prompt, talk, job };
}
export function step(s, op, value, witness = -1) {
  if (op === 'go') return canOpen(s, value) ? { ...s, active: value } : s;
  const { id, kind, r, job, talk, prompt, part } = page(s);
  if (job?.kind === 'amend') {
    const fixed = r.fixed ?? 0;
    if (op === 'amend') {
      if (!Number.isInteger(value) || job.target[fixed] !== value) return s;
      return { ...s, records: { ...s.records, [id]: { ...r, fixed: fixed + 1 } } };
    }
    if (fixed !== job.target.length) return s;
  }
  if (kind !== op || kind === 'end') return s;
  const next = { ...r, at: Math.min(lastStep, r.at + 1) };
  if (job?.kind === 'amend') delete next.fixed;
  if (witnesses[id] && r.witness == null) {
    if (!Number.isInteger(witness) || witness < -1 || witness >= witnesses[id]) return s;
    next.witness = witness;
  }
  if (op === 'read' && job && !match(job, value)) return s;
  if (op === 'write' && (typeof value !== 'string' || comparison(value, part.line[0]) !== -1))
    return s;
  if (op === 'talk') {
    if (!Number.isInteger(value) || !talk.options[value]?.good) return s;
    next.picks += value;
  }
  if (op === 'final') {
    if (value !== prompt.right) return s;
    next.trail = [...r.trail, value];
  }
  return { ...s, records: { ...s.records, [id]: next } };
}
export function cross(start, to, ms) {
  let { x, y } = start;
  if (x === to.x && y === to.y) return to;
  let budget = ms * 0.065;
  for (const [a, b] of [
    [x, 132],
    [to.x, 132],
    [to.x, to.y],
  ]) {
    const len = Math.abs(a - x) + Math.abs(b - y);
    if (budget < len)
      return {
        x: Math.round(x + Math.sign(a - x) * budget),
        y: Math.round(y + Math.sign(b - y) * budget),
        step: Math.floor(ms / 90) % 4,
        dir: a > x ? 'right' : a < x ? 'left' : b < y ? 'up' : 'down',
        moving: true,
      };
    x = a;
    y = b;
    budget -= len;
  }
  return to;
}
