// The learner's desk, the mediation room and the open road. Source pixels only.
// Props and the cast are painted in the same depth order in the game and stills.
import { studio, size } from '../art/folio/paper.js';
import { chisels } from '../art/folio/tools.js';
import { paintMarkersRoom } from './fields/markers.js';
import { paintLeafRoom } from './fields/leaf.js';
import { paintTeacherRoom } from './fields/teacher.js';
import { paintFishRoom } from './fields/fish.js';
import { paintSealRoom } from './fields/seal.js';
import { paintRecipeRoom } from './fields/recipe.js';
import { paintContractRoom } from './fields/contract.js';
import { paintRimRoom } from './fields/rim.js';
import { shadedCourt } from './lastNod.js';
export { size };
function joinery(g, x, y, w, h, c, light = 'peach') {
  const { r, row, dot } = g;
  r(x, y, w, h, 'ink');
  r(x + 1, y + 1, w - 2, h - 2, 'earth');
  r(x + 2, y + 2, w - 4, h - 4, c);
  row(x + 1, y + 1, w - 2, light);
  r(x + 1, y + 2, 1, h - 4, 'clay');
  row(x + 2, y + h - 3, w - 4, 'burnt');
  dot(x + 1, y + 1, 'chalk');
}
function star(g, x, y, v, c, o) {
  const { r, polygon, dot } = g;
  const d = Math.ceil(0.55 * v);
  polygon(
    [
      [x, y - v],
      [x + v, y],
      [x, y + v + 1],
      [x - v, y],
    ],
    c
  );
  r(x - d, y - d, 2 * d + 1, 2 * d + 1, c);
  r(x - 1, y - 2, 3, 5, o);
  r(x - 2, y - 1, 5, 3, o);
  dot(x, y, 'paper');
}
function rug(g, x, y, w, h, a, b, c) {
  const { r, row, record, dot } = g;
  record('Woven mat', x - 1, y, w + 2, h);
  r(x, y, w, h, 'deep');
  r(x + 1, y + 1, w - 2, h - 2, b);
  r(x + 2, y + 2, w - 4, h - 4, a);
  for (const j of [x - 1, x + w])
    for (let k = y + 1; k < y + h; k += 2) dot(j, k, k % 3 ? 'sand' : b);
  for (const j of [y + 4, y + h - 6]) {
    row(x + 5, j + 1, w - 10, c);
    for (let i = x + 7; i < x + w - 4; i += 7) {
      r(i, j, 2, 3, b);
      dot(i, j + 1, 'gold');
    }
  }
  for (let j = y + 8; j < y + h - 5; j += 5)
    for (const i of [x + 4, x + w - 6]) {
      r(i, j, 2, 2, b);
      dot(i + 1, j, 'chalk');
    }
}
function shelf(g, x, y, w) {
  const { r, row, dot, rnd, record } = g;
  record('Shelf of tied books', x, y, w, 40);
  r(x + 2, y + 4, w + 2, 37, 'night');
  joinery(g, x, y, w, 40, 'deep');
  r(x - 1, y, w + 2, 4, 'ink');
  row(x, y + 1, w, 'gold');
  row(x, y + 2, w, 'clay');
  for (let j = 0; j < 2; j++) {
    const z = y + 15 + j * 12;
    for (let step = 0; step < 2; step++) {
      const left = x + 4 + (step * (w - 6)) / 2,
        end = left + (w - 6) / 2 - 2;
      for (let a = left; a < end - 1; ) {
        const len = 6 + rnd(4),
          width = Math.min(2 + rnd(3), end - a);
        const c = ['red', 'pine', 'plum', 'burnt', 'lake', 'leaf'][rnd(6)];
        r(a, z - len, width, len, c);
        row(a, z - len, width, 'peach');
        r(a, z - len + 1, 1, len - 1, 'clay');
        row(a, z - 3, width, 'gold');
        if (width > 2) dot(a + 2, z - len + 2, 'chalk');
        a += width + 1;
      }
    }
    r(x + 2, z, w - 4, 3, 'earth');
    row(x + 2, z, w - 4, 'sand');
  }
  r(x + w / 2 - 1, y + 3, 2, 26, 'clay');
  for (let i = 0; i < 2; i++) {
    const a = x + 2 + (i * (w - 4)) / 2;
    joinery(g, a, y + 29, (w - 4) / 2, 9, 'burnt', 'clay');
    r(a + (w - 4) / 4 - 1, y + 32, 3, 2, 'deep');
    row(a + (w - 4) / 4 - 1, y + 32, 2, 'gold');
  }
}
function tile(g, x, y, moon = false) {
  const { oval } = g;
  joinery(g, x, y, 16, 14, moon ? 'bank' : 'berry', 'sand');
  oval(x + 8, y + 6, 4, 4, 'gold');
  if (moon) oval(x + 10, y + 5, 4, 4, 'bank');
  else {
    oval(x + 8, y + 6, 3, 3, 'flame');
    oval(x + 8, y + 6, 2, 2, 'chalk');
  }
}
function floor(g, court) {
  const { r, row, dot, rnd } = g;
  const unit = court ? 17 : 29;
  r(0, 42, 240, 46, court ? 'earth' : 'deep');
  for (let y = 42, j = 0; y < 88; y += 7, j++) {
    for (let x = -(j % 2) * Math.floor(unit / 2); x < 240; x += unit) {
      const t = court ? ['sand', 'chalk', 'sand', 'peach'] : ['burnt', 'earth', 'burnt', 'clay'];
      r(x, y, unit - 1, 6, t[rnd(4)]);
      row(x, y, unit - 1, court ? 'paper' : 'peach');
      row(x + 4, y + 2, unit - 10, court ? 'sand' : 'clay');
      dot(x + 2, y + 2, 'earth');
    }
  }
}
function arches(g, court) {
  const { r, row, oval, dot, polygon, sky, rampart, lamp, record } = g;
  sky(39, court ? 0 : 40);
  oval(125, 16, 7, 7, court ? 'chalk' : 'paper');
  if (!court) oval(128, 14, 6, 6, 'sky');
  rampart(42, 'far', 'peach', 'rock', 'gold');
  for (const [x, y] of [
    [68, 21],
    [155, 19],
    [186, 27],
  ]) {
    r(x, y, 6, 22, 'steep');
    oval(x + 3, y, 4, 4, 'lake');
    r(x + 2, y - 7, 1, 4, 'gold');
    row(x - 1, y + 2, 8, 'sand');
    r(x + 2, y + 6, 2, 5, 'chalk');
  }
  for (let i = 0; i < 2; i++) {
    const x = i ? 165 : 79;
    g.palm(x, 42, 13, i ? 3 : -2, 7, 'forest', 'pine', 'leaf', 'pear');
  }
  const base = court ? 'paper' : 'burnt',
    side = court ? 'sand' : 'earth';
  for (const x of [0, 193]) r(x, 0, 47, 43, side);
  for (const x of [42, 94, 146]) {
    record('Opening onto the rooftops', x, 4, 52, 37);
    for (let i = 0; i < 52; i++) {
      const d = Math.abs(i - 26),
        y = 5 + Math.floor((d * d) / 40 + d * 0.25);
      r(x + i, 0, 1, y, base);
      r(x + i, y, 1, 4, 'deep');
      dot(x + i, y + 1, 'gold');
    }
  }
  for (const x of [42, 94, 146, 198]) {
    r(x - 5, 10, 11, 33, 'ink');
    r(x - 4, 10, 9, 30, 'clay');
    r(x - 3, 10, 6, 30, base);
    r(x - 2, 10, 2, 30, 'chalk');
    joinery(g, x - 7, 21, 15, 7, court ? 'lake' : 'red', 'gold');
    joinery(g, x - 6, 35, 13, 7, 'burnt', 'gold');
    star(g, x, 12, 5, court ? 'pine' : 'berry', 'gold');
  }
  r(0, 39, 240, 6, 'ink');
  row(0, 40, 240, 'gold');
  r(0, 41, 240, 2, court ? 'lake' : 'plum');
  for (let k = 1; k < 240; k += 5) dot(k, 41, 'chalk');
  if (court) {
    for (const x of [1, 200]) {
      rug(g, x, 1, 38, 39, 'bank', 'gold', 'lake');
      star(g, x + 19, 19, 12, 'lake', 'gold');
      star(g, x + 19, 19, 7, 'gold', 'pine');
    }
    for (const x of [65, 160])
      polygon(
        [
          [x, 45],
          [x + 24, 45],
          [x + 51, 88],
          [x + 21, 88],
        ],
        'chalk'
      );
  } else {
    shelf(g, 2, 6, 36);
    shelf(g, 202, 6, 36);
    joinery(g, 50, 8, 39, 30, 'forest');
    r(53, 12, 33, 22, 'pine');
    r(56, 13, 1, 17, 'cedar');
    for (let y = 16; y < 31; y += 6) {
      row(61, y, 17, 'spray');
      r(79, y, 3, 2, 'chalk');
      dot(66, y - 2, 'paper');
      row(59, y + 2, 8, 'blue');
    }
    r(53, 35, 34, 2, 'clay');
    r(69, 34, 6, 2, 'paper');
    record('The lesson board', 50, 8, 39, 30);
  }
  r(0, 0, 240, 4, 'ink');
  row(0, 0, 240, 'earth');
  row(0, 1, 240, 'peach');
  row(0, 4, 240, 'gold');
  for (let x = 4; x < 240; x += 12) {
    r(x - 2, 1, 5, 3, 'deep');
    row(x - 1, 1, 3, 'gold');
    dot(x, 3, 'sand');
  }
  for (const x of court ? [49, 94, 146, 191] : [42, 96, 146, 198]) {
    lamp(x, 2, x === 42 || x === 198 ? 12 : 7);
  }
}
function desk(g, x, y, w) {
  const { r, row, oval, record, dot } = g;
  record('Writing desk', x, y, w, 24);
  oval(x + w / 2 + 1, y + 22, w / 2 + 3, 3, 'deep');
  for (const u of [x + 2, x + w - 6]) {
    r(u, y + 10, 5, 14, 'ink');
    r(u + 1, y + 11, 3, 11, 'earth');
    row(u + 1, y + 20, 3, 'sand');
  }
  joinery(g, x, y, w, 19, 'clay');
  r(x + 2, y + 12, w - 4, 5, 'burnt');
  row(x + 1, y + 12, w - 2, 'sand');
  for (let i = x + 5; i < x + w - 3; i += 4) dot(i, y + 14, 'peach');
}
function book(g, x, y, w = 12) {
  const { r, row, dot, record } = g;
  record('An open book', x, y, w, 8);
  r(x, y + 1, w, 8, 'ink');
  r(x + 1, y, w - 2, 7, 'sand');
  r(x + 1, y, w - 3, 6, 'paper');
  r(x + Math.floor(w / 2), y, 1, 8, 'burnt');
  for (let i = 0; i < 2; i++) {
    row(x + 2 + i * Math.floor(w / 2), y + 2, Math.floor(w / 2) - 3, 'earth');
    row(x + 2 + i * Math.floor(w / 2), y + 4, Math.floor(w / 2) - 4, 'clay');
  }
  dot(x + 2, y + 6, 'red');
}
function attendant(g, actor, name, x, y, n, face) {
  g.oval(x + 8, y + 23, 9, 2, 'deep');
  g.record(name, x, y, 16, 24);
  actor(n, face, x, y);
}
function hearing(g, visit, actor, player, reverse = false) {
  const { r, row, dot, oval } = g;
  floor(g, true);
  arches(g, true);
  rug(g, 27, 46, 186, 42, 'berry', 'gold', 'clay');
  rug(g, 81, 48, 78, 39, 'bank', 'chalk', 'blue');
  for (const x of [47, 193]) {
    star(g, x, 65, 10, 'burnt', 'chalk');
    star(g, x, 65, 6, 'gold', 'berry');
  }
  attendant(g, actor, reverse ? 'You' : 'Sadiqa', 112, 27, reverse ? player : 285, 0);
  for (const [x, n] of [
    [59, 45],
    [167, 44],
  ]) {
    attendant(g, actor, 'Witness', x, 44, n, x < 100 ? 2 : 1);
  }
  desk(g, 93, 46, 54);
  book(g, 113, 48, 15);
  for (const x of [101, 133]) {
    r(x, 49, 7, 6, 'earth');
    r(x, 48, 6, 5, 'chalk');
    row(x + 1, 50, 4, 'burnt');
  }
  if (visit) {
    oval(104, 51, 2, 2, 'red');
    dot(103, 50, 'peach');
    row(134, 51, 5, 'pine');
  }
  if (reverse) {
    // Three separate places and three acknowledgements, counted from the right.
    for (let j = 0; j < 3; j++) {
      const x = 134 - j * 14;
      oval(x, 60, 4, 2, 'ink');
      oval(x, 59, 3, 2, j < visit ? 'gold' : 'earth');
      if (j < visit) row(x - 1, 58, 3, 'paper');
    }
    g.line(115, 54, 124, 55, 'cedar');
    g.line(117, 55, 112, 63, 'leaf');
    g.line(127, 52, 129, 44, 'gold');
    g.record('Nods heard', 102, 57, 37, 5);
  }
  attendant(g, actor, reverse ? 'Sadiqa' : 'You', 112, 62, reverse ? 285 : player, 3);
}
function onTheBench(g, ending, actor, player) {
  const { r, row, oval, dot } = g;
  shadedCourt(g, 2);
  rug(g, 72, 71, 87, 17, 'forest', 'gold', 'pine');
  for (const x of [142, 148, 154]) {
    if (ending === 0) {
      oval(x, 81, 3, 2, 'earth');
      oval(x, 80, 2, 2, 'gold');
      dot(x - 1, 79, 'chalk');
    } else {
      r(x - 2, 76, 5, 7, 'burnt');
      r(x - 2, 75, 4, 6, 'paper');
      row(x - 1, 77, 2, 'clay');
    }
  }
  // All four places carry the same shade. The player is always in the middle.
  attendant(g, actor, 'Sadiqa', 86, 44, 285, 2);
  attendant(g, actor, 'Carpenter', 129, 44, 44, 1);
  attendant(g, actor, 'You', 108, 42, player, 0);
  oval(114, 66, 8, 2, 'pine');
  row(109, 65, 10, 'blue');
  r(103, 61, 25, 5, 'deep');
  book(g, 105, 58, 20);
  r(110, 64, 9, 1, 'pine');
  g.line(117, 64, 124, 69, 'cedar');
  oval(116, 82, 15, 4, 'berry');
  oval(116, 81, 14, 3, 'red');
  row(103, 81, 26, 'pink');
  attendant(g, actor, 'Umm Marwan', 108, 60, 45, 3);
  g.record('The new letter', 105, 58, 20, 8);
}
function classRoom(g, progress, actor, player) {
  const { r, row, dot, oval } = g;
  floor(g, false);
  arches(g, false);
  rug(g, 63, 45, 113, 42, 'bank', 'gold', 'cedar');
  for (const x of [76, 162]) {
    star(g, x, 66, 9, 'pine', 'gold');
    star(g, x, 66, 5, 'gold', 'lake');
  }
  attendant(g, actor, 'Tasnim', 112, 27, 43, 0);
  desk(g, 98, 46, 44);
  book(g, 111, 48, 14);
  for (let j = 0; j < 3; j++) {
    const x = 101 + 6 * j;
    r(x, 59, 5, 3, 'deep');
    r(x, 59, 4, 2, j < progress ? 'gold' : 'earth');
    dot(x, 59, j < progress ? 'paper' : 'clay');
  }
  r(132, 50, 5, 5, 'bank');
  row(132, 50, 4, 'sky');
  g.line(134, 51, 137, 45, 'chalk');
  for (const x of [161, 181]) {
    r(x, 5, 1, 12, 'ink');
    r(x + 1, 5, 1, 12, 'gold');
  }
  joinery(g, 154, 14, 36, 18, 'deep');
  tile(g, 155, 16);
  tile(g, 173, 16, true);
  for (const [x, n] of [
    [9, 44],
    [187, 45],
  ]) {
    attendant(g, actor, x < 120 ? 'Hamid' : 'Wafa', x + 15, 37, n, 0);
    desk(g, x, 56, 44);
    book(g, x + 16, 58);
    r(x + 4, 60, 6, 5, 'pine');
    row(x + 4, 60, 6, 'gold');
  }
  attendant(g, actor, 'You', 112, 62, player, 3);
  for (const x of [48, 187]) {
    oval(x, 41, 6, 3, 'deep');
    r(x - 4, 36, 8, 6, 'earth');
    r(x - 4, 37, 7, 3, 'clay');
    r(x - 5, 35, 10, 3, 'burnt');
    row(x - 5, 35, 10, 'gold');
    g.plant(x, 35, 8, 'forest', 'pear', true);
    g.record('Window box', x - 6, 26, 12, 17);
  }
}
function traces(g, map) {
  const { r, dot, row, oval, record, line } = g;
  if (map) {
    // Omar's timber window frames a corner of the lake and the new map.
    r(177, 32, 63, 56, 'deep');
    r(179, 34, 61, 54, 'clay');
    for (let y = 34; y < 88; y += 7) {
      row(179, y, 61, 'earth');
      row(179, y + 1, 61, 'peach');
    }
    r(175, 29, 65, 7, 'deep');
    r(176, 30, 64, 3, 'burnt');
    row(178, 30, 62, 'sand');
    for (let x = 177; x < 240; x += 4) r(x, 30, 2, 5, 'peach');
    r(180, 41, 22, 25, 'night');
    r(181, 42, 20, 11, 'pool');
    r(181, 53, 20, 9, 'pear');
    for (const k of [0, 1, 2]) row(184 + 5 * k, 44 + 3 * k, 5, 'aqua');
    r(190, 42, 2, 20, 'earth');
    row(181, 49, 20, 'earth');
    row(179, 63, 23, 'sand');
    r(206, 39, 32, 40, 'earth');
    r(205, 38, 31, 39, 'paper');
    for (let j = 0; j < 5; j++) {
      const y = 42 + j * 4,
        x = 215 + (j === 2 ? 7 : 0);
      row(211, y, 19, 'sand');
      dot(x, y, 'forest');
      if (j < 4) line(x, y + 1, 215 + (j === 1 ? 7 : 0), y + 4, 'leaf', 2);
    }
    for (let x of [208, 232]) {
      oval(x, 40, 1, 1, 'deep');
      dot(x, 39, 'gold');
    }
    row(210, 67, 22, 'burnt');
    row(210, 72, 22, 'clay');
    record('A map beside the window and room for a name', 180, 38, 57, 39);
  } else {
    oval(224, 72, 32, 10, 'leaf');
    g.polygon(
      [
        [216, 48],
        [239, 48],
        [239, 78],
        [223, 78],
        [208, 68],
      ],
      'pool'
    );
    for (const [x, y] of [
      [222, 50],
      [232, 61],
      [227, 72],
      [214, 53],
      [230, 69],
      [234, 75],
    ]) {
      row(x, y, 7, 'aqua');
      row(x + 3, y + 1, 2, 'spray');
    }
    for (let j = 0; j < 3; j++) {
      const y = 52 + j * 9,
        x = 210 - j * 4;
      r(x, y, 27, 10, 'earth');
      r(x, y, 27, 7, 'peach');
      r(x, y, 27, 5, 'sand');
      row(x, y, 27, 'paper');
      row(x + 7, y + 2, 11, 'chalk');
      r(x + 17, y, 1, 5, 'clay');
      row(x + 3, y + 8, 24, 'burnt');
      oval(x + 1, y + 4, 5, 3, 'leaf');
      oval(x + 1, y + 3, 4, 3, 'clay');
      oval(x, y + 2, 4, 3, 'paper');
      line(x - 2, y + 1, x + 2, y + 4, 'lake');
      row(176 + j * 4, 81 - j * 3, 3, 'burnt');
      row(177 + j * 4, 79 - j * 3, 2, 'burnt');
    }
    g.plant(229, 81, 9, 'forest', 'leaf');
    g.plant(236, 83, 12, 'cedar', 'pear', true);
    record('The three white pebbles by the washing steps', 197, 50, 40, 31);
  }
}
function grove(g, progress, actor, player) {
  const { r, row, sky, rampart, ridge, oval, palm, dot, polygon, plant, rnd } = g;
  sky(41);
  oval(70, 17, 8, 8, 'white');
  ridge(
    36,
    [
      [0, 25],
      [24, 19],
      [52, 31],
      [79, 26],
      [107, 31],
      [144, 16],
      [172, 27],
      [205, 17],
      [239, 28],
    ],
    'far',
    'peach'
  );
  rampart(41, 'sand', 'paper', 'clay', 'paper');
  g.water(39, 58, 'lake', 68);
  r(0, 53, 240, 35, 'pear');
  r(0, 54, 240, 2, 'cedar');
  r(0, 56, 240, 3, 'leaf');
  polygon(
    [
      [77, 88],
      [111, 54],
      [130, 54],
      [161, 88],
    ],
    'sand'
  );
  polygon(
    [
      [100, 88],
      [120, 55],
      [129, 55],
      [142, 88],
    ],
    'chalk'
  );
  for (const [x, h, b, y = 62] of [
    [15, 46, 1],
    [48, 41, -1],
    [85, 41, -5, 74],
    [162, 33, 4, 57],
    [181, 40, 4],
    [214, 44, 4],
  ]) {
    oval(x + 8, y, 17, 3, 'leaf');
    palm(x, y, h, b, 17);
    plant(x - 4, y + 1, 6);
    for (let j = 0; j < 3; j++) r(x + b - 3 + j * 3, y + 2 - h, 2, 3 + (j % 2), 'burnt');
  }
  for (let j = 0; j < 43; j++) {
    const x = rnd(240),
      y = 64 + rnd(24);
    if (x > 83 && x < 156) continue;
    row(x, y, 3, 'leaf');
    if (j % 4 === 0) dot(x, y - 1, 'paper');
  }
  attendant(g, actor, 'Omar', 141, 47, 9, 1);
  attendant(g, actor, 'You', 104, 59, player, 2);
  desk(g, 36, 60, 40);
  book(g, 46, 62, 16);
  if (progress >= 6) return traces(g, progress === 6);
  for (let i = 0; i < Math.min(6, progress); i++) {
    const x = 183 + i * 7;
    g.r(x, 68 + (i % 2), 3, 10, 'earth');
    r(x - 1, 67 + (i % 2), 5, 3, 'red');
    row(x - 1, 67 + (i % 2), 4, 'gold');
  }
}
export function drawRoom(plot, kind, progress, actor, take, player = 0) {
  if (kind === 'markers') return paintMarkersRoom(plot, progress, actor, take, player);
  if (kind === 'leaf') return paintLeafRoom(plot, progress, actor, take, player);
  if (kind === 'teacher') return paintTeacherRoom(plot, progress, actor, take, player);
  if (kind === 'fish') return paintFishRoom(plot, progress, actor, take, player);
  if (kind === 'seal') return paintSealRoom(plot, progress, actor, take, player);
  if (kind === 'recipe') return paintRecipeRoom(plot, progress, actor, take, player);
  if (kind === 'contract') return paintContractRoom(plot, progress, actor, take, player);
  if (kind === 'rim') return paintRimRoom(plot, progress, actor, take, player);
  const palace = ['court', 'chairs', 'shade'].includes(kind);
  const g = chisels(studio(plot, palace ? 'palace' : kind === 'grove' ? 'oasis' : 'library', take));
  if (kind === 'chairs') return hearing(g, progress, actor, player, true);
  if (kind === 'shade') return onTheBench(g, progress, actor, player);
  const draw = kind === 'court' ? hearing : kind === 'grove' ? grove : classRoom;
  draw(g, progress, actor, player);
}
