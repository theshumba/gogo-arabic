import { logs, message } from './calls.js';
import { indexOf } from './lanes.js';
import { chart, ride, path, replay, returned, maxOrders } from './pilot.js';

// Empty fields are optional on earlier coast ledgers. Store directions, never a
// second mutable copy of the map. Rebuilding the exact beat takes <=240 moves.
const blank = () => ({ tape: '', spent: 0, read: false, pilot: false, dialog: 'letter' });
const empty = () => ({
  active: null,
  history: [],
  records: Array(6).fill(null),
  answers: Array(30).fill(-1),
});
export const current = (s) => s.watch?.active;
export const lineOf = (a) => a.lines.at(-1);
export const stageOf = (a) => a.lines.length - 1;
export const trip = (col) => [col + 12, col + 6, col];
export const card = (a, j = stageOf(a)) => a.col * 5 + (j ? 2 * j + a.kits[j] - 2 : 0);
export const received = (a, j = stageOf(a)) => message(a.col, j, a.kits[j]);
export function courseFor(s, a = current(s), j = stageOf(a)) {
  const id = indexOf(a.col, j);
  return chart(a.col, j, received(a, j).post, s.season, s.areas[id].improvements, a.kits[j]);
}
export function departure(s, col, opponent = -1, district = -1) {
  if (!s.clubJoined || s.active || current(s) || !Number.isInteger(col) || !logs[col]) return s;
  const w = s.watch || empty();
  const a = { col, opponent, district, kits: [0], lines: [blank()] };
  return { ...s, watch: { ...w, active: a }, message: '' };
}
export function change(s, patch, extra = {}) {
  const a = current(s);
  if (!a) return s;
  return { ...s, watch: { ...s.watch, ...extra, active: { ...a, ...patch } } };
}
function replace(s, patch, status = -1) {
  const a = current(s);
  if (!a) return s;
  const lines = [...a.lines],
    answers = [...s.watch.answers];
  lines[stageOf(a)] = { ...lineOf(a), ...patch };
  const id = card(a);
  if (status !== -1 && answers[id] === -1) answers[id] = status;
  return change(s, { lines }, { answers });
}
export function auxiliary(s, action) {
  const a = current(s);
  if (!a) return s;
  const q = lineOf(a);
  if (action === 'leave')
    return {
      ...s,
      watch: { ...s.watch, active: null },
      message: 'A second crew has relieved you. No week or pass spent.',
    };
  if (action === 'withdraw')
    return change({ ...s, contest: false }, { opponent: -1, district: -1 });
  if (action === 'route') return replace(s, { pilot: true });
  if (action === 'read') return replace(s, { read: true }, 2);
  if (action === 'pilot') return replace(s, { pilot: true }, 2);
  if (action === 'sail' && !['finish', 'limit'].includes(q.dialog))
    return replace(s, { dialog: '' });
  if (action === 'letter' && !q.dialog) return replace(s, { dialog: 'letter' });
  if (action === 'restart' && ['', 'miss', 'letter', 'limit'].includes(q.dialog))
    return replace(s, { tape: '', dialog: 'letter' });
  if (action === 'undo' && q.tape && ['', 'miss', 'limit'].includes(q.dialog))
    return replace(s, { tape: q.tape.slice(0, -1), dialog: '' });
  return s;
}
export function steer(s, dir, assist = false) {
  const a = current(s);
  if (!a || lineOf(a).dialog || !Number.isSafeInteger(dir) || dir < 0 || dir > 4) return s;
  const q = lineOf(a),
    b = courseFor(s),
    g = replay(b, q.tape),
    n = ride(b, g, dir);
  const met = n.picked && !g.picked;
  const dialog = returned(b, n)
    ? 'finish'
    : n.steps >= maxOrders
      ? 'limit'
      : n.missed >= 0
        ? 'miss'
        : met
          ? 'met'
          : '';
  return replace(
    s,
    { tape: q.tape + dir, spent: q.spent + 1, dialog, pilot: q.pilot || assist },
    assist ? 2 : n.missed >= 0 ? 0 : met ? 1 : -1
  );
}
export function provision(s, kit) {
  const a = current(s);
  if (!a || stageOf(a) >= 2 || lineOf(a).dialog !== 'finish' || ![1, 2].includes(kit)) return s;
  return change(s, { kits: [...a.kits, kit], lines: [...a.lines, blank()] });
}
export function rivalTape(b, opponent) {
  if (opponent < 0) return '';
  // Each rival starts by checking the rig and reading the tide. They then
  // sail the earliest legal route from the resulting actual state.
  const rig = '4'.repeat(2 + ((opponent + b.col + b.stage + b.season) % 4));
  return rig + path(b, replay(b, rig));
}
export function routeMarks(b, g, tape) {
  const series = [g.pos];
  for (const d of tape) {
    const n = ride(b, g, +d);
    if (n.wave >= 0) series.push(n.wave);
    if (g.pos !== n.pos) series.push(n.pos);
    g = n;
  }
  return series;
}
export function resultOf(s) {
  const a = current(s);
  if (!a || stageOf(a) !== 2 || lineOf(a).dialog !== 'finish') return null;
  const total = a.lines.reduce((sum, q) => sum + q.spent, 0);
  const other =
    a.opponent < 0
      ? 0
      : a.lines.reduce((sum, q, j) => sum + rivalTape(courseFor(s, a, j), a.opponent).length, 0);
  const tally = a.lines.map((q, j) => s.watch.answers[card(a, j)]);
  return {
    col: a.col,
    kits: a.kits.slice(1),
    total,
    other,
    tally,
    pilot: a.lines.some((q) => q.pilot),
    opponent: a.opponent,
    district: a.district,
    season: s.season,
    week: s.week,
    won: other === 0 ? null : Math.sign(other - total),
  };
}
export function signedWatch(s, entry, log) {
  const w = s.watch,
    records = [...w.records],
    old = records[entry.col];
  const all = old ? old.journeys + 1 : 1;
  const best = Math.min(old?.best ?? Infinity, entry.total);
  const manual = entry.pilot
    ? (old?.manual ?? null)
    : Math.min(old?.manual ?? Infinity, entry.total);
  const clothing = (old?.clothing || 0) | (1 << (entry.kits[0] * 2 + entry.kits[1] - 3));
  records[entry.col] = { best, manual, clothing, journeys: all };
  return { ...w, active: null, records, history: [{ ...entry, log }, ...w.history].slice(0, 24) };
}

