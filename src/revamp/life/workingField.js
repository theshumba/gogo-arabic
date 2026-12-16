import { tools, inks } from './pixels.js';
import { seedBank, sites } from './catalog.js';
import { growth, inspectBed, weather, season, flowers, livestock, ready } from './gardens.js';
import { details, coverage } from './farmArt.js';
import { paintFruitTree, pickFruit } from './groveArt.js';
import {
  softGround,
  flowerBorder,
  barn,
  beeHouse,
  glasshouse,
  harvestCrate,
} from './farmsteadArt.js';
import { seedHead } from './seedHeads.js';

const {
  ink,
  edge,
  oak,
  ochre,
  sand,
  rust,
  red,
  gold,
  cream,
  glint,
  stone,
  linen,
  shade,
  leaf,
  pine,
  green,
  lime,
  jade,
  sea,
  water,
  air,
} = inks;
const soil = ['#b26d3a', '#915432', '#703e31'];
function plotBed(t, g, asset, cell, state, phase, i) {
  const { r, dot, line, box } = t;
  const seed = seedBank[cell.crop];
  const level = Math.min(5, 2 + Math.floor((cell.age * 3) / seed.days));
  const ripe = ready(cell);
  t.shadow(4, 43, 40);
  box(3, 8, 42, 37, ochre, edge);
  r(5, 11, 38, 30, soil[cell.soil - 1] || oak);
  for (let k = 0; k < 2; k++) {
    const y = 18 + k * 15;
    r(5, y, 38, 7, shade);
    r(6, y, 36, 1, edge);
    for (let j = 0; j < 9; j++) {
      const u = 7 + j * 4;
      dot(u, y - 2, sand);
      if (cell.mulch) line(u, y - 3, u + 2, y - 1, linen);
    }
  }
  if (state.watered) {
    r(4, 41, 40, 3, jade);
    r(5, 42, 38, 1, sea);
    r(11, 42, 7, 1, air);
    r(29, 42, 3, 1, glint);
    r(22, 12, 3, 29, shade);
  }
  for (let x = 4; x < 44; x += 37) {
    r(x, 9, 3, 35, oak);
    r(x, 9, 1, 33, sand);
    for (const y of [10, 25, 40]) dot(x + 1, y, edge);
  }
  if (seed.orchard && level >= 4) paintFruitTree(t, cell.crop, phase, ripe ? 5 : 0, i);
  else for (const y of [24, 39]) for (const x of [15, 32]) seedHead(t, g, asset, seed, x, y, level);
  if (cell.pest) {
    box(29, 4, 13, 12, red);
    r(34, 6, 2, 4, cream);
    r(34, 12, 2, 2, cream);
  }
  if (cell.topsoil) {
    r(36, 36, 6, 3, pine);
    r(37, 36, 4, 1, lime);
  }
}
function pasture(t, rested) {
  const { oval, line, r, dot } = t;
  oval(24, 31, 18, 9, shade);
  if (rested) {
    for (const [x, y] of [
      [11, 34],
      [24, 25],
      [37, 34],
    ]) {
      t.box(x - 5, y - 10, 11, 13, ochre);
      r(x - 4, y - 8, 9, 6, gold);
      r(x - 2, y - 9, 2, 10, edge);
      r(x + 2, y - 9, 2, 10, edge);
    }
    return;
  }
  for (let n = 0; n < 25; n++) {
    const u = 8 + ((n * 13) % 32),
      v = 23 + Math.floor(n / 5) * 4 + (n % 3);
    for (let j = 0; j < 3; j++) {
      const d = u + (j - 1) * 4;
      const h = v - 6 - ((n + j * 3) % 5);
      line(u, v, d, h, pine);
      line(u + 1, v, d + 1, h, leaf);
      line(d, h, d - 1, h - 2, green);
      dot(d - 1, h - 2, lime);
      if (j === 2 && n % 3 === 1) {
        r(d - 1, h - 4, 2, 3, gold);
        dot(d - 1, h - 4, cream);
      }
    }
  }
}
function equipment(t, c, i, day) {
  const { r, line, box, oval, dot } = t;
  t.shadow(6, 41, 36);
  switch (c.item) {
    case 'Pasture grass':
      pasture(t, c.rested === day);
      break;
    case 'Irrigation':
      break;
    case 'Water trough':
      box(6, 26, 36, 14, oak);
      for (const x of [8, 35]) box(x, 25, 4, 18, edge);
      box(4, 21, 40, 13, sand);
      box(7, 23, 34, 8, jade);
      r(9, 24, 30, 6, sea);
      r(12, 25, 11, 1, air);
      r(18, 28, 14, 1, glint);
      box(18, 12, 5, 14, stone);
      box(18, 12, 11, 4, stone);
      r(25, 15, 3, 3, edge);
      r(26, 18, 1, 9, air);
      r(24, 26, 6, 1, water);
      break;
    case 'Rain barrel':
      box(11, 19, 26, 22, oak);
      for (let j = 14; j < 36; j += 4) r(j, 21, 2, 18, ochre);
      for (const y of [25, 36]) box(10, y, 28, 4, edge);
      oval(24, 19, 14, 6, edge);
      oval(24, 18, 13, 5, linen);
      oval(24, 19, 11, 4, jade);
      oval(24, 20, 10, 3, sea);
      r(17, 19, 8, 1, air);
      r(25, 21, 6, 1, glint);
      r(22, 30, 5, 4, ink);
      r(23, 30, 3, 3, gold);
      dot(24, 31, glint);
      break;
    case 'Shade net':
      for (const x of [6, 38]) box(x, 16, 4, 26, ochre);
      r(9, 31, 29, 10, shade);
      box(4, 12, 40, 15, jade);
      for (let k = 0; k < 7; k++) {
        line(5 + 5 * k, 13, 12 + 5 * k, 25, green);
        line(5 + 5 * k, 25, 12 + 5 * k, 13, pine);
      }
      r(7, 27, 34, 1, ink);
      r(9, 25, 30, 1, water);
      break;
    default:
      box(9, 19, 30, 23, oak);
      for (let y = 22; y < 42; y += 6) box(7, y, 34, 6, ochre);
      box(7, 14, 34, 12, sand);
      r(9, 16, 30, 8, edge);
      for (let n = 0; n < 22; n++) {
        const x = 10 + ((n * 5) % 27),
          y = 17 + ((n * 3) % 6);
        r(x, y, 3, 1, [ochre, sand, c.loaded ? green : oak][n % 3]);
      }
      if (c.item === 'Worm bed') {
        box(14, 27, 20, 11, c.loaded ? green : rust);
        for (let j = 0; j < 4; j++) r(18 + 3 * j, 30 + (j % 2), 3, 2, cream);
      } else {
        r(29, 9, 3, 17, edge);
        r(30, 10, 1, 11, sand);
        box(27, 8, 7, 5, oak);
        box(27, 21, 7, 7, stone);
      }
  }
}
function livestockPen(t, g, assets, cell, day) {
  const { box, r, dot, oval } = t;
  const [sheet, x, y, w, h] = sites[cell.item];
  oval(24, 36, 12, 3, shade);
  if (assets[sheet]) g.drawImage(assets[sheet], x, y, w, h, 24 - Math.floor(w / 2), 37 - h, w, h);
  const fed = !!cell.fed;
  if (fed || cell.brushed === day) {
    box(36, 28, 8, 11, oak);
    r(35, 30, 10, 2, ink);
    if (fed) {
      oval(39, 30, 4, 2, gold);
      dot(37, 29, cream);
    }
    if (cell.brushed === day) {
      r(39, 24, 2, 5, edge);
      box(37, 20, 6, 5, sand);
      t.gem(34, 18, cream);
    }
  }
  if (cell.output) harvestCrate(t, cell, livestock[cell.item], cell.output);
}
export function workingField(g, f, place, assets, editing, lens) {
  const t = tools(g),
    phase = season(f.day),
    sky = weather(f.day);
  return (cell, i) => {
    const state = growth(f, i, place);
    const id = cell?.item;
    softGround(t, place, phase, sky, i, !cell);
    if (!cell) {
      if (editing) {
        t.r(20, 26, 9, 1, cream);
        t.r(24, 22, 1, 9, cream);
      }
    } else if (cell.crop) plotBed(t, g, assets.crops, cell, state, phase, i);
    else if (id === 'Orchard') {
      paintFruitTree(t, cell.tree || 'Date', phase, cell.output || 0, i);
      if (cell.output) harvestCrate(t, cell, cell.tree || 'Date', cell.output);
    } else if (id === 'Hive') beeHouse(t, cell, state.nectar);
    else if (id === 'Greenhouse') glasshouse(t, cell.axis !== 'row', sky, cell.vent);
    else if (id === 'Shelter') barn(t, phase);
    else if (flowers[id]) flowerBorder(t, flowers[id], cell.gathered === f.day, sky, phase);
    else if (livestock[id]) livestockPen(t, g, assets, cell, f.day);
    else equipment(t, cell, i, f.day);
    if (state.row || state.column) channel(t, cell, state);
    if (cell?.crop) details(t, cell, { ...state, row: false, column: false });
    if (id === 'Orchard' && cell.trellis) trained(t, cell);
    if (id === 'Irrigation') sluice(t, cell.axis === 'column');
    if (editing && lens && lens !== 'Plots')
      coverage(t, cell, lens, inspectBed(f, place, i, lens, state));
    if (editing && cell && (ready(cell) || cell.output)) {
      t.box(36, 2, 10, 10, leaf);
      t.gem(41, 7, glint);
    }
  };
}
function trained(t, c) {
  const { box, r, oval, line } = t;
  for (const x of [8, 37]) {
    box(x, 20, 3, 21, oak);
    r(x, 21, 3, 2, sand);
  }
  for (const y of [25, 32]) r(9, y, 30, 1, y === 25 ? edge : sand);
  for (const x of [16, 31]) {
    line(23, 35, x, 26, pine);
    oval(x, 27, 5, 3, pine);
    oval(x - 1, 26, 4, 2, leaf);
    r(x - 2, 24, 3, 1, lime);
    if (c.output) pickFruit(t, c.tree || 'Date', x, 28);
  }
}
function channel(t, cell, state) {
  const { r, dot } = t;
  if (state.row) {
    for (const [y, h, c] of [
      [42, 5, edge],
      [42, 1, linen],
      [43, 3, jade],
      [44, 1, sea],
    ])
      r(0, y, 48, h, c);
    for (let j = 2; j < 47; j += 9) {
      r(j, 44, 4, 1, water);
      dot(j, 44, glint);
      dot(j + 4, 42, ochre);
    }
    // Paths turn north or south on a plot boundary, over the planks.
    for (const x of [0, 43]) {
      r(x, 41, 5, 7, edge);
      for (const y of [42, 44, 46]) r(x, y, 5, 1, sand);
    }
    if (cell?.crop) {
      r(22, 41, 5, 5, jade);
      r(23, 42, 3, 4, water);
      r(24, 42, 1, 2, glint);
    }
  }
  if (state.column) {
    for (const [x, w, c] of [
      [42, 6, edge],
      [42, 1, linen],
      [43, 4, jade],
      [44, 2, sea],
    ])
      r(x, 0, w, 52, c);
    for (let j = 2; j < 48; j += 12) {
      r(44, j, 1, 4, water);
      dot(44, j, glint);
      dot(42, j, ochre);
    }
    if (cell?.crop) {
      r(38, 37, 7, 5, jade);
      r(38, 38, 7, 3, water);
      r(39, 39, 4, 1, glint);
    }
    if (state.row) {
      r(42, 44, 4, 4, jade);
      r(42, 45, 4, 2, sea);
      r(44, 44, 2, 4, water);
    }
    // Slatted bridge on the east-west footpath.
    r(39, 44, 9, 7, edge);
    for (let x = 40; x < 48; x += 3) {
      r(x, 45, 2, 5, ochre);
      r(x, 45, 1, 4, sand);
    }
  }
}
function sluice(t, vertical) {
  const { r, line, box, oval, dot } = t;
  if (vertical) {
    for (const [y, h, w, c] of [
      [11, 12, 28, ink],
      [12, 10, 28, jade],
      [14, 6, 26, sea],
      [15, 2, 26, water],
    ]) {
      r(19, y, w, h, c);
    }
    r(26, 18, 12, 1, air);
    r(36, 15, 5, 1, glint);
    r(44, 10, 2, 14, water);
  }
  box(16, 21, 16, 24, edge);
  r(18, 21, 12, 23, jade);
  r(19, 22, 10, 22, sea);
  if (!vertical) {
    r(19, 42, 10, 4, jade);
    r(20, 42, 8, 3, water);
  }
  for (const x of [8, 31]) {
    box(x, 18, 9, 24, ochre);
    r(x + 2, 20, 2, 19, sand);
    r(x + 5, 20, 1, 20, oak);
    for (const y of [23, 34]) {
      r(x + 1, y, 7, 3, edge);
      dot(x + 3, y + 1, sand);
    }
  }
  for (let j = 0; j < 3; j++) {
    r(20, 34 + j * 4, 7 - j, 2, water);
    r(20, 34 + j * 4, 3, 1, glint);
  }
  r(18, 25, 12, 7, ink);
  r(18, 26, 12, 1, linen);
  oval(24, 29, 4, 4, edge);
  oval(24, 29, 3, 3, ochre);
  r(22, 28, 5, 1, cream);
  dot(24, 29, ink);
  box(13, 9, 22, 16, edge);
  box(14, 9, 20, 14, jade);
  if (vertical) {
    r(23, 11, 2, 9, cream);
    line(20, 16, 23, 19, glint);
    line(27, 16, 24, 19, glint);
  } else {
    r(17, 15, 14, 2, cream);
    line(27, 12, 30, 15, glint);
    line(27, 19, 30, 16, glint);
  }
}
