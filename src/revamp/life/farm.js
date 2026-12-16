import { seedBank, seasons, sites, facilities, furniture, arabic, spaces } from './catalog.js';

export const key = 'gogo-revamp:homestead-v1';
export const season = (d) => Math.floor((d - 1) / 7) % 4;
export const weather = (d) =>
  ['Clear', 'Rain', 'Clear', 'Breeze', 'Heat', 'Mist', 'Rain', 'Breeze', 'Clear', 'Rain', 'Heat'][
    (d - 1) % 11
  ];
export const ready = (c) => c?.crop && c.age >= seedBank[c.crop].days;
export const yieldOf = (c, day) => 2 + c.soil + (season(day) === seedBank[c.crop].season ? 1 : 0);
export const labels = (c) => (c?.crop ? c.crop : c?.item || 'Empty');
const plant = (name, age = 0, soil = 1) => ({ crop: name, age, soil, wet: true, pest: false });
const layout = (items) => Object.fromEntries(items.map(([i, item]) => [i, { item }]));
const room = (index, pattern, color) => furniture[index * 200 + pattern * 20 + color].name;
export function newFarm() {
  return {
    day: 1,
    coins: 24,
    compost: 2,
    crops: { Wheat: 3, Date: 2, Carrot: 2, Tomato: 2, Onion: 2 },
    dishes: {},
    found: {},
    sold: 0,
    orders: 0,
    Garden: {
      0: { item: 'Orchard' },
      1: plant('Carrot', 2),
      2: plant('Wheat', 2),
      3: { item: 'Hive' },
      4: { item: 'Garden flowers' },
      5: plant('Tomato'),
      6: { item: 'Irrigation' },
      7: plant('Potato', 1),
      9: { item: 'Hen' },
      14: { item: 'Compost bin' },
      15: { item: 'Garden flowers' },
      18: { item: 'Greenhouse' },
      19: { item: 'Orchard' },
    },
    Home: layout([
      [0, room(15, 1, 17)],
      [1, room(22, 2, 9)],
      [3, room(10, 5, 12)],
      [5, room(14, 5, 13)],
      [6, room(0, 2, 10)],
      [9, room(4, 0, 4)],
      [14, room(9, 0, 0)],
      [15, room(12, 6, 8)],
      [16, room(7, 8, 4)],
      [18, room(8, 6, 3)],
      [23, room(17, 0, 17)],
    ]),
    Village: layout([
      [0, 'House'],
      [1, 'Bakery'],
      [2, 'Date palm'],
      [3, 'Date store'],
      [4, 'Fruit tree'],
      [5, 'Well'],
      [6, 'Fruit stall'],
      [7, 'Laundry'],
      [10, 'Garden hut'],
    ]),
    Town: layout([
      [0, 'Market'],
      [1, 'Spice shop'],
      [2, 'Weaving room'],
      [3, 'Farmhouse'],
      [4, 'Stable'],
      [5, 'Fruit tree'],
      [6, 'Cloth stall'],
      [7, 'Fountain'],
      [8, 'Honey stall'],
      [9, 'Date palm'],
      [13, 'Tool shop'],
    ]),
    wallpaper: 10,
    floor: 17,
    wall: 0,
    ground: 0,
    exterior: 0,
  };
}
export function loadFarm() {
  try {
    const f = JSON.parse(localStorage.getItem(key));
    if (
      f &&
      Number.isInteger(f.day) &&
      f.day > 0 &&
      Object.keys(spaces).every((place) => f[place]) &&
      f.dishes &&
      f.crops
    )
      return f;
  } catch {
    /* private browsing */
  }
  return newFarm();
}
export function saveFarm(f) {
  try {
    localStorage.setItem(key, JSON.stringify(f));
    return true;
  } catch {
    return false;
  }
}
const add = (dict, k, n = 1) => {
  dict[k] = (dict[k] || 0) + n;
  if (!dict[k]) delete dict[k];
};
const product = { Hen: 'Egg', Cow: 'Milk', Sheep: 'Wool', Hive: 'Honey', Orchard: 'Date' };
export function price(f, name) {
  return (seedBank[name]?.price || 4) + ((f.day + name.length) % 3);
}
export function growth(f, i) {
  const grid = f.Garden,
    c = grid[i];
  const near = (item, fn) =>
    Object.entries(grid).some(([j, b]) => b.item === item && fn(Number(j)));
  const protectedBed = near('Greenhouse', (j) => j % 5 === i % 5);
  const watered =
    c?.wet ||
    weather(f.day) === 'Rain' ||
    near('Irrigation', (j) => Math.floor(i / 5) === Math.floor(j / 5));
  return { protectedBed, watered };
}
export function step(f, act) {
  const { i, place = 'Garden', name, type } = act;
  const next = structuredClone(f),
    grid = next[place],
    c = grid?.[i];
  const say = (msg) => [next, msg],
    refuse = (msg) => [f, msg];
  if (type === 'day') {
    let grew = 0,
      bugs = 0,
      dry = 0;
    const flowers = Object.values(f.Garden).some((p) => p.item === 'Garden flowers' || p.crop);
    for (const [k, bed] of Object.entries(next.Garden)) {
      if (bed.crop && !ready(bed)) {
        const { protectedBed, watered } = growth(f, +k);
        if (!watered) dry++;
        else if (!bed.pest) {
          bed.age += protectedBed ? 2 : 1;
          grew++;
          if (!ready(bed) && !protectedBed && (f.day + Number(k)) % 9 === 0) bed.pest = true;
        }
        if (bed.pest) bugs++;
        bed.wet = false;
      } else if (
        product[bed.item] &&
        (bed.item === 'Orchard' || (bed.item === 'Hive' && flowers) || bed.fed)
      ) {
        bed.output = Math.min(3, (bed.output || 0) + 1);
        bed.fed = false;
      } else if (bed.item === 'Compost bin') next.compost++;
    }
    next.day++;
    return say(
      grew +
        ' plots grew. ' +
        (bugs ? bugs + ' need pest care. ' : '') +
        (dry ? dry + ' were dry. ' : '') +
        seasons[season(next.day)] +
        ' · ' +
        weather(next.day)
    );
  }
  if (type === 'water') {
    for (const bed of Object.values(next.Garden)) if (bed.crop) bed.wet = true;
    return say('Every bed is watered. Rest to grow.');
  }
  if (type === 'order') {
    const target = Object.keys(arabic)[f.orders % Object.keys(arabic).length];
    if (name !== target) return refuse('Try the Arabic label again.');
    if (!f.crops[name]) return refuse('Grow or collect this first.');
    add(next.crops, name, -1);
    next.orders++;
    next.coins += 12;
    return say('Order delivered. You earned 12 coins.');
  }
  if (type === 'cook') {
    const { recipe } = act;
    if (!f.crops[recipe.ingredient]) return refuse('Grow ' + recipe.ingredient + ' first.');
    if (f.coins < recipe.fee) return refuse('Sell a harvest for pantry supplies.');
    add(next.crops, recipe.ingredient, -1);
    next.coins -= recipe.fee;
    add(next.dishes, recipe.name);
    next.found[recipe.name] = true;
    return say(recipe.name + ' is ready to sell.');
  }
  if (type === 'sell') {
    const store = act.recipe ? next.dishes : next.crops;
    if (!store[name]) return refuse('The shelf is empty.');
    const earned = act.recipe ? act.recipe.value + 3 : price(f, name);
    next.coins += earned;
    next.sold++;
    add(store, name, -1);
    return say(name + ' sold for ' + earned + ' coins.');
  }
  if (type === 'style') {
    if (!['floor', 'wallpaper', 'ground', 'wall', 'exterior'].includes(name))
      return refuse('Choose a finish.');
    next[name] = act.value;
    return say('Finish applied.');
  }
  if (
    !Object.hasOwn(spaces, place) ||
    !Number.isInteger(i) ||
    i < 0 ||
    i >= spaces[place][0] * spaces[place][1]
  )
    return refuse('Choose a plot.');
  if (type === 'pick') {
    const fruit = c?.item === 'Date palm' ? 'Date' : c?.item === 'Fruit tree' ? 'Apple' : null;
    if (!fruit || f.picked?.[fruit] === f.day) return refuse('Try again tomorrow.');
    next.picked = { ...f.picked, [fruit]: f.day };
    add(next.crops, fruit);
    return say('Picked one ' + fruit.toLowerCase() + ' for the kitchen.');
  }
  if (type === 'outfit') {
    next.outfit = name;
    return say('Outfit changed for the homestead.');
  }
  if (type === 'move') {
    if (c) return refuse('Pick an empty space.');
    if (!grid[act.from]) return refuse('Pick a piece to move.');
    grid[i] = grid[act.from];
    delete grid[act.from];
    return say('Moved.');
  }
  if (type === 'clear') {
    delete grid[i];
    return say('Space cleared.');
  }
  if (c && type === 'put') return refuse('Pick an empty space.');
  if (type === 'put') {
    if (place === 'Garden') {
      if (seedBank[name]) grid[i] = plant(name);
      else if (facilities.includes(name)) grid[i] = { item: name };
      else return refuse('Choose a seed or farm building.');
    } else {
      if (
        place === 'Home' ? !furniture.some((it) => it.name === name) : !Object.hasOwn(sites, name)
      )
        return refuse('Choose another piece.');
      grid[i] = { item: name };
    }
    return say(name + (seedBank[name] ? ' planted.' : ' placed.'));
  }
  if (!c || place !== 'Garden') return refuse('Select a garden plot.');
  if (type === 'compost' && c.crop) {
    if (c.soil >= 3 || !next.compost)
      return refuse('Add a compost bin or use a less fertile plot.');
    next.compost--;
    c.soil++;
    return say('Richer soil increases your harvest.');
  }
  if (type === 'care') {
    if (c.crop) {
      if (c.pest) {
        c.pest = false;
        c.wet = true;
        return say('Pests removed and soil watered.');
      }
      if (!ready(c)) {
        c.wet = true;
        return say(c.crop + ' watered.');
      }
      const amount = yieldOf(c, f.day);
      add(next.crops, c.crop, amount);
      if (seedBank[c.crop].orchard) {
        c.age = 1;
        c.wet = false;
      } else delete grid[i];
      return say('Harvested ' + amount + ' × ' + c.crop + '.');
    }
    if (c.output) {
      add(next.crops, product[c.item], c.output);
      const n = c.output;
      c.output = 0;
      return say('Collected ' + n + ' × ' + product[c.item] + '.');
    }
    if (['Cow', 'Hen', 'Sheep'].includes(c.item)) {
      if (c.fed) return refuse('Already fed for today.');
      if (!next.crops.Wheat) return refuse('Grow some wheat first.');
      add(next.crops, 'Wheat', -1);
      c.fed = true;
      return say('Fed for today.');
    }
  }
  return refuse('Choose a plot or rest for the day.');
}
