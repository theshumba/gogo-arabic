// Keep the territory ledger separate from the released time trials and arena.
// The current beat is stored directly so even a half-steered run resumes paused.
import { validWatch } from '../watch/service.js';
import { register, weeks, projects } from './council.js';
import { missions } from './briefing.js';
import { course } from './coast.js';

export const key = 'gogo-revamp:lantern-coast-v1';
const int = (n, lo, hi) => Number.isSafeInteger(n) && n >= lo && n <= hi;
const count = (n) => int(n, 0, 10000000);
const island = (n) => int(n, 0, 17);
const runner = (n) => int(n, 0, 199);
const club = (n) => int(n, 0, 3);
const entry = (n) => int(n, 0, 7);
const list = (xs, max, test) => Array.isArray(xs) && xs.length <= max && xs.every(test);
const row = (xs, length, test) => list(xs, length, test) && xs.length === length;
const unique = (a) => new Set(a).size === a.length;
const text = (a) => typeof a === 'string' && a.length <= 2000;
const record = (e) =>
  e &&
  island(e.district) &&
  runner(e.leader) &&
  club(e.rival) &&
  Object.hasOwn(missions, e.mode) &&
  count(e.season) &&
  count(e.week) &&
  int(e.winner, -1, 1) &&
  row(e.points, 2, count) &&
  count(e.tick) &&
  int(e.gesture, 0, 2) &&
  int(e.accurate, 0, 3) &&
  list(e.log, 10, text);
