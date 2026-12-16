// A projection room for the survey records. The original fish icon is a
// marker on a reading glass, never a claim about the shape of each species.
import { inks } from '../../life/pixels.js';
import { stampKit, numeral } from './art.js';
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
  night,
  leaf,
  pine,
  green,
  lime,
  jade,
  sea,
  water,
  air,
  plum,
  linen,
  blush,
} = inks;
const waterColours = [
  ['#65dcca', '#31bab4', '#2496ad', '#1b748e', '#155675', '#184865', '#192f4d'],
  ['#629ccd', '#4c86b6', '#3864aa', '#354688', '#2c386b', '#202850', '#132044'],
  ['#fba068', '#e49776', '#ae8090', '#6c768f', '#476189', '#304978', '#273655'],
];
const glow = ['#b2ffdc', '#a8efff', '#ffe495'];
const accents = [jade, violet, red];
const seaGlass = ['#095c88', '#14518c', '#1a4a76'];
const soft = {
  mist: '#ddfff322',
  bubble: '#bbffe978',
  beam: '#fefff21b',
  quiet: '#1b224d47',
  inset: '#251c354c',
  sea: '#e1fbfa',
  cell: '#bdfffa4f',
  pool: '#83dcea',
  focus: '#2d7186',
  empty: '#174d62',
};
export const glassSize = [320, 224];
export const lensPos = (p) => [48 + (p % 9) * 28, 46 + Math.floor(p / 9) * 26];
export const ports = [9, 13, 17, 27, 31, 35];
export const pointOf = (u, v) => {
  const a = Math.round((u * 320 - 48) / 28),
    b = Math.round((v * 224 - 46) / 26);
  return a >= 0 && a < 9 && b >= 0 && b < 5 ? a + b * 9 : null;
};
export function glassObjects(id) {
  const part = (kind, name, x, y, w, h) => ({
    kind,
    name,
    x: x / 16,
    y: y / 16,
    w: w / 16,
    h: h / 16,
  });
  return [
    part('exhibit', ['Reed lagoon', 'Blue grotto', 'Sunset estuary'][id], 21, 29, 278, 139),
    ...ports.map((n, i) => {
      const [x, y] = lensPos(n);
      return part('reading', 'Glass ' + (i + 1), x - 16, y - 16, 32, 32);
    }),
    part('player', 'Observer', 134, 181, 16, 24),
    part('keeper', 'Projectionist', 188, 181, 16, 24),
    part('tool', 'Focus stand', 149, 180, 25, 27),
    part('bench', 'Visitors’ bench', 34, 186, 78, 19),
    part('bench', 'Visitors’ bench', 216, 186, 78, 19),
  ];
}
function backdrop(t, id, f, unlocked) {
  const { r, line, oval, dot, put } = t,
    cols = waterColours[id],
    tone = glow[id];
  for (let j = 0; j < 7; j++) {
    const y = 29 + j * 20;
    r(16, y, 288, 21, cols[j]);
    for (let i = 0; i < 23; i++) {
      r(16 + i * 13, y + 19 + ((i * 11 + j * 5) % 6), 13, 4, cols[j]);
      if (j) r(16 + i * 13, y - 1 + ((i * 11 + j * 5) % 6), 13, 1, soft.mist);
    }
  }
  if (id === 0) {
    for (let n = 0; n < 10; n++) {
      const x = 19 + n * 30,
        y = 36 + (n % 5);
      put('spring-lily', x, y - 9);
      if (n === 2 || n === 7) put('spring-cattail', x + 8, y - 10);
      for (let k = 0; k < 3; k++) {
        const s = x + 3 + k * 3;
        const offset = Math.round(Math.sin(f * 0.1 + n) * 4);
        line(s, y + 2, s + offset, y + 13 + k * 6, jade);
        line(s + offset, y + 13 + k * 6, s + offset - 3, y + 25 + k * 6, soft.mist);
      }
    }
    for (let n = 0; n < 15; n++) {
      const x = 19 + 19 * n,
        y = 158 - (n % 3) * 7;
      oval(x, y, 14 + (n % 5), 12, cols[5]);
      oval(x + 1, y - 5, 12, 7, cols[4]);
      r(x - 4, y - 10, 8, 2, sea);
      if (n % 3 === 1) put('spring-stone', x, y - 11);
    }
  } else if (id === 1) {
    for (let n = 0; n < 24; n++) {
      const x = 16 + n * 12;
      const span = 7 + ((n * 53) % 17);
      for (let j = 0; j < span; j++) {
        const h = Math.round(((span - j) * 9) / span) + 1;
        r(x - h, j + 29, 2 * h, 1, cols[4]);
        r(x + h - 3, j + 30, 2, 1, cols[2]);
      }
      if (n % 3 === 0) dot(x, 31 + span + (Math.floor(f / 3) % 7), tone);
      const h = 12 + ((n * 14) % 25);
      for (let j = 0; j < h; j++) {
        const a = Math.min(10, j);
        r(x - a, 168 - h + j, 2 * a, 1, cols[4]);
        r(x - a, 168 - h + j, a, 1, cols[5]);
        r(x - a, 168 - h + j, 1, 1, cols[2]);
      }
    }
    for (const x of [21, 90, 204, 278]) oval(x, 165, 27, 7, cols[6]);
  } else {
    oval(212, 50, 17, 17, cream);
    for (let j = 0; j < 20; j++) {
      const x = 17 + j * 15,
        h = 7 + ((j * 17) % 19);
      r(x, 69 - h, 16, h, cols[3]);
      for (let k = 0; k < 3; k++) if ((k + j) % 2 === 0) r(x + 3 + k * 4, 74 - h, 2, 5, gold);
    }
    r(15, 69, 290, 3, cols[4]);
    r(15, 72, 290, 1, cream);
    for (let j = 0; j < 60; j++) {
      const x = 196 + ((j * 71) % 36),
        y = 73 + ((j * 13) % 50);
      r(
        x + Math.round(Math.sin(j + f * 0.1) * 3),
        y,
        2 + ((j * 7) % 12),
        1,
        j % 4 === 0 ? gold : soft.bubble
      );
    }
    for (const x of [80, 241]) {
      const y = x === 80 ? 77 : 82;
      r(x, y - 29, 2, 29, ink);
      for (let j = 0; j < 22; j++) {
        const a = Math.floor(j * 0.65);
        r(x - a, y - 29 + j, a, 1, linen);
        r(x + 2, y - 25 + j, a, 1, red);
      }
      r(x - 15, y - 4, 33, 4, ink);
      r(x - 10, y, 23, 2, edge);
      r(x - 14, y + 3, 20, 1, water);
    }
    for (let j = 0; j < 11; j++) oval(23 + j * 29, 166, 25, 10 + (j % 4), cols[5]);
  }
  for (let j = 0; j < 5; j++) {
    const centre = 75 + j * 58;
    for (let y = 29; y < 168; y++) {
      const x = centre - Math.floor(y * (j % 2 ? 0.31 : 0.43));
      const left = Math.max(x, 16),
        w = Math.min(304 - left, (j % 2 ? 6 : 17) + Math.floor(y / 18));
      if (x >= 16) r(left, y, w, 1, soft.beam);
    }
  }
  for (let j = 0; j < 160; j++) {
    const y = 36 + ((j * 47) % 125),
      x = 24 + ((j * 127 + Math.floor(f / 2)) % 267);
    r(x, y, (j % 7) + 1, 1, j % 4 === 0 ? soft.bubble : soft.mist);
  }
  for (let j = 0; j < 47; j++) {
    const x = Math.round(30 + ((j * 37) % 260) + Math.sin(f / 6 + j * 3) * 3),
      y = 159 - ((j * 19 + f) % 117);
    if (j % 3) dot(x, y, tone);
    else {
      oval(x, y, 2, 2, soft.bubble);
      oval(x, y + 1, 1, 1, cols[Math.floor((y - 29) / 20)]);
      dot(x + 1, y - 1, glint);
    }
  }
  for (let j = 0; j < 15 + unlocked * 2; j++) {
    const x = 24 + ((j * 97) % 267),
      h = 13 + ((j * 47) % 25);
    for (let i = 0; i < 3; i++) {
      const stem = i === 1 ? lime : green;
      let prev = x;
      for (let n = 0; n < h - i * 4; n++) {
        const u = Math.round(x + (i - 1) * n * 0.3 + Math.sin(n * 0.22 + j + f * 0.1) * 2);
        line(prev, 165 - n, u, 164 - n, pine);
        r(u + 1, 164 - n, 1, 1, stem);
        if (n % 7 === 0) {
          const a = n % 2 === 0 ? -1 : 1;
          line(u, 165 - n, u + 5 * a, 161 - n, pine);
          line(u + a, 165 - n, u + 5 * a, 162 - n, i === 1 ? leaf : jade);
        }
        prev = u;
      }
      if (j % 5 === 0 && unlocked > 0) t.gem(prev, 166 - h + 4 * i, i % 2 ? blush : gold);
    }
  }
}
function trim(t, id, unlocked) {
  const { box, r, oval, line, tile, gem, aureole } = t,
    c = accents[id];
  box(0, 0, 320, 8, oak);
  r(0, 8, 320, 13, edge);
  box(17, 4, 286, 18, ochre);
  tile(20, 6, 280, 12, 5, c, gold);
  box(6, 20, 308, 10, oak);
  r(10, 26, 300, 2, gold);
  for (let j = 0; j < 6; j++) {
    const x = 40 + j * 48;
    oval(x, 13, 10, 10, ink);
    oval(x, 13, 8, 8, edge);
    oval(x, 13, 6, 6, j < unlocked ? gold : c);
    gem(x, 13, j < unlocked ? glint : cream);
  }
  for (const x of [2, 298]) {
    box(x, 17, 20, 160, edge);
    box(x + 2, 32, 16, 129, oak);
    r(x + 5, 33, 2, 127, sand);
    r(x + 10, 32, 2, 129, edge);
    for (const y of [27, 155]) {
      box(x - 1, y, 22, 6, ochre);
      r(x, y + 3, 20, 1, cream);
    }
    for (const y of [46, 112]) {
      line(x + 9, y - 15, x + 9, y, ink);
      box(x + 2, y, 16, 20, edge);
      box(x + 4, y + 3, 12, 14, gold);
      r(x + 9, y + 4, 2, 12, glint);
      r(x + 4, y + 10, 12, 1, rust);
      aureole(x + 10, y + 9, 14, gold);
    }
  }
  box(0, 167, 320, 11, oak);
  r(0, 169, 320, 2, gold);
  r(0, 176, 320, 4, ink);
  for (let j = 0; j < 6; j++) box(28 + j * 48, 172, 24, 4, c);
}
function hall(t, id, view) {
  const { r, dot, box, person, put, tile, oval, gem, line } = t,
    c = accents[id];
  for (let y = 179; y < 225; y += 9) {
    for (let x = y % 2 ? -11 : 0; x < 320; x += 26) {
      r(x, y, 25, 8, oak);
      r(x, y, 25, 1, ochre);
      dot(x + 2, y + 3, sand);
      dot(x + 23, y + 3, edge);
    }
  }
  box(118, 179, 94, 45, c);
  for (const x of [121, 199]) tile(x, 181, 10, 42, 3, c, gold);
  for (const x of [34, 216]) {
    for (const at of [x + 7, x + 65]) box(at, 191, 6, 17, edge);
    box(x, 189, 78, 12, oak);
    r(x + 2, 194, 74, 2, sand);
    r(x + 2, 198, 74, 2, edge);
    box(x, 184, 78, 8, c);
    if (view.unlocked > 1) {
      person(x + 17, 185, id * 7 + 17 + (x === 34 ? 0 : 21), 'up');
      if (view.unlocked > 3) person(x + 43, 185, id * 7 + 19 + (x === 34 ? 0 : 21), 'up');
    }
  }
  for (const x of [3, 298]) {
    box(x, 192, 18, 14, rust);
    box(x - 2, 188, 22, 7, sand);
    put('flowers', x + 1, 175, 32, id * 16, 16, 16);
    gem(x + 8, 199, gold);
  }
  person(134, 189, view.row ?? 0, 'up', 0, view.fit);
  person(188, 189, id * 7 + 13, 'left');
  box(149, 184, 25, 18, edge);
  for (const x of [150, 168]) box(x, 199, 5, 9, oak);
  box(146, 181, 31, 10, ochre);
  r(149, 187, 24, 2, edge);
  oval(161, 182, 8, 7, ink);
  oval(161, 182, 6, 5, sea);
  r(157, 179, 5, 2, air);
  line(157, 184, 160, 184, cream);
  if (view.unlocked > 0) for (let j = 0; j < view.unlocked; j++) gem(150 + j * 4, 195, gold);
}
function badge(t, x, y, id, item, i, active, f, solved) {
  const { r, box, oval, put, gem } = t;
  if (!item && !active) {
    oval(x, y, 5, 5, soft.quiet);
    oval(x, y, 3, 3, soft.cell);
    return;
  }
  const radius = item ? 14 + Math.min(5, Math.floor((item.best || 0) / 20)) : 13;
  oval(x, y, radius, radius, active ? gold : soft.bubble);
  oval(x, y, radius - 2, radius - 2, seaGlass[id]);
  oval(x, y - 1, radius - 4, radius - 5, soft.pool);
  r(x - 7, y - 9, 7, 1, glint);
  r(x - 8, y - 8, 4, 1, glint);
  if (item) put('spring-fish', x - 11 + Math.round(Math.sin(f / 4 + i) * 3), y - 6);
  else gem(x, y, gold);
  box(x - 6, y + 8, 12, 15, active ? gold : night);
  numeral(t, x - 3, y + 10, i + 1, active ? night : glint);
  if (solved) gem(x + 12, y - 11, gold);
}
function rail(t, board, items, active) {
  const { r, dot, line, box, gem } = t;
  for (let n = 0; n < 45; n++) {
    const [x, y] = lensPos(n);
    if (n % 9 !== 8) r(x, y, 28, 1, soft.cell);
    if (n < 36) r(x, y, 1, 26, soft.cell);
    if (board.closed?.includes(n)) {
      box(x - 9, y - 9, 18, 18, edge);
      r(x - 7, y - 7, 14, 14, oak);
      line(x - 6, y - 6, x + 6, y + 6, cream);
      line(x + 6, y - 6, x - 6, y + 6, sand);
      continue;
    }
    if (board.shots?.includes(n)) {
      box(x - 7, y - 7, 15, 15, jade);
      gem(x, y, gold);
      gem(x + 1, y - 1, cream);
    } else if (board.currents?.[n]) {
      const [dx, dy] = board.currents[n];
      box(x - 8, y - 8, 17, 17, plum);
      line(x - dx * 5, y - dy * 5, x + dx * 5, y + dy * 5, glint);
      for (const t of [-1, 1]) line(x + dx * 5, y + dy * 5, x + dy * t * 5, y + dx * t * 5, gold);
    } else if (n !== ports[active]) dot(x, y, cream);
    if (board.route?.includes(n)) box(x - 2, y - 2, 5, 5, gold);
  }
  if (items[active]) {
    const [x, y] = lensPos(ports[active]);
    box(x - 11, y - 11, 23, 23, gold);
    r(x - 9, y - 9, 19, 19, soft.pool);
    t.put('spring-fish', x - 11, y - 5);
  }
  const [x, y] = lensPos(board.position);
  for (const sx of [-1, 1])
    for (const sy of [-1, 1]) {
      r(x + (sx > 0 ? 6 : -13), y + 12 * sy - 1, 8, 4, ink);
      r(x + 12 * sx - 1, y + (sy > 0 ? 6 : -13), 4, 8, ink);
      r(x + (sx > 0 ? 6 : -12), y + 12 * sy, 7, 2, glint);
      r(x + 12 * sx, y + (sy > 0 ? 6 : -12), 2, 7, glint);
    }
}
export function paintGlass(g, art, view, f = 0) {
  g.imageSmoothingEnabled = false;
  const t = stampKit(g, art),
    id = view.id;
  t.r(0, 0, 320, 224, ink);
  backdrop(t, id, f, view.unlocked);
  trim(t, id, view.unlocked);
  hall(t, id, view);
  if (view.board) rail(t, view.board, view.items, view.active);
  else
    ports.forEach((p, i) =>
      badge(t, ...lensPos(p), id, view.items[i], i, view.active === i, f, view.items[i]?.seen)
    );
}
