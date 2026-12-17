import {
  seedBank,
  sites,
  facilities,
  arabic,
  spaces,
  outdoors,
  interior,
  roomNames,
  byRecipe,
  pantryPrices,
  materialPrices,
  finishes,
  patterns,
  floorings,
  wallPieces,
  ornaments,
  findPiece,
  designFor,
} from './catalog.js';
import {
  cleanJoint,
  restorePlans,
  studioActions,
  studioAction,
  fixedToFloor,
} from './joineryStore.js';
import {
  streetActions,
  streetAction,
  restoreStreets,
  returnPorch,
  parcelAt,
} from './streetWork.js';
import { insideAction, restoreRooms, returnRoom } from './annex.js';
import { streets } from './streetMap.js';
import { cleanSource, quickLot } from '../household/labels.js';
import { homeCount, recordPurchase, settlePurchases } from './purchases.js';
import { tradeMeal, restoreCounter, settleHarvest } from './counter.js';
import { seasonAction, seasonActions, restoreSeason } from './seasonWork.js';
import { sellToHost, restoreFieldSales } from './dayMarket.js';
import { rememberWindow, restoreWindow } from './windowLedger.js';
import { rememberPrep, restorePrep } from './prepBook.js';
import { restoreSuppers } from './tableCall.js';
import { settlePlates, attachedPlate } from './dishLabels.js';
import { validLeaves } from '../nature/museum/plants.js';
import { settlePickings } from './pickings.js';
import { restoreFieldPaths } from './fieldMarks.js';
import { registerWalk } from './fieldPaths.js';
import { nextSoil, restoreFields } from './fieldwork.js';
import { foodGroup } from './nursery.js';
import { guestAction, restoreVisitors, visiting } from './requests.js';
import { layout, newGrounds, plant, advance, tend, tendField, wildNodes } from './gardens.js';
import { newRooms, roomAction, makePiece, makeSupplies } from './rooms.js';
import { gain, starterMaterials, entries } from './workshop.js';
import { targetInfo } from './plans.js';
import { finishChallenge, recordPairs } from './challenges.js';
import { counterPrice, cook, groceryPrices, offer, servingPlaces } from './cooking.js';

export { season, weather, ready, yieldOf, growth } from './gardens.js';
export const key = 'gogo-revamp:homestead-v1';
export const labels = (c) => c?.crop || c?.tree || c?.item || 'Empty';

export function newFarm() {
  return {
    day: 1,
    coins: 24,
    compost: 2,
    crops: { Wheat: 3, Date: 2, Carrot: 2, Tomato: 2, Onion: 2, Flour: 3, Oil: 2, Salt: 4 },
    dishes: {},
    found: {},
    sold: 0,
    orders: 0,
    counterServed: 0,
    receipts: {},
    fresh: {},
    ...newGrounds(),
    ...newRooms(),
    materials: { ...starterMaterials },
    projects: {},
    guestBook: {},
    savedSets: {},
    sketchbook: {},
    roundBook: {},
    roomNotes: {},
    blooms: {},
    packed: [],
    picked: {},
    gathered: {},
    harvested: {},
    rotation: {},
    blossoms: {},
    prepared: {},
    mastered: {},
    stoveBests: {},
    served: {},
    pairBests: {},
    ribbons: {},
    festivalDay: 0,
    bookmarks: {},
    stationDay: {},
    moments: {},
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
  };
}

const record = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const integer = (v, min = 0) => Number.isSafeInteger(v) && v >= min;
export function validPlot(place, i) {
  return Object.hasOwn(spaces, place) && integer(i) && i < spaces[place][0] * spaces[place][1];
}

