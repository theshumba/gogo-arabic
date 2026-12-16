import { tools, inks, swatch } from './pixels.js';
import { drawPiece } from './fittings.js';
import { season, weather } from './gardens.js';
import { draw as tailor } from '../character/tailor.js';
import { mapSize, stopsFor, plotW, plotH, canal } from './streetMap.js';
const {
  ink,
  edge,
  oak,
  ochre,
  sand,
  cream,
  glint,
  gold,
  rust,
  red,
  violet,
  grey,
  stone,
  limestone,
  pine,
  green,
  lime,
  jade,
  sea,
  water,
  air,
  shade,
  blush,
  deepShade,
  linen,
} = inks;
const lawn = ['#a6be63', '#a7b655', '#c8ae59', '#82a285'];
const turf = ['#70a254', '#829644', '#b98545', '#527b64'];
const frond = ['#5e9937', '#589635', '#bc6735', '#438475'];
const shoot = ['#b2d650', '#c5d958', '#fbc54b', '#92c094'];
const tileColours = ['#e6b375', '#a6b864', '#d7b592', '#56aeb5', '#bf7954', '#9dcac4'];
const pavement = ['#dfab68', '#e9b86d', '#d8a465', '#d1b58d'];
const shadeKind = ['#d8624240', null, '#84386444', '#21195d6b'];
const violetSky = '#1d305038',
  veil = '#faf1e852',
  warm = '#ffca4b33',
  amber = '#ffb7431f',
  whiteRain = '#d0eef073',
  rainSky = '#4b5f8932';