const whole = (n, lo = 0, hi = 10000000) => Number.isSafeInteger(n) && n >= lo && n <= hi;
const list = (xs, n, fn) => Array.isArray(xs) && xs.length === n && xs.every(fn);
const rival = (e) =>
  whole(e.opponent, -1, 3) &&
  (e.opponent === -1 ? e.district === -1 : trip(e.col).includes(e.district));
const kit = (n) => n === 1 || n === 2;
const entry = (e) =>
  e &&
  whole(e.col, 0, 5) &&
  list(e.kits, 2, kit) &&
  whole(e.total, 1) &&
  whole(e.other) &&
  list(e.tally, 3, (n) => whole(n, 0, 2)) &&
  typeof e.pilot === 'boolean' &&
  rival(e) &&
  whole(e.season) &&
  whole(e.week, 0, 11) &&
  (e.opponent === -1
    ? e.won === null && e.other === 0
    : e.won === Math.sign(e.other - e.total) && e.other > 0) &&
  typeof e.log === 'string' &&
  e.log.length < 1800;
function validLine(s, a, q, j) {
  if (
    !q ||
    typeof q.tape !== 'string' ||
    q.tape.length > maxOrders ||
    /[^01234]/.test(q.tape) ||
    !whole(q.spent, q.tape.length) ||
    typeof q.pilot !== 'boolean' ||
    typeof q.read !== 'boolean' ||
    !['', 'letter', 'met', 'miss', 'finish', 'limit'].includes(q.dialog)
  )
    return false;
  const b = courseFor(s, a, j),
    g = replay(b, q.tape),
    answer = s.watch.answers[card(a, j)];
  if (g.steps !== q.tape.length || returned(b, g) !== (q.dialog === 'finish')) return false;
  if ((g.picked || q.read || q.pilot || g.missed >= 0) && answer === -1) return false;
  if (j < stageOf(a) && q.dialog !== 'finish') return false;
  if (q.dialog === 'miss' && !(g.missed >= 0)) return false;
  if (q.dialog === 'met' && !g.picked) return false;
  if (q.dialog === 'limit' && g.steps < maxOrders) return false;
  if (g.steps === maxOrders && !['limit', 'finish'].includes(q.dialog)) return false;
  return true;
}
export function validWatch(s, weeks) {
  const w = s.watch;
  if (w === undefined) return true;
  if (
    !w ||
    !list(
      w.records,
      6,
      (r) =>
        r === null ||
        (r &&
          whole(r.best, 1) &&
          (r.manual === null || whole(r.manual, r.best)) &&
          whole(r.clothing, 1, 15) &&
          whole(r.journeys, 1))
    ) ||
    (w.after !== undefined &&
      !list(
        w.after,
        18,
        (n, id) => [-1, 0, 2, 3, 4, 6].includes(n) && (n === -1 || !!w.records[id % 6])
      )) ||
    !list(w.answers, 30, (n) => whole(n, -1, 2)) ||
    !Array.isArray(w.history) ||
    w.history.length > 24 ||
    !w.history.every(entry)
  )
    return false;
  const a = w.active;
  if (!a) return a === null;
  if (
    s.active ||
    s.week >= weeks ||
    !whole(a.col, 0, 5) ||
    !rival(a) ||
    (a.opponent !== -1 &&
      (!s.contest || s.debt !== null || s.areas[a.district].peace || a.opponent === s.club))
  )
    return false;
  return (
    Array.isArray(a.lines) &&
    whole(a.lines.length, 1, 3) &&
    list(a.kits, a.lines.length, (k, i) => (i ? kit(k) : k === 0)) &&
    a.lines.every((q, j) => validLine(s, a, q, j))
  );
}
