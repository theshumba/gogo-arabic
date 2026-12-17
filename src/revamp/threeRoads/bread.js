// Six points of work on the long loaf route. Every episode is its own place.
// Draw occupied benches around a clear crossing on the square grid.
import { path, feast, cart, bread } from './worktops.js';
import { inks, swatch } from '../life/pixels.js';
import {
  studio,
  paving,
  sign,
  window as light,
  deck,
  post,
  basket,
  lamp,
  tree,
  columns,
  trim,
  shelf,
} from './arcades.js';
const {
  ink,
  edge,
  oak,
  ochre,
  sand,
  cream,
  glint,
  limestone,
  linen,
  rust,
  red,
  plum,
  dark,
  gold,
  leaf,
  lime,
  green,
  pine,
  jade,
  night,
  sea,
  water,
  shade,
  ray,
  air,
} = inks;
const blue = swatch(12),
  navy = swatch(13);
const upper = [64, 160, 256];
export const spots = Array.from({ length: 6 }, (_, i) => {
  const up = i < 3,
    x = upper[up ? i : 5 - i];
  return {
    x,
    y: up ? 116 : 148,
    dir: up ? 'up' : 'down',
    hit: [x - 42, up ? 36 : 151, 84, up ? 62 : 54],
  };
});
const tones = [red, jade, blue, leaf, swatch(11), plum];
export const errands = [
  [
    ['Fatima', 2, 'Loaf', 'Loaf', 'Water jug'],
    ['Weighing flour', null, 'Scale'],
    ['Salim', 44, 'Letter', 'Ink pot', 'Teacup'],
    ['Khadija', 10, 'Coffee pot', 'Loaf', 'Teacup'],
    ['Paper and string', null, 'Scroll', 'Thread', 'Letter'],
    ['Hassan', 4, 'Honey jar', 'Loaf', 'Honey jar'],
  ],
  [
    ['Order rack', null, 'Book', 'Scroll', 'Letter'],
    ['Sanaa', 69, 'Water jug', 'Date plate', 'Teacup'],
    ['Nawal', 61, 'Ink pot', 'Book', 'Scroll'],
    ['Parcel basket', null, 'Basket'],
    ['Bread lengths', null, 'Loaves'],
    ['Kamal', 64, 'Teapot', 'Teacup', 'Teacup'],
  ],
  [
    ['Mahir', 179, 'Loaves'],
    ['Bundle of firewood', null, 'Timber'],
    ['Latifa', 178, 'Loaf', 'Water jug', 'Letter'],
    ['Three wrappers', null, 'Scroll', 'Letter', 'Scroll'],
    ['Baker', 190, 'Loaf', 'Loaf', 'Water jug'],
    ['Kamal the traveller', 175, 'Cloth roll', 'Thread', 'Teacup'],
  ],
  [
    ['Sadiq', 124, 'Book', 'Letter', 'Ink pot'],
    ['Grain sacks', null, 'Sacks'],
    ['Naim', 100, 'Scroll', 'Ink pot', 'Letter'],
    ['Salt balance', null, 'Scale'],
    ['Marwan', 125, 'Scroll', 'Teacup', 'Scroll'],
    ['New copies', null, 'Letter', 'Letter', 'Letter'],
  ],
  [
    ['Safiya', 249, 'Shell', 'Book', 'Teacup'],
    ['Salt parcel', null, 'Sacks'],
    ['First merchant', 222, 'Letter', 'Scroll', 'Teacup'],
    ['Second merchant', 217, 'Cloth roll', 'Thread', 'Teacup'],
    ['Third merchant', 223, 'Date plate', 'Teacup', 'Coffee pot'],
    ['Terms', null, 'Book', 'Letter', 'Ink pot'],
  ],
  [
    ['Kamal the trader', 64, 'Scroll', 'Letter', 'Teacup'],
    ['Sadiqa', 285, 'Book', 'Ink pot', 'Letter'],
    ['Sanaa', 69, 'Date plate', 'Teapot', 'Teacup'],
    ['Two copies', null, 'Book', 'Thread', 'Book'],
    ['Witness account', null, 'Scroll', 'Letter', 'Ink pot'],
    ['The mark', null, 'Loaf', 'Letter', 'Loaf'],
  ],
];
function windowWall(t, colour, plates) {
  const { r, tile, place } = t;
  r(8, 8, 304, 50, sand);
  tile(8, 17, 304, 27, 0, limestone, ray);
  r(8, 44, 304, 15, edge);
  tile(10, 45, 300, 12, 1, colour, cream);
  columns(t, colour, cream);
  for (const x of plates) light(t, x, 57, 24, 37, colour, air);
  place('Arches', 'wall', 8, 10, 304, 49);
}
function loafOven(t, x, y) {
  const { r, oval, frame, place, box, aureole, dot } = t;
  box(x - 9, y - 58, 18, 24, edge);
  for (let k = 0; k < 4; k++) r(x - 8, y - 56 + k * 5, 16, 2, ochre);
  box(x - 12, y - 61, 24, 6, sand);
  oval(x, y - 23, 26, 26, dark);
  oval(x, y - 23, 25, 25, rust);
  for (let i = -22; i < 16; i += 5) {
    const w = Math.floor(Math.sqrt(25 * 25 - i * i)) - 2;
    r(x - w, y - 24 + i, w * 2 + 1, 1, ochre);
    for (let j = -w + ((i + 25) % 9); j < w; j += 11) r(x + j, y - 24 + i, 1, 5, edge);
  }
  box(x - 26, y - 23, 53, 23, rust);
  oval(x, y - 16, 15, 16, edge);
  oval(x, y - 15, 13, 15, night);
  r(x - 12, y - 14, 25, 11, night);
  for (let j = 0; j < 4; j++) {
    const u = x - 8 + 5 * j,
      v = y - 10;
    const h = ((frame + j * 5) % 7) + 2;
    oval(u, v, 4, h, rust);
    oval(u, v + 1, 3, h - 1, gold);
    dot(u, v - h + 1, glint);
  }
  box(x - 27, y - 6, 55, 7, ochre);
  aureole(x, y - 11, 18, gold);
  place('Brick oven', 'fixture', x - 27, y - 61, 55, 62);
}
function flour(t, x, y, c) {
  const { r, oval, place } = t;
  oval(x, y - 6, 9, 7, dark);
  oval(x, y - 7, 8, 7, c);
  r(x - 5, y - 14, 11, 9, c);
  r(x - 6, y - 11, 13, 2, edge);
  r(x - 4, y - 14, 3, 2, cream);
  r(x - 2, y - 8, 4, 4, ochre);
  r(x - 5, y - 4, 10, 1, shade);
  place('Sack', 'goods', x - 9, y - 14, 19, 15);
}
function scale(t, x, y) {
  const { r, oval, place, line } = t;
  r(x - 4, y - 1, 9, 2, dark);
  r(x - 1, y - 18, 3, 17, edge);
  r(x, y - 19, 1, 18, gold);
  r(x - 14, y - 16, 29, 2, oak);
  r(x - 14, y - 16, 29, 1, gold);
  for (const d of [-1, 1]) {
    const xx = x + 11 * d;
    for (const a of [-5, 5]) line(xx, y - 15, xx + a, y - 7, ink);
    oval(xx, y - 6, 6, 2, edge);
    r(xx - 6, y - 7, 13, 2, ochre);
    r(xx - 5, y - 7, 10, 1, gold);
  }
  place('Flour balance', 'scale', x - 17, y - 19, 35, 21);
}
function firewood(t, x, y) {
  const { r, oval, line, shadow, place } = t;
  shadow(x - 20, y, 41, 4);
  for (let i = 0; i < 3; i++)
    for (let j = i; j < 5; j++) {
      const xx = x + 11 + i * 4 - j * 7,
        yy = y - 2 - i * 5;
      r(xx - 3, yy - 12, 6, 13, edge);
      r(xx - 2, yy - 11, 3, 10, oak);
      oval(xx, yy, 3, 3, dark);
      oval(xx, yy, 2, 2, ochre);
      r(xx, yy, 2, 1, cream);
    }
  line(x - 19, y - 9, x + 18, y - 10, sand);
  place('Split logs', 'wood', x - 20, y - 27, 41, 29);
}
function parcels(t, x, y) {
  const { box, r, place } = t;
  for (let j = 0; j < 3; j++) {
    const u = x + (j % 2) * 13,
      v = y - 10 - (j === 2 ? 10 : 0);
    box(u, v, 13, 11, sand);
    r(u + 6, v, 2, 11, edge);
    r(u, v + 6, 13, 1, cream);
    r(u + 10, v + 2, 2, 2, rust);
  }
  place('Twine parcels', 'parcel', x, y - 20, 26, 21);
}
function facade(t) {
  const { place, r, box, dot, gem } = t;
  r(8, 2, 304, 51, ochre);
  r(8, 25, 304, 31, dark);
  for (let i = 0; i < 24; i++) {
    const x = 10 + i * 12;
    const hue = i % 4 < 2 ? [red, rust][i % 2] : [cream, linen][i % 2];
    r(x, 4, 12, 18, hue);
    box(x, 21, 12, 6, hue);
    r(x + 2, 26, 8, 2, edge);
    r(x + 3, 26, 6, 1, hue);
    if (!(i % 3)) gem(x + 6, 15, gold);
    dot(x + 5, 23, sand);
  }
  box(8, 1, 304, 5, edge);
  post(t, 11, 60, 59);
  post(t, 308, 60, 59);
  for (const u of [112, 208]) {
    r(u - 18, 29, 36, 26, edge);
    lamp(t, u, 32, 25);
  }
  place('Striped market awning', 'wall', 8, 1, 304, 55);
}
function ridges(t) {
  const { r, place, oval, line, dot } = t;
  r(7, 3, 306, 60, air);
  oval(202, 12, 8, 8, glint);
  for (let i = 0; i < 2; i++)
    for (let x = 7; x < 313; x++) {
      const h = Math.floor(23 + 16 * i + 9 * Math.sin((x + i * 28) / 15) + 6 * Math.cos(x / 7));
      r(x, h, 1, 64 - h, i ? navy : swatch(11));
      r(x, h, 1, Math.min(64 - h, 3 + (x % 2)), i ? water : glint);
    }
  for (let i = 0; i < 21; i++) {
    const x = 15 + 14 * i,
      y = 44 + ((i * 17) % 15);
    for (let j = 0; j < 3; j++) {
      const v = y - 14 + j * 4;
      for (let k = 0; k < 7; k++) {
        const a = Math.floor(k * 0.7) + j;
        r(x - a, v + k, a * 2 + 1, 1, k < 2 ? glint : k === 3 ? jade : pine);
      }
    }
    dot(x, y + 1, cream);
    line(x, y + 2, x + 2, y + 2, shade);
  }
  r(7, 59, 306, 4, glint);
  place('Pine ridge', 'vista', 7, 3, 306, 60);
}
function field(t) {
  const { r, box, place, line, dot, frame } = t;
  r(7, 2, 306, 57, leaf);
  for (let j = 0; j < 3; j++)
    for (let x = 9; x < 311; x += 3) {
      const y = 15 + j * 20 + ((x + j) % 5);
      const b = j === 0 ? 0 : Math.round(Math.sin((frame + x) * 0.1));
      line(x, y, x + b + 1, y - 7, green);
      r(x + b, y - 11, 2, 5, j === 1 ? gold : lime);
      dot(x + b + 1, y - 10, cream);
    }
  r(7, 32, 306, 9, sea);
  r(7, 33, 306, 3, water);
  r(7, 38, 306, 1, blue);
  for (const x of [66, 159, 247]) {
    box(x - 12, 27, 25, 17, oak);
    for (let i = -11; i <= 11; i += 4) r(x + i, 28, 3, 15, sand);
  }
  for (const x of [31, 113, 200, 288]) tree(t, x, 58, 30);
  place('Wheat and water gate', 'field', 7, 2, 306, 58);
}
function mill(t, x, y) {
  const { r, box, oval, line, place, dot, frame } = t;
  box(x - 12, y - 39, 25, 40, cream);
  for (let k = 0; k < 9; k++) r(x - 16 + 2 * k, y - 39 - k, 33 - k * 4, 1, k % 3 ? rust : red);
  box(x - 3, y - 12, 7, 13, oak);
  const u = y - 32;
  for (let n = 0; n < 4; n++) {
    const a = frame * 0.06 + Math.PI * 0.5 * n,
      dx = Math.sin(a),
      dy = Math.cos(a);
    line(x, u, x + Math.round(dx * 23), u + Math.round(dy * 23), ink);
    for (let j = 8; j < 23; j++) {
      const xx = x + Math.round(dx * j),
        yy = u + Math.round(dy * j);
      line(xx, yy, xx + Math.round(dy * 5), yy - Math.round(dx * 5), j % 5 ? linen : oak);
      dot(xx, yy, dark);
    }
  }
  oval(x, u, 3, 3, ink);
  dot(x, u, gold);
  place('Mill over the gate', 'mill', x - 25, u - 25, 51, 57);
}
function pier(t) {
  const { r, place, line, frame, box, dot } = t;
  r(7, 3, 306, 55, sea);
  for (let k = 0; k < 80; k++) {
    const x = 12 + ((k * 31 + frame) % 287),
      y = 5 + ((k * 13) % 46);
    r(x, y, 3 + (k % 8), 1, k % 3 ? water : blue);
    dot(x + 1, y + 1, cream);
  }
  for (const [x, y] of [
    [65, 37],
    [250, 44],
  ]) {
    for (let i = 0; i < 9; i++)
      r(x - 40 + i, y + i, 81 - i * 2, 1, i === 0 ? dark : i < 4 ? ochre : oak);
    r(x - 29, y + 9, 59, 1, blue);
    for (let j = 0; j < 6; j++) box(x - 30 + j * 11, y - 5, 9, 7, j % 3 ? cream : sand);
    r(x, y - 32, 2, 31, edge);
    for (let k = 0; k < 21; k++) {
      r(x - k, y - 30 + k, 20 + k, 1, k % 4 === 0 ? linen : cream);
      r(x - 3, y - 30 + k, 1, 1, glint);
    }
    r(x, y - 32, 9, 3, red);
    line(x - 34, y, x - 1, y - 31, dark);
    place('Harbour craft', 'boat', x - 40, y - 32, 81, 42);
  }
  for (const x of [30, 99, 221, 286]) {
    box(x - 4, 49, 9, 14, oak);
    r(x - 5, 50, 11, 2, sand);
  }
  r(8, 55, 304, 3, edge);
  place('Inner harbour', 'water', 7, 3, 306, 55);
}
function base(t, k) {
  const { r, box, tile, frame } = t;
  paving(
    t,
    k === 4 || k === 2 ? 'board' : 'stone',
    [limestone, linen, oak, linen, ochre, cream][k],
    [linen, limestone, ochre, sand, sand, limestone][k]
  );
  if (k === 0) {
    windowWall(t, jade, [90, 228]);
    loafOven(t, 160, 64);
    shelf(t, 21, 62, 53, [
      ['Loaf', 'Loaf', 'Loaf'],
      ['Date plate', 'Loaf', 'Loaf'],
      ['Water jug', 'Honey jar', 'Teacup'],
    ]);
    shelf(t, 250, 62, 49, [
      ['Honey jar', 'Water jug', 'Honey jar'],
      ['Loaf', 'Loaf', 'Loaf'],
      ['Teacup', 'Date plate', 'Loaf'],
    ]);
    lamp(t, 118, 30, 10);
    lamp(t, 202, 30, 10);
  } else if (k === 1) {
    facade(t);
    for (const x of [23, 138, 252]) {
      shelf(t, x, 63, 45, [
        ['Cloth roll', 'Cloth roll', 'Thread'],
        ['Letter', 'Letter', 'Book'],
        ['Spice box', 'Scroll', 'Teapot'],
      ]);
    }
    for (const x of [84, 215]) parcels(t, x, 62);
  } else if (k === 2) {
    ridges(t);
    firewood(t, 112, 84);
    firewood(t, 210, 84);
    for (const x of [14, 302]) post(t, x, 86, 72, edge);
    box(12, 62, 296, 8, oak);
    r(13, 62, 293, 2, glint);
    for (const x of [21, 291]) lamp(t, x, 35, 15);
  } else if (k === 3) {
    field(t);
    mill(t, 160, 61);
    for (const x of [49, 247]) {
      flour(t, x, 67, cream);
      flour(t, x + 14, 69, linen);
    }
  } else if (k === 4) {
    pier(t);
    parcels(t, 20, 73);
    parcels(t, 272, 73);
    for (const x of [100, 218]) post(t, x, 73, 38, oak);
    for (const x of [88, 231]) lamp(t, x, 45, 37);
  } else {
    windowWall(t, navy, [38, 71, 130, 190, 248, 281]);
    for (const x of [16, 101, 216, 302]) post(t, x, 68, 61, navy);
    for (const x of [84, 160, 236]) lamp(t, x, 29, 13);
    tile(110, 55, 102, 24, 4, plum, gold);
    box(113, 69, 96, 12, navy);
  }
  if (k === 2 || k === 4) {
    for (const x of [7, 304]) for (let j = 0; j < 5; j++) box(x, 65 + 29 * j, 9, 29, oak);
    for (const x of [18, 278]) parcels(t, x, 202);
  } else trim(t, tones[k]);
  path(t, k);
  if (k === 2) {
    for (let n = 0; n < 10; n++)
      r(32 + ((n * 53 + frame) % 242), 3 + ((n * 17 + frame) % 49), 1, 1, cream);
  }
}
function booth(t, k, j) {
  const { put, person, r } = t;
  const top = j < 3;
  const [who, row, ...goods] = errands[k][j],
    x = spots[j].x,
    y = top ? 99 : 196;
  const accent = tones[(k + j) % 6],
    has = row != null;
  if (top && has) person(x + 15, y - 27, who, row, 'down');
  if ((k === 0 && j === 0) || (k === 1 && j === 4)) bread(t, x, y);
  else if ((k === 1 && j === 5) || (k === 4 && j === 4) || (k === 0 && j === 3))
    feast(t, x, y, accent);
  else if ((k === 3 && j === 1) || (k === 2 && j === 0)) cart(t, x, y, k === 2);
  else if (goods[0] === 'Basket') {
    basket(t, x - 11, y - 5, 7);
    basket(t, x + 10, y - 6, 5, lime);
    parcels(t, x - 11, y - 19);
  } else if (goods[0] === 'Timber') {
    firewood(t, x, y - 4);
  } else if (goods[0] === 'Sacks') {
    for (let m = 0; m < 3; m++) flour(t, x + 17 * m - 17, y - 6, m === 0 ? cream : linen);
    flour(t, x - 6, y - 14, cream);
    flour(t, x + 12, y - 13, sand);
  } else {
    const width = goods[0] === 'Loaves' ? 62 : 50;
    deck(t, x - width / 2, y, width, 26, accent);
    if (goods[0] === 'Scale') scale(t, x, y - 14);
    else if (goods[0] === 'Loaves')
      for (let n = -2; n <= 2; n++) {
        put('Loaf', x + n * 11, y - 16 + (n % 2));
        r(x + n * 11 - 1, y - 19, 3, 1, accent);
      }
    else
      for (const [n, item] of goods.entries())
        put(item, x - 16 + n * 15, y - 15 - 4 * (n % 2), accent);
    if (t.kit > j) put('Letter', x + 7, y - 13, accent);
  }
  if (!top && has) person(x + (x < 160 ? 35 : -35), y - 6, who, row, x < 160 ? 'left' : 'right');
  if (k === 0 && j === 1) flour(t, x - 32, y - 1, cream);
  if (j === 0 && k !== 3 && k !== 4) basket(t, x - 34, y - 5, 7);
  if (j === 2 && k !== 4) basket(t, x + 34, y - 5, 6, lime);
}
export function longLoaf(g, people, s = {}, frame = 0) {
  const { index: k = 0, done = 0, current = 0, look = 0, actor = spots[current], fit } = s;
  const t = studio(g, people, frame, done);
  base(t, k);
  for (let j = 0; j < 3; j++) booth(t, k, j);
  t.person(actor.x, actor.y, 'Traveller', look, actor.dir, actor.step || 0, fit);
  for (let j = 3; j < 6; j++) booth(t, k, j);
  const top = current < 3;
  sign(t, spots[current].x - 18, top ? 72 : 170);
  return t.things;
}
