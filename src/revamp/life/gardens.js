// No wall clock. The parent household can advance all beds with a single
// pure day transition, regardless of which room is on screen.
import { saveLeaf } from '../nature/museum/plants.js';
import { fieldEffects } from './fieldMarks.js';
import { markFresh } from './counter.js';
import { alreadyCut, climate, daysGrowth, honeySeason, soilBonus } from './seasonWork.js';
import { notePicking, cropGrade, produceGrade, jarLabel } from './pickings.js';
import { goalMet } from './nursery.js';
import {
  adjacent,
  watering,
  blooms,
  fieldAction,
  rememberBed,
  pestRisk,
  orchardYield,
  partnerAt,
  addHoney,
} from './fieldwork.js';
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
  (c.pollinated ? 1 : 0) +
  (c.bonus ? 1 : 0);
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
for (const seed of Object.values(seedBank)) {
  if (seed.orchard && !orchardFruit.includes(seed.name)) orchardFruit.push(seed.name);
}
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
  const flow = watering(grid, i);
  const effects = fieldEffects(f, place, i);
  if (effects.carried) flow.irrigated = true;
  const watered = Boolean(c?.wet || c?.storedWater || weather(f.day) === 'Rain' || flow.irrigated);
  const shaded = flow.covered || weather(f.day) !== 'Heat';
  const bloom = c?.item === 'Hive' ? blooms(grid, i, flowers, f.day) : [];
  const nectar = bloom.includes(c?.flower) ? c.flower : bloom[0] || '';
  const local = (j) => adjacent(i, j);
  const pollinated = effects.gardenFlight || near('Hive', local);
  const conditions = climate(f, place, i, weather(f.day), season(f.day));
  if (effects.watched) conditions.guard = 'Leaf patrol';
  return {
    ...flow,
    ...conditions,
    ...effects,
    bloom,
    watered,
    shaded,
    nectar,
    pollinated,
    shelter: near('Shelter'),
    trough: near('Water trough'),
    graze: near('Pasture grass', (j) => local(j) && !alreadyCut(f, place, j)),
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
        const state = growth(f, +k, place);
        const { watered, pollinated } = state;
        const rain = weather(f.day) === 'Rain';
        if (!watered) dry++;
        else if (!b.pest) {
          b.age += daysGrowth(state);
          if (soilBonus(b, state, season(f.day))) {
            b.soil++;
            b.topsoil = true;
          }
          grew++;
          if (pollinated) b.pollinated = true;
          if (goalMet(seedBank[b.crop], b, state, rain)) b.bonus = true;
          if (!ready(b) && pestRisk(b, +k, f.day, state)) b.pest = true;
        }
        if (b.pest) bugs++;
        if (b.mulch) b.storedWater = Boolean(b.wet || rain || state.irrigated);
        b.wet = state.carried;
      } else if (b.item === 'Rain barrel' && weather(f.day) === 'Rain') {
        b.charge = Math.min(3, (b.charge || 0) + 1);
      } else if (b.item === 'Irrigation') {
        delete b.cross;
      } else if (b.item === 'Compost bin' || b.item === 'Worm bed') {
        next.compost += b.item === 'Worm bed' && b.loaded ? 3 : 1;
        b.loaded = false;
      } else if (b.item === 'Orchard') {
        const fruit = seedBank[b.tree || 'Date'];
        const add = orchardYield(
          b,
          growth(f, +k, place),
          fruit,
          season(f.day),
          partnerAt(f[place], +k),
          weather(f.day) === 'Rain'
        );
        const before = b.output || 0;
        if (b.thin) {
          b.output = 1;
          b.selected = true;
          next.compost += Math.max(0, add - 1);
          delete b.thin;
        } else if (!b.selected) {
          b.output = Math.min(5, before + add);
          if (b.trellis && partnerAt(f[place], +k) && b.output > before) b.paired = true;
        }
        if (b.output > before) goodsReady++;
      } else if (b.item === 'Hive') {
        const { nectar } = growth(f, +k, place);
        if (nectar) {
          const bonus = b.brushed === f.day || (weather(f.day) === 'Breeze' && season(f.day) !== 3);
          const seasonal = b.flower === nectar && nectar === honeySeason[season(f.day)];
          if (addHoney(b, nectar, (bonus ? 2 : 1) + Number(seasonal))) goodsReady++;
        }
      } else if (livestock[b.item]) {
        const { graze, shelter, trough } = growth(f, +k, place);
        const washed = b.brushed === f.day;
        const fed = b.fed || (graze && b.item !== 'Hen');
        const cared = fed && washed && shelter && trough;
        b.bond = Math.max(0, Math.min(10, (b.bond || 0) + (cared ? 2 : fed ? 1 : -1)));
        if (fed) {
          const before = b.output || 0;
          b.output = Math.min(
            6,
            before + 1 + Number(cared && b.bond >= 4) + Number(cared && b.boost === true)
          );
          if (b.output > before) {
            goodsReady++;
            if (cared) b.careLot = true;
          }
        }
        b.fed = false;
        delete b.boost;
      }
    }
  next.day++;
  delete next.mown;
  delete next.fieldPaths;
  next.fresh = {};
  next.receipts = {};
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
    if (source.bag === 'crops')
      for (const [name, n] of Object.entries(source.reward)) {
        markFresh(next, name, n);
        notePicking(next, name, n, place, i, 'Foraged');
      }
    saveLeaf(next, place, c.item);
    c.gathered = day;
    next.gathered[c.item] = (next.gathered[c.item] || 0) + 1;
    return ok('Gathered ' + describe(source.reward) + '.');
  }
  if (!c) return no('Choose a planted bed.');
  if (['axis', 'nectar', 'train', 'wrap'].includes(type)) {
    if (ready(c)) return no('Collect this harvest first.');
    return fieldAction(next, c, act, growth(next, i, place));
  }
  if (type === 'compost' && c.crop) {
    if (c.soil >= 3 || !next.compost) return no('Add a compost bin or use a less fertile plot.');
    next.compost--;
    c.soil++;
    return ok('Richer soil increases your harvest.');
  }
  if (type === 'graft' && c.item === 'Orchard') {
    if (c.output || c.thin) return no('Collect the ripe fruit first.');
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
    if (c.item === 'Herb border') {
      gain(next.crops, 'Mint');
      markFresh(next, 'Mint', 1);
    }
    if (c.item === 'Sunflowers') {
      gain(next.crops, 'Sunflower seed');
      markFresh(next, 'Sunflower seed', 1);
    }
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
      markFresh(next, c.crop, amount);
      notePicking(
        next,
        c.crop,
        amount,
        place,
        i,
        cropGrade(c, seedBank[c.crop].season === season(day))
      );
      if (seedBank[c.crop].orchard) {
        c.age = 1;
        c.wet = false;
        c.pollinated = false;
        delete c.bonus;
      } else {
        rememberBed(next, place, i, c.crop);
        delete grid[i];
      }
      return ok('Harvested ' + amount + ' × ' + c.crop + '.');
    }
    if (c.output) {
      const item = goods(c),
        n = c.output;
      gain(next.crops, item, n);
      gain(next.harvested, item, n);
      markFresh(next, item, n);
      c.output = 0;
      if (c.item === 'Hive') {
        gain(next.materials, 'Beeswax', Math.ceil(n / 2));
        const origin = c.nectar || 'Wildflower';
        const lots = c.lots || { [origin]: n };
        transfer(next.blossoms, lots);
        for (const [origin, count] of Object.entries(lots))
          notePicking(next, item, count, place, i, jarLabel(origin), origin);
        delete c.lots;
        return ok('Collected honey · ' + describe(lots) + ' and ' + Math.ceil(n / 2) + ' beeswax.');
      }
      notePicking(next, item, n, place, i, produceGrade(c));
      delete c.careLot;
      delete c.selected;
      delete c.paired;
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

export const lenses = ['Plots', 'Water', 'Glass', 'Bees', 'Pests'];
export const hints = {
  Water: 'Channels and barrels supply the blue plots, even on dry days.',
  Glass: 'Covered beds grow twice as fast and avoid new pests.',
  Bees: 'Bees reach nearby beds and the flower trail. Trees need a matching season.',
  Pests: 'A red mark means pests are present or expected on the next rest.',
};
export function inspectBed(farm, place, i, view, state = growth(farm, i, place)) {
  const c = farm[place][i],
    seed = seedBank[c?.crop];
  const pest =
    !!seed && (c.pest || (!ready(c) && seed.days - c.age > 1 && pestRisk(c, i, farm.day, state)));
  const covered = {
    Water: state.irrigated,
    Glass: state.protectedBed,
    Bees: state.pollinated,
    Pests: !pest && Boolean(seed),
  }[view];
  const text = {
    Water: state.carried ? 'water round' : 'channel or barrel',
    Glass: 'glass cover',
    Bees: state.gardenFlight ? 'flower trail' : 'hive nearby',
    Pests: 'pest alert',
  }[view];
  return {
    covered,
    pest,
    advice: !text
      ? ''
      : view === 'Pests'
        ? pest
          ? text
          : 'no pest alert'
        : (covered ? '' : 'no ') + text,
  };
}
export function fieldSummary(farm, place, view) {
  const slots = Array.from({ length: 20 }, (_, i) => i);
  const cells = slots.map((i) => farm[place][i]);
  const visible = slots.map((i) => inspectBed(farm, place, i, view));
  const active = visible.filter((x) => (view === 'Pests' ? x.pest : x.covered)).length;
  const ripe = slots.filter((i) => ready(cells[i]) || cells[i]?.output);
  const danger = slots.filter((i) => visible[i].pest);
  const affected = danger.filter((i) => cells[i].pest);
  return { active, ripe, danger, affected };
}
export function tendField(farm, act) {
  const { place, type } = act;
  if (!plots.includes(place) || place === 'Wilds') return [null, 'Choose a working field.'];
  const { ripe, affected } = fieldSummary(farm, place, 'Pests');
  const targets = type === 'gatherField' ? ripe : affected;
  if (!targets.length) return [null, 'No field work waiting.'];
  const haul = {};
  for (const i of targets) {
    const cell = farm[place][i],
      name = cell.crop || goods(cell),
      old = farm.crops[name] || 0;
    const [ok] = tend(farm, { type: 'care', i, place, perks: act.perks }, cell);
    if (!ok) return [null, 'Choose a ripe plot.'];
    const n = (farm.crops[name] || 0) - old;
    if (n) gain(haul, name, n);
  }
  const list = Object.entries(haul);
  return [
    farm,
    type === 'gatherField'
      ? 'Picked ' +
        describe(Object.fromEntries(list.slice(0, 3))) +
        (list.length > 3 ? ' and ' + (list.length - 3) + ' more kinds.' : '.')
      : 'Cleared pests from ' + targets.length + ' beds.',
  ];
}
