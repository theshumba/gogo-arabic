// Shift the focus glass across projected survey records. The model works in
// turns. Every layout has a route, including a no-brake route on the first
// wall. A shortest-path helper is available from any reachable square.
import { gear, waters, surveyZone } from '../beds.js';
import { SPECIES } from '../catalogue.js';
import { selectedTank } from '../aquarium.js';
import { zone, changeZone } from '../wildlife.js';
import { ledger, write } from './league.js';
import { ports } from './glass.js';
export const headings = ['up', 'right', 'down', 'left'];
const xys = [
  [0, -1],
  [1, 0],
  [0, 1],
  [-1, 0],
];
const labels = ['shams', 'rih', 'sahab', 'matar'];
const tides = ['Low', 'Rising', 'High', 'Falling'];
const valid = (n, limit) => Number.isInteger(n) && n >= 0 && n < limit;
const goodId = (i) => valid(i, SPECIES.length);
const code = 'urdlURDL';
const around = (p, d) => {
  const [dx, dy] = xys[d];
  const a = (p % 9) + dx,
    b = Math.floor(p / 9) + dy;
  return a >= 0 && b >= 0 && a < 9 && b < 5 ? b * 9 + a : -1;
};
export const projected = (s) => ledger(s).glass ?? {};
export const hallText = [
  'Lagoon arrows carry the lens one extra square. Follow them or hold steady.',
  'The grotto has three sparks. Its arrows run in pairs, but only the first arrow can move you.',
  'Estuary arrows turn round after every move. Check them before crossing.',
];
export const visitorBooks = [
  [
    'A strip of reeds',
    'Lina has only seen the pool from above. Show her how light falls between the stems.',
  ],
  [
    'The hidden blue',
    'Huda wants a picture for a book on reflections. Find a clear view under the ledge.',
  ],
  [
    'The evening boat',
    'Amal is home from the last crossing. Show her the survey plates against the late sky.',
  ],
];
export function plate(s, fish) {
  if (!goodId(fish)) return null;
  const g = s.guide[fish];
  if (!g || !Number.isFinite(g.best)) return null;
  const last = g.last;
  return {
    fish,
    best: g.best,
    weather: labels.includes(last?.weather) ? last.weather : null,
    tide: tides.includes(last?.tide) ? last.tide : null,
    rig: valid(last?.rig, 5) ? last.rig : 0,
    clear: last?.score >= 80,
    prime: last?.tide === tides[(Math.floor(fish / 9) + fish) % 4],
    trophy: !!g.trophy,
  };
}
export function plates(s) {
  return selectedTank(s)
    .slice(0, 6)
    .map((fish) => plate(s, fish))
    .filter(Boolean);
}
export function glassSummary(s, room) {
  const shots = projected(s).shots ?? {};
  const done = Object.keys(shots)
    .map(Number)
    .filter((i) => goodId(i) && shots[i]?.[room]?.[0] > 0);
  return {
    done,
    lit: Math.min(6, done.length),
    best: done.filter((i) => shots[i][room][1]).length,
  };
}
function projection(tank, slot, item) {
  const fish = item?.fish ?? -1;
  const { pole, bait } = item ? gear(fish) : { pole: 0, bait: 0 };
  const depth = item ? surveyZone(fish) : 0,
    matched = item?.rig === depth + 1;
  const drift = Math.max(0, tides.indexOf(item?.tide));
  const reserve = 1 + Number(matched) + Number(!!item?.prime);
  // Each memory has a fixed puzzle. Changing a display order or recording
  // another tide changes the target or the currents for the next visit.
  const seed =
    (fish + 7) * 1909 +
    tank * 7001 +
    slot * 3001 +
    drift * 109 +
    Math.max(0, labels.indexOf(item?.weather)) * 29;
  return {
    tank,
    slot,
    fish,
    pole,
    bait,
    depth,
    matched,
    drift,
    reserve,
    seed,
    goal: ports[slot],
    item,
  };
}
function mix(seed) {
  let a = seed >>> 0;
  return (n) => {
    a = (Math.imul(1664525, a) + 1013904223) >>> 0;
    return Math.floor((a / 4294967296) * n);
  };
}
const fixed = new Map();
function arrange(profile, attempt) {
  const { tank, goal, seed } = profile;
  const rand = mix(seed + attempt * 73237);
  const order = Array.from({ length: 45 }, (_, n) => n).filter((i) => i !== 22 && i !== goal);
  for (let i = order.length - 1; i > 0; i--) {
    const j = rand(i + 1),
      a = order[i];
    order[i] = order[j];
    order[j] = a;
  }
  const closed = order.splice(0, attempt === 24 ? 0 : [5, 8, 6][tank]);
  const sparks = order.splice(0, tank === 1 ? 3 : 2);
  const stream = {};
  const count = attempt === 24 ? 0 : [7, 10, 9][tank];
  for (const i of order) {
    if (Object.keys(stream).length >= count) break;
    const offset = rand(4);
    for (let k = 0; k < 4; k++) {
      const d = (k + offset) % 4,
        q = around(i, d),
        reverse = around(i, (d + 2) % 4);
      if (q < 0 || closed.includes(q) || (tank === 2 && (reverse < 0 || closed.includes(reverse))))
        continue;
      stream[i] = d;
      break;
    }
  }
  return { tank, goal, closed, sparks, stream };
}
function initial(sheet, reserve) {
  return { position: 22, mask: 0, moves: 0, brakes: reserve, goal: sheet.goal };
}
const bit = (sheet, p) => {
  const i = sheet.sparks.indexOf(p);
  return i < 0 ? 0 : 1 << i;
};
const flowing = (sheet, state, n) =>
  (sheet.stream[n] + (sheet.tank === 2 && state.moves % 2 ? 2 : 0)) % 4;
