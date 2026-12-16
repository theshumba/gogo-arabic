// A small table in the square where the conversation took place. Everything,
// including the three tappable topics, shares the walker’s native pixel grid.
import { tools, inks, ornament } from '../../life/pixels.js';
import { draw as tailor } from '../../character/tailor.js';
import { neighbours, place, spots } from '../town.js';
import { districts } from '../district.js';
const {
  ink,
  dark,
  night,
  edge,
  oak,
  ochre,
  sand,
  cream,
  linen,
  glint,
  gold,
  rust,
  red,
  limestone,
  leaf,
  pine,
  green,
  lime,
  jade,
  sea,
  water,
  air,
  blush,
  plum,
  violet,
  shade,
  deepShade,
} = inks;
const weather = {
  sky: ['#acdcea', '#ffdb90', '#59466c'],
  stone: ['#77bac7', '#ecac7a', '#3b3868'],
  skyStone: '#fed68b',
  plaster: '#ffd593',
  tile: '#cf8757',
  clay: '#b96644',
  jug: '#875376',
  glass: '#91ddd5',
  channel: '#2c979d',
  deep: '#175775',
  darkLeaf: '#1e5c4c',
  silk: '#f2969a',
  terrace: '#dfc589',
  earth: '#e8b578',
  grass: '#90bb58',
  moss: '#5e9144',
  sap: '#daeb85',
  roomShade: '#48255d2e',
  soft: '#ffe79f29',
  frost: '#c1d9b8',
  warm: '#c8414526',
};
const laneTones = {
  pine,
  oak,
  clay: rust,
  blue: jade,
  wood: oak,
  brick: red,
  navy: night,
  plum,
  leaf,
  turquoise: sea,
  rose: plum,
};
const fields = [blush, air, gold, linen];
const fabrics = [red, jade, plum, leaf, rust, violet, night];
const things = {
  Baker: ['Loaf', 'Honey jar', 'Date plate'],
  Weaver: ['Thread', 'Cloth roll', 'Scroll'],
  Courier: ['Letter', 'Book', 'Ink pot'],
  Gardener: ['Leaf pot', 'Water jug', 'Cut roses'],
  Bookbinder: ['Book', 'Scroll', 'Ink pot'],
  Potter: ['Blue vase', 'Water jug', 'Glass flask'],
  Beekeeper: ['Honey jar', 'Blossom', 'Teacup'],
  Carpenter: ['Pebble tray', 'Spice box', 'Scroll'],
  'Tea seller': ['Teapot', 'Teacup', 'Date plate'],
  Dyer: ['Cloth roll', 'Thread', 'Blue vase'],
};
export const dimensions = [288, 160];
const trayXs = [117, 144, 171];
export function placeCards(s, id = s.id, guest) {
  const host = neighbours[id],
    square = place(id, s.day, s.period);
  return {
    host,
    spot: spots[square],
    square,
    guest: neighbours[guest],
    tone: laneTones[districts[host.lane].tone],
    pattern: (host.id + host.lane) % 8,
    season: Math.floor(s.day / 7) % 4,
    period: s.period,
    trade: things[host.job],
    accent: fabrics[((host.id % 20) + host.lane * 2) % fabrics.length],
    cups: trayXs.map((x, i) => ({ name: ['Question', 'Memory', 'Invitation'][i], x, y: 91 })),
  };
}
export function thingsAt(settings) {
  const { host, spot, guest, cups } = settings;
  return [
    ['hero', 'Player', 88, 72, 16, 24],
    ['host', host.name, 184, 72, 16, 24],
    ...(guest ? [['guest', guest.name, 136, 51, 16, 24]] : []),
    ['setting', spot, 0, 0, 288, 54],
    ['table', 'Shared table', 103, 78, 82, 32],
    ['shelf', host.job + '’s work', 236, 70, 43, 40],
    ...cups.map((c) => ['topic', c.name, c.x - 11, c.y - 12, 22, 24]),
  ].map(([kind, name, x, y, w, h]) => ({ kind, name, x: x / 16, y: y / 16, w: w / 16, h: h / 16 }));
}
export function pickTopic(settings, x, y) {
  if (y < 66 || y >= 116) return -1;
  return settings.cups.findIndex((c) => Math.abs(c.x - x) <= 13);
}
function glow(t, x, y, span, period) {
  const { r, box, aureole, line, gem } = t;
  line(x, y - span, x, y - 9, edge);
  box(x - 5, y - 10, 11, 3, oak);
  box(x - 4, y - 8, 9, 10, period === 2 ? gold : sand);
  r(x - 1, y - 7, 2, 7, glint);
  r(x - 5, y - 5, 11, 1, edge);
  box(x - 5, y + 1, 11, 3, red);
  gem(x, y + 5, gold);
  if (period === 2) aureole(x, y - 3, 14, gold);
}
function bush(t, x, y, w, theme, seed) {
  const { oval, r, gem, dot } = t;
  oval(x, y, w, 6, pine);
  oval(x, y - 3, w - 1, 6, leaf);
  for (let i = 0; i < w * 2; i++) {
    const u = x + ((i * 17 + seed) % (w * 2)) - w,
      v = y - ((i * 7 + seed) % 10);
    oval(u, v, 2 + (i % 2), 2, i % 2 ? leaf : green);
    r(u - 2, v - 2, 3, 1, lime);
    if (i % 6 === 0) {
      gem(u, v, theme);
      dot(u, v, cream);
    }
  }
}
function canopy(t, x, y, pal, seed) {
  const { box, line, r } = t;
  box(x - 3, y - 28, 7, 30, oak);
  line(x - 1, y - 12, x - 11, y - 23, ink);
  line(x + 1, y - 9, x + 13, y - 23, ink);
  line(x - 1, y - 12, x - 10, y - 21, oak);
  line(x + 1, y - 9, x + 12, y - 21, oak);
  r(x - 1, y - 12, 1, 10, ochre);
  for (const [dx, dy, w] of [
    [0, -14, 22],
    [-10, -21, 14],
    [11, -22, 15],
    [0, -28, 16],
  ])
    bush(t, x + dx, y + dy, w, pal, seed + dx);
}
function sky(t, o) {
  const { r, dot, oval } = t;
  const { period, pattern } = o;
  r(0, 0, 288, 62, weather.sky[period]);
  oval(period === 2 ? 188 : 102, 17, 11, 11, period === 2 ? glint : gold);
  for (let i = 0; i < 18; i++) {
    const x = i * 16,
      h = 20 + ((i * 31 + pattern * 7) % 17);
    r(x, h, 16, 46 - h, weather.stone[period]);
    r(x + 3, h - 4, 10, 4, weather.stone[period]);
    if (i % 3 === 1) r(x + 6, h - 9, 4, 5, weather.stone[period]);
    if (period === 2) dot(x + (i % 7), 5 + ((i * 7) % 9), cream);
  }
  for (let n = 0; n < 12; n++) {
    const x = n * 24,
      y = 33 + ((n * 17 + pattern) % 16);
    r(x, y, 24, 58 - y, n % 3 === 2 ? rust : ochre);
    r(x, y, 24, 2, linen);
    for (let i = 0; i < 3; i++) r(x + 3 + 7 * i, y + 4, 4, 6, period === 2 ? gold : edge);
  }
}
function steps(t, o) {
  const { r, box, tile } = t;
  box(0, 44, 288, 11, oak);
  tile(0, 45, 288, 8, o.pattern, o.tone, cream);
  for (let n = 0; n < 3; n++) box(108 - 7 * n, 49 + 4 * n, 72 + 14 * n, 6, linen);
  for (const x of [93, 195]) {
    box(x - 3, 39, 7, 13, edge);
    r(x - 5, 38, 11, 4, gold);
  }
}
function arch(t, x, y, w, h, accent) {
  const { r, line, box, dot } = t;
  for (let u = -w; u <= w; u++) {
    const b = Math.round(h * (1 - Math.sqrt(1 - (u * u) / (w * w))));
    r(x + u, y - 21, 1, b + 22, weather.plaster);
    r(x + u, y + b, 1, 3, ink);
    r(x + u, y + b - 3, 1, 3, accent);
    if (u % 4 === 0) dot(x + u, y + b - 2, cream);
  }
  for (const at of [x - w, x + w]) {
    box(at - 4, y + h, 9, 54 - y - h, linen);
    line(at - 1, y + h + 1, at - 1, 50, cream);
    box(at - 6, 48, 13, 7, ochre);
    box(at - 6, y + h - 1, 13, 6, accent);
  }
}
function tray(t, x, y, items, colour, count = 4) {
  const { box, r, tile } = t;
  box(x, y, count * 11 + 8, 15, oak);
  r(x + 2, y + 1, count * 11 + 4, 3, sand);
  tile(x + 2, y + 5, count * 11 + 4, 8, 2, colour, cream);
  for (let j = 0; j < count; j++)
    ornament(t, items[j % items.length], x + 9 + j * 11, y + 3, colour);
}
function awning(t, x, w, c, trim) {
  const { r, line, box, oval, dot } = t;
  for (const a of [x + 6, x + w - 9]) {
    box(a, 8, 5, 43, oak);
    r(a + 2, 10, 1, 36, sand);
  }
  r(x, 2, w, 22, ink);
  for (let u = 1; u < w - 2; u += 8) {
    const colour = (u - 1) % 16 === 0 ? c : trim;
    r(x + u, 4, 8, 18, colour);
    line(x + u, 5, x + u + 1, 20, shade);
    oval(x + u + 3, 23, 4, 3, ink);
    oval(x + u + 3, 22, 3, 3, colour);
    dot(x + u + 3, 23, gold);
  }
  box(x + 1, 1, w - 2, 4, oak);
  r(x + 2, 16, w - 4, 2, shade);
}
function workshop(t, o) {
  const { r, box, tile, line, gem, oval } = t;
  r(0, 0, 288, 54, weather.plaster);
  for (let i = 0; i < 24; i++) {
    r(12 * i, 0, 1, 52, shade);
    gem(12 * i + 5, 37, shade);
  }
  for (const x of [3, 102, 179, 278]) {
    box(x, 0, 8, 54, oak);
    r(x + 2, 0, 2, 53, ochre);
  }
  for (const x of [19, 197]) {
    box(x, 6, 74, 42, edge);
    r(x + 2, 10, 70, 35, dark);
    for (const y of [21, 36]) {
      for (let j = 0; j < 6; j++) ornament(t, o.trade[(j + y) % 3], x + 9 + j * 11, y, o.accent);
      box(x - 2, y, 78, 5, oak);
    }
    tile(x, 42, 74, 7, o.pattern, o.accent, cream);
  }
  oval(144, 24, 25, 21, ink);
  oval(144, 24, 22, 18, o.period === 2 ? weather.stone[2] : air);
  for (let n = 0; n < 8; n++) {
    const a = (Math.PI * n) / 4;
    line(144, 24, 144 + Math.round(Math.cos(a) * 23), 24 + Math.round(Math.sin(a) * 19), oak);
  }
  oval(144, 24, 7, 6, edge);
  oval(144, 24, 5, 4, gold);
  gem(144, 24, cream);
  for (const x of [112, 176]) glow(t, x, 26, 22, o.period);
  box(0, 0, 288, 5, edge);
  box(0, 49, 288, 7, oak);
}
function back(t, o, f) {
  const { r, box, tile, oval, dot } = t;
  sky(t, o);
  const { square, season, tone, period, accent } = o;
  if (square === 2) {
    workshop(t, o);
    return;
  }
  if (square === 0) {
    steps(t, o);
    for (let i = 0; i < 5; i++) arch(t, 29 + 58 * i, 10, 29, 17, i % 2 ? tone : accent);
    box(0, 0, 288, 9, oak);
    tile(1, 1, 286, 7, o.pattern, tone, cream);
    for (const u of [28, 260]) glow(t, u, 27, 21, period);
    bush(t, 39, 51, 28, fields[season], 3);
    bush(t, 245, 51, 28, fields[season], 7);
  } else if (square === 1) {
    steps(t, o);
    awning(t, 7, 88, tone, cream);
    awning(t, 191, 88, accent, cream);
    tray(t, 14, 41, o.trade, accent, 6);
    tray(t, 198, 41, ['Fruit bowl', 'Water jug', 'Loaf'], tone, 6);
    for (const x of [99, 184]) glow(t, x, 29, 29, period);
    box(88, 0, 107, 5, oak);
    for (let i = 0; i < 7; i++)
      for (let j = 0; j < 5; j++) r(101 + i * 13 + j, 5 + j, 10 - j * 2, 1, i % 2 ? gold : accent);
  } else {
    r(0, 37, 288, 18, weather.grass);
    for (let k = 0; k < 12; k++) canopy(t, k * 26, 41 + (k % 2) * 3, fields[season], k);
    r(0, 47, 288, 16, weather.deep);
    r(0, 49, 288, 11, weather.channel);
    for (let i = 0; i < 38; i++)
      r(
        (i * 103 + Math.floor(f / 2)) % 281,
        50 + ((i * 19) % 10),
        2 + (i % 5),
        1,
        i % 4 === 0 ? air : water
      );
    for (let i = 0; i < 6; i++) {
      const x = 127 + 6 * i;
      box(x, 43, 7, 24, oak);
      r(x + 2, 46, 2, 17, sand);
    }
    for (const x of [53, 228]) {
      oval(x, 47, 25, 7, edge);
      oval(x, 45, 24, 6, linen);
      oval(x, 45, 21, 4, sea);
      box(x - 4, 25, 9, 20, limestone);
      oval(x, 28, 15, 4, edge);
      oval(x, 27, 14, 3, cream);
      oval(x, 27, 11, 2, water);
      box(x - 1, 13, 3, 13, jade);
      for (let j = 0; j < 7; j++) {
        dot(x - 10, 31 + ((j + f) % 13), air);
        dot(x + 9, 31 + ((j + 2 * f) % 13), air);
        r(x - 1, 13 + ((j + f) % 10), 2, 2, glint);
      }
    }
  }
}
function floor(t, o) {
  const { r, dot, line, box, tile } = t;
  const { tone, square, pattern, season, accent } = o;
  if (square === 2) {
    for (let i = 0; i < 15; i++) {
      const y = 54 + 8 * i;
      r(0, y, 288, 7, oak);
      r(0, y, 288, 1, ochre);
      for (let k = 0; k < 8; k++) {
        const x = k * 44 - (i % 2) * 22;
        r(x, y, 1, 7, ink);
        r(x + 3, y + 2, 18 + ((k * 3) % 9), 1, ochre);
        dot(x + 2, y + 3, sand);
      }
    }
  } else if (square === 3) {
    r(0, 54, 288, 106, season === 3 ? weather.frost : weather.grass);
    for (let n = 0; n < 420; n++) {
      const x = (n * 109) % 288,
        y = 54 + ((n * 81) % 106);
      r(x, y, (n % 3) + 1, 1, n % 2 ? weather.moss : weather.sap);
      if (n % 19 === 0) dot(x + 1, y - 1, glint);
    }
    for (let y = 62; y < 160; y++) {
      const span = 93 + (y % 5);
      r(144 - span, y, span * 2, 1, weather.earth);
    }
  } else {
    for (let i = 0; i < 12; i++) {
      const y = 54 + i * 10;
      for (let n = 0; n < 18; n++) {
        const x = n * 18 - (i % 2) * 9;
        box(x, y, 19, 11, i % 3 ? weather.terrace : linen, weather.tile);
        dot(x + 5, y + 6, ochre);
        if (square === 0 && n % 3 === 1) line(x + 5, y + 7, x + 12, y + 3, shade);
      }
    }
  }
  box(67, 68, 154, 67, dark);
  box(68, 69, 152, 65, tone);
  for (const x of [70, 205]) tile(x, 71, 13, 61, pattern, accent, cream);
  for (const y of [71, 119]) tile(83, y, 122, 13, pattern, accent, gold);
  box(83, 84, 122, 35, tone);
  r(86, 87, 116, 29, shade);
  for (let i = 0; i < 16; i++) {
    r(66, 70 + i * 4, 3, 2, glint);
    r(219, 70 + i * 4, 3, 2, glint);
  }
  for (const x of [92, 196]) box(x - 6, 96, 17, 13, accent);
}
function side(t, o, k) {
  const { r, box, oval, line, gem, tile } = t;
  const x = k ? 234 : 10,
    y = 80;
  if (o.square === 3) {
    canopy(t, x + 19, 89, fields[o.season], k + 7);
  }
  box(x + 4, y + 11, 5, 23, oak);
  box(x + 34, y + 11, 5, 23, oak);
  box(x, y + 1, 43, 25, edge);
  r(x + 2, y + 4, 39, 8, sand);
  tile(x + 2, y + 14, 39, 10, o.pattern, o.accent, cream);
  for (let j = 0; j < 3; j++)
    ornament(
      t,
      (k ? o.trade : ['Teapot', 'Teacup', 'Date plate'])[j],
      x + 9 + 12 * j,
      y + 8,
      o.tone
    );
  if (!k) {
    for (const u of [0, 33]) box(x + u, 53, 5, 29, oak);
    box(x - 1, 52, 40, 5, o.tone);
    glow(t, x + 19, 70, 15, o.period);
  } else {
    if (o.host.job === 'Carpenter' || o.host.job === 'Weaver') {
      box(x + 3, 58, 37, 22, oak);
      r(x + 5, 61, 33, 17, dark);
      for (let j = 0; j < 8; j++)
        line(x + 7 + j * 4, 61, x + 7 + j * 4, 77, j % 2 ? o.accent : cream);
      r(x + 8, 66, 26, 2, gold);
    } else if (o.host.job === 'Baker' || o.host.job === 'Potter') {
      oval(x + 20, 72, 18, 17, edge);
      r(x + 2, 70, 37, 12, edge);
      oval(x + 20, 72, 16, 15, rust);
      r(x + 4, 70, 33, 11, rust);
      oval(x + 20, 74, 11, 9, ink);
      r(x + 9, 74, 23, 7, dark);
      for (let j = 0; j < 7; j++) gem(x + 12 + j * 3, 78 - (j % 3), gold);
    } else tray(t, x + 2, 67, o.trade, o.tone, 3);
  }
  for (let j = 0; j < 3; j++)
    bush(t, x + 7 + j * 14, 146 + (j % 2) * 5, 8, fields[o.season], k + j * 7);
}
export function drawPorch(g, people, o, view = {}, f = 0) {
  g.imageSmoothingEnabled = false;
  const t = tools(g),
    { r, box, shadow, oval, tile, gem, aureole, dot } = t;
  const { host, period, guest, tone, accent, cups } = o;
  r(0, 0, 288, 160, ink);
  floor(t, o);
  back(t, o, f);
  side(t, o, 0);
  side(t, o, 1);
  const who = (x, y, row, dir, fit) => {
    oval(x + 8, y + 21, 9, 3, deepShade);
    if (fit)
      tailor(g, fit, x, y, ['down', 'left', 'right', 'up'][dir], 0, 'idle', Math.floor(f / 6) % 4);
    else g.drawImage(people, dir * 64, row * 24, 16, 24, x, y, 16, 24);
  };
  if (!guest) {
    box(133, 64, 22, 13, tone);
    if (view.book) ornament(t, 'Book', 144, 73, accent);
  }
  for (const x of [109, 174]) box(x, 95, 5, 16, oak);
  shadow(103, 104, 82, 4);
  box(103, 76, 82, 28, edge);
  box(104, 77, 80, 23, ochre);
  r(105, 80, 78, 16, sand);
  tile(105, 97, 78, 5, 1, tone, gold);
  for (const [i, q] of cups.entries()) {
    const selected = view.selected === i;
    oval(q.x, q.y - 1, 11, 7, ink);
    oval(q.x, q.y - 2, 10, 6, selected ? gold : cream);
    oval(q.x, q.y - 2, 8, 4, selected ? cream : linen);
    ornament(t, ['Teacup', 'Book', 'Letter'][i], q.x, q.y, tone);
    if (selected) {
      for (let a = 0; a < 4; a++) r(q.x - 4 + a, 70 + a, 9 - 2 * a, 1, ink);
      for (let a = 0; a < 3; a++) r(q.x - 3 + a, 70 + a, 7 - 2 * a, 1, gold);
      if (i === 0)
        for (let j = 0; j < 3; j++)
          dot(q.x + ((f + j) % 3) - 1, q.y - 8 - ((j * 3 + f) % 7), glint);
    }
  }

  if (view.keepsake) {
    box(199, 59, 20, 9, oak);
    box(198, 65, 22, 3, accent);
    ornament(t, view.keepsake, 209, 63, accent);
  }
  if (view.ready) gem(192, 66, gold);
  if (view.bonds) for (let i = 0; i < view.bonds; i++) gem(137 + i * 5, 108, gold);
  for (const x of [62, 226]) {
    box(x - 3, 115, 7, 36, oak);
    box(x - 7, 145, 15, 8, edge);
    box(x - 7, 111, 15, 17, ink);
    r(x - 5, 113, 11, 12, period === 2 ? gold : linen);
    r(x - 1, 113, 3, 12, cream);
    r(x - 6, 118, 13, 1, edge);
    box(x - 9, 109, 19, 5, tone);
  }
  for (const x of [0, 235]) {
    box(x, 148, 53, 11, oak);
    for (let j = 0; j < 4; j++) bush(t, x + 6 + j * 14, 152, 9, fields[o.season], j);
  }
  for (let j = 0; j < 4; j++) {
    const w = 100 + j * 12;
    box(144 - w / 2, 135 + j * 7, w, 8, o.square === 2 ? oak : limestone);
    r(145 - w / 2, 136 + j * 7, w - 2, 1, cream);
  }
  if (period === 2) {
    r(0, 0, 288, 160, weather.roomShade);
    for (const x of [62, 226]) aureole(x, 117, 24, gold);
    aureole(144, 81, 36, gold);
  } else
    for (const x of [62, 205])
      for (let y = 0; y < 160; y++) r(x - Math.floor(y * 0.3), y, 18, 1, weather.soft);
  if (guest) who(136, 51, guest.row, 0);
  who(88, 72, view.row ?? 0, 2, view.fit);
  who(184, 72, host.row, 1);
  if (o.season === 3 && o.square !== 2)
    for (let j = 0; j < 23; j++) dot((j * 43 + f) % 285, (j * 23 + f) % 148, glint);
}
