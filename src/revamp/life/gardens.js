// No wall clock. The parent household can advance all beds with a single
// pure day transition, regardless of which room is on screen.
import { bonus } from '../progress/trades.js';
import { plots, seedBank, seasons } from './catalog.js';
import { gain, transfer, describe } from './workshop.js';

export const season = (d) => Math.floor((d - 1) / 7) % 4;
export const weather = (d) =>
  ['Clear', 'Rain', 'Clear', 'Breeze', 'Heat', 'Mist', 'Rain', 'Breeze', 'Clear', 'Rain', 'Heat'][
    (d - 1) % 11
  ];
export const ready = (c) => c?.crop && c.age >= seedBank[c.crop].days;
export const yieldOf = (c, day, perks) =>
  2 +
  bonus(perks?.gardenYield) +
  c.soil +
  (season(day) === seedBank[c.crop].season ? 1 : 0) +
  (c.pollinated ? 1 : 0);
export const plant = (name, age = 0, soil = 1) => ({
  crop: name,
  age,
  soil,
  wet: true,
  pest: false,
});
export const layout = (items) =>
  Object.fromEntries(items.map(([i, item]) => [i, typeof item === 'string' ? { item } : item]));
export const livestock = { Cow: 'Milk', Hen: 'Egg', Sheep: 'Wool' };
export const flowers = {
  'Garden flowers': 'Wildflower',
  'Rose bed': 'Rose',
  Sunflowers: 'Sunflower',
  'Lavender border': 'Lavender',
  'Clover patch': 'Clover',
  'Herb border': 'Herb',
};
export const orchardFruit = [
  'Date',
  'Fig',
  'Apple',
  'Pear',
  'Peach',
  'Apricot',
  'Cherry',
  'Plum',
  'Pomegranate',
  'Orange',
  'Lemon',
  'Lime',
  'Quince',
  'Mulberry',
  'Persimmon',
  'Grapefruit',
];
export const feedOptions = {
  Hen: ['Wheat', 'Sweetcorn', 'Barley'],
  Cow: ['Wheat', 'Oat', 'Carrot'],
  Sheep: ['Wheat', 'Barley', 'Oat'],
};
export const wildNodes = {
  'Fallen branch': { materials: { Timber: 4 } },
  'Reed bank': { materials: { Reed: 4, Fibre: 1 } },
  'Clay hollow': { materials: { Clay: 4 } },
  'Stone shelf': { materials: { Stone: 4 } },
  'Palm fibres': { materials: { Fibre: 4 } },
  'Pine resin': { materials: { Resin: 2, Timber: 1 } },
  'Sand bar': { materials: { Sand: 4 } },
  'Flower bank': { materials: { Petals: 4 } },
  Hedgerow: { foods: ['Wild strawberry', 'Blackberry', 'Rosemary', 'Cranberry'] },
  'Fruit thicket': { foods: ['Loquat', 'Apricot', 'Crab apple', 'Jujube'] },
  'Herb patch': { foods: ['Mint', 'Basil', 'Thyme', 'Sage'] },
  'Nut tree': { foods: ['Pine nut', 'Almond', 'Hazelnut', 'Walnut'] },
  'Cress stream': { foods: ['Watercress', 'Purslane', 'Dandelion greens', 'Cress'] },
  'Hill orchard': { foods: ['Mulberry', 'Fig', 'Quince', 'Lemon'] },
};
export function forageAt(c, day) {
  const node = wildNodes[c?.item];
  if (!node) return null;
  const seasonal = node.foods?.[season(day)];
  return {
    bag: seasonal ? 'crops' : 'materials',
    reward: seasonal ? { [seasonal]: 2 } : node.materials,
    taken: c.gathered === day,
  };
}
export function newGrounds() {
  return {
    Garden: layout([
      [0, 'Orchard'],
      [1, plant('Carrot', 2)],
      [2, plant('Wheat', 2)],
      [3, 'Hive'],
      [4, 'Garden flowers'],
      [5, plant('Tomato')],
      [6, 'Irrigation'],
      [7, plant('Potato', 1)],
      [9, 'Hen'],
      [14, 'Compost bin'],
      [15, 'Garden flowers'],
      [18, 'Greenhouse'],
      [19, 'Orchard'],
    ]),
    Orchards: layout([
      [0, { item: 'Orchard', tree: 'Fig' }],
      [1, { item: 'Orchard', tree: 'Apple', output: 1 }],
      [2, { item: 'Orchard', tree: 'Pear' }],
      [3, { item: 'Orchard', tree: 'Cherry' }],
      [4, { item: 'Orchard', tree: 'Lemon' }],
      [5, 'Clover patch'],
      [6, 'Hive'],
      [8, 'Irrigation'],
      [10, plant('Pomegranate', 5, 2)],
      [12, plant('Orange', 4, 2)],
      [14, plant('Peach', 3, 2)],
      [16, 'Herb border'],
      [19, 'Rain barrel'],
    ]),
    Apiary: layout([
      [0, 'Rose bed'],
      [1, 'Hive'],
      [2, 'Lavender border'],
      [3, 'Hive'],
      [4, 'Sunflowers'],
      [5, 'Herb border'],
      [6, 'Clover patch'],
      [7, 'Irrigation'],
      [9, 'Garden flowers'],
      [11, 'Hive'],
      [13, 'Hive'],
      [15, plant('Mint', 2)],
      [16, 'Sunflowers'],
      [18, 'Rose bed'],
      [19, plant('Basil', 1)],
    ]),
    Pasture: layout([
      [0, 'Shelter'],
      [1, 'Cow'],
      [2, 'Water trough'],
      [3, 'Sheep'],
      [4, 'Shelter'],
      [5, 'Pasture grass'],
      [6, 'Pasture grass'],
      [8, 'Pasture grass'],
      [9, 'Pasture grass'],
      [10, 'Hen'],
      [13, 'Water trough'],
      [15, plant('Wheat', 4)],
      [16, 'Irrigation'],
      [17, plant('Oat', 2)],
      [19, 'Hen'],
    ]),
    Wilds: layout(
      [0, 1, 4, 5, 7, 9, 10, 11, 12, 14, 15, 16, 18, 19].map((i, j) => [
        i,
        Object.keys(wildNodes)[j],
      ])
    ),
  };
}
export function growth(f, i, place = 'Garden') {
  const grid = f[place],
    c = grid[i];
  const near = (item, fn = () => true) =>
    Object.entries(grid).some(([j, b]) => b.item === item && fn(+j));
  const sameRow = (j) => Math.floor(i / 5) === Math.floor(j / 5);
  const sameCol = (j) => i % 5 === j % 5;
  const adjacent = (j) =>
    Math.abs((i % 5) - (j % 5)) + Math.abs(Math.floor(i / 5) - Math.floor(j / 5)) <= 1;
  const protectedBed = near('Greenhouse', sameCol);
  const watered = Boolean(
    c?.wet ||
    weather(f.day) === 'Rain' ||
    near('Irrigation', sameRow) ||
    near('Rain barrel', adjacent)
  );
  const shaded = protectedBed || near('Shade net', sameRow) || weather(f.day) !== 'Heat';
  const blossom = Object.keys(flowers).find((name) => near(name, adjacent));
  const source = blossom || Object.values(grid).find((b) => flowers[b.item])?.item;
  const nectar =
    flowers[source] ||
    (Object.values(grid).some((b) => b.crop || b.item === 'Orchard') ? 'Orchard' : '');
  const pollinated = near('Hive', adjacent);
  return {
    protectedBed,
    watered,
    shaded,
    nectar,
    pollinated,
    shelter: near('Shelter'),
    trough: near('Water trough'),
    graze: near('Pasture grass', adjacent),
  };
}
export function goods(c) {
  return livestock[c.item] || (c.item === 'Hive' ? 'Honey' : c.tree || 'Date');
}

