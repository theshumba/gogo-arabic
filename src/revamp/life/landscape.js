import { workingField } from './workingField.js';
import { rowFor, extraCrop } from './cropArt.js';
import { details, coverage } from './farmArt.js';
import { foodGroup } from './nursery.js';
import { tools, inks } from './pixels.js';
import { outdoors, seedBank, sites } from './catalog.js';
import { growth, inspectBed, season, flowers, livestock, ready, wildNodes } from './gardens.js';
import { lightLevels } from './interior.js';
const {
  ink,
  edge,
  oak,
  ochre,
  sand,
  cream,
  glint,
  gold,
  rust,
  red,
  night,
  grey,
  stone,
  limestone,
  leaf,
  pine,
  green,
  lime,
  jade,
  sea,
  water,
  air,
  shade,
} = inks;
const soilColours = ['#b96e42', '#985332', '#754436'];
const grass = ['#97bd60', '#81af55', '#b9ab5e', '#8da57c'];
const grassEdge = ['#6f9d43', '#6f903e', '#ac8d45', '#668477'];
const path = ['#e8bd7f', '#e9c18a', '#cfa56c', '#c7b59c'];
const paths = [sand, grass[0], limestone, sea];
const pollen = ['#ffefd0', '#ee6554', '#ed9c2b', '#9e80c5', '#fbf4bd', '#a2d342'];
const fruitColours = {
  'Pine nut': sand,
  Almond: cream,
  Hazelnut: oak,
  Walnut: edge,
  Date: oak,
  Fig: inks.violet,
  Apple: red,
  Pear: lime,
  Peach: inks.blush,
  Apricot: gold,
  Cherry: red,
  Plum: inks.plum,
  Pomegranate: rust,
  Orange: '#ef8a1f',
  Lemon: '#ffe953',
  Lime: lime,
  Quince: gold,
  Mulberry: night,
  Persimmon: rust,
  Grapefruit: inks.blush,
};
function raw(g, assets, id, cx, bottom) {
  const [name, x, y, w, h] = sites[id];
  if (assets[name]) g.drawImage(assets[name], x, y, w, h, Math.round(cx - w / 2), bottom - h, w, h);
}

function ground(t, i, w, h, grassTone, border, trail) {
  const { r, dot, gem, oval } = t;
  r(0, 0, w, h, grassTone);
  let seed = 234567 + i * 44791;
  const next = (max) => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return Math.floor((seed / 4294967296) * max);
  };
  if (w === 48) {
    for (let k = 0; k < 4; k++)
      oval(9 + next(27), 8 + next(28), 4 + next(6), 2 + next(4), k % 2 ? '#fffbb411' : '#3a61290e');
  }
  for (let k = 0; k < 32; k++) {
    const x = next(w - 4),
      y = 2 + next(h - 10);
    r(x, y, (k % 3) + 1, 1, k % 4 ? border : shade);
    dot(x + 1, y, w === 48 ? lime : cream);
    if (k % 13 === 0) {
      r(x, y - 2, 1, 4, leaf);
      dot(x + 1, y - 1, cream);
    }
    if (k === 31 && i % 2 === 1) {
      gem(x, y, cream);
      dot(x, y, gold);
    }
  }
  for (let x = 0; x < w; x++)
    r(x, h - 6 - Math.floor((Math.sin(x * 0.37) + 1) * 1.3), 1, 12, trail);
  for (let k = 0; k < 7; k++)
    r((7 * k + i) % w, h - 5 + (k % 4), 2 + (k % 4), 1, k % 2 ? cream : shade);
}

