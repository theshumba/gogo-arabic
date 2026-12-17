import { careers } from '../../careers/guilds.js';
import { key as tradesKey, readPassport } from '../../careers/passport.js';
import { readPractice } from '../../careers/links.js';
import { domainFor, mastery, endorsement } from '../../careers/practice.js';
import { lanes, neighbours } from '../../town/town.js';
import { mix } from '../../study/text.js';
import { notices } from './notices.js';
import {
  dailyLimit,
  canWork,
  weights,
  weightFor,
  laneFor,
  guestFor,
  today,
  mass,
  completeCount,
  levelIn,
  seal,
} from './archive.js';
import { handOver, supplies, lunches, goodsName } from './supply.js';

export function readTrade(storage) {
  try {
    const db = storage ?? globalThis.localStorage;
    const { career: job, background, books } = readPassport(db.getItem(tradesKey));
    if (background === null) return null;
    const book = books[job],
      spec = book?.focus ?? 0;
    const domain = domainFor(careers[job], spec);
    const rank = mastery(readPractice(db)[domain]).rank;
    return { job, spec, rank, backed: !!book && endorsement(book, spec) > 0 };
  } catch {
    return null;
  }
}
export function posting(day, job, spec) {
  const career = careers[job],
    lane = laneFor(day, job),
    person = neighbours[guestFor(day, job)];
  const [item, answer, ar, en] = notices[career.title][spec];
  const seed = [day, job, spec].join('.');
  const other = mix(
    career.words.filter((k) => k !== answer),
    seed
  ).slice(0, 2);
  return {
    job,
    spec,
    day,
    lane,
    person,
    street: lanes[lane],
    title: career.title,
    role: career.specs[spec],
    item,
    goods: goodsName(item),
    answer,
    ar,
    en,
    words: mix([...other, answer], seed + 'key'),
    target: weightFor(day, job, spec),
  };
}
export const withBench = (h, patch) => ({
  ...h,
  market: { ...h.market, scales: { ...h.market.scales, ...patch } },
});
const valid = (n, limit) => Number.isInteger(n) && n >= 0 && n < limit;
export function wageFor(desk, day, job, spec, trade) {
  const matched = !!(trade && trade.job === job && trade.spec === spec);
  const tools = Number(matched),
    practice = Number(matched && (trade.backed || trade.rank >= 3));
  const heavy = Number(weightFor(day, job, spec) >= 10);
  // Only orders already paid yesterday and the day before affect the local premium.
  // A project's extra lane fund comes from the town. Wages are never compounded.
  const lane = laneFor(day, job);
  const recent = desk.receipts.some(
    (r) => r.day < day && day - r.day <= 2 && laneFor(r.day, r.job) === lane
  );
  const need = Number(!recent);
  const wage = 2 + heavy + need + tools + practice;
  return { base: 2, heavy, need, tools, practice, wage };
}
export function ticket(h, { job, spec }, trade) {
  const {
    day,
    market: { scales: desk },
  } = h;
  const call = posting(day, job, spec);
  const w =
    desk.work?.day === day && job === desk.work.job && spec === desk.work.spec ? desk.work : null;
  const bundles = supplies(h, call.item),
    food = lunches(h);
  const source = bundles.find((a) => a.key === (w?.source || '')),
    meal = food.find((a) => a.key === (w?.meal || ''));
  const missing = !source || !meal;
  const price = wageFor(desk, day, job, spec, trade);
  const contribution = desk.funds[call.lane] < 5 && w?.gift ? 1 : 0;
  const total = price.wage + (source?.value || 0) + (meal?.value || 0);
  const tender = 10 * (Math.floor(total / 10) + 1);
  const change = tender - total;
  const left = dailyLimit - today(desk, day).length;
  const net = total - contribution;
  const mark = seal(desk, call);
  return {
    ...call,
    work: w,
    bundles,
    food,
    price,
    source,
    meal,
    total,
    missing,
    tender,
    change,
    net,
    contribution,
    mark,
    left,
    picked: mass(w?.mask || 0),
    level: levelIn(desk, call.lane),
    can: canWork(desk, day, job),
    completeCount: completeCount(desk),
  };
}
function handOff(h, t) {
  const {
    job,
    spec,
    work,
    day,
    price,
    source,
    meal,
    net,
    contribution,
    person,
    lane,
    missing,
    can,
    change,
  } = t;
  if (
    !can ||
    missing ||
    !work?.tag ||
    !work.tied ||
    work.change !== change ||
    mass(work.mask) !== t.target
  )
    return h;
  const next = structuredClone(h),
    desk = next.market.scales;
  if (
    ![
      net + h.coins,
      desk.total + 1,
      desk.given + contribution,
      desk.goods + source.value + meal.value,
      desk.paid + price.wage,
    ].every(Number.isSafeInteger)
  )
    return h;
  // If both goods come off trays, draw from the later shelf first.
  for (const lot of [source, meal].sort((a, b) => (b.slot ?? -1) - (a.slot ?? -1)))
    if (!handOver(next, lot)) return h;
  next.coins += net;
  next.town.coins = next.farm.coins = next.coins;
  const previous = next.town.friends[person.id] ?? { points: 0 };
  next.town.friends[person.id] = { ...previous, points: Math.min(previous.points + 1, 20) };
  desk.total++;
  desk.paid += price.wage;
  desk.goods += source.value + meal.value;
  desk.given += contribution;
  desk.visits[lane]++;
  desk.funds[lane] = Math.min(6, desk.funds[lane] + 1 + contribution);
  desk.marks[job] |= 1 << spec;
  desk.receipts = [
    {
      day,
      job,
      spec,
      from: source.from,
      value: source.value,
      meal: meal.value,
      wage: price.wage,
      gift: contribution,
      change,
    },
    ...desk.receipts,
  ].slice(0, 42);
  desk.work = null;
  return next;
}
export function adjust(h, action, trade) {
  const {
    day,
    market: { scales: desk },
  } = h;
  const { type, job, spec } = action;
  if (!valid(job, careers.length) || !valid(spec, 3) || action.day !== day) return h;
  const work = desk.work;
  const change = (fields) => withBench(h, { work: { ...work, ...fields } });
  if (type === 'accept') {
    if (work || !canWork(desk, day, job)) return h;
    return change({
      job,
      spec,
      day,
      source: '',
      meal: '',
      gift: false,
      tag: false,
      mask: 0,
      tied: false,
      change: 0,
    });
  }
  if (!work || job !== work.job || spec !== work.spec || work.day !== day) return h;
  if (type === 'leave') return withBench(h, { work: null });
  if (type === 'tag' && !work.tag && action.word === posting(day, job, spec).answer)
    return change({ tag: true });
  if (type === 'weight' && work.tag && !work.tied && valid(action.slot, weights.length))
    return change({ mask: work.mask ^ (1 << action.slot) });
  if (type === 'reset' && work.tag && !work.tied) return change({ mask: 0 });
  if (type === 'untie' && work.tied) return change({ tied: false, change: 0 });
  if (type === 'tie' && work.tag && !work.tied && mass(work.mask) === weightFor(day, job, spec))
    return change({ tied: true });
  if (type === 'count' && work.tied && valid(action.value, 11))
    return change({ change: action.value });
  if (type === 'gift' && desk.funds[laneFor(day, job)] < 5) return change({ gift: !work.gift });
  if (type === 'source' || type === 'meal') {
    const options = type === 'source' ? supplies(h, posting(day, job, spec).item) : lunches(h);
    if (options.some((o) => o.key === action.key)) return change({ [type]: action.key, change: 0 });
  }
  if (type === 'hand' && work.tied) return handOff(h, ticket(h, work, trade));
  return h;
}
export function recommend(h, trade, onlyLane = null) {
  const {
    day,
    market: { scales: desk },
  } = h;
  if (desk.work) return { job: desk.work.job, spec: desk.work.spec };
  // Jobs 25 places apart always share a lane. Serve the lanes with the
  // most unfinished specialities first, so following the daily suggestions
  // can finish the whole book in 42 shifts of three.
  const open = Array(25).fill(0);
  for (const job of careers.keys())
    for (let spec = 0; spec < 3; spec++) if (!seal(desk, { job, spec })) open[job % 25]++;
  const priority = [];
  for (const job of careers.keys()) {
    const lane = laneFor(day, job);
    if (onlyLane !== null && lane !== onlyLane) continue;
    for (let spec = 0; spec < 3; spec++) {
      const score =
        (canWork(desk, day, job) ? 2048 : 0) +
        (!seal(desk, { job, spec }) ? 1024 : 0) +
        open[job % 25] * 64 +
        (job === trade?.job && spec === trade.spec ? 32 : 0) +
        (6 - desk.funds[lane]) * 3 -
        Math.min(4, desk.visits[lane]);
      priority.push({ job, spec, score });
    }
  }
  const pick = priority.sort((a, b) => b.score - a.score)[0];
  return { job: pick.job, spec: pick.spec };
}
