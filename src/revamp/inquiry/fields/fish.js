// At the Catalogue Hall. The reader's mark is an impression on a slip.
// Keep two steps free between the brass pulls and the end of the runner.
import { trips } from './rounds.js';
import { studio } from '../../art/folio/paper.js';
import { chisels } from '../../art/folio/tools.js';

function wall(g, x, width, phase) {
  const { r, row, dot, rnd, record } = g;
  r(x, 0, width, 52, 'night');
  r(x + 1, 0, width - 2, 50, 'earth');
  r(x + 3, 0, width - 6, 49, 'deep');
  const count = Math.floor((width - 7) / 12);
  for (let level = 0; level < 5; level++) {
    const y = level * 9 + 2;
    for (let n = 0; n < count; n++) {
      const u = x + 4 + n * 12;
      const colour = rnd(6) === 0 ? 'clay' : rnd(3) ? 'burnt' : 'earth';
      r(u, y, 11, 8, colour);
      row(u, y, 10, 'peach');
      r(u, y + 1, 1, 6, 'clay');
      r(u + 3, y + 2, 6, 4, 'deep');
      row(u + 3, y + 2, 5, 'sand');
      row(u + 4, y + 3, 4, rnd(2) ? 'chalk' : 'peach');
      row(u + 4, y + 5, 4, 'gold');
      dot(u + 4, y + 4, 'paper');
      dot(u + 5, y + 6, 'night');
      if (rnd(17) === 1) r(u + 1, y + 2, 1, 3, 'aqua');
    }
    row(x + 2, y + 8, width - 4, 'night');
  }
  for (const u of [x + 1, x + width - 4]) {
    r(u, 0, 3, 51, 'earth');
    r(u, 0, 1, 49, 'peach');
    for (const y of [3, 6, 41, 44, 49]) {
      row(u - 1, y, 5, 'night');
      row(u - 1, y - 1, 5, 'clay');
      dot(u, y - 1, 'gold');
    }
  }
  row(x, 47, width, 'sand');
  row(x, 48, width, 'burnt');
  // Tall ledger alcoves stand at the outer edge. The drawer bases
  // remain visible underneath, level with the windowsill.
  const bay = x === 0 ? 4 : x + 52;
  r(bay, 0, 36, 38, 'ink');
  for (let y of [16, 34]) {
    let a = bay + 2;
    for (let j = 0; j < 7; j++) {
      const w = j % 3 === 0 ? 5 : 4,
        h = 10 + ((x + j * 7 + y) % 5);
      r(a, y - h, w, h, 'night');
      r(a, y - h, w - 1, h, ['lake', 'berry', 'plum', 'cedar', 'clay', 'pool', 'red'][j]);
      row(a, y - h, w - 1, j % 3 === 0 ? 'paper' : 'sand');
      row(a, y - h + 3, w - 1, j % 2 === 0 ? 'peach' : 'blue');
      row(a, y - 3, w - 1, 'sand');
      dot(a + 1, y - 5, 'paper');
      a += w;
    }
    r(bay, y, 36, 3, 'earth');
    row(bay, y, 36, 'sand');
    row(bay + 1, y + 1, 34, 'clay');
  }
  record('Ledgers', bay, 0, 36, 37);
  // An open drawer projects out beneath the row above it.
  if (phase >= 1 && x < 100) {
    const u = x + 52,
      y = 20;
    r(u - 1, y, 13, 12, 'night');
    for (let k = 0; k < 3; k++) {
      r(u + 1, y + k * 3, 9, 4, 'earth');
      row(u + 1, y + k * 3, 8, 'chalk');
      r(u + 2 + k * 2, y + k * 3 - 1, 3, 2, ['berry', 'leaf', 'lake'][k]);
    }
    r(u - 2, y + 8, 15, 10, 'night');
    r(u - 1, y + 8, 13, 8, 'clay');
    row(u - 1, y + 8, 13, 'sand');
    row(u + 2, y + 11, 7, 'earth');
    row(u + 3, y + 12, 6, 'gold');
    record('The drawer left ajar', u - 2, y, 15, 18);
  }
  record('The small drawers', x, 0, width, 52);
}
function mark(g, x, y, k, c, variant = 0) {
  const { line } = g;
  const stroke = (a, b, d, e) =>
    line(x + k * a, y + k * b, x + k * d, y + k * e, c, Math.max(1, k / 2));
  stroke(-6, 0, -3, -2);
  stroke(-3, -2, 0, -2);
  stroke(0, -2, 3, 0);
  stroke(3, 0, 0, 2);
  stroke(0, 2, -3, 2);
  stroke(-3, 2, -6, 0);
  stroke(3, 0, 6, -2);
  stroke(3, 0, 6, 2);
  if (variant !== 1) stroke(6, -2, 6, 2);
  if (variant === 2) stroke(-2, -2, -1, -4);
}
function hall(g, phase) {
  const { r, row, line, dot, rnd, oval, record } = g;
  r(0, 0, 240, 88, 'ink');
  g.sky(33, 12);
  g.rampart(33, 'rock', 'haze', 'steep', 'chalk');
  // A vaulted transom above the last pair of doors.
  for (const x of [96, 141]) {
    r(x, 0, 3, 42, 'night');
    r(x, 0, 1, 42, 'burnt');
    for (let y = 0; y < 39; y += 7) row(x - 2, y + 1, 7, 'clay');
  }
  for (const x of [103, 113, 123, 133]) r(x, 0, 1, 32, 'steep');
  row(98, 14, 44, 'night');
  row(98, 15, 44, 'mid');
  oval(126, 9, 4, 4, 'paper');
  oval(127, 8, 3, 3, 'sky');
  r(92, 30, 56, 18, 'earth');
  row(93, 30, 54, 'chalk');
  row(92, 32, 56, 'deep');
  for (let u = 96; u < 145; u += 8) {
    r(u, 33, 6, 11, 'deep');
    r(u + 1, 34, 3, 8, 'pine');
    dot(u + 2, 36, 'gold');
  }
  for (let y = 45; y < 88; y += 6) {
    r(0, y, 240, 6, 'earth');
    row(0, y, 240, 'burnt');
    row(0, y + 5, 240, 'deep');
    for (let x = y % 12; x < 240; x += 14) {
      r(x, y, 1, 5, 'deep');
      row(x + 1, y + 1, 3, 'clay');
    }
  }
  r(74, 44, 92, 44, 'berry');
  r(79, 44, 82, 44, 'red');
  for (const x of [76, 158]) {
    r(x, 44, 5, 44, 'lake');
    r(x + 1, 44, 1, 44, 'blue');
    r(x + 4, 44, 1, 44, 'sand');
    for (let y = 46; y < 88; y += 6) row(x + 1, y, 3, 'gold');
  }
  for (let i = 0; i < 55; i++) dot(83 + rnd(73), 45 + rnd(43), 'warm');
  for (const x of [91, 148])
    for (let y = 48; y < 87; y += 17) {
      for (let d = -5; d <= 5; d++) row(x + Math.abs(d) - 5, y + d, 11 - 2 * Math.abs(d), 'sand');
      for (let d = -4; d <= 4; d++) row(x + Math.abs(d) - 4, y + d, 9 - 2 * Math.abs(d), 'pine');
      for (let d = -2; d <= 2; d++) row(x + Math.abs(d) - 2, y + d, 5 - 2 * Math.abs(d), 'aqua');
      dot(x, y, 'gold');
    }
  wall(g, 0, 94, phase);
  wall(g, 146, 94, phase);
  for (const x of [89, 147]) {
    r(x - 1, 0, 7, 57, 'night');
    r(x, 0, 5, 55, 'clay');
    r(x, 0, 2, 55, 'peach');
    for (const y of [3, 8, 36, 47, 50, 53]) {
      row(x - 2, y, 9, 'deep');
      row(x - 2, y - 1, 9, 'gold');
    }
    const to = x === 89 ? 104 : 137;
    line(x + 2, 7, to, 7, 'night', 2);
    line(x + 2, 13, to, 8, 'night');
    g.lamp(to, 7, 6);
    for (const [a, b] of [
      [-6, 2],
      [5, 0],
      [6, 5],
      [-5, 9],
      [3, 12],
    ])
      dot(to + a, 14 + b, 'chalk');
  }
  record('Carpet down the centre of the hall', 74, 44, 92, 44);
}
function stand(g, x, high) {
  const { r, row, record } = g,
    y = high ? 44 : 48;
  for (const t of [x + 3, x + 30]) {
    r(t, y, 4, 17, 'night');
    r(t, y + 3, 2, 12, 'earth');
  }
  r(x, y, 37, 10, 'night');
  r(x + 1, y, 35, 7, 'burnt');
  row(x + 1, y, 35, 'peach');
  for (let i = 0; i < 3; i++) {
    const c = ['berry', 'pool', 'forest'][i];
    r(x + 10 + i, y - 4 * i - 2, 20, 4, 'deep');
    r(x + 11 + i, y - 4 * i - 2, 17, 3, c);
    row(x + 16 + i, y - 4 * i - 1, 12, 'chalk');
    row(x + 14 + i, y - 4 * i - 2, 2, 'gold');
  }
  record('Reading stand', x, y - 10, 37, 27);
}
function slip(g, x, y, ink = 'lake', variant = 0) {
  const { r, row } = g;
  r(x + 1, y + 1, 23, 15, 'deep');
  r(x, y, 23, 14, 'chalk');
  r(x + 1, y + 1, 21, 12, 'paper');
  row(x + 4, y + 3, 15, 'clay');
  row(x + 10, y + 5, 9, 'burnt');
  mark(g, x + 10, y + 9, 1, ink, variant);
}
function foreground(g, phase) {
  const { r, row, dot, oval, line, record } = g;
  // A reading ledge in cross section carries the current evidence.
  r(0, 72, 69, 16, 'night');
  r(0, 70, 67, 14, 'earth');
  row(0, 70, 67, 'sand');
  for (let i = 0; i < 3; i++) {
    const x = 5 + i * 18,
      y = 70 - i * 3;
    slip(g, x, y, phase > 1 && i === 0 ? 'red' : 'lake', i === 1 && phase > 1 ? 1 : 0);
  }
  record('The borrowing slips', 5, 64, 59, 21);
  r(171, 72, 69, 16, 'night');
  r(173, 70, 67, 14, 'burnt');
  row(173, 70, 67, 'sand');
  if (phase < 6) {
    for (let i = 0; i < Math.min(4, phase); i++) {
      const u = 179 + i * 12;
      r(u, 66 - (i % 2) * 4, 17, 15, 'deep');
      r(u + 1, 66 - (i % 2) * 4, 15, 14, 'chalk');
      r(u + 4, 64 - (i % 2) * 4, 6, 3, ['red', 'lake', 'leaf', 'plum'][i]);
      for (let j = 0; j < 3; j++) row(u + 4, 70 + j * 3 - (i % 2) * 4, 8, 'clay');
    }
    if (phase === 5) row(182, 76, 43, 'red');
    if (phase === 0) {
      oval(195, 76, 11, 3, 'earth');
      r(188, 68, 15, 8, 'night');
      r(190, 68, 11, 6, 'lake');
      oval(195, 67, 7, 2, 'aqua');
      oval(195, 67, 4, 1, 'bank');
      line(198, 67, 215, 54, 'gold', 2);
      line(200, 66, 215, 54, 'chalk');
      r(191, 70, 2, 3, 'blue');
      dot(192, 70, 'white');
    }
    if (phase === 1) slip(g, 203, 63, 'red');
    record('Notes and ink', 176, 54, 56, 30);
  } else if (phase === 6) {
    r(175, 66, 60, 15, 'night');
    r(176, 65, 58, 13, 'earth');
    row(176, 65, 58, 'sand');
    for (let k = 0; k < 3; k++) slip(g, 179 + k * 14, 60 - (k % 2) * 4, k === 0 ? 'red' : 'lake');
    r(175, 71, 60, 13, 'deep');
    r(177, 72, 56, 10, 'clay');
    row(177, 72, 56, 'peach');
    r(195, 74, 19, 7, 'earth');
    r(196, 75, 17, 5, 'night');
    r(198, 76, 13, 3, 'gold');
    dot(201, 76, 'white');
    record('One drawer for all the slips', 175, 55, 60, 29);
  } else {
    for (let i = 0; i < 3; i++) {
      const u = 171 + i * 22;
      slip(g, u, 64 - (i % 2) * 3, i === 2 ? 'red' : 'pool');
      r(u, 64, 1, 14, 'burnt');
      row(u + 3, 79 - (i % 2) * 3, 15, 'peach');
    }
    record('A folding copy at the reading stand', 171, 61, 67, 19);
  }
}
export function paintFishRoom(plot, phase, actor, take, player = 0) {
  const g = chisels(studio(plot, 'library', take));
  hall(g, phase);
  stand(g, 12, false);
  stand(g, 191, true);
  function person(row, dir, x, y, name) {
    g.oval(x + 8, y + 22, 8, 2, 'night');
    actor(row, dir, x, y);
    g.record(name, x, y, 16, 24);
  }
  person(37, 0, 112, 26, 'Dima');
  if (phase >= 1) person(38, 1, 170, 37, 'Basil');
  if (phase >= 4) person(41, 2, 51, 36, 'Sahar');
  if (phase === 5 || phase === 7) person(40, 2, 19, 40, 'Nadim');
  if (phase === 6 || phase === 7) {
    g.tether(72, 1, 164, 1, 3, 'gold', (u, y) => {
      if ((u - 78) % 12 !== 0 || (u > 98 && u < 145)) return;
      g.r(u - 3, y, 7, 10, 'night');
      g.r(u - 2, y + 1, 5, 8, 'chalk');
      g.row(u - 1, y + 3, 3, 'red');
      g.dot(u, y + 6, 'lake');
    });
    g.record('New tags', 68, 1, 100, 15);
  }
  foreground(g, phase);
  person(player, 3, 112, 63, 'You');
}

