// The master has a plane. His former pupil has a saw. A removable
// cedar board hangs from two hooks. Nothing is painted on either shop.
import { studio } from '../art/folio/paper.js';
import { chisels } from '../art/folio/tools.js';
function road(g) {
  const { r, oval, sky, rampart, row, strata, record, plant, line, rnd } = g;
  sky(41);
  oval(129, 18, 11, 11, 'paper');
  rampart(41, 'far', 'peach', 'rock', 'gold');
  r(0, 41, 240, 47, 'peach');
  for (let i = 0; i < 5; i++) {
    let z = 43 + 7 * i + ((i * i) >> 1);
    row(0, z, 240, 'clay');
    row(0, z + 1, 240, 'sand');
    for (let x = (i % 2) * 12; x < 240; x += 16 + 3 * i)
      line(x, z, x + Math.floor((x - 120) / 18), z + 6 + i, 'clay');
  }
  strata(0, 56, 240, 32, 'clay', 'chalk', 70);
  for (let i = 0; i < 12; i++) {
    const x = 118 + rnd(10),
      y = 40 + i * 4;
    row(x, y, 2 + rnd(4), 'chalk');
  }
  for (let x of [1, 237]) plant(x, 86, 12, 'forest', 'pear', true);
  record('Paved street between the shops', 107, 41, 26, 47);
}
function plane(g, x, y) {
  const { r, line, row } = g;
  r(x - 10, y - 1, 21, 5, 'ink');
  row(x - 9, y + 2, 19, 'gold');
  r(x - 9, y, 18, 2, 'peach');
  line(x - 2, y - 5, x + 2, y, 'ink', 2);
  line(x, y - 5, x + 3, y, 'paper');
  r(x - 7, y - 5, 2, 5, 'deep');
  r(x - 8, y - 6, 4, 3, 'sand');
  r(x + 6, y - 3, 2, 3, 'chalk');
}
function saw(g, x, y) {
  const { r, polygon, dot, row } = g;
  polygon(
    [
      [x - 10, y - 3],
      [x + 8, y - 3],
      [x + 8, y + 1],
      [x - 10, y + 4],
    ],
    'ink'
  );
  polygon(
    [
      [x - 10, y - 2],
      [x + 7, y - 2],
      [x + 7, y],
      [x - 10, y + 3],
    ],
    'spray'
  );
  row(x - 9, y - 2, 15, 'white');
  for (let a = 0; a < 8; a++) dot(x - 9 + a * 2, y + 3 - (a >> 2), 'ink');
  r(x - 13, y - 5, 6, 10, 'deep');
  r(x - 12, y - 4, 5, 8, 'gold');
  r(x - 11, y - 2, 3, 4, 'earth');
}
function shopfront(g, x, old) {
  const { r, oval, row, line, awning, record, rnd, lamp, plant, dot } = g;
  const hot = old ? 'red' : 'pine',
    light = old ? 'flame' : 'blue';
  r(x - 49, 4, 98, 64, 'deep');
  r(x - 49, 0, 95, 65, 'clay');
  r(x - 46, 0, 87, 63, 'peach');
  for (let j = 0; j < 3; j++) row(x - 48, 1 + j * 4, 96, 'sand');
  r(x - 45, 15, 84, 48, 'earth');
  r(x - 43, 18, 80, 44, 'deep');
  for (let i of [-40, -10, 38]) {
    r(x + i, 18, 5, 48, 'earth');
    r(x + i, 19, 1, 46, 'sand');
  }
  for (let i of [-32, -30, -26, -20, -14]) {
    let z = 27 + rnd(13);
    r(x + i, z, 3, 60 - z, 'clay');
    row(x + i, z, 3, 'gold');
  }
  for (let j = 0; j < 3; j++) row(x - 35, 57 + j * 3, 25, 'sand');
  r(x - 5, 39, 43, 4, 'clay');
  r(x - 5, 40, 44, 1, 'peach');
  for (let j = 0; j < 4; j++) {
    let u = x + 3 + 8 * j;
    const z = 32 + rnd(6);
    r(u, z, 5, 39 - z, 'burnt');
    row(u, z, 5, 'sand');
  }
  r(x - 3, 48, 43, 17, 'earth');
  for (let b = 0; b < 4; b++) row(x - 2, 50 + b * 4, 41, 'clay');
  r(x - 6, 46, 48, 4, 'peach');
  row(x - 6, 46, 48, 'chalk');
  oval(x + 20, 64, 20, 3, 'burnt');
  for (let i of [0, 33]) {
    line(x + i + 3, 54, x + i + 1, 69, 'ink', 3);
    line(x + i + 4, 54, x + i + 2, 68, 'sand');
  }
  r(x - 3, 52, 44, 6, 'burnt');
  row(x - 3, 52, 44, 'chalk');
  row(x - 3, 53, 44, 'sand');
  if (old) plane(g, x + 16, 48);
  else saw(g, x + 17, 48);
  r(x - 49, 9, 99, 10, hot);
  awning(x - 40, 6, 12, 8, 8, light, hot, 'chalk');
  row(x - 44, 4, 91, 'earth');
  lamp(x - 39, 16, 4);
  const u = x + (old ? -47 : 44);
  oval(u, 68, 8, 3, 'burnt');
  plant(u, 68, 11, 'forest', 'pear', true);
  record(old ? 'The master’s workshop' : 'The former pupil’s workshop', x - 49, 0, 98, 70);
  for (let j = 0; j < 7; j++) dot(x - 25 + j * 3, 65 + rnd(6), 'chalk');
}
function street(g, pos) {
  road(g);
  shopfront(g, 52, true);
  shopfront(g, 188, false);
  const { r, row, record, line, dot } = g;
  r(28, 14, 185, 3, 'deep');
  row(28, 14, 184, 'sand');
  for (let i = 0; i < 3; i++) {
    const x = 52 + 68 * i;
    for (let a of [-1, 1]) {
      r(x + a * 14, 14, 2, 6, 'night');
      dot(x + a * 14, 18, 'gold');
    }
  }
  const u = 52 + 68 * pos;
  for (let a of [-1, 1]) line(u + a * 14, 18, u + a * 16, 26, 'ink');
  r(u - 23, 23, 47, 21, 'ink');
  r(u - 22, 24, 45, 17, 'sand');
  r(u - 21, 25, 43, 15, 'earth');
  r(u - 19, 26, 39, 12, 'pine');
  for (let i of [-17, 15]) r(u + i, 31, 3, 3, 'gold');
  plane(g, u, 33);
  row(u - 19, 39, 39, 'chalk');
  record('Hanging sign with the plane', u - 23, 23, 47, 21);
}
function bench(g, pos) {
  const { r, row, line, record, oval, strata, sky, rampart, lamp, textile, plant, dot } = g;
  sky(30);
  oval(89, 12, 7, 7, 'chalk');
  rampart(31, 'rock', 'peach', 'steep', 'gold');
  r(0, 28, 240, 25, 'deep');
  r(0, 28, 240, 4, 'burnt');
  row(0, 28, 240, 'chalk');
  row(0, 32, 240, 'earth');
  for (let i = 0; i < 3; i++) {
    const u = 9 + i * 109;
    r(u - 4, 0, 9, 32, 'deep');
    r(u - 3, 0, 4, 29, 'clay');
    for (let j of [1, 24]) {
      r(u - 6, j, 13, 3, 'peach');
      row(u - 6, j, 13, 'gold');
    }
  }
  for (let x of [27, 207]) {
    r(x - 5, 0, 11, 2, 'deep');
    lamp(x, 0, 8);
  }
  r(0, 43, 240, 45, 'burnt');
  for (let j = 0; j < 6; j++) {
    const y = 42 + j * 8;
    row(0, y, 240, 'deep');
    row(0, y + 1, 240, 'peach');
    for (let i = (j % 2) * 29; i < 240; i += 55) r(i, y + 1, 1, 7, 'earth');
  }
  strata(0, 45, 240, 42, 'earth', 'clay', 120);
  textile(15, 57, 210, 30, 'pine', 'cedar', 'sand');
  oval(118, 73, 88, 7, 'night');
  // Two pairs of pegs, underneath the left end and just beyond the centre.
  const legs = [62, 146],
    u = [43, 62, 82][pos];
  for (let x of [u, u + 84]) {
    for (let a of [-1, 1]) {
      const mid = x + a * 9;
      line(mid, 48, mid + 5 * a, 73, 'ink', 5);
      line(mid + 1, 48, mid + 5 * a + 1, 71, 'clay', 3);
      line(mid + 1, 48, mid + 5 * a + 1, 70, 'sand');
      row(mid + 4 * a, 68, 5, 'gold');
    }
    r(x - 14, 47, 34, 7, 'deep');
    r(x - 13, 47, 32, 4, 'peach');
    r(x - 14, 59, 33, 5, 'night');
    r(x - 13, 60, 32, 2, 'clay');
    for (let a of [-1, 1]) {
      const tip = x + a * 8;
      r(tip - 1, 39, 5, 8, 'earth');
      r(tip, 39, 3, 8, 'chalk');
      row(tip - 1, 39, 5, 'paper');
    }
    record('Movable trestle', x - 15, 39, 35, 36);
  }
  r(u + 2, 53, 86, 6, 'earth');
  r(u + 2, 54, 86, 3, 'sand');
  r(22, 29, 191, 9, 'ink');
  r(22, 28, 189, 7, 'peach');
  r(25, 30, 185, 4, 'sand');
  strata(25, 30, 180, 3, 'peach', 'chalk', 51);
  row(22, 28, 189, 'paper');
  for (let x of legs) {
    for (let a of [-1, 1]) {
      const tip = x + a * 8;
      r(tip - 1, 33, 5, 5, 'night');
      row(tip - 1, 33, 5, 'clay');
      if (pos === 1) row(tip, 37, 3, 'paper');
    }
    record('Pair of sockets', x - 10, 33, 23, 5);
  }
  r(1, 0, 238, 3, 'deep');
  row(3, 2, 234, 'clay');
  for (let u of [38, 196]) {
    r(u - 1, 0, 4, 39, 'deep');
    r(u, 2, 2, 36, 'peach');
    r(u - 2, 0, 6, 4, 'saffron');
    row(u - 1, 1, 4, 'paper');
    row(u - 1, 37, 4, 'gold');
    r(u - 2, 19, 6, 3, 'earth');
    row(u - 2, 20, 6, 'gold');
    record('Lifting strap', u - 1, 0, 4, 39);
  }
  for (let x of [7, 232]) {
    oval(x, 65, 6, 2, 'earth');
    r(x - 4, 58, 9, 7, 'pine');
    r(x - 5, 57, 11, 2, 'gold');
    plant(x, 57, 9, 'cedar', 'pear', true);
  }
  for (let j = 0; j < 9; j++) dot(30 + j * 8, 81, 'gold');
  record('A board above four pegs', 22, 28, 190, 10);
}
export function paintMaster(plot, part, pos, take) {
  const g = chisels(studio(plot, part ? 'palace' : 'market', take));
  if (part) bench(g, pos);
  else street(g, pos);
}
