// Close studies for the Library. Changes to the drawing are made in the same
// 192 by 64 pixels as the other papers. The written clues carry the answers.
import { room, worktop } from './desk.js';

function volume(g, x, y, w, h, dye = 'pine', edge = 'gold', spine = false) {
  const { r, row, board, medallion, record } = g;
  record('Bound volume', x, y, w + 2, h + 4);
  board(x, y + 2, w, h, 'deep', dye);
  r(x + 2, y + 4, w - 4, h - 3, 'sand');
  row(x + 3, y + h, w - 6, 'chalk');
  board(x, y, w, h - 2, dye, edge);
  const sx = spine ? x + w - 4 : x + 2;
  r(sx, y + 1, 2, h - 4, 'deep');
  for (const u of [3, 5, h - 9, h - 7]) row(sx - 1, y + u, 4, edge);
  for (const u of [x + 5, x + w - 6]) {
    r(u, y + 3, 1, h - 9, edge);
    for (const v of [y + 3, y + h - 7]) r(u - 1, v - 1, 3, 2, edge);
  }
  for (const v of [y + 3, y + h - 7]) row(x + 5, v, w - 10, edge);
  medallion(
    x + Math.round(w / 2),
    y + Math.floor(h / 2) - 1,
    Math.max(3, Math.min(6, Math.floor(h / 4))),
    edge
  );
}

function spread(g, x = 60, y = 21, w = 62, h = 27, dye = 'berry') {
  const { board, paper, r, row, record } = g;
  record('Two open pages', x, y, w, h);
  board(x, y + 1, w, h, dye, 'clay');
  const u = Math.floor(w / 2);
  for (let side = 0; side < 2; side++) {
    const a = x + side * u + (side ? 1 : 3);
    paper(a, y - 1, u - 4, h - 2, 'paper', side ? 'earth' : 'burnt');
    row(a, y, u - 4, 'white');
    r(a + (side ? 0 : u - 6), y + 1, 2, h - 4, 'sand');
    row(a + 5, y + 3, Math.min(7, u - 10), 'red');
  }
  r(x + u - 2, y + 1, 2, h + 5, dye);
  r(x + u - 1, y + 1, 1, h + 4, 'peach');
}
function loop(g, x, y, a, b, ink) {
  for (let j = 0; j < 88; j++) {
    const t = (j * Math.PI) / 44;
    g.dot(x + Math.cos(t) * a, y + Math.sin(t) * b, ink);
  }
}
function key(g, x, y, target, color = 'gold') {
  const { line, record, r } = g;
  record('Key on the desk', Math.min(x - 5, target), y - 5, Math.abs(x - target) + 10, 13);
  loop(g, x + 1, y + 1, 5, 5, 'deep');
  loop(g, x, y, 5, 5, color);
  loop(g, x, y, 4, 4, 'saffron');
  line(x, y + 1, target, y + 1, 'night', 2);
  line(x, y, target, y, color, 2);
  for (const dx of [2, 6]) r(target + (x > target ? dx : -dx), y + 2, 2, 4, color);
}
function clock(g, x, y, w, hands = true) {
  const { r, oval, dot, line } = g;
  g.record('Brass dial', x - w, y - w, w * 2 + 1, w * 2 + 1);
  oval(x + 1, y + 2, w, w, 'night');
  oval(x, y, w, w, 'warm');
  for (let i = 0; i < 3; i++) loop(g, x, y, w - i, w - i, i === 1 ? 'gold' : 'chalk');
  oval(x, y, w - 3, w - 3, 'bank');
  for (let j = 0; j < 12; j++) {
    const t = (j * Math.PI) / 6;
    dot(x + Math.cos(t) * (w - 4), y + Math.sin(t) * (w - 4), 'chalk');
  }
  if (hands) {
    line(x, y, x + 3, y - w + 5, 'gold');
    line(x, y, x + Math.floor(w / 3), y + 1, 'paper');
    r(x - 1, y - 1, 3, 3, 'saffron');
  }
}
function bolt(g, x, y, h) {
  g.record('Woven cushion', x, y, 34, h);
  g.shadow(x + 17, y + h, 17);
  for (const [dx, dy, c, d] of [
    [0, 1, 'deep', 'burnt'],
    [0, -1, 'lake', 'aqua'],
  ]) {
    g.board(x + dx, y + dy, 34, h, c, d);
    for (let i = 0; i < 7; i++) {
      const a = x + dx + 3 + i * 4;
      g.dot(a, y + dy + 3, d);
      g.dot(a, y + dy + h - 4, d);
      if (i % 2 === 0) g.r(a, y + dy + 5, 2, h - 10, i % 4 ? 'pool' : 'blue');
    }
  }
}

