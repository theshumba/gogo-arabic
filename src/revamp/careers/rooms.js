// Native 16 px cast, 48 px work surfaces, 8 px props. No object stretches
// between the sign and the playable desk.
import { exhibitions, pinLevel } from './exhibitions.js';
import { inks, tools, ornament, swatch } from '../life/pixels.js';
import { designByShape, pieceName } from '../life/furnishings.js';
import { drawPiece } from '../life/fittings.js';
import { frameRect } from '../shell/looks.js';

const {
  ink,
  shade,
  oak,
  edge,
  ochre,
  sand,
  cream,
  limestone,
  stone,
  rust,
  red,
  leaf,
  green,
  pine,
  jade,
  sea,
  water,
  air,
  glint,
  gold,
  ray,
  linen,
} = inks;
export const sceneSize = [192, 112];
const accents = [rust, leaf, oak, jade, sea, red];
const trims = [3, 8, 2, 11, 10, 1];
const counters = [
  'Kitchen island',
  'Trestle table',
  'Carpenter bench',
  'Desk',
  'Packing table',
  'Dining table',
];
const utensils = [
  ['Loaf', 'Honey jar', 'Date plate'],
  ['Water jug', 'Leaf pot', 'Cut roses'],
  ['Thread', 'Cloth roll', 'Spice box'],
  ['Scroll', 'Ink pot', 'Book'],
  ['Letter', 'Shell', 'Pebble tray'],
  ['Book', 'Ink pot', 'Letter'],
];
const props = [
  'Pantry rack',
  'Grain hopper',
  'Clay oven',
  'Tea table',
  'Fruit crate',
  'Dining table',
  'Honey spinner',
  'Seed drawers',
  'Lily basin',
  'Citrus tub',
  'Water barrel',
  'Reed divider',
  'Peg rail',
  'Map cabinet',
  'Timber rack',
  'Ceramic kiln',
  'Spinning wheel',
  'Bolt display',
  'Tool rack',
  'Basket of yarn',
  'Tile bench',
  'Scroll shelves',
  'Bookcase',
  'Book trolley',
  'Writing slope',
  'Bookcase',
  'Map cabinet',
  'Wall of herbs',
  'Map cabinet',
  'Peg rail',
  'Carpenter bench',
  'Basket tower',
  'Indoor palm',
  'Scroll shelves',
  'Tool rack',
  'Seed drawers',
  'Travel trunk',
  'Wardrobe',
  'Floor lantern',
  'Scroll shelves',
  'Bookcase',
  'Packing table',
];
const backStock = [
  'Pantry rack',
  'Fruit crate',
  'Plate rack',
  'Water cooler',
  'Basket tower',
  'Kitchen island',
  'Rose arch',
  'Woven hamper',
  'Indoor palm',
  'Basket tower',
  'Water cooler',
  'Water barrel',
  'Grain hopper',
  'Indoor palm',
  'Tool rack',
  'Glazed china case',
  'Bolt display',
  'Weaving loom',
  'Reed divider',
  'Corner hutch',
  'Carpenter bench',
  'Desk',
  'Letter desk',
  'Shelves',
  'Book trolley',
  'Desk',
  'Recipe drawers',
  'Pigment mill',
  'Floor lantern',
  'Peg rail',
  'Timber rack',
  'Travel trunk',
  'Scroll shelves',
  'Book trolley',
  'Map cabinet',
  'Packing table',
  'Basket tower',
  'Paper screen',
  'Woven hamper',
  'Desk',
  'Scroll shelves',
  'Seed drawers',
];
function furniture(g, name, x, y, pattern, finish, decor) {
  const design = designByShape[name];
  if (!design) return;
  g.save();
  g.translate(x, y);
  drawPiece(g, { item: pieceName(design.s, pattern % 10, finish % 20), decor });
  g.restore();
}
function palm(t, x, y, s = 1) {
  const { r, line, dot } = t;
  line(x, y, x + 2, y - 18 * s, edge);
  line(x + 1, y, x + 3, y - 18 * s, oak);
  for (let a = -3; a <= 3; a++)
    for (let j = 0; j < 10 * s; j++) {
      const u = x + 2 + a * j * 0.43,
        v = y - 18 * s - 7 * Math.sin((j * 0.22) / s) + (j * j * 0.09) / s + Math.abs(a) * 0.7;
      r(u, v, 3, 4, pine);
      r(u, v, 3, 2, leaf);
      dot(u, v, green);
    }
}
function daylight(t, x, y, w, h, garden = false) {
  const { r, oval, dot } = t;
  r(x, y, w, h, air);
  r(x, y + h - 17, w, 16, water);
  oval(x + Math.floor(w * 0.7), y + 11, 6, 6, cream);
  for (let n = 0; n < 6; n++) {
    const u = x + 5 + ((13 * n) % (w - 14)),
      v = y + 3 + ((n * 7) % 12);
    r(u, v, 9, 1, glint);
    r(u + 1, v - 1, 4, 1, glint);
  }
  if (garden) {
    for (let k = 0; k < 6; k++) {
      const u = x + 12 + k * 17;
      oval(u, y + h - 9, 11, 9, pine);
      oval(u, y + h - 11, 10, 9, leaf);
      oval(u - 3, y + h - 13, 7, 6, green);
      for (const d of [-3, 4]) dot(u + d, y + h - 13 + d, gold);
    }
  } else
    for (let k = 0; k < 7; k++) {
      const u = x + 2 + k * Math.floor((w - 3) / 7),
        v = y + h - 9 - ((k * 9) % 12);
      r(u, v, Math.floor((w - 3) / 7), y + h - v, k % 2 ? sand : linen);
      r(u, v, Math.floor((w - 3) / 7), 2, ochre);
      for (let j = 0; j < 2; j++) r(u + 2 + j * 4, v + 5, 2, 4, oak);
    }
}
function harbour(t, tick) {
  const { r, dot, oval, line, box } = t;
  r(0, 0, 192, 19, air);
  r(0, 19, 192, 8, water);
  oval(128, 16, 9, 9, cream);
  for (let k = 0; k < 18; k++) {
    const x = k * 11,
      y = 22 - ((k * 13) % 9);
    r(x, y, 12, 12, k % 2 ? stone : limestone);
    r(x, y, 11, 2, ochre);
    r(x + 3, y + 4, 2, 4, edge);
    if (k % 8 === 1) {
      r(x + 3, y - 6, 5, 10, stone);
      r(x + 2, y - 5, 7, 1, sand);
    }
  }
  r(0, 26, 192, 36, jade);
  r(0, 27, 192, 24, sea);
  r(0, 27, 192, 6, water);
  for (let j = 0; j < 66; j++) {
    const x = (j * 41 + Math.floor(tick / 3)) % 194,
      y = 27 + ((j * 23) % 26);
    r(x, y, 2 + (j % 6), 1, j % 5 ? water : glint);
    dot(x + 7, y - 1, sea);
  }
  for (const [cx, cy] of [
    [62, 40],
    [145, 35],
  ]) {
    const y = cy + Math.round(Math.sin(tick / 8 + cx));
    for (let j = 0; j < 5; j++) r(cx - 13 + j, y + j, 26 - 2 * j, 1, j === 1 ? sand : edge);
    r(cx, y - 23, 1, 24, edge);
    for (let j = 0; j < 18; j++)
      r(cx + 1, y - 20 + j, 1 + Math.floor(j / 2), 1, j % 6 === 0 ? linen : glint);
    for (let j = 0; j < 11; j++) r(cx - 1 - j, y - 13 + j, j + 1, 1, sand);
    r(cx + 1, y - 23, 7, 3, rust);
  }
  for (let x = 0; x < 192; x += 48) {
    box(x + 2, 40, 5, 22, oak);
    line(x + 5, 43, x + 26, 48, edge);
    line(x + 26, 48, x + 53, 43, edge);
  }
}
function room(t, district, tick) {
  const { r, box, tile, oval, gem, line, dot } = t;
  const accent = accents[district],
    yard = district === 1;
  const colour = [sand, limestone, ochre, linen, jade, stone][district];
  r(0, 0, 192, 112, colour);
  if (district === 4) harbour(t, tick);
  else {
    for (let j = 0; j < 7; j++)
      for (let x = -12 + (j % 2) * 8; x < 192; x += 16) {
        if ((j + x) % 3 === 0) r(x, j * 8, 16, 8, shade);
        r(x, j * 8, 15, 1, linen);
        r(x + 15, j * 8, 1, 8, shade);
      }
    if (yard) {
      daylight(t, 36, 4, 120, 48, true);
      palm(t, 55, 47);
      palm(t, 140, 46);
      r(0, 42, 192, 14, oak);
      r(0, 43, 192, 10, sand);
      r(0, 47, 192, 1, edge);
    } else if (district === 2) {
      for (let x = 1; x < 192; x += 16) {
        r(x, 0, 12, 50, shade);
        r(x + 3, 5, 1, 40, shade);
      }
      for (const x of [65, 105]) {
        box(x, 9, 25, 30, edge);
        r(x + 2, 11, 21, 24, air);
        r(x + 2, 28, 21, 7, water);
        r(x + 12, 10, 2, 27, oak);
        r(x + 2, 23, 22, 2, edge);
        box(x - 3, 36, 31, 5, ochre);
      }
    } else {
      const x = 58,
        w = 76;
      oval(96, 29, 40, 26, edge);
      oval(96, 29, 38, 23, oak);
      r(x - 2, 29, w + 4, 18, edge);
      r(x, 29, w, 16, sand);
      daylight(t, x + 5, 18, w - 10, 24);
      oval(96, 19, 28, 10, air);
      oval(99, 16, 5, 5, cream);
      r(75, 21, 11, 1, glint);
      for (const u of [x + 6, x + w - 9]) box(u, 17, 5, 28, oak);
      r(96, 11, 2, 33, edge);
      r(x + 6, 25, w - 12, 2, edge);
      box(x - 1, 41, w + 2, 6, sand);
    }
    box(0, 49, 192, 8, oak);
    tile(1, 50, 190, 5, 1 + district, accent, sand);
  }
  if (district === 0 || yard) {
    for (let j = 0; j < 16; j++) {
      const x = 12 * j;
      r(x, 0, 12, 11, j % 2 ? cream : accent);
      oval(x + 6, 10, 6, 4, edge);
      oval(x + 6, 9, 5, 4, j % 2 ? cream : accent);
      r(x + 1, 0, 2, 7, shade);
    }
  } else if (district !== 4) {
    box(0, 0, 192, 7, oak);
    r(0, 1, 192, 1, sand);
    for (let x = 5; x < 191; x += 12) gem(x, 4, gold);
  }
  for (const x of [2, 40, 148, 186]) {
    if (district === 4 && x > 5 && x < 184) continue;
    box(x - 1, 0, 6, 58, edge);
    r(x + 1, 8, 2, 47, ochre);
    box(x - 2, 49, 8, 9, sand);
    box(x - 3, 8, 10, 5, sand);
  }
  for (const x of [49, 142]) {
    if (district === 4) continue;
    r(x, 0, 1, 19, ink);
    box(x - 4, 15, 9, 4, oak);
    box(x - 3, 18, 7, 9, gold);
    r(x - 1, 19, 3, 7, cream);
    dot(x, 21, glint);
    box(x - 4, 26, 9, 3, oak);
    t.aureole(x, 22, 12);
  }
  for (let y = 57; y < 112; y += 11) {
    const boards = [2, 3, 4].includes(district),
      width = boards ? 38 : 16;
    for (let x = -(y % 2) * Math.floor(width / 2); x < 192; x += width) {
      r(x, y, width, 11, boards ? edge : stone);
      r(x, y, width - 1, 10, boards ? oak : yard ? sand : limestone);
      r(x, y, width - 1, 1, boards ? ochre : linen);
      if (boards) {
        r(x + 5, y + 4, 12, 1, shade);
        r(x + 20, y + 7, 6, 1, shade);
        dot(x + 2, y + 2, sand);
      } else {
        r(x + 1, y + 1, 1, 8, linen);
        r(x + 13, y + 8, 2, 1, stone);
      }
    }
  }
  if (!yard && district !== 4) {
    for (let j = 0; j < 34; j++) {
      const x = 68 + Math.round(j * 0.6);
      r(x, 57 + j, 28, 1, ray);
      r(x + 30, 57 + j, 22, 1, ray);
    }
  }
  for (let x = 58; x < 135; x += 4) r(x, 69, 2, 38, cream);
  box(56, 71, 80, 34, edge);
  tile(58, 73, 76, 30, district + 1, accent, linen);
  box(62, 77, 68, 22, accent, cream);
  for (let k = 0; k < 10; k++) {
    line(76 + k, 87 + k, 87 + k, 76 + (k % 2), k % 3 ? shade : ochre);
    gem(65 + k * 7, 94, cream);
  }
}
function honours(t, b, x, y) {
  const { box, r, oval, gem } = t;
  box(x - 15, y, 30, 5, oak);
  for (let i = 0; i < 3; i++) {
    const u = x - 9 + 9 * i;
    if (!b.ratings[i]) {
      r(u, y + 2, 1, 1, gold);
      continue;
    }
    r(u - 2, y + 4, 5, 11, [rust, sea, jade][i]);
    oval(u, y + 7, 4, 4, ink);
    oval(u, y + 7, 3, 3, [ink, ochre, limestone, gold][b.ratings[i]]);
    gem(u, y + 6, glint);
  }
}

