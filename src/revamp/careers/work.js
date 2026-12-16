import { requestAction, restoreRequests } from './requests/desk.js';
import { exhibit } from './souvenirs.js';
import { shift } from './service.js';
import { prior, buyNode } from './lessons.js';
import { eligible, pinLevel } from './exhibitions.js';
import { jobs } from './occupations.js';
import { badges, limits, totalSeals, toolPrice } from './skills.js';
import { domains, validCount, entitlement, domainFor } from './practice.js';
import { blankJob, dispatch, workActions } from './fieldwork.js';
export { branches } from './skills.js';
import { careers, guilds } from './guilds.js';

import { backgrounds, readPassport } from './passport.js';
export { key, backgrounds, initial } from './passport.js';
export const restore = (raw) => readPassport(raw, restoreRequests);
export const gear = [
  ['Lunch tin', 'Raise shift energy by 3'],
  ['Ledger', 'Earn 2 extra tokens per order'],
  ['Satchel', 'Double pay on every third order'],
];
export function book(state) {
  return { ...blankJob(), ...state.books[state.career] };
}
export function passport(state) {
  return guilds.map((g, i) => {
    const entries = careers.flatMap((job, j) =>
      job.district === i && state.books[j] ? [state.books[j]] : []
    );
    const orders = entries.reduce((sum, b) => sum + b.orders, 0);
    return {
      district: g,
      orders,
      trained: entries.filter((b) => b.orders > 0).length,
      bonus: entries.filter((b) => b.earned >= 27 || b.prestige).length,
    };
  });
}
export function stats(state) {
  const b = book(state);
  const total = (i) => b.ranks[i] + b.ranks[i + 4] + b.ranks[i + 8];
  const specialism = b.sequence % 3;
  const premium = Math.floor(
    b.ranks.slice(specialism * 4, specialism * 4 + 4).reduce((sum, n) => sum + n, 0) / 4
  );
  const district = passport(state)[careers[state.career].district].bonus;
  const info = badges(state, b, jobs[state.career], b.focus);
  const seals = Math.min(6, totalSeals(state));
  const raw =
    8 +
    district +
    total(0) +
    3 * b.gear[0] +
    (state.background === 0 ? 4 : 0) +
    seals +
    info.skill.shift;
  const cap = Math.min(limits.energy, raw <= 40 ? raw : 40 + Math.floor((raw - 40) / 2));
  const basePay = 3 + total(1) + 2 * b.gear[1] + (state.background === 1 ? 1 : 0);
  return {
    cap,
    raw,
    basePay,
    seals,
    energy: Math.max(0, cap - b.spent),
    premium,
    district,
    pay: basePay + premium,
    practice: 12 + 2 * total(2),
    recovery: 10 + 2 * total(3),
    spare: Math.max(0, Math.min(120, b.earned) - b.ranks.reduce((a, v) => a + v, 0)),
    level: Math.min(40, 1 + Math.floor(b.earned / 3)),
  };
}
// Advance the order on a completed answer only. Browsing another trade never rerolls it.
export function order(state) {
  const { words } = careers[state.career];
  const b = book(state);
  const right = words[b.sequence % words.length];
  const options = [right];
  const offset = Math.floor(b.sequence / words.length);
  for (let i = 0; i < 3; i++)
    options.push(words[(b.sequence + 1 + ((i + offset) % (words.length - 1))) % words.length]);
  let seed = (b.sequence + 47) * (state.career + 145);
  for (let n = 3; n > 0; n--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const k = (seed >>> 12) % (n + 1);
    [options[k], options[n]] = [options[n], options[k]];
  }
  return { options, right, large: !!b.gear[2] && b.sequence % 3 === 2 };
}
export const price = (b, i) => 10 * (b.gear[i] + 1) ** 2;
function chooseTrade(state, career) {
  const next = { ...state, career };
  if (state.requests?.open && career !== state.career)
    next.requests = { ...state.requests, open: '' };
  return next;
}
export function update(state, type, arg) {
  if (type === 'select' && Number.isInteger(arg) && careers[arg]) return chooseTrade(state, arg);
  if (type === 'start' && state.background === null && Number.isInteger(arg) && backgrounds[arg])
    return { ...state, background: arg };
  if (state.background === null) return state;
  if (type === 'request') return requestAction(state, arg);
  if (type === 'shelf') return exhibit(state, arg);
  if (type === 'take') {
    const { career, focus, exhibit = false } = arg || {};
    if (!validCount(career) || !careers[career] || !validCount(focus) || focus > 2) return state;
    const next = chooseTrade(state, career);
    const b = book(next);
    if (exhibit && !eligible(b)) return state;
    return {
      ...next,
      books: { ...next.books, [career]: { ...b, focus, exhibit: exhibit === true } },
    };
  }
  const b = book(state);
  const s = stats(state);
  const info = badges(state, b, jobs[state.career], b.focus);
  if (type === 'workshop') return shift(state, b, s, arg);
  if (workActions.includes(type)) return dispatch(state, b, s, type, arg);
  let patch;
  if (type === 'pin') {
    if (arg === null) {
      const out = { ...state };
      delete out.pin;
      return out;
    }
    if (!validCount(arg) || !pinLevel(state.books[arg])) return state;
    return { ...state, pin: arg };
  }
  if (type === 'exhibit' && typeof arg === 'boolean' && (!arg || eligible(b)))
    patch = { exhibit: arg };
  if (type === 'focus' && Number.isInteger(arg) && arg >= 0 && arg < 3) patch = { focus: arg };
  if (type === 'equip' && Number.isInteger(arg) && arg >= 0 && arg <= 2) {
    const cost = b.tools & arg ? 0 : toolPrice(info, arg);
    if (b.tokens < cost) return state;
    patch = { tools: b.tools | arg, equipped: arg, tokens: b.tokens - cost };
  }
  if (type === 'claim') {
    const domain = arg?.domain;
    if (
      !Object.hasOwn(domains, domain) ||
      !validCount(arg.total) ||
      domainFor(jobs[state.career], b.focus) !== domain
    )
      return state;
    const xp = Math.min(entitlement(state, domain, arg.total), limits.points - b.earned);
    if (xp <= 0) return state;
    const claimed = { ...state.claimed, [domain]: (state.claimed?.[domain] || 0) + xp };
    return {
      ...state,
      claimed,
      books: { ...state.books, [state.career]: { ...b, earned: b.earned + xp } },
    };
  }
  if (type === 'prestige') {
    if (b.prestige >= limits.prestige || b.earned < limits.points) return state;
    patch = {
      prestige: b.prestige + 1,
      earned: 0,
      ranks: Array(12).fill(0),
      learned: {},
      spent: 0,
      study: 0,
      rest: 0,
    };
  }
  if (type === 'rest') patch = { spent: 0 };
  if (type === 'respec') patch = { ranks: Array(12).fill(0), learned: {} };
  if (type === 'returnSpec') {
    const learned = { ...b.learned };
    delete learned[b.focus];
    patch = { ranks: b.ranks.map((v, i) => (Math.floor(i / 4) === b.focus ? 0 : v)), learned };
  }
  if (type === 'learn' && s.spare > 0) patch = buyNode(b, state.career, b.focus, arg);
  if (
    type === 'buy' &&
    Number.isInteger(arg) &&
    gear[arg] &&
    b.gear[arg] < (arg === 2 ? 1 : 5) &&
    b.tokens >= price(b, arg)
  ) {
    patch = { tokens: b.tokens - price(b, arg), gear: b.gear.map((n, i) => n + Number(i === arg)) };
  }
  if (
    type === 'train' &&
    Number.isInteger(arg) &&
    arg >= 0 &&
    arg < 12 &&
    s.spare > 0 &&
    b.ranks[arg] < 10
  ) {
    const spec = Math.floor(arg / 4),
      known = prior(b, spec);
    let n = 10 * (arg % 4);
    while (known.has(n)) n++;
    patch = buyNode(b, state.career, spec, n);
  }
  if (type === 'answer' && s.energy > 0) {
    const { options, right, large } = order(state);
    if (!options.includes(arg)) return state;
    const ok = arg === right;
    const orders = b.orders + Number(ok);
    const points =
      1 + Number(b.study + s.practice >= 100) + Number(state.background === 2 && orders % 4 === 0);
    patch = {
      orders,
      study: (b.study + Number(ok) * s.practice) % 100,
      rest: (b.rest + Number(ok) * s.recovery) % 100,
      spent: Math.max(0, b.spent + 1 - Number(ok && b.rest + s.recovery >= 100) * 2),
      earned:
        b.earned >= limits.points
          ? b.earned
          : Math.min(limits.points, b.earned + (ok ? points : 0)),
      power: ok ? Math.min(info.cap, info.power + (state.background === 3 ? 2 : 1)) : b.power,
      sequence: b.sequence + Number(ok),
      tokens: b.tokens + (ok ? s.pay * (large ? 2 : 1) : 0),
    };
  }
  return patch
    ? { ...state, books: { ...state.books, [state.career]: { ...b, ...patch } } }
    : state;
}