export const plates = {
  overdue: [
    'library',
    'gate',
    'bank',
    'blue',
    false,
    (g) => {
      volume(g, 60, 16, 39, 34, 'berry', 'sand');
      g.paper(87, 22, 31, 30);
      g.record('Two rows of tally marks', 90, 26, 24, 22);
      g.r(89, 25, 26, 18, 'chalk');
      for (let j = 0; j < 11; j++) {
        const x = 93 + (j % 6) * 3,
          y = 27 + Math.floor(j / 6) * 8;
        g.r(x, y, 1, 5, 'earth');
        g.dot(x + 1, y, 'burnt');
      }
      clock(g, 125, 41, 13);
    },
  ],
  bookmark: [
    'oasis',
    'palm',
    'cedar',
    'leaf',
    true,
    (g) => {
      spread(g, 63, 18, 66, 32, 'lake');
      g.record('Page sticking out of the book', 81, 8, 22, 36);
      g.paper(82, 9, 20, 35, 'chalk', 'warm');
      g.r(82, 12, 2, 32, 'gold');
      g.line(87, 8, 93, 4, 'red', 2);
      g.medallion(106, 47, 5);
    },
  ],
  raindrops: [
    'coast',
    'sea',
    'pool',
    'lake',
    false,
    (g) => {
      g.rope(51, 8, 146, 7, 5);
      for (const [x, y] of [
        [51, 8],
        [146, 7],
      ])
        g.medallion(x, y, 3, 'saffron');
      g.record('Leaves drying on a cord', 67, 10, 63, 25);
      for (const [x, h] of [
        [67, 20],
        [91, 17],
        [113, 22],
      ]) {
        g.paper(x, 13, 17, h, 'spray', 'lake');
        g.r(x + 5, 9, 3, 7, 'earth');
        g.row(x + 5, 10, 2, 'gold');
        for (let j = 0; j < 4; j++) g.oval(x + j * 4 + 2, 12 + h, 2, 1, 'aqua');
      }
      g.oval(79, 52, 24, 4, 'lake');
      g.oval(77, 51, 18, 3, 'blue');
      g.row(67, 50, 8, 'spray');
      g.roll(91, 44, 40, 'pool', 'bank', 'aqua');
      for (let j = 0; j < 23; j++) {
        const x = 13 + g.rnd(34),
          y = g.rnd(28);
        g.line(x, y, x - 1, y + 2, 'aqua');
      }
    },
  ],
  twoTitles: [
    'camp',
    'gate',
    'berry',
    'gold',
    true,
    (g) => {
      volume(g, 61, 14, 33, 37, 'bank', 'aqua');
      volume(g, 97, 14, 33, 37, 'berry', 'gold', true);
      g.record('Two matching title slips', 64, 19, 62, 8);
      for (const x of [69, 104]) g.paper(x, 20, 20, 8);
      g.reed(122, 55, 15);
    },
  ],
  inkcase: [
    'market',
    'palm',
    'berry',
    'red',
    false,
    (g) => {
      g.record('A pen case with one empty groove', 56, 23, 74, 27);
      g.board(57, 15, 71, 13, 'earth', 'sand');
      g.board(57, 29, 71, 21);
      g.r(60, 32, 65, 16, 'pine');
      for (const y of [34, 39, 44]) {
        g.r(63, y, 57, 3, 'forest');
        if (y === 39) continue;
        g.row(65, y, 52, 'gold');
        g.row(66, y + 1, 53, 'clay');
        g.row(112, y, 3, 'chalk');
      }
      g.jar(129, 53, 9, 23, 'lake', 'bank', 'aqua');
      g.reed(135, 37, -9);
    },
  ],
  topShelf: [
    'market',
    'gate',
    'plum',
    'gold',
    false,
    (g) => {
      g.record('Book on the high shelf', 65, 1, 63, 20);
      g.board(62, 18, 66, 6, 'deep', 'chalk');
      g.roll(74, 11, 36, 'lake', 'bank', 'aqua');
      for (let i = 0; i < 3; i++) g.r(112 + i * 4, 4 - i, 3, 14 + i, i === 1 ? 'red' : 'bank');
      g.record('Ladder leaning against the shelf', 73, 13, 39, 45);
      for (const x of [73, 92]) {
        g.line(x, 54, x + 13, 14, 'deep', 4);
        g.line(x + 1, 54, x + 14, 14, 'peach', 2);
      }
      for (let j = 0; j < 5; j++) g.r(77 + 2.5 * j, 48 - 8 * j, 17, 3, 'sand');
      g.jar(124, 54, 7, 22, 'plum', 'berry', 'pink');
    },
  ],
  aloud: [
    'coast',
    'palm',
    'lake',
    'gold',
    true,
    (g) => {
      g.record('Two hinged stands', 59, 32, 73, 23);
      for (let x of [63, 113]) {
        g.line(x + 2, 33, x + 13, 54, 'burnt', 5);
        g.line(x + 15, 33, x, 54, 'sand', 4);
      }
      spread(g, 65, 14, 66, 22, 'lake');
      g.roll(78, 48, 36, 'plum', 'rock', 'pink');
      g.plant(55, 48, 20, 'cedar', 'lime');
    },
  ],
  cushion: [
    'farm',
    'gate',
    'pine',
    'aqua',
    false,
    (g) => {
      bolt(g, 63, 28, 20);
      bolt(g, 59, 38, 16);
      g.jar(118, 49, 11, 26, 'saffron', 'warm', 'gold');
      g.reed(117, 30, -12, 'peach');
      g.oval(116, 52, 13, 3, 'chalk');
      g.oval(109, 51, 3, 1, 'white');
      for (let i = 0; i < 5; i++) g.r(89 + g.rnd(18), 42 + g.rnd(9), 3, 2, 'paper');
    },
  ],
  edges: [
    'oasis',
    'palm',
    'berry',
    'clay',
    true,
    (g) => {
      g.record('Cut pages and two strips', 59, 19, 80, 37);
      for (let j = 0; j < 6; j++) g.paper(63 + (j % 3), 32 - 2 * j, 49, 22);
      for (let i = 0; i < 2; i++) {
        g.line(61, 53 + i * 3, 116, 48 + i * 3, 'chalk', 2);
        loop(g, 133, 42 + 8 * i, 4, 4, 'gold');
        g.line(129, 42 + 8 * i, 112, 25 + 9 * i, 'deep', 3);
        g.line(129, 42 + 8 * i, 112, 25 + 9 * i, 'aqua', 2);
      }
      g.row(67, 26, 36, 'berry');
    },
  ],
  ownership: [
    'library',
    'palm',
    'plum',
    'berry',
    false,
    (g) => {
      volume(g, 67, 12, 52, 39, 'pine', 'gold');
      g.record('Inset label, corners worn', 73, 21, 40, 16);
      g.paper(74, 21, 38, 16, 'sand', 'deep');
      g.medallion(108, 35, 4, 'berry');
      g.reed(117, 53, 15, 'blue');
      g.board(60, 44, 25, 8, 'lake', 'blue');
    },
  ],
  doorWord: [
    'market',
    'gate',
    'pine',
    'blue',
    true,
    (g) => {
      g.record('Sign with a painted border', 61, 10, 64, 42);
      g.rope(69, 20, 117, 20, -15);
      g.r(91, 4, 4, 4, 'deep');
      g.row(92, 4, 2, 'chalk');
      g.board(62, 18, 62, 27, 'pine', 'pear');
      g.textile(65, 21, 55, 21, 'bank', 'pool', 'gold');
      g.r(69, 24, 46, 15, 'bank');
      for (let i = 0; i < 5; i++) g.r(74 + i * 8, 29 + (i % 2) * 3, 3, 3, 'gold');
      g.jar(129, 53, 9, 18, 'red', 'berry', 'pink');
      g.reed(131, 40, -9, 'peach');
      g.roll(65, 49, 39, 'red', 'plum', 'sand');
    },
  ],
  starnight: [
    'library',
    'sea',
    'bank',
    'blue',
    false,
    (g) => {
      g.record('Map of the stars on black paper', 59, 13, 77, 40);
      g.board(59, 13, 76, 38, 'bank', 'aqua');
      g.r(62, 16, 70, 32, 'night');
      for (let i = 0; i < 25; i++) g.dot(64 + g.rnd(66), 18 + g.rnd(26), 'blue');
      const path = [
        [67, 35],
        [76, 24],
        [88, 30],
        [98, 23],
        [107, 29],
        [116, 21],
      ];
      let prev = path[0];
      for (const [x, y] of path) {
        g.line(...prev, x, y, 'pool');
        g.row(x - 2, y, 5, 'chalk');
        g.r(x, y - 2, 1, 5, 'white');
        prev = [x, y];
      }
      clock(g, 119, 44, 12, false);
      g.line(112, 39, 126, 49, 'chalk');
      g.roll(62, 45, 41, 'pool', 'lake', 'blue');
    },
  ],
  sender: [
    'mountain',
    'gate',
    'forest',
    'leaf',
    false,
    (g) => {
      g.parcel(65, 21, 55, 30, 'warm', 'paper');
      g.rope(121, 27, 139, 39, 6);
      g.paper(119, 36, 22, 14, 'sand');
      g.record('Empty address', 120, 37, 18, 11);
      g.r(120, 37, 19, 10, 'chalk');
      g.medallion(66, 51, 6, 'berry');
      g.oval(133, 53, 7, 2, 'deep');
      g.roll(115, 48, 23, 'pine', 'forest', 'blue');
    },
  ],
  endings: [
    'camp',
    'palm',
    'red',
    'pink',
    true,
    (g) => {
      g.record('Three alternate endings', 55, 14, 81, 39);
      for (let j = 0; j < 3; j++) {
        const x = 57 + 25 * j,
          y = j === 1 ? 14 : 19;
        g.paper(x, y, 24, 31);
        g.medallion(x + 12, y + 27, 5, ['lake', 'berry', 'cedar'][j]);
        g.row(x + 4, y + 4, 14, ['lake', 'berry', 'cedar'][j]);
      }
      g.reed(130, 55, 11, 'saffron');
    },
  ],
  teastain: [
    'farm',
    'mill',
    'plum',
    'clay',
    false,
    (g) => {
      spread(g, 58, 19, 62, 32, 'pine');
      g.record('Tea stain beside the register', 70, 25, 24, 18);
      loop(g, 79, 34, 10, 6, 'clay');
      loop(g, 79, 34, 11, 7, 'sand');
      for (let j = 0; j < 7; j++) g.r(73 + g.rnd(16), 30 + g.rnd(15), 2, 1, 'peach');
      g.record('Cup on a saucer', 104, 30, 35, 24);
      g.oval(123, 49, 15, 6, 'deep');
      g.oval(123, 47, 14, 5, 'aqua');
      loop(g, 133, 39, 5, 4, 'pool');
      g.board(113, 34, 18, 13, 'lake', 'blue');
      g.oval(122, 33, 10, 4, 'spray');
      g.oval(122, 33, 8, 3, 'earth');
      g.row(116, 41, 12, 'gold');
      g.line(119, 26, 122, 21, 'chalk');
    },
  ],
  tracing: [
    'library',
    'gate',
    'plum',
    'blue',
    true,
    (g) => {
      g.record('Two hands on slate', 57, 19, 75, 34);
      for (const x of [58, 96]) {
        g.board(x, 18, 35, 31, 'clay', 'gold');
        g.r(x + 3, 21, 29, 25, 'forest');
        for (let y = 24; y < 42; y += 5) {
          g.row(x + 6, y, 20, 'aqua');
          g.r(x + 14, y - 2, 1, 3, 'chalk');
          g.dot(x + 27, y, 'chalk');
          g.dot(x + 22, y + 2, 'chalk');
        }
      }
      g.r(78, 48, 26, 4, 'paper');
      g.r(86, 48, 6, 4, 'sand');
    },
  ],
  reader: [
    'oasis',
    'sea',
    'berry',
    'gold',
    false,
    (g) => {
      volume(g, 61, 17, 33, 34, 'plum', 'pink');
      g.record('Notched reading stick', 74, 31, 59, 25);
      g.board(70, 43, 65, 9, 'peach', 'gold');
      for (let x = 75; x < 133; x += 5) g.r(x, 44, 1, x % 2 ? 3 : 6, 'earth');
      clock(g, 112, 29, 15);
      g.medallion(63, 48, 6, 'cedar');
    },
  ],
  quiet: [
    'coast',
    'mill',
    'cedar',
    'leaf',
    false,
    (g) => {
      g.record('Window shutters and small water bowl', 64, 4, 69, 49);
      g.r(69, 5, 49, 30, 'deep');
      g.r(72, 8, 43, 26, 'sky');
      for (const x of [75, 88, 101]) {
        g.arch(x + 5, 11, 6, 22, 'sand');
        g.arch(x + 5, 13, 5, 20, 'lake');
        g.r(x + 5, 12, 1, 21, 'earth');
        g.row(x, 21, 10, 'clay');
      }
      g.row(68, 34, 51, 'chalk');
      g.r(67, 35, 54, 3, 'earth');
      g.plant(124, 46, 23, 'pine', 'leaf', true);
      g.oval(95, 51, 17, 4, 'deep');
      g.r(82, 42, 26, 9, 'berry');
      g.oval(95, 42, 14, 4, 'gold');
      g.oval(95, 42, 12, 3, 'blue');
      g.row(89, 41, 10, 'spray');
      g.oval(93, 40, 4, 1, 'pear');
      bolt(g, 54, 37, 16);
    },
  ],
  twinlocks: [
    'palace',
    'gate',
    'plum',
    'gold',
    true,
    (g) => {
      g.record('Coffer with two latches', 62, 14, 65, 39);
      g.board(64, 13, 61, 35, 'earth', 'chalk');
      g.board(64, 13, 61, 15, 'berry', 'gold');
      g.row(66, 26, 56, 'sand');
      for (const x of [70, 109]) {
        g.r(x, 15, 8, 30, 'saffron');
        g.r(x + 1, 16, 3, 28, 'gold');
        g.medallion(x + 4, 27, 7, 'gold');
        g.oval(x + 4, 25, 2, 2, 'night');
        g.r(x + 3, 26, 3, 5, 'deep');
      }
      key(g, 64, 51, 90);
      key(g, 126, 51, 102, 'blue');
    },
  ],
  returned: [
    'library',
    'gate',
    'cedar',
    'aqua',
    false,
    (g) => {
      volume(g, 65, 13, 37, 36, 'lake', 'gold');
      volume(g, 87, 22, 37, 32, 'lake', 'gold');
      g.r(84, 14, 3, 14, 'red');
      g.r(114, 22, 3, 31, 'red');
      g.record('Only one slip for two books', 61, 32, 26, 24);
      g.paper(61, 33, 25, 21);
      g.medallion(83, 51, 4, 'berry');
      g.plant(134, 47, 17, 'cedar', 'pear', true);
    },
  ],
};
export function drawLibrary(plot, id, take, turn = 0, chosen = null) {
  const [tone, mood, color, other, flip, subject] = plates[id];
  const g = worktop(plot, take, tone, flip);
  room(g, mood, color, other);
  // The opposite wall identifies the room even when both desks hold a book.
  if (['twinlocks', 'overdue', 'ownership', 'returned'].includes(id)) {
    g.record('Archive pigeonholes and tied records', 137, 0, 55, 35);
    g.r(138, 0, 54, 34, 'plum');
    for (let y of [1, 12, 23])
      for (let x of [140, 153, 166, 179]) {
        g.r(x, y, 12, 10, 'night');
        const tall = 3 + g.rnd(5);
        g.r(x + 1, y + 10 - tall, 10, tall, 'burnt');
        for (let k = 0; k < tall; k += 2) g.row(x + 2, y + 9 - k, 8, g.rnd(2) ? 'peach' : 'chalk');
        g.r(x + 4, y + 10 - tall, 2, tall, 'berry');
      }
  } else if (['tracing', 'doorWord', 'aloud', 'quiet', 'endings'].includes(id)) {
    g.record('Students’ blue tile wall', 139, 0, 53, 36);
    for (let y = 0; y < 35; y += 7)
      for (let x = 139; x <= 187; x += 7) {
        g.r(x, y, 6, 6, 'lake');
        g.r(x + 1, y + 1, 4, 4, 'pool');
        g.row(x + 1, y + 2, 4, 'aqua');
        g.r(x + 2, y + 1, 1, 4, 'aqua');
        g.dot(x + 2, y + 2, (x + y) % 2 ? 'paper' : 'gold');
      }
    g.lamp(157, 0, 11);
    g.lamp(178, 0, 6);
  } else if (['cushion', 'raindrops', 'edges', 'bookmark'].includes(id)) {
    g.record('Shelves of binding cord', 139, 0, 53, 33);
    for (let i = 0; i < 4; i++) {
      const x = 142 + i * 12;
      g.r(x, 18, 10, 13, 'earth');
      g.r(x + 2, 19, 6, 11, ['red', 'blue', 'pear', 'plum'][i]);
      for (let y = 20; y < 30; y += 3) g.row(x + 2, y, 6, 'peach');
      g.row(x, 18, 10, 'gold');
    }
  } else if (id === 'starnight') {
    g.record('Open roof', 58, 0, 78, 34);
    g.r(58, 0, 78, 34, 'sky');
    for (let j = 0; j < 65; j++) g.dot(60 + g.rnd(72), g.rnd(28), j % 4 ? 'blue' : 'paper');
    g.r(61, 0, 3, 34, 'night');
    g.r(130, 0, 3, 34, 'night');
    g.row(58, 33, 78, 'sand');
    g.line(107, 10, 123, 1, 'blue');
    g.line(107, 10, 113, 7, 'aqua');
    g.r(105, 9, 4, 2, 'paper');
  }
  subject(g);
  for (let i = 0; i < Math.min(turn, 8); i++) {
    g.r(11 + i * 3, 39, 2, 3, 'plum');
    g.dot(11 + i * 3, 39, 'red');
  }
  if (chosen != null) {
    g.record('Letter delivered', 28, 46, 13, 13);
    g.medallion(34, 52, 6, chosen ? 'red' : 'pine');
  }
}