const facadeLights = {
  House: [
    [17, -20],
    [-4, -52],
  ],
  Farmhouse: [
    [17, -20],
    [-4, -52],
  ],
  'Date store': [
    [17, -20],
    [-4, -52],
  ],
  Bakery: [],
  Market: [[13, -20]],
  'Garden hut': [[13, -20]],
  'Farm kitchen': [[17, -20]],
  'Tool shed': [[13, -20]],
  'Spice shop': [
    [-30, -19],
    [-2, -19],
  ],
  'Tool shop': [
    [-30, -19],
    [-2, -19],
  ],
  'Weaving room': [[-1, -19]],
};
export function quarter(farm, place) {
  return {
    place,
    ...mapSize(place),
    lots: stopsFor(farm, place),
    season: season(farm.day),
    day: farm.day,
    light: farm.light || 'Noon',
    weather: weather(farm.day),
  };
}
function flagstones(t, x, y, w, h, key, c, trim) {
  const { r, dot } = t;
  for (let j = 0; j < h; j += 8) {
    let a = 0;
    while (a < w) {
      const b = (j * 13 + key * 37 + a * 17) % 23;
      const len = Math.min(w - a, 11 + (b % 10));
      r(x + a + 1, y + j, Math.max(0, len - 1), 7, c);
      r(x + a + 2, y + j, Math.max(0, len - 3), 1, trim);
      if (b % 4 === 0 && len > 7) dot(x + a + 3, y + j + 2, trim);
      if (b % 5 === 0 && len > 5) r(x + a + 4, y + j + 4, 2, 1, shade);
      a += len;
    }
  }
}
function ground(t, b, s) {
  const { r, oval, dot, gem } = t;
  const { i, left: x, top: y, walk, base, porchX } = b;
  const key = i * 37;
  const soil = pavement[s];
  r(x, y, plotW, plotH, soil);
  r(x, y, plotW, 104, turf[s]);
  r(x, y, plotW, 102, lawn[s]);
  // The road and grass overlap by a few native pixels, skipping the rigid
  // seam that would otherwise appear beneath each individual garden.
  for (let a = 0; a < plotW; a += 5) {
    const h = (a * 11 + key) % 7;
    r(x + a, y + 99 + h, 5, 3, turf[s]);
    r(x + a, y + 96, 5, 3 + h, lawn[s]);
    dot(x + a + 1, y + 102 + h, shade);
    if (a % 4 === 0) r(x + a + 1, y + 99 + h, 2, 1, lime);
  }
  const c = tileColours[walk];
  if (walk !== 1) {
    r(x + 22, y + 14, 116, 79, shade);
    r(x + 20, y + 12, 116, 79, c);
    for (let step = 0; step < 9; step++) {
      const a = (i * 17 + step * 13) % 109;
      r(x + 22 + a, y + 9 + (step % 4), 5, 4, c);
      r(x + 24 + a, y + 91, 6, 2, shade);
    }
    if (walk === 2 || walk === 4) flagstones(t, x + 21, y + 14, 114, 72, key, shade, cream);
    else if (walk > 2) {
      for (let k = 0; k < 14; k++)
        for (let j = 0; j < 9; j++) {
          const xx = x + 22 + k * 8,
            yy = y + 16 + j * 8;
          r(xx, yy, 7, 7, (j + k) % 2 ? sea : c);
          if (walk === 5 || !(k % 2)) gem(xx + 3, yy + 3, (j + k) % 2 ? linen : water);
          r(xx, yy, 7, 1, whiteRain);
        }
    } else {
      for (let u = 0; u < 12; u++) {
        oval(x + 24 + u * 9, y + 14 + (u % 3), 6, 3, c);
        oval(x + 24 + u * 9, y + 90 - (u % 4), 6, 5, c);
      }
    }
  }
  for (let a = 0; a < 90; a++) {
    const xx = x + ((7 + key + 91 * a + a * a * 2) % plotW),
      yy = y + ((13 * a + key + 17 * a * a) % plotH);
    const grass = yy < y + 98 && (xx < x + 19 || xx > x + 136 || yy < y + 10 || walk === 1);
    if (grass && a % 3 === 0) {
      r(xx, yy, 1, 2, turf[s]);
      dot(xx + 1, yy - 1, lime);
    } else r(xx, yy, a % 3 === 0 ? 2 : 1, 1, a % 3 === 1 ? shade : cream);
  }
  for (let d = 0; d < 3; d++) {
    const xx = b.entry - 12 + (d % 2) * 3,
      yy = base + d * 8;
    r(xx, yy, 24, 7, stone);
    r(xx, yy, 24, 6, limestone);
    r(xx + 1, yy, 21, 1, cream);
    r(xx + (d ? 15 : 8), yy, 1, 6, shade);
  }
  oval(porchX, base + 5, 20, 8, shade);
  for (let j = 0; j < 4; j++) {
    const u = x + 21 + ((i * 31 + 17 * j) % 109),
      v = y + 10 + ((i * 47 + j * 7) % 8);
    if (!b.house) tuft(t, u, v, s, i + j);
  }
}
function tuft(t, x, y, s, i) {
  const { oval, r, dot } = t;
  for (let d = -1; d <= 1; d++) {
    const radius = d === 0 ? 6 : 4;
    const xx = x + d * 5;
    oval(xx, y - 2, radius, 3, turf[s]);
    oval(xx, y - 4, radius, 3, frond[s]);
    r(xx - 2, y - 6, 5, 1, shoot[s]);
    if ((i + d) % 2) dot(xx + 1, y - 4, (i + d) % 3 ? gold : glint);
  }
}
function roads(t, map) {
  const { w, h, cols, rows, season: s } = map;
  const { r, dot, line } = t;
  // Short vertical lanes meet every east-west footpath.
  for (let col = 0; col <= cols; col++) {
    const cx = col * plotW;
    for (let j = 0; j < h; j += 4) {
      const bend = Math.round(Math.sin((j + cx) * 0.07) * 3);
      r(cx - 12 + bend, j, 24, 4, pavement[s]);
      if ((j + cx) % 24 === 0) r(cx - 10 + bend, j, 3, 1, shade);
      if (j % 12 === 0) r(cx + 7 + bend, j + 3, 2, 1, cream);
    }
  }
  // Deep channel, interrupted by the wooden crossings.
  r(canal - 15, 0, 30, h, edge);
  for (let y = 12; y < h; y += 12) {
    if (y % plotH > 96) continue;
    for (const d of [-1, 1]) {
      if ((y / 12 + d) % 4 === 1) continue;
      const x = canal + d * 16;
      tuft(t, x, y, s, (y / 12) % 5);
      t.sprig(x + d * 3, y + 2, 5 + (y % 5));
    }
  }
  r(canal - 11, 0, 22, h, jade);
  r(canal - 9, 0, 18, h, sea);
  for (let y = 0; y < h; y += 8) {
    for (const x of [canal - 14, canal + 11]) {
      r(x, y, 3, 7, stone);
      r(x, y, 1, 7, limestone);
    }
    const x = canal - 8 + ((y * 3) % 11);
    r(x, y + 2, 4, 1, water);
    r(x + 2, y + 1, 3, 1, air);
    if (y % 3 === 0) r(x - 1, y + 4, 5, 1, jade);
  }
  for (let row = 0; row < rows; row++) {
    const y = row * plotH;
    for (const j of [109, 137]) {
      r(0, y + j, w, 1, shade);
      for (let a = 0; a < w; a += 8) {
        if (Math.abs(a - canal) < 20) continue;
        r(a + 1, y + j - 1, 6, 1, cream);
        if ((a + row) % 5 === 0) dot(a + 3, y + j + 2, shade);
      }
    }
    const py = y + 105;
    r(canal - 24, py, 48, 34, edge);
    for (let x = canal - 24; x < canal + 24; x += 6) {
      r(x + 1, py + 1, 5, 32, ochre);
      r(x + 1, py + 2, 1, 30, sand);
      r(x + 2, py + 5, 2, 1, shade);
      dot(x + 3, py + 29, edge);
    }
    for (const yy of [py - 3, py + 30]) {
      r(canal - 22, yy, 44, 3, edge);
      r(canal - 22, yy, 44, 1, sand);
      for (const xx of [canal - 22, canal + 19]) {
        r(xx, yy - 4, 4, 9, ink);
        r(xx + 1, yy - 2, 2, 6, oak);
        r(xx, yy - 4, 4, 2, ochre);
        line(xx + 1, yy - 5, xx + 2, yy - 5, cream);
      }
    }
  }
}
function flowerBed(t, x, y, k, s, wide = false) {
  const { r, box, sprig, gem, dot, oval } = t;
  const size = wide ? 38 : 24,
    colour = [glint, red, violet, green, gold, blush][k];
  r(x - size / 2 + 2, y - 1, size, 3, shade);
  box(x - size / 2, y - 6, size, 6, k === 5 ? oak : ochre, edge);
  r(x - size / 2 + 2, y - 6, size - 4, 3, pine);
  if (k === 5) {
    r(x - 8, y - 22, 2, 18, edge);
    r(x + 7, y - 22, 2, 18, edge);
    for (let i = 0; i < 3; i++) r(x - 9, y - 21 + i * 5, 19, 1, oak);
  }
  for (let j = 0; j < (wide ? 7 : 4); j++) {
    const xx = x - size / 2 + 4 + 5 * j;
    const high = k === 5 ? 13 + ((j * 3) % 5) : k === 2 ? 8 + (j % 3) : 5 + ((j * 3 + s) % 4);
    sprig(xx, y - 5, high);
    if (k === 3) oval(xx, y - 6, 3, 2, frond[s]);
    else if (k === 2) {
      r(xx, y - 6 - high, 2, 5, violet);
      dot(xx, y - 7 - high, blush);
    } else {
      gem(xx, y - 5 - high, colour);
      dot(xx, y - 5 - high, k === 4 ? red : gold);
    }
  }
}
function lamp(t, x, y) {
  const { r, box, dot } = t;
  r(x - 4, y, 10, 2, shade);
  r(x - 2, y - 21, 4, 22, ink);
  r(x - 1, y - 18, 1, 17, ochre);
  box(x - 3, y - 4, 6, 5, oak);
  box(x - 4, y - 28, 8, 10, gold);
  r(x - 2, y - 26, 3, 6, cream);
  r(x - 5, y - 28, 10, 2, edge);
  r(x - 3, y - 30, 6, 2, ink);
  r(x - 1, y - 32, 2, 2, ink);
  dot(x, y - 32, gold);
}
function canopy(t, x, y, fill, len) {
  const { r, dot } = t;
  r(x - 1, y - 1, len + 2, 10, edge);
  for (let a = 0; a < len; a += 4) {
    const c = a % 8 ? cream : fill;
    r(x + a, y, 4, 8, c);
    r(x + a, y, 4, 1, shade);
    r(x + a, y + 6, 4, 1, deepShade);
    r(x + a + 1, y + 8, 2, 1, c);
    dot(x + a + 1, y + 1, glint);
  }
}
function foliage(t, x, y, s, k) {
  const { oval, r, dot } = t;
  r(x - 3, y - 24, 6, 25, edge);
  r(x - 2, y - 23, 2, 23, ochre);
  oval(x, y - 25, 13, 12, pine);
  for (const [u, v, a] of [
    [-7, -23, 7],
    [6, -22, 7],
    [-5, -29, 7],
    [5, -30, 8],
    [0, -35, 7],
  ]) {
    oval(x + u, y + v, a, a, pine);
    oval(x + u, y + v - 1, a - 1, a - 1, frond[s]);
    oval(x + u - 2, y + v - 3, a - 4, a - 4, shoot[s]);
    dot(x + u - 3, y + v - 3, lime);
    r(x + u - 2, y + v, 3, 1, green);
    if (k % 2 === 1) {
      r(x + u + 2, y + v + 1, 2, 3, red);
      dot(x + u + 2, y + v + 1, gold);
    }
  }
}
function beams(t, b, s) {
  const { cx: x, north: y, w, h, cover, finish, house, id } = b;
  const { r, box, dot, gem, oval } = t;
  const c = swatch(finish);
  if (house) {
    const len = Math.min(64, w - 10),
      a = x - len / 2;
    const baseline = y + h - (id === 'Stable' ? 35 : 37);
    if (cover === 1 || cover === 4)
      canopy(t, x - (cover === 1 ? 16 : 24), baseline, c, cover === 1 ? 32 : 48);
    else if (cover === 3) {
      box(a, baseline - 3, len, 9, c, edge);
      for (let p = 3; p < len - 3; p += 6) {
        r(a + p, baseline - 1, 2, 5, ink);
        dot(a + p, baseline, cream);
      }
    }
    if (cover === 5) {
      for (const side of [-1, 1]) {
        const xx = x + side * (w / 2 - 7) - 3;
        box(xx, baseline + 7, 7, 17, c);
        for (let u = 0; u < 4; u++) r(xx + 1, baseline + 10 + u * 3, 5, 1, deepShade);
      }
    }
    if (cover === 2 || cover === 4) {
      for (let u = 0; u < len; u++) {
        const yy = baseline - 3 - Math.round(Math.sin(u * 0.26));
        r(a + u, yy, 1, 4 + (u % 3), pine);
        if (u % 2 === 1) r(a + u, yy - 1, 1, 3, frond[s]);
        if (u % 6 === 0) {
          gem(a + u, yy + 1, glint);
          dot(a + u, yy + 1, blush);
        }
      }
      for (const xx of [a, a + len - 6])
        for (let j = 0; j < 16; j += 2)
          oval(xx + (j % 3), baseline + j, 2, 2, j % 3 === 0 ? frond[s] : pine);
    }
  } else if (!b.park) {
    const yy = Math.max(b.top + 6, y - 20),
      xx = x - 24;
    if (cover === 1 || cover === 4) {
      for (const post of [xx + 1, xx + 45]) {
        r(post, yy + 6, 3, b.base - yy - 6, edge);
        r(post + 1, yy + 7, 1, b.base - yy - 9, ochre);
      }
      canopy(t, xx, yy, c, 48);
    }
    if (cover === 2 || cover === 5) flowerBed(t, x + 22, b.base - 1, b.garden, s);
    if (cover === 3) r(x - 20, b.base - 4, 40, 4, c);
  }
}
function park(t, b, s) {
  const { r, oval, box, gem, dot, line } = t,
    { cx: x, base: y, i, pivot } = b;
  const c = swatch(b.finish);
  oval(x, y - 10, 33, 14, turf[s]);
  oval(x, y - 12, 32, 13, lawn[s]);
  foliage(t, x - 24 * pivot, y - 28, s, i);
  if (i % 4 === 0) {
    for (const a of [-21, 19]) box(x + a, y - 29, 4, 23, oak);
    for (let j = 0; j < 3; j++) box(x - 23, y - 29 + j * 5, 48, 5, ochre);
    box(x - 24, y - 14, 50, 7, c);
  } else if (i % 4 === 1) {
    foliage(t, x + 17, y - 22, s, i + 1);
    oval(x, y - 12, 17, 6, stone);
    oval(x, y - 13, 15, 5, water);
    r(x - 8, y - 14, 12, 1, glint);
    gem(x + 7, y - 12, cream);
    dot(x + 7, y - 12, gold);
  } else if (i % 4 === 2) {
    t.tile(x - 21, y - 22, 42, 19, 1, c, cream);
    box(x - 5, y - 23, 11, 9, sand);
    r(x - 4, y - 24, 8, 4, glint);
    for (const d of [0, 4]) gem(x + d - 3, y - 25, red);
  } else {
    for (let a = 0; a < 3; a++) box(x - 22 + a * 4, y - 10 - a * 4, 44 - a * 8, 6, limestone);
    box(x - 4, y - 36, 8, 18, stone);
    box(x - 6, y - 37, 12, 5, ochre);
    line(x, y - 47, x, y - 36, ink);
    line(x, y - 46, x + 10, y - 43, c);
    line(x + 9, y - 43, x, y - 40, c);
  }
  flowerBed(t, x + 28 * pivot, y + 1, b.garden, s);
}
function lot(g, t, b, s, assets, day) {
  const { cx: x, base: y, porchX: px, cell, pivot, west, north, w, h } = b;
  const { r, dot, oval, shadow, box } = t;
  if (!b.park) {
    const [image, sx, sy] = b.item;
    shadow(west, y - 2, w, 5);
    if (b.house) {
      const wallX = px - 16;
      box(wallX, y - 38, 32, 17, limestone, stone);
      r(wallX - 1, y - 39, 34, 3, cream);
      r(wallX, y - 36, 32, 1, stone);
      for (let z = 0; z < 4; z++) {
        r(wallX + 2 + 8 * z, y - 33 + (z % 2) * 5, 6, 2, stone);
      }
      r(wallX, y - 21, 32, 2, shade);
      for (let j = 0; j < 2; j++) {
        const u = px - 11 + j * 18;
        tuft(t, u, y - 38 + (j % 2) * 2, s, b.i + j);
      }
    }
    if (w < 64 && b.id !== 'Date palm') {
      for (const a of [-1, 1]) {
        const xx = x + a * 34;
        if (xx - b.left < 15 || xx - b.left > 145) continue;
        foliage(t, xx, y - 32, s, b.i);
        tuft(t, xx, y - 29, s, b.i);
      }
    }
    if (assets[image]) g.drawImage(assets[image], sx, sy, w, h, west, north, w, h);
    else box(west, north, w, h, limestone);
    beams(t, b, s);
    if (b.house && b.id !== 'Stable') {
      const xx = x + (b.id === 'Bakery' ? -18 : 4),
        yy =
          b.id === 'House' || b.id === 'Date store' || b.id === 'Farmhouse'
            ? north + 38
            : north + 17;
      if (b.i % 2 === 1 || b.id === 'Market') {
        for (let j = 0; j < 3; j++) {
          const a = xx + j * 7,
            bottom = yy - (j % 2);
          t.sprig(a, bottom - 3, 5);
          box(a - 3, bottom - 5, 7, 5, j === 0 ? rust : ochre, edge);
          r(a - 4, bottom - 6, 9, 1, ink);
        }
      } else {
        for (let a = 0; a < 12; a++) r(xx + a, yy - 4 + (a % 4), 1, 8 - (a % 3), frond[s]);
        for (let a = 0; a < 4; a++) t.gem(xx + 3 * a, yy + 3 - (a % 3), cream);
      }
    }
  } else park(t, b, s);
  flowerBed(t, b.lampX, y + 12, b.garden, s);
  if (cell?.watered === day) r(b.lampX - 10, y + 11, 20, 1, sea);
  if (cell?.planted) {
    for (const u of [-9, 1, 9]) t.sprig(b.lampX + u, y + 13, 7);
  }
  if (cell?.porch) {
    g.save();
    g.translate(px - 24, y - 32);
    drawPiece(g, cell.porch);
    g.restore();
  } else if (b.i % 3 === 0) {
    r(px - 12, y - 5, 25, 5, shade);
    r(px - 13, y - 27, 3, 28, oak);
    r(px + 10, y - 27, 3, 28, oak);
    canopy(t, px - 14, y - 30, swatch(b.finish), 28);
    flowerBed(t, px, y + 3, b.garden, s);
  } else if (b.i % 3 === 1) {
    oval(px, y + 5, 15, 4, shade);
    foliage(t, px, y + 4, s, b.i);
  } else {
    flowerBed(t, px, y + 6, b.garden, s, true);
    for (let j = 0; j < 3; j++) {
      const a = px - 10 + j * 9;
      r(a, y - 16, 6, 4, stone);
      r(a, y - 17, 6, 2, cream);
      dot(a, y - 14, grey);
    }
  }
  lamp(t, b.lampX - 4 * pivot, y + 8);
}
export function streetFloor(g, map, assets) {
  const t = tools(g);
  for (const b of map.lots) ground(t, b, map.season);
  roads(t, map);
  for (const b of map.lots) lot(g, t, b, map.season, assets, map.day);
}
function light(t, x, y) {
  const { oval, r } = t;
  oval(x, y, 20, 17, amber);
  oval(x, y, 11, 10, warm);
  oval(x, y, 5, 5, warm);
  r(x - 2, y - 3, 4, 6, gold);
  r(x - 1, y - 2, 2, 4, cream);
}
export function streetLight(g, map) {
  const t = tools(g),
    { r } = t;
  const phase = ['Dawn', 'Noon', 'Dusk', 'Night'].indexOf(map.light);
  const cast = shadeKind[phase];
  if (cast) r(0, 0, map.w, map.h, cast);
  if (map.light === 'Night') r(0, 0, map.w, map.h, violetSky);
  if (map.weather === 'Rain') r(0, 0, map.w, map.h, rainSky);
  if (map.weather === 'Mist') r(0, 0, map.w, map.h, veil);
  if (phase >= 2 || map.weather === 'Rain') {
    for (const b of map.lots) {
      light(t, b.lampX - 4 * b.pivot, b.base - 15);
      if (
        b.cell?.porch?.item &&
        !b.cell.porch.off &&
        /lamp|beacon|lantern|light/i.test(b.cell.porch.item)
      ) {
        t.oval(b.porchX, b.base - 16, 18, 14, warm);
        t.oval(b.porchX, b.base - 16, 9, 7, warm);
      }
      if (b.house && phase >= 2) {
        t.oval(b.entry, b.base - 2, 14, 7, warm);
        t.oval(b.entry, b.base + 4, 8, 4, amber);
        for (const [dx, dy] of facadeLights[b.id] || []) {
          const x = b.cx + dx,
            y = b.base + dy;
          t.oval(x, y, 15, 12, amber);
          r(x - 3, y - 4, 7, 8, gold);
          r(x - 3, y - 2, 7, 4, cream);
          r(x, y - 4, 1, 8, edge);
        }
      }
    }
  }
}
export function streetLife(g, map, art, time, person, fit = null) {
  const t = tools(g),
    { r, dot, line, oval } = t;
  const u = Math.floor(time / 105),
    step = Math.floor(time / 90) % 4;
  function guest(p) {
    const { x, y, row, dir = 'down', stride = 0 } = p;
    oval(x, y - 1, 7, 2, shade);
    if (p === person && fit) tailor(g, fit, x - 8, y - 24, dir, stride, stride ? 'walk' : 'idle');
    else if (art.people)
      g.drawImage(
        art.people,
        (['down', 'left', 'right', 'up'].indexOf(dir) * 4 + stride) * 16,
        row * 24,
        16,
        24,
        x - 8,
        y - 24,
        16,
        24
      );
  }
  const cast = [];
  for (const b of map.lots) {
    const y = b.base;
    if (b.host) {
      const shelter = map.weather === 'Rain' || map.weather === 'Heat' || map.light === 'Night';
      const before = b.cx + 16 * b.pivot;
      const x = Math.abs(before - b.entry) < 14 ? b.cx - 16 * b.pivot : before;
      const face =
        person && Math.abs(person.x - x) < 46 && Math.abs(person.y - y) < 36
          ? person.x < x
            ? 'left'
            : 'right'
          : 'down';
      cast.push({ x, y: y + (shelter ? 6 : 20), row: b.host.row, dir: face });
    }
    if (b.id === 'Bakery')
      for (let j = 0; j < 3; j++) {
        const phase = (u + 10 * j) % 29;
        oval(
          b.cx + 17 + Math.round(Math.sin(phase * 0.25) * 3),
          b.top + 11 - phase,
          2 + Math.floor(phase / 12),
          2,
          whiteRain
        );
      }
    if (b.id === 'Fountain' || b.id === 'Well') {
      const x = b.cx - 5 + (u % 9);
      r(x, y - 17, 3, 1, glint);
      dot(x + 6, y - 13, water);
    }
  }
  const speed = map.weather === 'Rain' ? 226 : 267;
  const crossing = ((time * 16) / speed) % (2 * (map.w - 64)),
    returning = crossing > map.w - 64;
  const visitor = {
    x: Math.round(32 + (returning ? 2 * (map.w - 64) - crossing : crossing)),
    y: 128 + plotH * ((map.rows - 1 + map.day - 1) % map.rows),
    row: map.light === 'Night' ? 63 : map.place === 'Town' ? 17 : 21,
    dir: returning ? 'left' : 'right',
    stride: step,
  };
  cast.push(visitor);
  if (person) cast.push(person);
  for (const p of cast.sort((a, b) => a.y - b.y)) {
    guest(p);
    if (p.rested === 'hammock') {
      for (let dx = -15; dx <= 15; dx++) {
        const sag = Math.round(10 * Math.sin((Math.PI * (dx + 15)) / 30));
        const y = p.y + sag - 15;
        r(p.x + dx, y, 1, 5 + Math.round(sag / 2), ink);
        r(p.x + dx, y + 1, 1, 3 + Math.round(sag / 2), dx % 4 === 0 ? cream : jade);
      }
    }
  }
  for (let j = 0; j < 26; j++) {
    const y = (17 * j + 2 * u) % map.h;
    if (y % plotH < 99) r(canal - 7 + ((j * 3) % 11), y, 3, 1, air);
  }
  if (map.weather === 'Rain') {
    for (let j = 0; j < 156; j++) {
      const a = (j * 97 + map.w - ((u * 2) % map.w)) % map.w,
        b = (j * 61 + u * 10) % map.h;
      line(a, b, a - 1, b + 5, whiteRain);
      if ((u + j) % 6 === 0) {
        r(a, b + 8, 4, 1, whiteRain);
        dot(a + 2, b + 6, whiteRain);
      }
    }
  }
  if (map.weather === 'Breeze' || map.weather === 'Heat') {
    for (let j = 0; j < 54; j++) {
      const a = (j * 77 + u * 3) % map.w,
        b = (j * 31 + Math.round(Math.sin(u * 0.22 + j) * 5) + 6) % map.h;
      if (map.weather === 'Breeze') r(a, b, 3, 1, shoot[map.season]);
      else dot(a, b, cream);
    }
  }
}
