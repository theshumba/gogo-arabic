import { siteFor, worlds, mix, weatherAt } from '../routes.js';
import { memories, pictures } from './memories.js';
import { callSheet, conditions } from './care.js';
import { openLanes, parcel, path, cell } from './plan.js';

const nat = (n, max) => (Number.isInteger(n) && n >= 0 && n <= max ? n : 0);
const object = (o) => (o && typeof o === 'object' && !Array.isArray(o) ? o : {});
const order = '012345678';
export const installed = (pattern) => pattern === order;
export function exchange(pattern, i, j) {
  if (!Number.isInteger(i) || !Number.isInteger(j) || i === j || i < 0 || j < 0 || i > 8 || j > 8)
    return pattern;
  const digits = pattern.split('');
  [digits[i], digits[j]] = [digits[j], digits[i]];
  return digits.join('');
}
export const ruleFor = (world) => (world.id + world.c) % 3;
export const tileRules = [
  'Exchange any two tiles.',
  'Exchange two tiles in the same row or column.',
  'Exchange two tiles that share an edge.',
];
export function allowed(rule, i, j) {
  const dx = Math.abs((i % 3) - (j % 3)),
    dy = Math.abs(Math.floor(i / 3) - Math.floor(j / 3));
  return i === j || rule === 0 || (rule === 1 ? dx === 0 || dy === 0 : dx + dy === 1);
}
// Work along the first unfinished row, bringing a tile across before
// moving it upwards. No step can dislodge an earlier completed prefix.
export function helpPair(pattern, rule = 0) {
  const i = [...pattern].findIndex((p, i) => i !== Number(p));
  if (i === -1) return null;
  const j = pattern.indexOf(String(i));
  if (allowed(rule, i, j)) return [i, j];
  const across = (i % 3) - (j % 3);
  return [j, across ? j + (rule === 1 ? across : Math.sign(across)) : j - 3];
}
export function missing(world) {
  const positions = Array.from({ length: 9 }, (_, i) => i).sort(
    (a, b) => mix(world.seed + 21 * a) - mix(world.seed + 21 * b)
  );
  let pattern = order;
  for (let i = 1; i < 5 + (world.id % 5); i++)
    pattern = exchange(pattern, positions[i - 1], positions[i]);
  return pattern;
}
// The first two workshops and the final witness are always different.
export function stations(world) {
  return [0, 1, 2, 3].sort((a, b) => mix(world.seed + 91 * a) - mix(world.seed + 91 * b));
}
const repairs = [
  ['aghsil', 'uslih', 'ujahhiz', 'Wash the frame, mend it and get it ready.'],
  ['ajma', 'afriz', 'ahmil', 'Collect the tiles, sort them, then carry them.'],
  ['ulahiz', 'uraji', 'usahhih', 'Look closely, review the drawing and correct it.'],
  ['aftah', 'ahmil', 'ughliq', 'Open the case, carry the picture and close the case.'],
  ['abda', 'usaaid', 'antahi', 'Start the shift, lend a hand and finish up.'],
  ['akhtar', 'ujahhiz', 'uballigh', 'Choose a panel, get it ready and report back.'],
  ['ujahhiz', 'aghsil', 'afriz', 'Prepare a tray, wash the pieces, then sort them.'],
  ['ajma', 'ahsub', 'uballigh', 'Collect the pieces, count them and report the number.'],
  ['akhtar', 'uslih', 'ahmil', 'Choose a frame, repair it and carry it over.'],
  ['aftah', 'ulahiz', 'ughliq', 'Open the cupboard, look inside and close it.'],
  ['ajma', 'uraji', 'usahhih', 'Collect the proofs, review them and make corrections.'],
  ['afriz', 'ahmil', 'artah', 'Sort the tiles, carry them to the bench, then rest.'],
];
export const orderFor = (world) => repairs[(world.c + (world.id % 25) * 5) % repairs.length];
export function record(st, world) {
  const old = object(st.quarters?.[world.id]);
  const stage = nat(old.stage, 5),
    promise = nat(old.choice, 2);
  const choice = stage >= 4 ? promise : 0;
  const held = nat(old.held, (1 << 20) - 1),
    sealed = nat(old.sealed, (1 << 20) - 1);
  return {
    stage: stage >= 4 && !choice ? 3 : stage,
    choice,
    day: nat(old.day, st.turn),
    pattern: choice
      ? order
      : typeof old.pattern === 'string' && [...old.pattern].sort().join('') === order
        ? old.pattern
        : missing(world),
    spot: old.spot,
    seen: nat(old.seen, 15),
    sealed,
    held: held & ~sealed,
    lane: object(old.lane),
    walk: old.walk === 'care' ? 'care' : 'wall',
  };
}
const plain = (p) => ({ x: p.x, y: p.y });
function defaultMap(world) {
  const layout = parcel(world);
  const baseline = openLanes(layout, false, false);
  return { layout, baseline };
}
let last = null;
export function town(world) {
  if (last?.layout.world !== world) last = defaultMap(world);
  return last;
}
const equal = (a, b) => a?.x === b?.x && a?.y === b?.y;
// Waymarks live on the original all-weather circuit. They don't jump when
// weather changes or the player takes a break in the middle of a walk.
export function waymarks(map, sheet, site) {
  const { baseline } = map;
  const { pins } = baseline,
    from = pins[sheet.from],
    to = pins[sheet.to];
  const street = {
    ...baseline,
    walkable: baseline.walkable.map((v, j) => Number(v && !!(baseline.road[j] & 1))),
  };
  const lengths = path(street, from, to) || path(baseline, from, to);
  const filtered = lengths.filter(
    (p) => !pins.some((q) => equal(p, q)) && baseline.road[cell(p.x, p.y)] & 1
  );
  const count = Math.min(filtered.length, 2 + (site.v % 2));
  return Array.from({ length: count }, (_, i) => {
    const low = Math.floor((i * filtered.length) / count),
      high = Math.floor(((i + 1) * filtered.length) / count);
    const n = low + (mix(site.seed + i) % (high - low));
    return { ...filtered[n], name: 'Route stamp ' + (i + 1), id: 9 + i };
  });
}
export function district(st) {
  const site = siteFor(st.site),
    world = worlds[site.world],
    data = record(st, world),
    memory = memories[world.id];
  const today = weatherAt(world, site, st.turn),
    health = st.health[world.id] ?? 3;
  const air = today.weather === 'Clear' || data.choice === 2,
    care = health >= 4 || data.choice === 1;
  const map = town(world);
  const board = openLanes(map.layout, air, care),
    { pins, home } = board;
  const spot = data.spot;
  const at =
    spot && board.clear(spot.x, spot.y) && path(board, home, spot) ? plain(spot) : plain(home);
  const here = pins.find((p) => equal(at, p)) || null;
  const [first, second, last] = stations(world),
    due = st.turn > data.day;
  const wallGoal = [4, first, second, 4, due ? last : 4, 4][data.stage];
  const sheet = callSheet(world, site),
    weatherOrder = conditions[today.weather];
  const bit = 1 << site.v,
    finished = !!(data.sealed & bit),
    carrying = !!(data.held & bit);
  const marks = carrying ? waymarks(map, sheet, site) : [];
  const step = nat(data.lane[site.v], marks.length);
  const errandGoal = carrying ? (marks[step] ?? pins[sheet.to]) : pins[sheet.from];
  const aim =
    data.walk === 'care'
      ? finished
        ? null
        : errandGoal
      : data.stage === 5
        ? null
        : pins[wallGoal];
  const visible = aim && equal(aim, at);
  const stamp = marks[step];
  return {
    shift: st.turn % 3,
    board,
    site,
    world,
    data,
    memory,
    today,
    health,
    at,
    here,
    pins,
    first,
    second,
    last,
    due,
    wallGoal,
    sheet,
    bit,
    finished,
    carrying,
    marks,
    step,
    errandGoal,
    weatherOrder,
    aim,
    visible,
    stamp,
  };
}
export const spares = (world, seed) => [
  memories[world.id].word,
  pictures[(world.id + 5 + (seed % 9)) % 25],
  pictures[(world.id + 15 + (seed % 8)) % 25],
];
export function revise(st, action) {
  if (action.type !== 'quarter' || action.site !== st.site) return st;
  const q = district(st),
    {
      data,
      board,
      at,
      world,
      site,
      here,
      memory,
      wallGoal,
      due,
      sheet,
      step,
      bit,
      carrying,
      finished,
      stamp,
    } = q;
  const { act, value } = action;
  const save = (patch, global = {}) => ({
    ...st,
    ...global,
    quarters: { ...st.quarters, [world.id]: { ...data, ...patch } },
  });
  const help = (n) => ({ ...st.health, [world.id]: Math.min(5, q.health + n) });
  if (act === 'stand') {
    if (!value || equal(at, value) || !path(board, at, value)) return st;
    return save({ spot: plain(value) });
  }
  if (act === 'task' && ['care', 'wall'].includes(value) && value !== data.walk)
    return save({ walk: value });
  if (act === 'tend' && here?.id === 4 && st.supplies > 0 && q.health < 5)
    return save({}, { health: help(1), supplies: st.supplies - 1 });
  if (data.walk === 'care' && !finished) {
    if (!carrying && here?.id === sheet.from && act === 'collect' && value === sheet.word)
      return save({ held: data.held | bit });
    if (carrying && stamp && act === 'stamp' && equal(at, stamp) && value === step)
      return save({ lane: { ...data.lane, [site.v]: step + 1 } });
    if (
      carrying &&
      !stamp &&
      here?.id === sheet.to &&
      act === 'deliver' &&
      value === q.weatherOrder[0]
    ) {
      return save(
        { sealed: data.sealed | bit, held: data.held & ~bit },
        { health: help(2), supplies: 6, fares: st.fares + 1, turn: st.turn + 1 }
      );
    }
  }
  if (here?.id >= 5 && act === 'notice') {
    const mark = 1 << (here.id - 5);
    if (data.seen & mark || value !== here.design) return st;
    const seen = data.seen | mark;
    return save({ seen }, seen === 15 ? { samples: st.samples + 1 } : {});
  }
  if (data.walk !== 'wall' || here?.id !== wallGoal || action.stage !== data.stage) return st;
  if (data.stage === 0 && act === 'start') return save({ stage: 1 });
  if (data.stage === 1 && act === 'label' && value === memory.word) return save({ stage: 2 });
  if (data.stage === 2 && act === 'sequence' && value === orderFor(world).slice(0, 3).join(' '))
    return save({ stage: 3 });
  if (data.stage === 3) {
    if (
      act === 'swap' &&
      !installed(data.pattern) &&
      Array.isArray(value) &&
      action.pattern === data.pattern
    ) {
      if (!allowed(ruleFor(world), value[0], value[1])) return st;
      const pattern = exchange(data.pattern, value[0], value[1]);
      if (pattern !== data.pattern) return save({ pattern });
    }
    if (act === 'mount' && installed(data.pattern) && [1, 2].includes(value)) {
      return save(
        { stage: 4, choice: value, day: st.turn },
        { health: help(value === 1 ? 2 : 0), fares: st.fares + Number(value === 2) }
      );
    }
  }
  if (data.stage === 4 && due && act === 'reply' && value === memory.word)
    return save({ stage: 5 }, { samples: st.samples + 1, fares: st.fares + 1 });
  return st;
}