function legalIndex(value, size, otherwise) {
  return integer(value) && value < size ? value : otherwise;
}
function cleanStyle(source, fallback) {
  const style = { ...source };
  for (const [key, list] of entries({
    wallpaper: finishes,
    floor: finishes,
    ground: floorings,
    wall: patterns,
  })) {
    style[key] = legalIndex(source[key], list.length, fallback[key]);
  }
  style.hang = fallback.hang.map((v, k) => legalIndex(source.hang?.[k], wallPieces.length, v));
  return style;
}
function cleanFurniture(value) {
  const spec = findPiece(value?.item);
  if (!spec) return null;
  const piece = { ...value };
  if ('turn' in piece) piece.turn = legalIndex(piece.turn, 4, 0);
  if ('decor' in piece) {
    if (!Array.isArray(piece.decor)) delete piece.decor;
    else
      piece.decor = piece.decor
        .slice(0, designFor(spec.s).slots)
        .map((n) => (ornaments.includes(n) ? n : ''));
  }
  return cleanJoint(piece, designFor(spec.s));
}
function cleanPlot(place, c) {
  if (!record(c)) return null;
  if (interior(place)) return cleanFurniture(c);
  const cell = { ...c };
  if (
    typeof c.crop === 'string' &&
    Object.hasOwn(seedBank, c.crop) &&
    outdoors(place) &&
    place !== 'Wilds'
  ) {
    delete cell.item;
    if (!integer(cell.age)) cell.age = 0;
    if (!integer(cell.soil, 1) || cell.soil > 3) cell.soil = 1;
  } else {
    if (typeof c.item !== 'string') return null;
    if (
      place === 'Wilds'
        ? !Object.hasOwn(wildNodes, c.item)
        : outdoors(place)
          ? !facilities.includes(c.item)
          : !Object.hasOwn(sites, c.item)
    )
      return null;
    delete cell.crop;
    if (!Object.hasOwn(seedBank, cell.tree)) delete cell.tree;
  }
  for (const key of ['brushed', 'output', 'bond', 'gathered'])
    if (key in cell && !integer(cell[key])) delete cell[key];
  return cell;
}

// Old slots remain authoritative, including intentionally empty rooms. Fill
// only absent household fields. Never write back merely because a save loaded.
export function normalizeFarm(raw) {
  const defaults = newFarm();
  if (!record(raw)) return defaults;
  const f = { ...defaults, ...raw };
  for (const [k, initial] of entries(defaults)) {
    if (record(initial) && !record(f[k])) f[k] = initial;
    if (typeof initial === 'number' && !integer(f[k], k === 'day' ? 1 : 0)) f[k] = initial;
  }
  for (const place of Object.keys(spaces)) {
    const plots = {};
    for (const [i, c] of entries(f[place])) {
      if (!validPlot(place, +i) || String(+i) !== i) continue;
      const cell = cleanPlot(place, c);
      if (cell) plots[i] = cell;
    }
    f[place] = plots;
  }
  f.packed = Array.isArray(f.packed) ? f.packed.map(cleanFurniture).filter(Boolean) : [];
  Object.assign(f, cleanStyle(f, defaults));
  f.exterior = legalIndex(f.exterior, 4, 0);
  f.styles = Object.fromEntries(
    roomNames.slice(1).map((place) => {
      const style = record(f.styles[place]) ? f.styles[place] : {};
      return [place, cleanStyle(style, defaults.styles[place])];
    })
  );
  for (const name of [
    'crops',
    'dishes',
    'materials',
    'projects',
    'picked',
    'gathered',
    'harvested',
    'blossoms',
    'prepared',
    'mastered',
    'stoveBests',
    'served',
    'stationDay',
    'moments',
    'pairBests',
    'ribbons',
  ]) {
    f[name] = Object.fromEntries(
      entries(f[name]).filter(
        ([id, n]) =>
          !Object.hasOwn(Object.prototype, id) &&
          integer(n) &&
          (name !== 'stoveBests' || (n > 0 && n <= 40 && Object.hasOwn(byRecipe, id))) &&
          (name !== 'ribbons' || (n > 0 && n <= 3))
      )
    );
  }
  validLeaves(f);
  if (
    !record(f.lastMeal) ||
    !Object.hasOwn(byRecipe, f.lastMeal.name) ||
    !integer(f.lastMeal.day, 1)
  )
    delete f.lastMeal;
  if (f.lastMeal?.plate !== undefined) {
    const meal = { ...f.lastMeal };
    delete meal.plate;
    f.lastMeal = { ...meal, ...attachedPlate(f.lastMeal) };
  }
  if (f.recentSale !== undefined) {
    const { day, name, paid, kind, lot } = f.recentSale || {};
    const sale =
      kind === 'dishes'
        ? Object.hasOwn(byRecipe, name)
        : kind === 'crops' && (Object.hasOwn(pantryPrices, name) || Object.hasOwn(seedBank, name));
    if (sale && typeof name === 'string' && integer(paid, 1) && integer(day, 1) && day <= f.day)
      f.recentSale = { day, name, paid, kind, lot: cleanSource(lot, kind, name, day) };
    else delete f.recentSale;
  }
  restorePrep(f);
  restoreWindow(f);
  restoreSuppers(f);
  settlePlates(f, true);
  restorePlans(f);
  restoreStreets(f, cleanFurniture);
  restoreRooms(f, cleanFurniture, cleanStyle);
  restoreVisitors(f);
  restoreFields(f);
  restoreSeason(f);
  restoreFieldPaths(f);
  settlePurchases(f);
  settlePickings(f);
  restoreFieldSales(f);
  restoreCounter(f);
  f.savedSets = Object.fromEntries(
    entries(f.savedSets).filter(
      ([name, yes]) => yes === true && designFor(findPiece(name)?.s)?.main
    )
  );
  if (!targetInfo(f.project)) delete f.project;
  if (f.light && !['Dawn', 'Noon', 'Dusk', 'Night'].includes(f.light)) delete f.light;
  if (typeof f.outfit !== 'string') delete f.outfit;
  return f;
}
export function loadFarm() {
  try {
    return normalizeFarm(JSON.parse(localStorage.getItem(key)));
  } catch {
    return newFarm();
  }
}
export function saveFarm(f) {
  try {
    localStorage.setItem(key, JSON.stringify(f));
    return true;
  } catch {
    return false;
  }
}

