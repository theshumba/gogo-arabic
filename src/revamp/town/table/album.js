// A book on the desk. Native 288 × 160, including the two witnesses.
// The initial contains a picture from the shared theme, never pretend text.
import { tools, inks, ornament } from '../../life/pixels.js';
import { themeOf } from './subjects.js';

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
const hues = [red, jade, plum, pine, rust, night];
const ground = [linen, limestone, sand];
function tileEdge(t, x, y, k, tone) {
  const { r, gem, line } = t;
  r(x, y, 18, 1, tone);
  r(x, y, 1, 11, tone);
  for (let j = 1; j <= 3; j++) line(x + 1, y + j * 2, x + j * 3, y + 1, tone);
  gem(x + 8, y + 3, gold);
  gem(x + 12, y + 2, k % 2 ? plum : red);
}
function binding(t, theme) {
  const { r, box, gem, tile, line, oval } = t;
  r(0, 0, 288, 160, dark);
  for (let j = 0; j < 12; j++) {
    const x = j * 25;
    r(x, 0, 24, 160, oak);
    r(x + 1, 0, 2, 160, ochre);
    line(x + 9, 0, x + 5, 41, edge);
    line(x + 17, 131, x + 21, 159, edge);
  }
  tile(0, 25, 288, 110, theme.index % 9, hues[(theme.index + 2) % 6], sand);
  for (const y of [19, 130]) {
    r(0, y, 288, 9, ink);
    tile(0, y + 1, 288, 7, 5, plum, gold);
  }
  r(18, 16, 254, 137, deepShade);
  r(13, 11, 264, 137, ink);
  box(15, 12, 258, 135, red);
  for (const x of [16, 264])
    for (const y of [14, 134]) {
      box(x, y, 8, 11, gold);
      gem(x + 3, y + 5, rust);
    }
  for (let i = 0; i < 246; i++) {
    const x = i + 21,
      h = 14 - Math.round(Math.sin((i * Math.PI * 2) / 245) ** 2 * 10);
    r(x, h, 1, 129, ink);
    r(x, h + 1, 1, 127, cream);
    r(x, h + 118, 1, 10, linen);
    for (let j = 0; j < 3; j++) r(x, h + 118 + j * 4, 1, 1, j ? ochre : ink);
  }
  for (let j = 0; j < 6; j++) {
    r(137 + j, 15, 1, 117, j % 3 === 1 ? shade : linen);
    r(144 + j, 15, 1, 117, j % 3 === 2 ? shade : linen);
  }
  r(143, 14, 2, 126, edge);
  for (let k = 0; k < 8; k++) {
    const y = 20 + 15 * k;
    line(140, y, 147, y + 3, ink);
    line(140, y + 1, 147, y + 4, sand);
  }
  oval(144, 144, 11, 4, red);
  for (const x of [42, 235]) {
    r(x, 125, 10, 28, ink);
    tile(x + 1, 125, 8, 29, 2, hues[(theme.index + x) % 6], cream);
    for (let j = 0; j < 4; j++) r(x + j + 1, 153 - j, 8 - j * 2, 1, ink);
  }
}
function branch(t, x, y, size, k) {
  const { box, line, oval, r, gem } = t;
  box(x - 2, y - size + 7, 5, size - 7, oak);
  line(x, y - 7, x - 6, y - 15, edge);
  line(x + 1, y - 10, x + 5, y - 15, oak);
  for (const [dx, dy, w] of [
    [0, 8, 9],
    [6, 2, 6],
    [-5, 3, 7],
    [1, 0, 6],
  ]) {
    oval(x + dx, y - size + dy, w, 6, pine);
    oval(x + dx, y - size + dy - 2, w - 1, 5, k ? leaf : rust);
    for (let a = 0; a < 5; a++) {
      r(x + dx + ((a * 3) % w) - 3, y - size + dy - 6 + (a % 4), 3, 1, k ? green : gold);
    }
    gem(x + dx + 1, y - size + dy, k ? blush : linen);
  }
}
function base(t, x, y, theme, side, hue) {
  const { r, box, gem, oval, tile, shadow, line } = t;
  const key = theme.art,
    day = !side;
  const sky = day ? air : violet;
  box(x - 42, y - 48, 85, 63, ink);
  r(x - 41, y - 47, 83, 60, sky);
  oval(x + (day ? -24 : 21), y - 35, 7, 7, day ? gold : glint);
  for (let i = 0; i < 10; i++) {
    const at = x - 41 + i * 8,
      b = y - 20 - ((i * 13 + theme.index) % 14);
    if (!day) gem(at + 3, y - 42 + (i % 3) * 4, cream);
    r(at, b, 9, y - b, day ? water : night);
    r(at + 3, b - 4, 4, 7, day ? water : night);
    r(at + 2, b + 2, 2, 5, day ? sea : gold);
  }
  r(x - 41, y - 10, 83, 23, ground[theme.index % 3]);
  for (let i = 0; i < 5; i++) {
    const at = x - 39 + i * 14;
    line(at, y + 4, at + 10, y + 4, ochre);
    r(at + 6, y + 10, 8, 1, cream);
  }
  const interior = [
    'dishes',
    'cups',
    'window',
    'dye',
    'loom',
    'wood',
    'desk',
    'books',
    'tiles',
    'meal',
  ];
  if (interior.includes(key)) {
    r(x - 41, y - 47, 83, 38, sand);
    tile(x - 41, y - 47, 83, 8, theme.index % 8, hue, cream);
    box(x - 37, y - 39, 26, 26, edge);
    r(x - 34, y - 36, 20, 20, sky);
    r(x - 26, y - 37, 2, 22, oak);
    r(x - 34, y - 25, 20, 2, oak);
    r(x - 38, y - 14, 28, 2, dark);
    r(x - 41, y - 10, 83, 2, dark);
  }
  if (['rain', 'tree', 'light', 'season', 'path', 'bank', 'sail'].includes(key)) {
    r(x - 41, y - 12, 83, 4, pine);
    r(x - 41, y - 10, 83, 23, leaf);
    for (let n = 0; n < 42; n++)
      r(x - 41 + ((n * 11) % 82), y - 8 + ((n * 13) % 19), 2, 1, n % 2 ? lime : green);
    if (key !== 'sail') branch(t, x - 31, y - 6, 27, day);
  }
  // Raised supports for small objects, never loose crockery on the floor.
  if (['dishes', 'meal', 'cups', 'dye', 'desk', 'measure', 'parcel'].includes(key)) {
    box(x - 2, y - 16, 38, 17, oak);
    tile(x, y - 11, 34, 8, 5, hue, gold);
    shadow(x - 1, y + 1, 37);
  }
}
function initial(t, x, y, theme, side, hue) {
  const { box, r, gem, oval, tile, line, dot, sprig } = t;
  const key = theme.art,
    day = !side;
  const item = (name, u, v) => ornament(t, name, x + u, y + v, hue);
  const dishes = (names) => names.forEach((a, i) => item(a, 5 + 12 * i, -16));
  const c = day ? red : jade;
  switch (key) {
    case 'oven':
      oval(x + 16, y - 19, 19, 18, edge);
      box(x - 3, y - 19, 39, 21, edge);
      oval(x + 16, y - 18, 17, 16, rust);
      r(x - 1, y - 18, 35, 17, rust);
      oval(x + 16, y - 13, 11, 10, ink);
      r(x + 5, y - 13, 23, 8, dark);
      for (let i = 0; i < 7; i++) gem(x + 7 + i * 3, y - 10 + (i % 2) * 2, gold);
      box(x - 1, y - 5, 33, 5, ochre);
      item('Loaf', 9, -5);
      item('Loaf', 22, -5);
      break;
    case 'dishes':
      dishes(day ? ['Date plate', 'Blue vase', 'Teacup'] : ['Spice box', 'Water jug', 'Loaf']);
      break;
    case 'cups':
      dishes(day ? ['Teacup', 'Teapot', 'Honey jar'] : ['Date plate', 'Teacup', 'Teapot']);
      break;
    case 'meal':
      dishes(day ? ['Loaf', 'Fruit bowl', 'Water jug'] : ['Date plate', 'Honey jar', 'Teacup']);
      break;
    case 'bench':
      branch(t, x + 22, y - 8, 25, day);
      box(x - 3, y - 15, 40, 12, oak);
      r(x - 2, y - 11, 38, 1, dark);
      for (const i of [0, 30]) box(x + i, y - 5, 5, 10, oak);
      box(x - 4, y - 6, 42, 5, ochre);
      item('Book', 18, -6);
      break;
    case 'door':
    case 'arch':
      oval(x + 16, y - 23, 22, 21, hue);
      r(x - 6, y - 24, 45, 26, hue);
      oval(x + 16, y - 19, 16, 19, ink);
      r(x, y - 20, 33, 22, ink);
      if (key === 'door') {
        oval(x + 16, y - 20, 14, 16, oak);
        r(x + 2, y - 20, 29, 20, oak);
        for (let j = 0; j < 6; j++) r(x + 5 + j * 4, y - 29, 1, 28, edge);
        for (const j of [-24, -9]) box(x + 1, y + j, 31, 4, dark);
        gem(x + 12, y - 15, gold);
        gem(x + 19, y - 15, gold);
      } else {
        for (let j = 0; j < 5; j++) box(x + 3 - j, y - 14 + j * 4, 27 + j * 2, 5, linen);
        item('Lantern', 16, -23);
      }
      break;
    case 'window':
      box(x - 4, y - 38, 39, 30, oak);
      r(x - 2, y - 36, 35, 25, day ? air : night);
      oval(x + 17, y - 24, 7, 7, day ? gold : glint);
      for (const u of [0, 26]) tile(x + u, y - 37, 9, 28, 1, c, cream);
      r(x + 15, y - 38, 2, 29, edge);
      box(x - 6, y - 10, 43, 4, ochre);
      item('Blossom', 17, -10);
      break;
    case 'rain':
      for (let j = 0; j < 3; j++) oval(x + 4 + j * 12, y - 37 + (j % 2) * 4, 12, 5, limestone);
      for (let j = 0; j < 10; j++)
        line(x - 2 + j * 4, y - 29 + (j % 3) * 4, x - 5 + j * 4, y - 22 + (j % 3) * 4, glint);
      oval(x + 15, y, 19, 5, jade);
      oval(x + 15, y - 1, 17, 4, water);
      r(x + 6, y - 2, 10, 1, glint);
      break;
    case 'light':
      for (let j = 0; j < 2; j++) {
        box(x + j * 32, y - 38, 5, 40, oak);
        r(x + 2 + j * 32, y - 37, 1, 36, sand);
      }
      box(x - 2, y - 41, 40, 6, edge);
      for (let j = 0; j < 3; j++) {
        r(x + 8 + j * 10, y - 36, 1, 6 + j * 4, ink);
        item('Lantern', 8 + j * 10, -24 + j * 4);
      }
      break;
    case 'tree':
    case 'season':
      branch(t, x + 16, y - 1, 37, day);
      if (key === 'season' && day)
        for (let i = 0; i < 5; i++) box(x - 1, y - 11 + i * 3, 31, 4, ochre);
      else
        for (let i = 0; i < 6; i++) {
          sprig(x + i * 7, y + 5 - (i % 3), 4);
          gem(x + i * 7, y - 2 - (i % 3), day ? blush : gold);
        }
      if (key === 'season' && day) item('Fruit bowl', 14, -11);
      break;
    case 'bank':
      oval(x + 17, y - 6, 22, 12, jade);
      oval(x + 17, y - 6, 20, 10, water);
      r(x + 6, y - 4, 9, 1, glint);
      r(x + 11, y - 10, 4, 1, glint);
      for (let i = 0; i < 4; i++) sprig(x + 24 + i * 4, y + 2 - (i % 2) * 3, 9);
      break;
    case 'sail':
      r(x - 41, y - 19, 83, 23, jade);
      r(x - 41, y - 16, 83, 19, sea);
      for (let i = 0; i < 28; i++) r(x - 41 + ((i * 13) % 78), y - 16 + ((i * 11) % 19), 5, 1, air);
      for (let j = 0; j < 6; j++) {
        box(x - 41 + 6 * j, y - 4, 7, 14, oak);
        r(x - 39 + 6 * j, y - 2, 2, 9, sand);
      }
      box(x - 9, y - 7, 5, 16, edge);
      box(x + 15, y - 43, 3, 32, edge);
      for (let i = 0; i < 20; i++) r(x + 16 - i, y - 39 + i, i, 1, i % 4 ? cream : linen);
      for (let i = 0; i < 8; i++) r(x - 3 + i, y - 16 + i, 39 - i * 2, 1, i % 3 ? oak : edge);
      break;
    case 'path':
      for (let i = 0; i < 27; i++)
        r(x + 10 + Math.round(8 * Math.sin(i * 0.22)), y - 14 + i, 8 + Math.floor(i / 3), 1, sand);
      box(x + 25, y - 26, 4, 26, oak);
      box(x + 15, y - 30, 23, 9, edge);
      line(x + 18, y - 26, x + 32, y - 26, cream);
      gem(x + 19, y - 26, gold);
      break;
    case 'parcel':
      box(x + 1, y - 31, 21, 15, sand);
      r(x + 10, y - 30, 3, 13, c);
      r(x + 2, y - 24, 19, 2, c);
      item('Letter', 29, -16);
      break;
    case 'market':
    case 'cloth':
      for (const u of [-1, 31]) box(x + u, y - 35, 5, 39, oak);
      box(x - 3, y - 37, 41, 5, oak);
      if (key === 'market') {
        for (let i = 0; i < 5; i++) {
          r(x - 3 + i * 8, y - 35, 8, 10, i % 2 ? hue : cream);
          oval(x + i * 8, y - 25, 4, 3, i % 2 ? hue : cream);
        }
        box(x - 3, y - 12, 41, 12, edge);
        for (let i = 0; i < 3; i++) item(i % 2 ? 'Spice box' : 'Fruit bowl', 5 + i * 12, -12);
      } else {
        for (let i = 0; i < 3; i++)
          tile(x + i * 11, y - 32, 10, 25 - i * 3, (theme.index + i) % 8, i % 2 ? c : hue, gold);
      }
      break;
    case 'dye':
      for (let n = 0; n < 5; n++) {
        r(x + n * 7, y - 38, 6, 10, hues[(side + n) % 6]);
        r(x + n * 7, y - 28, 3, 1, ink);
      }
      dishes(['Blue vase', 'Cloth roll', 'Glass flask']);
      break;
    case 'loom':
      box(x, y - 39, 34, 36, edge);
      r(x + 3, y - 34, 28, 28, ink);
      for (let j = 0; j < 10; j++) r(x + 3 + j * 3, y - 34, 2, 28, j % 2 ? cream : gold);
      tile(x + 3, y - 24, 28, 14, 5, hue, cream);
      box(x - 2, y - 9, 39, 5, oak);
      break;
    case 'wood':
      for (const j of [0, 24]) box(x + 2 + j, y - 8, 6, 12, oak);
      box(x, y - 28, 32, 19, oak);
      for (let i = 0; i < 4; i++) r(x + 3, y - 24 + i * 4, 27, 1, ochre);
      box(x - 3, y - 11, 39, 7, ochre);
      item('Spice box', 20, -11);
      break;
    case 'measure':
      for (let i = 0; i < 3; i++) {
        const u = x + 3 + i * 10,
          len = 11 + i * 6;
        box(u, y - 16 - len, 7, len, ochre);
        for (let n = 0; n < len - 2; n += 3) r(u + 1, y - 18 - n, n % 2 ? 2 : 4, 1, cream);
      }
      break;
    case 'tiles':
      for (let i = 0; i < 4; i++)
        for (let j = 0; j < 4; j++)
          tile(x + i * 9, y - 38 + j * 9, 9, 9, (i + j + side) % 3, (i + j) % 2 ? hue : c, cream);
      break;
    case 'desk':
      dishes(['Book', 'Ink pot', 'Letter']);
      break;
    case 'books':
      box(x, y - 40, 35, 39, oak);
      r(x + 3, y - 37, 29, 32, night);
      for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 6; j++) {
          const u = x + 3 + j * 5,
            v = y - 31 + i * 11;
          r(u, v - 6 + (j % 3), 4, 9 - (j % 3), hues[(i + j + side) % 6]);
          dot(u + 1, v, cream);
        }
        r(x + 1, y - 29 + i * 11, 33, 2, ochre);
      }
      break;
  }
}
const pair = [
  'meal',
  'cups',
  'oven',
  'books',
  'arch',
  'desk',
  'window',
  'tree',
  'season',
  'market',
  'rain',
  'bank',
  'sail',
  'market',
  'parcel',
  'loom',
  'cloth',
  'dye',
  'bench',
  'wood',
  'measure',
  'books',
  'desk',
  'door',
  'dishes',
];
export function drawAlbum(g, people, first, second, selected = 0, done = false) {
  g.imageSmoothingEnabled = false;
  const t = tools(g),
    { box, r, gem, line, tile, shadow } = t,
    theme = themeOf(first);
  binding(t, theme);
  for (const [side, p] of [first, second].entries()) {
    const x = side ? 206 : 81,
      y = 82,
      tone = hues[(p.lane + p.id) % 6];
    tileEdge(t, x - 53, 18, p.id, tone);
    for (let k = 0; k < 2; k++) {
      const u = x + (k ? 44 : -44);
      r(u, 27, 1, 83, oak);
      for (const v of [29, 104]) gem(u, v, tone);
    }
    for (let i = 0; i < 9; i++) gem(x - 26 + i * 8, 21, i % 2 ? gold : tone);
    const illustration = side ? { ...theme, art: pair[theme.index] } : theme;
    base(t, x, y, illustration, side, tone);
    initial(t, x, y, illustration, side, tone);
    box(x - 42, y + 10, 85, 9, oak);
    tile(x - 41, y + 11, 83, 7, p.lane % 8, tone, cream);
    shadow(x - 27, y + 2, 17);
    g.drawImage(people, side ? 192 : 128, p.row * 24, 16, 24, x - 26, y - 20, 16, 24);
    for (const dx of [-1, 1]) {
      line(x + dx * 11, y + 30, x + dx * 37, y + 30, tone);
      for (let i = 0; i < 4; i++) gem(x + dx * (15 + 6 * i), y + 30, i % 2 ? tone : ochre);
    }
    box(x - 8, y + 21, 17, 15, selected === side ? gold : linen);
    ornament(t, theme.symbol, x, y + 32, tone);
    if (done || selected === side) {
      gem(x + 38, 21, gold);
      gem(x + 46, 21, tone);
    }
  }
}
export function thingsOnPage(first, second) {
  return [first, second].flatMap((p, k) => [
    { kind: 'guest', name: p.name, x: ((k ? 206 : 81) - 26) / 16, y: 62 / 16, w: 1, h: 1.5 },
    {
      kind: 'theme',
      name: themeOf(p).name,
      x: (k ? 206 : 81) / 16,
      y: 34 / 16,
      w: 42 / 16,
      h: 59 / 16,
    },
  ]);
}
