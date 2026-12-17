// The downstairs lamp. The panel over the writing desk belongs to Mum.
// Drawer cloths are close-ups, with a slot for each of seven people.
import { inks } from '../../life/pixels.js';
import { mat, deck, basket, lamp, window as panes } from '../../threeRoads/arcades.js';
import { start } from './rooms.js';
const {
  ink,
  edge,
  dark,
  night,
  plum,
  red,
  rust,
  oak,
  ochre,
  sand,
  linen,
  glint,
  cream,
  limestone,
  stone,
  gold,
  air,
  sea,
  jade,
  water,
  pine,
  leaf,
  green,
  lime,
  ray,
  shade,
} = inks;
export const emblems = ['Palm', 'Book', 'Awning', 'Wheat', 'Tent', 'Peak', 'Sail', 'Gate'];
const colours = [jade, plum, red, pine, rust, night, sea, dark];
export const knobs = emblems.map((_, i) => [
  261 - 56 * (i % 4),
  15 + 46 * Math.floor(i / 4),
  52,
  45,
]);
export const patches = emblems
  .slice(0, 7)
  .map((_, i) => [i < 4 ? 227 - 62 * i : 72 + 62 * (i - 4), 20 + 77 * Math.floor(i / 4), 53, 67]);
function motif(t, name, x, y) {
  const { r, box, line, oval, gem, place } = t;
  switch (name) {
    case 'Palm':
      r(x - 1, y - 2, 4, 12, edge);
      r(x, y, 1, 9, sand);
      for (let d of [-1, 1])
        for (let j = 0; j < 3; j++) {
          const a = x + d * (11 - 3 * j),
            b = y + 1 - 4 * j;
          line(x, y - 3, a - d * 4, b - 3, pine);
          line(a - d * 4, b - 3, a, b, pine);
          line(x, y - 4, a - d * 4, b - 4, lime);
          line(a - d * 4, b - 4, a, b - 1, green);
        }
      gem(x - 3, y, gold);
      gem(x + 4, y, ochre);
      r(x - 7, y + 9, 14, 2, sand);
      break;
    case 'Book':
      for (const d of [-1, 1]) {
        const a = d < 0 ? x - 12 : x;
        box(a, y - 6, 13, 15, red);
        box(a + 1, y - 8, 11, 14, glint);
        for (let j = 0; j < 3; j++) r(a + 3, y - 5 + 3 * j, 7, 1, j ? stone : ink);
      }
      r(x, y - 5, 2, 12, oak);
      r(x + 5, y + 4, 2, 7, rust);
      break;
    case 'Awning':
      box(x - 11, y - 2, 23, 11, oak);
      r(x - 8, y, 17, 5, dark);
      for (let j = 0; j < 5; j++) {
        const a = x - 12 + 5 * j;
        box(a, y - 9, 5, 10, j % 2 ? glint : rust);
        r(a + 1, y - 7, 3, 5, j % 2 ? cream : gold);
      }
      for (let k = -1; k <= 1; k++) gem(x + 5 * k, y + 3, [lime, gold, red][k + 1]);
      r(x - 12, y + 6, 25, 2, sand);
      break;
    case 'Wheat':
      r(x, y - 8, 2, 18, ochre);
      for (const d of [-1, 1])
        for (let j = 0; j < 4; j++) {
          line(x, y + 5 - j * 4, x + d * 6, y + 1 - j * 4, gold);
          oval(x + d * 4, y + 2 - j * 4, 2, 2, gold);
          r(x + d * 4 - 1, y - j * 4, 2, 1, glint);
        }
      break;
    case 'Tent':
      for (let j = 0; j < 15; j++) {
        const w = Math.floor(j * 0.82);
        r(x - w, y - 8 + j, 1 + 2 * w, 1, j === 4 ? cream : plum);
        r(x, y - 8 + j, w, 1, j === 4 ? gold : red);
        if (j > 6) r(x - 3, y - 8 + j, 7, 1, dark);
      }
      for (let d of [-1, 1]) line(x, y - 8, x + d * 13, y + 7, cream);
      r(x - 12, y + 7, 25, 2, gold);
      break;
    case 'Peak':
      for (const d of [1, -1])
        for (let j = 0; j < (d === 1 ? 12 : 17); j++) {
          const h = d === 1 ? 6 : 9,
            v = d === 1 ? 5 : 3,
            w = Math.floor(j * 0.65);
          r(x + d * v - w, y - h + j, 1 + 2 * w, 1, j < 6 ? glint : stone);
          r(x + d * v, y - h + j, w, 1, j < 4 ? air : oak);
        }
      r(x - 13, y + 9, 27, 1, water);
      break;
    case 'Sail':
      r(x - 2, y - 10, 2, 15, ink);
      r(x - 1, y - 10, 1, 15, cream);
      for (let k = 0; k < 12; k++) r(x, y - 9 + k, k, 1, k < 5 ? glint : cream);
      for (let k = 0; k < 5; k++) r(x - 11 + k, y + 4 + k, 23 - k * 2, 1, k ? edge : gold);
      r(x - 11, y + 9, 24, 1, air);
      break;
    case 'Gate':
      box(x - 11, y - 6, 23, 15, cream);
      for (let j = 0; j < 5; j++) box(x - 12 + j * 5, y - 9, 5, 6, glint);
      r(x - 10, y - 2, 21, 3, sea);
      oval(x, y + 3, 5, 5, night);
      r(x - 5, y + 3, 11, 6, night);
      r(x - 11, y + 9, 23, 2, sand);
      break;
    case 'Cup':
      oval(x + 8, y, 6, 5, edge);
      oval(x + 8, y, 3, 3, cream);
      box(x - 10, y - 7, 18, 15, jade);
      r(x - 7, y - 3, 11, 4, sea);
      r(x - 6, y - 2, 3, 3, air);
      oval(x - 1, y - 7, 9, 3, ink);
      oval(x - 1, y - 7, 8, 2, water);
      r(x - 8, y + 8, 14, 2, edge);
      break;
    case 'Basket':
      oval(x, y - 3, 8, 8, edge);
      oval(x, y - 3, 6, 6, cream);
      box(x - 11, y - 1, 23, 11, oak);
      for (let j = 0; j < 3; j++)
        for (let k = 0; k < 4; k++)
          r(x - 10 + k * 5 + (j % 2), y + j * 3, 4, 2, j % 2 ? ochre : sand);
      box(x - 13, y - 3, 27, 5, sand);
      break;
    case 'Bread':
      oval(x, y + 2, 13, 8, edge);
      oval(x, y + 1, 12, 7, ochre);
      oval(x - 2, y, 9, 5, sand);
      for (let d = -1; d <= 1; d++) {
        line(x + d * 5 - 2, y, x + d * 5 + 2, y - 4, edge);
        line(x + d * 5 - 2, y + 1, x + d * 5 + 2, y - 3, cream);
      }
      break;
    case 'Jar':
      oval(x, y + 2, 9, 9, edge);
      oval(x, y + 2, 8, 8, rust);
      r(x - 5, y - 2, 2, 6, sand);
      r(x - 8, y, 17, 3, cream);
      r(x - 8, y + 1, 17, 1, jade);
      box(x - 7, y - 9, 15, 5, ochre);
      r(x - 4, y - 10, 9, 2, edge);
      break;
    case 'Lamp':
      oval(x, y - 7, 4, 4, edge);
      oval(x, y - 7, 2, 2, gold);
      box(x - 7, y - 6, 15, 15, dark);
      r(x - 5, y - 4, 11, 11, gold);
      r(x - 2, y - 3, 5, 9, glint);
      for (const d of [-1, 1]) r(x - 9, y + d * 8, 19, 3, edge);
      line(x - 4, y - 4, x + 4, y + 6, ochre);
      line(x + 4, y - 4, x - 4, y + 6, ochre);
      break;
    case 'Roll':
      box(x - 10, y - 8, 21, 15, glint);
      for (let j = 0; j < 4; j++) r(x - 7, y - 5 + 3 * j, 15, 1, stone);
      for (const d of [-1, 1]) box(x - 12, y + d * 8 - 2, 24, 5, ochre);
      r(x - 1, y - 9, 3, 19, red);
      gem(x, y, gold);
      break;
    case 'Thread':
      box(x - 8, y - 10, 17, 21, edge);
      box(x - 6, y - 7, 13, 15, plum);
      for (let j = 0; j < 5; j++) r(x - 5, y - 6 + j * 3, 11, 1, sand);
      line(x + 3, y, x + 12, y + 9, plum);
      r(x - 5, y - 9, 10, 1, sand);
      r(x - 5, y + 9, 10, 1, sand);
      break;
    case 'Ink':
      box(x - 10, y, 15, 10, night);
      box(x - 9, y - 4, 13, 6, jade);
      r(x - 7, y + 3, 8, 3, sea);
      for (let a = 0; a < 7; a++) line(x + 1 + a, y - 6, x + 5 + a, y - 10, oak);
      line(x - 3, y + 2, x + 9, y - 10, ink);
      line(x - 2, y + 2, x + 10, y - 10, edge);
      break;
    case 'Flower':
      r(x - 1, y - 4, 3, 15, pine);
      oval(x - 5, y + 4, 5, 2, leaf);
      oval(x + 5, y + 7, 5, 2, pine);
      for (const d of [-1, 1]) {
        oval(x + 5 * d, y - 4, 4, 3, plum);
        oval(x, y - 4 + 4 * d, 4, 3, rust);
      }
      oval(x, y - 4, 3, 3, gold);
      r(x - 2, y - 5, 2, 2, glint);
      break;
    case 'Tree':
      box(x - 3, y, 7, 11, oak);
      oval(x, y - 3, 12, 7, pine);
      oval(x - 4, y - 4, 7, 6, leaf);
      oval(x + 4, y - 6, 6, 5, green);
      for (let i = 0; i < 4; i++) gem(x - 6 + 4 * i, y - 5 + (i % 2) * 4, gold);
      r(x - 8, y + 10, 17, 1, green);
      break;
    case 'Key':
      oval(x - 6, y - 1, 6, 6, edge);
      oval(x - 6, y - 1, 3, 3, gold);
      box(x - 1, y - 3, 15, 5, ochre);
      for (let j = 0; j < 2; j++) r(x + 4 + 6 * j, y + 1, 3, 5, edge);
      break;
    case 'Bridge':
      r(x - 12, y + 4, 25, 6, sea);
      r(x - 11, y + 6, 21, 1, air);
      for (let d of [-1, 1]) {
        line(x, y - 8, x + 13 * d, y - 1, oak);
        box(x + d * 9 - 2, y - 7, 5, 14, edge);
      }
      box(x - 13, y - 1, 27, 5, ochre);
      r(x - 11, y, 22, 1, sand);
      break;
    case 'Seal':
      oval(x, y + 4, 10, 6, red);
      oval(x, y + 1, 9, 6, rust);
      box(x - 5, y - 6, 11, 8, oak);
      oval(x, y - 7, 7, 4, edge);
      r(x - 4, y - 9, 6, 1, sand);
      break;
    case 'Sandals':
      for (const d of [-1, 1]) {
        oval(x + 6 * d, y, 5, 11, edge);
        oval(x + 6 * d, y - 1, 4, 9, ochre);
        box(x + 6 * d - 5, y - 6, 11, 5, jade);
        line(x + 6 * d - 4, y + 1, x + 6 * d + 4, y + 4, ink);
        line(x + 6 * d - 4, y + 4, x + 6 * d + 4, y + 1, ink);
      }
      break;
    case 'Moon':
      oval(x, y, 11, 11, night);
      oval(x - 1, y - 1, 8, 8, cream);
      oval(x + 2, y - 4, 6, 6, night);
      gem(x + 5, y - 3, gold);
      break;
    case 'Slate':
      box(x - 12, y - 10, 25, 20, oak);
      r(x - 10, y - 8, 21, 16, night);
      for (let q = 0; q < 3; q++) r(x - 7 + q * 2, y - 5 + q * 4, 15 - q * 2, 1, cream);
      r(x - 7, y + 8, 6, 2, glint);
      break;
    case 'Box':
      box(x - 12, y - 6, 25, 16, oak);
      box(x - 12, y - 9, 25, 9, ochre);
      for (let d of [-1, 1]) r(x + 7 * d, y - 8, 2, 17, gold);
      box(x - 3, y - 2, 7, 7, dark);
      gem(x, y + 1, gold);
      break;
    case 'Window':
      box(x - 10, y - 10, 21, 21, jade);
      r(x - 8, y - 8, 17, 17, night);
      r(x - 1, y - 8, 2, 18, cream);
      r(x - 8, y - 1, 17, 2, cream);
      oval(x + 4, y - 5, 2, 2, gold);
      r(x - 12, y + 9, 25, 2, oak);
      break;
    case 'Bench':
      for (let d of [-1, 1]) box(x + 9 * d - 2, y - 9, 5, 20, edge);
      box(x - 12, y - 7, 25, 6, ochre);
      box(x - 13, y + 1, 27, 5, oak);
      r(x - 11, y + 2, 22, 1, sand);
      break;
    case 'Channel':
      box(x - 13, y - 8, 27, 18, pine);
      r(x - 12, y - 4, 25, 8, water);
      r(x - 11, y, 22, 3, sea);
      r(x + 1, y - 7, 6, 16, oak);
      oval(x + 4, y - 5, 6, 6, edge);
      oval(x + 4, y - 5, 4, 4, ochre);
      for (const d of [-1, 1]) line(x + 4 - d * 5, y - 10, x + 4 + d * 5, y, edge);
      break;
    case 'House':
      box(x - 10, y - 3, 21, 14, limestone);
      for (let k = 0; k < 10; k++) r(x - 1 - k, y - 11 + k, 3 + 2 * k, 1, k % 2 ? rust : red);
      box(x - 4, y, 9, 11, oak);
      r(x - 2, y + 4, 2, 2, gold);
      break;
    case 'Bowl':
      for (let k = 0; k < 10; k++)
        r(x - 11 + Math.floor(k / 2), y + k, 23 - 2 * Math.floor(k / 2), 1, k % 3 ? jade : sea);
      oval(x, y - 1, 12, 4, ink);
      oval(x, y - 1, 10, 3, sand);
      for (const j of [-1, 0, 1]) gem(x + j * 6, y - 1, [rust, lime, gold][j + 1]);
      break;
    case 'Cushion':
      box(x - 12, y - 8, 25, 17, plum);
      box(x - 9, y - 6, 19, 13, rust);
      for (const d of [-1, 1]) {
        line(x - 10, y + 6 * d, x + 10, y - 6 * d, sand);
        for (const u of [-1, 1]) r(x + 11 * u - 1, y + 7 * d - 1, 3, 3, gold);
      }
      gem(x, y, cream);
      break;
    case 'Well':
      box(x - 10, y - 2, 21, 12, stone);
      oval(x, y - 1, 11, 4, ink);
      oval(x, y - 1, 9, 2, sea);
      r(x - 9, y + 5, 19, 1, glint);
      for (let d of [-1, 1]) r(x + d * 8, y - 10, 2, 11, edge);
      box(x - 12, y - 11, 25, 5, oak);
      line(x, y - 9, x, y - 2, sand);
      break;
    case 'Shelf':
      box(x - 12, y - 10, 25, 21, dark);
      for (let j = 0; j < 2; j++) {
        for (let m = 0; m < 5; m++)
          r(x - 9 + 4 * m, y - 8 + 10 * j, 3, 7, [glint, red, sea, gold, green][(m + 2 * j) % 5]);
        r(x - 11, y - 1 + 10 * j, 23, 2, ochre);
      }
      break;
    default:
      throw Error('Unpainted stitch ' + name);
  }
  place(name, 'badge', x - 14, y - 12, 29, 24);
}
function bracket(t, s) {
  const { r, box, place, oval, tile, put, hero, person, frame } = t;
  r(0, 0, 320, 192, edge);
  for (let i = 0; i < 12; i++) {
    const y = 79 + 9 * i;
    for (let j = 0; j < 8; j++) {
      const x = 40 * j;
      r(x, y, 39, 8, (i + 3 * j) % 7 ? ochre : oak);
      r(x, y, 39, 1, sand);
      r(x + 6, y + 3, 7 + ((i + j) % 12), 1, shade);
    }
  }
  place('Wood floor', 'ground', 0, 79, 320, 113);
  box(0, 0, 320, 85, limestone);
  tile(2, 4, 316, 11, 7, red, sand);
  r(0, 16, 320, 2, oak);
  r(0, 73, 320, 12, dark);
  for (let k = 0; k < 32; k++) r(1 + 10 * k, 74, 8, 8, oak);
  place('Painted wall at the lamp', 'wall', 0, 0, 320, 85);
  panes(t, 33, 67, 39, 39, jade, night);
  for (const [x, y] of [
    [26, 35],
    [24, 50],
    [43, 42],
    [45, 58],
  ])
    r(x, y, 2, 1, cream);
  lamp(t, 69, 40, 16, gold);
  t.aureole(70, 44, 35, gold);
  mat(t, 60, 114, 218, 68, red, gold, 7);
  box(86, 7, 232, 104, dark);
  for (const y of [5, 105]) {
    box(83, y, 236, 7, oak);
    r(86, y + 1, 229, 1, cream);
    r(91, y + 4, 221, 2, sand);
  }
  for (const x of [91, 298]) box(x, 110, 12, 8, edge);
  place('Eight painted drawers', 'cabinet', 83, 5, 236, 113);
  for (let i = 0; i < 8; i++) {
    const [x, y, w, h] = knobs[i],
      c = colours[i],
      records = s.rows[i];
    box(x, y, w, h, oak);
    r(x + 2, y + 1, w - 4, 2, sand);
    box(x + 4, y + 4, w - 8, h - 10, c);
    for (let j = 0; j < 7; j++) {
      const pick = records[j];
      box(
        x + 6 + 6 * j,
        y + 29,
        5,
        5,
        pick === 0 ? gold : pick === 1 ? water : pick === 2 ? glint : dark
      );
    }
    motif(t, emblems[i], x + 26, y + 16);
    if (records.includes(2)) {
      box(x + 31, y + 30, 18, 10, glint);
      t.line(x + 33, y + 31, x + 40, y + 36, ochre);
      t.line(x + 40, y + 36, x + 47, y + 31, ochre);
      oval(x + 40, y + 35, 2, 2, red);
      if (frame % 8 < 4) t.gem(x + 47, y + 29, glint);
    }
    oval(x + 26, y + 38, 6, 4, ink);
    oval(x + 26, y + 37, 4, 2, gold);
    r(x + 24, y + 36, 4, 1, glint);
    place(emblems[i] + ' drawer', 'drawer', x, y, w, h);
  }
  deck(t, 6, 109, 63, 32, jade);
  put('Teapot', 38, 89);
  put('Teacup', 19, 92);
  put('Candle', 58, 91);
  basket(t, 25, 153, 0);
  put('Thread', 25, 149, plum);
  person(57, 148, 'Umm Amal', 1, 'right');
  deck(t, 103, 164, 84, 36, plum);
  put('Ink pot', 117, 141);
  box(130, 131, 24, 19, glint);
  r(136, 135, 14, 1, ink);
  r(134, 138, 16, 1, stone);
  put('Thread', 169, 141, jade);
  hero(211, 147, 'left');
  if (s.complete) {
    deck(t, 260, 161, 54, 27);
    put('Teacup', 273, 145);
    put('Teacup', 293, 145);
    put('Date plate', 282, 149);
  }
}
function cloth(t, s) {
  const { r, box, place, line, tile, oval } = t,
    c = colours[s.world];
  r(0, 0, 320, 192, dark);
  for (let j = 0; j < 12; j++) {
    r(0, 16 * j, 320, 15, oak);
    r(0, 16 * j + 2, 320, 2, ochre);
    r((j * 71) % 190, 16 * j + 7, 105, 2, shade);
  }
  place('Writing desk', 'ground', 0, 0, 320, 192);
  box(12, 5, 296, 182, ink);
  for (let i = 0; i < 57; i++) {
    r(16 + i * 5, 2, 3, 187, i % 2 ? sand : cream);
  }
  tile(12, 6, 296, 180, 0, c, cream);
  box(19, 14, 282, 164, linen);
  tile(21, 16, 278, 160, 1, cream, ray);
  place('Stitched runner', 'cloth', 12, 4, 296, 185);
  const row = s.rows[s.world];
  for (const [i, [a, b, w, h]] of patches.entries()) {
    const x = a + 26,
      y = b + 34,
      which = row[i],
      waiting = which === 2,
      earned = which === 0 || which === 1,
      pair = s.pairs[i],
      chosen = i === s.index;
    if (i === 3 || i === 4) line(65, 80, 87, 113, ochre);
    if ((i !== 3 && i < 4) || i === 4 || i === 5) {
      const u = i < 4 ? x - 33 : x + 33;
      line(u - 6, y, u + 6, y, ochre);
      line(u - 6, y + 1, u + 6, y + 1, cream);
    }
    if (chosen) {
      box(a - 3, b - 2, w + 6, h + 4, red);
      box(a - 2, b - 1, w + 4, h + 2, gold);
    }
    r(a + 2, b + 3, w, h, shade);
    box(a, b, w, h, earned ? (which === 0 ? rust : jade) : stone);
    tile(
      a + 2,
      b + 2,
      w - 4,
      h - 4,
      0,
      earned ? (which === 0 ? gold : water) : waiting ? gold : limestone,
      cream
    );
    box(a + 5, b + 6, w - 10, h - 12, earned || waiting ? cream : linen);
    r(a + 7, b + 8, w - 14, 2, glint);
    if (waiting) {
      box(x - 17, y - 8, 35, 22, glint);
      for (const d of [-1, 1]) {
        line(x + 15 * d, y - 6, x, y + 3, ochre);
        line(x + 14 * d, y + 11, x + 7 * d, y, linen);
      }
      oval(x, y + 2, 5, 5, red);
      t.gem(x, y + 1, gold);
      place('Unread reply', 'letter', x - 17, y - 8, 35, 23);
    } else if (earned) {
      box(x - 16, y - 16, 33, 34, which ? water : gold);
      r(x - 13, y - 13, 27, 28, which ? air : cream);
      motif(t, pair[which], x, y);
      for (let j = -12; j <= 12; j += 4)
        for (const d of [-1, 1]) r(x + j, y + 20 * d, 2, 2, which ? jade : rust);
    } else {
      oval(x, y, 10, 11, sand);
      oval(x, y, 9, 10, linen);
      r(x - 2, y - 5, 5, 10, stone);
      r(x - 5, y - 2, 11, 4, stone);
      r(x - 1, y - 1, 3, 3, cream);
    }
    for (let j = 0; j <= i; j++) r(x - i * 2 + 4 * j, b + h - 5, 2, 2, ink);
    place('Stop ' + (i + 1), 'stitch', a, b, w, h);
  }
  motif(t, emblems[s.world], 42, 134);
  motif(t, emblems[s.world], 276, 134);
}
export function paint(g, people, s, frame = 0) {
  const t = start(g, people, frame, s);
  if (s.world == null) bracket(t, s);
  else cloth(t, s);
  return t.things;
}