function mat(g, base = 'plum') {
  const { r, row, line, dot } = g;
  r(0, 0, 240, 88, 'ink');
  for (let y = 0; y < 87; y += 11) {
    r(0, y, 240, 10, 'earth');
    row(0, y, 240, 'clay');
    for (let i = 0; i < 33; i++) row(g.rnd(240), y + 2 + g.rnd(8), 3 + g.rnd(13), 'burnt');
  }
  r(6, 5, 229, 80, 'night');
  r(7, 4, 226, 79, 'bank');
  r(9, 6, 222, 75, base);
  for (const y of [7, 79]) {
    row(11, y, 218, 'sand');
    row(11, y + (y === 7 ? 1 : -1), 218, 'clay');
    for (let x = 12; x < 228; x += 6) dot(x, y, 'white');
  }
  for (const x of [9, 228])
    for (let y = 9; y < 78; y += 8) {
      line(x, y, x + 2, y + 3, 'blue');
      line(x + 2, y + 3, x, y + 6, 'leaf');
    }
}
function year(g, pos) {
  mat(g, 'cedar');
  const { r, row, line, dot, record } = g;
  // The annual samples are stored by decade. Count the cut edges.
  for (let j = 0; j < 4; j++) {
    const x = 20 + j * 40;
    r(x, 16, 34, 58, 'night');
    for (let h = 0; h < 10; h++) {
      const v = 65 - 4 * h;
      row(x + 1, v + 1, 32, 'earth');
      r(x + 1, v, 31, 3, 'chalk');
      row(x + 2, v, 30, 'paper');
      row(x + 27, v + 2, 4, 'peach');
    }
    r(x + 1, 15, 31, 19, 'paper');
    row(x + 3, 19, 26, 'clay');
    mark(g, x + 16, 26, 1.5, 'lake', 1);
    r(x + 20, 15, 3, 53, 'red');
    r(x + 20, 15, 1, 53, 'pink');
    r(x + 18, 33, 7, 4, 'berry');
    row(x + 20, 33, 4, 'peach');
    line(x + 19, 35, x + 16, 39, 'red');
    for (let y = 18; y < 64; y += 10) dot(x + 3, y, 'sand');
    record('Ten slips tied together', x, 15, 34, 59);
  }
  r(182, 15, 39, 57, 'forest');
  r(183, 17, 36, 53, 'pine');
  for (let j = 0; j < pos; j++) slip(g, 190, 26 + j * 21, j ? 'lake' : 'red', 0);
  record('Loose samples', 182, 15, 39, 57);
}
function tail(g, pos) {
  mat(g, 'pine');
  const { r, row, record } = g;
  for (const [x, u] of [
    [25, 1],
    [127, [1, 2, 0][pos]],
  ]) {
    r(x + 1, 18, 88, 55, 'night');
    r(x, 17, 86, 54, 'chalk');
    r(x + 2, 19, 82, 50, 'paper');
    row(x + 8, 25, 71, 'clay');
    row(x + 43, 29, 36, 'peach');
    mark(g, x + 41, 48, 5, x === 25 ? 'red' : 'lake', u);
    for (let i = 0; i < 3; i++) r(x + 8 + i * 4, 63, 2, 2, 'sand');
    if (x === 25) {
      r(x + 16, 10, 3, 14, 'deep');
      r(x + 12, 11, 11, 5, 'burnt');
      row(x + 12, 11, 10, 'sand');
    }
    record(x === 25 ? 'The red slip' : 'The blue slip', x, 17, 86, 55);
  }
}
function landing(g, pos) {
  const { r, row, oval, dot, line, polygon, record } = g;
  r(0, 25, 240, 11, 'haze');
  g.sky(25, 16);
  oval(146, 10, 5, 5, 'paper');
  oval(148, 8, 4, 4, 'sky');
  g.rampart(35, 'rock', 'peach', 'steep', 'sand');
  r(0, 33, 240, 55, 'bank');
  g.water(36, 88, 'lake', 146, 3);
  for (const [j, x] of [40, 120, 200].entries()) {
    const h = j === 0 ? 2 : 3;
    r(x - 31, 25, 62, 23, 'steep');
    r(x - 30, 25, 60, 19, 'earth');
    row(x - 31, 25, 62, 'chalk');
    for (let i = 0; i < h; i++) {
      const y = 30 + i * 7;
      r(x - 11, y, 23, 6, 'deep');
      r(x - 11, y, 20, 4, 'clay');
      row(x - 11, y, 20, 'chalk');
      row(x - 10, y + 4, 20, 'burnt');
    }
    for (const u of [x - 25, x + 15]) {
      r(u, 30, 8, 15, 'burnt');
      row(u, 30, 8, 'peach');
      r(u + 1, 31, 2, 12, 'clay');
      dot(u + 5, 32, 'sand');
      r(u, 45, 8, 9, 'bank');
      row(u + 1, 52, 8, 'pool');
    }
    const lights = j === 0 || j === 2 ? 2 : 1;
    for (let i = 0; i < lights; i++) {
      const a = x + (i === 0 ? -20 : 18);
      r(a - 1, 8, 3, 18, 'night');
      r(a - 1, 10, 1, 15, 'clay');
      row(a - 5, 7, 11, 'night');
      g.lamp(a + 5, 7, 1);
    }
    record('Quay with ' + h + ' steps', x - 31, 7, 62, 47);
  }
  const u = 40 + pos * 80;
  oval(u, 74, 32, 4, 'bank');
  polygon(
    [
      [u - 37, 57],
      [u + 36, 57],
      [u + 23, 72],
      [u - 26, 72],
    ],
    'night'
  );
  polygon(
    [
      [u - 33, 58],
      [u + 33, 58],
      [u + 22, 69],
      [u - 25, 69],
    ],
    'burnt'
  );
  row(u - 35, 58, 70, 'gold');
  row(u - 32, 61, 61, 'peach');
  for (const a of [-16, -2, 12]) {
    r(u + a, 48, 12, 10, 'night');
    r(u + a + 1, 49, 10, 7, 'berry');
    row(u + a + 1, 50, 10, 'sand');
    line(u + a + 7, 49, u + a + 6, 56, 'clay');
  }
  row(u - 22, 70, 44, 'ink');
  row(u - 28, 75, 24, 'blue');
  row(u + 12, 74, 11, 'spray');
  record('The ferry with three bundles', u - 37, 48, 74, 28);
}
function crossing(g, pos) {
  mat(g, 'rock');
  const { r, row, line, record } = g;
  r(27, 15, 190, 61, 'night');
  r(25, 13, 188, 61, 'chalk');
  r(28, 15, 182, 57, 'paper');
  for (const y of [22, 35, 48, 61]) row(30, y, 177, 'chalk');
  for (const x of [39, 46, 190, 197]) r(x, 15, 1, 57, 'peach');
  const red = () => {
    line(59, 65, 170, 19, 'berry', 4);
    line(59, 64, 170, 18, 'red', 3);
  };
  if (pos === 0) red();
  mark(g, 119, 44, 9, 'lake');
  if (pos === 1) red();
  if (pos === 2) {
    line(57, 17, 77, 17, 'red', 4);
    line(160, 68, 184, 68, 'red', 4);
  }
  record('Marks on the same slip', 25, 13, 188, 61);
}

