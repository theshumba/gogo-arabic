import { fresh, readCabinet } from './faults/cabinet.js';
import { blankSchool, topicOf, training, report, readSchool } from './coach.js';
import { stagesFor, readWeeks, finishDay, fairSupport, fairValid } from './fairRuns.js';
import { preferred } from './teamwork.js';
import { readLeagues, raceValid, podium } from './championships.js';
import { validConfig } from './operation.js';
import { outfit, staff } from './shifts.js';
import { routes } from './works.js';
import { commissions } from './commissions.js';
import { modifier } from './fieldRules.js';
import { benefitAt, complete, districts, eventValid } from './events.js';
import { startJob, beat, traceJob } from './service.js';

export const ledger = () => ({
  active: null,
  faults: fresh(),
  school: blankSchool(),
  leagues: {},
  weeks: {},
  stamps: {},
  teams: {},
  cases: {},
  sites: {},
  events: {},
  staff: {},
  records: {},
  logs: [],
  total: 0,
});
const nat = (n) => Number.isSafeInteger(n) && n >= 0;
function safeOrder(config, owned) {
  if (!validConfig(config) || !fairValid(null, config)) return false;
  if (config.event) {
    const { region, index } = config.event;
    if (
      !nat(region) ||
      !districts[region] ||
      !nat(index) ||
      index > 2 ||
      !eventValid({ events: { [region]: Array(index).fill(0) } }, config)
    )
      return false;
  }
  return raceValid(null, config) && config.kit.every((k) => owned.includes(k));
}
function validTape(r, owned) {
  if (!r || !safeOrder(r.config, owned) || typeof r.record !== 'string') return false;
  const b = r.rebuilt;
  if (
    !b ||
    !nat(b.water) ||
    !nat(b.tools) ||
    b.water + b.tools > 3 ||
    !Array.isArray(b.veterans) ||
    !b.veterans.every((i) => nat(i) && i < r.config.size - 1)
  )
    return false;
  if (b.trained != null && (!nat(b.trained) || b.trained > 2)) return false;
  if (
    b.bonus != null &&
    !['clock', 'lantern', 'rail', 'charge'].every((k) => nat(b.bonus[k]) && b.bonus[k] <= 100)
  )
    return false;
  return true;
}
function validReceipt(v, c, owned) {
  if (!v || !nat(v.bolts) || !Array.isArray(v.goods) || !v.goods.every((k) => nat(k) && outfit[k]))
    return false;
  if (!!v.short !== stagesFor(c) < 3) return false;
  return (
    v.claimed === null ||
    v.claimed === 'bolts' ||
    (v.goods.includes(v.claimed) && owned.includes(v.claimed))
  );
}
function assignments(order) {
  return order?.length <= 3 && Array.isArray(order) && order.every((i) => i === 0 || i === 1);
}
export function readLedger(s) {
  const raw = s.headworks;
  const d = ledger();
  if (!raw || typeof raw !== 'object') return d;
  d.faults = readCabinet(raw.faults);
  d.leagues = readLeagues(raw.leagues);
  d.weeks = readWeeks(raw.weeks);
  d.school = readSchool(raw.school);
  if (nat(raw.total)) d.total = raw.total;
  for (const [k, v] of Object.entries(raw.events ?? {}))
    if (nat(+k) && districts[k] && assignments(v)) d.events[k] = v;
  for (const [k, v] of Object.entries(raw.sites ?? {}))
    if (nat(+k) && routes[k] && nat(v)) d.sites[k] = v;
  for (const [k, v] of Object.entries(raw.teams ?? {}))
    if (nat(+k) && commissions[k] && v === 1) d.teams[k] = 1;
  for (const [k, v] of Object.entries(raw.stamps ?? {}))
    if (nat(+k) && commissions[k] && [1, 2].includes(v)) d.stamps[k] = v;
  for (const [k, v] of Object.entries(raw.cases ?? {}))
    if (nat(+k) && commissions[k] && nat(v)) d.cases[k] = v;
  for (const [k, v] of Object.entries(raw.staff ?? {}))
    if (nat(+k) && +k < 500 && nat(v?.visits) && nat(v?.work)) d.staff[k] = v;
  for (const [k, v] of Object.entries(raw.records ?? {}))
    if (/^\d+\/[0-1]$/.test(k) && nat(v?.beats) && safeOrder(v.config, s.owned)) d.records[k] = v;
  if (Array.isArray(raw.logs))
    d.logs = raw.logs.filter((log) => nat(log?.beats) && validTape(log, s.owned)).slice(0, 6);
  // Rebuild a suspended job from inputs. Do not give the award again.
  const r = raw.active;
  if (!validTape(r, s.owned)) return d;
  try {
    const next = traceJob(r.config, r.rebuilt, r.record);
    if (
      !next ||
      next.done !== r.done ||
      (!next.done &&
        (!eventValid(d, r.config) || !raceValid(d, r.config) || !fairValid(d, r.config)))
    )
      return d;
    if (!next.done || next.done === 'Try again') d.active = next;
    else if (validReceipt(r.receipt, r.config, s.owned)) d.active = { ...next, receipt: r.receipt };
  } catch {
    /* A damaged tape leaves the mission board open. */
  }
  return d;
}
export const confirmed = (d, c) => !!d.cases[c.machine];
export function benefits(d, c) {
  const region = benefitAt(d, c.course);
  const veterans = [];
  staff(c).forEach(({ person }, i) => {
    if ((d.staff[person]?.visits ?? 0) >= 2) veterans.push(i);
  });
  return {
    ...region,
    veterans,
    trained: Math.min(
      2,
      training(topicOf(d, c.machine % 10)) + Number(!!d.faults?.best[c.machine])
    ),
    bonus: fairSupport(d, c),
    certified: !!d.stamps[c.machine],
    online: !!d.sites[c.course],
  };
}
export function enlist(s, config = s.config) {
  const d = s.headworks;
  if (
    !d ||
    d.active ||
    s.active ||
    s.cup?.race ||
    !safeOrder(config, s.owned) ||
    !eventValid(d, config) ||
    !raceValid(d, config) ||
    !fairValid(d, config)
  )
    return s;
  return {
    ...s,
    headworks: {
      ...d,
      faults: { ...d.faults, open: null },
      active: startJob(config, benefits(d, config)),
    },
  };
}
export function release(s) {
  if (!s.headworks?.active) return s;
  return { ...s, headworks: { ...s.headworks, active: null } };
}
const recordKey = (c) => [c.machine, Number(c.calm)].join('/');
function awards(s, d, r) {
  const c = r.config,
    record = recordKey(c);
  const goods = [(c.machine + c.variant) % outfit.length, (c.course + c.leader + 5) % outfit.length]
    .map((first) =>
      Array.from({ length: outfit.length }, (_, i) => (first + i) % outfit.length).find(
        (i) => !s.owned.includes(i)
      )
    )
    .filter((i, j, list) => i !== undefined && list.indexOf(i) === j);
  const best = !d.records[record] || r.beats < d.records[record].beats;
  const fresh = !d.cases[c.machine];
  const stamp = r.monitor === 'signed' ? (r.hints || r.tried ? 1 : 2) : 0;
  const better = stamp > (d.stamps[c.machine] ?? 0);
  const team = !d.teams[c.machine] && r.teamwork.includes(preferred(c).id);
  const bolts =
    2 +
    Number(better) * 2 +
    Number(team) * 2 +
    Number(modifier(r) === 7) * 2 +
    Number(!c.calm) +
    Number(!r.spills) +
    Number(fresh);
  const staffRecord = { ...d.staff };
  staff(c).forEach(({ person }, i) => {
    const old = staffRecord[person] ?? { visits: 0, work: 0 };
    staffRecord[person] = { visits: old.visits + 1, work: old.work + r.labour[i] };
  });
  const log = { config: c, record: r.record, beats: r.beats, rebuilt: r.rebuilt };
  const progress = { ...d, staff: staffRecord, logs: [log, ...d.logs].slice(0, 6) };
  const posted = finishDay(progress, r);
  if (stagesFor(c) < 3) {
    r.receipt = { bolts: 1, best: false, fresh: false, goods: [], claimed: null, short: true };
    return { ...s, bolts: s.bolts + 1, headworks: { ...posted, active: r } };
  }
  const updated = complete(
    {
      ...posted,
      total: d.total + 1,
      teams: team ? { ...d.teams, [c.machine]: 1 } : d.teams,
      stamps: better ? { ...d.stamps, [c.machine]: stamp } : d.stamps,
      cases: { ...d.cases, [c.machine]: (d.cases[c.machine] ?? 0) + 1 },
      sites: { ...d.sites, [c.course]: (d.sites[c.course] ?? 0) + 1 },
      records: best
        ? { ...d.records, [record]: { config: c, beats: r.beats, hints: r.hints } }
        : d.records,
    },
    c
  );
  r.receipt = { bolts, best, fresh, stamp, better, team, goods, claimed: null };
  return {
    ...s,
    bolts: s.bolts + bolts,
    fixes: s.fixes + 1,
    stamp: [...new Set([...s.stamp, c.course])],
    headworks: { ...podium(updated, r), active: r },
  };
}
export function order(s, a) {
  const d = s.headworks;
  if (!d?.active || d.active.done) return s;
  const r = beat(d.active, a);
  if (r === d.active) return s;
  if (r.done === 'Restored') return awards(s, report(d, r), r);
  if (r.done) return { ...s, headworks: { ...report(d, r), active: r } };
  return { ...s, headworks: { ...d, active: r } };
}
export function choose(s, good) {
  const d = s.headworks,
    r = d?.active;
  if (r?.done !== 'Restored' || r.receipt.short || r.receipt.claimed !== null) return s;
  const bolts = good === 'bolts';
  if (!bolts && (!r.receipt.goods.includes(good) || s.owned.includes(good))) return s;
  const active = { ...r, receipt: { ...r.receipt, claimed: good } };
  return {
    ...s,
    bolts: s.bolts + (bolts ? 2 : 0),
    owned: bolts ? s.owned : [...s.owned, good],
    headworks: { ...d, active },
  };
}
