// Near and far stones frame the north road. The little carved marks face
// the traveller at Nabil's desk, away from the arrows used on the road.
import { studio } from '../../art/folio/paper.js';
import { chisels } from '../../art/folio/tools.js';

function marker(g, x, y, h, w, tick = false) {
  const { row, polygon, line, record, dot, rnd } = g;
  const west = g.id === 'camp';
  const shadow = x + (west ? 1 : -1) * h * 0.62;
  const top = y - h,
    nose = x - Math.round(w * 0.5),
    left = x - w;
  polygon(
    [
      [left, y - 1],
      [x + w - 1, y - 1],
      [shadow + w, y + 6],
      [shadow - w, y + 6],
    ],
    'clay'
  );
  polygon(
    [
      [left, y + 1],
      [left + 1, top + 4],
      [left + 3, top + 1],
      [x + 2, top],
      [x + w - 1, top + 2],
      [x + w + 1, y + 1],
    ],
    'steep'
  );
  polygon(
    [
      [left + 1, y],
      [left + 2, top + 4],
      [left + 4, top + 2],
      [x + 2, top + 1],
      [x + 2, y],
    ],
    'peach'
  );
  polygon(
    [
      [left + 1, y],
      [left + 2, top + 4],
      [left + 4, top + 2],
      [x + 1, top + 1],
      [x - 1, y],
    ],
    west ? 'chalk' : 'sand'
  );
  const edge = west ? left + 2 : x + w - 2;
  line(edge, top + 4, edge, y - 4, 'paper');
  line(left + 3, top + 3, x + 1, top + 2, 'paper');
  polygon(
    [
      [x + 2, top + 1],
      [x + w - 2, top + 3],
      [x + w, y],
      [x + 2, y],
    ],
    west ? 'burnt' : 'paper'
  );
  for (let i = 0; i < h / 3; i++) {
    const k = top + 4 + rnd(h - 6);
    dot(x + 2 + rnd(w - 2), k, west ? 'earth' : 'chalk');
    row(left + 3 + rnd(w - 2), k, 1 + rnd(2), rnd(2) ? 'peach' : 'sand');
  }
  if (tick) {
    const q = y - 11;
    line(nose - 1, q, nose + 3, q, 'earth');
    line(nose + 2, q - 2, nose + 4, q, 'earth');
    line(nose + 2, q + 2, nose + 4, q, 'earth');
  }
  row(left - 1, y, w * 2 + 3, 'earth');
  row(left + 1, y - 1, 4, 'sand');
  row(x + 2, y - 1, w - 2, 'rock');
  record('Road stone', left, top, w * 2 + 2, h);
}
function tent(g, x, y, night) {
  const { r, polygon, row, line, record } = g;
  const c = night ? 'berry' : 'red';
  polygon(
    [
      [x - 23, y],
      [x + 19, y],
      [x + 29, y + 2],
      [x + 25, y + 4],
      [x - 22, y + 4],
    ],
    'burnt'
  );
  for (const k of [-18, 18]) {
    line(x + k, y - 16, x + k * 1.5, y, 'earth');
    r(x + k * 1.5 - 1, y - 2, 2, 4, 'deep');
  }
  r(x - 20, y - 13, 40, 13, 'deep');
  for (let i = 0; i < 3; i++) {
    row(x - 20, y - 11 + 4 * i, 40, i === 1 ? 'sand' : c);
  }
  r(x - 4, y - 13, 10, 13, 'night');
  polygon(
    [
      [x - 4, y - 14],
      [x + 5, y - 14],
      [x + 4, y - 8],
      [x - 2, y - 2],
    ],
    'earth'
  );
  polygon(
    [
      [x - 21, y - 12],
      [x - 17, y - 18],
      [x, y - 23],
      [x + 17, y - 18],
      [x + 21, y - 12],
    ],
    'ink'
  );
  line(x - 17, y - 18, x, y - 23, 'earth');
  line(x, y - 23, x + 17, y - 18, 'earth');
  row(x - 21, y - 13, 43, 'clay');
  for (let i = -18; i <= 18; i += 6) r(x + i, y - 12, 2, 1, 'gold');
  r(x, y - 25, 1, 3, 'deep');
  if (night) g.lamp(x + 2, y - 13, 2);
  record('The striped tent', x - 21, y - 25, 42, 25);
}
function shoulder(g, night) {
  const { sky, oval, r, ridge, line, row, dot, rnd, palm, polygon, strata, plant } = g;
  r(0, 32, 240, 56, 'peach');
  sky(34, night ? 28 : 0);
  const sun = night ? 51 : 187;
  oval(sun, 15, 9, 9, night ? 'cloud' : 'chalk');
  oval(sun - 1, 14, 7, 7, 'paper');
  row(sun - 9, 17, 21, 'chalk');
  ridge(
    34,
    [
      [0, 15],
      [18, 21],
      [33, 28],
      [49, 25],
      [66, 30],
      [97, 19],
      [131, 32],
      [151, 21],
      [177, 29],
      [209, 14],
      [225, 13],
      [239, 20],
    ],
    'far',
    'haze'
  );
  ridge(
    37,
    [
      [0, 20],
      [22, 27],
      [46, 32],
      [77, 24],
      [86, 24],
      [93, 21],
      [113, 31],
      [178, 32],
      [199, 22],
      [220, 24],
      [226, 21],
      [239, 21],
    ],
    'rock',
    'far'
  );
  // A broken natural arch, visible from the fork in Nabil's earlier case.
  polygon(
    [
      [108, 31],
      [112, 24],
      [115, 18],
      [117, 14],
      [121, 15],
      [122, 13],
      [132, 12],
      [133, 20],
      [135, 23],
      [140, 31],
    ],
    'rock'
  );
  r(119, 23, 10, 6, 'far');
  r(118, 22, 10, 7, 'far');
  r(119, 19, 8, 9, 'far');
  r(120, 18, 6, 1, 'haze');
  row(123, 22, 5, 'haze');
  row(118, 28, 11, 'haze');
  line(110, 28, 117, 14, 'far');
  row(122, 13, 10, 'haze');
  row(131, 21, 2, 'steep');
  row(116, 23, 2, 'steep');
  row(132, 27, 3, 'far');
  g.record('The broken arch at the fork', 108, 12, 32, 19);
  polygon(
    [
      [0, 28],
      [67, 33],
      [118, 39],
      [192, 27],
      [239, 31],
      [239, 88],
      [0, 88],
    ],
    'peach'
  );
  polygon(
    [
      [0, 42],
      [54, 36],
      [111, 41],
      [171, 34],
      [239, 33],
      [239, 88],
      [0, 88],
    ],
    'sand'
  );
  // A change in the wind shows up first at the edges of the track.
  polygon(
    [
      [99, 32],
      [106, 32],
      [129, 43],
      [149, 57],
      [138, 88],
      [57, 88],
      [93, 56],
      [108, 45],
    ],
    'peach'
  );
  polygon(
    [
      [99, 32],
      [103, 32],
      [116, 43],
      [130, 59],
      [112, 88],
      [69, 88],
      [106, 48],
      [109, 42],
    ],
    'chalk'
  );
  line(1, 42, 54, 36, 'chalk');
  line(178, 34, 235, 33, 'chalk');
  strata(0, 39, 240, 48, 'peach', 'chalk', 153);
  for (let j = 0; j < 12; j++) {
    const y = 86 - j * 4;
    const x = Math.round(89 + j * 3 + Math.sin(j * 0.37) * 6);
    row(x, y, 4, 'peach');
    row(x + 4, y - 2, 3, 'sand');
  }
  for (let i = 0; i < 9; i++) {
    let x = 4 + rnd(235),
      y = 49 + rnd(38);
    if (x > 50 && x < 205) continue;
    row(x, y, 6, 'clay');
    r(x - 1, y - 2, 4, 2, 'peach');
    dot(x, y - 2, 'chalk');
  }
  for (const [x, y] of [
    [4, 62],
    [225, 63],
    [27, 83],
    [151, 82],
  ])
    plant(x, y, 5, 'burnt', 'pear');
  palm(13, 49, 30, 5, 14);
  palm(231, 43, 18, -3, 9);
  tent(g, 39, 54, night);
  marker(g, 77, 48, 24, 5, true);
  marker(g, 150, 43, 27, 5, true);
  marker(g, 61, 68, 37, 8, true);
  marker(g, 164, 57, 34, 7, false);
}
function station(g, phase, actor, player) {
  const { r, row, line, oval, dot, record, polygon } = g;
  const night = phase === 2 || phase === 5;
  shoulder(g, night);
  polygon(
    [
      [171, 71],
      [233, 71],
      [night ? 239 : 210, 82],
      [night ? 182 : 158, 82],
    ],
    'clay'
  );
  for (let x of [176, 211]) {
    r(x, 62, 5, 11, 'deep');
    r(x + 1, 62, 2, 10, 'burnt');
  }
  oval(191, 56, 10, 3, 'clay');
  actor(24, 0, 183, 33);
  record('Nabil', 183, 33, 16, 24);
  r(172, 55, 47, 10, 'deep');
  r(173, 55, 45, 8, 'earth');
  r(173, 54, 45, 6, 'clay');
  row(173, 54, 45, 'chalk');
  row(174, 60, 42, 'sand');
  // Little rolls of paper, a folded map, ink in a stoppered pot.
  r(179, 52, 18, 7, 'sand');
  r(180, 51, 16, 7, 'paper');
  line(181, 56, 191, 53, 'clay');
  row(188, 56, 6, 'peach');
  for (let x of [180, 195]) {
    r(x, 51, 1, 7, 'chalk');
    dot(x, 51, 'white');
  }
  r(207, 50, 5, 6, 'ink');
  row(207, 51, 4, 'pool');
  dot(208, 52, 'spray');
  line(209, 50, 215, 43, 'earth');
  line(211, 47, 215, 43, 'paper', 2);
  record('Nabil’s desk', 172, 50, 47, 23);
  if (phase >= 1) {
    r(222, 58, 12, 12, 'deep');
    r(223, 57, 10, 11, 'lake');
    r(224, 58, 8, 8, 'pool');
    row(224, 55, 8, 'sand');
    row(222, 56, 12, 'earth');
    row(222, 57, 12, 'chalk');
    r(224, 59, 2, 6, 'aqua');
    row(223, 62, 9, 'chalk');
    record('A vessel of water', 222, 55, 12, 15);
  }
  if (phase >= 2) {
    for (let x of [198, 203]) {
      r(x, 55, 4, 3, 'earth');
      r(x, 54, 3, 3, 'peach');
      row(x, 54, 2, 'chalk');
    }
    record('Two pebbles', 198, 54, 9, 4);
  }
  if (phase >= 6) {
    gifts(g, phase === 7);
  } else if (phase >= 3) {
    g.textile(104, 64, 35, 14, 'berry', 'red', 'gold');
    for (let j = 0; j < 3; j++) {
      const x = 107 + j * 10;
      r(x, 64, 9, 11, 'earth');
      r(x, 63, 8, 11, 'paper');
      dot(x + 2, 66, 'deep');
      line(x + 1, 72, x + 6, 66, 'clay');
      row(x + 2, 68, 4, 'peach');
    }
    record('Three plans', 104, 63, 35, 15);
  }
  oval(192, 84, 10, 3, 'clay');
  actor(player, 3, 183, 61);
  record('You', 183, 61, 16, 24);
}
// The road home is small enough to spread on Sami's second table.
// A letter-sized length of thread catches the light on both heels.
function gifts(g, forSafiya) {
  const { row, r, dot, oval, record, line } = g;
  g.polygon(
    [
      [81, 74],
      [155, 74],
      [143, 87],
      [68, 87],
    ],
    'clay'
  );
  for (const x of [84, 148]) {
    r(x, 74, 5, 11, 'night');
    r(x + 1, 75, 2, 9, 'burnt');
  }
  r(78, 55, 81, 23, 'deep');
  r(79, 55, 79, 18, 'clay');
  row(80, 55, 77, 'chalk');
  row(79, 73, 79, 'peach');
  for (let x = 83; x < 155; x += 9) dot(x, 75, 'gold');
  if (!forSafiya) {
    g.textile(81, 54, 75, 18, 'forest', 'pine', 'aqua');
    for (let j = 0; j < 3; j++) {
      const x = 91 + 17 * j,
        y = 55 + j * 2;
      mat(g, x, y, 20, 11);
      r(x + 16, y + 3, 2, 4, 'pine');
      row(x + 15, y + 4, 4, 'leaf');
    }
    for (const x of [86, 150]) {
      oval(x, 64, 5, 4, 'night');
      oval(x - 1, 63, 4, 4, 'peach');
      oval(x - 2, 61, 3, 2, 'sand');
      line(x - 3, 62, x, 64, 'paper');
      dot(x - 2, 60, 'white');
    }
    record('Sami’s road between two pebbles', 81, 54, 75, 18);
  } else {
    g.textile(81, 54, 75, 18, 'cedar', 'forest', 'lime');
    for (let i = 0; i < 2; i++) {
      const x = 91 + i * 14;
      oval(x, 56, 6, 7, 'ink');
      oval(x, 65, 5, 6, 'ink');
      r(x - 5, 56, 10, 12, 'ink');
      oval(x, 56, 5, 6, 'peach');
      oval(x, 65, 4, 5, 'clay');
      r(x - 4, 55, 8, 10, 'sand');
      line(x - 4, 55, x, 59, 'earth', 2);
      line(x, 59, x + 4, 55, 'earth', 2);
      line(x, 59, x, 62, 'burnt');
      for (const u of [-2, 0, 2]) r(x + u, 65, 1, 3, 'bank');
      row(x - 3, 66, 7, 'blue');
    }
    for (let j = 0; j < 3; j++) {
      const x = 116 + j * 3,
        y = 67 - j * 6;
      r(x, y - 3, 25, 7, 'earth');
      r(x, y - 4, 24, 6, 'sand');
      row(x + 1, y - 3, 22, 'chalk');
      oval(x + 24, y - 1, 3, 3, 'burnt');
      oval(x + 24, y - 1, 2, 2, 'gold');
      dot(x + 24, y - 1, 'clay');
      r(x + 11, y - 4, 3, 7, 'lake');
      r(x + 11, y - 4, 1, 5, 'aqua');
    }
    line(133, 53, 147, 57, 'blue');
    record('Three blue ties beside the little sandals', 84, 49, 67, 23);
  }
}
export function paintMarkersRoom(plot, phase, actor, take, player = 0) {
  const g = chisels(studio(plot, phase === 2 || phase === 5 ? 'camp' : 'oasis', take));
  station(g, phase, actor, player);
}
// Three small copies laid side by side, with the morning sun on the east.
// The player's pencil turns independently of the carved marks.
function needle(g, x, y, d, c, n = 11, body = 2) {
  const { line } = g;
  const dx = [-1, 0, 1, 0][d],
    dy = [0, -1, 0, 1][d];
  const u = x + dx * n,
    v = y + dy * n;
  line(x - dx * n, y - dy * n, u, v, c, body);
  for (let i of [-1, 1]) line(u, v, u - 6 * dx + i * 6 * dy, v - 6 * dy + i * 6 * dx, c, body);
}
function workmat(g) {
  const { r, row, rnd } = g;
  r(0, 0, 240, 88, 'earth');
  for (let y = 0; y < 88; y += 12) {
    r(0, y + 1, 240, 11, 'burnt');
    for (let i = 0; i < 20; i++)
      row(rnd(240), y + 1 + rnd(10), 3 + rnd(15), rnd(2) ? 'clay' : 'earth');
  }
  g.textile(7, 4, 226, 78, 'pine', 'forest', 'gold');
  r(10, 11, 220, 64, 'lake');
  r(10, 11, 218, 62, 'pine');
}
function bearings(g, pos) {
  const { r, row, line, oval, polygon, rnd, record } = g;
  workmat(g);
  for (const [i, x] of [43, 111, 179].entries()) {
    const points = [
      [x - 24, 21],
      [x - 14, 14],
      [x + 19, 14],
      [x + 25, 20],
      [x + 26, 46],
      [x + 19, 50],
      [x - 24, 49],
    ];
    polygon(
      points.map(([a, b]) => [a + 2, b + 3]),
      'night'
    );
    polygon(points, 'clay');
    polygon(
      points.map(([a, b]) => [a - 1, b - 1]),
      'sand'
    );
    line(x - 24, 20, x - 14, 13, 'paper');
    row(x - 14, 13, 33, 'paper');
    for (let k = 0; k < 31; k++)
      row(x - 21 + rnd(38), 20 + rnd(25), 1 + rnd(3), rnd(2) ? 'peach' : 'chalk');
    if (i === 2) {
      line(x - 16, 17, x - 9, 20, 'burnt');
      line(x - 9, 20, x - 15, 29, 'burnt');
    } else if (i === 1) {
      oval(x - 14, 39, 5, 4, 'peach');
      oval(x - 14, 37, 4, 5, 'sand');
      oval(x - 14, 26, 1, 1, 'night');
    }
    needle(g, x, 33, 2, 'chalk', 12, 3);
    needle(g, x, 32, 2, 'earth', 12, 2);
    record('Copy of the cut on marker ' + (i + 1), x - 24, 14, 51, 38);
  }
  const dir = [1, 0, 2][pos];
  r(17, 55, 186, 17, 'paper');
  row(18, 71, 185, 'gold');
  needle(g, 111, 63, dir, 'red', dir === 1 ? 6 : 25);
  for (let x of [24, 193]) r(x, 58, 1, 10, 'peach');
  const x = 215;
  oval(x, 61, 6, 6, 'saffron');
  oval(x, 61, 5, 5, 'gold');
  oval(x, 61, 3, 3, 'paper');
  for (let k of [-1, 1]) {
    r(x - 1, 60 + 9 * k, 3, 2, 'gold');
    r(x + 9 * k, 60, 2, 3, 'gold');
  }
  record('Arrow on the paper', 82, 55, 58, 17);
  record('Rising sun on the east side', 205, 51, 21, 21);
}
function mat(g, x, y, w, h, patch = false) {
  const { r, row, dot } = g;
  r(x + 2, y + 2, w, h, 'burnt');
  r(x, y, w, h, 'peach');
  r(x + 1, y + 1, w - 2, h - 2, 'gold');
  for (let j = 0; j < w; j += 4) {
    r(x + j, y + 1, 2, h - 2, 'sand');
    r(x + j, y + 1, 1, h - 2, 'chalk');
  }
  for (let top of [y + 1, y + h - 3]) {
    row(x, top, w, 'berry');
    row(x, top + 1, w, 'red');
    for (let j = 1; j < w; j += 3) dot(x + j, top, 'sand');
  }
  if (patch) {
    for (let i of [-1, 1])
      g.line(
        x + w - 11,
        y + Math.floor(h / 2) - i * 3,
        x + w - 5,
        y + Math.floor(h / 2) + i * 3,
        'pine',
        2
      );
  }
}
function bowl(g, x, y) {
  const { oval, r, row } = g;
  oval(x, y + 7, 9, 2, 'earth');
  oval(x, y, 7, 8, 'burnt');
  oval(x - 1, y - 1, 6, 7, 'peach');
  r(x - 4, y - 10, 9, 5, 'clay');
  row(x - 5, y - 10, 11, 'deep');
  row(x - 4, y - 9, 9, 'aqua');
  row(x - 5, y - 8, 11, 'chalk');
  r(x - 7, y, 14, 3, 'lake');
  row(x - 6, y, 12, 'blue');
  r(x - 4, y - 4, 2, 3, 'chalk');
}
function steps(g, pos) {
  const { r, row, oval, record } = g;
  r(0, 0, 240, 88, 'sand');
  g.strata(0, 1, 239, 84, 'peach', 'chalk', 165);
  for (const [i, y] of [7, 33, 59].entries()) {
    mat(g, 34, y, 163, 20);
    for (let j = 0; j < 7; j++) {
      const x = 45 + 21 * j;
      if (i === 0) {
        for (let q of [4, 13]) {
          if (j === 0) r(37, y + q, 155, 2, 'earth');
          row(x + 1, y + q + 2, 11, 'peach');
          row(x - 1, y + q, 3, 'clay');
        }
      } else if (i === 1) {
        const v = y + 7 + (j % 2) * 6;
        oval(x + 4, v, 4, 2, 'earth');
        r(x - 3, v - 1, 5, 3, 'earth');
        r(x - 6, v - 1, 3, 4, 'earth');
        row(x + 4, v - 1, 2, 'clay');
      } else {
        for (const top of [y + 6, y + 13]) {
          const a = x + (top === y + 13 ? 6 : 0);
          oval(a, top, 4, 3, 'earth');
          oval(a - 1, top, 3, 1, 'peach');
          row(a - 5, top, 6, 'sand');
        }
      }
    }
    if (i === pos) {
      r(25, y + 1, 4, 18, 'pine');
      r(25, y + 1, 7, 3, 'pine');
      r(25, y + 16, 7, 3, 'pine');
      r(201, y + 1, 4, 18, 'pine');
      r(198, y + 1, 7, 3, 'pine');
      r(198, y + 16, 7, 3, 'pine');
    }
  }
  const y = 16 + pos * 26;
  bowl(g, 14, y);
  bowl(g, 217, y);
  record('Two water jars on the selected route', 4, y - 10, 224, 20);
  record('Wheel ruts, sandals and a line of hoofprints', 34, 7, 163, 72);
}
function cart(g, x, y, load) {
  const { oval, r, row, line } = g;
  r(x - 19, y - 9, 38, 11, 'deep');
  r(x - 18, y - 8, 36, 8, 'clay');
  r(x - 17, y - 6, 35, 3, 'burnt');
  row(x - 18, y - 8, 36, 'gold');
  line(x + 18, y - 5, x + 31, y - 9, 'earth', 2);
  for (let k of [-14, -5, 5, 14]) r(x + k, y - 10, 2, 10, 'earth');
  for (let k of [-10, 10]) {
    oval(x + k, y, 6, 6, 'night');
    oval(x + k, y, 4, 4, 'peach');
    r(x + k, y - 4, 1, 9, 'earth');
    row(x + k - 4, y, 9, 'earth');
    oval(x + k, y, 1, 1, 'sand');
  }
  if (load)
    for (let i of [-12, 0, 12]) {
      r(x + i - 6, y - 15, 12, 7, 'burnt');
      r(x + i - 5, y - 16, 10, 7, 'gold');
      r(x + i - 1, y - 16, 2, 7, 'red');
      row(x + i - 5, y - 15, 10, 'sand');
    }
}
function hours(g, pos) {
  const { sky, oval, row, r, record } = g;
  sky(40, pos === 2 ? 26 : 0);
  const x = [195, 117, 39][pos],
    y = [31, 10, 30][pos];
  oval(x, y, 10, 10, 'chalk');
  oval(x, y, 8, 8, 'paper');
  row(0, 37, 240, 'chalk');
  r(0, 38, 240, 50, 'sand');
  g.strata(0, 39, 240, 46, 'chalk', 'peach', 130);
  tent(g, 47, 53, pos === 2);
  if (pos === 0) {
    for (let i = 0; i < 3; i++) mat(g, 65 + i * 43, 52, 51, 16, i === 2);
    bowl(g, 209, 57);
  } else {
    g.oval(136, 64, 39, 5, 'peach');
    cart(g, 135, 58, pos === 2);
    if (pos === 1) bowl(g, 200, 62);
  }
  if (pos === 2) g.plant(205, 61, 5, 'burnt', 'pear');
  record('A day by the striped tent', 17, 1, 200, 71);
}
function measure(g, pos) {
  const { r, row, record, line, oval } = g;
  workmat(g);
  // Each mat is six units. The green thread is sixteen units from peg to peg.
  const start = 26,
    unit = 10;
  for (let i = 0; i < 3; i++) {
    const x = start + i * (6 - pos) * unit;
    mat(g, x, 15 + 12 * i, unit * 6, 17, true);
    for (let j = 1; j < 6; j++) r(x + unit * j, 18 + 12 * i, 1, 5, 'burnt');
    if (i && pos) r(x, 16 + i * 12, 1, 7, 'pine');
  }
  for (let u = 0; u <= 16; u++) {
    const x = start + u * unit;
    r(x, 62, 1, u % 4 === 0 ? 8 : 5, 'paper');
    if (u % 4 === 0) r(x - 1, 68, 3, 2, 'gold');
  }
  const length = (18 - 2 * pos) * unit;
  const end = start + length;
  for (const x of [start, end]) line(x, 55, x, 61, 'gold', 2);
  row(start, 58, length, 'chalk');
  row(start, 59, length, 'gold');
  for (const x of [start, start + 160]) {
    oval(x, 65, 3, 3, 'earth');
    oval(x, 64, 2, 2, 'chalk');
  }
  record('Sixteen intervals on the string', start, 61, 161, 11);
  record('Three lengths of matting', start, 15, length, 42);
}
function anchors(g, choice) {
  const pos = 2 - choice;
  const { r, row, oval, record, line, dot } = g;
  r(0, 0, 240, 88, 'sand');
  g.strata(0, 1, 239, 88, 'peach', 'chalk', 180);
  // Two old marks left by posts. Sixteen cubits separate their inner edges.
  for (let x of [27, 212]) {
    oval(x, 46, 14, 16, 'peach');
    oval(x, 46, 11, 13, 'burnt');
    oval(x + 1, 47, 8, 10, 'earth');
    r(x - 3, 37, 7, 18, 'deep');
    row(x - 5, 35, 12, 'clay');
  }
  if (pos === 0) {
    for (let y of [15, 71]) {
      r(40, y, 160, 4, 'clay');
      row(40, y + 2, 158, 'earth');
      for (let j = 0; j < 16; j++) r(42 + j * 10, y, 1, 4, 'peach');
    }
    cart(g, 83, 54, false);
  } else {
    const w = pos === 1 ? 80 : 160;
    for (let i = 0; i < 3; i++) {
      const block = Math.round(w / 16);
      mat(g, 40 + i * block * 5, 32 + 2 * i, block * 6, 22, i === 2);
    }
  }
  for (const x of [40, 200]) {
    line(x, 20, x, 67, 'pine');
    for (let y = 22; y < 68; y += 5) dot(x, y, 'gold');
  }
  for (let x = 40; x <= 200; x += 10) r(x, 65, 2, 3, 'pine');
  row(40, 65, 161, 'pine');
  row(40, 66, 160, 'blue');
  for (let x of [14, 225]) g.plant(x, 78, 4, 'leaf', 'pear');
  record('Two old post holes', 13, 30, 214, 33);
  record('Span across the sand', 40, 18, 161, 50);
}
function route(g, choice) {
  const pos = [1, 0, 2][choice];
  const { polygon, r, row, oval, rnd, record, line } = g;
  workmat(g);
  // A page in the route book. Every version keeps the high road.
  r(14, 10, 212, 62, 'paper');
  r(17, 12, 206, 57, 'chalk');
  for (let j = 0; j < 67; j++) row(22 + rnd(184), 15 + rnd(46), 3 + rnd(9), 'sand');
  polygon(
    [
      [57, 68],
      [67, 12],
      [74, 12],
      [77, 68],
    ],
    'peach'
  );
  needle(g, 69, 29, 1, 'pine', 10, 3);
  for (const [x, y] of [
    [46, 25],
    [89, 25],
    [37, 53],
    [99, 53],
  ]) {
    r(x - 2, y - 6, 6, 12, 'earth');
    r(x - 1, y - 5, 3, 10, 'clay');
    row(x - 2, y - 6, 6, 'sand');
  }
  if (pos === 0) {
    r(76, 34, 134, 13, 'peach');
    needle(g, 136, 40, 2, 'pine', 35, 3);
  } else if (pos === 1) {
    for (let j = 0; j < 12; j++) {
      r(78 + 10 * j, 40, 6, 2, 'burnt');
      row(79 + 10 * j, 42, 4, 'sand');
    }
    for (let i = 0; i < 3; i++) mat(g, 164 + i * 16, 15, 19, 14);
    oval(200, 41, 5, 5, 'earth');
    oval(200, 41, 3, 3, 'chalk');
    line(190, 30, 200, 37, 'burnt');
  } else {
    bowl(g, 198, 37);
    row(184, 52, 25, 'pool');
    row(188, 55, 25, 'lake');
  }
  record('Main road and east side in Nabil’s book', 14, 10, 212, 62);
}
export function paintMarkers(plot, part, pos, take) {
  const g = chisels(studio(plot, part === 2 && pos === 2 ? 'camp' : 'oasis', take));
  return [bearings, steps, hours, measure, anchors, route][part](g, pos);
}