function support(g, pos) {
  mat(g, 'pine');
  const { r, row, oval, dot, record } = g;
  // Seen in section. The last part of the tail lies over a low spot
  // in Basil's desk. A folded card takes up the space below the paper.
  r(24, 51, 114, 17, 'deep');
  r(26, 52, 110, 13, 'burnt');
  for (let j = 0; j < 5; j++) row(31 + j * 18, 55 + (j % 2) * 4, 11, 'clay');
  const slots = [33, 75, 115];
  for (const x of slots) {
    r(x - 3, 48, 18, 12, 'night');
    row(x - 3, 60, 18, 'clay');
  }
  const x = slots[pos];
  for (let i = 0; i < 3; i++) {
    r(x - 2, 51 + i * 3, 16, 2, 'chalk');
    row(x - 2, 51 + i * 3, 15, 'paper');
    dot(x, 52 + i * 3, 'peach');
  }
  r(21, 48, 121, 3, 'paper');
  row(22, 49, 119, 'chalk');
  r(47, 33, 83, 12, 'deep');
  r(48, 32, 80, 11, 'clay');
  row(49, 32, 79, 'sand');
  r(81, 23, 11, 10, 'earth');
  oval(86, 22, 18, 6, 'deep');
  oval(85, 20, 17, 5, 'burnt');
  row(74, 18, 17, 'peach');
  r(53, 43, 51, 5, 'bank');
  r(116, 43, 12, 5, 'bank');
  row(116, 46, 12, 'blue');
  r(151, 15, 64, 56, 'deep');
  r(150, 14, 64, 55, 'chalk');
  r(152, 16, 60, 51, 'paper');
  row(159, 22, 44, 'peach');
  row(173, 26, 29, 'clay');
  mark(g, 181, 44, 4, 'lake', pos === 2 ? 0 : 1);
  row(159, 60, 43, 'peach');
  record('Three hollows under the stamp', 22, 15, 120, 50);
  record('An impression on a scrap', 150, 14, 64, 55);
}
function stop(g, x, k) {
  const { r, oval, row, line, polygon, dot } = g;
  if (k === 0) {
    for (let j = 0; j < 3; j++) {
      const y = 55 - j * 6;
      oval(x, y + 2, 18, 5, 'earth');
      oval(x, y, 17, 5, 'peach');
      oval(x - 1, y - 1, 16, 4, 'sand');
      row(x - 8, y - 3, 12, 'chalk');
      for (let i = 0; i < 6; i++) dot(x - 11 + i * 4, y - 2 + (i % 3), 'burnt');
    }
  } else if (k === 1) {
    oval(x, 51, 16, 11, 'night');
    oval(x, 50, 15, 10, 'lake');
    oval(x, 44, 17, 6, 'pool');
    oval(x, 43, 16, 5, 'aqua');
    oval(x, 43, 14, 4, 'berry');
    line(x + 4, 42, x + 14, 27, 'earth', 3);
    line(x + 4, 41, x + 14, 26, 'sand');
    r(x - 12, 44, 11, 11, 'red');
    row(x - 11, 44, 9, 'pink');
    dot(x - 8, 48, 'pink');
  } else {
    r(x - 1, 24, 3, 34, 'earth');
    polygon(
      [
        [x + 2, 26],
        [x + 2, 50],
        [x + 16, 50],
      ],
      'paper'
    );
    polygon(
      [
        [x - 3, 30],
        [x - 3, 50],
        [x - 17, 50],
      ],
      'chalk'
    );
    polygon(
      [
        [x - 21, 52],
        [x + 21, 52],
        [x + 12, 61],
        [x - 15, 61],
      ],
      'earth'
    );
    row(x - 19, 53, 38, 'peach');
    row(x - 12, 61, 20, 'pool');
  }
}
function route(g, pos) {
  mat(g, 'forest');
  const { r, row, line, record } = g;
  const order = trips[pos].slice().reverse();
  for (let j = 0; j < 3; j++) {
    const x = 54 + j * 66;
    r(x - 26, 20, 52, 49, 'night');
    r(x - 27, 18, 52, 48, 'clay');
    r(x - 25, 20, 48, 44, 'burnt');
    r(x - 24, 21, 46, 42, 'pine');
    row(x - 25, 18, 48, 'sand');
    stop(g, x, order[j]);
    if (j < 2) {
      line(x + 28, 41, x + 35, 34, 'gold', 2);
      line(x + 28, 41, x + 35, 48, 'gold', 2);
      row(x + 27, 41, 10, 'gold');
    }
    record(['The oven', 'The dye pot', 'The quay'][order[j]], x - 27, 18, 52, 51);
  }
}
export function paintFish(plot, part, pos, take) {
  const g = chisels(studio(plot, 'library', take));
  [year, tail, landing, crossing, support, route][part](g, pos);
}
