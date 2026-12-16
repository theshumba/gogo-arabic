import { supports, refit } from './suites.js';
import {
  designFor,
  designByShape,
  findPiece,
  pieceName,
  ornaments,
  patterns,
  finishes,
  floorings,
  wallPieces,
  defaultStyles,
  roomNames,
} from './furnishings.js';
import { bonus } from '../progress/trades.js';
import { layout } from './gardens.js';
import {
  gain,
  transfer,
  covers,
  tasks,
  materialPrices,
  entries,
  difference,
  describe,
} from './workshop.js';

function furnished(cells) {
  return layout(
    cells.map(([i, shape, pattern = 2, finish = 10, decor = []]) => [
      i,
      {
        item: pieceName(designByShape[shape].s, pattern, finish),
        ...(decor.length ? { decor } : {}),
      },
    ])
  );
}
export function newRooms() {
  return {
    Home: furnished([
      [0, 'Bookcase', 1, 17],
      [1, 'Plant stand', 2, 9],
      [3, 'Desk', 5, 12, ['Book', 'Ink pot', 'Candle']],
      [5, 'Wardrobe', 5, 13],
      [6, 'Bed', 2, 10],
      [9, 'Stool', 0, 4],
      [14, 'Rug', 0, 0],
      [15, 'Tea table', 6, 8, ['Teapot', 'Teacup', 'Teacup']],
      [16, 'Cushion', 7, 8],
      [18, 'Hammock', 6, 3],
      [23, 'Chest', 0, 17],
    ]),
    Hearth: furnished([
      [0, 'Bread oven', 2, 1],
      [1, 'Dough bench', 4, 3, ['Loaf', 'Cloth roll']],
      [2, 'Plate rack', 1, 8],
      [4, 'Spice cabinet', 3, 3],
      [5, 'Preserving stove', 4, 0],
      [6, 'Water cooler', 2, 11],
      [9, 'Kitchen island', 2, 9, ['Fruit bowl', 'Water jug', 'Date plate']],
      [11, 'Pantry rack', 6, 2],
      [13, 'Cane chair', 3, 18],
      [14, 'Dining table', 1, 9, ['Teacup', 'Loaf', 'Teacup']],
      [15, 'Cane chair', 3, 18],
      [18, 'Dairy churn', 2, 2],
      [21, 'Striped kilim', 2, 0],
      [23, 'Fruit crate', 7, 4],
    ]),
    Studio: furnished([
      [0, 'Ceramic kiln', 1, 2],
      [2, 'Weaving loom', 6, 11],
      [3, 'Bolt display', 5, 0],
      [5, 'Tool rack', 1, 17],
      [6, 'Potter wheel', 1, 3],
      [9, 'Round pouffe', 4, 1],
      [11, 'Timber rack', 4, 3],
      [13, 'Carpenter bench', 1, 17, ['Scroll']],
      [16, 'Travel trunk', 2, 13],
      [18, 'Pigment mill', 8, 10],
      [20, 'Loom runner', 9, 10],
      [23, 'Floor lantern', 1, 3],
    ]),
    Loft: furnished([
      [0, 'Curtained bed', 4, 14],
      [1, 'Nightstand', 5, 10, ['Candle']],
      [3, 'Writing slope', 1, 11],
      [5, 'Linen press', 5, 17],
      [9, 'Cushion', 0, 18],
      [11, 'Indoor palm', 1, 9],
      [12, 'Reading chaise', 2, 13],
      [13, 'Game table', 8, 2],
      [14, 'Round rug', 5, 10],
      [17, 'Woven hamper', 4, 3],
      [22, 'Book trolley', 1, 2],
    ]),
    Veranda: furnished([
      [0, 'Mini greenhouse', 2, 9],
      [2, 'Rose arch', 0, 0],
      [3, 'Citrus tub', 3, 2],
      [5, 'Wall of herbs', 7, 4],
      [6, 'Garden swing', 5, 12],
      [9, 'Lily basin', 1, 11],
      [11, 'Indoor palm', 1, 3],
      [13, 'Stone bench', 4, 19],
      [15, 'Octagonal tea stand', 0, 9, ['Teacup', 'Cut roses']],
      [16, 'Round pouffe', 2, 3],
      [18, 'Mint trough', 1, 8],
      [22, 'Planter steps', 4, 1],
      [23, 'Paper lantern', 9, 2],
    ]),
    styles: structuredClone(
      Object.fromEntries(roomNames.slice(1).map((p) => [p, defaultStyles[p]]))
    ),
    ...structuredClone(defaultStyles.Home),
    exterior: 0,
  };
}
export function stationIn(farm, use) {
  for (const place of roomNames)
    for (const [key, cell] of entries(farm[place])) {
      const piece = findPiece(cell.item);
      if (piece && supports(designFor(piece.s), use)) return { place, i: +key, label: piece.shape };
    }
  return null;
}
export function bonusReady(farm, task) {
  return farm.stationDay[task.station] !== farm.day && stationIn(farm, task.station);
}
export function makeSupplies(next, taskName, perks) {
  const task = tasks.find((t) => t.name === taskName);
  if (!task) return [null, 'Choose a workshop task.'];
  if (!covers(next.materials, task.uses) || !covers(next.crops, task.food))
    return [null, 'Gather the supplies first.'];
  const extra = bonusReady(next, task);
  const added = 1 + bonus(perks?.workshopYield);
  transfer(next.materials, task.uses, -1);
  transfer(next.crops, task.food, -1);
  transfer(next.materials, task.makes);
  transfer(next.crops, task.produce);
  const item = Object.keys({ ...task.makes, ...task.produce })[0];
  if (extra) {
    gain(Object.hasOwn(task.makes, item) ? next.materials : next.crops, item, added);
    next.stationDay[task.station] = next.day;
  }
  gain(next.projects, task.name);
  return [
    next,
    'Made ' +
      describe({ ...task.makes, ...task.produce }) +
      '.' +
      (extra
        ? ' Extra ' + (added > 1 ? added + ' ' : '') + item + ' from the ' + extra.label + '.'
        : ''),
  ];
}

