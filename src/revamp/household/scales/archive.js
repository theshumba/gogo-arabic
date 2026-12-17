// This file is also used while a farm opens without the market scene.
// Numbers on a receipt describe yesterday’s work. Never pay from a receipt.
const nat = (n, cap = Number.MAX_SAFE_INTEGER) => Number.isSafeInteger(n) && n >= 0 && n <= cap;
const number = (n, cap) => (nat(n, cap) ? n : 0);
const series = (a, n, cap) => Array.from({ length: n }, (_, i) => number(a?.[i], cap));
export const weights = [1, 2, 3, 5, 8];
export const dailyLimit = 3;
export const mass = (mask) => weights.reduce((sum, w, i) => sum + (mask & (1 << i) ? w : 0), 0);
export const laneFor = (day, job) => (job * 7 + ((day - 1) % 25)) % 25;
export const guestFor = (day, job) =>
  laneFor(day, job) * 20 + ((((day - 1) % 20) + job * 3 + 2 * Math.floor((day - 1) / 25)) % 20);
export const weightFor = (day, job, spec) =>
  3 + ((((day - 1) % 14) * 5 + job * 13 + spec * 3 + 2) % 14);
export const displayLevel = (n) => Number(n >= 1) + Number(n >= 3) + Number(n >= 6);
export const wageSources = ['House', 'Bag', 'Bench', 'Larder', 'Tray'];
const valid = (q) => q && nat(q.job, 41) && nat(q.spec, 2);
const option = (s) => (typeof s === 'string' && s.length < 320 ? s : '');
export const freshBench = () => ({
  total: 0,
  paid: 0,
  goods: 0,
  given: 0,
  marks: series([], 42),
  visits: series([], 25),
  funds: series([], 25),
  receipts: [],
  work: null,
});
export function readBench(old, day) {
  const next = freshBench();
  if (!old || typeof old !== 'object') return next;
  for (const name of ['total', 'paid', 'goods', 'given']) next[name] = number(old[name]);
  next.marks = series(old.marks, 42, 7);
  next.visits = series(old.visits, 25, next.total);
  next.funds = series(old.funds, 25, 6);
  if (Array.isArray(old.receipts))
    for (const slip of old.receipts.slice(0, 42)) {
      if (!valid(slip) || !nat(slip.day, day) || slip.day < 1) continue;
      const { job, spec, day: date } = slip;
      next.receipts.push({
        job,
        spec,
        day: date,
        from: number(slip.from, wageSources.length - 1),
        value: number(slip.value, 500),
        meal: number(slip.meal, 500),
        wage: number(slip.wage, 8),
        gift: number(slip.gift, 1),
        change: number(slip.change, 10),
      });
    }
  const w = old.work;
  if (valid(w) && w.day === day && canWork(next, day, w.job)) {
    const tag = w.tag === true,
      mask = tag ? number(w.mask, 31) : 0;
    const tied = tag && w.tied === true && mass(mask) === weightFor(day, w.job, w.spec);
    next.work = {
      day,
      job: w.job,
      spec: w.spec,
      source: option(w.source),
      meal: option(w.meal),
      gift: w.gift === true,
      tag,
      mask,
      tied,
      change: tied ? number(w.change, 10) : 0,
    };
  }
  return next;
}
export const today = (desk, day) => desk.receipts.filter((row) => row.day === day);
export function canWork(desk, day, job) {
  const list = today(desk, day);
  return (
    nat(job, 41) &&
    list.length < dailyLimit &&
    !list.some((r) => laneFor(day, r.job) === laneFor(day, job))
  );
}
export const levelIn = (desk, lane) => displayLevel(desk.funds[lane]);
export function seal(desk, w) {
  return !!(desk.marks[w.job] & (1 << w.spec));
}
export const completeCount = (desk) =>
  desk.marks.reduce((n, m) => n + Number(!!(m & 1)) + Number(!!(m & 2)) + Number(!!(m & 4)), 0);
