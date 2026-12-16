import { scenery } from './scenery.js';
import { landmark } from './landmarks.js';
import { paving } from './paving.js';
import { garden } from './gardens.js';
import { paint as p, threads, hash } from './pixel.js';
import { braid, smallShip, letter, thread } from './details.js';
function eaves(b, x, y, w, t, u) {
  const { d, r } = b;
  r(x, y + 1, w, 12, p.shade, 0.27);
  r(x, y, w, 10, p.ink);
  for (let i = 1; i < w - 2; i++) {
    const block = Math.floor((i + 1) / 5);
    const light = !(block % 2);
    const deep = light ? p.oak : t[1],
      tone = light ? p.gilt : t[2],
      bright = light ? p.ivory : t[3];
    r(x + i, y + 1, 1, 10, deep);
    r(x + i, y + 1, 1, 6, tone);
    d(x + i, y + 1, bright);
    d(x + i, y + 7, bright);
    if (i % 5 === 1) r(x + i - 1, y + 9, 1, 3, p.ink);
    if (i % 5 === 2) d(x + i, y + 11, p.ink);
  }
  r(x + 1, y + 8, w - 2, 1, p.shade, 0.4);
  d(x + 4, y + 11, u[3]);
}
function box({ r, d, oval, rand }, x, y, w, t, fruit) {
  r(x, y, w, 5, p.walnut);
  r(x + 1, y + 1, w - 2, 1, p.oak);
  r(x + 1, y + 2, w - 2, 2, p.cedar);
  for (let i = 1; i < w - 1; i += 2) {
    const dy = rand(3);
    oval(x + i, y - 2 - dy, 2, 2, p.grass);
    r(x + i - 1, y - 3 - dy, 2, 1, p.leaf);
    d(x + i - 1, y - 4 - dy, p.lemon);
    if (fruit && i % 3) {
      r(x + i, y - 3, 2, 2, t[2]);
      d(x + i, y - 3, t[4]);
    }
  }
}
function barley({ r, l, d }, x, y) {
  for (const side of [-1, 0, 1]) {
    l(x + side, y, x + side * 4, y - 10, p.walnut);
    for (let i = 0; i < 3; i++) {
      r(x + side * 4 - 1, y - 10 + i * 2, 3, 2, p.cedar);
      d(x + side * 4, y - 10 + i * 2, p.ivory);
      d(x + side * 4 - 1, y - 9 + i * 2, p.gilt);
    }
  }
  r(x - 2, y - 3, 5, 2, p.red);
}
function flag(b, i, t) {
  const { l, r, d } = b;
  const wave = [0, 1, 1, 0, -1, -1][i];
  r(2, 0, 2, 20, p.walnut);
  d(2, 0, p.gilt);
  for (let j = 0; j < 15; j++) {
    const off = 2 + Math.round((Math.sin(i + j * 0.37) * j) / 9);
    r(j + 4, off, 1, 8, t[1]);
    r(j + 4, off, 1, 6, t[2]);
    d(j + 4, off, t[3]);
    if (j === 2 || j === 3) r(j + 4, off + 1, 1, 6, p.gilt);
  }
  l(19, 6 + wave, 21, 4 + wave, p.straw);
}
function doorstep(w, o, door, t) {
  const { layer, place } = w;
  const x = door.x * 16 + 8,
    y = door.y * 16 + 16;
  const cells = new Set([...place.solid, ...place.water].map(([i, j]) => j * place.width + i));
  let count = 0;
  for (let n = 1; n <= 2 && door.y + n < place.height; n++) {
    if ([-1, 0, 1].some((dx) => cells.has((door.y + n) * place.width + door.x + dx))) break;
    count++;
  }
  if (!count) return;
  layer(
    'Worn step to ' + o.name,
    x - 18,
    y,
    36,
    count * 16,
    -69000,
    ({ r, d, rand }) => {
      for (let j = 0; j < count * 16; j++) {
        const ww = 12 + rand(3);
        r(
          18 - ww,
          j,
          2 * ww,
          1,
          w.world === 'mountain' ? p.frost : p.timber,
          w.world === 'mountain' ? 0.25 * (1 - j / (count * 16)) + 0.08 : 0.14
        );
        if (j < 3) r(6, j, 24, 1, p.walnut, 0.18);
      }
      r(8, 0, 20, 4, p.walnut);
      r(9, 1, 18, 2, t[2]);
      r(10, 1, 16, 1, t[4]);
      for (let j = 7; j < count * 16; j += 6) {
        r(j % 4 === 1 ? 19 : 15, j, 2, 3, p.walnut, 0.25);
        d(rand(20) + 6, j, p.ivory, 0.8);
      }
    },
    o
  );
}
function shop(w, o, door) {
  const { layer, primary, accent } = w;
  const width = o.frame[2],
    height = o.frame[3];
  const t =
    door.to === 'grocer'
      ? threads.olive
      : door.to === 'grain-store'
        ? threads.brick
        : threads.lagoon;
  const dx = door.x * 16 + 8 - o.x;
  layer(
    'Roof garden of ' + o.name,
    o.x,
    o.y,
    width,
    height,
    o.depth + 0.5,
    (b) => {
      const { r, d } = b;
      braid(b, 2, height - 46, width - 4, t, accent);
      eaves(b, dx - 13, height - 33, 28, t, accent);
      if (door.to === 'grocer') {
        box(b, width - 43, height - 9, 11, primary, true);
        box(b, 5, height - 48, 21, primary, true);
        box(b, 31, height - 48, 10, primary, true);
      }
      if (door.to === 'grain-store') {
        r(width - 24, height - 25, 19, 11, p.straw);
        r(width - 25, height - 26, 21, 1, p.walnut);
        r(width - 25, height - 14, 21, 2, p.walnut);
        r(width - 25, height - 26, 1, 12, p.walnut);
        r(width - 5, height - 26, 1, 12, p.walnut);
        barley(b, width - 15, height - 14);
        for (let j = 0; j < 3; j++) barley(b, width - 15 - j * 15, height - 47);
        r(width - 54, height - 49, 46, 3, p.cedar);
        r(width - 53, height - 49, 44, 1, p.straw);
      }
      if (door.to === 'shared-kitchen') {
        r(width - 25, height - 65, 12, 20, p.walnut);
        r(width - 23, height - 63, 8, 16, p.cedar);
        r(width - 27, height - 65, 16, 4, p.walnut);
        r(width - 26, height - 64, 14, 1, p.straw);
        box(b, 4, height - 47, 31, t, true);
      }
      for (const x of [dx - 11, dx + 11]) {
        r(x - 1, height - 20, 3, 7, p.timber);
        r(x, height - 19, 1, 4, p.gilt);
        d(x, height - 18, p.ivory);
      }
    },
    o
  );
  doorstep(w, o, door, t);
  if (door.to === 'shared-kitchen') {
    layer(
      'Bread from the oven',
      o.x + width - 25,
      o.y + height - 98,
      28,
      34,
      o.depth + 0.2,
      (b, i) => {
        for (let j = 0; j < 3; j++) {
          const f = (i + 3 * j) % 9;
          b.oval(5 + f + (j % 2), 30 - f * 3, 3 + Math.floor(f / 3), 3, p.ivory, 0.78 - 0.07 * f);
        }
      },
      o,
      9,
      4
    );
  }
}
function rosette(b, t, u) {
  const { r, gem, d } = b;
  for (let y = -31; y <= 31; y++) {
    const k = Math.abs(y);
    const width = k < 13 ? 31 : 44 - k;
    r(32 - width, y + 32, width * 2 + 1, 1, p.walnut, 0.6);
    r(34 - width, y + 32, width * 2 - 3, 1, p.gilt, 0.8);
    r(36 - width, y + 32, width * 2 - 7, 1, t[1], 0.62);
  }
  for (let i = 0; i < 12; i++) {
    const x = 32 + Math.round(22 * Math.cos((i * Math.PI) / 6)),
      y = 32 + Math.round(22 * Math.sin((i * Math.PI) / 6));
    gem(x, y, 5, t[1]);
    gem(x, y, 4, p.gilt);
    gem(x, y, 3, i % 2 ? u[2] : t[2]);
    d(x, y, p.ivory);
  }
  for (let j = 0; j < 4; j++) {
    const x = 32 + (j % 2 ? 10 : -10),
      y = 32 + (j > 1 ? 10 : -10);
    gem(x, y, 7, t[2]);
    gem(x, y, 5, t[3]);
  }
  for (const [n, c] of [t[1], p.gilt, t[2], u[3], p.gilt].entries()) gem(32, 32, 17 - 3 * n, c);
  for (let y = 0; y < 65; y += 4) r(2, y, 62, 1, p.oak, 0.23);
}
// The jamb has to be an existing door. These colours describe where that door leads.
function trade(id) {
  if (
    /library|bookstall|scholar|writing|school|class|study|record|logbook|paper|archive|petition/.test(
      id
    )
  )
    return 'book';
  if (/kitchen|bakery/.test(id)) return 'oven';
  if (/textile|weaver|binding|loom|dye|sail/.test(id)) return 'thread';
  if (/seed|garden|clinic|keeper/.test(id)) return 'leaf';
  if (/warehouse|store|grain|grocer/.test(id)) return 'stores';
  if (/office|fisher|loft/.test(id)) return 'sea';
  if (/desk|exchange|contract|register|endings|comparison|collation/.test(id)) return 'post';
  return 'service';
}
function tablet(b, role, x, y, t, u) {
  const { r, d, oval, l } = b;
  r(x, y, 21, 14, p.ink);
  r(x + 1, y + 1, 19, 12, p.oak);
  r(x + 2, y + 2, 17, 10, p.gilt);
  if (role === 'book') {
    r(x + 4, y + 3, 13, 8, t[1]);
    r(x + 5, y + 3, 5, 7, p.ivory);
    r(x + 11, y + 3, 5, 7, p.ivory);
    r(x + 6, y + 5, 3, 1, p.timber);
    r(x + 12, y + 5, 3, 1, p.timber);
    r(x + 10, y + 4, 1, 7, p.red);
  } else if (role === 'post') {
    letter(b, x + 5, y + 3, t);
  } else if (role === 'oven') {
    oval(x + 10, y + 7, 6, 3, p.timber);
    oval(x + 10, y + 6, 6, 3, p.oak);
    for (let i = 0; i < 3; i++) l(x + 6 + i * 3, y + 7, x + 8 + i * 3, y + 4, p.ivory);
  } else if (role === 'thread') {
    thread(b, x + 5, y + 2, t);
    thread(b, x + 11, y + 2, u);
  } else if (role === 'leaf') {
    l(x + 10, y + 10, x + 13, y + 4, p.grass);
    oval(x + 8, y + 6, 3, 2, p.grass);
    oval(x + 13, y + 5, 2, 2, p.leaf);
    d(x + 7, y + 5, p.lemon);
  } else {
    barley(b, x + 10, y + 12);
  }
}
function chimney(w, o) {
  const x = o.x + o.frame[2] - 23,
    y = o.y + o.frame[3] - 68;
  w.layer(
    'Baking on the roof',
    x - 2,
    y,
    16,
    22,
    o.depth + 0.2,
    ({ r }) => {
      r(2, 0, 12, 22, p.walnut);
      r(3, 2, 10, 18, p.cedar);
      r(3, 2, 2, 18, p.oak);
      r(0, 0, 16, 5, p.walnut);
      r(1, 1, 14, 1, p.straw);
      r(1, 2, 14, 1, p.cedar);
    },
    o
  );
  w.layer(
    'Morning plume',
    x,
    y - 26,
    24,
    27,
    o.depth + 0.1,
    ({ oval }, i) => {
      for (let j = 0; j < 3; j++) {
        const f = (i + 2 * j) % 6;
        oval(5 + f * 2, 23 - 4 * f, 2 + Math.floor(f * 0.6), 3, p.ivory, 0.8 - 0.11 * f);
      }
    },
    o,
    6,
    3
  );
}
function shopFront(w, o, door) {
  const { world, layer, primary: t, accent: u } = w;
  const [, , width, height] = o.frame,
    role = trade(door.to);
  const x = door.x * 16 + 8 - o.x,
    y = o.y + height - 60;
  const cloth =
    {
      book: threads.indigo,
      post: threads.azure,
      oven: threads.brick,
      leaf: threads.olive,
      thread: threads.plum,
      sea: threads.lagoon,
      stores: threads.olive,
    }[role] || t;
  const south = world === 'coast',
    estate = world === 'palace';
  // Restrict decoration to the visible 60 px lower facade. Many 80 px atlas
  // entries keep a transparent top row for roofs or shop signs.
  layer(
    'Shopfront of ' + o.name,
    o.x,
    y,
    width,
    60,
    o.depth + 0.55,
    (b) => {
      const { r, d, gem, l } = b;
      const beam = width === 64 && height === 64 ? 20 : 15;
      if (height === 64 || (o.frame[2] === 80 && height === 80 && estate)) {
        const h = height === 64 ? 0 : 4;
        if (estate) {
          braid(b, 3, h + 13, width - 6, t, u);
          r(3, h + 11, width - 6, 1, p.straw);
          for (const side of [2, width - 7]) {
            r(side, 21, 5, 37, p.timber);
            r(side + 1, 22, 3, 35, p.gilt);
            r(side + 2, 22, 1, 34, p.ivory);
            r(side - 1, 22, 7, 2, u[2]);
            r(side - 1, 51, 7, 2, u[2]);
          }
        } else if (south) {
          r(1, beam, width - 2, 3, cloth[1]);
          for (let j = 4; j < width - 3; j += 6) gem(j, beam + 1, 1, p.ivory);
        }
      } else {
        if (estate || world === 'library') braid(b, 2, 14, width - 4, t, u);
        else {
          r(2, 16, width - 4, 4, cloth[1]);
          r(3, 16, width - 6, 1, cloth[3]);
          for (let k = 6; k < width - 4; k += 8) d(k, 18, p.gilt);
        }
      }
      const courtyardShop = width === 96 && (estate || world === 'coast') && height === 80;
      if (x >= 14 && x <= width - 14 && !estate && !courtyardShop && (!south || height === 64))
        eaves(b, x - 13, 26, 28, cloth, u);
      if (x < 14) {
        r(1, 26, 20, 6, cloth[1]);
        r(1, 26, 20, 1, cloth[3]);
        for (let j = 3; j < 20; j += 4) d(j, 29, p.gilt);
      }
      if (estate) {
        if (width === 96) {
          eaves(b, x - 15, 24, 31, t, u);
          for (let i = 4; i < width - 5; i += 10) gem(i, 8, 2, i % 3 ? t[1] : u[1]);
        } else if (x > 12) {
          r(x - 12, 25, 25, 6, t[0]);
          r(x - 11, 25, 23, 3, p.gilt);
          gem(x, 28, 5, t[2]);
          gem(x, 28, 2, p.straw);
          if (width === 64) box(b, width - 23, 49, 13, threads.mulberry, true);
        }
      } else if (south) {
        if (width === 96) {
          eaves(b, x - 15, 24, 31, t, u);
          smallShip(b, width - 18, 13, threads.brick);
        } else {
          for (let j = 0; j < 2; j++) l(4, 12 + j * 2, width - 6, 10 + j * 2, p.cedar);
          for (let j = 6; j < width - 8; j += 9) r(j, 11, 4, 6, j % 2 ? u[2] : p.ivory);
        }
      } else if (world === 'farm') {
        for (let i = 4; i < width - 18; i += 20)
          box(b, i, 12, 16, i % 3 ? threads.brick : threads.mulberry, true);
      } else if (role === 'book') {
        for (let j = 0; j < 3; j++)
          r(7 + j * 6, 10 - j, 5, 6 + j, [p.timber, p.cedar, cloth[1]][j]);
        r(6, 15, 20, 1, p.gilt);
      } else if (role !== 'oven') {
        box(b, 6, 12, 16 + ((width / 16) % 2) * 7, cloth, true);
      }
      if (height === 80 && !courtyardShop && !estate && role !== 'service' && role !== 'sea') {
        tablet(b, role, width - 25, 34, cloth, u);
      }
    },
    o
  );
  if (role === 'oven') chimney(w, o);
  doorstep(w, o, door, cloth);
}
function cottage(w, o, door) {
  const width = o.frame[2],
    x = door ? door.x * 16 + 8 - o.x : 0;
  w.layer(
    'Timber braces of ' + o.name,
    o.x,
    o.y + 24,
    width,
    40,
    o.depth + 0.4,
    (b) => {
      const { r, l, d } = b;
      for (const dx of [3, width - 8]) {
        r(dx, 2, 5, 36, p.walnut);
        r(dx + 1, 2, 2, 36, p.cedar);
        l(dx + 2, 12, dx < 10 ? 12 : width - 14, 3, p.timber);
        d(dx + 1, 35, p.straw);
      }
      r(3, 3, width - 7, 3, p.walnut);
      r(3, 3, width - 7, 1, p.cedar);
      for (let j = 4; j < width - 6; j += 6) r(j, 0, 3, 4, p.frost);
      if (door) {
        r(x - 10, 7, 20, 5, w.primary[1]);
        r(x - 9, 6, 18, 2, p.frost);
        r(x - 8, 11, 2, 24, p.timber);
        r(x + 6, 11, 2, 24, p.timber);
        for (let j = 0; j < 3; j++) {
          r(x - 6 + j * 5, 9, 3, 1, p.straw);
          r(x - 6 + j * 5, 29, 2, 1, p.oak);
        }
        box(b, width - 23, 25, 13, w.accent, true);
      }
      for (let i = 0; i < 5; i++) {
        const dx = 5 + i * 2;
        r(dx, 35 - (i % 2), 2, 2, p.mist);
        r(dx, 34 - (i % 2), 2, 1, p.ivory);
      }
    },
    o
  );
  if (door) doorstep(w, o, door, w.accent);
}
function encampment(w, o, door) {
  const { primary: t, accent: u, layer } = w,
    width = o.frame[2];
  const dx = door ? door.x * 16 + 8 - o.x : null;
  const c = door ? u : t;
  const variant = hash(o.name + o.x + o.y) % 3;
  layer(
    'Pegged canopy of ' + o.name,
    o.x,
    o.y,
    width,
    34,
    o.depth + 0.5,
    (b) => {
      const { r, l, gem } = b;
      for (let j = 7; j < width - 8; j++) {
        const y = 7 + Math.round(2 * Math.sin((j * 2 * Math.PI) / width));
        if (j % 8 < 4) r(j, y, 1, 6, p.walnut, 0.4);
        r(j, y, 1, 1, p.straw);
        if (j % 7 === 0) r(j, y, 1, 5, c[3]);
      }
      if (door) {
        braid(b, 7, 18, width - 14, t, u);
        r(dx - 10, 20, 20, 3, p.gilt);
        for (const x of [dx - 11, dx + 9]) {
          r(x, 22, 3, 11, p.walnut);
          r(x + 1, 22, 1, 11, p.cedar);
        }
        if (variant !== 2) gem(dx, 19, 4, c[2]);
      } else {
        l(6, 19, width - 8, 19, p.oak);
        if (variant === 1) for (let i = 10; i < width - 10; i += 10) gem(i, 16, 2, t[3]);
      }
    },
    o
  );
  if (door)
    layer(
      'Wind streamer on ' + o.name,
      o.x + width - 10,
      o.y - 14,
      23,
      20,
      o.depth + 0.4,
      (b, i) => flag(b, i, u),
      o,
      6,
      4
    );
}
function banner(b, x, y, h, t, u) {
  const { r, gem, d } = b;
  r(x - 2, y, 18, 3, p.ink);
  r(x - 1, y, 16, 1, p.gilt);
  r(x + 2, y + 3, 13, h, p.shade, 0.24);
  r(x, y + 2, 14, h, t[0]);
  r(x + 1, y + 2, 12, h - 2, t[1]);
  r(x + 3, y + 3, 8, h - 5, t[2]);
  gem(x + 7, y + 12, 6, t[1]);
  gem(x + 7, y + 12, 4, p.gilt);
  gem(x + 7, y + 12, 3, u[2]);
  d(x + 7, y + 12, p.ivory);
  for (let j = 2; j < 14; j += 3) r(x + j, y + h, 1, 4, p.straw);
}
function hall(w, o, door) {
  const { primary: t, accent: u, layer, world } = w;
  const width = o.frame[2],
    height = o.frame[3];
  if (o.name === 'the observatory') {
    layer(
      'Stonework of the dome',
      o.x + 9,
      o.y + 52,
      76,
      50,
      o.depth + 0.3,
      (b) => {
        braid(b, 0, 11, 76, t, u);
        for (const x of [6, 60]) banner(b, x, 18, 26, t, u);
      },
      o
    );
    return;
  }
  if (width >= 176) {
    const centre = width / 2;
    layer(
      'Inlaid arcade',
      o.x,
      o.y + 11,
      width,
      115,
      o.depth + 0.3,
      (b) => {
        const { r, l, gem } = b;
        braid(b, 2, 13, width - 4, t, u);
        for (let x of [11, width - 25]) banner(b, x, 64, 41, u, t);
        for (const side of [-1, 1]) {
          const left = centre + side * 43;
          r(left - 4, 60, 8, 51, p.walnut);
          r(left - 3, 60, 6, 49, p.gilt);
          r(left - 1, 60, 3, 49, p.ivory);
          r(left - 6, 60, 12, 4, t[1]);
          r(left - 6, 60, 12, 1, t[4]);
          r(left - 6, 105, 12, 4, t[1]);
          l(centre, 29, centre + side * 21, 55, t[1]);
          l(centre, 31, centre + side * 20, 56, t[3]);
        }
        gem(centre, 45, 8, t[1]);
        gem(centre, 45, 6, p.straw);
        gem(centre, 45, 4, u[2]);
        gem(centre, 45, 2, p.ivory);
      },
      o
    );
  } else {
    layer(
      'High gallery of ' + o.name,
      o.x,
      o.y + 22,
      width,
      66,
      o.depth + 0.45,
      (b) => {
        const { r, d } = b;
        braid(b, 1, 0, width - 2, t, u);
        const y = height === 112 ? 43 : 14;
        if (door || world === 'palace') {
          for (let x of [5, width - 19]) banner(b, x, y, 18, t, u);
        }
        for (let x = 25; x < width - 23; x += 10) {
          r(x, y + 4, 4, 2, t[2]);
          d(x, y + 4, p.ivory);
        }
      },
      o
    );
  }
  if (door) doorstep(w, o, door, t);
}
function house(w, o) {
  const { primary: t, world, layer } = w;
  const [, , width, height] = o.frame;
  const two = width === 80 && height === 80;
  const x = two ? o.x + 10 : o.x,
    y = o.y + 2;
  const key = hash(o.name + o.x + o.y + w.place.id);
  const swatch = [t, w.accent, threads.mulberry, threads.olive][key % 4];
  const roof = two ? 44 : width;
  layer(
    'Roofline of ' + o.name,
    x,
    y,
    roof,
    28,
    o.depth + 0.2,
    (b) => {
      const { r, gem, d } = b;
      if (two) {
        r(1, 1, roof - 2, 5, swatch[1]);
        r(2, 1, roof - 4, 1, swatch[3]);
        for (let i = 7; i < roof - 3; i += 6) d(i, 3, p.gilt);
        return;
      }
      if (key % 3 === 0 || world === 'palace') braid(b, 1, 14, roof - 2, swatch, t);
      else {
        r(1, 15, roof - 2, 2, swatch[1]);
        r(1, 14, roof - 2, 1, swatch[3]);
      }
      if (key % 3 === 1) box(b, 6, 12, roof - 15, swatch, true);
      else if (key % 3 === 2) {
        r(5, 7, roof - 9, 1, p.walnut);
        for (let i = 7; i < roof - 10; i += 8) {
          r(i, 7, 6, 7, i % 3 ? p.ivory : swatch[3]);
          d(i, 7, p.timber);
        }
      } else gem(roof / 2, 10, 3, p.straw);
    },
    o
  );
}
function frontage(w, o) {
  if (o.kind !== 'building') return;
  if (/mosque|minaret|windmill|the mill|the stable|barn|gate/.test(o.name)) return;
  const [, , width, height] = o.frame;
  const door = w.place.doors.find(
    (d) => d.y * 16 === o.y + height - 16 && d.x * 16 >= o.x && d.x * 16 < o.x + width
  );
  if (height === 48) return encampment(w, o, door);
  if (w.world === 'mountain') return cottage(w, o, door);
  if (height >= 112) return hall(w, o, door);
  if (
    width === 80 &&
    height === 80 &&
    ((!door && o.name.includes('house')) ||
      /warehouse/.test(o.name) ||
      w.world === 'coast' ||
      w.world === 'palace')
  ) {
    house(w, o);
    if (door) {
      doorstep(w, o, door, w.primary);
      w.layer(
        'Entry to ' + o.name,
        o.x + 10,
        o.y + 44,
        28,
        15,
        o.depth + 0.5,
        (b) => eaves(b, 0, 0, 28, w.primary, w.accent),
        o
      );
    }
    return;
  }
  if (!door) {
    if (
      ((width === 80 && height === 80) || (width === 64 && height === 64)) &&
      o.name.includes('house')
    )
      house(w, o);
    return;
  }
  if (w.place.id === 'provision-square') return shop(w, o, door);
  shopFront(w, o, door);
}
export function street(w) {
  paving(w);
  scenery(w);
  const { layer, place, primary: t, accent: u } = w;
  for (const o of place.objects) {
    garden(w, o);
    landmark(w, o);
    frontage(w, o);
    if (o.kind === 'stall') {
      const tone = [threads.brick, threads.olive, threads.plum, threads.lagoon][hash(o.name) % 4];
      layer(
        'Market pennant',
        o.x + 1,
        o.y - 16,
        23,
        20,
        o.depth - 0.1,
        (b, i) => flag(b, i, tone),
        o,
        6,
        5
      );
    }
  }
  if (place.id === 'provision-square')
    layer('Harvest paving', 288, 239, 65, 65, -75000, (b) => rosette(b, t, u));
}