export function advance(f, next) {
  let grew = 0,
    bugs = 0,
    dry = 0,
    goodsReady = 0;
  for (const place of plots)
    for (const [k, b] of Object.entries(next[place])) {
      if (b.crop && !ready(b)) {
        const { protectedBed, watered, pollinated, shaded } = growth(f, +k, place);
        if (!watered) dry++;
        else if (!b.pest) {
          b.age += protectedBed ? 2 : 1;
          grew++;
          if (pollinated) b.pollinated = true;
          if (
            !ready(b) &&
            !protectedBed &&
            ((f.day + Number(k)) % 9 === 0 || (!shaded && (f.day + Number(k)) % 3 === 0))
          )
            b.pest = true;
        }
        if (b.pest) bugs++;
        b.wet = false;
      } else if (b.item === 'Compost bin' || b.item === 'Worm bed') {
        next.compost += b.item === 'Worm bed' && b.loaded ? 3 : 1;
        b.loaded = false;
      } else if (b.item === 'Orchard') {
        const fruit = seedBank[b.tree || 'Date'];
        const bonus = fruit.season === season(f.day) && growth(f, +k, place).pollinated;
        b.output = Math.min(5, (b.output || 0) + (bonus ? 2 : 1));
        goodsReady++;
      } else if (b.item === 'Hive') {
        const { nectar } = growth(f, +k, place);
        if (nectar) {
          const bonus = b.brushed === f.day || (weather(f.day) === 'Breeze' && season(f.day) !== 3);
          b.output = Math.min(4, (b.output || 0) + (bonus ? 2 : 1));
          b.nectar = nectar;
          goodsReady++;
        }
      } else if (livestock[b.item]) {
        const { graze, shelter, trough } = growth(f, +k, place);
        const washed = b.brushed === f.day;
        const fed = b.fed || (graze && b.item !== 'Hen');
        const cared = fed && washed && shelter && trough;
        b.bond = Math.max(0, Math.min(10, (b.bond || 0) + (cared ? 2 : fed ? 1 : -1)));
        if (fed) {
          b.output = Math.min(6, (b.output || 0) + 1 + (cared && b.bond >= 4 ? 1 : 0));
          goodsReady++;
        }
        b.fed = false;
      }
    }
  next.day++;
  const count = (n, singular, plural) => n + ' ' + (n === 1 ? singular : plural);
  return (
    count(grew, 'bed grew. ', 'beds grew. ') +
    (bugs ? count(bugs, 'bed needs pest care. ', 'beds need pest care. ') : '') +
    (dry ? count(dry, 'bed was dry. ', 'beds were dry. ') : '') +
    count(goodsReady, 'store filled. ', 'stores filled. ') +
    seasons[season(next.day)] +
    ' · ' +
    weather(next.day)
  );
}

