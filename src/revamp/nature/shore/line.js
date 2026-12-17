// A rod and a small release basket share the fish, record book, surveys and
// water conditions of a net outing. All lengths and currents are game units.
import { conditions, encounter, land, primeTide } from '../field.js';
import { surveyZone, waters } from '../beds.js';
import { keep, leadId } from '../wildlife.js';
import { SPECIES } from '../catalogue.js';

export const span = 32; // ticks per change of current
const limit = (n, a, b) => Math.min(b, Math.max(a, n));
const weight = [0, 1, 2, 1];
export const pulls = [
  { ar: 'تَقْتَرِبُ السَّمَكَةُ.', en: 'The fish swims closer.', cue: 'Reel in', force: -18 },
  { ar: 'تَسْبَحُ إِلَى الْجَانِبِ.', en: 'It turns sideways.', cue: 'Hold', force: 3 },
  { ar: 'تَبْتَعِدُ السَّمَكَةُ.', en: 'The fish pulls away.', cue: 'Let out', force: 24 },
];

export function forecast(s) {
  const { tide, weather } = conditions(s),
    cast = encounter(s),
    rig = s.reserve.rig ?? 0;
  const id = cast.id,
    bed = surveyZone(id),
    side = (id + s.site) % 2 ? 1 : -1;
  const wind = weather === 'rih' && s.bait !== 3;
  const current = { Low: 2 * side, Rising: 6, High: 3 * side, Falling: -6 }[tide];
  const spill = wind ? side * 4 : weather === 'matar' ? side * 2 : 0;
  const drag = (current + spill) * (bed === 2 ? 1.45 : bed === 3 ? 0.64 : 1);
  const drift = limit(
    Math.round(drag * (cast.matched ? 0.67 : 1) * (1 - weight[s.pole] * 0.08)),
    -14,
    14
  );
  const length = 66 + (id % 4) * 6 + (bed === 2 ? 7 : 0) + (wind ? 4 : 0);
  const beatMs = limit(Math.round(1820 / cast.speed), 1140, 2420);
  const family = (id * 7 + rig + Math.floor(s.turn / 4)) % 4;
  const stamp = [
    s.turn,
    s.site,
    s.pole,
    s.bait,
    rig,
    id,
    cast.centre,
    cast.tolerance,
    cast.bonus,
    beatMs,
  ].join('.');
  return {
    site: s.site,
    id,
    cast,
    bed,
    tide,
    weather,
    drift,
    beatMs,
    length,
    family,
    rig,
    pole: s.pole,
    bait: s.bait,
    friend: leadId(s),
    reeds: s.tended[s.site],
    stamp,
    centre: cast.centre,
    tolerance: cast.tolerance,
  };
}
const courses = [
  [0, 2, 0, 1, 0, 2, 0, 1],
  [1, 0, 0, 2, 1, 0, 2, 0],
  [0, 1, 2, 0, 0, 2, 1, 0],
  [2, 0, 1, 0, 2, 0, 0, 1],
];
export function pulse(v, n) {
  const index = courses[v.family][Math.floor(n / span) % 8];
  const strength = index === 2 && v.bed === 2 ? 3 : index === 0 && v.weather === 'matar' ? -2 : 0;
  return { ...pulls[index], index, force: pulls[index].force + strength };
}
export const landAt = (v, aim) => limit(Math.round(aim) + v.drift, 0, 100);
export const hit = (v, aim) => Math.abs(landAt(v, aim) - v.centre) <= v.tolerance;
export const begin = (v, aim) => ({
  aim: limit(Math.round(aim), 0, 100),
  ticks: 0,
  load: 50,
  out: 0,
  distance: v.length,
  status: hit(v, aim) ? 'pull' : 'miss',
  worst: 0,
  uneven: 0,
  action: 1,
});
export function advance(v, state, action, count) {
  if (state.status !== 'pull' || ![0, 1, 2].includes(action)) return state;
  const m = { ...state, action };
  for (let i = 0; i < Math.min(span, count); i++) {
    const p = pulse(v, m.ticks);
    // Elastic line. Bamboo recovers steadily, cork gains distance, ash
    // damps sudden pulls and willow helps on a moving tide.
    const response =
      v.pole === 2 ? 0.82 : v.pole === 3 && ['Rising', 'Falling'].includes(v.tide) ? 0.88 : 1;
    const pull = (p.force + [22, -3, -24][action]) * response;
    const gain =
      [v.pole === 1 ? 22 : 20, 0, -3][action] + [4, 1, -2][p.index] + (v.cast.prime ? 1 : 0);
    m.load = limit(m.load + (pull + (50 - m.load) * 0.18) / span, 0, 100);
    const offset = Math.abs(50 - m.load);
    if (offset > 22) m.uneven++;
    m.worst = Math.max(m.worst, offset);
    m.out = offset >= 42 ? m.out + 1 : Math.max(0, m.out - 2);
    m.distance = limit(m.distance - gain / span, 0, v.length + 15);
    m.ticks++;
    if (m.out >= span || m.ticks >= 32 * span)
      m.status = m.ticks >= 32 * span ? 'rest' : m.load > 50 ? 'tight' : 'loose';
    else if (m.distance === 0 && offset <= 31) m.status = 'landed';
    if (m.status !== 'pull') break;
  }
  return m;
}
export function lostReason(status) {
  return {
    miss: 'The float drifted outside the ring. Aim a little against the current.',
    loose: 'Too much slack. Reel in when the fish comes closer.',
    tight: 'The line pulled too tight. Let out line when the fish swims away.',
    rest: 'The fish went back to the shoal. Reel in on the gentle pulls.',
  }[status];
}
export const pressure = (n) => (n < 28 ? 'Slack' : n > 72 ? 'Tight' : 'Steady');
export function snapshot(s, v, m, calm) {
  return keep(s, { lineCast: m && m.status === 'pull' ? { stamp: v.stamp, m, calm } : null });
}
export function resumable(s, v) {
  const saved = s.reserve.lineCast;
  const r = saved?.m;
  if (
    !saved ||
    saved.stamp !== v.stamp ||
    !r ||
    r.status !== 'pull' ||
    typeof saved.calm !== 'boolean'
  )
    return null;
  for (const [k, lo, hi] of [
    ['aim', 0, 100],
    ['ticks', 0, 32 * span - 1],
    ['load', 0, 100],
    ['distance', 0, v.length + 15],
    ['out', 0, span - 1],
    ['uneven', 0, r.ticks],
    ['worst', 0, 50],
    ['action', 0, 2],
  ]) {
    if (
      !Number.isFinite(r[k]) ||
      r[k] < lo ||
      r[k] > hi ||
      (!['distance', 'load', 'worst'].includes(k) && !Number.isInteger(r[k]))
    )
      return null;
  }
  if (!hit(v, r.aim)) return null;
  return saved;
}
export function finish(s, v, m) {
  if (
    !m ||
    m.status === 'pull' ||
    forecast(s).stamp !== v.stamp ||
    s.reserve.cup ||
    s.contest?.length < 3
  )
    return [s, 'The tide has changed. Set up a fresh cast.'];
  const newRecord = m.status === 'landed';
  const error = Math.abs(landAt(v, m.aim) - v.centre);
  const penalty = Math.round((m.uneven / span) * 1.5);
  const gap = newRecord ? Math.min(v.tolerance, error + penalty) : v.tolerance + 1;
  const [next, report] = land(snapshot(s, v, null), v.cast, v.centre + gap);
  if (!newRecord) return [next, lostReason(m.status)];
  const record = next.guide[v.id],
    prior = s.guide[v.id]?.rod;
  const last = record.last;
  const note = {
    ...last,
    pole: v.pole,
    bait: v.bait,
    offset: error,
    uneven: m.uneven,
    drift: v.drift,
    turn: s.turn,
  };
  const best =
    !prior?.best ||
    prior.best.length < last.length ||
    (prior.best.length === last.length && prior.best.score < last.score)
      ? note
      : prior.best;
  const rod = {
    best,
    last: note,
    count: (prior?.count || 0) + 1,
    trophy: prior?.trophy || gap <= 2,
    clean: !!prior?.clean || (!m.uneven && v.cast.prime && gap <= 2),
  };
  next.guide[v.id] = { ...record, rod };
  return [
    next,
    report +
      ' ' +
      (!m.uneven
        ? 'Steady line throughout.'
        : penalty
          ? 'The line went slack or pulled tight.'
          : 'A small wobble. You recovered.') +
      (!prior?.clean && rod.clean ? ' First gold line for this fish!' : ''),
  ];
}
export function rodBoard(s) {
  const rows = SPECIES.flatMap(([name], id) => {
    const r = s.guide[id]?.rod;
    return r?.best && Number.isFinite(r.best.length)
      ? [{ id, name, where: waters(id)[0], ...r }]
      : [];
  }).sort((a, b) => b.best.length - a.best.length || b.best.score - a.best.score || a.id - b.id);
  return {
    rows,
    clean: rows.filter((r) => r.clean).length,
    trophies: rows.filter((r) => r.trophy).length,
    tides: new Set(rows.map((r) => r.best.tide)).size,
    skies: new Set(rows.map((r) => r.best.weather)).size,
  };
}
// Tides recur every four turns, and the weather pattern over seven.
export function almanac(s, id) {
  const rows = [];
  for (let i = 0; i < 28; i++) {
    const info = conditions({ ...s, turn: s.turn + i });
    if (info.tide === primeTide(id) && !rows.some((r) => r.weather === info.weather))
      rows.push({ ...info, in: i });
  }
  return rows;
}
