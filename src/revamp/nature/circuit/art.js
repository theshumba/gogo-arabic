import { tools, inks } from '../../life/pixels.js';
import { draw as dress } from '../../character/tailor.js';
import { wildSprites, spriteSize } from '../trailArt.js';
import { coatFilter } from '../coats.js';
import { width, pix, cell, places } from './places.js';
const {
  ink,
  edge,
  dark,
  oak,
  ochre,
  sand,
  cream,
  glint,
  gold,
  rust,
  red,
  violet,
  night,
  stone,
  limestone,
  leaf,
  pine,
  green,
  lime,
  jade,
  sea,
  water,
  shade,
  ray,
  plum,
  linen,
  blush,
} = inks;
const pigments = {
  eddy: '#0095e9',
  shallows: '#08bbd7',
  current: '#009ed9',
  dune: '#ecb96f',
  duneLight: '#ffd490',
  brown: '#ad6237',
  route: '#eac681',
  routeLight: '#ffdc92',
  routeShade: '#cf9e60',
  grass: '#9dbc46',
  grassDark: '#7aa649',
  grassLight: '#cbda62',
  moss: '#5b9347',
  willow: '#2d734c',
  mint: '#aee68c',
  frost: '#ddf3eb',
  ice: '#9bcee3',
  snow: '#f4fbef',
  slate: '#527786',
  sky: '#9cdaea',
  dusk: '#e38f66',
  evening: '#66567e',
  foam: '#f0f8dd',
  little: '#7be0df',
  middle: '#2eafb9',
  blue: '#237ca0',
  azure: '#1d6394',
  deep: '#284f7d',
  darkPool: '#085c75',
  reef: '#167f89',
  glass: '#9bd8cf',
  opal: '#cffdf1',
  lake: '#3599bf',
  pool: '#238ca9',
  warm: '#f47647',
  nightShade: '#45347426',
  late: '#fd7c511a',
  hazel: '#b8754a',
  spruce: '#285740',
};
const p = pigments;
const rainbow = [red, jade, violet, rust, pine, plum, edge];
const themeTint = [jade, rust, red, plum, sea, red, jade, pine, red, violet, rust, night];
const winHeight = 48;
const salt = (x, n) =>
  ((Math.imul((x ^ n) + 391, 1103515245) >>> 8) ^ Math.imul(n + 17, 175837)) >>> 0;