function fence(t, x, y, w) {
  const { r, box, dot } = t;
  r(x, y + 7, w, 2, shade);
  for (const v of [y + 1, y + 5]) {
    r(x, v, w, 3, edge);
    r(x, v, w, 1, sand);
    r(x, v + 1, w, 1, oak);
  }
  for (let u = x + 5; u < x + w - 1; u += 16) {
    box(u, y - 1, 4, 10, ochre);
    r(u + 1, y - 1, 2, 2, cream);
    dot(u + 1, y + 2, ink);
    dot(u + 1, y + 6, ink);
  }
}
// A single creek crosses the whole map. Draw every reach in world space
// and clip to the local plot so bends meet precisely at the path crossings.
function creek(t, i, phase) {
  const { r, box, dot, oval } = t;
  const col = i % 5,
    row = Math.floor(i / 5);
  const bank = (y) => Math.round(89 + y * 0.31 + Math.cos(y / 21) * 10) - col * 48;
  const depth = phase === 1 ? 6 : phase === 3 ? 8 : 10;
  for (let j = 0; j < 52; j++) {
    const y = row * 52 + j,
      x = bank(y);
    r(x - depth - 4, j, depth * 2 + 9, 1, pine);
    r(x - depth - 3, j, depth * 2 + 7, 1, ochre);
    r(x - depth - 2, j, depth * 2 + 5, 1, cream);
    r(x - depth - 1, j, depth * 2 + 3, 1, jade);
    r(x - depth, j, depth * 2 + 1, 1, sea);
    r(x - depth + 3, j, depth * 2 - 6, 1, water);
    if (y % 9 === 0) r(x - 3 + (y % 7), j, 6, 1, glint);
    if (y % 11 === 0) dot(x - depth + 1, j, air);
  }
  for (let k = 0; k < 5; k++) {
    const y = 6 + ((k * 19 + row * 7) % 35);
    const x = bank(row * 52 + y) + (k % 2 === 0 ? -1 : 1) * (depth + 5);
    oval(x, y, 2 + (k % 3), 2, pine);
    oval(x, y - 1, 2 + (k % 3), 2, k % 3 === 0 ? stone : leaf);
    r(x - 1, y - 2, 3, 1, k % 3 === 0 ? limestone : lime);
  }
  const mid = bank(row * 52 + 47);
  r(mid - 19, 41, 38, 10, edge);
  r(mid - 19, 51, 38, 1, ink);
  for (let j = -18; j < 18; j += 4) {
    r(mid + j, 42, 3, 8, ochre);
    r(mid + j, 42, 1, 8, sand);
    dot(mid + j + 1, 43, oak);
    dot(mid + j + 1, 48, oak);
  }
  for (const x of [mid - 19, mid + 16]) box(x, 38, 4, 6, oak);
}
function hillside(t, i, day, place) {
  const phase = season(day);
  const { r, dot, oval, sprig, gem } = t;
  const grassTone =
    place === 'Wilds' ? [leaf, leaf, grassEdge[2], grassEdge[3]][phase] : grass[phase];
  ground(t, i, 48, 52, grassTone, grassEdge[phase], path[phase]);
  if (i < 5 && ['Pasture', 'Orchards'].includes(place)) fence(t, 0, 1, 48);
  if (place === 'Pasture') {
    for (let j = 0; j < 9; j++) {
      const x = 4 + ((i * 13 + j * 17) % 40),
        y = 14 + ((j * 7 + 5 * i) % 28);
      r(x, y, 3, 1, green);
      r(x + 1, y - 1, 1, 2, leaf);
      dot(x + 2, y - 1, lime);
      if (j === 4) dot(x, y - 2, cream);
    }
  }
  if (place === 'Apiary') {
    for (let j = 0; j < 3; j++) {
      const x = 3 + ((i * 7 + j * 23) % 43),
        y = 4 + ((j * 3 + i * 2) % 36);
      gem(x, y, cream);
      dot(x, y, gold);
    }
  }
  if (place === 'Wilds') {
    for (let k = 0; k < 7; k++) {
      const x = 8 + ((k * 31 + i * 13) % 33),
        y = 9 + ((i * 11 + k * 17) % 33);
      oval(x, y, 6 + (k % 4), 4, grassEdge[phase]);
      if (k % 3 === 0) sprig(x, y + 4, 3);
    }
    creek(t, i, phase);
    if (i < 5 || i % 5 === 0 || i % 5 === 4) {
      for (let j = 0; j < 6; j++) {
        const x = i < 5 ? j * 9 : i % 5 === 0 ? 3 : 45,
          y = i < 5 ? 2 : 5 + j * 7;
        const size = 5 + ((i + j) % 4);
        oval(x, y + 2, size, size, pine);
        oval(x, y - 1, size - 1, size - 1, leaf);
        oval(x - 1, y - 2, size - 3, size - 3, phase === 2 ? ochre : green);
        r(x - 3, y - 4, 4, 1, lime);
        dot(x + 2, y - 3, leaf);
      }
    }
  }
}
function tree(t, name, i, seasonIndex, fruiting) {
  name = foodGroup(name);
  const { r, line, box, oval, gem, dot, shadow } = t;
  shadow(11, 40, 26, 3);
  box(21, 23, 6, 19, oak);
  r(22, 28, 2, 11, ochre);
  for (let j = 0; j < 2; j++) for (const x of [12, 36]) line(23 + j, 34, x, 23, edge);
  if (name === 'Date') {
    for (let i = -3; i <= 3; i++)
      for (let a = 0; a < 14; a++) {
        const x = 24 + i * a * 0.47,
          y = 17 - a * 0.8 + a * a * 0.07 + Math.abs(i) * (a - 7) * 0.23;
        r(x - 1, y, 3, 5, pine);
        r(x - 1, y - 1, 3, 4, leaf);
        r(x, y - 1, 2, 2, green);
        dot(x, y - 1, lime);
      }
    if (fruiting)
      for (const x of [15, 28])
        for (let j = 0; j < 4; j++) {
          gem(x + (j % 2) * 2, 21 + j * 2, edge);
          dot(x + (j % 2) * 2, 20 + j * 2, sand);
        }
    return;
  }
  const shadeLeaf = [pine, jade, leaf, inks.jade][seasonIndex];
  const middle = [leaf, leaf, ochre, inks.leaf][seasonIndex],
    lightLeaf = [green, green, gold, inks.green][seasonIndex];
  const shapes = [
    [
      [24, 23, 15],
      [15, 21, 9],
      [33, 22, 9],
      [23, 15, 11],
    ],
    [
      [24, 25, 14],
      [16, 19, 8],
      [31, 18, 9],
      [24, 10, 8],
    ],
    [
      [22, 20, 15],
      [12, 24, 8],
      [32, 20, 10],
      [19, 14, 10],
    ],
  ];
  const clusters = shapes[Array.from(name).reduce((k, a) => k + a.charCodeAt(0), i) % 3];
  for (const [x, y, w] of clusters) oval(x, y, w, w, pine);
  for (const [x, y, w] of clusters) {
    oval(x, y, w - 1, w - 1, shadeLeaf);
    oval(x - 1, y - 2, w - 2, w - 2, middle);
    oval(x - 2, y - 3, w - 4, w - 4, lightLeaf);
    r(x - 4, y - w + 3, 6, 1, lime);
    for (let k = 0; k < 8; k += 2) dot(x + k - w / 2, y + 1 - (k % 3), leaf);
  }
  const points = [
    [14, 19],
    [22, 11],
    [33, 16],
    [19, 27],
    [30, 28],
    [24, 21],
  ];
  for (const [x, y] of points) {
    if (fruiting) {
      oval(x, y, 2, 2, edge);
      gem(x, y, fruitColours[name] || rust);
      dot(x - 1, y - 1, cream);
      dot(x, y - 3, leaf);
    } else if (seasonIndex === 0) {
      gem(x, y, cream);
      dot(x, y, gold);
    }
  }
}
function building(t, name, i, cell) {
  const { r, dot, box, line, oval, gem, shadow, sprig } = t;
  shadow(7, 40, 33);
  switch (name) {
    case 'Irrigation':
      box(0, 22, 48, 14, jade);
      r(1, 24, 46, 9, sea);
      for (let x = 2; x < 45; x += 8) r(x, 25 + (x % 4), 5, 1, air);
      for (const x of [5, 38]) box(x, 17, 5, 23, ochre);
      box(17, 19, 14, 3, oak);
      box(22, 14, 4, 15, edge);
      oval(24, 17, 5, 4, oak);
      gem(24, 17, gold);
      break;
    case 'Greenhouse':
      box(6, 20, 36, 23, jade);
      for (let x = 8; x < 40; x += 8) {
        r(x, 22, 6, 18, water);
        line(x, 29, x + 5, 24, glint);
        sprig(x + 3, 40, 4);
      }
      for (let j = 0; j < 13; j++) r(4 + j, 21 - j, 40 - 2 * j, 1, j % 4 ? air : jade);
      box(18, 26, 12, 17, pine);
      box(20, 28, 8, 10, water);
      r(24, 30, 1, 8, jade);
      break;
    case 'Hive':
      box(12, 19, 24, 23, ochre);
      for (let j = 1; j <= 4; j++) box(10, 11 + j * 5, 28, 6, sand);
      box(8, 13, 32, 6, ochre);
      r(11, 14, 26, 2, gold);
      r(20, 36, 9, 3, edge);
      for (let j = 0; j < 4; j++) {
        const x = 8 + j * 9;
        gem(x, 8 + (j % 2) * 4, cream);
        r(x - 1, 9 + (j % 2) * 4, 3, 1, gold);
        dot(x, 9 + (j % 2) * 4, ink);
      }
      break;
    case 'Rain barrel':
      box(13, 20, 22, 22, sand);
      for (let x = 15; x < 34; x += 4) r(x, 21, 2, 19, ochre);
      for (const y of [25, 35]) box(12, y, 24, 4, edge);
      oval(24, 20, 12, 5, edge);
      oval(24, 20, 11, 4, cream);
      oval(24, 20, 9, 3, sea);
      r(17, 19, 7, 1, air);
      break;
    case 'Shelter':
      box(6, 20, 36, 20, oak);
      box(13, 25, 22, 15, edge);
      r(15, 26, 18, 13, night);
      for (let j = 0; j < 11; j++) r(4 + j, 22 - j, 40 - 2 * j, 1, j % 3 ? ochre : edge);
      for (let j = 0; j < 8; j++) r(15 + 2 * j, 37 - (j % 2), 2, 3, gold);
      break;
    case 'Water trough':
      box(7, 29, 34, 12, oak);
      box(5, 23, 38, 12, sand);
      box(8, 25, 32, 7, sea);
      r(11, 27, 11, 1, air);
      r(30, 30, 7, 1, air);
      box(21, 15, 4, 10, grey);
      box(21, 15, 9, 3, stone);
      r(28, 18, 1, 8, air);
      break;
    case 'Pasture grass':
      for (let k = 0; k < 16; k++)
        sprig(9 + ((i * 3 + k * 19) % 30), 20 + ((i * 7 + k * k * 5) % 21), 4 + (k % 4));
      break;
    case 'Shade net':
      for (const x of [7, 37]) box(x, 16, 4, 25, oak);
      box(5, 14, 38, 12, jade);
      for (let k = 0; k < 7; k++) line(7 + k * 5, 15, 12 + k * 5, 24, green);
      r(8, 29, 31, 11, shade);
      break;
    default:
      box(10, 20, 28, 22, oak);
      for (let k = 0; k < 4; k++) box(9, 20 + k * 5, 30, 6, sand);
      r(11, 17, 26, 6, edge);
      for (let u = 12; u < 37; u += 3) r(u, 18 + (u % 3), 2, 2, name === 'Worm bed' ? rust : leaf);
      if (cell.loaded) r(12, 16, 24, 3, green);
  }
}
function wild(t, name, i, day, taken) {
  const { r, oval, line, box, sprig, gem, dot, shadow } = t;
  shadow(9, 40, 30);
  if (name === 'Fruit thicket') {
    for (let k = 0; k < 3; k++) {
      const x = 14 + 10 * k,
        y = 29 - (k % 2) * 10;
      oval(x, y, 11, 10, pine);
      oval(x, y - 2, 10, 8, leaf);
      oval(x - 2, y - 5, 6, 4, green);
      if (!taken)
        for (let j = 0; j < 4; j++) {
          const u = x - 6 + 4 * j,
            v = y + 3 - ((j * 7) % 10);
          gem(u, v, [gold, rust, red, oak][season(day)]);
          dot(u, v - 1, cream);
        }
    }
    return;
  }
  if (['Nut tree', 'Hill orchard'].includes(name)) {
    const kinds =
      name === 'Nut tree'
        ? ['Pine nut', 'Almond', 'Hazelnut', 'Walnut']
        : ['Mulberry', 'Fig', 'Quince', 'Lemon'];
    tree(t, kinds[season(day)], i, season(day), !taken);
    return;
  }
  if (name === 'Fallen branch' || name === 'Pine resin') {
    if (name === 'Pine resin') {
      box(21, 12, 6, 30, oak);
      for (let j = 0; j < 20; j++)
        r(24 - j * 0.7, 8 + j, 2 + j * 1.4, 1, j % 6 === 0 ? pine : leaf);
      for (let j = 0; j < 15; j++) {
        const width = 1 + j;
        r(24 - width, 14 + j, 2 * width + 1, 1, j % 7 === 0 ? pine : j % 4 === 0 ? green : leaf);
        dot(24 - width + 3, 14 + j, lime);
      }
      if (!taken) gem(25, 32, gold);
    } else {
      for (let j = 0; j < (taken ? 1 : 4); j++) {
        const y = 40 - j * 5;
        for (let k = 0; k < 4; k++) line(10, y - k, 36, y - 7 - k, [edge, oak, ochre, edge][k]);
        line(22, y - 6, 18, y - 10, edge);
      }
    }
  } else if (['Clay hollow', 'Stone shelf', 'Sand bar'].includes(name)) {
    const top = name === 'Sand bar' ? cream : name === 'Clay hollow' ? rust : limestone;
    for (let j = 0; j < (taken ? 2 : 6); j++) {
      const x = 12 + ((j * 11) % 25),
        y = 38 - 4 * j;
      oval(x, y, 7, 5, edge);
      oval(x, y - 1, 6, 4, top);
      r(x - 3, y - 3, 5, 1, cream);
    }
  } else {
    if (name === 'Cress stream' || name === 'Reed bank') {
      oval(24, 26, 17, 14, jade);
      oval(24, 25, 16, 13, sea);
      oval(24, 25, 14, 11, water);
      for (let j = 0; j < 4; j++) r(13 + ((j * 7) % 16), 18 + j * 4, 7, 1, air);
    }
    for (let j = 0; j < (taken ? 4 : 12); j++) {
      const x =
          name === 'Palm fibres'
            ? 26 + (j % 4) * 4
            : name === 'Hedgerow'
              ? 6 + (j % 6) * 2
              : 10 + ((j * 17 + 2 * i) % 28),
        y = 23 + ((j * 7 + i) % 18);
      const long = name === 'Reed bank' || name === 'Palm fibres';
      sprig(x, y, long ? 8 : 5);
      if (long) {
        r(x, y - 14, 1, 13, leaf);
        r(x - 1, y - 17, 3, 5, gold);
      }
      if (name === 'Flower bank' || name === 'Hedgerow') {
        gem(x, y - 7, name === 'Flower bank' ? cream : red);
        dot(x, y - 7, gold);
      }
    }
  }
}
export function landscape(
  g,
  f,
  place,
  assets,
  editing,
  { lens, classic = false, previous = false } = {}
) {
  if (outdoors(place) && place !== 'Wilds' && !classic && !previous)
    return workingField(g, f, place, assets, editing, lens);
  const t = tools(g);
  function plot(c, i, w, h) {
    const { r, box, dot, gem, sprig, shadow } = t;
    if (!outdoors(place)) {
      const tone = paths[f.exterior] || sand;
      ground(t, i, w, h, tone, shade, limestone);
      if (f.exterior === 2 || f.exterior === 3)
        for (let y = 0; y < h - 10; y += 12) {
          r(0, y, w, 1, shade);
          for (let x = y % 24; x < w; x += 24) r(x, y, 1, 12, shade);
        }
      r(0, h - 16, w, 15, ochre);
      r(0, h - 14, w, 12, limestone);
      for (let j = 0; j < 6; j++) {
        r(j * 16, h - 14, 1, 12, stone);
        r(j * 16 + 2, h - 13, 14, 1, cream);
      }
      for (const x of [0, w - 2]) r(x, 0, 2, h - 16, shade);
      if (c && sites[c.item]) {
        const sw = sites[c.item][3];
        shadow((w - sw) / 2, h - 17, sw);
        raw(g, assets, c.item, w / 2, h - 16);
      } else {
        for (let j = 0; j < 4; j++) {
          const x = 16 + j * 18,
            y = 39 + (j % 2) * 9;
          sprig(x, y, 5);
          gem(x, y - 8, cream);
          dot(x, y - 8, gold);
        }
      }
      return;
    }
    hillside(t, i, f.day, place);
    const state = place !== 'Wilds' ? growth(f, i, place) : null;
    function overlay() {
      if (!state || classic) return;
      details(t, c, state);
      if (editing && lens && lens !== 'Plots')
        coverage(t, c, lens, inspectBed(f, place, i, lens, state));
    }
    if (!c) {
      if (place === 'Wilds') return;
      if (place === 'Garden') {
        r(4, 10, 40, 32, soilColours[0]);
        for (let k = 0; k < 4; k++) r(6, 14 + 7 * k, 36, 2, shade);
      }
      if (editing) {
        r(20, 26, 9, 1, cream);
        r(24, 22, 1, 9, cream);
      }
      overlay();
      return;
    }
    if (c.crop) {
      box(3, 8, 42, 37, soilColours[c.soil - 1] || oak, edge);
      for (let j = 0; j < 4; j++) {
        r(5, 13 + j * 8, 38, 3, shade);
        for (let k = 0; k < 6; k++) dot(8 + k * 6, 12 + j * 8, sand);
      }
      const seed = seedBank[c.crop],
        stage = Math.min(5, 2 + Math.floor((c.age * 3) / seed.days));
      if (state?.watered) {
        r(4, 42, 40, 2, sea);
        r(11, 42, 7, 1, air);
      }
      const row = rowFor(seed);
      if (seed.orchard && stage > 3) tree(t, c.crop, i, season(f.day), ready(c));
      else
        for (const y of [10, 25])
          for (const x of [8, 24]) {
            if (assets.crops && row != null)
              g.drawImage(assets.crops, stage * 16, row * 32, 16, 16, x, y, 16, 16);
            else if (classic) sprig(x + 8, y + 15, 5);
            else extraCrop(t, seed, x + 8, y + 15, stage);
          }
      if (c.pest) {
        box(29, 4, 12, 11, red);
        r(34, 6, 2, 4, cream);
        dot(35, 12, cream);
      }
    } else if (wildNodes[c.item]) wild(t, c.item, i, f.day, c.gathered === f.day);
    else if (c.item === 'Orchard') tree(t, c.tree || 'Date', i, season(f.day), Boolean(c.output));
    else if (flowers[c.item]) {
      const colour = pollen[Object.keys(flowers).indexOf(c.item)];
      for (let j = 0; j < 16; j++) {
        const x = 8 + ((j * j + 3 * j + 9 * i) % 32),
          y = 14 + ((17 * j + i) % 23);
        sprig(x, y + 5, 4);
        if (c.gathered !== f.day || j % 3 === 1) {
          gem(x, y, colour);
          dot(x, y, gold);
        }
      }
    } else if (livestock[c.item]) {
      shadow(14, 36, 20);
      raw(g, assets, c.item, 24, 37);
      if (c.fed || c.brushed === f.day) {
        gem(12, 13, gold);
        dot(12, 13, cream);
      }
    } else building(t, c.item, i, c);
    overlay();
    if (editing && (ready(c) || c.output || (wildNodes[c.item] && c.gathered !== f.day))) {
      box(32, 4, 11, 11, leaf);
      gem(37, 9, glint);
    }
  }
  return plot;
}
export function tint(g, clock) {
  const sky = lightLevels[clock];
  if (sky.haze) {
    g.fillStyle = sky.haze;
    g.fillRect(0, 0, g.canvas.width, g.canvas.height);
  }
}