export function makePiece(next, name, turn = 0) {
  const variant = findPiece(name);
  if (!variant) return [null, 'Choose a furniture design.'];
  const { cost, shape } = designFor(variant.s);
  if (!covers(next.materials, cost))
    return [null, 'Missing ' + describe(difference(next.materials, cost)) + '.'];
  transfer(next.materials, cost, -1);
  next.packed.push({
    item: name,
    crafted: true,
    ...(Number.isInteger(turn) && turn > 0 && turn < 4 && designFor(variant.s).rotates
      ? { turn }
      : {}),
  });
  gain(next.projects, shape);
  return [next, shape + ' made. Select an empty indoor plot to unpack it.'];
}
export function roomAction(next, { place, i, type, name, value, slot, packed, turn }) {
  const room = next[place],
    cell = room[i];
  const done = (msg) => [next, msg],
    stop = (msg) => [null, msg];
  if (type === 'style') {
    const count = {
      wallpaper: finishes.length,
      floor: finishes.length,
      ground: floorings.length,
      wall: patterns.length,
      hang: wallPieces.length,
    };
    if (
      !Object.hasOwn(count, name) ||
      !Number.isInteger(value) ||
      value < 0 ||
      value >= count[name]
    )
      return stop('Choose a finish.');
    const target = place === 'Home' ? next : next.styles[place];
    if (name === 'hang') {
      if (!Number.isInteger(slot) || slot < 0 || slot >= 6) return stop('Choose a wall section.');
      target.hang[slot] = value;
    } else target[name] = value;
    return done('Finish applied.');
  }
  if (type === 'unpack') {
    if (cell || !Number.isInteger(packed) || !next.packed[packed])
      return stop('Choose an empty space.');
    room[i] = next.packed.splice(packed, 1)[0];
    return done('Furniture unpacked.');
  }
  if (type === 'put') {
    if (cell) return stop('Choose an empty room plot.');
    const piece = findPiece(name);
    if (!piece) return stop('Choose a piece from the catalogue.');
    const stored = next.packed.findIndex((p) => p.item === name);
    if (stored !== -1) room[i] = next.packed.splice(stored, 1)[0];
    else if (designFor(piece.s).free) room[i] = { item: name };
    else {
      const [ok, msg] = makePiece(next, name);
      if (!ok) return stop(msg);
      room[i] = next.packed.pop();
    }
    if (Number.isInteger(turn) && turn >= 0 && turn < 4 && designFor(piece.s).rotates)
      room[i].turn = turn;
    return done(piece.shape + ' placed.');
  }
  if (!cell) return stop('Choose a piece.');
  if (type === 'clear' || type === 'pack') {
    if (next.lastMeal?.place === place && next.lastMeal.i === i) {
      delete next.lastMeal.place;
      delete next.lastMeal.i;
    }
    next.packed.push(cell);
    delete room[i];
    return done('Stored with its decorations.');
  }
  const variant = findPiece(cell.item);
  if (!variant) return stop('Pack this item first.');
  const design = designFor(variant.s);
  if (type === 'refit') {
    const match = refit(design, slot, value);
    if (!match) return stop('Choose another fitting for this set.');
    const { newDesign, take, returning } = match;
    if (take && !(next.materials[take] > 0)) return stop('Bring 1 ' + take + '.');
    if ((cell.decor || []).slice(newDesign.slots).some(Boolean))
      return stop('Clear the extra surface decorations first.');
    if (take) gain(next.materials, take, -1);
    if (returning) gain(next.materials, returning);
    cell.item = pieceName(newDesign.s, variant.p, variant.f);
    if (cell.decor) cell.decor = cell.decor.slice(0, newDesign.slots);
    return done('Fitted ' + newDesign[slot].title + '.');
  }
  if (type === 'rotate') {
    if (!design.rotates) return stop('This piece has no side view.');
    cell.turn = ((cell.turn || 0) + 1) % 4;
    return done(['Facing forward.', 'Facing right.', 'Facing away.', 'Facing left.'][cell.turn]);
  }
  if (type === 'refinish') {
    const selected = findPiece(name);
    if (selected?.s !== variant.s) return stop('Choose a finish for this piece.');
    cell.item = name;
    return done('New fabric and trim.');
  }
  if (type === 'decorate') {
    if (
      !Number.isInteger(slot) ||
      slot < 0 ||
      slot >= design.slots ||
      (!ornaments.includes(name) && name !== '')
    )
      return stop('That surface has no space.');
    cell.decor = Array.from({ length: design.slots }, (_, n) =>
      n === slot ? name : cell.decor?.[n] || ''
    );
    return done(name ? name + ' placed on top.' : 'Surface cleared.');
  }
  if (type === 'switch' && supports(design, 'light')) {
    cell.off = !cell.off;
    return done(cell.off ? 'Light out.' : 'Light on.');
  }
  const use =
    slot === undefined || slot === 'main'
      ? design.use
      : design.main && ['main', 'left', 'right'].includes(slot)
        ? design[slot].use
        : null;
  if (type === 'trim' && ['fruit', 'petals', 'herb'].includes(use)) {
    const product = {
      fruit: design.model === 'dates' ? 'Date' : design.model === 'olive' ? 'Olives' : 'Orange',
      petals: 'Petals',
      herb: 'Mint',
    }[use];
    if (next.picked[product] === next.day) return stop('Already gathered today.');
    gain(Object.hasOwn(materialPrices, product) ? next.materials : next.crops, product);
    next.picked[product] = next.day;
    return done('Collected ' + product + '.');
  }
  return stop('Choose how to use this piece.');
}
