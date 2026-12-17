import { freshBench, readBench } from './scales/archive.js';
import { bonus } from '../progress/trades.js';
// Physical stock stays in one place. Loading a tray moves real items out of the kitchen.
// A share holds exactly its original contribution. Only real work earns goods.
import { byRecipe, seedBank, pantryPrices, arabic } from '../life/catalog.js';
import {
  cleanTray,
  cleanSource,
  pantryBatches,
  sourceKey,
  drawFromHome,
  returnToHome,
  frontLot,
  rotatePortions,
  loadPortion,
  takeFront,
  featured,
  ingredientSource,
  sourceOf,
} from './labels.js';
import {
  fittings,
  nextFixtures,
  queueFor,
  eligibleVisit,
  forIngredient,
  localVendors,
  matchesRoute,
  routeBoard,
  requestFor,
  routeWord,
  inDemand,
} from '../life/stallCalendar.js';
import { recordPurchase } from '../life/purchases.js';
import { kitchenWords } from '../life/catalog.js';
import { counterPrice, groceryPrices } from '../life/cooking.js';
import { gain } from '../life/workshop.js';
import { neighbours } from '../town/town.js';

export const kinds = ['crops', 'dishes'];
export function defaultMarket() {
  return {
    name: 'The blue bowl',
    scales: freshBench(),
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
    service: 0,
    fixtures: [],
    line: [],
    shipments: [],
    delivered: [],
    sent: 0,
    returns: [],
    deposits: {},
    supplies: {},
    vendors: {},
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
export function readMarket(value, day = 1) {
  const m = defaultMarket();
  if (!value || typeof value !== 'object') return m;
  for (const key of ['sold', 'earned', 'served', 'colour', 'sent', 'service'])
    m[key] = count(value[key]);
  m.served = Math.min(6, m.served);
  m.colour = Math.min(3, m.colour);
  m.scales = readBench(value.scales, day);
  const validLine = queueFor(day);
  if (
    Array.isArray(value.line) &&
    value.line.length === 6 &&
    validLine.every((id) => value.line.includes(id))
  )
    m.line = [...value.line];
  if (Array.isArray(value.fixtures))
    m.fixtures = [
      ...new Set(value.fixtures.filter((id) => fittings.some((f) => f.id === id))),
    ].slice(0, nextFixtures(m).available);
  if (Array.isArray(value.delivered))
    m.delivered = [...new Set(value.delivered.filter((id) => [0, 1].includes(id)))];
  for (const v of localVendors(day)) {
    for (const item of v.offers) {
      const key = v.index + '/' + item;
      if (positive(value.vendors?.[key])) m.vendors[key] = Math.min(3, value.vendors[key]);
    }
  }
  if (typeof value.name === 'string' && value.name.trim()) m.name = value.name.slice(0, 26);
  if (Array.isArray(value.trays))
    m.trays = value.trays
      .filter((t) => isProduct(t?.kind, t?.name) && positive(t.count) && [0, 1, 2].includes(t.rate))
      .slice(0, 6)
      .map((t) => cleanTray(t, day));
  if (Array.isArray(value.shipments))
    for (const item of value.shipments.slice(0, 2)) {
      if (!isProduct(item?.kind, item?.name) || item.count !== 1 || ![0, 1].includes(item.index))
        continue;
      const packet = cleanTray({ ...item, rate: 1 }, day);
      m.shipments.push({
        ...packet,
        index: item.index,
        day: count(item.day),
        stop: Math.min(count(item.stop), item.index + 2),
      });
    }
  if (Array.isArray(value.returns))
    m.returns = value.returns
      .filter((name) => isProduct('crops', name) || isProduct('dishes', name))
      .slice(0, 2);
  for (const key of ['shares', 'production', 'work']) {
    for (const firm of companies)
      if (count(value[key]?.[firm.id])) m[key][firm.id] = count(value[key][firm.id]);
  }
  for (const c of companies) {
    const id = c.id,
      n = Math.min(3, count(m.shares[id]));
    if (n) {
      m.shares[id] = n;
      const current = quote({ day, market: m }, id);
      m.deposits[id] = Array.from({ length: n }, (_, j) => {
        const held = value.deposits?.[id]?.[j];
        return positive(held) && held <= c.base + 8 ? held : current;
      });
    }
    const work = Math.min(n, count(m.work[id]));
    if (!work) {
      delete m.work[id];
      continue;
    }
    m.work[id] = work;
    m.supplies[id] = Array.from({ length: work }, (_, j) =>
      cleanSource(value.supplies?.[id]?.[j], 'crops', c.in, day)
    );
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
  m.records = m.records.map((r) => {
    const receipt = { id: r.id, kind: r.kind, name: r.name, day: r.day, earned: r.earned };
    if (r.origin) receipt.origin = cleanSource(r.origin, r.kind, r.name, r.day);
    if ([0, 1, 2].includes(r.rate)) receipt.rate = r.rate;
    if (typeof r.service === 'boolean') receipt.service = r.service;
    if ([0, 1].includes(r.vendor)) receipt.vendor = r.vendor;
    if (r.parts && typeof r.parts === 'object') {
      const parts = Object.fromEntries(
        Object.entries(r.parts).filter(
          ([k, n]) => !Object.hasOwn(Object.prototype, k) && Number.isSafeInteger(n) && n >= 0
        )
      );
      const cap = count(r.cap);
      if (Object.values(parts).reduce((a, b) => a + b, 0) - cap === receipt.earned) {
        receipt.parts = parts;
        receipt.cap = cap;
      }
    }
    return receipt;
  });
  m.kept = m.kept
    .filter((r) => isProduct('crops', r.item) && positive(r.count))
    .map((r) => {
      const delivery = { day: r.day, item: r.item, count: r.count };
      const firm = companies.find((c) => c.id === r.firm && c.out === r.item);
      if (firm && Array.isArray(r.sources)) {
        delivery.firm = firm.id;
        delivery.sources = r.sources
          .slice(0, 3)
          .map((p) => cleanSource(p, 'crops', firm.in, r.day));
      }
      return delivery;
    });
  if (Array.isArray(value.signs))
    m.signs = value.signs.filter((s) => typeof s === 'string').slice(0, 180);
  return m;
}
export function receiptFor(item, premium, buyer = null, run = null) {
  const { kind, name, rate } = item,
    lot = frontLot(item),
    source = ingredientSource(lot);
  const recipe = kind === 'dishes' ? byRecipe[name] : null;
  const goods = recipe ? recipe.value : seedBank[name]?.price || pantryPrices[name];
  const home = !!source || !!lot?.plate || !!lot?.fresh;
  const today = buyer?.day;
  const picked = lot?.fresh || source?.day;
  const parts = {
    goods,
    cooking: recipe ? counterPrice(recipe) - recipe.value : 0,
    rate: [0, 2, 4][rate] || 0,
    practice: bonus(premium),
    handmade: Number(!!lot?.plate && lot.plate.style !== 'Kitchen'),
    quality: featured(lot) ? 2 : 0,
    fresh: Number(
      !!picked && !!today && (picked === today || (buyer.cool && picked + 1 === today))
    ),
    demand: Number(home && inDemand(item, buyer?.today)),
    request: run
      ? 2
      : !home || !buyer
        ? 0
        : evaluate(item, buyer).personal
          ? 2
          : Number(evaluate(item, buyer).favourite),
    delivery: run?.walk || 0,
  };
  const amount = Object.values(parts).reduce((a, b) => a + b, 0);
  // Bought food can be used freely, but reselling it unchanged can
  // never pay for another shopping trip. Processing makes a new good.
  const earned = lot?.bought ? Math.min(amount, groceryPrices[name]) : amount;
  return { earned, parts, cap: amount - earned };
}
export function priceTag(item, premium) {
  return receiptFor(item, premium).earned;
}
export function queue(s) {
  return Array.from({ length: 6 - s.market.served }, (_, i) => customer(s, i + s.market.served));
}
export function inviteNext(s, id) {
  if (!s.market.fixtures.includes('bench')) return s;
  const line = s.market.line.length === 6 ? [...s.market.line] : queueFor(s.day);
  const from = line.indexOf(id),
    to = s.market.served;
  if (from <= to) return s;
  line.splice(to, 0, ...line.splice(from, 1));
  return change(s, { line });
}
export function fitMarket(s, id) {
  const { available, options } = nextFixtures(s.market);
  if (!available || !options.some((v) => v.id === id)) return s;
  return change(s, { fixtures: [...s.market.fixtures, id] });
}
// These two words are learner drafts and have no approved reading yet.
// 'tin' in the opening vocabulary means clay, not figs.
export const marketDrafts = {
  fruitFig: { ar: 'تِينٌ', tr: 'tīn', en: 'figs' },
  halib: { ar: 'حَلِيبٌ', tr: 'ḥalīb', en: 'milk' },
};
const tags = { ...arabic, Bread: 'khubz', Milk: 'halib', Fig: 'fruitFig', Flour: 'daqiq' };
export function signFor(item) {
  const ingredient = forIngredient(item);
  return (
    tags[ingredient] || kitchenWords[ingredient] || (item.kind === 'dishes' ? 'tabaq' : 'salla')
  );
}
export function customer(s, position = s.market.served) {
  const { day, market } = s;
  if (position >= 6) return null;
  // A new group on each morning. Every lane has a turn in the first 25 days.
  const line = market.line?.length === 6 ? market.line : queueFor(day);
  const id = line[position];
  if (!neighbours[id]) return null;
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
    dish: queueFor(day).indexOf(id) % 2 === 1,
    today: routeBoard(day),
    request: requestFor(s, visitor),
    day,
    cool: market.fixtures?.includes('cool'),
    loyal: (s.town.friends[id]?.points || 0) >= 5,
  };
}
export function evaluate(item, buyer) {
  if (!buyer || !item || !isProduct(item.kind, item.name)) return { available: false, expected: 0 };
  return eligibleVisit(item, buyer);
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
export function stock(s, kind, name, dir = 1, chosen = '', quantity = 1) {
  if (
    !isProduct(kind, name) ||
    ![1, -1].includes(dir) ||
    !Number.isInteger(quantity) ||
    quantity < 1 ||
    quantity > 3
  )
    return s;
  if (quantity > 1 && !s.market.fixtures.includes('weigh')) return s;
  const i = s.market.trays.findIndex((t) => t.kind === kind && t.name === name);
  if (dir === 1 && i === -1 && s.market.trays.length >= 6) return s;
  if (dir === -1 && (i === -1 || frontLot(s.market.trays[i]).count < quantity)) return s;
  const next = structuredClone(s),
    trays = next.market.trays;
  if (dir === -1) {
    for (let n = 0; n < quantity; n++) returnToHome(next.farm, kind, name, takeFront(trays, i));
    return next;
  }
  const batches = pantryBatches(next.farm, kind, name),
    lot = chosen ? batches.find((p) => sourceKey(p) === chosen) : batches[0];
  if (!lot || lot.count < quantity) return s;
  let tray = trays[i] || { kind, name, count: 0, rate: 1 };
  for (let n = 0; n < quantity; n++) {
    const updated = loadPortion(tray, lot);
    if (!updated || !drawFromHome(next.farm, kind, name, lot)) return s;
    tray = updated;
  }
  if (i === -1) trays.push(tray);
  else trays[i] = tray;
  return next;
}
export function faceLot(s, i, key) {
  const old = s.market.trays[i];
  if (!Number.isInteger(i) || !old) return s;
  const next = rotatePortions(old, key);
  return old === next
    ? s
    : change(s, { trays: s.market.trays.map((t, j) => (i === j ? next : t)) });
}
export function reprice(s, i, rate) {
  if (!Number.isInteger(i) || !s.market.trays[i] || ![0, 1, 2].includes(rate)) return s;
  return change(s, { trays: s.market.trays.map((t, k) => (i === k ? { ...t, rate } : t)) });
}
function payment(next, item, buyer, bill, service, run = null, practised = true) {
  const m = next.market;
  m.sold++;
  if (!run) m.served++;
  else m.sent++;
  m.earned += bill.earned;
  if (service) m.service++;
  m.records = [
    {
      id: buyer.id,
      day: next.day,
      name: item.name,
      kind: item.kind,
      earned: bill.earned,
      rate: item.rate,
      service,
      parts: bill.parts,
      cap: bill.cap,
      ...sourceOf(item),
      ...(run ? { vendor: run.index } : {}),
    },
    ...m.records,
  ].slice(0, 18);
  const sign = signFor(item);
  if (practised && !m.signs.includes(sign)) m.signs.push(sign);
  if (!run && item.rate === 0 && !frontLot(item)?.bought) {
    const f = next.town.friends[buyer.id] || { points: 0 };
    next.town.friends[buyer.id] = { ...f, points: Math.min(20, f.points + 1) };
  }
  next.coins += bill.earned;
  return next;
}
export function helpsCustomer(t, buyer) {
  const m = evaluate(t, buyer);
  return !frontLot(t)?.bought && (t.rate === 0 || m.favourite || m.wanted || m.dish || m.personal);
}
export function ringUp(s, i, sign, premium) {
  const item = s.market.trays[i],
    buyer = customer(s);
  if (
    !Number.isInteger(i) ||
    !item ||
    !buyer ||
    !evaluate(item, buyer).available ||
    signFor(item) !== sign
  )
    return s;
  const next = structuredClone(s);
  takeFront(next.market.trays, i);
  return payment(next, item, buyer, receiptFor(item, premium, buyer), helpsCustomer(item, buyer));
}
// A shopper can give the price in English and skip the Arabic tag without
// adding a practised sign or changing the price, friendship or commission.
export function serveDirect(s, i, premium) {
  const item = s.market.trays[i],
    buyer = customer(s);
  if (!Number.isInteger(i) || !item || !buyer || !evaluate(item, buyer).available) return s;
  const next = structuredClone(s);
  takeFront(next.market.trays, i);
  return payment(
    next,
    item,
    buyer,
    receiptFor(item, premium, buyer),
    helpsCustomer(item, buyer),
    null,
    false
  );
}
export function supplierPurchase(s, index, name) {
  const vendor = localVendors(s.day)[index];
  const key = index + '/' + name,
    used = count(s.market.vendors[key]);
  if (
    !Number.isInteger(index) ||
    !vendor?.offers.includes(name) ||
    used >= 3 ||
    s.coins < groceryPrices[name]
  )
    return s;
  const next = structuredClone(s);
  next.coins -= groceryPrices[name];
  gain(next.farm.crops, name);
  recordPurchase(next.farm, name, 1);
  next.market.vendors[key] = used + 1;
  return next;
}
export function parcelBill(s, item, vendor, premium) {
  return receiptFor(
    { ...item, rate: 1 },
    premium,
    { day: s.day, today: routeBoard(s.day), cool: s.market.fixtures.includes('cool') },
    vendor
  );
}
export function dispatch(s, i, index) {
  const item = s.market.trays[i],
    v = localVendors(s.day)[index];
  if (
    !Number.isInteger(i) ||
    !Number.isInteger(index) ||
    !matchesRoute(item, v) ||
    frontLot(item).bought ||
    s.market.delivered.includes(index) ||
    s.market.shipments.some((r) => r.index === index) ||
    s.market.shipments.length >= (s.market.fixtures.includes('cart') ? 2 : 1)
  )
    return s;
  const next = structuredClone(s),
    head = takeFront(next.market.trays, i);
  next.market.shipments.push({
    ...loadPortion({ kind: item.kind, name: item.name, count: 0, rate: 1 }, head),
    stop: 0,
    index,
    day: s.day,
  });
  return next;
}
export function unpack(s, i) {
  const pack = s.market.shipments[i];
  if (!Number.isInteger(i) || !pack) return s;
  const next = structuredClone(s);
  next.market.shipments.splice(i, 1);
  returnToHome(next.farm, pack.kind, pack.name, frontLot(pack));
  return next;
}
export function followRoute(s, i, sign) {
  const pack = s.market.shipments[i];
  if (!Number.isInteger(i) || !pack || pack.day !== s.day) return s;
  const vendor = localVendors(s.day)[pack.index];
  if (!vendor || pack.stop >= vendor.walk || routeWord(vendor, s.day, pack.stop)?.answer !== sign)
    return s;
  const next = structuredClone(s);
  next.market.shipments[i].stop++;
  return next;
}
export function deliver(s, i, id, sign, premium, skip = false) {
  const pack = s.market.shipments[i];
  if (
    !Number.isInteger(i) ||
    !pack ||
    pack.day !== s.day ||
    s.market.delivered.includes(pack.index)
  )
    return s;
  const v = localVendors(s.day)[pack.index];
  if (
    !matchesRoute(pack, v) ||
    v.id !== id ||
    pack.stop !== v.walk ||
    frontLot(pack).bought ||
    (!skip && signFor(pack) !== sign)
  )
    return s;
  const next = structuredClone(s);
  next.market.shipments.splice(i, 1);
  next.market.delivered.push(pack.index);
  return payment(next, pack, v, parcelBill(s, pack, v, premium), true, v, !skip);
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
function locked(s, id) {
  const n = count(s.market.shares[id]);
  const list = s.market.deposits[id] || [];
  return Array.from({ length: n }, (_, j) => count(list[j]) || quote(s, id));
}
export function redemption(s, id) {
  return locked(s, id).at(-1) || 0;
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
  const next = structuredClone(s),
    fund = locked(s, id);
  if (quantity === 1) {
    next.coins -= price;
    fund.push(price);
  } else next.coins += fund.pop();
  if (fund.length) next.market.deposits[id] = fund;
  else delete next.market.deposits[id];
  gain(next.market.shares, id, quantity);
  return next;
}
export function supply(s, id, word, chosen = '') {
  const c = companies.find((c) => c.id === id);
  if (
    !c ||
    c.word !== word ||
    !positive(s.farm.crops[c.in]) ||
    count(s.market.work[id]) >= count(s.market.shares[id])
  )
    return s;
  const next = structuredClone(s);
  const batches = pantryBatches(next.farm, 'crops', c.in);
  const lot = chosen ? batches.find((p) => sourceKey(p) === chosen) : batches[0];
  if (!lot || !drawFromHome(next.farm, 'crops', c.in, lot)) return s;
  gain(next.market.work, id);
  const detail = { ...lot };
  delete detail.count;
  next.market.supplies[id] ||= [];
  next.market.supplies[id].push(detail);
  return next;
}
export function withdrawBatch(s, id) {
  const firm = companies.find((c) => c.id === id);
  if (!firm || !count(s.market.work[id])) return s;
  const next = structuredClone(s),
    sent = next.market.supplies[id];
  returnToHome(next.farm, 'crops', firm.in, sent?.pop() || {});
  if (!sent?.length) delete next.market.supplies[id];
  gain(next.market.work, id, -1);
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
    kept.push({
      day: s.day + 1,
      item: c.out,
      count: 2 * amount,
      firm: c.id,
      sources: market.supplies[c.id] || [],
    });
  }
  market.closes = [closing, ...market.closes].slice(0, 14);
  market.returns = market.shipments.map((p) => p.name);
  for (const packet of market.shipments)
    returnToHome(farm, packet.kind, packet.name, frontLot(packet));
  market.work = {};
  market.supplies = {};
  market.line = [];
  market.shipments = [];
  market.delivered = [];
  market.vendors = {};
  market.served = 0;
  market.kept = kept;
  if (market.scales) market.scales.work = null;
  return { ...s, day: s.day + 1, market, farm, town };
}
