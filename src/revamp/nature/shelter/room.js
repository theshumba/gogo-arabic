// Each window has a landmark. The bed nearer the player sits by the rail.
import { studio } from '../../art/folio/paper.js';
import { chisels } from '../../art/folio/tools.js';
import { paddockIds } from '../companion.js';
import { wildSprites, spriteSize } from '../trailArt.js';
import { coatFilter } from '../coats.js';

export const roomSize = [240, 160];
export const spot = (slot) => [36 + 56 * (slot % 4), 86 + Math.floor(slot / 4) * 47];
const wash = ['farm', 'palace', 'library'];
const trim = [
  ['bank', 'lake', 'blue', 'spray'],
  ['berry', 'red', 'warm', 'pink'],
  ['forest', 'pine', 'cedar', 'aqua'],
  ['plum', 'earth', 'clay', 'gold'],
];
const homes = [
  'A reed screen',
  'Stable bridle',
  'Spun wool',
  'A wicker fish basket',
  'Caravan cloth',
  'The dairy',
  'Perches',
];
function beyond(g, { kind, season, light, frame }) {
  const { r, sky, rnd, row, oval, ridge, polygon, line, plant, dot, record } = g;
  const night = light === 2,
    bank = [0, 3].includes(kind);
  sky(43, night ? 90 : 0);
  oval(86, 24, 8, 8, night ? 'frost' : 'chalk');
  oval(86, 24, 6, 6, 'white');
  if (night) oval(89, 21, 6, 6, 'mid');
  ridge(
    42,
    [
      [0, 25],
      [28, 30],
      [42, 20],
      [54, 23],
      [96, 37],
      [123, 26],
      [135, 30],
      [156, 20],
      [172, 15],
      [199, 29],
      [221, 29],
      [239, 22],
    ],
    'far',
    season === 3 ? 'frost' : 'haze'
  );
  ridge(
    43,
    [
      [0, 32],
      [35, 28],
      [53, 34],
      [102, 40],
      [149, 32],
      [180, 35],
      [199, 25],
      [240, 31],
    ],
    'rock',
    'far'
  );
  for (let i = 0; i < 21; i++) {
    const x = 48 + i * 5,
      y = 40 - rnd(9);
    r(x, y, 7, 44 - y, 'steep');
    row(x - 1, y, 9, 'haze');
    r(x + 2, y + 2, 2, 2, night ? 'gold' : 'low');
  }
  if (!bank) {
    for (const j of [27, 74, 128, 161, 211]) {
      oval(
        j,
        43,
        23,
        4,
        season === 3 ? 'spray' : night ? 'forest' : season === 2 ? 'warm' : 'cedar'
      );
      oval(
        j + 9,
        44,
        17,
        3,
        season === 3 ? 'frost' : night ? 'pine' : season === 2 ? 'saffron' : 'pear'
      );
    }
  }
  r(
    0,
    43,
    240,
    15,
    bank ? 'pool' : kind === 4 ? 'peach' : season === 3 ? 'spray' : night ? 'forest' : 'leaf'
  );
  r(3, 39, 61, 15, 'lake');
  r(5, 41, 56, 10, 'pool');
  for (let j = 0; j < (bank ? 75 : 22); j++) {
    let x = (j * 43 + Math.floor(frame / 4)) % (bank ? 235 : 58);
    row(x, 44 + ((j * 7) % 9), 1 + (j % 6), j % 6 ? 'blue' : 'spray');
  }
  for (let j = 0; j < 7; j++) {
    let x = 17 + j * 4,
      top = 41 - rnd(4);
    r(x, top, 1, 11, 'forest');
    r(x - 1, top - 2, 2, 4, 'earth');
    dot(x - 1, top - 2, 'gold');
    line(x, 49, x + 3, 44, 'pear');
  }
  oval(44, 43, 7, 2, 'forest');
  oval(44, 42, 6, 2, 'leaf');
  oval(44, 41, 2, 2, 'pink');
  row(42, 40, 3, 'paper');
  record('Reeds on the water', 15, 34, 38, 18);
  g.lamp(91, 5, 23);
  for (let x of [78, 105]) {
    line(x, 49, x, 32, 'forest');
    line(x, 41, x - 3, 36, 'cedar', 2);
  }
  for (let x of [134, 145, 152, 163]) {
    plant(x, 51, 13, night ? 'pine' : 'cedar', season === 2 ? 'gold' : 'pear', true);
    let y = 37 + rnd(6);
    r(x, y, 1, 50 - y, 'forest');
    oval(x, y, 3, 3, season === 3 ? 'spray' : 'pink');
    row(x - 4, y, 9, 'paper');
    r(x - 1, y - 2, 3, 5, 'white');
    oval(x, y, 1, 1, 'gold');
  }
  record('Flowers in the window', 127, 31, 41, 22);
  // A single tree concentrates the light at the far right.
  polygon(
    [
      [199, 53],
      [202, 33],
      [209, 27],
      [205, 43],
      [208, 53],
    ],
    'deep'
  );
  line(203, 36, 192, 30, 'earth', 3);
  line(204, 41, 217, 32, 'earth', 2);
  line(202, 48, 204, 39, 'burnt');
  let leaves = night
    ? ['forest', 'pine', 'cedar']
    : season === 3
      ? ['pine', 'aqua', 'frost']
      : season === 2
        ? ['warm', 'peach', 'gold']
        : ['pine', 'leaf', 'pear'];
  for (let [x, y, b] of [
    [191, 28, 10],
    [215, 25, 11],
    [208, 18, 10],
    [199, 18, 9],
    [207, 30, 7],
    [188, 22, 7],
  ]) {
    oval(x, y, b, 7, leaves[0]);
    oval(x, y - 2, b - 1, 6, leaves[1]);
    oval(x - 2, y - 4, b - 3, 4, leaves[2]);
    for (let j = 0; j < 10; j++) row(x - 6 + rnd(13), y - 7 + rnd(10), 2, leaves[rnd(3)]);
    if (season === 0 || season === 2) {
      oval(x + 2, y + 3, 1, 2, season ? 'red' : 'pink');
      dot(x + 2, y + 2, 'white');
    }
  }
  record('The tree', 183, 8, 43, 44);
  if (season === 3 || season === 0) {
    for (let i = 0; i < 57; i++) {
      let y = ((i * 9 + Math.floor(frame / (season ? 2 : 4))) % 42) + 9,
        x = (i * 61 + Math.floor(frame / 3)) % 240;
      if (season === 3) dot(x, y, 'white');
      else if (i % 4 === 1) row(x, y, 2, 'pink');
    }
  }
}
function barn(g, { kind, style, light, season }) {
  const { r, row, line, oval, dot, rnd, polygon, record } = g;
  const [dark, base, bright, edge] = trim[style];
  r(0, 51, 240, 109, 'ink');
  for (let k = 0; k < 4; k++) {
    let x = spot(k)[0];
    for (let i = -23; i <= 23; i++) {
      let h = 33 - Math.round(Math.sqrt(23 * 23 - i * i));
      r(x + i, 0, 1, h, 'night');
      r(x + i, h - 5, 1, 4, base);
      r(x + i, h - 2, 1, 1, edge);
      if (i % 6 === 0) dot(x + i, h - 4, 'gold');
    }
    for (const sign of [-1, 1]) {
      let j = x + sign * 22;
      polygon(
        [
          [j, 17],
          [j - sign * 13, 10],
          [j - sign * 7, 29],
          [j - sign * 1, 39],
        ],
        dark
      );
      line(j, 18, j - sign * 12, 11, bright);
      line(j - sign * 12, 11, j - sign * 4, 34, bright);
      line(j - sign * 9, 15, j - sign * 5, 29, base, 2);
      line(j, 32, j - sign * 4, 32, 'gold', 2);
      line(j - sign * 3, 34, j - sign * 5, 39, 'burnt');
      r(j - sign * 5, 39, 2, 3, 'sand');
    }
    row(x - 22, 50, 45, 'chalk');
    r(x - 22, 51, 45, 4, 'burnt');
    row(x - 22, 51, 45, 'clay');
    r(x - 23, 55, 46, 6, 'deep');
    row(x - 23, 56, 46, base);
    for (let z = -21; z < 24; z += 6) {
      row(x + z, 57, 4, bright);
      dot(x + z + 1, 58, edge);
    }
  }
  for (let x = 8; x < 240; x += 56) {
    r(x - 5, 1, 11, 60, 'ink');
    r(x - 4, 1, 8, 58, 'deep');
    r(x - 3, 1, 5, 58, 'earth');
    r(x - 2, 1, 1, 58, 'clay');
    for (let y of [9, 12, 15, 42, 45, 52, 56]) {
      let w = y === 12 ? 6 : 5;
      r(x - w, y, 2 * w + 1, 3, 'night');
      row(x - w, y, 2 * w + 1, 'burnt');
      row(x - w + 1, y, 5, 'sand');
      if (y === 45 || y === 12) dot(x, y + 1, 'gold');
    }
    if (x === 120) g.lamp(x, 9, 14);
    else {
      for (const y of [22, 29, 36]) {
        oval(x, y, 3, 3, base);
        oval(x, y, 2, 2, bright);
        dot(x, y, edge);
      }
    }
  }
  r(0, 0, 240, 9, 'deep');
  r(0, 1, 240, 6, base);
  for (let i = 0; i < 30; i++) {
    let x = 4 + 8 * i;
    for (let a = -3; a <= 3; a++)
      row(x - 3 + Math.abs(a), 4 + a, 7 - 2 * Math.abs(a), i % 2 === 0 ? dark : bright);
    row(x - 1, 4, 3, edge);
    dot(x, 3, 'chalk');
    dot(x, 5, 'gold');
  }
  row(0, 1, 240, 'peach');
  row(0, 7, 240, 'sand');
  // Broad straw walkway and low rails, posts never intersect a bed.
  r(0, 60, 240, 100, light === 2 ? 'deep' : 'earth');
  for (let i = 0; i < 14; i++) {
    let y = 61 + i * 7;
    r(4, y, 232, 6, light === 2 ? 'earth' : season === 2 ? 'burnt' : 'clay');
    row(4, y, 232, light === 2 ? 'burnt' : 'peach');
    for (let j = 0; j < 30; j++)
      row(5 + rnd(228), y + 1 + rnd(5), 1 + rnd(5), j % 2 ? 'peach' : 'burnt');
  }
  for (let k = 0; k < 4; k++) {
    let x = spot(k)[0];
    polygon(
      [
        [x - 19, 60],
        [x + 18, 60],
        [x + 6, 70],
        [x - 22, 70],
      ],
      light === 2 ? 'burnt' : 'peach'
    );
    for (let i = 0; i < 12; i++) dot(x - 16 + rnd(31), 60 + rnd(9), 'sand');
  }
  // Rugs mark the path from the bed to the window.
  let carpet = kind === 0 || kind === 3;
  r(7, 98, 226, 12, 'deep');
  r(7, 99, 226, 9, dark);
  for (const y of [99, 107]) row(8, y, 224, bright);
  for (let u = 10; u < 231; u += 4) {
    dot(u, 100, edge);
    dot(u, 106, edge);
    if (carpet) {
      let n = u % 8 ? 1 : 0;
      for (let k = 0; k < 4; k++) dot(u + k, 103 + (k > 1 ? 1 : -1) * (n ? 1 : -1), bright);
    } else if (kind === 4 || kind === 2) {
      for (let k = -2; k < 3; k++)
        row(u - 2 + Math.abs(k), 103 + k, 5 - 2 * Math.abs(k), u % 8 > 4 ? bright : base);
      dot(u, 103, edge);
    } else {
      r(u, 102, 2, 3, u % 8 > 4 ? bright : base);
      row(u - 1, 103, 4, edge);
    }
  }
  for (let i = 0; i < 4; i++) {
    const x = spot(i)[0];
    r(x - 8, 99, 17, 9, 'ink');
    r(x - 7, 99, 15, 8, base);
    if (i === 0) {
      for (let a = 0; a < 3; a++)
        for (let j = 0; j < 3; j++) row(x - 6 + 4 * a, 100 + 2 * j, 3, 'aqua');
    } else if (i === 1) {
      r(x - 3, 101, 7, 5, 'saffron');
      r(x - 1, 100, 3, 5, 'paper');
      row(x - 4, 100, 9, 'gold');
    } else if (i === 2) {
      for (let a of [-3, 3]) {
        oval(x + a, 103, 2, 2, 'pink');
        dot(x + a, 103, 'gold');
      }
    } else {
      r(x, 102, 1, 4, 'sand');
      oval(x, 102, 4, 2, 'pear');
      row(x - 2, 101, 4, 'lime');
    }
  }
  for (const x of [0, 234]) {
    r(x, 55, 6, 104, 'night');
    r(x + 1, 60, 4, 99, 'burnt');
    r(x + 1, 60, 1, 99, 'sand');
  }
  r(0, 151, 240, 9, 'night');
  r(2, 152, 236, 5, 'earth');
  row(2, 152, 236, 'sand');
  for (let i = 1; i < 239; i += 7) r(i, 154, 5, 2, 'burnt');
  for (let i = 8; i < 240; i += 56) {
    for (let y of [98, 146]) {
      r(i - 3, y - 8, 7, 12, 'night');
      r(i - 2, y - 8, 5, 10, 'burnt');
      r(i - 2, y - 8, 1, 9, 'peach');
      r(i - 3, y - 9, 7, 3, 'earth');
      row(i - 3, y - 9, 7, 'sand');
      dot(i, y - 3, 'gold');
    }
  }
  if (kind === 1 || kind === 4) {
    // Shaded eaves of the stables.
    for (let i = 0; i < 4; i++) {
      let x = spot(i)[0];
      for (let n = -20; n < 20; n += 8) {
        r(x + n, 8, 8, 5, base);
        row(x + n, 8, 8, edge);
        polygon(
          [
            [x + n, 12],
            [x + n + 7, 12],
            [x + n + 4, 17],
          ],
          n % 3 === 0 ? 'gold' : bright
        );
        dot(x + n + 4, 17, 'chalk');
      }
    }
  }
  if (kind === 0 || kind === 3)
    for (let i = 0; i < 4; i++) {
      let x = spot(i)[0];
      for (let j = 0; j < 16; j++) line(x - 22 + 3 * j, 9, x - 23 + 3 * j, 9 + rnd(5), 'sand');
    }
  record(homes[kind], 2, 0, 236, 59);
}
function bundle(g, kind, x, y, style) {
  const { r, row, line, dot, oval } = g;
  const [dark, base, bright, edge] = trim[style];
  if (kind === 0 || kind === 3 || kind === 6) {
    oval(x, y - 3, 6, 4, 'deep');
    r(x - 5, y - 8, 11, 6, 'burnt');
    for (let z = 0; z < 3; z++) row(x - 5, y - 3 - z * 2, 11, z % 2 ? 'clay' : 'sand');
    oval(x, y - 9, 6, 2, 'earth');
    if (kind === 0)
      for (let i = -2; i <= 2; i++) line(x + i, y - 8, x + i * 3, y - 14 - Math.abs(i), 'pear');
    if (kind === 3) {
      oval(x, y - 11, 4, 5, 'sand');
      oval(x, y - 10, 3, 4, 'night');
      row(x - 4, y - 10, 8, 'peach');
    }
    if (kind === 6)
      for (let i = -1; i <= 1; i++) oval(x + i * 3, y - 9 - Math.abs(i), 1, 2, 'white');
  } else if (kind === 1) {
    oval(x, y - 7, 6, 8, 'night');
    oval(x, y - 7, 4, 7, 'saffron');
    oval(x, y - 6, 3, 6, 'earth');
    r(x - 3, y - 8, 7, 3, 'deep');
    row(x - 3, y - 8, 7, 'paper');
    r(x - 6, y - 4, 3, 3, 'gold');
  } else if (kind === 5) {
    oval(x, y - 5, 5, 5, 'bank');
    r(x - 5, y - 10, 11, 8, 'lake');
    for (const i of [-11, -3]) row(x - 5, y + i, 11, 'blue');
    r(x - 3, y - 13, 7, 4, 'pool');
    row(x - 4, y - 14, 9, 'spray');
    r(x - 3, y - 10, 2, 6, 'aqua');
  } else if (kind === 2) {
    for (let j = 0; j < 2; j++) {
      oval(x - 2 * j, y - 4 - j * 6, 6, 4, 'plum');
      oval(x - 2 * j, y - 5 - j * 6, 6, 4, 'chalk');
      for (let i = 0; i < 3; i++)
        line(x - 4 + i * 3 - 2 * j, y - 7 - j * 6, x - 2 + i * 3 - 2 * j, y - 3 - j * 6, 'sand');
      dot(x - 2 * j, y - 7 - j * 6, 'white');
    }
  } else {
    r(x - 6, y - 11, 13, 11, dark);
    r(x - 6, y - 10, 11, 8, base);
    for (let i = 0; i < 3; i++) row(x - 6, y - 10 + i * 3, 12, bright);
    r(x - 3, y - 10, 1, 10, edge);
    r(x + 3, y - 10, 1, 10, edge);
  }
}
function stall(g, v, j, item) {
  const { r, row, line, oval, dot, record } = g;
  const [x, y] = spot(j),
    s = j < 4 ? 0 : 1,
    choice = v.focus === j;
  const [dark, middle, bright, edge] = trim[item?.weave ?? v.style];
  r(x - 22, y - 14, 46, 24, 'night');
  r(x - 23, y - 15, 46, 22, dark);
  r(x - 22, y - 14, 44, 19, middle);
  r(x - 20, y - 12, 40, 16, bright);
  for (let z = 0; z < 9; z++) {
    const a = x - 20 + z * 5;
    row(a, y - 14, 3, edge);
    row(a, y + 5, 3, edge);
    if (z % 2 === 0) row(a - 1, y + 7, 3, 'ink');
  }
  if (item?.bed) {
    const bird = [0, 3, 6].includes(v.kind);
    if (bird) {
      for (let k = 0; k < 3; k++) oval(x, y - 3 - k, 16 - k, 8 - k, ['earth', 'burnt', 'sand'][k]);
      oval(x, y - 5, 13, 6, 'earth');
    } else r(x - 19, y - 11, 38, 16, 'sand');
    for (let k = 0; k < 46; k++) {
      const a = ((k * 13 + j * 3) % (bird ? 28 : 35)) - (bird ? 14 : 17),
        b = (k * 7 + j * 9) % 13;
      line(
        x + a,
        y + 3 - b,
        x + a + (k % 3) - 1,
        y + 2 - b,
        k % 4 ? (b % 2 ? 'gold' : 'peach') : 'chalk'
      );
    }
  }
  r(x - 22, y + 6, 45, 3, 'earth');
  row(x - 22, y + 6, 45, 'peach');
  if (choice || v.destination === j) {
    const tone = choice ? 'paper' : 'aqua';
    const vleft = x - 23;
    r(vleft, y + 8, 47, 3, 'ink');
    r(vleft, y + 8, 47, 2, tone);
    if (choice) {
      g.polygon(
        [
          [x - 4, y + 8],
          [x + 4, y + 8],
          [x, y + 13],
        ],
        'gold'
      );
      row(x - 4, y + 8, 9, 'paper');
    }
    for (const a of [-1, 1])
      for (const b of [-1, 1]) {
        let u = x + 23 * a,
          w = y - 4 + 14 * b;
        line(u, w, u - 6 * a, w, 'night', 2);
        line(u, w, u, w - 5 * b, 'night', 2);
        line(u, w, u - 6 * a, w, tone);
        line(u, w, u, w - 5 * b, tone);
      }
  }
  if (item?.feature != null) {
    const u = x - 20;
    if (item.feature === 0) {
      oval(u, y - 9, 5, 3, 'night');
      r(u - 4, y - 11, 9, 3, 'lake');
      oval(u, y - 12, 5, 2, 'bank');
      oval(u, y - 12, 4, 1, 'blue');
      dot(u - 1, y - 12, 'white');
    } else if (item.feature === 1) {
      // Its holder is fixed to the outer rail.
      r(u - 1, y - 24, 3, 16, 'deep');
      row(u - 4, y - 24, 9, 'sand');
      g.lamp(u, y - 24, 3);
    } else if (item.feature === 2) {
      r(u - 4, y - 13, 9, 5, 'earth');
      row(u - 4, y - 13, 9, 'sand');
      g.plant(u, y - 14, 8, 'cedar', 'pear', true);
    } else {
      r(u - 3, y - 22, 7, 14, 'deep');
      r(u - 2, y - 21, 5, 13, 'cedar');
      for (let dy = 0; dy < 4; dy++) row(u - 3, y - 21 + 3 * dy, 7, 'pear');
    }
  }
  if (item?.fed) {
    const u = x + 16;
    r(u - 5, y - 2, 11, 6, 'night');
    r(u - 4, y - 1, 9, 4, 'burnt');
    row(u - 5, y - 1, 11, 'peach');
    oval(u, y - 3, 6, 2, 'earth');
    oval(u, y - 3, 5, 1, 'gold');
    row(u - 3, y - 4, 4, 'chalk');
  }
  if (item?.rested) {
    const u = x + 16;
    oval(u, y - 19, 4, 4, dark);
    oval(u, y - 20, 3, 3, 'gold');
    line(u - 2, y - 20, u, y - 18, 'forest');
    line(u, y - 18, u + 3, y - 22, 'forest');
  }
  record((s ? 'Rail' : 'Window') + ' bed ' + (j + 1), x - 23, y - 18, 47, 30);
}
const feet = [22, 30, 23, 23, 30, 26, 23];
function occupant(ctx, art, g, v, j, item) {
  const id = paddockIds[v.kind],
    img = art?.[wildSprites[id]],
    [x, y] = spot(j);
  const t = Math.floor((v.frame + item.id * 4) / 7) % 2;
  const w = spriteSize(id);
  // The camel frames are wide but exactly as high as the horse frames.
  const factor = item.young ? 0.72 : 1;
  const a = Math.round(w * factor),
    b = Math.round(32 * factor);
  const u = x - Math.floor(a / 2) + (v.kind === 4 ? 5 : v.kind === 1 ? 1 : 0),
    z = y - Math.round(feet[v.kind] * factor);
  if (img) {
    const colour = coatFilter(id, item.coat);
    ctx.filter = colour;
    ctx.drawImage(img, w * t, 0, w, 32, u, z, a, b);
    ctx.filter = 'none';
  } else {
    g.oval(x, y - 5, 7, 7, 'deep');
    g.oval(x, y - 6, 6, 6, 'chalk');
    for (let i = 0; i < 1 + (item.id % 4); i++) g.dot(x - 3 + i * 2, y - 6, 'night');
  }
  if (item.soothe > 0 && v.frame % 32 < 10) {
    let dx = x + 7,
      dy = y - 16 - Math.floor((v.frame % 32) / 2);
    g.row(dx - 2, dy, 5, 'paper');
    g.r(dx, dy - 2, 1, 5, 'paper');
    g.dot(dx, dy, 'gold');
  }
  g.record('Resident ' + (item.id + 1), u, z, a, b);
}
export function paintRoom(ctx, art, data, take) {
  const v = { style: 0, kind: 0, light: 0, season: 0, focus: 0, frame: 0, items: [], ...data };
  const plot = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(x, y, w, h);
  };
  const g = chisels(studio(plot, wash[v.light], take, roomSize));
  beyond(g, v);
  barn(g, v);
  for (let j = 0; j < 8; j++) {
    let item = v.items[j];
    stall(g, v, j, item);
    if (item) occupant(ctx, art, g, v, j, item);
    else if (j >= 4 && j % 2 === 1) {
      const [x, y] = spot(j);
      bundle(g, v.kind, x, y, v.style);
    }
  }
  for (let x = 16; x < 231; x += 16) {
    if (x < 86 || x > 148) g.row(x, 154, 8, 'peach');
  }
}
