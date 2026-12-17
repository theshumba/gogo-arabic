// The league runs on moves. There is no clock, entrance fee or animal race.
// Keepers are scored on the paths they pick and the care stops they plan.
import { paddockIds, companionCare, trainee } from '../companion.js';
import { breeds, assignmentRule, chores } from '../herd.js';
import { keep, changeZone, zone, updateCare } from '../wildlife.js';
import { places, path, directions, vectors, distance, stepOf } from './places.js';
import { assignment, chapters, sign, watchName } from './journey.js';
import { tomorrowBonus } from '../shelter/habits.js';
const good = (n, limit = 99999) => Number.isInteger(n) && n >= 0 && n <= limit;
const count = (n, limit) => (good(n, limit) ? n : 0);
const clamp = (v, low, high) => Math.min(high, Math.max(low, v));
export const season = (day) => Math.floor(day / 7) % 4;
export const seasonName = (day) => chores[season(day)][0];
export const placeOfDay = (day) => season(day) * 3 + (((day % 7) + Math.floor(day / 28)) % 3);
const key = (id, index) => id * 11 + index;
export function ledger(s) {
  const l = s?.reserve?.circuit;
  if (!l || typeof l !== 'object' || Array.isArray(l)) return {};
  return l;
}
export const write = (s, patch) => keep(s, { circuit: { ...ledger(s), ...patch } });
export function record(s, id, index) {
  const row = ledger(s).rows?.[key(id, index)];
  if (!good(row?.best, 4000) || row.best < 1 || !good(row.day) || !good(row.plays) || !row.plays)
    return null;
  return row;
}
export const ribbons = (r) => (r ? 1 + Number(!!r.beat) + Number(!!r.extra) : 0);
export function district(s, id) {
  const rows = Array.from({ length: 11 }, (_, i) => record(s, id, i));
  const service = rows.slice(0, 7).filter(Boolean).length;
  const watches = rows.slice(8).filter(Boolean).length;
  const final = !!rows[7];
  return {
    rows,
    service,
    watches,
    final,
    total: service + watches + Number(final),
    stars: rows.reduce((n, r) => n + ribbons(r), 0),
    level: Number(service > 0) + Number(watches > 0) + Number(final),
  };
}
export const ranks = [
  [0, 'New arrival'],
  [3, 'Bank walker'],
  [10, 'Map reader'],
  [20, 'Lantern bearer'],
  [36, 'Keeper’s aide'],
  [55, 'Path steward'],
  [80, 'Route captain'],
  [115, 'Season guide'],
  [150, 'Village keeper'],
  [210, 'League guide'],
  [280, 'Valley steward'],
  [330, 'Atlas keeper'],
  [396, 'Master cartographer'],
];
export function progress(s) {
  const districts = places.map((m) => district(s, m.id));
  const add = (k) => districts.reduce((n, d) => n + Number(d[k]), 0);
  const stars = add('stars'),
    i = ranks.findLastIndex(([n]) => n <= stars);
  return {
    districts,
    stars,
    visits: add('total'),
    watches: add('watches'),
    finals: add('final'),
    rank: ranks[i][1],
    next: ranks[i + 1],
  };
}
export function lock(s, id, index, day) {
  const d = district(s, id);
  if (index === 7 && (d.service < 3 || !d.watches))
    return 'Finish three different partner jobs and one wildlife watch here.';
  if (index > 8) {
    const prev = d.rows[index - 1];
    if (!prev) return 'Finish the earlier watch here first.';
    if (prev.day === day && prev.service >= d.service && !d.rows[index] && d.service < 7)
      return 'Return on another household day or finish a new partner job here.';
  }
  return '';
}
export function recommended(s, id, day) {
  const d = district(s, id);
  for (const i of [0, 8, 1, 9, 2, 7, 10, 3, 4, 5, 6])
    if (!d.rows[i] && !lock(s, id, i, day)) return i;
  return d.rows.findIndex((r) => ribbons(r) < 3) === -1
    ? 7
    : d.rows.findIndex((r) => ribbons(r) < 3);
}
// Family marks are learned and remembered in the game, not biological advice.
// The existing animal coat, birth season, temperament and parent IDs remain
// authoritative. No animal gains or loses health while the game is shut.
export const familyMarks = [
  ['Water stop', 'A waterside break costs one move.'],
  ['High lamp', 'A post break costs one move.'],
  ['Flower walk', 'A garden break costs one move.'],
  ['Quiet tree', 'A tree break costs one move.'],
];
export const natures = [
  'Two extra steps between breaks.',
  'A step beside a lantern costs no energy.',
  'The first stop refills the walking bar.',
  'A rest on the open path costs only two moves.',
];
export function kin(p, a) {
  if (!a || !p) return null;
  const born = good(a.birthSeason, 3) ? a.birthSeason : null;
  const parents = (Array.isArray(a.parents) ? a.parents : []).map((i) => p.herd[i]).filter(Boolean);
  const primary = good(a.trait, 3) ? a.trait : 0;
  const secondary = parents.find((b) => b.trait !== primary)?.trait;
  const marks = [...new Set([primary, secondary].filter((n) => good(n, 3)))];
  const inherited = parents.find((b) => b.coat === a.coat);
  return { born, parents, marks, primary, secondary, inherited };
}
const guestNames = [
  ['Moss', 'Spray', 'Ripple', 'Dot'],
  ['Dapple', 'Maple', 'Holly', 'Brass'],
  ['Mallow', 'Ivy', 'Bracken', 'Briar'],
  ['Thistle', 'Pine', 'Bay', 'Sprig'],
  ['Pebble', 'Apricot', 'Silt', 'Topaz'],
  ['Juniper', 'Honey', 'Fennel', 'Cress'],
  ['Tansy', 'Cumin', 'Fig', 'Basil'],
];
export function history(s, kind, member) {
  const a = ledger(s).workers?.[kind + '-' + member];
  const levels = Array.from({ length: 4 }, (_, i) => count(a?.seasons?.[i], 9999));
  const wins = levels.reduce((n, q) => n + q, 0);
  const sites = Array.from({ length: 12 }, (_, i) => i).filter((i) => a?.places?.[i] === true);
  return {
    seasons: levels,
    wins,
    sites,
    day: good(a?.day) ? a.day : -1,
    today: count(a?.today, 2),
    rank: Math.min(
      4,
      sites.length >= 10
        ? 4
        : sites.length >= 6
          ? 3
          : sites.length >= 3
            ? 2
            : sites.length >= 1
              ? 1
              : 0
    ),
  };
}
export function staff(s, kind, member, day) {
  const id = paddockIds[kind],
    seasonNow = season(day);
  if (!id) return null;
  if (member === -1) {
    const trait = (kind + seasonNow) % 4;
    return {
      kind,
      id,
      member,
      trait,
      name: guestNames[kind][seasonNow],
      coat: kind % 2,
      marks: [trait],
      capacity: 18 + (trait === 0 ? 2 : 0),
      rank: 0,
      rule: '',
      local: true,
    };
  }
  const p = s.pastures?.[kind],
    a = p?.herd?.[member],
    book = history(s, kind, member),
    profile = companionCare(s, id);
  if (!a || !good(a.trait, 3) || !good(a.coat, 2)) return null;
  const lineage = kin(p, a);
  const birth = seasonNow === lineage.born;
  const trained = trainee(s, id)?.id === member;
  const signals = Array.from({ length: 4 }, (_, i) => !!a.signals?.[i]);
  const rule =
    assignmentRule(p, a) ||
    (!profile
      ? 'Meet the ' + id + ' on Trails to work with your own adult.'
      : profile.needs.some((n) => n >= 5)
        ? 'Visit the Sanctuary and complete the care round.'
        : book.day === day && book.today >= 2
          ? 'Rest until the next household day. A local volunteer can help now.'
          : '');
  return {
    kind,
    id,
    member,
    name: breeds[kind].names[member],
    coat: a.coat,
    trait: a.trait,
    rule,
    marks: lineage.marks,
    birth,
    trained,
    signals,
    capacity:
      18 +
      (a.trait === 0 ? 2 : 0) +
      Number(birth) * 3 +
      Number(trained) * 2 +
      tomorrowBonus(p, a) +
      book.rank +
      Number(signals[0]) * 2 +
      Math.floor(Math.min(30, a.trust) / 10),
    rank: book.rank,
  };
}
export function available(s, kind, day) {
  const options = (s.pastures?.[kind]?.herd ?? [])
    .map((a) => staff(s, kind, a.id, day))
    .filter(Boolean);
  return [
    ...options.filter((a) => !a.rule),
    staff(s, kind, -1, day),
    ...options.filter((a) => a.rule),
  ];
}
const nextTo = (list, pos) => list.some((tile) => distance(pos, tile) === 1);
const edges = places.map((m) => {
  const around = new Map();
  for (const p of m.floor) {
    const byWater = m.bridge.has(p) || nextTo([...m.lake], p);
    const nearLamp = nextTo(m.posts, p),
      flower = nextTo([...m.beds], p),
      tree = nextTo(m.trees, p);
    around.set(p, [byWater, nearLamp, flower, tree]);
  }
  return around;
});
export const terrain = (m, pos) => edges[m.id].get(pos) || [];
const aimText = [
  'Collect both gold diamonds along the water.',
  'Walk four steps in a straight line with your partner.',
  'Collect two markers beside the growing beds or stall.',
  'Collect two markers beside the posts.',
  'Leave your partner with the steward on the first mat. Call from the second.',
  'Find both shade markers near trees.',
  'Find the two dropped seed packets on the route.',
  'Rest at two different marked stops on the way.',
  'Read all three compass clues without revealing a mat number.',
];
const resource = [0, null, 2, 1, null, 3, null, null, null];
const actionWords = ['maa', 'misbah', 'zahra', 'zill'];
export const breakTypes = [...actionWords, 'raha'];
export const standby = ['Water', 'Lantern', 'Garden', 'Tree', 'Path'];
export const challenges = aimText;
const profile = (index) => (index > 7 ? 8 : index);
function cacheKey(r) {
  return [r.id, r.index, r.day % 4].join('.');
}
const routeCache = new Map();
function bestRoad(m, route) {
  const out = [m.start];
  for (const pad of route) out.push(...path(m, out.at(-1), m.pads[pad]));
  return out;
}
function extraMarks(m, order, idx, day, road) {
  if ([1, 4, 8].includes(idx)) return [];
  const edge = resource[idx];
  const open = [...m.floor].filter(
    (tile) =>
      !m.pads.includes(tile) &&
      tile !== m.start &&
      tile !== m.stall &&
      (edge == null || terrain(m, tile)[edge])
  );
  const marks = [];
  const from = order.route.map((i) => m.pads[i]);
  for (let i = 0; i < 2; i++) {
    const portion = road.slice(
      Math.floor((road.length * i) / 2),
      Math.floor((road.length * (i + 1)) / 2)
    );
    const ideal = portion[Math.floor(portion.length * (i ? 0.3 : 0.6))];
    const rank = (p) =>
      Math.min(...portion.map((c) => distance(p, c))) * 4 +
      distance(ideal, p) +
      ((p + (day % 4) * 17) % 5) +
      Number(marks.length > 0 && distance(p, marks[0]) < 4) * 20;
    const tile = open
      .filter((p) => !marks.includes(p) && !from.includes(p))
      .sort((a, b) => rank(a) - rank(b) || a - b)[0];
    if (tile != null) marks.push(tile);
  }
  return marks;
}
export function instructions(r) {
  const key = cacheKey(r);
  if (routeCache.has(key)) return routeCache.get(key);
  const m = places[r.id],
    idx = profile(r.index),
    order = assignment(r.id, r.index);
  const road = bestRoad(m, order.route);
  const marks = extraMarks(m, order, idx, r.day, road);
  const result = {
    m,
    idx,
    order,
    road,
    marks,
    minimum: road.length - 1,
    goal: aimText[idx],
    pace:
      road.length -
      1 +
      Math.floor((road.length - 1) / 4) +
      [5, 4, 2][r.index === 7 ? 2 : r.id < 3 ? 0 : 1],
  };
  routeCache.set(key, result);
  return result;
}
export const target = (r) => instructions(r).order.route[r.leg];
export const square = (r) => places[r.id].pads[target(r)];
export const isWatch = (r) => r.index >= 8;
export const onMat = (r) => r.position === square(r);
export function canSee(r) {
  return !isWatch(r) || r.reveal || distance(r.position, square(r)) <= 1;
}
export function compass(r) {
  const m = places[r.id],
    to = square(r),
    route = path(m, r.position, to);
  return {
    direction: stepOf(r.position, route[0]),
    steps: route.length,
    word: { left: 'gharb', right: 'sharq', up: 'shamal', down: 'janub' }[
      stepOf(r.position, route[0])
    ],
  };
}
export function extra(r) {
  const { idx, marks } = instructions(r);
  if (idx === 1) return [Math.min(4, r.straight), 4];
  if (idx === 4) return [Number(r.handoff), 1];
  if (idx === 8) return [r.assisted ? 0 : r.leg, 3];
  return [r.found.length, marks.length];
}
export function restInfo(r) {
  const m = places[r.id],
    bits = terrain(m, r.position);
  const matching = bits.findIndex((match, i) => match && r.partner?.marks.includes(i));
  const id = matching >= 0 ? matching : bits.indexOf(true) === -1 ? 4 : bits.indexOf(true);
  const special = season(r.day);
  const cost =
    r.partner?.signals?.[1] && !r.rests
      ? 0
      : matching >= 0 || id === special
        ? 1
        : id === 4
          ? r.partner?.trait === 3
            ? 2
            : 3
          : 2;
  return { id, cost, word: breakTypes[id], label: standby[id], season: special };
}
export const turnCost = (r) => r.moves + r.pauses;
function baseRun(id, index, day, period, partner) {
  const m = places[id];
  return {
    id,
    index,
    day,
    period,
    partner,
    leg: 0,
    position: m.start,
    companion: partner ? m.stall : null,
    capacity: partner?.capacity ?? 0,
    energy: partner?.capacity ?? 0,
    held: false,
    handoff: false,
    recall: false,
    steps: 0,
    straight: 0,
    moves: 0,
    pauses: 0,
    rests: 0,
    dir: 'up',
    found: [],
    reveal: false,
    assisted: false,
    trace: '',
    error: false,
    correct: 0,
  };
}
export function start(s, id, index, kind, member, day, period = 0) {
  if (
    !good(id, 11) ||
    !good(index, 10) ||
    !good(day) ||
    !good(period, 2) ||
    lock(s, id, index, day)
  )
    return s;
  const chosen = index < 7 ? index : kind;
  const partner = index < 8 ? staff(s, chosen, member, day) : null;
  if (index < 8 && (!partner || partner.rule)) return s;
  return write(s, { run: baseRun(id, index, day, period, partner), district: id });
}
// Validated at read time, without altering the existing untouched field state.
export function resumed(s) {
  const r = ledger(s).run;
  if (!r || !good(r.id, 11) || !good(r.index, 10) || !good(r.day) || !good(r.period, 2))
    return null;
  const { m, marks, order } = instructions(r);
  if (
    !good(r.leg, order.route.length - 1) ||
    !m.floor.has(r.position) ||
    !directions.includes(r.dir)
  )
    return null;
  if (!Array.isArray(r.found) || r.found.length > 2 || !r.found.every((p) => marks.includes(p)))
    return null;
  if (
    typeof r.trace !== 'string' ||
    r.trace.length > 600 ||
    !good(r.moves, 3200) ||
    !good(r.pauses, 3200) ||
    !good(r.rests, 1000) ||
    !good(r.capacity, 40) ||
    !good(r.energy, r.capacity) ||
    !good(r.correct, 7)
  )
    return null;
  if (isWatch(r)) return r.partner == null && r.companion === null && !r.recall ? r : null;
  const a = r.partner;
  if (
    !a ||
    !good(a.kind, 6) ||
    a.id !== paddockIds[a.kind] ||
    !(a.member === -1 || good(a.member, 7)) ||
    a.kind !== (r.index < 7 ? r.index : a.kind) ||
    !m.floor.has(r.companion) ||
    !Array.isArray(a.marks) ||
    !a.marks.every((n) => good(n, 3)) ||
    typeof a.name !== 'string' ||
    a.name.length > 30 ||
    !good(a.coat, 2) ||
    !good(a.trait, 3) ||
    r.capacity < 16
  )
    return null;
  if (r.position === r.companion || (!r.held && !r.recall && distance(r.position, r.companion) > 1))
    return null;
  return r;
}
export function pauseReason(s, r, day) {
  if (!r?.partner || r.partner.local) return '';
  const next = staff(s, r.partner.kind, r.partner.member, day);
  return next?.rule ?? 'This volunteer is at home.';
}
export function abandon(s) {
  return write(s, { run: null });
}
export function volunteer(s, day) {
  const r = resumed(s);
  if (!r?.partner) return s;
  return start(s, r.id, r.index, r.partner.kind, -1, day, r.period);
}
function addTrace(r, c) {
  return r.trace.length < 600 ? r.trace + c : r.trace;
}
function collect(r) {
  const { idx, marks } = instructions(r);
  if (!marks.includes(r.position) || r.found.includes(r.position) || idx === 7) return r;
  return { ...r, found: [...r.found, r.position] };
}
export function move(r, dir) {
  if (!directions.includes(dir) || r.recall || r.moves >= 3199) return r;
  const to = r.position + vectors[dir],
    { m } = instructions(r);
  const parking = r.held && r.position === m.pads[instructions(r).order.route[r.holdAt]];
  if (!m.floor.has(to) || (r.held && r.companion === to && !parking)) return r;
  const walking = r.partner != null && !r.held;
  if (walking && !r.energy) return r;
  const steps = walking ? (r.dir === dir ? r.steps + 1 : 1) : 0;
  const ease = r.partner?.trait === 1 && terrain(m, to)[1];
  const energy = r.energy - Number(walking && !ease);
  return collect({
    ...r,
    dir,
    position: to,
    companion: walking || parking ? r.position : r.companion,
    moves: r.moves + 1,
    energy,
    steps,
    straight: Math.max(r.straight, steps),
    trace: addTrace(r, 'urdl'[directions.indexOf(dir)]),
  });
}
export function rest(r) {
  if (r.recall || !r.partner || r.held || r.rests >= 999 || r.pauses >= 3197) return r;
  const { marks, idx } = instructions(r);
  const hit = idx === 7 && marks.includes(r.position) && !r.found.includes(r.position);
  if (!hit && r.energy === r.capacity) return r;
  return {
    ...r,
    found: hit ? [...r.found, r.position] : r.found,
    energy: r.capacity,
    steps: 0,
    rests: r.rests + 1,
    pauses: r.pauses + restInfo(r).cost,
    trace: addTrace(r, 'x'),
  };
}
export function reveal(r) {
  return isWatch(r) && !r.reveal ? { ...r, reveal: true, assisted: true } : r;
}
export function halt(r) {
  if (
    !r.partner ||
    r.held ||
    r.recall ||
    !onMat(r) ||
    r.leg + 1 >= instructions(r).order.route.length
  )
    return r;
  return { ...r, held: true, steps: 0, holdAt: r.leg };
}
export function recall(r) {
  if (!r.held || r.recall) return r;
  const handoff = r.handoff || (r.holdAt === 0 && onMat(r) && r.leg === 1);
  return { ...r, held: false, handoff, recall: distance(r.position, r.companion) > 1 };
}
export function come(r) {
  if (!r.recall) return r;
  const p = path(places[r.id], r.companion, r.position);
  if (!p || p.length < 2) return { ...r, recall: false };
  return { ...r, companion: p[0], recall: p.length > 2 };
}
export function choices(r) {
  const i = target(r),
    c = chapters[r.id],
    out = [i, (i + 2 + (r.leg % 2)) % 7, (i + 5) % 7];
  const pivot = (r.id + r.leg + r.index + r.day) % 3;
  return [...out.slice(pivot), ...out.slice(0, pivot)].map((k) => c.signs[k]);
}
export function answer(r, id) {
  if (!onMat(r) || r.recall || (r.held && r.holdAt !== r.leg)) return r;
  if (sign(r.id, target(r)) !== id) return { ...r, error: true };
  return {
    ...r,
    leg: r.leg + 1,
    correct: r.correct + Number(!r.error),
    error: false,
    reveal: false,
    energy: r.partner?.trait === 2 && !r.leg ? r.capacity : r.energy,
  };
}
export function result(r) {
  const { order, pace, m } = instructions(r),
    [progress, goal] = extra(r);
  const done = r.leg === order.route.length;
  const beat = done && turnCost(r) <= pace,
    side = done && progress >= goal;
  return {
    done,
    beat,
    extra: side,
    player: r.partner?.name ?? watchName(m.id),
    score: turnCost(r),
    stars: done ? 1 + Number(beat) + Number(side) : 0,
  };
}
function remember(s, r, day) {
  const a = r.partner;
  if (!a || a.member === -1) return s;
  const h = history(s, a.kind, a.member),
    seasons = h.seasons.slice();
  seasons[season(day)] = Math.min(9999, seasons[season(day)] + 1);
  const worker = {
    seasons,
    day,
    today: h.day === day ? h.today + 1 : 1,
    places: Object.fromEntries([...h.sites, r.id].map((id) => [id, true])),
  };
  const first = !h.sites.includes(r.id);
  const p = s.pastures[a.kind];
  let next = write(
    {
      ...s,
      pastures: {
        ...s.pastures,
        [a.kind]: {
          ...p,
          herd: p.herd.map((b) =>
            b.id === a.member && first ? { ...b, trust: Math.min(30, b.trust + 1) } : b
          ),
        },
      },
    },
    { workers: { ...ledger(s).workers, [a.kind + '-' + a.member]: worker } }
  );
  next = updateCare(next, a.id, (c) => ({
    ...c,
    bond: Math.min(30, c.bond + Number(first)),
    needs: c.needs.map((n, i) => Math.min(6, n + Number(i === day % 3 || i === 0))),
  }));
  return next;
}
export function finish(s, r, day) {
  const { m, order } = instructions(r),
    score = result(r),
    active = resumed(s);
  if (
    !score.done ||
    !active ||
    r.id !== active.id ||
    r.index !== active.index ||
    r.leg !== active.leg + 1 ||
    !onMat(active) ||
    pauseReason(s, active, day)
  )
    return s;
  const l = ledger(s),
    prev = record(s, r.id, r.index),
    old = district(s, r.id);
  const best = !!prev && prev.best <= score.score;
  const row = {
    best: best ? prev.best : score.score,
    beat: !!prev?.beat || score.beat,
    extra: !!prev?.extra || score.extra,
    plays: Math.min(99999, (prev?.plays ?? 0) + 1),
    day: prev?.day ?? day,
    service: prev?.service ?? old.service,
    who: best ? prev.who : score.player,
    trace: best ? prev.trace : r.moves + r.rests <= 600 ? r.trace : '',
    words: Math.max(count(prev?.words, order.route.length), r.correct),
  };
  const bonus = placeOfDay(day) === r.id && l.daily !== day;
  let next = write(s, {
    run: null,
    rows: { ...l.rows, [key(r.id, r.index)]: row },
    daily: bonus ? day : l.daily,
    recent: {
      id: r.id,
      index: r.index,
      score: score.score,
      player: score.player,
      beat: score.beat,
      extra: score.extra,
      day,
      bonus,
      first: !prev,
    },
  });
  const trained =
    r.partner &&
    r.partner.member !== -1 &&
    !history(s, r.partner.kind, r.partner.member).sites.includes(r.id);
  next = remember(next, r, day);
  if (trained && (r.partner.signals?.[2] || r.partner.signals?.[3])) {
    const local = { ...next, site: m.home },
      z = zone(local);
    next = {
      ...changeZone(local, {
        pressure: Math.max(0, z.pressure - Number(!!r.partner.signals[3])),
        compost: Math.min(9, z.compost + Number(!!r.partner.signals[2])),
      }),
      site: s.site,
    };
  }
  if (!prev || bonus) {
    const local = { ...next, site: m.home },
      z = zone(local);
    const watch = isWatch(r),
      side = watch || r.index === 7;
    const patched = changeZone(local, {
      pressure: Math.max(0, z.pressure - Number(watch) * 2 - Number(bonus)),
      compost: clamp(z.compost + Number(!watch) + Number(bonus), 0, 9),
    });
    next = {
      ...patched,
      site: s.site,
      tended: s.tended.map((n, i) => (m.home === i && side ? Math.min(4, n + 1) : n)),
    };
  }
  return next;
}
export function replay(id, row) {
  const m = places[id];
  let p = m.start;
  const moves = [p];
  if (typeof row?.trace !== 'string' || row.trace.length > 600) return [];
  for (const action of row.trace) {
    if (action === 'x') continue;
    const dir = directions['urdl'.indexOf(action)];
    if (!dir || !m.floor.has(p + vectors[dir])) return [];
    p += vectors[dir];
    moves.push(p);
  }
  return moves;
}
