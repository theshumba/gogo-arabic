import { bonus } from '../progress/trades.js';
// Physical stock stays in one place. Loading a tray moves real items out of the kitchen.
// Same-day purchase and sale of a share have the same price. No loans or random payouts.
import { byRecipe, seedBank, pantryPrices, arabic } from '../life/catalog.js';
import { counterPrice } from '../life/cooking.js';
import { gain } from '../life/workshop.js';
import { neighbours } from '../town/town.js';

export const kinds = ['crops', 'dishes'];
export function defaultMarket() {
  return {
    name: 'The blue bowl',
    colour: 0,
    trays: [],
    records: [],
    sold: 0,
    earned: 0,
    served: 0,
    shares: {},
    production: {},
    work: {},
    closes: [],
    kept: [],
    signs: [],
  };
}
const positive = (n) => Number.isSafeInteger(n) && n > 0;
const count = (n) => (positive(n) ? n : 0);
const crops = { ...seedBank, ...pantryPrices };
export function isProduct(kind, name) {
  return (
    typeof name === 'string' &&
    (kind === 'dishes'
      ? Object.hasOwn(byRecipe, name)
      : kind === 'crops' && Object.hasOwn(crops, name))
  );
}
export function readMarket(value) {
  const m = defaultMarket();
  if (!value || typeof value !== 'object') return m;
  for (const key of ['sold', 'earned', 'served', 'colour']) m[key] = count(value[key]);
  if (typeof value.name === 'string' && value.name.trim()) m.name = value.name.slice(0, 26);
  if (Array.isArray(value.trays))
    m.trays = value.trays
      .filter((t) => isProduct(t?.kind, t?.name) && positive(t.count) && [0, 1, 2].includes(t.rate))
      .slice(0, 6);
  for (const key of ['shares', 'production', 'work']) {
    for (const firm of companies)
      if (count(value[key]?.[firm.id])) m[key][firm.id] = count(value[key][firm.id]);
  }
  for (const key of ['records', 'closes', 'kept'])
    if (Array.isArray(value[key]))
      m[key] = value[key]
        .filter(
          (r) =>
            r &&
            typeof r === 'object' &&
            positive(r.day) &&
            (key !== 'records' ||
              (isProduct(r.kind, r.name) &&
                positive(r.earned) &&
                Number.isInteger(r.id) &&
                !!neighbours[r.id]))
        )
        .slice(0, 32);
  if (Array.isArray(value.signs))
    m.signs = value.signs.filter((s) => typeof s === 'string').slice(0, 180);
  return m;
}
export function priceTag(item, premium) {
  const { kind, name, rate } = item;
  const base =
    kind === 'dishes' ? counterPrice(byRecipe[name]) : seedBank[name]?.price || pantryPrices[name];
  return base + [0, 2, 4][rate] + bonus(premium);
}
// These two words are learner drafts and have no approved reading yet.
// 'tin' in the opening vocabulary means clay, not figs.
export const marketDrafts = {
  fruitFig: { ar: 'تِينٌ', tr: 'tīn', en: 'figs' },
  halib: { ar: 'حَلِيبٌ', tr: 'ḥalīb', en: 'milk' },
};
const tags = { ...arabic, Bread: 'khubz', Milk: 'halib', Fig: 'fruitFig', Flour: 'daqiq' };
export function signFor(item) {
  const ingredient = item.kind === 'dishes' ? byRecipe[item.name].ingredient : item.name;
  return tags[ingredient] || (item.kind === 'dishes' ? 'tabaq' : 'salla');
}
export function customer(s) {
  const { day, market } = s;
  const position = market.served;
  if (position >= 6) return null;
  // A new group on each morning. Every lane has a turn in the first 25 days.
  const id =
    (((day - 1) * 7 + Math.floor(position / 2) * 11) % 25) * 20 + ((position * 3 + day - 1) % 20);
  const visitor = neighbours[id];
  const interests = {
    Baker: ['Grain', 'Roots'],
    Gardener: ['Leaves', 'Herbs'],
    'Tea seller': ['Fruit', 'Citrus'],
    Bookbinder: ['Pulses', 'Leaves'],
    Courier: ['Orchard', 'Fruit'],
    Carpenter: ['Grain', 'Pulses'],
    Beekeeper: ['Nuts and seeds', 'Fruit'],
    Weaver: ['Citrus', 'Herbs'],
    Potter: ['Summer', 'Roots'],
    Dyer: ['Orchard', 'Summer'],
  };
  const likes = interests[visitor.job];
  return {
    ...visitor,
    likes,
    dish: position % 2 === 1,
    loyal: (s.town.friends[id]?.points || 0) >= 5,
  };
}
export function evaluate(item, buyer) {
  if (!buyer || !item || !isProduct(item.kind, item.name)) return { available: false, expected: 0 };
  const crop = item.kind === 'dishes' ? byRecipe[item.name].ingredient : item.name;
  const favourite = buyer.likes.includes(seedBank[crop]?.family);
  const expected = favourite || buyer.loyal || (buyer.dish && item.kind === 'dishes') ? 2 : 1;
  return { available: item.rate <= expected, expected, favourite };
}
const change = (s, patch) => ({ ...s, market: { ...s.market, ...patch } });
export function changeSign(s, name, colour) {
  const str = String(name)
    .replace(/[\p{Cc}\u202a-\u202e\u2066-\u2069]/gu, '')
    .trim()
    .slice(0, 26);
  if (!str || ![0, 1, 2, 3].includes(colour)) return s;
  return change(s, { name: str, colour });
}
export function stock(s, kind, name, dir = 1) {
  if (!isProduct(kind, name) || ![1, -1].includes(dir)) return s;
  const i = s.market.trays.findIndex((t) => t.kind === kind && t.name === name);
  if (dir > 0 && (!positive(s.farm[kind][name]) || (i === -1 && s.market.trays.length >= 6)))
    return s;
  if (dir < 0 && i === -1) return s;
  const next = structuredClone(s);
  gain(next.farm[kind], name, -dir);
  if (i === -1) next.market.trays.push({ kind, name, count: 1, rate: 1 });
  else {
    const t = next.market.trays[i];
    t.count += dir;
    if (!t.count) next.market.trays.splice(i, 1);
  }
  return next;
}
export function reprice(s, i, rate) {
  if (!Number.isInteger(i) || !s.market.trays[i] || ![0, 1, 2].includes(rate)) return s;
  return change(s, { trays: s.market.trays.map((t, k) => (i === k ? { ...t, rate } : t)) });
}
export function ringUp(s, i, sign, premium) {
  const t = s.market.trays[i],
    buyer = customer(s);
  if (!Number.isInteger(i) || !t || !buyer || !evaluate(t, buyer).available || signFor(t) !== sign)
    return s;
  const next = structuredClone(s);
  const earned = priceTag(t, premium);
  if (--next.market.trays[i].count === 0) next.market.trays.splice(i, 1);
  const m = next.market;
  m.sold++;
  m.served++;
  m.earned += earned;
  m.records = [
    { id: buyer.id, day: s.day, name: t.name, kind: t.kind, earned },
    ...m.records,
  ].slice(0, 18);
  if (!m.signs.includes(sign)) m.signs.push(sign);
  if (t.rate === 0) {
    const f = next.town.friends[buyer.id] || { points: 0 };
    next.town.friends[buyer.id] = { ...f, points: Math.min(20, f.points + 1) };
  }
  next.coins += earned;
  return next;
}
export const companies = [
  {
    id: 'mill',
    name: 'Mill by the canal',
    in: 'Wheat',
    out: 'Flour',
    sector: 'Grain',
    base: 11,
    season: 2,
    word: 'qamh',
    line: 'Two sacks of flour per share you help mill.',
  },
  {
    id: 'press',
    name: 'Date growers',
    in: 'Date',
    out: 'Date syrup',
    sector: 'Orchard',
    base: 12,
    season: 1,
    word: 'tamr',
    line: 'Dates pressed for the bakers on Bread Lane.',
  },
  {
    id: 'creamery',
    name: 'Pasture dairy',
    in: 'Milk',
    out: 'Cheese',
    sector: 'Ranch',
    base: 14,
    season: 0,
    word: 'halib',
    line: 'Milk from the ranch becomes wheels of cheese.',
  },
  {
    id: 'bakery',
    name: 'Courtyard ovens',
    in: 'Flour',
    out: 'Bread',
    sector: 'Kitchen',
    base: 10,
    season: 3,
    word: 'daqiq',
    line: 'Bread for neighbours who work past sunset.',
  },
  {
    id: 'kitchen',
    name: 'Farm kitchens',
    in: 'Tomato',
    out: 'Tomato paste',
    sector: 'Summer',
    base: 9,
    season: 1,
    word: 'tamatim',
    line: 'Summer tomatoes put away for winter.',
  },
  {
    id: 'drier',
    name: 'Orchard racks',
    in: 'Fig',
    out: 'Dried fig',
    sector: 'Orchard',
    base: 13,
    season: 2,
    word: 'fruitFig',
    line: 'Figs for the long journey over the mountain.',
  },
];
export function quote(s, id, day = s.day) {
  const firm = companies.find((c) => c.id === id);
  if (!firm) return null;
  const season = Math.floor((day - 1) / 7) % 4;
  const previous = s.market.closes.find((r) => r.day === day)?.[id];
  if (day !== s.day && positive(previous)) return previous;
  // Locked for the trading day. Completed batches and the seasonal order book move tomorrow's quote.
  const capacity = Math.min(5, Math.floor(count(s.market.production[id]) / 3));
  const harvest = season === firm.season ? 2 : 0;
  const orders = (day + firm.base) % 5 === 0 ? 1 : 0;
  return firm.base + capacity + harvest + orders;
}
export function share(s, id, quantity) {
  const price = quote(s, id),
    n = count(s.market.shares[id]);
  if (
    !price ||
    ![1, -1].includes(quantity) ||
    s.market.work[id] ||
    (quantity === 1 && (s.coins < price || n >= 3)) ||
    (quantity === -1 && !n)
  )
    return s;
  const next = structuredClone(s);
  next.coins -= quantity * price;
  gain(next.market.shares, id, quantity);
  return next;
}
export function supply(s, id, word) {
  const c = companies.find((c) => c.id === id);
  if (
    !c ||
    c.word !== word ||
    !positive(s.farm.crops[c.in]) ||
    count(s.market.work[id]) >= count(s.market.shares[id])
  )
    return s;
  const next = structuredClone(s);
  gain(next.farm.crops, c.in, -1);
  gain(next.market.work, id);
  return next;
}
export function settlement(s, farm, town) {
  const closing = { day: s.day };
  const market = structuredClone(s.market);
  const kept = [];
  for (const c of companies) {
    closing[c.id] = quote(s, c.id);
    const amount = count(market.work[c.id]);
    if (!amount) continue;
    gain(farm.crops, c.out, 2 * amount);
    gain(market.production, c.id, amount);
    kept.push({ day: s.day + 1, item: c.out, count: 2 * amount });
  }
  market.closes = [closing, ...market.closes].slice(0, 14);
  market.work = {};
  market.served = 0;
  market.kept = kept;
  return { ...s, day: s.day + 1, market, farm, town };
}
