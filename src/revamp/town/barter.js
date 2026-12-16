// The lane shops sell at fixed prices. Residents pay for delivery or offer
// part of the same fee in goods. No deposit, gambling or unclaimed stock.
import { neighbours, wares, prices } from './town.js';
import { entry, inPerson } from './lane.js';
import { record } from './society.js';
import { studioStory } from './resident.js';

const requests = {
  Baker: [
    [
      'tamr',
      'maa',
      'I have rolls to fill and a kettle to top up.',
      'The dates went into the little rolls. We shared the last one.',
    ],
    [
      'qumash',
      'asal',
      'The honey loaves need a clean cover for the journey.',
      'Not a single crumb fell through the cloth.',
    ],
  ],
  Gardener: [
    [
      'zahra',
      'qumash',
      'I want to press a flower between two folds.',
      'Even the veins came out in the print.',
    ],
    [
      'maa',
      'tamr',
      'We are opening the garden for a picnic after planting.',
      'We kept the date stones for the nursery.',
    ],
  ],
  Courier: [
    [
      'khubz',
      'maa',
      'I have three more rounds before my break.',
      'I shared lunch with the parcel clerk.',
    ],
    [
      'kitab',
      'qumash',
      'I promised to bring a cloth-wrapped book to the reading room.',
      'The cloth made a fine bookmark too.',
    ],
  ],
  Weaver: [
    [
      'qumash',
      'zahra',
      'A leaf border is easier to weave with a flower beside me.',
      'The new border runs all the way to the edge.',
    ],
    [
      'shay',
      'tamr',
      'The loom crew has been on its feet all morning.',
      'Everyone took a turn pouring.',
    ],
  ],
  Bookbinder: [
    [
      'kitab',
      'qumash',
      'I need a sample book to practise a cloth spine.',
      'The book opens flat and the spine stays smooth.',
    ],
    [
      'zahra',
      'kitab',
      'I want one blossom on the first page of the album.',
      'The first reader kept looking back at page one.',
    ],
  ],
  Potter: [
    [
      'maa',
      'qumash',
      'I need a damp cloth to keep a half-finished cup soft.',
      'The new handle sits right where I left a gap.',
    ],
    [
      'shay',
      'khubz',
      'The new tea set is ready for its first breakfast.',
      'One saucer turned out to be the perfect size for the bread.',
    ],
  ],
  Beekeeper: [
    [
      'zahra',
      'maa',
      'I want a small vase of flowers beside the honey stand.',
      'Customers recognised the orchard blossom from across the lane.',
    ],
    [
      'khubz',
      'asal',
      'I’m putting out a tasting plate for the porters.',
      'The last porter wiped the plate clean with a crust.',
    ],
  ],
  Carpenter: [
    [
      'kitab',
      'zahra',
      'I want to see what fits on the narrowest window shelf.',
      'The book stands upright beside the flower.',
    ],
    [
      'qumash',
      'maa',
      'The little reading seat needs a final wipe down.',
      'Whoever sits here can wear white without a worry.',
    ],
  ],
  'Tea seller': [
    [
      'shay',
      'asal',
      'I’m saving a sweet pot for the last person through the door.',
      'Our youngest helper carried the whole tray.',
    ],
    [
      'tamr',
      'khubz',
      'There are more guests than seats at the tea stand.',
      'We split the bread and nobody went home hungry.',
    ],
  ],
  Dyer: [
    [
      'qumash',
      'zahra',
      'I need a scrap of cloth to compare with the petals.',
      'The two pinks are a perfect match in daylight.',
    ],
    [
      'kitab',
      'maa',
      'I’m keeping a notebook of how colours change as they dry.',
      'The last blue dried a shade lighter than I expected.',
    ],
  ],
};
export const receipt = (s, period = s.period) => {
  const ticket = s.civic?.receipts?.[period];
  return ticket?.day === s.day && Number.isInteger(ticket.id) && neighbours[ticket.id]
    ? ticket
    : null;
};
export function request(s, period = s.period, lane = neighbours[s.id].lane) {
  // Any one lane reaches both members of every trade over twenty days.
  const id = 20 * lane + ((s.day + lane * 3 + 7 * period) % 20);
  const person = neighbours[id];
  const [first, second, why, thanks] =
    requests[person.job][(Math.floor(s.day / 20) + lane + period + Number(id % 20 >= 10)) % 2];
  const items = [first, second].map((w) => wares.indexOf(w));
  const missing = items.filter((i) => !s.inventory[i]);
  const price = (list) => list.reduce((v, i) => v + prices[i], 0);
  const fee = 3 + Number(studioStory(s, id).solved);
  const payment = price(items) + fee;
  // Return the local shop's trade good, never either item being handed over.
  const possible = wares.map((_, i) => i).filter((i) => !items.includes(i));
  const offer = possible[(s.day + period + id) % possible.length];
  return { person, period, items, why, thanks, missing, cost: price(missing), offer, payment, fee };
}
export function supply(s, period) {
  if (![0, 1, 2].includes(period) || receipt(s, period)) return s;
  const q = request(s, period);
  if (!q.cost || q.cost > s.coins) return s;
  return {
    ...s,
    coins: s.coins - q.cost,
    inventory: s.inventory.map((n, i) => n + Number(q.missing.includes(i))),
  };
}
export function takeOrder(s, period) {
  if (![0, 1, 2].includes(period) || receipt(s, period)) return s;
  const { person, missing } = request(s, period);
  if (missing.length) return s;
  const start = { ...s, id: person.id, period };
  return {
    ...start,
    civic: {
      ...s.civic,
      target: 'person' + person.id,
      last: { lane: person.lane, pos: entry(start) },
      basket: { id: person.id, day: s.day, period },
    },
  };
}
export function packed(s, id) {
  const tag = s.civic?.basket;
  return (
    tag?.day === s.day &&
    tag.period === s.period &&
    tag.id === id &&
    request(s).person.id === id &&
    !receipt(s)
  );
}
export function deliver(s, id, position, labels, goods) {
  if (!packed(s, id) || !inPerson(s, id, position) || typeof goods !== 'boolean') return s;
  const q = request(s);
  if (
    q.missing.length ||
    !Array.isArray(labels) ||
    labels.length !== 2 ||
    !q.items.every((i) => labels.includes(wares[i]))
  )
    return s;
  const coins = q.payment - (goods ? prices[q.offer] : 0);
  const inventory = s.inventory.map(
    (n, i) => n - Number(q.items.includes(i)) + Number(goods && q.offer === i)
  );
  const r = record(s, id);
  const ticket = { day: s.day, id, coins, goods: goods ? q.offer : null };
  const friends = {
    ...s.friends,
    [id]: {
      ...r,
      points: Math.min(20, r.points + (goods ? 2 : 1)),
      errands: (Number.isSafeInteger(r.errands) ? r.errands : 0) + 1,
      delivery: { day: s.day, period: s.period },
    },
  };
  const civic = { ...s.civic, basket: null, receipts: { ...s.civic.receipts, [s.period]: ticket } };
  return { ...s, civic, coins: s.coins + coins, inventory, friends };
}
