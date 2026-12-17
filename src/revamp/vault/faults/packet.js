// The clerk's rope runs behind the front columns, with a waxed order
// folded over it. Once read, the inner print of the finished job rises
// out of the pocket. Numbers never show through the paper.
import { engraving, room } from './arcade.js';
import { fittings } from './plans.js';
import { make } from './fixtures.js';

function seal(g, x, y, role) {
  const { oval, dot, line, polygon } = g;
  for (const k of [-1, 1]) {
    const a = x + k * 17;
    polygon(
      [
        [x - 6, y],
        [x + 6, y],
        [a + 7, y + 29],
        [a, y + 26],
        [a - 6, y + 30],
      ],
      'night'
    );
    polygon(
      [
        [x - 4, y],
        [x + 4, y],
        [a + 5, y + 27],
        [a, y + 24],
        [a - 4, y + 27],
      ],
      'red'
    );
    line(x, y, a, y + 23, 'pink');
  }
  oval(x + 2, y + 2, 22, 22, 'clay');
  for (let i = 0; i < 14; i++) {
    const a = x + Math.round(19 * Math.sin((i * Math.PI) / 7)),
      b = y + Math.round(19 * Math.cos((i * Math.PI) / 7));
    oval(a, b, 4, 4, 'berry');
    oval(a, b - 1, 3, 3, 'warm');
    dot(a - 1, b - 3, 'peach');
  }
  for (const [s, c] of [
    [20, 'berry'],
    [19, 'clay'],
    [18, 'red'],
    [16, 'peach'],
    [15, 'berry'],
    [14, 'red'],
  ])
    oval(x, y, s, s, c);
  // Each workshop has its own cut. The blank spaces in the die fill with dark wax.
  const dies = [
    ['...x...', '...x...', '.x.x.x.', '..xxx..', '.x.x.x.', '..xxx..', '...x...'],
    ['.xxxxx.', '.x.x.x.', '.x.x.x.', '.x.x.x.', '.x.x.x.', '.x.x.x.', 'xx...xx'],
    ['..xxx..', '.x...x.', 'x..x..x', 'x.xxx.x', 'x..x..x', '.x...x.', '..xxx..'],
    ['.x.....', '.xxxx..', '.xxxxxx', '.x...xx', '.x.....', '.x.....', 'xxx....'],
    ['..xxx..', '.x.x.x.', 'x..x..x', 'x..xx.x', 'x.....x', '.x...x.', '..xxx..'],
    ['.....xx', '....xxx', '...xxx.', '..xxx..', '.xxx...', '.xx....', 'x..xxxx'],
    ['...x...', '..xxx..', '.x...x.', '.x.x.x.', '.x.x.x.', '.x...x.', '.xxxxx.'],
    ['..xxx..', '..x.x..', '.xxxxx.', '.xxxxx.', 'xxxxxxx', 'xxxxxxx', 'xxxxxxx'],
    ['...x...', '..xxx..', '.xxxxx.', '.xxxxx.', '...x...', '...x...', '.xxxxx.'],
    ['...x...', '..xxx..', '.x.x.x.', 'x..x..x', '...x...', '...x...', '...x...'],
  ];
  dies[role].forEach((row, j) =>
    [...row].forEach((s, i) => {
      if (s === 'x') {
        g.r(x - 7 + i * 2, y - 6 + j * 2, 2, 2, 'deep');
        g.r(x - 7 + i * 2, y - 7 + j * 2, 2, 2, 'gold');
      }
    })
  );
}
function clip(g, x, y) {
  const { r, row, oval, dot } = g;
  r(x - 4, y - 7, 9, 24, 'ink');
  r(x - 3, y - 6, 7, 21, 'burnt');
  r(x - 2, y - 6, 4, 20, 'gold');
  row(x - 2, y - 5, 3, 'paper');
  oval(x, y + 3, 4, 4, 'night');
  oval(x, y + 3, 3, 3, 'saffron');
  dot(x - 1, y + 2, 'white');
}
export function packet(ctx, p, open = 0) {
  const g = engraving(ctx, p.id),
    { r, row, line, polygon, dot, oval } = g;
  room(g, 0);
  const [shade, main, lit] = g.fabric;
  const offset = Math.round(17 * open);
  const y = 46 + offset;
  for (const s of [-1, 1]) {
    const a = 160 + 148 * s;
    r(a - 5, 20, 11, 144, 'ink');
    r(a - 3, 20, 7, 144, 'burnt');
    r(a - 2, 20, 3, 137, 'peach');
    oval(a, 20, 8, 8, 'ink');
    oval(a, 19, 6, 6, 'gold');
    dot(a - 2, 17, 'white');
    line(a, 28, 160 + s * 98, y + 6, 'ink', 3);
    line(a, 27, 160 + s * 98, y + 5, 'gold');
    for (let b = 0; b < 3; b++) {
      row(a - 6, 26 + 3 * b, 13, 'deep');
      row(a - 6, 27 + 3 * b, 13, 'clay');
    }
  }
  r(49, y, 222, 105, 'ink');
  r(51, y + 1, 218, 101, shade);
  r(57, y + 4, 206, 95, 'earth');
  r(60, y + 6, 200, 91, 'sand');
  if (open > 0) {
    const top = y + 12 - Math.round(open * 64);
    r(62, top, 196, 121, 'ink');
    r(64, top + 2, 192, 118, 'paper');
    r(69, top + 6, 182, 112, 'chalk');
    row(69, top + 5, 182, 'burnt');
    for (const s of [-1, 1]) {
      const a = 160 + 91 * s;
      r(a, top + 5, 1, 108, 'burnt');
      oval(a, top + 6, 3, 3, shade);
      dot(a, top + 6, 'gold');
    }
    const topLine = top + 1;
    const layer = { ...g };
    const adjust = (y) => topLine + Math.round((y - 19) * 0.78);
    const ax = (x) => 160 + Math.round((x - 160) * 0.74);
    layer.r = (x, y, w, h, c) =>
      r(ax(x), adjust(y), Math.max(1, Math.round(w * 0.74)), Math.max(1, Math.round(h * 0.78)), c);
    layer.row = (x, y, w, c) => layer.r(x, y, w, 1, c);
    layer.line = (x, y, a, b, c, w) => line(ax(x), adjust(y), ax(a), adjust(b), c, w);
    layer.dot = (x, y, c) => dot(ax(x), adjust(y), c);
    layer.oval = (x, y, rx, ry, c) =>
      oval(
        ax(x),
        adjust(y),
        Math.max(1, Math.round(rx * 0.74)),
        Math.max(1, Math.round(ry * 0.78)),
        c
      );
    layer.polygon = (pts, c) =>
      polygon(
        pts.map(([a, b]) => [ax(a), adjust(b)]),
        c
      );
    const keys = fittings(p.id);
    keys.forEach((key, j) => {
      const i =
        key === 'hour' ? keys.indexOf('quarter') : key === 'quarter' ? keys.indexOf('hour') : -1;
      make(layer, [84, 160, 236][j], key, p.last[j], p.caps[j], 0, p.last[i]);
    });
  }
  polygon(
    [
      [52, y + 3],
      [160, y + 60],
      [268, y + 3],
      [268, y + 102],
      [52, y + 102],
    ],
    'burnt'
  );
  polygon(
    [
      [53, y + 6],
      [160, y + 62],
      [267, y + 6],
      [267, y + 101],
      [53, y + 101],
    ],
    'chalk'
  );
  for (const s of [-1, 1]) {
    line(160 + s * 105, y + 8, 160, y + 63, 'paper', 2);
    line(160 + s * 106, y + 100, 160, y + 42, 'clay', 3);
  }
  polygon(
    [
      [53, y + 100],
      [160, y + 43],
      [267, y + 100],
    ],
    'paper'
  );
  polygon(
    [
      [53, y + 100],
      [160, y + 49],
      [267, y + 100],
    ],
    'chalk'
  );
  if (open < 0.55) {
    const tip = y + 68 - Math.round(120 * open);
    polygon(
      [
        [51, y],
        [269, y],
        [160, tip + 4],
      ],
      'burnt'
    );
    polygon(
      [
        [51, y],
        [269, y],
        [160, tip + 2],
      ],
      'gold'
    );
    polygon(
      [
        [52, y],
        [268, y],
        [160, tip],
      ],
      'paper'
    );
    line(57, y + 3, 263, y + 3, main);
    if (tip > y + 15)
      for (const s of [-1, 1]) {
        line(160 + s * 96, y + 6, 160, tip - 5, shade);
        line(160 + s * 76, y + 10, 160, tip - 9, main);
      }
  }
  for (const s of [-1, 1]) {
    clip(g, 160 + s * 98, y + 6);
    const a = 160 + s * 103;
    r(a - 3, y + 11, 7, 84, shade);
    r(a - 2, y + 12, 5, 82, main);
    for (let j = 0; j < 8; j++) {
      const b = y + j * 10 + 18;
      oval(a, b, 2, 2, shade);
      dot(a, b, lit);
    }
    for (let i = 0; i < 8; i++) {
      const x = 160 + s * (30 + i * 9);
      row(x - 2, y + 94, 5, shade);
      row(x - 2, y + 95, 5, main);
      dot(x, y + 94, 'gold');
    }
  }
  seal(g, 160, y + 56, p.id % 10);
}
