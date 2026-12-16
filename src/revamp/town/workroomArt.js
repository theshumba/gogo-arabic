import { draw as tailor } from '../character/tailor.js';
import { tools, inks, ornament, swatch } from '../life/pixels.js';
import { xy } from './lane.js';
import { neighbours } from './town.js';
import { roomFor, arrival } from './roomGrid.js';

const {
  ink,
  night,
  grey,
  edge,
  oak,
  dark,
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
  jade,
  sea,
  water,
  air,
  light,
  blush,
  plum,
  shade,
  deepShade,
  ray,
} = inks;
const seasons = [blush, water, gold, air];
const wallTones = [sand, limestone, linen, cream];
const supplies = {
  Baker: ['Loaf', 'Honey jar', 'Date plate'],
  Weaver: ['Scroll', 'Scroll', 'Book'],
  Gardener: ['Leaf pot', 'Cut roses', 'Water jug'],
  Courier: ['Scroll', 'Letter', 'Ink pot'],
  Bookbinder: ['Book', 'Ink pot', 'Scroll'],
  Potter: ['Blue vase', 'Water jug', 'Glass flask'],
  Beekeeper: ['Honey jar', 'Honey jar', 'Blossom'],
  Carpenter: ['Pebble tray', 'Book', 'Scroll'],
  'Tea seller': ['Teapot', 'Teacup', 'Date plate'],
  Dyer: ['Cut roses', 'Blue vase', 'Glass flask'],
};
const colours = [rust, jade, plum, sea, leaf, red, oak, blush];
const actorDir = ['down', 'left', 'right', 'up'];