// Non-time actions only mutate the draft passed by step. The original
// household is returned intact for every refusal.
export function tend(next, act, c) {
  const { i, place = 'Garden', name, type } = act,
    grid = next[place],
    day = next.day;
  const ok = (msg) => [next, msg],
    no = (msg) => [null, msg];
  if (type === 'forage') {
    const source = forageAt(c, day);
    if (!source || source.taken) return no('Leave this patch until tomorrow.');
    transfer(next[source.bag], source.reward);
    c.gathered = day;
    next.gathered[c.item] = (next.gathered[c.item] || 0) + 1;
    return ok('Gathered ' + describe(source.reward) + '.');
  }
  if (!c) return no('Choose a planted bed.');
  if (type === 'compost' && c.crop) {
    if (c.soil >= 3 || !next.compost) return no('Add a compost bin or use a less fertile plot.');
    next.compost--;
    c.soil++;
    return ok('Richer soil increases your harvest.');
  }
  if (type === 'graft' && c.item === 'Orchard') {
    if (c.output) return no('Collect the ripe fruit first.');
    if (!orchardFruit.includes(name)) return no('Choose a fruit.');
    c.tree = name;
    return ok('Grafted ' + name + '. Pick fruit tomorrow.');
  }
  if (type === 'brush' && (livestock[c.item] || c.item === 'Hive')) {
    if (c.brushed === day) return no('Already tended today.');
    c.brushed = day;
    return ok(
      c.item === 'Hive'
        ? 'Clean combs make room for more honey.'
        : 'Groomed. Add food, shelter and a trough for a stronger bond.'
    );
  }
  if (type === 'mulch' && c.item === 'Worm bed') {
    if (c.loaded || !seedBank[name] || !next.crops[name]) return no('Choose one spare harvest.');
    gain(next.crops, name, -1);
    c.loaded = true;
    return ok('The worms will make three compost by morning.');
  }
  if (type === 'snip' && flowers[c.item]) {
    if (c.gathered === day) return no('The border needs a day to grow.');
    c.gathered = day;
    gain(next.materials, 'Petals', 2);
    if (c.item === 'Herb border') gain(next.crops, 'Mint');
    if (c.item === 'Sunflowers') gain(next.crops, 'Sunflower seed');
    return ok('Collected petals for the workshop.');
  }
  if (type === 'care') {
    if (c.crop) {
      if (c.pest) {
        c.pest = false;
        c.wet = true;
        return ok('Pests removed and soil watered.');
      }
      if (!ready(c)) {
        c.wet = true;
        return ok(c.crop + ' watered.');
      }
      const amount = yieldOf(c, day, act.perks);
      gain(next.crops, c.crop, amount);
      gain(next.harvested, c.crop, amount);
      if (seedBank[c.crop].orchard) {
        c.age = 1;
        c.wet = false;
        c.pollinated = false;
      } else delete grid[i];
      return ok('Harvested ' + amount + ' × ' + c.crop + '.');
    }
    if (c.output) {
      const item = goods(c),
        n = c.output;
      gain(next.crops, item, n);
      gain(next.harvested, item, n);
      c.output = 0;
      if (c.item === 'Hive') {
        gain(next.materials, 'Beeswax', Math.ceil(n / 2));
        const origin = c.nectar || 'Wildflower';
        gain(next.blossoms, origin, n);
        return ok('Collected ' + n + ' ' + origin.toLowerCase() + ' honey and beeswax.');
      }
      return ok('Collected ' + n + ' × ' + item + '.');
    }
    if (livestock[c.item]) {
      if (c.fed) return no('Already fed today.');
      const food = name || 'Wheat';
      if (!feedOptions[c.item].includes(food) || !next.crops[food])
        return no('Grow ' + food.toLowerCase() + ' first.');
      gain(next.crops, food, -1);
      c.fed = true;
      return ok('Fed for today.');
    }
  }
  return no('Choose a plot or rest for the day.');
}