function slide(sheet, state, c) {
  if (!valid(c, 8) || (c >= 4 && state.brakes < 1)) return null;
  const p = around(state.position, c % 4);
  if (p < 0 || sheet.closed.includes(p)) return null;
  const caught = sheet.stream[p] != null;
  if (c >= 4 && !caught) return null;
  const q = caught && c < 4 ? around(p, flowing(sheet, state, p)) : p;
  if (q < 0 || sheet.closed.includes(q)) return null;
  return {
    position: q,
    mask: state.mask | bit(sheet, p) | bit(sheet, q),
    moves: state.moves + 1,
    brakes: state.brakes - Number(c >= 4),
    goal: sheet.goal,
  };
}
const finished = (sheet, state) =>
  state.position === sheet.goal && state.mask === (1 << sheet.sparks.length) - 1;
function find(sheet, start) {
  if (finished(sheet, start)) return '';
  const token = (a) => ((a.brakes * 2 + (a.moves % 2)) * 8 + a.mask) * 45 + a.position;
  const seen = new Set([token(start)]),
    queue = [[start, '']];
  for (const [state, codes] of queue) {
    for (let n = 0; n < (state.brakes ? 8 : 4); n++) {
      const next = slide(sheet, state, n);
      if (!next) continue;
      const id = token(next);
      if (seen.has(id)) continue;
      const line = codes + code[n];
      if (finished(sheet, next)) return line;
      seen.add(id);
      queue.push([next, line]);
    }
  }
  return null;
}
function layout(profile) {
  const key = profile.seed + '.' + profile.goal + '.' + profile.reserve + '.' + profile.tank;
  if (fixed.has(key)) return fixed.get(key);
  let sheet;
  for (let n = 0; n <= 24; n++) {
    const draw = arrange(profile, n),
      route = find(draw, initial(draw, 0));
    if (!route) continue;
    const best = find(draw, initial(draw, profile.reserve));
    if (n < 24 && (best.length < 7 || best.length > 22)) continue;
    sheet = { ...draw, shortest: best.length };
    break;
  }
  if (fixed.size > 48) fixed.clear();
  fixed.set(key, sheet);
  return sheet;
}
export function opening(s, slot) {
  const tank = s.reserve.tankIndex;
  const list = plates(s);
  if (!valid(tank, 3) || !valid(slot, 6) || (!list[slot] && (list.length || slot !== 0))) return s;
  const item = list[slot] ?? null;
  const glass = { ...projected(s), session: { tank, slot, item, trace: '' } };
  return write(s, { glass });
}
export function activeLens(s) {
  const memo = projected(s).session;
  if (
    !memo ||
    !valid(memo.tank, 3) ||
    !valid(memo.slot, 6) ||
    typeof memo.trace !== 'string' ||
    memo.trace.length > 180
  )
    return null;
  if (memo.item && (!goodId(memo.item.fish) || !s.guide[memo.item.fish])) return null;
  const profile = projection(memo.tank, memo.slot, memo.item);
  const sheet = layout(profile);
  let state = initial(sheet, profile.reserve);
  for (const c of memo.trace) {
    state = slide(sheet, state, code.indexOf(c));
    if (!state) return null;
  }
  const shots = sheet.sparks.filter((p, i) => !(state.mask & (1 << i)));
  const currents = Object.fromEntries(
    Object.keys(sheet.stream).map((k) => [k, xys[flowing(sheet, state, k)]])
  );
  const board = { closed: sheet.closed, shots, position: state.position, currents };
  return {
    memo,
    profile,
    sheet,
    state,
    board,
    ready: finished(sheet, state),
    par: sheet.shortest + 1 + Number(!!memo.item?.clear),
  };
}
export function projections(lens) {
  return Array.from({ length: 8 }, (_, i) => slide(lens.sheet, lens.state, i)?.position ?? -1);
}
export function lensHint(lens) {
  const moves = find(lens.sheet, lens.state);
  if (!moves) return null;
  const i = code.indexOf(moves[0]);
  return { dir: headings[i % 4], brake: i >= 4, remaining: moves.length };
}
function replace(s, session) {
  return write(s, { glass: { ...projected(s), session } });
}
export function focus(s, direction, brake = false) {
  const lens = activeLens(s),
    i = headings.indexOf(direction);
  if (!lens || lens.ready || i < 0 || lens.memo.trace.length >= 180) return s;
  const { sheet, state, memo } = lens;
  const n = i + Number(brake) * 4;
  if (!slide(sheet, state, n)) return s;
  return replace(s, { ...memo, trace: memo.trace + code[n] });
}
export function undo(s, all = false) {
  const lens = activeLens(s);
  if (!lens) return s;
  return replace(s, { ...lens.memo, trace: all ? '' : lens.memo.trace.slice(0, -1) });
}
export function quit(s) {
  return replace(s, null);
}
export function caption(lens) {
  const { item } = lens.memo;
  const label = item?.weather ?? (item ? waters(item.fish)[1] : 'maa');
  const words = item?.weather ? labels : [label, 'shams', 'rih', 'maa'];
  const options = [label, ...words.filter((v) => v !== label).slice(0, 2)];
  const ix = lens.profile.seed % 3;
  return { label, choices: [...options.slice(ix), ...options.slice(0, ix)] };
}
export function print(s, word) {
  const lens = activeLens(s);
  if (!lens?.ready || caption(lens).label !== word) return s;
  const { fish, tank } = lens.profile,
    score = lens.state.moves,
    g = projected(s);
  if (fish < 0) return write(s, { glass: { ...g, session: null, practice: true } });
  const sheets = g.shots?.[fish] ?? {};
  const previous = sheets[tank];
  const best = previous?.[0] ? Math.min(previous[0], score) : score;
  const printed = { ...sheets, [tank]: [best, Number(previous?.[1] === 1 || score <= lens.par)] };
  const next = write(s, { glass: { ...g, session: null, shots: { ...g.shots, [fish]: printed } } });
  if (previous) return next;
  const local = { ...next, site: gear(fish).site },
    z = zone(local);
  return { ...changeZone(local, { pressure: Math.max(0, z.pressure - 1) }), site: s.site };
}
