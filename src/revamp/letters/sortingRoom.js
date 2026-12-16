import { tools, inks, ornament } from '../life/pixels.js';
import { outfit, draw } from '../character/tailor.js';
export const width = 208,
  height = 88;
const drawers = Array.from({ length: 12 }, (_, k) => [
  70 + (k % 4) * 17,
  8 + Math.floor(k / 4) * 13,
]);
const hands = [
  [53, 40],
  [139, 40],
];
const packets = [82, 94, 106, 118];
const panes = [7, 150];
const hangs = [59, 147];
const cabinets = [1, 169];
const goods = [
  ['Leaf pot', 9],
  ['Book', 20],
  ['Thread', 32],
  ['Scroll', 177],
  ['Ink pot', 188],
  ['Lantern', 200],
];
export const places = [
  ...panes.map((x) => ['View', 'arch', x, 2, 51, 49]),
  ...hangs.map((x) => ['Hanging light', 'lamp', x - 3, 7, 7, 14]),
  ...cabinets.map((x) => ['Parcel cupboard', 'shelves', x, 43, 38, 18]),
  ...goods.map(([name, x]) => [name, 'shelf object', x - 4, 35, 9, 9]),
  ...drawers.map(([x, y], i) => ['Box ' + (i + 1), 'mail', x, y, 17, 13]),
  ...hands.map(([x, y], i) => [i ? 'Adil' : 'Writer', 'resident', x, y, 16, 24]),
  ['Sorting desk', 'desk', 79, 51, 50, 23],
  ...packets.map((x, k) => ['Turn ' + (k + 1), 'pocket', x, 55, 10, 9]),
  ['Carpet', 'rug', 50, 61, 108, 25],
  ['Inkwell', 'desk prop', 97, 43, 9, 9],
  ['Writing paper', 'desk prop', 106, 44, 10, 8],
];
const seals = [
  inks.leaf,
  inks.red,
  inks.plum,
  inks.sea,
  inks.gold,
  inks.red,
  inks.green,
  inks.rust,
  inks.grey,
  inks.water,
  inks.jade,
  inks.violet,
];
const home = [0, 0, 1, 1, 2, 2, 3, 4, 5, 6, 6, 7];
function arch(t, x, zone, m) {
  const { r, dot, box, gem, line, oval } = t;
  const {
    linen,
    sand,
    ink,
    red,
    gold,
    night,
    jade,
    glint,
    cream,
    leaf,
    air,
    sea,
    water,
    rust,
    sky = air,
    plum,
    grey,
    violet,
    green,
    stone,
    lime,
    pine,
    ochre,
  } = inks;
  const dusk = zone === 4 || zone === 7;
  for (let y = 0; y < 48; y++) {
    const n = Math.max(0, 16 - y);
    r(x + n, 2 + y, 51 - 2 * n, 1, ink);
    if (y > 1) r(x + n + 1, 2 + y, 49 - 2 * n, 1, ochre);
    if (y > 2) r(x + n + 2, 2 + y, 47 - 2 * n, 1, gold);
    if (y > 3) r(x + n + 3, 2 + y, 45 - 2 * n, 1, jade);
    if (y > 5)
      r(x + n + 5, 2 + y, 41 - 2 * n, 1, dusk ? (y > 22 ? violet : night) : y > 22 ? cream : sky);
  }
  if (x < 100) oval(x + 22, 15, 4, 4, dusk ? cream : glint);
  if (dusk)
    for (const [u, v] of [
      [14, 13],
      [19, 21],
      [31, 11],
      [39, 16],
    ])
      dot(x + u, v, gold);
  else {
    r(x + 25, 17, 12, 2, glint);
    r(x + 28, 16, 5, 1, glint);
  }
  r(x + 5, 31, 41, 16, [sea, sand, sand, green, ochre, stone, sea, plum][zone]);
  if (zone === 0) {
    if (x < 100) {
      for (let i = 0; i < 4; i++) {
        const a = x + 5 + i * 10,
          b = 22 + (i % 2) * 3;
        r(a, b, 11, 12, stone);
        r(a, b, 11, 4, leaf);
        r(a, b, 11, 1, lime);
      }
      r(x + 18, 23, 12, 15, water);
      for (let j = 0; j < 3; j++) r(x + 20 + j * 3, 23 + ((j * 2 + m) % 5), 1, 8, glint);
      r(x + 16, 37, 16, 2, cream);
      r(x + 20, 39, 17, 1, water);
    } else {
      r(x + 5, 27, 41, 12, sand);
      for (let a = 0; a < 4; a++) r(x + 6 + a * 10, 25 - (a % 2), 8, 6, linen);
      for (const a of [x + 15, x + 36]) {
        line(a, 37, a + 2, 21, ink);
        line(a + 1, 35, a + 3, 21, ochre);
        for (let i = -2; i < 3; i++) {
          line(a + 2, 21, a + i * 4, 19 + i * i, pine);
          line(a + 2, 20, a + i * 4, 18 + i * i, green);
        }
      }
    }
  }
  if (zone === 1 || zone === 2 || zone === 7) {
    for (let i = 0; i < 4; i++) {
      const a = x + 6 + i * 10,
        b = 24 + (i % 3) * 3;
      r(a, b, 10, 39 - b, dusk ? plum : linen);
      r(a, b, 10, 1, ink);
      r(a + 2, b + 3, 3, 5, dusk ? gold : jade);
      if (zone === 2) for (let j = 0; j < 5; j++) r(a + j * 2, b - 1, 2, 3, j % 2 ? rust : cream);
      if (zone === 7 || zone === 1) {
        oval(a + 5, b - 2, 4, 3, jade);
        r(a + 4, b - 5, 1, 5, gold);
      }
    }
  }
  if (zone === 3)
    for (let j = 0; j < 6; j++) {
      const a = x + 9 + j * 6;
      r(a, 27, 2, 10, ink);
      oval(a, 26 - (j % 2) * 3, 4, 5, leaf);
      oval(a, 24 - (j % 2) * 3, 3, 3, green);
      dot(a, 25, gold);
      dot(a - 2, 24, rust);
    }
  if (zone === 4 || zone === 5)
    for (let j = 0; j < 2; j++) {
      const a = x + 15 + j * 20;
      for (let k = 0; k < 10; k++) {
        r(a - k, 22 + k, 2 * k + 1, 1, zone === 5 ? grey : rust);
        r(a - k, 22 + k, k, 1, zone === 5 ? stone : cream);
        if (zone === 5 && k < 4) r(a - k, 22 + k, 2 * k + 1, 1, glint);
      }
      if (zone === 4) r(a - 2, 27, 4, 5, ink);
    }
  if (zone === 6 && x < 100) {
    for (let j = 0; j < 12; j++) r(x + 16 - j, 18 + j, j + 1, 1, glint);
    r(x + 17, 18, 1, 14, ink);
    r(x + 10, 31, 17, 2, rust);
  }
  if (x > 100 && zone === 6) {
    r(x + 31, 18, 6, 21, cream);
    r(x + 30, 22, 8, 4, red);
    box(x + 29, 15, 10, 6, gold);
    r(x + 30, 14, 8, 1, rust);
    r(x + 31, 13, 6, 1, rust);
    oval(x + 33, 37, 10, 3, stone);
    r(x + 29, 35, 7, 1, linen);
  }
  if (x > 100 && zone && zone !== 6) {
    const root = x + 32;
    r(root, 19, 2, 20, ink);
    r(root + 1, 27, 1, 12, ochre);
    for (let k = -1; k <= 1; k++) {
      oval(root + k * 5, 20 + Math.abs(k) * 3, 5, 5, dusk ? pine : leaf);
      oval(root + k * 5 - 1, 18 + Math.abs(k) * 3, 4, 4, dusk ? leaf : green);
      dot(root + k * 5, 17 + Math.abs(k) * 3, lime);
    }
  }
  if (zone === 4)
    for (let i = 0; i < 3; i++) {
      r(x + 10 + i * 13, 31, 2, 6, ink);
      box(x + 9 + i * 13, 29, 4, 5, gold);
    }
  if (zone === 5)
    for (let i = 0; i < 4; i++) {
      r(x + 7 + i * 10, 30, 10, 8, glint);
      r(x + 8 + i * 10, 29, 7, 3, glint);
      r(x + 8 + i * 10, 37, 8, 1, sky);
    }
  if (zone === 3)
    for (let i = 0; i < 13; i++) {
      dot(x + 8 + ((i * 7) % 33), 34 + (i % 5), cream);
      dot(x + 7 + ((i * 7) % 33), 35 + (i % 5), glint);
    }
  if (!zone || zone === 6)
    for (let i = 0; i < 4; i++) r(x + 6 + ((7 * i + 4 * m) % 31), 39 + i * 2, 6, 1, water);
  for (const a of [x + 1, x + 46]) {
    box(a, 19, 4, 31, jade);
    box(a - 1, 17, 6, 5, gold);
    gem(a + 2, 19, ink);
  }
  box(x, 45, 51, 5, sand);
}
function paper(t, x, y, seal, open) {
  const { r, line, box, dot } = t,
    { ink, linen, cream, glint } = inks;
  box(x, y, 10, 7, open ? glint : linen);
  if (open) {
    line(x + 1, y + 1, x + 4, y - 2, ink);
    line(x + 5, y - 2, x + 8, y + 1, ink);
    r(x + 3, y, 4, 1, cream);
    r(x + 2, y + 2, 6, 1, linen);
  } else {
    line(x + 1, y + 1, x + 4, y + 3, ink);
    line(x + 5, y + 3, x + 8, y + 1, ink);
  }
  r(x + 4, y + 3, 2, 2, seal);
  dot(x + 4, y + 3, cream);
}
export function desk(g, writer, sent, opened, phase = 0) {
  const t = tools(g),
    { r, box, tile, dot, gem, oval, shadow } = t;
  const {
    ink,
    edge,
    oak,
    ochre,
    glint,
    cream,
    sea,
    jade,
    red,
    linen,
    sand,
    shade,
    deepShade,
    gold,
    plum,
    rust,
    water,
  } = inks;
  r(0, 0, width, height, edge);
  tile(0, 0, width, 51, 2, oak, ochre);
  r(0, 0, width, 5, ink);
  r(0, 4, width, 1, gold);
  for (let y = 51; y < 88; y += 6) {
    r(0, y, width, 5, ochre);
    r(0, y, width, 1, sand);
    for (let x = (y % 5) * 7; x < 208; x += 33) {
      r(x, y, 1, 5, oak);
      r(x + 5, y + 2, 8, 1, oak);
    }
  }
  r(0, 51, width, 3, deepShade);
  for (const x of panes) arch(t, x, home[writer], phase);
  for (let j = 0; j < 30; j++) for (const x of [29, 153]) r(x + j, 50 + j, 18, 1, inks.ray);
  for (const x of cabinets) {
    shadow(x, 60, 38);
    box(x, 43, 38, 18, oak);
    for (let i = 0; i < 4; i++) {
      const a = x + 2 + i * 9;
      box(a, 47, 8, 12, edge);
      r(a + 1, 48, 5, 7, [jade, plum, red, ink][i]);
      r(a + 2, 51, 4, 1, cream);
      dot(a + 4, 57, gold);
    }
  }
  for (const [name, x] of goods) ornament(t, name, x, 43, jade);
  for (const x of hangs) {
    r(x, 0, 1, 15, ink);
    ornament(t, 'Lantern', x, 21, gold);
  }
  box(66, 3, 76, 47, edge);
  box(64, 2, 80, 5, oak);
  drawers.forEach(([x, y], i) => {
    box(x, y, 17, 13, i === writer ? gold : oak);
    r(x + 2, y + 2, 13, 9, i === writer ? red : ink);
    if (opened[i] || i === writer) paper(t, x + 4, y + 3, seals[i], i === writer);
    else {
      r(x + 3, y + 3, 11, 6, edge);
      r(x + 5, y + 5, 7, 1, ochre);
    }
    r(x + 6, y + 10, 5, 2, seals[i]);
  });
  for (let x = 52; x < 157; x += 3) r(x, 60, 1, 27, linen);
  box(50, 61, 108, 25, red);
  tile(52, 63, 104, 21, 5, plum, rust);
  box(57, 65, 94, 17, jade);
  tile(59, 67, 90, 13, 0, sea, water);
  for (const x of [49, 155]) {
    r(x, 11, 3, 35, ink);
    r(x, 11, 1, 34, ochre);
    r(x - 1, 22, 5, 3, gold);
  }
  for (const [x, y] of hands) {
    oval(x + 8, y + 23, 9, 3, shade);
    oval(x + 8, y + 23, 6, 2, deepShade);
  }
  draw(
    g,
    {
      ...outfit([0, 1, 5, 4, 3, 6, 4, 7, 0, 5, 6, 3][writer]),
      gesture: 15,
      body: writer + 1,
      pack: 0,
    },
    ...hands[0],
    'down',
    0,
    'emote',
    phase
  );
  draw(g, { ...outfit(2), gesture: 4, pack: 1 }, ...hands[1], 'left', 0, 'idle', phase);
  shadow(79, 72, 50);
  for (const x of [80, 122]) box(x, 59, 6, 14, oak);
  box(79, 51, 50, 17, edge);
  r(80, 52, 48, 11, sand);
  r(80, 63, 48, 1, cream);
  for (const x of [82, 124]) gem(x, 65, gold);
  ornament(t, 'Ink pot', 100, 53, ink);
  ornament(t, 'Letter', 110, 53, jade);
  for (const [k, x] of packets.entries()) {
    if (k < sent) paper(t, x, 55, jade, false);
    else if (k === sent) {
      paper(t, x, 55, red, true);
      dot(x + 4, 58, glint);
    } else {
      box(x, 56, 9, 6, ochre, edge);
      r(x + 2, 59, 5, 1, edge);
    }
  }
}