const seaTown = (m) => ['tower', 'rafts', 'ferry'].includes(m.theme);
const sandy = (m) => ['desert', 'canyon'].includes(m.theme);
const frozen = (m) => m.theme === 'snow';
const rawFoot = {
  duck: 23,
  horse: 30,
  sheep: 23,
  cow: 26,
  chicken: 23,
  frog: 20,
  goose: 23,
  swan: 23,
  mouse: 20,
  capybara: 23,
  camel: 30,
  vulture: 34,
};
const zoo = { bee: 'bee-flying-animation', scarab: 'scarab-black', butterfly: 'butterfly' };
export function stampKit(g, art) {
  const put = (name, x, y, u = 0, v = 0, w = art[name].width, h = art[name].height) =>
    g.drawImage(art[name], u, v, w, h, Math.round(x), Math.round(y), w, h);
  const t = tools(g);
  function person(x, y, row, dir = 'down', step = 0, fit, phase = 0) {
    t.shadow(x + 1, y + 13, 13, 3);
    if (fit) dress(g, fit, x, y - 8, dir, step, step ? 'walk' : 'idle', phase);
    else
      put(
        'people',
        x,
        y - 8,
        ['down', 'left', 'right', 'up'].indexOf(dir) * 64 + step * 16,
        row * 24,
        16,
        24
      );
  }
  function animal(id, x, y, f, coat = null, flip = false, moving = false) {
    if (!id) return;
    const u = x + 8,
      v = y + 15;
    if (zoo[id]) {
      const flight = id === 'butterfly' || id === 'bee';
      const dx = Math.round(Math.sin(f / 4) * (flight ? 3 : 1)),
        dy = Math.round(Math.cos(f / 5) * (flight ? 3 : 0));
      const k = Math.floor(f / 2) % 4;
      put(
        zoo[id],
        x + dx,
        y + dy - (flight ? 7 : 0),
        id === 'butterfly' ? 0 : k * 16,
        id === 'butterfly' ? k * 16 : 0,
        16,
        16
      );
      return;
    }
    const w = spriteSize(id),
      h = id === 'camel' ? 32 : w;
    g.save();
    if (coat != null) g.filter = coatFilter(id, coat);
    const offset = moving && ['horse', 'camel'].includes(id) ? (id === 'camel' ? 32 : 96) : 0;
    const col = offset ? f % 6 : Math.floor(f / 5) % (id === 'capybara' ? 9 : 2);
    if (id === 'capybara' && g.ellipse) {
      g.beginPath();
      g.ellipse(u, v - 7, 15, 13, 0, 0, Math.PI * 2);
      g.clip();
    }
    if (flip) {
      g.translate(u * 2, 0);
      g.scale(-1, 1);
    }
    put(wildSprites[id], u - w / 2, v - rawFoot[id], col * w, offset, w, h);
    g.restore();
  }
  function bloom(x, y, kind) {
    put('flowers', x, y, (kind % 5) * 16, (Math.floor(kind / 5) % 5) * 16, 16, 16);
  }
  return { ...t, put, person, animal, bloom };
}
function brush(t, x, y, q, season, w = 7) {
  const { r, oval, gem } = t;
  const colour = season === 2 ? ochre : season === 3 ? sea : green;
  const tip = season === 2 ? gold : season === 3 ? water : lime;
  oval(x, y, w + 2, 5, pine);
  for (let i = 0; i < w + 4; i++) {
    const n = salt(i + 4, q),
      a = x + (n % (2 * w)) - w,
      b = y - ((n >>> 10) % 8);
    oval(a, b, 3, 3, i % 3 ? colour : leaf);
    r(a - 1, b - 2, 2, 1, tip);
    if (i % 7 === 0) gem(a, b, cream);
  }
}
function court(t, m, season, level) {
  const { r, dot, shadow, line } = t;
  const ice = frozen(m),
    desert = sandy(m);
  const main = ice
    ? p.frost
    : desert
      ? p.dune
      : season === 2
        ? p.route
        : season === 3
          ? p.mint
          : p.grass;
  const dim = ice
    ? p.ice
    : desert
      ? p.routeShade
      : season === 2
        ? ochre
        : season === 3
          ? p.grassDark
          : p.grassDark;
  const light = ice
    ? p.snow
    : desert
      ? p.duneLight
      : season === 2
        ? p.routeLight
        : season === 3
          ? p.frost
          : p.grassLight;
  r(0, 0, 320, 240, main);
  for (let n = 0; n < 1000; n++) {
    const x = salt(n, m.id) % 320,
      y = salt(n + 163, m.id * 37 + 7) % 240;
    const c = n % 4 ? dim : light;
    r(x, y, (n % 3) + 1, 1, c);
    if (n % 6 === 0) {
      r(x - 1, y - 2, 1, 2, c);
      r(x + 2, y - 3, 1, 3, c);
      dot(x + 2, y - 4, light);
    }
  }
  // Wear from footsteps, reeds along the shallows and drifting petals.
  for (const point of m.floor) {
    if (m.bridge.has(point)) continue;
    const [x, y] = pix(point);
    if (m.theme === 'rafts') {
      r(x, y, 16, 16, edge);
      for (let j = 0; j < 4; j++) {
        r(x, y + j * 4, 15, 3, oak);
        r(x, y + j * 4, 15, 1, sand);
        dot(x + 1, y + j * 4 + 1, edge);
      }
    } else if (m.theme === 'glass' || m.theme === 'terrace' || m.theme === 'stairs') {
      r(x, y, 16, 16, m.theme === 'stairs' ? stone : ochre);
      const top = m.theme === 'stairs' ? limestone : linen;
      for (const j of [0, 8]) {
        if (j === 0) {
          r(x, y, 15, 7, top);
          r(x, y, 15, 1, cream);
        } else
          for (const a of [0, 8]) {
            r(x + a, y + j, 7, 7, top);
            r(x + a, y + j, 7, 1, cream);
          }
      }
      dot(x + (salt(point, 5) % 10), y + 5, stone);
      if (m.theme === 'stairs' && (y === 112 || y === 176)) {
        for (let i = 0; i < 4; i++) {
          r(x, y + i * 4, 16, 1, cream);
          r(x, y + i * 4 + 2, 16, 2, shade);
        }
      }
    } else {
      const base = ice ? p.snow : desert ? p.duneLight : p.route;
      const top = ice ? glint : p.routeLight;
      if (['falls', 'mill', 'barn'].includes(m.theme)) {
        // Grass in the quiet corners, earth along the best travelled lines.
        const a = m.id === 0 ? [5, 11, 15] : m.id === 1 ? [4, 8, 10, 16] : [2, 6, 8, 13, 17];
        const b = m.id === 0 ? [6, 11, 13] : m.id === 1 ? [4, 8, 11] : [4, 8, 12];
        if (!a.includes(x / 16) && !b.includes(y / 16) && !m.pads.includes(point)) {
          if (point % 8 === 0) t.bloom(x, y, point % 14);
          continue;
        }
        for (let k = 0; k < 8; k++) {
          const u = salt(point, k);
          if (a.includes(x / 16)) r(x + (u % 3), y + k * 2, 12 + (u % 4), 2, base);
          if (b.includes(y / 16)) r(x + k * 2, y + (u % 3), 2, 12 + (u % 4), base);
        }
      } else r(x + 1, y + 1, 14, 14, base);
      for (const [k, a, b, w, h] of [
        [-width, 3, 0, 10, 4],
        [1, 12, 3, 4, 10],
        [width, 3, 12, 10, 4],
        [-1, 0, 3, 4, 10],
      ]) {
        if (m.floor.has(point + k) && !['falls', 'mill', 'barn'].includes(m.theme))
          r(x + a, y + b, w, h, base);
      }
      for (let j = 0; j < 6; j++) {
        const q = salt(point, j);
        r(x + (q % 13), y + ((q >>> 6) % 15), (j % 2) + 1, 1, j % 2 ? top : dim);
      }
      if (desert && point % 6 === 0) line(x + 4, y + 10, x + 10, y + 8, sand);
    }
    if (point % 13 === 0 && level > 0) {
      dot(x + 6, y + 7, cream);
      dot(x + 5, y + 8, season === 2 ? red : glint);
    }
  }
  for (const point of m.trees) {
    const [x, y] = pix(point);
    shadow(x - 4, y + 8, 22, 6);
  }
}
function river(t, m, f, level) {
  const { r, dot, put, oval } = t;
  const marine = seaTown(m),
    ice = frozen(m);
  const deep = marine ? p.azure : ice ? p.slate : p.reef;
  const base = marine ? p.pool : ice ? p.lake : p.middle;
  const edgeWater = marine ? p.lake : ice ? p.ice : p.little;
  const waterCells = new Set([...m.lake, ...m.bridge]);
  for (const point of m.lake) {
    const [x, y] = pix(point);
    const adjacent = [point - 20, point + 1, point + 20, point - 1];
    const rim = adjacent.map(
      (n, i) =>
        !waterCells.has(n) &&
        !((i === 3 && x === 0) || (i === 1 && x === 304) || (i === 2 && y === 224))
    );
    const q = salt(point, 391);
    r(x, y, 16, 16, base);
    if (!rim.some(Boolean)) r(x, y, 16, 16, deep);
    if (rim[0]) {
      r(x, y, 16, 6, edgeWater);
      r(x, y, 16, 3, deep);
      r(x, y, 16, 1, ink);
      r(x + 2, y + 3, (q % 8) + 5, 1, p.foam);
    }
    if (rim[1]) {
      r(x + 12, y, 4, 16, edgeWater);
      r(x + 15, y, 1, 16, deep);
    }
    if (rim[2]) {
      r(x, y + 11, 16, 5, edgeWater);
      r(x, y + 15, 16, 1, ink);
      r(x + 3, y + 12, 9, 1, p.foam);
    }
    if (rim[3]) {
      r(x, y, 4, 16, edgeWater);
      r(x, y, 1, 16, deep);
    }
    if (['falls', 'mill', 'barn'].includes(m.theme)) {
      put('pond9', x, y, rim[3] ? 0 : rim[1] ? 32 : 16, rim[0] ? 0 : rim[2] ? 32 : 16, 16, 16);
      if ((rim[0] || rim[3]) && (q % 4 === 0 || q % 7 === 1) && point !== m.guest) {
        put(q % 5 === 0 ? 'spring-stone' : 'spring-cattail', x, y - 5);
      }
    }
    const wave = Math.floor(f / 3) + q;
    const h = wave % 11;
    r(x + h, y + 5 + (q % 4), 4, 1, edgeWater);
    r(x + 10 - h, y + 8 + (q % 5), 4, 1, water);
    if ((q + f) % 11 < 4) dot(x + 5, y + 7, p.foam);
    if (m.guest === point) continue;
    if ((q % 7 === 0 || q % 31 === 0) && !m.bridge.has(point) && !ice && !marine) {
      if (level > 0 || q % 13 === 0) put('spring-lily', x, y);
      else if (rim[0] || rim[3]) put('spring-cattail', x, y - 3);
    } else if (q % 13 === 1 && !ice && m.theme !== 'glass') put('spring-fish', x, y);
  }
  for (const point of m.bridge) {
    const [x, y] = pix(point);
    const along = m.bridge.has(point - 1) || m.bridge.has(point + 1);
    r(x, y, 16, 16, edge);
    for (let j = 0; j < 4; j++) {
      const c = (j + point) % 3 ? oak : p.hazel;
      if (along) {
        r(x + j * 4 + 1, y, 3, 16, c);
        r(x + j * 4 + 1, y, 1, 16, sand);
      } else {
        r(x, y + j * 4 + 1, 16, 3, c);
        r(x, y + j * 4 + 1, 16, 1, sand);
      }
    }
    for (const i of [1, 13]) {
      if (along && !m.floor.has(point + (i === 1 ? -20 : 20))) {
        r(x, y + i, 16, 2, edge);
        r(x, y + i, 16, 1, gold);
        if (point % 2 === 0) {
          r(x, y + i - 4, 3, 6, ink);
          r(x, y + i - 4, 3, 2, cream);
        }
      }
      if (!along && !m.floor.has(point + (i === 1 ? -1 : 1))) {
        r(x + i, y, 2, 16, edge);
        r(x + i, y, 1, 16, gold);
        if (point % 3 === 0) {
          r(x + i - 2, y + 6, 5, 5, ink);
          r(x + i - 1, y + 7, 3, 2, cream);
        }
      }
    }
  }
  if (m.watch === 'capybara') {
    const [x, y] = pix(m.guest);
    oval(x + 8, y + 7, 26, 18, p.shallows);
    oval(x + 8, y + 7, 23, 16, p.current);
    oval(x + 8, y + 7, 18, 15, p.eddy);
  }
}
function tree(t, m, x, y, i) {
  const { put, box, line, r, dot } = t;
  if (sandy(m)) {
    put('palm', x - 24, y - 53);
    return;
  }
  if (frozen(m)) {
    box(x - 2, y - 10, 5, 12, oak);
    for (let j = 0; j < 4; j++) {
      const w = 12 - 2 * j;
      for (let n = 0; n < w; n++) {
        r(x - n, y - 18 - j * 7 + n, 2 * n + 1, 2, pine);
        if (n < w - 2) r(x - n, y - 18 - j * 7 + n, 2 * n + 1, 1, n % 4 === 0 ? p.ice : p.frost);
      }
      line(x - w + 3, y - 18 - j * 7 + w - 1, x, y - 18 - j * 7 + w - 4, p.mint);
      dot(x - 2, y - 18 - j * 7, p.snow);
    }
    return;
  }
  if (m.theme === 'barn' || m.theme === 'glass')
    put('big-fruit-tree', x - 16, y - 53, 32, 0, 32, 64);
  else put(i % 2 ? 'medium-birch-tree' : 'medium-oak-tree', x - 16, y - 41, 32, 0, 32, 48);
}
function lantern(t, x, y, glow, high = false) {
  const { box, r, line, dot, aureole } = t;
  const h = high ? 24 : 14;
  box(x - 2, y - h, 5, h + 1, oak);
  box(x - 5, y - h - 5, 11, 5, edge);
  box(x - 4, y - h - 13, 9, 10, glow ? gold : linen);
  r(x - 1, y - h - 12, 2, 8, glow ? glint : sand);
  for (const j of [-2, 2]) line(x + j, y - h - 11, x + j, y - h - 6, edge);
  box(x - 5, y - h - 15, 11, 4, red);
  r(x - 2, y - h - 17, 5, 3, ink);
  dot(x, y - h - 17, gold);
  if (glow) aureole(x, y - h - 7, 12, gold);
}
function roof(t, x, y, w, h, c, snow = false) {
  const { r, box, dot } = t;
  r(x - 1, y + h - 3, w + 2, 5, ink);
  for (let k = 0; k < h; k++) {
    const dx = Math.floor((h - k) / 2);
    r(x + dx - 1, y + k, w - dx * 2 + 2, 1, ink);
    r(x + dx, y + k, w - dx * 2, 1, snow ? p.frost : c);
    if (k % 4 === 3) r(x + dx, y + k, w - dx * 2, 1, shade);
    for (let j = dx + 4; j < w - dx; j += 8) dot(x + j, y + k, k % 4 === 1 ? cream : shade);
  }
  box(x + Math.floor(h / 2) - 1, y, w - h + 2, 4, snow ? p.snow : oak);
}
function portico(t, x, y, w, c, glow = false) {
  const { box, r, oval, gem, tile } = t;
  box(x, y, w, 30, sand);
  for (let j = 3; j < w - 8; j += 15) {
    oval(x + j + 5, y + 14, 5, 6, edge);
    r(x + j, y + 12, 11, 14, edge);
    r(x + j + 2, y + 12, 7, 13, glow ? gold : jade);
    r(x + j + 5, y + 11, 1, 15, oak);
    r(x + j + 1, y + 18, 9, 1, oak);
    gem(x + j + 3, y + 13, cream);
  }
  tile(x + 1, y + 3, w - 2, 4, 3, c, gold);
  box(x - 2, y + 26, w + 4, 5, oak);
}
function house(t, x, w, c, ice = false) {
  const { box, r, line, gem } = t;
  portico(t, x, 15, w, c, ice);
  roof(t, x - 5, 1, w + 10, 19, c, ice);
  const u = x + Math.floor(w / 2);
  box(u - 11, 19, 23, 27, edge);
  r(u - 8, 22, 16, 23, oak);
  for (let j = -7; j < 8; j += 3) r(u + j, 22, 1, 23, shade);
  line(u, 20, u, 44, ink);
  gem(u - 4, 35, gold);
  gem(u + 4, 35, gold);
  box(u - 14, 43, 29, 5, ice ? p.frost : linen);
}
function sail(t, x, y, colour) {
  const { r, line, box } = t;
  r(x, y, 2, 33, edge);
  for (let j = 0; j < 22; j++) {
    const n = Math.floor(j * 0.66);
    r(x - n, y + 1 + j, n, 1, j % 5 === 2 ? linen : cream);
    r(x + 2, y + 5 + j, n, 1, j % 5 === 2 ? shade : colour);
  }
  line(x, y, x - 14, y + 22, edge);
  line(x + 2, y + 5, x + 16, y + 26, edge);
  box(x - 19, y + 26, 40, 6, oak);
  r(x - 16, y + 32, 34, 2, edge);
  r(x - 11, y + 34, 24, 1, water);
}
function skyline(t, m, f, period, level) {
  const { r, box, line, put, oval, gem, aureole, tile } = t;
  const glow = level > 0 || period === 2;
  if (seaTown(m)) {
    r(0, 0, 320, winHeight, period === 2 ? p.evening : p.sky);
    oval(246, 13, 10, 10, period === 2 ? cream : gold);
    for (let i = 0; i < 16; i++) {
      const u = i * 22,
        height = 3 + (salt(i, 9) % 13);
      r(u, 23 - height, 22, height, p.lake);
      r(u, 25 - height, 22, height, poolTone(i));
      if (i % 5 === 0) gem(u + 9, 4, cream);
    }
    r(0, 23, 320, 25, p.lake);
    for (let j = 0; j < 18; j++) r((f + j * 61) % 312, 25 + (j % 19), 7, 1, water);
    for (let y = 24; y < 48; y += 3) r(242 + (y % 7), y, 7 + (y % 5), 1, cream);
    if (m.theme === 'tower') {
      sail(t, 52, 7, cream);
      sail(t, 292, 4, rust);
      const x = 156;
      box(x - 44, 38, 90, 10, stone);
      for (let j = 0; j < 26; j++) {
        const w = 9 + Math.floor(j / 5);
        r(x - w, 17 + j, 2 * w + 1, 1, ink);
        r(x - w + 2, 17 + j, 2 * w - 3, 1, j % 14 < 7 ? cream : red);
      }
      box(x - 13, 5, 27, 14, edge);
      r(x - 10, 7, 21, 8, gold);
      r(x - 2, 7, 4, 8, glint);
      for (const n of [-6, 6]) r(x + n, 7, 1, 9, ink);
      box(x - 16, 15, 33, 5, oak);
      roof(t, x - 12, -1, 25, 7, red);
      aureole(x, 10, 22, gold);
    } else if (m.theme === 'rafts') {
      for (const [i, u] of [32, 126, 207, 284].entries())
        sail(t, u, 4 + (i % 2) * 8, [plum, jade, red, pine][i]);
    } else {
      sail(t, 210, 5, sea);
      sail(t, 267, 8, plum);
      box(24, 29, 118, 11, edge);
      box(35, 14, 92, 18, linen);
      for (let i = 0; i < 8; i++) box(39 + i * 11, 19, 8, 10, gold);
      roof(t, 32, 5, 98, 10, red);
      for (const i of [35, 125]) lantern(t, i, 43, glow);
      for (let i = 0; i < 6; i++) r(35 + i * 17, 43, 9, 2, water);
    }
    return;
  }
  const d = sandy(m);
  if (m.theme === 'falls' || m.theme === 'stairs') {
    r(0, 0, 320, winHeight, p.willow);
    for (let j = 0; j < 10; j++) put('spring-cliff', j * 32, -32);
    for (let j = 0; j < 19; j++) {
      const x = j * 18,
        y = 6 - ((j * 7) % 6);
      tree(t, m, x, y + 7, j);
      brush(t, x, y, j, 0, 10);
    }
    if (m.theme === 'falls') {
      for (const x of [112, 160])
        put('spring-falls', x, -12, (Math.floor(f / 2) % 6) * 48, 0, 48, 80);
    } else {
      put('spring-falls', 16, -20, (Math.floor(f / 2) % 6) * 48, 0, 48, 80);
      house(t, 178, 72, jade);
    }
  } else if (d) {
    r(0, 0, 320, winHeight, p.duneLight);
    for (let j = 0; j < 23; j++) {
      const x = j * 16,
        h = 16 + (salt(j, 70) % 26);
      for (let k = 0; k < h; k++) {
        const a = Math.floor(k / 4);
        r(x - a, 41 - h + k, 19 + a * 2, 1, k % 7 === 0 ? rust : k < 3 ? p.dune : ochre);
      }
    }
    if (m.theme === 'desert') {
      for (const x of [25, 104, 211, 292]) put('palm', x - 24, -18);
      portico(t, 139, 15, 52, sea, true);
      roof(t, 134, 4, 62, 13, sea);
      put('well', 151, -2);
    } else {
      for (const [j, x] of [15, 90, 165, 240].entries()) {
        portico(t, x, 14, 64, j % 2 ? red : jade);
        roof(t, x - 3, 3, 70, 14, rust);
        box(x + 23, 17, 18, 27, edge);
        oval(x + 32, 24, 8, 7, ink);
        r(x + 24, 23, 16, 20, dark);
        box(x + 21, 43, 22, 4, sand);
      }
    }
  } else {
    for (let j = 0; j < 15; j++) tree(t, m, j * 24, 38 + ((j * 3) % 7), j);
    if (m.theme === 'mill') {
      house(t, 84, 85, red);
      const x = 196,
        y = 23;
      oval(x, y, 22, 22, ink);
      oval(x, y, 20, 20, oak);
      oval(x, y, 15, 15, p.lake);
      for (let j = 0; j < 8; j++) {
        const a = (j * Math.PI) / 4 + f * 0.04,
          u = Math.round(18 * Math.cos(a)),
          v = Math.round(18 * Math.sin(a));
        line(x, y, x + u, y + v, edge);
        line(x + 1, y, x + 1 + u, y + v, sand);
        box(x + u - 3, y + v - 2, 7, 5, ochre);
      }
      oval(x, y, 4, 4, edge);
      gem(x, y, gold);
    } else if (m.theme === 'glass') {
      for (let j = 0; j < 3; j++) {
        const x = 43 + j * 78;
        oval(x + 40, 23, 34, 22, pine);
        oval(x + 40, 23, 32, 20, p.glass);
        box(x, 19, 81, 27, p.glass, pine);
        for (let n = 0; n < 7; n++) {
          const a = x + 10 + n * 10;
          line(a, 19, x + 40, 3, pine);
          r(a, 19, 2, 24, pine);
          line(a + 2, 28, a + 6, 24, p.opal);
          line(a + 3, 31, a + 7, 27, p.opal);
        }
        box(x, 39, 81, 7, pine);
        tile(x + 1, 40, 79, 5, 2, leaf, gold);
      }
    } else if (m.theme === 'terrace') {
      portico(t, 35, 15, 250, jade);
      roof(t, 30, 1, 260, 14, red);
      for (let i = 0; i < 5; i++)
        box(109 - i * 4, 35 + i * 3, 102 + i * 8, 4, i % 2 ? rust : linen);
      for (const x of [27, 83, 237, 290]) tree(t, m, x, 42, x);
    } else if (m.theme === 'snow') {
      house(t, 98, 124, rust, true);
      for (const x of [92, 226]) lantern(t, x, 45, true, true);
      r(0, 45, 320, 3, p.snow);
    } else {
      house(t, 31, 78, rust);
      house(t, 196, 88, red);
      railLine(t, 112, 42, 80);
      put('hay-bales', 136, 26);
    }
  }
  if (!d && m.theme !== 'falls') for (const i of [10, 308]) lantern(t, i, 44, glow, true);
}
function poolTone(i) {
  return i % 2 ? jade : p.blue;
}
function railLine(t, x, y, w) {
  const { r, box } = t;
  r(x, y - 8, w, 3, edge);
  r(x, y - 8, w, 1, sand);
  r(x, y - 4, w, 2, oak);
  for (let j = 0; j < w; j += 12) {
    box(x + j, y - 10, 5, 12, oak);
    r(x + j + 1, y - 11, 3, 2, cream);
  }
}
function fringe(t, m, f, view) {
  const { r, dot, line, put, box, oval, bloom, gem } = t;
  const ice = frozen(m),
    desert = sandy(m),
    marine = seaTown(m);
  const tone = themeTint[m.id],
    level = view.level ?? 0;
  for (let j = 0; j < 20; j++) {
    if (!m.lake.has(cell(j, 14))) {
      if (![m.start, m.stall].some((k) => k % 20 === j)) {
        railLine(t, j * 16, 239, 16);
        if (j % 3 === 0) bloom(j * 16, 217, j + 1);
        else if (!marine && !ice && !desert) brush(t, j * 16 + 8, 241, j, view.season);
      } else {
        for (let i = 0; i < 4; i++) {
          r(j * 16, 224 + i * 4, 16, 3, sand);
          r(j * 16, 224 + i * 4, 16, 1, cream);
        }
      }
    }
    if (j < 3 || j >= 14) continue;
    for (const a of [0, 19]) {
      if (m.lake.has(cell(a, j))) continue;
      const x = a * 16 + 8,
        y = j * 16 + 8;
      if (desert || m.theme === 'stairs') {
        oval(x, y, 10, 11, edge);
        oval(x - 1, y - 2, 10, 10, desert ? ochre : stone);
        r(x - 7, y - 6, 11, 2, desert ? sand : cream);
        dot(x + 3, y + 1, linen);
      } else if (marine) {
        box(x - 7, y - 9, 14, 18, oak);
        r(x - 4, y - 7, 2, 13, sand);
        r(x - 2, y - 1, 7, 2, edge);
      } else {
        oval(x, y, 11, 11, p.spruce);
        oval(x - 1, y - 3, 10, 10, ice ? p.ice : p.willow);
        for (let k = 0; k < 7; k++) {
          const u = x + (salt(k, j) % 15) - 7,
            v = y + (salt(k + 71, j) % 12) - 9;
          oval(u, v, 3, 3, ice ? p.frost : leaf);
          r(u - 1, v - 2, 3, 1, ice ? p.snow : green);
          if (k % 4 === 0) dot(u, v, ice ? p.snow : lime);
        }
      }
    }
  }
  for (const point of m.beds) {
    const [x, y] = pix(point);
    const q = salt(point, 32);
    if (m.theme === 'falls' || m.theme === 'mill' || m.theme === 'barn') {
      if (m.theme === 'barn' && point === cell(3, 9)) {
        put('hay-bales', x, y);
        continue;
      }
      if (m.theme === 'barn' && [cell(4, 9), cell(5, 9)].includes(point)) continue;
      if (m.theme === 'mill' && point === cell(3, 10)) {
        put('hay-bales', x, y);
        continue;
      }
      if (m.theme === 'mill' && [cell(4, 10), cell(5, 10)].includes(point)) continue;
      brush(t, x + 8, y + 10, q, view.season);
      if ((q % 3 || level > 0) && point !== m.guest) bloom(x, y - 5, q % 13);
      continue;
    }
    if (m.theme === 'canyon' && point !== m.guest) {
      if (point === cell(9, 8)) {
        // The awning protects the carpet counter from the sun.
        for (const dx of [2, 44]) box(x + dx, y - 4, 3, 18, oak);
        box(x, y + 6, 48, 9, oak);
        for (let i = 0; i < 6; i++) {
          r(x + 1 + i * 8, y - 6, 7, 9, i % 2 ? jade : glint);
          r(x + 1 + i * 8, y + 3, 7, 2, ink);
        }
        t.tile(x + 1, y + 7, 46, 6, 3, red, gold);
      } else if (point !== cell(10, 8) && point !== cell(11, 8)) {
        box(x + 1, y + 2, 14, 13, ochre);
        r(x + 2, y + 5, 12, 8, q % 2 ? rust : jade);
        t.tile(x + 2, y + 5, 12, 6, 2, q % 2 ? red : jade, cream);
      }
      continue;
    }
    if (
      m.theme === 'glass' ||
      m.theme === 'terrace' ||
      m.theme === 'stairs' ||
      m.theme === 'desert'
    ) {
      box(x + 2, y + 4, 12, 10, m.theme === 'stairs' ? stone : rust);
      box(x, y + 2, 16, 6, ochre);
      t.tile(x + 3, y + 7, 10, 5, 2, tone, cream);
      for (let i = 0; i < 5; i++) {
        const a = x + 3 + i * 2,
          b = y + 2 - (q % (i + 4));
        oval(a, b, 3, 3, pine);
        r(a - 2, b - 2, 4, 2, green);
        if (i % 2 === 0 && level > 0)
          gem(a, b - 2, m.theme === 'glass' ? gold : [blush, cream, red][(view.season + i) % 3]);
      }
      continue;
    }
    if (m.theme === 'tower' && point !== m.guest) {
      box(x, y, 16, 15, oak);
      for (let i = 0; i < 3; i++) r(x + 2, y + 4 + i * 3, 12, 1, edge);
      line(x + 2, y + 2, x + 13, y + 12, cream);
      line(x + 2, y + 12, x + 13, y + 2, cream);
      if (q % 4 === 0) {
        oval(x + 8, y + 8, 6, 5, red);
        oval(x + 8, y + 8, 3, 2, oak);
        r(x + 7, y + 3, 3, 3, cream);
        r(x + 7, y + 11, 3, 3, cream);
      }
      continue;
    }
    r(x, y + 4, 16, 10, edge);
    r(x, y + 2, 16, 10, m.theme === 'stairs' ? stone : oak);
    r(x, y + 11, 16, 2, ochre);
    r(x, y, 16, 3, desert ? sand : pine);
    for (let j = 0; j < 4; j++) {
      const n = (point + j * 17) % 5,
        u = x + 2 + j * 4,
        v = y + 4 + n;
      oval(u, v, 3, 4, ice ? p.ice : pine);
      r(u - 2, v - 2, 4, 2, ice ? p.snow : green);
      dot(u - 1, v - 3, lime);
      if (level >= 1 || n === 0) {
        gem(u, v, ice ? glint : [blush, gold, glint, red][(view.season + j) % 4]);
        dot(u, v, cream);
      }
    }
  }
  for (const [i, point] of m.posts.entries()) {
    const [x, y] = pix(point);
    if (i === 0 && level < 2) put('signpost', x, y);
    else lantern(t, x + 8, y + 14, level >= 2 || view.period === 2);
  }
  if (level >= 3) {
    for (const [a, b] of [
      [17, 76],
      [235, 303],
    ]) {
      line(a, 9, (a + b) / 2, 14, dark);
      line((a + b) / 2, 14, b, 9, dark);
      for (let k = 0; k < 5; k++) {
        const x = a + 5 + Math.round((k * (b - a - 9)) / 4),
          y = 14 - Math.abs(k - 2) * 2;
        for (let j = 0; j < 5; j++)
          r(x - 4 + j, y + j, 9 - j * 2, 1, j === 0 ? edge : k % 2 ? tone : gold);
      }
    }
  }
  if (view.period === 0 && !desert && !ice) {
    for (const center of [70, 117, 247]) {
      for (let y = 0; y < 236; y++) {
        const start = center - Math.floor(y * 0.41);
        r(start, y, center === 117 ? 9 : 26, 1, ray);
      }
    }
  }
  if (view.period === 2) r(0, 0, 320, 240, p.nightShade);
  if (view.period === 1) r(0, 0, 320, 240, p.late);
  if (ice) for (let j = 0; j < 26; j++) dot((j * 37 + f) % 320, (j * 43 + f * 2) % 236, p.snow);
}
const glyphs = [
  '111101101101111',
  '010110010010111',
  '111001111100111',
  '111001111001111',
  '101101111001001',
  '111100111001111',
  '111100111101111',
  '111001010010010',
  '111101111101111',
  '111101111001111',
];
export function numeral(t, x, y, n, c) {
  const glyph = glyphs[n];
  for (let i = 0; i < 15; i++)
    if (glyph[i] === '1') t.r(x + (i % 3) * 2, y + Math.floor(i / 3) * 2, 2, 2, c);
}
function mat(t, view, u, v, n, f) {
  const { r, box, gem, aureole } = t;
  const selected = view.goal === n,
    done = view.visited?.includes(n),
    rest = n === 7;
  const accent = rest ? plum : done ? jade : selected ? gold : rainbow[n];
  box(u, v, 16, 16, accent);
  r(u + 2, v + 1, 12, 1, cream);
  if (rest) {
    r(u + 4, v + 5, 3, 7, cream);
    r(u + 9, v + 5, 3, 7, cream);
  } else if (done) {
    gem(u + 8, v + 8, lime);
    gem(u + 9, v + 7, glint);
  } else numeral(t, u + 5, v + 3, n + 1, selected ? ink : glint);
  if (selected) {
    const y = v - 11 - (f % 8 > 4 ? 1 : 0);
    for (let j = 0; j < 7; j++) r(u + j, y + j, 15 - 2 * j, 1, ink);
    for (let j = 0; j < 5; j++) r(u + j + 2, y + j + 1, 11 - 2 * j, 1, gold);
    aureole(u + 7, y + 4, 14, gold);
  }
}
export function preview(id) {
  const m = places[id],
    helper = [
      'duck',
      'cow',
      'horse',
      'chicken',
      'camel',
      'camel',
      'goose',
      'chicken',
      'sheep',
      'sheep',
      'cow',
      'horse',
    ][id];
  return {
    id,
    helper,
    head: m.stall > m.start ? 'left' : 'right',
    position: m.start,
    companion: m.stall,
    watch: true,
    level: 3,
    season: id % 4,
    period: [2, 8, 9, 11].includes(id) ? 2 : 0,
    dir: 'up',
    row: 0,
    goal: 0,
    keeper: 11 + id * 4,
  };
}
export function renderCircuit(g, art, view, f = 0, tween = 1) {
  g.imageSmoothingEnabled = false;
  const t = stampKit(g, art),
    m = places[view.id];
  const { r, gem, person, animal, box, dot } = t;
  court(t, m, view.season, view.level);
  river(t, m, f, view.level);
  skyline(t, m, f, view.period, view.level);
  fringe(t, m, f, view);
  for (const [j, k] of m.trees.entries()) {
    const [x, y] = pix(k);
    // Only the trunk is solid. Canopy fades when someone passes underneath.
    const covered = [view.position, view.companion, m.host, ...m.pads].some((p) => {
      if (p == null) return false;
      const [u, v] = pix(p);
      return Math.abs(x - u) <= 16 && v < y && v > y - (sandy(m) ? 58 : 44);
    });
    if (covered) g.globalAlpha = 0.56;
    tree(t, m, x + 8, y + 11, j);
    g.globalAlpha = 1;
  }
  for (const q of view.marks || []) {
    const [x, y] = pix(q),
      u = x + 8,
      v = y + 7 + (f % 6 < 3 ? 1 : 0);
    for (let k = 0; k <= 5; k++) {
      const w = 5 - k;
      r(u - w, v + k, 2 * w + 1, 1, ink);
      r(u - w, v - k, 2 * w + 1, 1, ink);
    }
    for (let k = 0; k <= 3; k++) {
      const w = 3 - k;
      r(u - w, v + k, 2 * w + 1, 1, gold);
      r(u - w, v - k, 2 * w + 1, 1, gold);
    }
    dot(u, v - 1, glint);
    dot(u + 1, v - 1, glint);
  }
  for (const q of view.route || []) {
    const [x, y] = pix(q);
    box(x + 5, y + 6, 6, 5, gold);
  }
  m.pads.forEach((pt, i) => mat(t, view, ...pix(pt), i, f));
  if (view.running) mat(t, view, ...pix(m.start), 7, f);
  if (view.rival != null) {
    const [x, y] = pix(view.rival);
    const shared = view.rival === view.position || view.rival === view.companion;
    const u = shared ? x + (x > 256 ? -14 : 14) : x;
    const v = shared ? y - 7 : y;
    box(u + 2, v - 8, 12, 8, plum);
    r(u + 3, v - 6, 10, 2, cream);
    r(u + 1, v - 8, 2, 14, ink);
  }
  if (view.watch) {
    const [x, y] = pix(m.guest);
    animal(m.watch, x, y, f);
  }
  const [cx, cy] = pix(m.host);
  person(cx, cy, view.keeper ?? 5, 'down');
  if (view.finished) gem(cx + 8, cy - 12, gold);
  const between = (pt, prev) => {
    const [u, v] = pix(pt),
      [a, b] = pix(prev ?? pt);
    return [Math.round(a + (u - a) * tween), Math.round(b + (v - b) * tween)];
  };
  if (view.helper && view.companion != null) {
    const [x, y] = between(view.companion, view.previousCompanion);
    animal(
      view.helper,
      x,
      y,
      f,
      view.coat,
      view.head === 'left',
      view.previousCompanion != null && tween < 1
    );
    if (view.resting) {
      for (let j = 0; j < 2; j++) {
        r(x + 11 + 4 * j, y - 12 - 4 * j, 2, 5, ink);
        r(x + 11 + 4 * j, y - 12 - 4 * j, 2, 3, cream);
      }
    }
  }
  const [x, y] = between(view.position, view.previous);
  const walk = tween < 1 && view.previous != null ? [1, 2, 3, 0][Math.floor(tween * 4)] : 0;
  person(x, y, view.row, view.dir, walk, view.fit, f % 4);
  for (let j = 0; j < 5; j++) r(x + 2 + j, y - 17 + j, 11 - j * 2, 1, ink);
  for (let j = 0; j < 3; j++) r(x + 4 + j, y - 16 + j, 7 - j * 2, 1, cream);
  // Keep the number legible even beside a large companion. Lift a small
  // duplicate sign clear of the animals, keeping all four feet visible.
  for (const [index, q] of m.pads.entries()) {
    if (view.visited?.includes(index) || q === view.position) continue;
    const [u, v] = pix(q);
    const obscured = [view.companion, m.host].some((p, i) => {
      if (p == null) return false;
      const [tx, ty] = pix(p);
      return Math.abs(tx - u) < (i === 0 ? 26 : 16) && ty >= v && ty - v < 32;
    });
    if (!obscured) continue;
    const target = view.goal === index;
    box(u + 2, v - 14, 12, 14, target ? gold : ink);
    numeral(t, u + 5, v - 12, index + 1, target ? ink : glint);
  }
}