export function drawRoom(g, job, book, people, row, tick = 0, completed = 0) {
  const t = tools(g);
  const d = job.district,
    focus = book.focus,
    id = job.index;
  const finish = (trims[d] + focus * 4) % 20;
  const colour = swatch(finish);
  g.imageSmoothingEnabled = false;
  room(t, d, tick);
  // Awards change the working room at two, four and seven contributors.
  if (completed >= 2) {
    for (let k = 0; k <= 108; k++) {
      const u = 42 + k;
      const h = 2 + Math.floor(8 * Math.sin((Math.PI * k) / 108));
      t.dot(u, h, edge);
      if (k % 12 === 5) {
        for (let j = 0; j < 5; j++)
          t.r(u - 4 + j, h + 1 + j, 9 - 2 * j, 1, k % 24 === 5 ? gold : accents[d]);
      }
    }
  }
  if (completed >= 4) {
    t.box(148, 58, 44, 6, oak);
    t.tile(149, 59, 42, 4, d, colour, cream);
    t.box(0, 58, 45, 6, oak);
    t.tile(1, 59, 43, 4, d, colour, cream);
  }
  if (completed === 7) {
    t.box(65, 99, 61, 8, ink);
    t.tile(66, 100, 59, 6, 5, accents[d], gold);
    for (const u of [54, 138]) {
      t.box(u, 52, 6, 11, oak);
      t.box(u - 2, 46, 10, 9, gold);
      t.gem(u + 3, 50, glint);
      t.aureole(u + 3, 50, 12);
    }
  }
  const right = props[id];
  furniture(g, job.bench, 0, 33, id, finish, utensils[d]);
  furniture(g, right === job.bench ? 'Plant stand' : right, 144, 34, id + 4, trims[d] + 1);
  const side = backStock[id];
  furniture(g, side, 8, 66, id + 6, (finish + 2) % 20);
  const specShelf =
    d === 4 ? 'Travel trunk' : d === 1 ? 'Plant stand' : d === 0 ? 'Fruit crate' : 'Shelves';
  furniture(g, specShelf, 138, 66, id + 3, trims[d] + 1, utensils[d].slice(0, 2));
  const { r, box, shadow, dot } = t;
  if (people) {
    const f = frameRect(row, 'down', 0);
    shadow(88, 72, 13);
    g.drawImage(people, f.x, f.y, f.w, f.h, 88, 50, 16, 24);
  }
  const list = utensils[d];
  const details = [list[focus], list[(focus + 1) % 3], list[(focus + 2) % 3]];
  furniture(g, counters[d], 72, 58, focus + 2, finish, details);
  const tier = pinLevel(book);
  if (tier) {
    box(90, 88, 12, 12, ink);
    r(91, 89, 10, 10, [ink, ochre, limestone, gold][tier]);
    exhibitions[id].stamp.forEach((row, y) => {
      for (let x = 0; x < 8; x++) if (row & (128 >> x)) dot(92 + x, 90 + y, ink);
    });
  }
  // A fitted instrument and a brass scale sit on their own low stands.
  if (book.equipped) {
    box(49, 80, 14, 11, oak);
    r(49, 81, 14, 2, sand);
    ornament(t, book.equipped === 1 ? 'Spice box' : 'Glass flask', 56, 83, colour);
  }
  if (book.orders || book.completed.some(Boolean)) {
    box(128, 82, 11, 12, edge);
    box(127, 81, 13, 6, sand);
    ornament(t, 'Letter', 133, 84, colour);
  }
  if (d !== 4) honours(t, book, 22, 17);
  else if (book.ratings.some(Boolean)) {
    for (let i = 0; i < 3; i++)
      if (book.ratings[i]) {
        r(170 + i * 5, 41, 3, 9, [rust, green, gold][i]);
        dot(171 + i * 5, 43, cream);
      }
  }
  if (book.prestige) {
    for (let j = 0; j < book.prestige; j++) {
      box(157 + j * 8, 17, 7, 13, edge);
      r(159 + j * 8, 18, 3, 10, gold);
    }
  }
  if (d === 0 || d === 2) {
    for (let k = 0; k < 3; k++) {
      const a = (tick + k * 5) % 16;
      dot(21 + k * 4 + Math.sin(tick / 4 + k), 42 - a, glint);
    }
  }
}
