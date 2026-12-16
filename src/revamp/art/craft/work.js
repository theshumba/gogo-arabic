import { paint as p, threads } from './pixel.js';
import { letter, thread, rolls, fronds } from './details.js';

function codex({ r, d }, x, y, t) {
  r(x, y + 2, 20, 11, p.walnut);
  r(x, y + 1, 19, 11, t[2]);
  for (let n = 0; n < 2; n++) {
    const dx = x + n * 9 + 1;
    r(dx, y, 8, 10, p.ivory);
    r(dx, y + 9, 8, 1, p.straw);
    for (let j = 0; j < 3; j++) r(dx + 1, y + 2 + j * 2, j === 2 ? 4 : 6, 1, p.timber, 0.54);
  }
  r(x + 9, y + 1, 1, 10, p.cedar);
  r(x + 10, y + 3, 1, 10, p.red);
  d(x + 10, y + 12, p.gilt);
}
function map({ r, d, l }, x, y, t) {
  r(x, y, 21, 12, p.walnut);
  r(x + 1, y + 1, 19, 10, p.gilt);
  for (let j = 0; j < 3; j++) {
    r(x + 4 + 5 * j, y + [7, 3, 5][j], 3, 2, t[2]);
    d(x + 4 + 5 * j, y + [7, 3, 5][j], p.ivory);
  }
  l(x + 6, y + 7, x + 9, y + 4, p.cedar);
  l(x + 11, y + 4, x + 13, y + 5, p.cedar);
  r(x + 1, y, 2, 12, p.ivory);
  r(x + 18, y, 2, 12, p.ivory);
}
function cup({ r, d }, x, y, t) {
  r(x + 1, y + 6, 7, 1, p.walnut);
  r(x + 4, y + 1, 4, 4, t[1]);
  r(x + 5, y + 2, 2, 2, p.oak);
  r(x, y, 6, 5, p.walnut);
  r(x + 1, y + 3, 4, 3, t[3]);
  r(x, y, 6, 1, p.ivory);
  r(x + 1, y + 1, 4, 2, p.timber);
  d(x + 1, y + 3, p.ivory);
}
function reed({ r, l, d }, x, y) {
  r(x, y + 7, 5, 5, p.walnut);
  r(x + 1, y + 8, 3, 2, p.deep);
  r(x + 1, y + 6, 3, 1, p.ink);
  l(x + 3, y + 6, x + 9, y, p.walnut);
  l(x + 5, y + 5, x + 9, y + 1, p.ivory);
  d(x + 1, y + 8, p.sky);
}
function weights({ r, d }, x, y, t) {
  for (let i = 0; i < 3; i++) {
    const dx = x + i * 5;
    r(dx, y + 4 - i, 4, 4 + i, t[0]);
    r(dx + 1, y + 5 - i, 2, i + 2, t[2]);
    r(dx, y + 3 - i, 4, 2, p.oak);
    d(dx, y + 3 - i, p.ivory);
  }
}
function tray({ r, d, rand }, x, y, t, leaf = false) {
  r(x, y + 2, 12, 8, p.walnut);
  r(x + 1, y + 3, 10, 5, t[1]);
  r(x + 1, y + 8, 10, 1, p.cedar);
  for (let k = 0; k < 3; k++) {
    const dy = y + rand(2),
      dx = x + 1 + k * 3;
    r(dx, dy + 3, 3, 3, t[2]);
    r(dx, dy + 2, 3, 2, t[3]);
    d(dx, dy + 2, p.gilt);
    if (leaf) d(dx + 1, dy + 1, p.grass);
  }
}
function binders({ r, d, rand }, x, y, t, u) {
  let dx = x;
  for (let i = 0; i < 3; i++) {
    const h = 6 + rand(4),
      z = i === 1 ? u : t;
    r(dx, y + 10 - h, 3, h, z[1]);
    r(dx, y + 10 - h, 2, h, z[2]);
    d(dx, y + 10 - h, z[4]);
    r(dx, y + 8, 2, 1, p.straw);
    dx += 3;
  }
}
export function stock(b, role, t, u, name) {
  const { r, d } = b;
  r(0, 0, 32, 27, p.ink);
  r(1, 1, 30, 25, p.walnut);
  r(2, 2, 28, 22, p.shade);
  for (let i = 0; i < 2; i++) {
    const y = i * 11 + 2;
    for (let j = 0; j < 2; j++) {
      const x = 5 + j * 12;
      if (role === 'sail' || role === 'cloth') {
        for (let k = 0; k < 2; k++) {
          r(x - 1, y + 2 + k * 4, 11, 4, k ? u[1] : t[1]);
          r(x, y + 2 + k * 4, 9, 3, k ? u[3] : t[4]);
          r(x + 2, y + 2 + k * 4, 1, 3, p.ivory);
        }
      } else if (['garden', 'seed', 'clinic'].includes(role)) {
        if (role === 'seed' && i) tray(b, x - 1, y, j ? threads.olive : threads.brick);
        else if (role === 'clinic' && !i) {
          r(x, y + 3, 10, 7, p.ivory);
          r(x, y + 6, 10, 1, u[3]);
          r(x + 5, y + 3, 1, 7, p.cedar);
        } else {
          fronds(b, x + 4, y + 9, threads.olive);
          if (!i) d(x + 4, y + 2, p.blush);
          r(x, y + 7, 9, 3, p.cedar);
          r(x, y + 7, 9, 1, p.straw);
        }
      } else if (role === 'produce' || role === 'spice' || role === 'dates') {
        tray(
          b,
          x - 1,
          y,
          role === 'dates' ? threads.brick : [threads.brick, t, u, threads.olive][2 * i + j],
          role === 'produce'
        );
      } else if (role === 'weights') {
        r(x - 1, y + 4, 11, 6, p.timber);
        r(x, y + 4, 9, 2, p.oak);
        d(x + 4, y + 6, p.gilt);
      } else if (role === 'indexes' || name.includes('cabinet')) {
        r(x - 1, y + 1, 11, 9, p.timber);
        r(x, y + 2, 9, 7, p.cedar);
        r(x + 2, y + 3, 5, 2, p.ivory);
        r(x + 3, y + 6, 3, 1, p.walnut);
      } else if (role === 'post' || role === 'ticket') {
        if (i === j) rolls(b, x, y + 9, u);
        else letter(b, x, y + 3, t);
      } else if (i && j && role === 'map') {
        rolls(b, x, y + 9, t);
      } else binders(b, x, y, i === j ? t : u, i ? threads.brick : threads.olive);
    }
    r(1, y + 10, 30, 2, p.cedar);
    r(1, y + 10, 30, 1, p.straw);
  }
  r(0, 0, 32, 2, p.cedar);
  r(1, 0, 30, 1, p.straw);
}
function storage(w, o) {
  const { place, layer, primary: t, accent: u } = w;
  if (o.name === 'thread' || o.name === 'rolled charts') {
    const charts = o.name === 'rolled charts',
      x = Math.min(o.x, place.width * 16 - 35);
    layer(
      charts ? 'Pigeonholes for the charts' : 'Spool rack',
      x,
      o.y,
      35,
      29,
      o.depth + 1,
      (b) => {
        const { r } = b;
        r(0, 0, 35, 27, p.ink);
        r(1, 1, 33, 10, p.timber);
        r(1, 1, 33, 2, p.straw);
        r(2, 3, 31, 6, p.shade);
        for (let i = 0; i < 4; i++) {
          r(3 + i * 7, 4, 6, 5, i % 2 ? u[3] : p.ivory);
          r(5 + i * 7, 4, 1, 5, p.cedar);
        }
        r(1, 11, 33, 14, p.timber);
        r(1, 12, 33, 8, p.shade);
        r(1, 20, 33, 2, p.oak);
        r(1, 24, 33, 1, p.cedar);
        if (charts) for (let i = 0; i < 3; i++) rolls(b, 3 + i * 10, 19, u);
        else
          for (let i = 0; i < 4; i++)
            thread(b, 3 + i * 7, 11, [threads.brick, t, u, threads.olive][i]);
      },
      o
    );
  } else {
    layer(
      'Low plinth for ' + o.name,
      o.x,
      o.y + 15,
      35,
      11,
      o.depth - 0.2,
      (b) => {
        b.r(1, 0, 33, 8, p.walnut);
        b.r(2, 1, 31, 4, p.cedar);
        b.r(1, 5, 33, 2, p.straw);
        for (let x of [3, 26]) b.r(x, 7, 5, 3, p.walnut);
      },
      o
    );
  }
}
function kit(b, role, x, y, t, u) {
  const { r, d, l, oval } = b;
  switch (role) {
    case 'sail':
      for (let i = 0; i < 11; i++) r(x + i * 2, y + i, 21 - i * 2, 1, p.ivory);
      l(x + 1, y, x + 19, y + 9, p.oak);
      l(x + 13, y, x + 21, y + 7, t[3]);
      thread(b, x + 26, y + 1, t);
      break;
    case 'garden':
    case 'seed':
      tray(b, x, y, threads.olive);
      fronds(b, x + 6, y + 8, threads.olive);
      break;
    case 'quills':
    case 'post':
    case 'ticket':
    case 'indexes':
      reed(b, x + 1, y);
      break;
    case 'map':
      map(b, x, y, t);
      break;
    case 'tools':
      r(x, y + 1, 22, 4, p.walnut);
      r(x + 1, y + 1, 20, 3, p.straw);
      for (let i = 3; i < 22; i += 3) d(x + i, y + 1, p.timber);
      r(x + 7, y + 8, 20, 3, p.timber);
      r(x + 7, y + 8, 20, 1, p.oak);
      r(x + 6, y + 6, 5, 6, t[1]);
      r(x + 7, y + 6, 3, 4, t[3]);
      break;
    case 'coffee':
    case 'jam':
      cup(b, x + 1, y + 2, t);
      break;
    case 'clinic':
      for (let i = 0; i < 2; i++) {
        const dx = x + i * 12;
        r(dx, y + 2, 10, 9, p.walnut);
        r(dx + 1, y + 3, 8, 7, p.ivory);
        r(dx + 4, y + 3, 2, 7, t[3]);
      }
      break;
    case 'nets':
      for (let i = 0; i < 5; i++) {
        l(x + i * 4, y, x + i * 4 + 7, y + 10, p.ivory);
        l(x + i * 4 + 7, y, x + i * 4, y + 10, p.walnut);
      }
      break;
    case 'seal':
      r(x, y + 5, 8, 6, p.walnut);
      r(x, y + 6, 8, 2, p.straw);
      oval(x + 4, y + 3, 3, 3, p.red);
      d(x + 3, y + 1, p.blush);
      break;
    case 'frame':
      r(x, y, 26, 12, p.walnut);
      r(x + 1, y + 1, 24, 10, p.straw);
      r(x + 3, y + 2, 20, 8, t[1]);
      r(x + 4, y + 3, 18, 6, p.ivory);
      r(x + 5, y + 4, 16, 4, p.oak);
      break;
    case 'scroll':
      rolls(b, x, y + 10, u);
      break;
    case 'weights':
      weights(b, x, y + 2, t);
      break;
    case 'books':
    case 'volume':
      codex(b, x, y, t);
      break;
    case 'storage':
    case 'dates':
      tray(b, x, y, u);
      break;
  }
}
const sizes = {
  sail: 33,
  garden: 13,
  seed: 13,
  quills: 11,
  post: 11,
  ticket: 11,
  indexes: 11,
  map: 21,
  tools: 28,
  coffee: 10,
  jam: 10,
  clinic: 23,
  nets: 24,
  seal: 9,
  frame: 26,
  scroll: 11,
  weights: 14,
  books: 21,
  volume: 21,
  storage: 12,
  dates: 12,
};
function opening(place, o) {
  // Small articles must fit the vacant part of the desk, preserving learned clues.
  const slots = Array(34).fill(true);
  for (const item of place.objects) {
    if (item === o || item.depth < o.depth || item.y + item.frame[3] < o.y || item.y > o.y + 14)
      continue;
    const start = item.x - o.x - 5;
    for (let i = 0; i < slots.length; i++)
      if (i >= start - 1 && i <= start + item.frame[2]) slots[i] = false;
  }
  let n = 0,
    at = 0,
    w = 0;
  for (let i = 0; i < slots.length; i++) {
    n = slots[i] ? n + 1 : 0;
    if (n > w) {
      w = n;
      at = i - n + 6;
    }
  }
  return { x: at, w };
}
export function desks(w, role) {
  const { place, primary: t, accent: u, layer } = w;
  for (const o of place.objects) {
    const [, , width, height] = o.frame;
    if (
      width === 32 &&
      height === 28 &&
      role !== 'pottery' &&
      !(place.id === 'observation-records' || (o.name === 'goods shelf' && role === 'tools'))
    ) {
      layer(
        'A shelf for ' + o.name,
        o.x,
        o.y,
        32,
        28,
        o.depth + 0.3,
        (b) => stock(b, role, t, u, o.name),
        o
      );
    }
    if (width === 35 && height === 31) storage(w, o);
    if (width !== 45 || height !== 29) continue;
    const gap = opening(place, o);
    layer(
      'At the edge of the desk',
      o.x,
      o.y,
      45,
      24,
      o.depth + 1.5,
      (b) => {
        const { r, d, l } = b;
        r(5, 16, 34, 1, p.cedar);
        r(6, 16, 13, 1, p.oak);
        for (let i = 0; i < 2; i++) d(7 + i * 28, 19, p.gilt);
        if (place.id === 'courier-desk') {
          letter(b, 5, 2, t);
          r(30, 1, 8, 8, p.ivory);
          r(31, 3, 6, 1, p.timber);
          r(31, 5, 4, 1, p.oak);
          r(8, 10, 12, 1, p.cedar);
          r(8, 11, 9, 1, p.straw);
          r(30, 10, 3, 3, p.shade);
          l(31, 10, 35, 4, p.walnut);
          d(34, 5, p.ivory);
        } else if (gap.w >= sizes[role]) {
          const width = sizes[role];
          const x = gap.x + Math.floor((gap.w - width) / 2);
          r(x - 1, 11, width + 2, 3, p.shade, 0.19);
          kit(b, role, x, 1, t, u);
        }
        if (w.world === 'palace') {
          r(8, 16, 28, 3, t[1]);
          r(9, 17, 25, 1, u[2]);
          for (let j = 11; j < 36; j += 5) d(j, 17, p.gilt);
        }
      },
      o
    );
  }
}
