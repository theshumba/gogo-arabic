import { careers, guilds } from './guilds.js';

export const key = 'gogo-revamp:careers-v1';
export const backgrounds = [
  ['Caravan helper', 'Start with 4 extra energy'],
  ['Market runner', 'Earn 1 extra token per order'],
  ['School assistant', 'Gain 1 extra point every 4 orders'],
];
export const branches = [
  ['Endurance', 'Add 1 energy to each shift'],
  ['Barter', 'Earn 1 more token on each order'],
  ['Practice', 'Add 2 study marks per order'],
  ['Rhythm', 'Add 2 rest marks per order'],
];
export const gear = [
  ['Lunch tin', 'Raise shift energy by 3'],
  ['Ledger', 'Earn 2 extra tokens per order'],
  ['Satchel', 'Double pay on every third order'],
];
export const initial = { career: 0, background: null, books: {} };
export function book(state) {
  return (
    state.books[state.career] || {
      earned: 0,
      orders: 0,
      spent: 0,
      tokens: 0,
      sequence: 0,
      study: 0,
      rest: 0,
      gear: [0, 0, 0],
      ranks: Array(12).fill(0),
    }
  );
}
export function restore(raw) {
  try {
    const s = JSON.parse(raw);
    const valid = (n) => Number.isSafeInteger(n) && n >= 0;
    if (
      !s ||
      !valid(s.career) ||
      !careers[s.career] ||
      !(s.background === null || (valid(s.background) && backgrounds[s.background])) ||
      !s.books ||
      typeof s.books !== 'object' ||
      Array.isArray(s.books)
    )
      return initial;
    for (const b of Object.values(s.books)) {
      if (
        ![b.earned, b.orders, b.spent, b.tokens, b.sequence, b.study, b.rest].every(valid) ||
        !Array.isArray(b.ranks) ||
        b.ranks.length !== 12 ||
        !b.ranks.every((n) => valid(n) && n <= 10) ||
        !Array.isArray(b.gear) ||
        b.gear.length !== 3 ||
        !b.gear.every((n, i) => valid(n) && n <= (i === 2 ? 1 : 5))
      )
        return initial;
    }
    return s;
  } catch {
    return initial;
  }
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
      bonus: entries.filter((b) => b.earned >= 27).length,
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
  const cap = 8 + district + total(0) + 3 * b.gear[0] + (state.background === 0 ? 4 : 0);
  return {
    cap,
    energy: Math.max(0, cap - b.spent),
    premium,
    district,
    pay: 3 + premium + total(1) + 2 * b.gear[1] + (state.background === 1 ? 1 : 0),
    practice: 12 + 2 * total(2),
    recovery: 10 + 2 * total(3),
    spare: Math.min(120, b.earned) - b.ranks.reduce((a, v) => a + v, 0),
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
export function update(state, type, arg) {
  if (type === 'select' && Number.isInteger(arg) && careers[arg]) return { ...state, career: arg };
  if (type === 'start' && state.background === null && Number.isInteger(arg) && backgrounds[arg])
    return { ...state, background: arg };
  if (state.background === null) return state;
  const b = book(state);
  const s = stats(state);
  let patch;
  if (type === 'rest') patch = { spent: 0 };
  if (type === 'respec') patch = { ranks: Array(12).fill(0) };
  if (
    type === 'buy' &&
    Number.isInteger(arg) &&
    gear[arg] &&
    b.gear[arg] < (arg === 2 ? 1 : 5) &&
    b.tokens >= price(b, arg)
  ) {
    patch = { tokens: b.tokens - price(b, arg), gear: b.gear.map((n, i) => n + Number(i === arg)) };
  }
  if (type === 'train' && Number.isInteger(arg) && s.spare > 0 && b.ranks[arg] < 10)
    patch = { ranks: b.ranks.map((n, i) => n + Number(i === arg)) };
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
      earned: b.earned + (ok ? points : 0),
      sequence: b.sequence + Number(ok),
      tokens: b.tokens + (ok ? s.pay * (large ? 2 : 1) : 0),
    };
  }
  return patch
    ? { ...state, books: { ...state.books, [state.career]: { ...b, ...patch } } }
    : state;
}