function actor(g, t, atlas, x, y, dir, row, step = 0, fit, frame = 0) {
  t.oval(x + 8, y + 13, 8, 3, deepShade);
  if (fit) tailor(g, fit, x, y - 8, dir, step, step ? 'walk' : 'idle', Math.floor(frame / 6) % 4);
  else
    g.drawImage(atlas, 16 * (4 * actorDir.indexOf(dir) + step), 24 * row, 16, 24, x, y - 8, 16, 24);
}
function shell(t, room, tone, trim, s, frame) {
  const { r, box, gem, line, oval, tile, dot } = t;
  const wall = wallTones[room.plan];
  r(0, 0, 320, 192, night);
  box(1, 1, 318, 188, edge);
  r(5, 6, 310, 177, oak);
  for (let i = 0; i < 15; i++) {
    const y = 54 + i * 9;
    r(6, y, 308, 9, edge);
    r(6, y, 308, 8, ochre);
    for (let x = (-i % 2) * 19; x < 314; x += 38) {
      const start = Math.max(6, x),
        end = Math.min(314, x + 37);
      r(start, y, end - start, 8, (x + i) % 3 ? sand : ochre);
      r(start, y + 1, end - start - 2, 1, ray);
      r(start + 1, y + 5, Math.min(end - start - 2, 14 + ((x + 20) % 7)), 1, shade);
      if (end - start > 20) r(end - 12, y + 3, 8, 1, shade);
      if (end < 314) r(end, y, 1, 8, oak);
    }
  }
  r(6, 12, 308, 42, wall);
  for (let i = 0; i < 19; i++) {
    const x = 8 + i * 16;
    r(x, 14, 1, 31, shade);
    gem(x + 8, 27, shade);
    gem(x + 8, 35, shade);
    box(x, 43, 17, 12, oak);
    r(x + 4, 46, 9, 4, ochre);
  }
  box(4, 4, 312, 10, edge);
  tile(8, 6, 304, 8, 5, tone, cream);
  for (const x of [5, 307]) {
    box(x, 5, 8, 177, edge);
    r(x + 2, 11, 2, 163, ochre);
    for (const y of [7, 48, 168]) box(x - 2, y, 12, 10, oak);
    r(x === 5 ? 13 : 300, 56, 7, 126, shade);
  }
  r(12, 55, 296, 4, deepShade);
  const dusk = s.period === 2;
  for (const x of [142, 155, 168]) {
    oval(x + 5, 24, 7, 8, ink);
    box(x - 2, 23, 15, 25, ink);
    oval(x + 5, 24, 5, 6, dusk ? night : sea);
    r(x, 24, 11, 22, dusk ? night : air);
    if (dusk) {
      gem(x + 4, 27, light);
      dot(x + 9, 23, glint);
    } else {
      r(x + 2, 24, 2, 11, glint);
      r(x + 1, 36, 9, 9, water);
    }
    r(x, 32, 11, 2, oak);
    r(x + 5, 20, 1, 26, edge);
  }
  for (const x of [132, 180]) {
    box(x, 13, 9, 38, tone);
    r(x + 2, 16, 2, 31, ray);
    box(x - 1, 35, 11, 5, gold);
  }
  box(129, 14, 62, 3, oak);
  box(135, 46, 50, 5, oak);
  if (!dusk)
    for (let i = 0; i < 41; i++) {
      const x = 140 + Math.floor(i * 0.3);
      r(x, 54 + i, 39, 1, ray);
      r(x + 11, 54 + i, 3, 1, shade);
      r(x + 25, 54 + i, 3, 1, shade);
    }
  const rug = room.reverse ? 156 : 164;
  const l = rug - 58;
  for (let i = 0; i < 11; i++) {
    r(l - 4, 84 + 6 * i, 5, 3, cream);
    r(l + 116, 84 + 6 * i, 4, 3, cream);
  }
  box(l, 80, 116, 69, tone);
  tile(l + 2, 82, 112, 64, (room.plan + 4) % 7, tone, trim);
  r(l + 9, 89, 98, 50, ink);
  r(l + 10, 90, 96, 48, cream);
  r(l + 12, 92, 92, 44, tone);
  for (let row = -18; row <= 18; row++) {
    const w = 2 * (18 - Math.abs(row));
    r(rug - w, 114 + row, 2 * w + 1, 1, trim);
    if (w > 4) r(rug - w + 4, 114 + row, 2 * w - 7, 1, tone);
    if (w > 13) r(rug - w + 13, 114 + row, 2 * w - 25, 1, shade);
  }
  for (const dx of [-37, -29, 29, 37])
    for (const dy of [-13, 0, 13]) gem(rug + dx, 114 + dy, cream);
  for (let i = 0; i < 3; i++) {
    r(rug - 4, 110 + i * 4, 9, 1, trim);
    r(rug - 4 + i * 4, 110, 1, 9, trim);
  }
  box(137, 177, 46, 13, edge);
  r(140, 179, 40, 13, oak);
  r(140, 181, 40, 2, sand);
  r(140, 188, 40, 2, ochre);
  for (const d of [-1, 1]) line(160, 185, 160 + d * 4, 181, gold);
  if (s.day % 28 === room.host.birthday || room.history?.choice != null) {
    for (let i = 0; i < 15; i++) {
      const x = 77 + 11 * i,
        y = 8 + Math.round(7 * Math.sin((Math.PI * i) / 14));
      r(x, y, 11, 1, edge);
      for (let d = 0; d < 4; d++) r(x + d, y + d + 1, 8 - 2 * d, 1, i % 2 ? trim : gold);
    }
  }
  if (s.period === 2) {
    r(6, 12, 308, 170, deepShade);
    for (const x of [72, 248]) t.aureole(x, 36, 30, gold);
  }
  for (const x of [72, 248]) {
    const y = 18 + (frame % 18 < 9 ? 0 : 1);
    r(x, 5, 1, 15, ink);
    box(x - 4, y, 9, 13, edge);
    box(x - 3, y + 2, 7, 8, gold);
    r(x - 1, y + 4, 2, 5, glint);
    gem(x, y + 12, ink);
    if (dusk) t.aureole(x, y + 6, 15);
  }
}
function cabinet(t, x, y, room, type, tone) {
  const { box, r, dot, gem, shadow } = t;
  const book = type === 'book';
  shadow(x, y - 2, 46, 5);
  box(x + 2, y - 45, 44, 45, edge);
  box(x, y - 46, 48, 5, ochre);
  for (let j = 0; j < 3; j++) {
    const yy = y - 40 + 13 * j;
    box(x + 4, yy, 40, 12, dark);
    if (book && j !== 1) {
      for (let i = 0; i < 8; i++) {
        const h = 6 + ((i + room.host.id + j) % 4);
        r(x + 6 + 4 * i, yy + 11 - h, 3, h, colours[(i + j + room.host.lane) % 8]);
        r(x + 6 + 4 * i, yy + 13 - h, 3, 1, cream);
        dot(x + 7 + 4 * i, yy + 9, gold);
      }
    } else if (j === 2 || book) {
      for (let i = 0; i < 3; i++) {
        box(x + 6 + i * 12, yy + 2, 11, 10, i % 2 ? tone : ochre);
        gem(x + 11 + i * 12, yy + 6, cream);
      }
    } else {
      for (let i = 0; i < 3; i++)
        ornament(
          t,
          supplies[room.host.job][(i + j) % 3],
          x + 11 + i * 12,
          yy + 10,
          colours[(room.host.id + i + j) % 8]
        );
    }
    r(x + 5, yy + 11, 38, 1, sand);
  }
}
function profession(t, x, y, room, tone, frame) {
  const { box, r, oval, line, dot, sprig, gem, shadow, tile } = t;
  shadow(x, y - 2, 47, 5);
  const job = room.host.job;
  const finished = Number.isInteger(room.history.choice);
  const phase = Math.floor(frame / 3) % 4;
  box(x + 2, y - 15, 44, 15, oak);
  for (let i = 0; i < 3; i++) {
    box(x + 4 + i * 14, y - 11, 12, 9, tone);
    r(x + 8 + i * 14, y - 8, 4, 1, gold);
  }
  box(x, y - 17, 48, 6, ochre);
  if (job === 'Baker' || job === 'Potter' || job === 'Tea seller') {
    const oven = job === 'Baker',
      stove = job === 'Tea seller';
    const stone = oven ? rust : stove ? jade : ochre;
    const top = stove ? y - 26 : y - 42;
    if (!stove) {
      box(x + 5, top - 4, 12, 12, stone);
      box(x + 3, top - 6, 16, 4, edge);
      box(x + 28, top - 4, 17, 12, stone);
    }
    box(x + 2, top, 44, y - top - 1, stone);
    for (let j = top + 4; j < y - 3; j += 5) {
      r(x + 3, j, 42, 1, shade);
      for (let i = x + 5 + (j % 2) * 4; i < x + 42; i += 8) r(i, j - 4, 1, 4, shade);
    }
    if (!stove) {
      box(x + 4, top + 1, 40, 6, oak);
      tile(x + 5, top + 2, 38, 5, 0, tone, cream);
      oval(x + 24, y - 23, 15, 10, ink);
      r(x + 9, y - 23, 31, 8, ink);
      oval(x + 24, y - 22, 13, 8, dark);
      for (let i = -1; i <= 1; i++)
        ornament(t, oven ? 'Loaf' : 'Blue vase', x + 24 + 8 * i, y - 17, tone);
    } else {
      box(x, top - 2, 48, 5, grey);
      for (let j = 0; j < 2; j++) {
        const u = x + 12 + j * 22;
        oval(u, top - 7, 7, 6, ink);
        oval(u, top - 7, 6, 5, j ? tone : ochre);
        r(u - 5, top - 7, 11, 2, gold);
        box(u - 4, top - 14, 9, 4, oak);
        gem(u, top - 15, gold);
        line(u - 5, top - 6, u - 9, top - 11, ink);
        line(u - 4, top - 6, u - 8, top - 11, cream);
        r(u + 6, top - 9, 3, 1, ink);
        r(u + 8, top - 9, 1, 5, ink);
        r(u + 6, top - 5, 3, 1, ink);
        for (let i = 0; i < 3; i++) dot(u - 9 + ((phase + i) % 2), top - 13 - i * 2, glint);
      }
    }
    box(x + 8, y - 14, 32, 12, night);
    for (let i = 0; i < 6; i++) {
      const u = x + 10 + i * 5,
        h = 3 + ((phase + i * 5) % 5);
      r(u, y - 4 - h, 4, h, rust);
      r(u + 1, y - 3 - h, 2, h - 1, gold);
      dot(u + 2, y - 5, light);
    }
    r(x + 8, y - 5, 32, 2, ink);
  } else if (job === 'Weaver' || job === 'Dyer') {
    for (const i of [3, 39]) box(x + i, y - 43, 6, 31, oak);
    box(x + 1, y - 43, 46, 6, ochre);
    if (job === 'Weaver') {
      for (let i = 0; i < 13; i++) r(x + 11 + i * 2, y - 37, 1, 20, i % 2 ? cream : gold);
      tile(x + 10, y - 27, 28, 14, room.plan, tone, cream);
      box(x + 5, y - 32, 37, 4, edge);
      box(x + 10 + phase * 4, y - 33, 12, 5, sand);
    } else
      for (let i = 0; i < 4; i++) {
        const u = x + 7 + i * 9;
        box(u, y - 41, 9, 23 + i * 2, colours[(room.host.id + i) % 8]);
        r(u + 2, y - 39, 2, 18, ray);
        r(u + 1, y - 23 + i * 2, 7, 2, cream);
      }
  } else if (job === 'Gardener') {
    box(x + 2, y - 38, 44, 21, jade);
    for (let i = 0; i < 4; i++) {
      const col = x + 4 + 10 * i;
      r(col, y - 36, 9, 17, water);
      line(col, y - 39, col + 9, y - 45, edge);
      line(col + 9, y - 45, col + 13, y - 39, edge);
      sprig(col + 4, y - 18, 8 + (i % 2) * 3);
      r(col + 1, y - 34, 2, 11, ray);
      gem(col + 4, y - 26 - (i % 2) * 4, i % 2 ? blush : gold);
    }
    box(x + 2, y - 41, 44, 5, sea);
  } else if (job === 'Bookbinder' || job === 'Carpenter') {
    for (const u of [4, 38]) box(x + u, y - 41, 6, 25, edge);
    box(x + 1, y - 43, 46, 6, oak);
    if (job === 'Bookbinder') {
      box(x + 21, y - 47, 6, 24, grey);
      for (let i = 0; i < 5; i++) line(x + 22, y - 44 + i * 4, x + 25, y - 46 + i * 4, cream);
      box(x + 12, y - 48, 24, 4, oak);
      box(x + 9, y - 29, 30, 5, oak);
      for (let i = 0; i < 2; i++) {
        box(x + 12, y - 25 + i * 4, 24, 4, tone);
        r(x + 14, y - 24 + i * 4, 21, 1, glint);
      }
    } else
      for (let j = 0; j < 3; j++) {
        box(x + j * 2, y - 36 + j * 7, 44, 6, j % 2 ? ochre : sand);
        r(x + 4, y - 34 + j * 7, 19, 1, oak);
        dot(x + 33, y - 33 + j * 7, oak);
      }
  } else {
    box(x + 2, y - 42, 44, 26, oak);
    for (let j = 0; j < 2; j++)
      for (let i = 0; i < 4; i++) {
        const u = x + 4 + i * 10,
          v = y - 40 + j * 12;
        box(u, v, 10, 11, dark);
        ornament(t, job === 'Courier' ? 'Letter' : 'Honey jar', u + 5, v + 10, tone);
        if (job === 'Courier') r(u + 2, v + 2, 6, 1, gold);
      }
    if (job === 'Beekeeper') tile(x + 4, y - 43, 40, 5, 0, gold, oak);
  }
  if (finished) gem(x + 24, y - 5, gold);
}
function furniture(t, room, node, tone, trim, frame, s) {
  const { r, box, gem, sprig, line, shadow, oval, tile } = t;
  const x = node.x * 16,
    y = node.y * 16 + 15;
  const p = room.history;
  const pretty = room.craft[4];
  switch (node.key) {
    case 'stock':
    case 'book':
      cabinet(t, x, y, room, node.key, tone);
      break;
    case 'craft':
      profession(t, x, y, room, tone, frame);
      break;
    case 'window':
      box(x, y - 9, 32, 9, oak);
      r(x + 2, y - 8, 28, 2, tone);
      for (let j = 0; j < 5; j++) {
        const u = x + 5 + 5 * j;
        sprig(u, y - 8, 5 + (j % 2));
        gem(u + 1, y - 14 - (j % 2) * 2, j % 2 ? trim : glint);
      }
      break;
    case 'post':
      box(x + 10, y - 47, 27, 14, edge);
      r(x + 12, y - 44, 23, 9, cream);
      r(x + 12, y - 44, 23, 3, tone);
      for (let d = 0; d < 7; d++)
        r(x + 13 + d * 3, y - 39, 2, 3, s.day % 7 === d ? red : s.day % 7 > d ? jade : limestone);
      for (const u of [x + 14, x + 31]) box(u, y - 49, 3, 4, gold);
      shadow(x, y - 1, 44);
      box(x + 2, y - 22, 43, 22, edge);
      for (let j = 0; j < 2; j++) {
        box(x + 5 + j * 19, y - 13, 18, 11, ochre);
        gem(x + 14 + j * 19, y - 8, gold);
      }
      box(x, y - 22, 47, 9, sand);
      ornament(t, 'Ink pot', x + 10, y - 17);
      ornament(t, 'Letter', x + 21, y - 17);
      ornament(t, 'Scroll', x + 33, y - 17);
      break;
    case 'bench':
    case 'table':
    case 'shelf': {
      const work = node.key === 'bench',
        tea = node.key === 'table';
      shadow(x + 1, y - 1, 45, 4);
      for (const i of [5, 37]) box(x + i, y - 11, 6, 12, oak);
      box(x + 3, y - 13, 42, 10, oak);
      box(x + 1, y - 20, 46, 14, sand);
      r(x + 4, y - 17, 40, 8, shade);
      if (!work) {
        tile(x + 17, y - 19, 14, 15, room.plan, tone, cream);
        r(x + 17, y - 6, 14, 2, shade);
      }
      if (tea) {
        const items = ['Teacup', 'Teapot', 'Date plate', 'Teacup'];
        for (let i = 0; i < (p.served === s.day ? 4 : 3); i++)
          ornament(t, items[i], x + 9 + i * 10, y - 12, tone);
      } else if (work) {
        if (room.host.job === 'Potter') {
          oval(x + 22, y - 14, 14, 5, ink);
          oval(x + 22, y - 15, 13, 4, limestone);
          ornament(t, 'Blue vase', x + 22, y - 15);
        } else if (room.host.job === 'Dyer') {
          for (let i = 0; i < 3; i++) {
            oval(x + 10 + i * 13, y - 14, 6, 4, ink);
            oval(x + 10 + i * 13, y - 15, 5, 3, colours[(i + room.host.lane) % 8]);
            r(x + 8 + i * 13, y - 16, 3, 1, cream);
          }
        } else
          for (let i = 0; i < 3; i++)
            ornament(t, supplies[room.host.job][i], x + 11 + i * 12, y - 12, tone);
      } else {
        ornament(t, 'Lantern', x + 9, y - 12, tone, s.period === 2);
        if (!Number.isInteger(p.choice)) ornament(t, 'Book', x + 35, y - 12, tone);
        if (Number.isInteger(p.choice)) {
          ornament(t, pretty, x + 24, y - 12, tone);
          ornament(t, p.choice ? 'Letter' : 'Blossom', x + 36, y - 12, trim);
        }
      }
      break;
    }
    case 'lamp': {
      shadow(x, y - 1, 15);
      box(x + 3, y - 10, 10, 10, oak);
      box(x + 1, y - 14, 14, 6, ochre);
      box(x + 4, y - 26, 8, 13, edge);
      r(x + 6, y - 23, 4, 7, gold);
      r(x + 7, y - 22, 2, 5, glint);
      gem(x + 8, y - 27, ink);
      t.aureole(x + 8, y - 21, s.period === 2 ? 17 : 9);
      break;
    }
    case 'plant': {
      shadow(x, y - 1, 15);
      box(x + 2, y - 11, 12, 11, oak);
      box(x + 1, y - 13, 14, 5, rust);
      sprig(x + 7, y - 13, 13);
      gem(x + 5, y - 24, trim);
      gem(x + 10, y - 21, cream);
      break;
    }
    case 'seat':
      shadow(x, y, 47);
      box(x, y - 23, 48, 22, edge);
      tile(x + 2, y - 21, 44, 11, 3, tone, trim);
      for (let j = 0; j < 3; j++) box(x + 2 + 15 * j, y - 14, 14, 10, j === 1 ? cream : tone);
      for (let j = 0; j < 2; j++) line(x + 7 + j * 29, y - 20, x + 7 + j * 29, y - 17, glint);
      break;
  }
}
export function drawWorkroom(
  g,
  atlas,
  s,
  {
    room = roomFor(s),
    pos = arrival,
    from = pos,
    dir = 'up',
    progress = 1,
    row = 0,
    fit,
    selected,
    frame = 0,
    route = [],
  } = {}
) {
  const t = tools(g),
    { r, gem } = t;
  const tone = swatch((room.host.lane + room.host.id * 2) % 19),
    trim = seasons[room.season];
  g.imageSmoothingEnabled = false;
  shell(t, room, tone, trim, s, frame);
  const [sx, sy] = xy(from),
    [tx, ty] = xy(pos);
  const ex = Math.round((sx + (tx - sx) * progress) * 16),
    ey = Math.round((sy + (ty - sy) * progress) * 16);
  const step = progress < 1 ? [1, 2, 3, 0][Math.floor(progress * 4)] : 0;
  for (const p of route) {
    const [x, y] = xy(p);
    gem(x * 16 + 8, y * 16 + 10, glint);
  }
  const cast = [...room.nodes, { key: 'hero', x: ex / 16, y: ey / 16 }].sort(
    (a, b) => a.y - b.y || a.x - b.x
  );
  for (const node of cast) {
    const { key, x, y } = node;
    if (key === 'hero') actor(g, t, atlas, ex, ey, dir, row, step, fit, frame);
    else if (key === 'host' || key === 'guest') {
      const person = key === 'host' ? room.host : neighbours[room.caller];
      const facing =
        Math.abs(tx - x) + Math.abs(ty - y) === 1
          ? tx < x
            ? 'left'
            : tx > x
              ? 'right'
              : ty < y
                ? 'up'
                : 'down'
          : Math.floor((frame + person.id) / 25) % 3 === 1
            ? x < 10
              ? 'right'
              : 'left'
            : 'down';
      actor(g, t, atlas, x * 16, y * 16, facing, person.row);
    } else furniture(t, room, node, tone, trim, frame, s);
  }
  function pointer(x, y, c) {
    for (let i = 0; i < 5; i++) r(x - 4 + i, y + i, 9 - 2 * i, 1, ink);
    for (let i = 0; i < 3; i++) r(x - 2 + i, y + i + 1, 5 - 2 * i, 1, c);
  }
  pointer(ex + 8, ey - 15, glint);
  const node = room.byKey[selected];
  if (node)
    pointer(node.x * 16 + 8 * node.w, Math.max(0, 16 * (1 + node.y - node.drawHeight) - 6), gold);
}
