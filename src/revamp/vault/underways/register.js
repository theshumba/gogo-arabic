import { routes } from '../works.js';
import { commissions } from '../commissions.js';
import { validConfig } from '../operation.js';
import { staff } from '../shifts.js';
import { begin, retrace, step } from './journey.js';
import { mod } from './watch.js';
const count = (n) => Number.isSafeInteger(n) && n >= 0;
const entry = (c) => [c.machine, c.course, c.variant, c.size, +c.calm].join('/');
const ready = (s, c) => validConfig(c) && c.kit.every((id) => s.owned.includes(id));
export function archive(s) {
  const raw = s.underways;
  const u = { active: null, total: 0, family: {}, sites: {}, medals: {}, times: {}, last: null };
  if (!raw || typeof raw !== 'object') return u;
  if (count(raw.total)) u.total = raw.total;
  for (const [k, v] of Object.entries(raw.family ?? {}))
    if (count(+k) && +k < 10 && [1, 2].includes(v)) u.family[k] = v;
  for (const [k, v] of Object.entries(raw.sites ?? {}))
    if (count(+k) && routes[k] && count(v)) u.sites[k] = v;
  for (const [k, v] of Object.entries(raw.medals ?? {}))
    if (count(+k) && commissions[k] && count(v) && v <= 7) u.medals[k] = v;
  for (const [k, v] of Object.entries(raw.times ?? {}).slice(-120)) {
    if (count(v?.beats) && validConfig(v?.config) && entry(v.config) === k) u.times[k] = v;
  }
  if (validConfig(raw.last)) u.last = raw.last;
  const r = raw.active;
  if (!ready(s, r?.config) || s.active || s.cup?.race || s.headworks?.active) return u;
  const { support: b, config: c } = r;
  if (
    !b ||
    ![0, 1, 2].includes(b.post) ||
    typeof b.certificate !== 'boolean' ||
    !Array.isArray(b.veterans) ||
    b.veterans.length >= c.size ||
    !b.veterans.every((i) => count(i) && i < c.size - 1)
  )
    return u;
  // Rebuild everything interactive, including timeouts, from inputs.
  // Awards are written once by the enclosing office, never on replay.
  try {
    const replay = retrace(c, b, r.record);
    if (replay && replay.done === r.done) {
      if (!replay.done) u.active = replay;
      else if (
        count(r.receipt?.bolts) &&
        r.receipt.bolts <= 20 &&
        [0, 1, 2].includes(r.receipt.post)
      )
        u.active = { ...replay, receipt: r.receipt };
    }
  } catch {
    /* A damaged run leaves the house records intact. */
  }
  return u;
}
export function support(s, c) {
  return {
    veterans: staff(c).flatMap(({ person }, i) =>
      (s.headworks?.staff?.[person]?.visits || 0) >= 2 ? [i] : []
    ),
    post: s.underways.family[c.machine % 10] || 0,
    certificate: !!(s.headworks?.stamps?.[c.machine] || s.headworks?.sites?.[c.course]),
  };
}
export function start(s, c) {
  if (!ready(s, c) || s.underways.active || s.active || s.cup?.race || s.headworks?.active)
    return s;
  return { ...s, underways: { ...s.underways, active: begin(c, support(s, c)), last: c } };
}
function finish(s, r) {
  const u = s.underways,
    c = r.config,
    key = entry(c);
  const best = !u.times[key] || u.times[key].beats > r.beats;
  const old = u.medals[c.machine] || 0;
  const rescue = r.replies === 3;
  const clean = !r.restarts && !r.errors && !r.spills;
  const marks = old | 1 | (rescue ? 2 : 0) | (clean ? 4 : 0);
  const bolts =
    3 +
    r.replies +
    r.milestones.filter((m) => m.rescue).length * 2 +
    Number(clean) * 2 +
    Number(!c.calm) * 2 +
    Number(!old) * 2 +
    Number(mod(r) === 7) * 2;
  const crew = { ...s.headworks.staff };
  staff(c).forEach((worker, i) => {
    const previous = crew[worker.person] || { visits: 0, work: 0 };
    crew[worker.person] = { visits: previous.visits + 1, work: previous.work + r.labour[i] };
  });
  const times = best
    ? Object.fromEntries([
        ...Object.entries(u.times)
          .filter(([k]) => k !== key)
          .slice(-119),
        [key, { config: c, beats: r.beats }],
      ])
    : u.times;
  return {
    ...s,
    bolts: s.bolts + bolts,
    headworks: { ...s.headworks, staff: crew },
    underways: {
      ...u,
      total: u.total + 1,
      times,
      sites: { ...u.sites, [c.course]: (u.sites[c.course] || 0) + 1 },
      medals: { ...u.medals, [c.machine]: marks },
      active: { ...r, receipt: { best, bolts, post: 0, rescue, clean } },
    },
  };
}
export function issue(s, action) {
  const r = s.underways?.active;
  if (!r || r.done) return s;
  const next = step(r, action);
  if (next === r) return s;
  if (next.done) return finish(s, next);
  return { ...s, underways: { ...s.underways, active: next } };
}
export function post(s, choice) {
  const u = s.underways,
    r = u.active;
  if (!r?.done || r.receipt.post || ![1, 2].includes(choice)) return s;
  const active = { ...r, receipt: { ...r.receipt, post: choice } };
  return {
    ...s,
    underways: { ...u, active, family: { ...u.family, [r.config.machine % 10]: choice } },
  };
}
export function release(s) {
  return { ...s, underways: { ...s.underways, active: null } };
}