export function price(f, name) {
  if (!seedBank[name] && pantryPrices[name]) return Math.max(1, pantryPrices[name] - 1);
  return (seedBank[name]?.price || 4) + ((f.day + name.length) % 3);
}
export function step(f, act) {
  const { i, place = 'Garden', name, type } = act;
  const next = structuredClone(f),
    grid = next[place],
    c = grid?.[i];
  const say = (msg) => {
    settlePurchases(next);
    settleHarvest(next);
    settlePickings(next);
    settlePlates(next);
    if (next.parcel && !parcelAt(next)) delete next.parcel;
    const pin = next.project;
    if (
      pin &&
      ((pin.kind === 'piece' && ['craft', 'put'].includes(type) && pin.name === name) ||
        (pin.kind === 'dish' && type === 'cook' && pin.name === (act.recipe?.name || act.recipe)))
    )
      delete next.project;
    return [next, msg];
  };
  const refuse = (msg) => [f, msg];
  const wrap = ([ok, msg]) => (ok ? say(msg) : refuse(msg));
  if (type === 'fieldPath') return wrap(registerWalk(next, { ...act, place }));
  if (seasonActions.includes(type))
    return validPlot(place, i)
      ? wrap(seasonAction(next, { ...act, place }))
      : refuse('Choose a field.');
  if (type === 'hostSale')
    return validPlot(place, i)
      ? wrap(sellToHost(next, { ...act, place }, price))
      : refuse('Choose an address.');
  if (type === 'inside') return wrap(insideAction(next, { ...act, place }));
  if (streetActions.includes(type)) return wrap(streetAction(next, { ...act, place }));
  if (studioActions.includes(type)) return wrap(studioAction(next, { ...act, place }));
  if (['invite', 'delayVisit', 'host'].includes(type)) return wrap(guestAction(next, act));
  if (type === 'plan') {
    if (!act.pin) {
      delete next.project;
      return say('Stopped tracking supplies.');
    }
    const plan = targetInfo(act.pin);
    if (!plan) return refuse('Choose a project.');
    next.project = { kind: act.pin.kind, name: act.pin.name };
    return say('Tracking supplies for ' + plan.name + '.');
  }
  if (type === 'day') return say(advance(f, next));
  if (type === 'gatherField' || type === 'clearPests')
    return wrap(tendField(next, { ...act, place }));
  if (type === 'water') {
    for (const area of ['Garden', 'Orchards', 'Pasture', 'Apiary']) {
      for (const bed of Object.values(next[area])) if (bed.crop) bed.wet = true;
    }
    return say('All beds watered. Rest to grow.');
  }
  if (type === 'tradeMeal') return wrap(tradeMeal(next, act, price));
  if (type === 'order') {
    const target = Object.keys(arabic)[f.orders % Object.keys(arabic).length];
    if (name !== target && foodGroup(name) !== target) return refuse('Try the Arabic label again.');
    if (!homeCount(f, name)) return refuse('Use your own harvest for this order.');
    next.recentSale = {
      name,
      day: f.day,
      kind: 'crops',
      paid: 12,
      lot: quickLot(f, 'crops', name),
    };
    gain(next.crops, name, -1);
    next.orders++;
    next.coins += 12;
    return say('Order delivered. You earned 12 coins.');
  }
  if (type === 'pairs') return wrap(recordPairs(next, act.table));
  if (type === 'challenge') return wrap(finishChallenge(next, act.tray));
  if (type === 'windowCook') return wrap(rememberWindow(next, act));
  if (type === 'prep') return wrap(rememberPrep(next, act));
  if (type === 'cook' && act.supper?.atTable == null) return wrap(cook(next, act));
  if (type === 'serve' || type === 'cook') {
    const immediate = type === 'cook';
    const table = immediate ? act.supper.atTable : act.table;
    let dish = name;
    if (immediate) {
      if (!servingPlaces(next).some((t) => t.place === table?.place && t.i === table?.i))
        return refuse('Choose a table in the house.');
      if (
        next.lastMeal?.day === next.day &&
        next.lastMeal.place === table.place &&
        next.lastMeal.i === table.i
      )
        return refuse('There is already food here. Keep this dish for later.');
      const made = cook(next, act);
      if (!made[0]) return wrap(made);
      dish = act.supper.meal;
    }
    const served = offer(next, dish, table);
    if (!served[0]) return wrap(served);
    const visitor = visiting(next, next.lastMeal.place);
    if (visitor) {
      next.lastMeal.sharedWith = visitor.id;
      visitor.memory.dish = dish;
      return say('Set the table for ' + visitor.guest.name + '.');
    }
    return wrap(served);
  }
  if (type === 'clearTable') {
    if (!next.lastMeal || next.lastMeal.place !== place || next.lastMeal.i !== i)
      return refuse('No meal here.');
    delete next.lastMeal.place;
    delete next.lastMeal.i;
    return say('Table cleared.');
  }
  if (type === 'saveSet') {
    if (!designFor(findPiece(name)?.s)?.main) return refuse('Choose a room set.');
    if (next.savedSets[name]) delete next.savedSets[name];
    else next.savedSets[name] = true;
    return say(next.savedSets[name] ? 'Saved in My sets.' : 'Removed from My sets.');
  }
  if (type === 'bookmark') {
    if (!Object.hasOwn(byRecipe, name)) return refuse('Choose a dish.');
    if (next.bookmarks[name]) delete next.bookmarks[name];
    else next.bookmarks[name] = true;
    return say(next.bookmarks[name] ? 'Saved to favourites.' : 'Removed from favourites.');
  }
  if (type === 'sell') {
    const recipe = act.recipe && byRecipe[name];
    const store = recipe ? next.dishes : next.crops;
    if (!integer(store[name], 1)) return refuse('The shelf is empty.');
    const earned = recipe ? counterPrice(recipe) : price(f, name);
    const kind = recipe ? 'dishes' : 'crops';
    next.recentSale = { name, day: f.day, kind, paid: earned, lot: quickLot(f, kind, name) };
    next.coins += earned;
    next.sold++;
    gain(store, name, -1);
    return say(name + ' sold for ' + earned + ' coins.');
  }
  if (type === 'buy') {
    const quantity = act.quantity ?? 1;
    const goods = Object.hasOwn(materialPrices, name);
    const prices = goods ? materialPrices : groceryPrices;
    if (!Object.hasOwn(prices, name) || !integer(quantity, 1) || quantity > 99)
      return refuse('Choose a supply.');
    const total = quantity * prices[name];
    if (next.coins < total) return refuse('Sell a harvest to buy supplies.');
    next.coins -= total;
    gain(goods ? next.materials : next.crops, name, quantity);
    if (!goods) recordPurchase(next, name, quantity);
    return say('Bought ' + quantity + ' ' + name + ' for ' + total + ' coins.');
  }
  if (type === 'refine') return wrap(makeSupplies(next, name, act.perks));
  if (type === 'craft') return wrap(makePiece(next, name, act.turn));
  if (type === 'outfit') {
    if (!name) delete next.outfit;
    else next.outfit = name;
    return say('Outfit changed for the homestead.');
  }
  if (type === 'pause') {
    if (!['Dawn', 'Noon', 'Dusk', 'Night'].includes(name)) return refuse('Choose a time of day.');
    next.light = name;
    return say('The light has changed. The day stays the same.');
  }
  if (type === 'discardPack') {
    const k = act.packed;
    if (!integer(k) || !next.packed[k]) return refuse('Select a stored piece.');
    const [piece] = next.packed.splice(k, 1);
    if (piece.locker)
      for (const [id, n] of entries(piece.locker))
        if (Object.hasOwn(materialPrices, id) && integer(n, 1)) gain(next.materials, id, n);
    if (piece.crafted) gain(next.materials, 'Timber');
    return say(piece.crafted ? 'Salvaged a piece of timber.' : 'Returned the free piece.');
  }
  if (type === 'style' && name === 'exterior') {
    if (!integer(act.value) || act.value >= 4) return refuse('Choose a surface.');
    next.exterior = act.value;
    return say('Outside surface changed.');
  }
  if (!validPlot(place, i)) return refuse('Choose a plot.');
  if (type === 'move') {
    const old = act.fromPlace || place;
    if (!validPlot(old, act.from) || !next[old][act.from]) return refuse('Pick a piece to move.');
    if (old !== place && !(interior(old) && interior(place))) return refuse('Choose a room.');
    if (interior(old) && fixedToFloor(next[old][act.from]))
      return refuse('Release the brace before moving.');
    if (c) return refuse('Pick an empty space.');
    grid[i] = next[old][act.from];
    delete next[old][act.from];
    if (next.parcel?.place === old && next.parcel.i === act.from) next.parcel.i = i;
    if (next.lastMeal?.place === old && next.lastMeal.i === act.from)
      Object.assign(next.lastMeal, { place, i });
    return say('Moved.');
  }
  if (type === 'moment') {
    if (!c) return refuse('Pick a quiet spot.');
    next.moments[c.item || c.crop] = f.day;
    return say('A quiet moment. The day stays the same.');
  }
  if (interior(place) && fixedToFloor(c) && ['pack', 'rotate', 'clear'].includes(type))
    return refuse('Release the brace first.');
  if (interior(place)) return wrap(roomAction(next, { ...act, place }));
  if (type === 'pick') {
    const fruit = c?.item === 'Date palm' ? 'Date' : c?.item === 'Fruit tree' ? 'Apple' : null;
    if (!fruit || f.picked[fruit] === f.day) return refuse('Try again tomorrow.');
    next.picked[fruit] = f.day;
    gain(next.crops, fruit);
    return say('Picked one ' + fruit.toLowerCase() + ' for the kitchen.');
  }
  if (type === 'clear') {
    if (place === 'Wilds' || wildNodes[c?.item]) return refuse('Keep the path intact.');
    if (streets(place)) {
      returnPorch(next, c);
      returnRoom(next, c);
    }
    delete grid[i];
    return say('Space cleared.');
  }
  if (type === 'put') {
    if (c) return refuse('Pick an empty space.');
    if (place === 'Wilds') return refuse('Leave the wild edges free.');
    if (outdoors(place)) {
      if (Object.hasOwn(seedBank, name)) grid[i] = plant(name, 0, nextSoil(next, place, i, name));
      else if (facilities.includes(name)) grid[i] = { item: name };
      else return refuse('Choose a seed or farm building.');
    } else {
      if (!Object.hasOwn(sites, name)) return refuse('Choose another site.');
      grid[i] = { item: name };
    }
    return say(name + (seedBank[name] ? ' planted.' : ' placed.'));
  }
  if (outdoors(place)) return wrap(tend(next, { ...act, place }, c));
  return refuse('Choose a plot or rest for the day.');
}