function validArea(a) {
  return (
    a &&
    int(a.owner, -1, 3) &&
    int(a.level, 0, 3) &&
    int(a.peace, 0, 3) &&
    int(a.strength, 0, 5) &&
    row(a.improvements, a.level, (n) => int(n, 0, 2)) &&
    unique(a.improvements) &&
    [a.visits, a.rescues, a.relay, a.repairs].every(count) &&
    (a.last === null || record(a.last))
  );
}
function validCup(c) {
  if (c === null) return true;
  return (
    !!c &&
    row(c.venues, 3, island) &&
    list(c.rounds, 3, (r) =>
      list(r, 4, (t) => t && entry(t.a) && entry(t.b) && entry(t.winner) && row(t.points, 2, count))
    ) &&
    row(c.pair, 8 / 2 ** c.rounds.length, entry) &&
    unique(c.pair) &&
    (c.pair.length === 1 ? c.winner === c.pair[0] : c.winner === null)
  );
}
function validRun(g, s) {
  if (!g) return g === null;
  if (
    !Object.hasOwn(missions, g.mode) ||
    !island(g.district) ||
    g.club !== s.club ||
    g.week !== s.week ||
    g.season !== s.season ||
    !club(g.rival) ||
    g.size !== (g.mode === 'race' ? 1 : s.size) ||
    !int(g.pilot, 0, g.size - 1) ||
    !int(g.wind, 0, 3) ||
    !int(g.tick, 0, g.limit) ||
    !int(g.limit, 1, 160) ||
    !int(g.plan, 0, 3) ||
    !int(g.rating, 0, 2) ||
    !int(g.seed, 0, 100000000) ||
    !int(g.call, 0, 2) ||
    !int(g.answered, 0, 3) ||
    !int(g.accurate, 0, g.answered) ||
    !int(g.shortcuts, 0, 1) ||
    !row(g.points, 2, count) ||
    !row(g.claim, 3, (n) => int(n, -1, 1)) ||
    !list(g.services, 3, (x) => int(x, 0, projects.length - 1)) ||
    (g.mode === 'works' &&
      (!int(g.project, 0, 2) ||
        s.areas[g.district].improvements.includes(g.project) ||
        s.boards < 2)) ||
    (g.bracket && (!s.cup || s.cup.winner !== null || s.cup.pair[0] !== s.club)) ||
    (!g.bracket && g.district !== s.selected) ||
    !text(g.notice) ||
    !list(g.events, 6, (e) => e && count(e.tick) && text(e.label)) ||
    (g.finished ? !int(g.winner, -1, 1) : g.winner !== null)
  )
    return false;
  if (
    g.trip != null &&
    (!int(g.trip.slot, 0, g.size - 1) ||
      !int(g.trip.start, 0, 1) ||
      !int(g.trip.choice, -1, 1) ||
      typeof g.trip.boarded !== 'boolean' ||
      (g.trip.boarded && g.trip.choice < 0))
  )
    return false;
  if (g.delivered != null && !int(g.delivered, 0, 1)) return false;
  const b = course(g.district),
    num = g.size * (['race', 'relay'].includes(g.mode) ? 2 : 1);
  if (g.target !== null && !b.open.has(g.target)) return false;
  if (g.rideSlot != null && !int(g.rideSlot, -1, num - 1)) return false;
  if ([g.rideFrom, g.rideTo].some((n) => n != null && ![0, 0.5, 1].includes(n))) return false;
  return (
    row(
      g.crew,
      num,
      (a, i) =>
        a &&
        runner(a.id) &&
        a.side === Number(i >= g.size) &&
        a.slot === i % g.size &&
        (a.via == null || b.open.has(a.via)) &&
        int(a.duty ?? 0, 0, 5) &&
        int(a.lap ?? 0, 0, 7) &&
        int(a.meter ?? 0, 0, 3) &&
        b.open.has(a.pos) &&
        b.open.has(a.from) &&
        int(a.dir, 0, 3) &&
        int(a.cargo, -1, 2) &&
        row(a.cd, 4, count) &&
        [a.surge, a.energy, a.rig, a.delay, a.steps, a.tags, a.power, a.duration, a.work].every(
          count
        )
    ) && unique(g.crew.map((q) => q.id))
  );
}
export function valid(s) {
  return (
    !!s &&
    s.version === 1 &&
    int(s.seals ?? 0, 0, 15) &&
    int(s.lastGrant ?? -1, -1, s.season) &&
    s.clubJoined === true &&
    typeof s.contest === 'boolean' &&
    club(s.club) &&
    int(s.week, 0, weeks) &&
    count(s.season) &&
    island(s.selected) &&
    island(s.news) &&
    row(s.areas, 18, validArea) &&
    [s.boards, s.travel, s.favour, s.wins, s.calls, s.cups].every(count) &&
    (s.debt === null || island(s.debt)) &&
    [1, 3, 5].includes(s.size) &&
    row(s.picks, 5, runner) &&
    unique(s.picks) &&
    int(s.speed, 0, 2) &&
    int(s.rating, 0, 2) &&
    int(s.clock, 0, 2) &&
    validCup(s.cup) &&
    row(s.best, 3, count) &&
    row(s.local, 18, (n) => int(n, -1, 1)) &&
    list(s.record, 24, record) &&
    list(s.history, 24, (h) => h && count(h.season) && int(h.position, 1, 4) && count(h.points)) &&
    s.xp &&
    typeof s.xp === 'object' &&
    Object.values(s.xp).every(count) &&
    list(s.ribbons, 18, island) &&
    unique(s.ribbons) &&
    text(s.message) &&
    validRun(s.active, s) &&
    validWatch(s, weeks)
  );
}
export function readCoast(leader, size, storage) {
  const first = register(leader, size);
  try {
    const raw = (storage ?? localStorage).getItem(key);
    if (raw === null) return { state: first, failed: false };
    const saved = JSON.parse(raw);
    if (saved?.version === 1 && saved.local == null) saved.local = Array(18).fill(-1);
    if (valid(saved)) return { state: saved, failed: false };
  } catch {
    // An unavailable or unreadable ledger is never overwritten.
  }
  return { state: first, failed: true };
}
export function saveCoast(state, storage) {
  if (!state.clubJoined) return true;
  try {
    (storage ?? localStorage).setItem(key, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}
