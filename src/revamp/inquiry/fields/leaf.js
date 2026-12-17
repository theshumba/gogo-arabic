// An opening leaf at Basim's. The little blue book stays between the large
// red volume and the old brown copy. The player looks north past the desk.
import { studio } from '../../art/folio/paper.js';
import { chisels } from '../../art/folio/tools.js';

function spines(g, x, y, width) {
  const { r, rnd, dot, row } = g;
  const palette = ['cedar', 'berry', 'lake', 'burnt', 'earth', 'plum', 'pine', 'rock', 'clay'];
  let u = x;
  while (u < x + width - 1) {
    const w = Math.min(3 + rnd(4), x + width - u),
      h = 6 + rnd(5);
    const title = palette[rnd(palette.length)];
    r(u, y - h, w, h, 'night');
    r(u, y - h, w - 1, h, title);
    row(u, y - h, w - 1, 'peach');
    r(u, y - h + 1, 1, h - 2, rnd(3) ? 'clay' : 'peach');
    if (w > 3) {
      row(u, y - h + 2, w - 1, 'sand');
      row(u, y - 2, w - 1, 'sand');
      dot(u + 2, y - h + 4, rnd(2) ? 'gold' : 'chalk');
    } else dot(u + 1, y - 3, 'sand');
    u += w;
  }
}
function shelves(g, x, w) {
  const { r, row, dot, record } = g;
  r(x, 1, w, 55, 'ink');
  r(x + 2, 2, w - 4, 50, 'night');
  for (let level = 0; level < 3; level++) {
    const y = 13 + 13 * level;
    spines(g, x + 4, y, w - 8);
    r(x + 1, y, w - 2, 3, 'deep');
    row(x + 2, y, w - 4, 'peach');
    row(x + 3, y + 1, w - 8, 'earth');
  }
  const d = Math.floor(w / 2);
  for (let j = 0; j < 2; j++) {
    const u = x + 1 + j * d;
    r(u + 1, 42, d - 4, 10, 'burnt');
    r(u + 2, 43, d - 6, 8, 'earth');
    row(u + 3, 43, d - 8, 'clay');
    row(u + d / 2 - 4, 46, 5, 'night');
    row(u + d / 2 - 4, 45, 4, 'gold');
    dot(u + d / 2 - 3, 45, 'paper');
  }
  for (const u of [x, x + w - 3]) {
    r(u, 0, 3, 54, 'earth');
    r(u + 1, 2, 1, 50, 'burnt');
    for (const y of [4, 11, 37, 48]) {
      row(u - 1, y, 5, 'deep');
      row(u, y, 3, 'peach');
      dot(u + 1, y - 1, 'gold');
    }
  }
  r(x - 1, 0, w + 2, 3, 'deep');
  row(x - 1, 1, w + 2, 'clay');
  row(x + 1, 2, w - 2, 'burnt');
  row(x, 53, w, 'clay');
  record('A bookcase with two drawers', x, 0, w, 55);
}
function room(g) {
  const { r, row, oval, dot, line, arch, sky, rnd, polygon, record } = g;
  // Through the high fanlight the neighbouring roofs overlap.
  sky(44, 115);
  oval(110, 12, 6, 6, 'chalk');
  oval(110, 11, 5, 5, 'paper');
  oval(107, 10, 5, 5, 'sky');
  for (let i = 0; i < 20; i++) dot(88 + rnd(68), rnd(24), 'paper');
  for (const [x, y, w] of [
    [90, 24, 14],
    [105, 31, 13],
    [116, 28, 18],
    [132, 19, 11],
    [142, 29, 11],
  ]) {
    arch(x, y, Math.floor(w / 2), 44 - y, 'rock');
    r(x - w / 2, y + w / 2, w, 44 - y - w / 2, 'steep');
    r(x, y - 3, 1, 4, 'sand');
    dot(x, y - 4, 'paper');
    for (let i = 0; i < w - 4; i += 4) {
      r(x - w / 2 + i + 2, y + w / 2 + 3, 2, 4, 'sky');
      if (rnd(3)) row(x - w / 2 + i + 2, y + w / 2 + 3, 2, 'gold');
    }
  }
  for (let y = 0; y <= 46; y++) {
    const gap =
      y < 2 ? 0 : y < 22 ? Math.max(0, Math.round(30 * Math.sqrt(1 - ((y - 23) / 22) ** 2))) : 30;
    for (const side of [-1, 1]) {
      const x = 120 + side * gap;
      if (side < 0) row(0, y, x + 1, 'earth');
      else row(x, y, 241 - x, 'earth');
      for (let j = 0; j < 7; j++)
        dot(x + side * j, y, ['deep', 'peach', 'burnt', 'clay', 'deep', 'clay', 'earth'][j]);
    }
  }
  for (const u of [101, 138]) r(u, 8, 2, 34, 'steep');
  row(92, 21, 57, 'rock');
  row(91, 22, 59, 'steep');
  for (let x = 87; x <= 152; x += 7) {
    r(x, 35, 3, 7, 'plum');
    row(x - 1, 36, 5, 'rock');
    row(x, 35, 2, 'burnt');
  }
  r(86, 40, 68, 6, 'deep');
  row(86, 40, 68, 'sand');
  row(86, 41, 68, 'clay');
  r(0, 45, 240, 43, 'deep');
  for (let j = 0; j < 6; j++)
    for (let x = -(j % 2) * 13; x < 240; x += 27) {
      const y = 45 + j * 8,
        c = ['earth', 'rock', 'burnt', 'earth'][rnd(4)];
      r(x, y, 26, 7, c);
      row(x + 1, y, 24, 'clay');
      row(x + 4 + rnd(7), y + 3, 3 + rnd(9), 'earth');
      dot(x + 2, y + 5, 'clay');
      dot(x + 14, y + 2, 'peach');
    }
  polygon(
    [
      [96, 45],
      [138, 45],
      [185, 88],
      [108, 88],
    ],
    'burnt'
  );
  for (let y = 50; y < 88; y += 8) row(99 + (y - 50) * 0.3, y, 46 + (y - 50) * 0.6, 'peach');
  for (let x of [0, 42, 158, 200]) shelves(g, x, 40);
  // An aisle ladder leans against the left pair of shelves.
  for (const u of [28, 43]) {
    line(u, 8, u - 14, 66, 'night', 3);
    line(u, 7, u - 14, 65, 'burnt', 2);
    line(u, 7, u - 14, 65, 'sand');
  }
  for (let j = 0; j < 7; j++) {
    const x = 26 - j * 2,
      y = 14 + j * 8;
    row(x + 1, y + 1, 16, 'deep');
    row(x + 1, y, 15, 'peach');
    row(x + 1, y - 1, 14, 'sand');
  }
  record('The ladder', 14, 7, 32, 61);
  for (const x of [82, 157]) {
    r(x - 4, 0, 9, 45, 'deep');
    r(x - 3, 4, 6, 34, 'burnt');
    r(x - 2, 4, 1, 33, 'peach');
    for (const y of [2, 5, 35, 40]) {
      r(x - 5, y, 11, 3, 'night');
      row(x - 5, y, 10, 'peach');
      row(x - 4, y + 1, 8, 'clay');
    }
  }
  for (const x of [69, 170]) {
    r(x - 2, 0, 5, 3, 'earth');
    g.lamp(x, 1, 19);
    row(x - 1, 26, 3, 'white');
  }
  record('The fanlight and the rooftops', 90, 1, 60, 41);
}
function closed(g, x, y, w, c, band) {
  const { r, row } = g;
  r(x + 1, y + 2, w, 9, 'deep');
  r(x, y + 1, w, 9, 'night');
  r(x + 1, y + 3, w - 2, 5, 'chalk');
  row(x + 2, y + 7, w - 3, 'sand');
  r(x, y, w, 7, c);
  row(x + 1, y, w - 2, 'peach');
  if (band) r(x + Math.floor(w / 2) - 1, y, 3, 8, band);
}
function rack(g, x, y, c) {
  const { r, row } = g;
  r(x, y, 19, 8, 'night');
  r(x + 1, y, 17, 7, c);
  row(x + 2, y, 15, 'peach');
  row(x + 3, y + 2, 13, 'chalk');
  row(x + 3, y + 3, 12, 'sand');
}
function counter(g, phase, actor, player) {
  const { r, row, dot, oval, line, record } = g;
  g.textile(55, 59, 130, 28, 'bank', 'cedar', 'gold');
  oval(122, 69, 65, 5, 'night');
  for (let x of [62, 168]) r(x, 59, 7, 13, 'ink');
  oval(120, 48, 11, 3, 'earth');
  actor(26, 0, 112, 22);
  record('Basim', 112, 22, 16, 24);
  r(56, 44, 128, 24, 'ink');
  r(57, 45, 126, 21, 'earth');
  r(58, 45, 124, 12, 'peach');
  row(58, 45, 124, 'chalk');
  row(58, 55, 124, 'sand');
  row(58, 58, 124, 'sand');
  for (let i = 0; i < 12; i++) {
    const x = 60 + i * 10,
      c = i % 2 ? 'pine' : 'chalk';
    r(x, 59, 10, 6, c);
    row(x + 3, 62, 4, i % 2 ? 'gold' : 'peach');
    r(x + 4, 61, 2, 3, i % 2 ? 'sand' : 'gold');
    dot(x + 4, 62, 'paper');
  }
  closed(g, 71, 41, 22, 'red');
  row(73, 43, 18, 'paper');
  closed(g, 127, 42, 20, 'earth');
  row(129, 43, 15, 'burnt');
  closed(g, 153, 41, 17, 'leaf', 'lime');
  record('The heavy red book', 71, 41, 22, 11);
  record('The old and new copies', 127, 41, 43, 11);
  if (!phase) {
    closed(g, 102, 44, 13, 'lake');
    row(103, 45, 11, 'blue');
    dot(108, 47, 'paper');
  } else {
    r(97, 43, 24, 11, 'bank');
    r(98, 44, 22, 9, 'pool');
    r(98, 43, 10, 9, 'paper');
    r(109, 43, 10, 9, 'chalk');
    r(110, 44, 8, 6, 'paper');
    for (let y = 45; y < 51; y += 2) row(100, y, 7, 'clay');
    r(117, 50, 1, 6, 'red');
  }
  record('The pocket book', 97, 42, 24, 14);
  if (phase >= 1) {
    rack(g, 36, 61, 'plum');
    rack(g, 33, 56, 'cedar');
    rack(g, 35, 51, 'berry');
    r(37, 49, 15, 5, 'chalk');
    row(40, 50, 11, 'burnt');
    row(40, 52, 7, 'earth');
    line(36, 49, 45, 44, 'burnt');
    line(45, 44, 53, 49, 'earth');
  }
  if (phase >= 2) {
    oval(200, 68, 16, 4, 'night');
    for (let x of [187, 207]) {
      r(x, 56, 4, 13, 'ink');
      r(x + 1, 56, 1, 11, 'burnt');
      row(x + 1, 64, 3, 'peach');
    }
    r(184, 53, 29, 9, 'deep');
    r(185, 53, 27, 5, 'clay');
    row(185, 54, 27, 'sand');
    row(186, 60, 25, 'burnt');
    row(188, 60, 14, 'peach');
    r(195, 59, 3, 2, 'gold');
    oval(196, 56, 10, 3, 'deep');
    oval(196, 55, 9, 2, 'aqua');
    oval(201, 51, 3, 2, 'paper');
    oval(201, 51, 2, 1, 'burnt');
    r(191, 48, 9, 7, 'bank');
    r(192, 49, 7, 5, 'blue');
    oval(195, 48, 5, 1, 'chalk');
    row(192, 48, 7, 'burnt');
    row(192, 52, 7, 'sand');
    line(194, 45, 197, 41, 'chalk');
    dot(196, 39, 'paper');
    record('The tea on a low table', 184, 39, 29, 30);
  }
  if (phase >= 3) {
    for (let j = 0; j < 3; j++) {
      const u = 20 + 12 * j;
      r(u, 74 - j * 2, 15, 10, 'deep');
      r(u, 73 - j * 2, 14, 9, 'sand');
      r(u + 1, 74 - j * 2, 13, 7, 'paper');
      row(u + 3, 75 - j * 2, 8, ['lake', 'red', 'forest'][j]);
      row(u + 2, 77 - j * 2, 10, 'clay');
      row(u + 5, 79 - j * 2, 7, 'burnt');
    }
  }
  if (phase >= 4) {
    row(110, 43, 8, 'blue');
    r(111, 39, 7, 9, 'paper');
    row(112, 40, 5, 'lake');
    for (let y of [42, 44, 46]) row(112, y, 5, 'earth');
  }
  if (phase >= 5) {
    r(59, 33, 2, 15, 'earth');
    r(60, 30, 1, 16, 'clay');
    r(55, 39, 11, 9, 'ink');
    r(56, 39, 8, 8, 'lake');
    row(56, 40, 8, 'aqua');
    line(60, 38, 65, 32, 'paper', 2);
  }
  if (phase === 6) {
    // Basim sets the picture inside a matching paper window.
    r(178, 67, 60, 21, 'ink');
    r(179, 66, 58, 20, 'burnt');
    row(180, 66, 56, 'peach');
    r(181, 67, 54, 17, 'pine');
    r(183, 68, 50, 15, 'chalk');
    r(184, 69, 48, 13, 'paper');
    r(188, 70, 39, 11, 'aqua');
    for (let [x, y, c] of [
      [193, 73, 'lake'],
      [220, 74, 'leaf'],
      [198, 77, 'saffron'],
      [211, 75, 'red'],
    ]) {
      oval(x, y, 6, 4, 'night');
      oval(x, y - 1, 6, 4, c);
      line(x, y - 4, x - 3, y + 1, 'peach');
      dot(x, y - 2, 'chalk');
      if (c === 'red') {
        row(x + 1, y - 1, 3, 'blue');
        r(x + 2, y - 2, 1, 3, 'blue');
      }
    }
    record('A window for the picture', 178, 66, 60, 22);
  }
  if (phase === 7) {
    // A little borrowing drawer of other people's beginnings.
    r(178, 76, 57, 11, 'night');
    r(179, 76, 55, 10, 'burnt');
    for (let i = 0; i < 3; i++) {
      const x = 180 + i * 17,
        y = 69 + (i % 2) * 3;
      r(x, y, 19, 13, 'earth');
      r(x + 1, y, 17, 12, 'paper');
      r(x + 2, y - 1, 11, 3, ['red', 'leaf', 'lake'][i]);
      row(x + 3, y + 4, 12, 'clay');
      row(x + 5, y + 6, 10, 'burnt');
    }
    r(178, 80, 57, 7, 'earth');
    row(178, 80, 57, 'peach');
    row(201, 83, 10, 'gold');
    dot(202, 83, 'paper');
    record('A drawer of other beginnings', 178, 67, 57, 20);
  }
  oval(120, 85, 9, 2, 'forest');
  actor(player, 3, 112, 63);
  record('You', 112, 63, 16, 24);
}
export function paintLeafRoom(plot, phase, actor, take, player = 0) {
  const g = chisels(studio(plot, 'library', take));
  room(g);
  counter(g, phase, actor, player);
}
function felt(g) {
  const { r, row, dot } = g;
  r(0, 0, 240, 88, 'deep');
  for (let y = 3; y < 88; y += 9) {
    r(0, y, 240, 8, 'earth');
    row(0, y, 240, 'burnt');
    for (let x = 0; x < 238; x += 19) dot(x + (y % 7), y + 2, 'clay');
  }
  g.textile(7, 2, 226, 82, 'pine', 'bank', 'sand');
  r(9, 9, 222, 68, 'pine');
}
function numeral(g, x, y, n) {
  const { line, r } = g;
  if (n === 1) {
    line(x - 1, y, x + 1, y + 11, 'earth', 2);
    return;
  }
  if (n === 4) {
    line(x + 3, y, x - 3, y + 3, 'earth', 2);
    line(x - 3, y + 3, x + 1, y + 5, 'earth', 2);
    line(x + 1, y + 5, x - 3, y + 8, 'earth', 2);
    line(x - 3, y + 8, x + 3, y + 10, 'earth', 2);
    return;
  }
  const left = n === 2 ? x - 2 : x - 4;
  line(left, y, left + 2, y + 11, 'earth', 2);
  for (let u = 0; u < n - 1; u++) {
    const a = left + u * 4;
    r(a, y + 2, 5, 2, 'earth');
    r(a + 4, y, 2, 3, 'earth');
  }
}
function leaves(g, pos) {
  const { r, row, polygon, line, record } = g;
  felt(g);
  r(23, 12, 196, 65, 'ink');
  r(21, 10, 196, 65, 'bank');
  r(22, 11, 194, 62, 'blue');
  for (let j = 0; j < 2; j++) {
    const x = 29 + j * 92;
    r(x, 14, 91, 57, 'clay');
    r(x, 13, 90, 56, 'chalk');
    row(x, 67, 90, 'sand');
    polygon(
      [
        [x, 14],
        [x + 39, 10],
        [x + 82, 12],
        [x + 90, 15],
        [x + 90, 66],
        [x + 56, 63],
        [x + 3, 66],
      ],
      'paper'
    );
    line(x + 3, 15, x + 3, 64, 'chalk');
    row(x + 7, 18, 74, j ? 'leaf' : 'red');
    row(x + 7, 20, 74, 'sand');
    for (let z = 0; z < 4; z++) {
      const w = [46, 63, 64, 28][z];
      row(x + 79 - w, 25 + z * 5, w, 'clay');
      row(x + 81 - w, 26 + z * 5, w - 4, 'peach');
    }
    numeral(g, x + 45, 47, j ? [1, 2, 4][pos] : 3);
    row(x + 38, 61, 17, j ? 'cedar' : 'red');
  }
  r(120, 14, 2, 54, 'sand');
  r(122, 16, 1, 49, 'peach');
  r(200, 10, 5, 12, 'berry');
  r(202, 10, 2, 11, 'red');
  row(200, 18, 5, 'gold');
  record('Page three on the left', 29, 11, 90, 58);
  record('The reader’s loose page', 121, 11, 90, 58);
}
function cupMark(g, x, y) {
  const { oval, row, dot, r } = g;
  oval(x, y, 16, 15, 'clay');
  oval(x, y, 14, 13, 'peach');
  oval(x, y, 13, 12, 'paper');
  for (let j = 0; j < 7; j++) dot(x + 12 + (j % 3), y + 5 + j, 'sand');
  r(x - 17, y - 6, 6, 6, 'paper');
  row(x - 12, y + 11, 4, 'clay');
}
function scent(g, pos) {
  const { r, oval, row, record, dot, line } = g;
  felt(g);
  // The lighter bottom piece stays still. Only the loose ends change.
  r(31, 47, 131, 24, 'earth');
  r(29, 43, 131, 26, 'paper');
  for (const [u, v, w] of [
    [37, 49, 24],
    [33, 54, 28],
    [48, 59, 13],
    [114, 50, 36],
    [118, 55, 30],
  ])
    row(u, v, w, 'burnt');
  cupMark(g, 86, 43);
  r(31, 11, 127, 32, 'paper');
  // Repaint only the upper part of the moving ring.
  const top = [86, 61, 111][pos];
  for (let dy = 0; dy <= 15; dy++) {
    const dx = Math.round(16 * Math.sqrt(1 - (dy / 15.15) ** 2));
    const thin = dy > 12 ? 4 : 2;
    for (const k of [-1, 1]) {
      const u = top + k * dx;
      row(u - (k > 0 ? thin - 1 : 0), 42 - dy, thin, 'clay');
      dot(u - k * thin, 42 - dy, 'peach');
    }
  }
  line(top - 12, 32, top - 21, 28, 'clay');
  row(top - 5, 27, 11, 'clay');
  row(top - 7, 28, 15, 'peach');
  for (const x of [38, 129])
    for (let j = 0; j < 3; j++) row(x + (j % 2) * 5, 16 + j * 4, 21 - j * 3, 'clay');
  row(30, 42, 130, 'sand');
  for (let x of [39, 136]) {
    // Little white orange flowers with a coloured heart.
    line(x, 32, x + 6, 39, 'leaf');
    oval(x + 4, 35, 3, 2, 'pear');
    oval(x, 32, 5, 5, 'sand');
    for (const [u, v] of [
      [-2, 0],
      [2, 0],
      [0, -2],
      [0, 2],
    ])
      oval(x + u, 32 + v, 2, 2, 'white');
    dot(x, 32, 'saffron');
  }
  oval(193, 46, 24, 19, 'bank');
  oval(193, 43, 23, 19, 'blue');
  oval(193, 43, 21, 17, 'paper');
  oval(193, 43, 18, 14, 'aqua');
  oval(209, 40, 7, 6, 'chalk');
  oval(209, 40, 4, 3, 'pine');
  oval(193, 41, 16, 15, 'lake');
  oval(193, 38, 15, 14, 'chalk');
  oval(193, 38, 13, 12, 'earth');
  oval(193, 38, 11, 10, 'burnt');
  row(186, 33, 7, 'peach');
  record('Two halves of a cup stain', 31, 11, 129, 58);
  record('Rima’s tea', 169, 24, 48, 38);
}
function knocks(g, pos) {
  const { r, row, dot, line, oval, record } = g;
  felt(g);
  for (let i = 0; i < 11; i++) {
    const x = 16 + i * 19;
    r(x, 12, 18, 61, 'earth');
    r(x, 13, 18, 59, i % 2 ? 'burnt' : 'clay');
    r(x + 1, 13, 1, 59, 'peach');
    r(x + 9, 23 + (i % 4), 1, 20, 'earth');
    for (let y of [16, 69]) {
      r(x + 8, y, 3, 3, 'deep');
      dot(x + 8, y, 'sand');
    }
  }
  r(24, 22, 190, 39, 'deep');
  r(25, 23, 188, 36, 'night');
  row(27, 24, 184, 'peach');
  for (let i = 0; i < 13; i++) {
    const x = 34 + i * 14;
    r(x, 52, 1, i % 3 === 0 ? 5 : 3, 'burnt');
  }
  const holes = [
    [2, 4, 10],
    [3, 6, 9],
    [2, 8, 10],
  ][pos];
  for (const mark of holes) {
    const x = 34 + mark * 14;
    oval(x, 41, 10, 10, 'earth');
    oval(x, 39, 9, 9, 'gold');
    oval(x, 39, 7, 7, 'burnt');
    oval(x, 38, 6, 6, 'sand');
    dot(x - 4, 34, 'paper');
    line(x - 4, 28, x - 6, 25, 'chalk');
    line(x, 28, x, 26, 'chalk');
    line(x + 4, 28, x + 6, 25, 'chalk');
  }
  record('Three knocks set against the same length of time', 24, 22, 190, 39);
}
function sleeve(g, x, y, w, h) {
  const { r, row, line, dot } = g;
  r(x, y, w, h, 'ink');
  r(x + 1, y + 1, w - 2, h - 2, 'lake');
  r(x + 2, y + 2, w - 4, h - 4, 'blue');
  r(x + 3, y + 3, w - 6, h - 6, 'bank');
  row(x + 5, y + 5, w - 10, 'gold');
  for (const u of [x + 5, x + w - 6]) {
    line(u, y + 5, u, y + h - 6, 'sand');
    dot(u, y + 5, 'paper');
  }
  row(x + 5, y + h - 6, w - 10, 'gold');
}
function fittings(g, pos) {
  const { r, row, line, oval, record } = g;
  felt(g);
  sleeve(g, 19, 10, 88, 64);
  r(29, 18, 67, 49, 'paper');
  // The book's paper pocket has a high opening with two round brass catches.
  r(29, 18, 67, 4, 'peach');
  r(32, 21, 61, 43, 'earth');
  r(34, 23, 57, 40, 'lake');
  const width = [44, 69, 57][pos];
  const left = 177 - Math.floor(width / 2);
  r(left, 20, width + 2, 48, 'earth');
  r(left - 1, 18, width + 2, 48, 'sand');
  r(left, 18, width, 46, 'paper');
  const holes = [left + 8, left + width - 9];
  for (let x of [42, 82, ...holes]) {
    const y = 31;
    oval(x, y, 4, 4, 'sand');
    oval(x, y, 3, 3, 'gold');
    oval(x, y, 2, 2, 'earth');
  }
  for (const x of [34, 90, 149, 205]) {
    line(x, 14, x, 69, 'pink');
    row(x - 2, 14, 5, 'red');
    row(x - 2, 69, 5, 'berry');
  }
  for (const [x, w] of [
    [34, 57],
    [left, width],
  ]) {
    row(x + 4, 42, w - 8, 'clay');
    row(x + 4, 45, w - 8, 'burnt');
    for (let s = 0; s < w - 6; s += 6) row(x + s + 3, 52, 4, 'peach');
  }
  for (let y of [17, 66]) row(34, y, 57, 'chalk');
  for (let d of [-1, 1]) line(119, 41, 126, 41 + 6 * d, 'chalk', 2);
  row(120, 41, 17, 'gold');
  record('The pocket in the blue cover', 19, 10, 88, 64);
  record('A paper pattern between guides', 134, 14, 84, 58);
}
function shade(g, x, y, n, c, fix = false) {
  const { r, oval, dot, polygon, line } = g;
  oval(x + 2, y + 4, n + 1, n, 'earth');
  oval(x, y, n + 1, n + 1, 'deep');
  oval(x, y, n, n, c);
  let prev = [x, y - n];
  for (let i = 1; i <= 8; i++) {
    const x1 = x + Math.round(n * Math.sin((Math.PI * i) / 4));
    const y1 = y - Math.round(n * Math.cos((Math.PI * i) / 4));
    if ([1, 5, 8].includes(i))
      polygon(
        [[x, y], prev, [x1, y1]],
        c === 'red' ? 'pink' : c === 'lake' ? 'blue' : c === 'cedar' ? 'pear' : 'gold'
      );
    line(x, y, x1, y1, c === 'red' ? 'berry' : 'bank');
    dot(x1, y1, 'chalk');
    prev = [x1, y1];
  }
  oval(x, y, 2, 2, 'ink');
  r(x - 1, y - 1, 2, 2, 'sand');
  if (fix) {
    const u = x + Math.floor(n / 2),
      v = y - 4;
    polygon(
      [
        [u, v - 6],
        [u + 6, v],
        [u, v + 6],
        [u - 6, v],
      ],
      'paper'
    );
    polygon(
      [
        [u, v - 5],
        [u + 5, v],
        [u, v + 5],
        [u - 5, v],
      ],
      'lake'
    );
    line(u - 2, v - 1, u, v - 3, 'blue');
  }
}
function canopy(g, pos) {
  const { r, row, dot, record, oval } = g;
  r(0, 0, 240, 88, 'peach');
  g.strata(0, 0, 240, 88, 'sand', 'burnt', 146);
  for (let j = 0; j < 2; j++)
    for (let i = 0; i < 9; i++) {
      const x = 6 + i * 29 + (j ? 10 : 0),
        y = j ? 82 : 4;
      if (j === 1 && i > 2 && i < 6) continue;
      shade(g, x, y, 12 + (i % 3), ['saffron', 'lake', 'cedar'][i % 3]);
    }
  for (const [x, y, n, c, s] of [
    [6, 37, 17, 'lake'],
    [79, 22, 13, 'saffron'],
    [145, 17, 15, 'cedar'],
    [236, 42, 18, 'saffron'],
    [74, 65, 17, 'cedar'],
    [161, 65, 14, 'lake'],
    [45, 39, 20, 'red'],
    [115, 46, 23, 'red', true],
    [196, 41, 20, 'red'],
  ])
    shade(g, x, y, n, c, s);
  // The oranges and the two columns give a reader landmarks from above.
  for (const y of [53, 75]) {
    r(0, y, 12, 11, 'earth');
    r(0, y - 1, 12, 9, 'sand');
    r(1, y, 9, 7, 'chalk');
    row(0, y + 7, 12, 'burnt');
    oval(5, y + 2, 3, 3, 'peach');
    oval(5, y + 1, 2, 2, 'paper');
  }
  r(0, 63, 12, 11, 'clay');
  for (let y = 64; y < 74; y += 3) row(0, y, 11, 'sand');
  r(218, 69, 22, 19, 'earth');
  r(219, 70, 21, 17, 'deep');
  for (let y of [73, 78, 83])
    for (let u = 222; u <= 238; u += 5) {
      oval(u, y, 2, 2, 'saffron');
      r(u - 1, y - 1, 3, 2, 'flame');
      dot(u - 1, y - 1, 'gold');
      dot(u + 1, y - 2, 'leaf');
    }
  row(218, 86, 22, 'chalk');
  row(218, 69, 22, 'peach');
  for (let j = 0; j < 8; j++) {
    const x = 91 + 8 * j,
      y = 80 + (j % 3);
    row(x, y, 3, 'burnt');
    dot(x, y - 2, 'sand');
  }
  const x = [45, 115, 196][pos],
    y = [39, 46, 41][pos];
  for (const i of [-1, 1])
    for (const j of [-1, 1]) {
      const a = x + i * 26,
        b = y + j * 25;
      r(a - (i === 1 ? 7 : 0), b, 9, 3, 'ink');
      r(a, b - (j === 1 ? 7 : 0), 3, 9, 'ink');
      row(a + 1 - (i === 1 ? 7 : 0), b + 1, 8, 'white');
      r(a + 1, b + 1 - (j === 1 ? 7 : 0), 1, 8, 'white');
      dot(a + 1, b + 1, 'gold');
    }
  record('The reader’s frame above the square', x - 26, y - 25, 55, 53);
  record('The blue diamond on red cloth', 120, 36, 14, 12);
}
function tickets(g, x, y, ink, tag) {
  const { r, row, dot } = g;
  r(x + 1, y + 1, 48, 32, 'earth');
  r(x, y, 48, 32, 'paper');
  r(x + 35, y - 2, 9, 6, ink);
  dot(x + 39, y, 'gold');
  if (tag) {
    for (let i = 0; i < 4; i++) row(x + 6, y + 8 + i * 5, 34 - (i % 2) * 7, ink);
  } else {
    r(x + 3, y + 4, 42, 24, 'sand');
    shade(g, x + 12, y + 12, 7, 'cedar');
    shade(g, x + 34, y + 18, 7, 'lake');
    shade(g, x + 24, y + 15, 10, 'red', true);
  }
}
function box(g, pos) {
  const { r, row, record } = g;
  felt(g);
  sleeve(g, 23, 10, 80, 63);
  r(118, 19, 104, 53, 'night');
  r(120, 20, 100, 50, 'burnt');
  r(124, 23, 92, 44, 'earth');
  if (pos === 0) {
    tickets(g, 40, 23, 'lake', false);
    tickets(g, 129, 27, 'red', true);
    tickets(g, 165, 33, 'leaf', true);
  } else if (pos === 1) {
    tickets(g, 34, 21, 'red', true);
    tickets(g, 44, 28, 'leaf', true);
    tickets(g, 150, 27, 'lake', false);
  } else {
    tickets(g, 31, 19, 'lake', false);
    tickets(g, 40, 26, 'red', true);
    tickets(g, 48, 33, 'leaf', true);
  }
  r(28, 51, 70, 15, 'lake');
  row(28, 51, 70, 'aqua');
  row(29, 64, 68, 'gold');
  r(118, 57, 104, 14, 'deep');
  r(119, 58, 102, 11, 'burnt');
  row(119, 57, 102, 'peach');
  r(154, 61, 31, 4, 'earth');
  row(155, 61, 29, 'gold');
  row(156, 62, 27, 'sand');
  record('The sleeve inside the original book', 23, 10, 80, 63);
  record('The readers’ drawer', 118, 19, 104, 53);
}
export function paintLeaf(plot, part, pos, take) {
  const g = chisels(studio(plot, 'library', take));
  return [leaves, scent, knocks, fittings, canopy, box][part](g, pos);
}
