// 64 field studies at four tiles square. A small library of shared material
// techniques keeps the edges, reflected light and engraving widths consistent.
import { paint as p, threads, workbench } from '../../art/craft/pixel.js';

const pieces = [
  ['leafTag', 'notch', 'knot', 'bark'],
  ['rule', 'cup', 'plumb', 'fern'],
  ['slip', 'collar', 'bead', 'tablet', 'gutter', 'strata'],
  ['date', 'gauge', 'tube', 'wool', 'mixer'],
  ['pane', 'sink', 'washer', 'socket', 'braid', 'street', 'shell'],
  ['tripod', 'leaf', 'disc', 'bands'],
  ['pan', 'way', 'dipper', 'grain', 'catch', 'peg', 'hive'],
  ['hood', 'stars', 'ticket', 'wheel', 'lintel'],
  ['crown', 'wind', 'slide', 'rib', 'ivy'],
  ['card', 'tap', 'coin', 'cloth', 'grid'],
  ['badge', 'screen', 'spoon', 'map', 'tally'],
  ['address', 'record', 'horizon', 'hinge', 'filter', 'dial', 'berth'],
];
const wood = [p.ink, p.walnut, p.cedar, p.oak, p.straw];
const fired = [p.walnut, p.timber, p.cedar, p.straw, p.ivory];
const steel = [p.ink, p.deep, threads.azure[2], p.mist, p.frost];
const dark = [p.ink, threads.indigo[0], threads.indigo[1], threads.indigo[2], threads.indigo[4]];
const brass = [p.walnut, p.cedar, p.oak, p.gilt, p.ivory];
const fabric = [threads.brick, threads.plum, threads.olive, threads.lagoon];
const clay = threads.brick;
const leaf = threads.olive;
const glaze = threads.lagoon;
const blue = threads.azure;

function tools(b) {
  const { r, d, l, gem, oval } = b;
  function slab(x, y, w, h, t) {
    r(x, y + 2, w, h, t[0]);
    r(x + 1, y, w - 2, h + 1, t[0]);
    r(x + 1, y + 2, w - 2, h - 1, t[1]);
    r(x + 1, y + 1, w - 2, h - 2, t[2]);
    r(x + 2, y + 1, w - 4, h - 4, t[3]);
    r(x + 2, y + 1, w - 5, 1, t[4]);
    r(x + 2, y + 1, 1, h - 5, t[4]);
  }
  function disc(x, y, w, t, h = w) {
    oval(x, y + 1, w, h, t[0]);
    oval(x, y, w, h, t[0]);
    oval(x, y, w - 1, h - 1, t[1]);
    oval(x, y - 1, w - 2, h - 2, t[2]);
    oval(x, y - 2, w - 3, h - 3, t[3]);
    r(x - 3, y - h + 1, 7, 1, t[4]);
    d(x - 5, y - h + 2, t[4]);
    d(x + 5, y - h + 2, t[4]);
  }
  function ring(x, y, w, t, h = w) {
    disc(x, y, w, t, h);
    oval(x, y - 1, w - 5, h - 5, t[1]);
    oval(x, y, w - 6, h - 6, p.ink);
  }
  function blossom(x, y, radius, c, core, n = 8) {
    for (let i = 0; i < n; i++) {
      const a = (i * Math.PI * 2) / n;
      gem(
        x + Math.round(Math.cos(a) * radius),
        y + Math.round(Math.sin(a) * radius),
        Math.round(radius * 0.32),
        c
      );
    }
    gem(x, y, Math.max(2, Math.floor(radius / 2)), core);
  }
  function rule(x, y, h, w, t) {
    slab(x, y, w, h, t);
    for (let i = 0; i < Math.floor((h - 4) / 3); i++)
      r(x + 3, y + 2 + 3 * i, i % 3 ? 3 : w - 5, 1, t[0]);
  }
  function handle(x, y, w, h, t) {
    for (let i = -2; i <= 3; i++)
      l(x + i, y, w + i, h, [t[0], t[4], t[3], t[2], t[1], t[0]][i + 2]);
  }
  function stem(x, y, t) {
    for (let i = 0; i < 5; i++) {
      const a = y - 5 * i,
        w = 10 - i * 2;
      for (const k of [-1, 1])
        for (let j = 0; j < w; j++) {
          const dx = x + j * k,
            dy = a - Math.round(j * 0.52);
          r(dx, dy, 1, j > w * 0.8 ? 2 : 4, t[1]);
          d(dx, dy, t[3]);
        }
    }
    r(x - 1, y - 21, 2, 30, t[1]);
    r(x - 1, y - 21, 1, 29, t[3]);
  }
  function fabricRoll(t) {
    slab(14, 15, 35, 32, t);
    for (let x = 15; x < 48; x += 3)
      for (let j = 0; j < 2; j++) r(x, 10 + j * 38, 2, 6, j % 2 ? t[1] : t[4]);
    for (let y of [20, 38]) {
      r(16, y - 2, 31, 7, t[1]);
      r(16, y, 31, 3, t[3]);
      for (let i = 0; i < 8; i++) gem(18 + i * 4, y + 1, 1, t[0]);
    }
    for (let x = 20; x < 49; x += 8) gem(x, 30, 4, t[1]);
    for (let x = 20; x < 49; x += 8) gem(x, 30, 2, t[4]);
  }
  return { slab, disc, ring, blossom, rule, handle, stem, fabricRoll };
}
function object(b, kind) {
  const { r, l, d, gem, oval, rand } = b;
  const { slab, disc, ring, blossom, rule, handle, stem, fabricRoll } = tools(b);
  oval(32, 47, 21, 4, p.ink, 0.38);
  switch (kind) {
    case 'leafTag':
      ring(32, 17, 9, brass);
      slab(17, 19, 30, 30, wood);
      slab(20, 21, 24, 23, brass);
      for (let x of [23, 40]) gem(x, 25, 1, p.ink);
      for (let j = 0; j < 10; j++) r(26 + j, 36 - j, 3, 4, leaf[1]);
      l(26, 39, 36, 29, leaf[3]);
      break;
    case 'notch':
    case 'gauge':
      rule(24, 11, 39, 16, kind === 'gauge' ? steel : wood);
      if (kind === 'notch') {
        slab(18, 14, 26, 12, brass);
        for (let j = 0; j < 4; j++) r(24 + j * 4, 16, 2, 6, p.ink);
      } else {
        slab(20, 28, 23, 8, steel);
        r(23, 30, 17, 2, clay[2]);
      }
      break;
    case 'knot':
    case 'braid':
      for (let j = 0; j < 3; j++) {
        ring(30 + j * 2, 37 - j * 5, 17, j === 1 ? wood : brass, 10);
        for (let x = 20; x < 44; x += 4) d(x, 27 - j * 5, p.ink);
      }
      if (kind === 'knot') {
        r(29, 14, 6, 32, p.ink);
        r(30, 14, 4, 32, p.straw);
        for (let y = 18; y < 44; y += 7) gem(32, y, 3, p.cedar);
      } else {
        handle(17, 14, 28, 27, wood);
        gem(21, 16, 6, p.gilt);
      }
      break;
    case 'bark':
    case 'strata':
    case 'horizon':
      slab(12, 18, 40, 28, kind === 'horizon' ? steel : fired);
      for (let i = 0; i < 5; i++)
        for (let j = 0; j < 32; j++) {
          const y =
            24 +
            i * 4 +
            Math.round(Math.sin(j * 0.29 + i * 0.36) * (kind === 'horizon' ? 3 : 1.65));
          if (kind === 'bark') {
            d(y + 1, 22 + Math.floor(j * 0.57), p.walnut);
            d(y + 2, 22 + Math.floor(j * 0.57), p.cedar);
          } else {
            d(j + 16, y, kind === 'strata' ? wood[1 + (i % 2)] : blue[1]);
            d(j + 16, y - 1, p.ivory);
          }
        }
      if (kind === 'horizon') oval(23, 23, 4, 3, p.gilt);
      break;
    case 'rule':
      handle(19, 44, 40, 15, wood);
      rule(16, 13, 34, 10, brass);
      rule(37, 13, 34, 10, brass);
      gem(22, 42, 3, p.ink);
      gem(41, 16, 3, p.ink);
      break;
    case 'cup':
    case 'pan':
    case 'dipper':
    case 'spoon':
      if (kind === 'dipper' || kind === 'spoon')
        handle(21, 43, 46, 12, kind === 'spoon' ? steel : wood);
      if (kind === 'cup') {
        ring(42, 31, 10, brass);
        slab(16, 21, 26, 26, wood);
        disc(29, 21, 13, fired, 7);
        oval(29, 20, 9, 4, p.walnut);
        for (let j = 0; j < 3; j++) for (let x = 20; x <= 38; x += 6) gem(x, 31 + j * 4, 1, p.ink);
      } else {
        const pan = kind === 'pan',
          x = pan ? 32 : 23,
          y = pan ? 37 : 40;
        if (pan) for (let v of [15, 49]) l(v, 36, 32, 10, p.straw);
        disc(x, y, pan ? 18 : 12, kind === 'dipper' ? wood : kind === 'spoon' ? steel : brass, 9);
        oval(x, y - 1, pan ? 13 : 8, 5, kind === 'spoon' ? p.deep : p.cedar);
        r(x - 4, y, 8, 1, p.ivory);
      }
      break;
    case 'plumb':
    case 'sink':
    case 'bead':
      if (kind === 'bead') {
        disc(32, 31, 15, glaze);
        oval(32, 26, 5, 3, p.ink);
        r(21, 23, 3, 6, p.ivory);
        r(34, 40, 5, 1, p.sky);
      } else {
        ring(32, 20, 9, kind === 'sink' ? wood : steel);
        for (let j = 0; j < 20; j++) {
          const w = 16 - Math.floor(Math.abs(j - 8) * 0.9),
            tone = kind === 'sink' ? glaze : steel;
          r(32 - w, 25 + j, 2 * w + 1, 1, tone[0]);
          if (j !== 0 && j !== 19) {
            r(33 - w, 25 + j, w * 2 - 2, 1, tone[2]);
            r(34 - w, 25 + j, 4, 1, tone[3]);
          }
        }
        r(17, 35, 30, 3, p.walnut);
        r(17, 35, 30, 1, p.gilt);
      }
      break;
    case 'fern':
    case 'leaf':
    case 'ivy':
      slab(17, 12, 30, 38, kind === 'ivy' ? glaze : fired);
      stem(32, 37, kind === 'fern' ? wood : leaf);
      if (kind === 'ivy')
        for (const x of [21, 43]) for (let j = 0; j < 4; j++) gem(x, 17 + 9 * j, 2, leaf[1]);
      break;
    case 'collar':
    case 'washer':
    case 'socket':
      ring(
        32,
        32,
        19,
        kind === 'collar' ? wood : kind === 'washer' ? brass : glaze,
        kind === 'collar' ? 13 : 18
      );
      for (const x of [16, 48]) gem(x, 31, 2, p.ivory);
      if (kind === 'collar') {
        slab(23, 40, 18, 8, brass);
        r(27, 42, 9, 2, p.walnut);
      }
      if (kind === 'socket') {
        slab(27, 11, 10, 7, steel);
        slab(27, 44, 10, 7, steel);
      }
      break;
    case 'gutter':
    case 'lintel':
    case 'rib':
      if (kind === 'rib') {
        for (let j = 0; j < 9; j++)
          handle(14 + j * 4, 43, 14 + j * 4, 22 + Math.round((j - 4) ** 2 * 0.75), wood);
        r(11, 41, 42, 4, p.walnut);
        r(11, 42, 42, 1, p.straw);
      } else {
        slab(12, 24, 40, 18, kind === 'gutter' ? fired : wood);
        for (let j = 0; j < 3; j++)
          r(13, 26 + j * 4, 38, 2, kind === 'gutter' ? glaze[j + 1] : wood[j % 2]);
        if (kind === 'gutter') {
          disc(16, 32, 9, fired);
          oval(16, 30, 6, 6, p.walnut);
          r(12, 31, 9, 3, p.sky);
        }
      }
      break;
    case 'tube':
      handle(14, 44, 46, 14, brass);
      handle(19, 48, 50, 17, wood);
      for (let j = 0; j < 4; j++) l(16, 44 + j, 48, 14 + j, brass[4 - j]);
      disc(46, 17, 9, brass);
      oval(46, 16, 6, 6, blue[2]);
      l(42, 17, 46, 13, p.ivory);
      break;
    case 'wool':
    case 'wind':
    case 'cloth':
      fabricRoll(fabric[['cloth', 'wool', 'wind'].indexOf(kind)]);
      if (kind === 'wind') rule(35, 12, 36, 10, brass);
      break;
    case 'pane':
    case 'slide':
    case 'hood':
      slab(16, 14, 32, 34, kind === 'hood' ? brass : steel);
      slab(19, 17, 26, 28, kind === 'pane' ? glaze : dark);
      for (const k of [0, 4, 12])
        for (let j = 0; j < 10; j++) r(21 + j + k, 30 - j + k, 2, 2, p.ivory);
      if (kind === 'hood') {
        for (let x of [25, 37]) r(x, 16, 3, 29, p.walnut);
        slab(13, 41, 38, 6, brass);
      }
      break;
    case 'tripod':
      for (let x = 17; x <= 47; x += 15) slab(x - 4, 27, 9, 19, dark);
      disc(32, 24, 20, dark, 9);
      oval(32, 23, 15, 5, dark[0]);
      oval(32, 24, 13, 3, dark[2]);
      break;
    case 'catch':
    case 'tap':
    case 'peg':
    case 'hinge':
      if (kind === 'hinge') {
        slab(12, 18, 18, 28, brass);
        slab(33, 18, 18, 28, brass);
        slab(28, 15, 7, 34, steel);
        for (let x of [20, 42]) for (let y of [25, 36]) gem(x, y, 2, p.ink);
      } else {
        const t = kind === 'peg' ? wood : brass;
        slab(26, 14, 12, 34, t);
        slab(17, 17, 30, 12, t);
        if (kind === 'tap') {
          disc(32, 26, 10, brass);
          oval(32, 26, 4, 4, p.ink);
          gem(32, 41, 2, p.walnut);
        }
        if (kind === 'catch') {
          handle(23, 23, 46, 39, steel);
          disc(23, 23, 7, steel);
        }
        if (kind === 'peg') r(30, 16, 4, 9, p.walnut);
      }
      break;
    case 'wheel':
    case 'dial':
    case 'shell':
    case 'grain':
    case 'mixer':
    case 'disc':
    case 'address':
    case 'badge':
    case 'coin':
      {
        const t = {
          wheel: wood,
          dial: brass,
          shell: blue,
          grain: wood,
          mixer: glaze,
          disc: dark,
          address: fired,
          badge: steel,
          coin: brass,
        }[kind];
        disc(32, 32, 19, t);
        if (kind === 'shell') {
          for (let i = -8; i <= 8; i++) l(32, 42, 32 + 1.62 * i, 19 + Math.abs(i), t[0]);
        } else if (kind === 'disc') {
          oval(32, 31, 14, 14, t[1]);
          l(21, 30, 31, 20, t[3]);
          l(24, 31, 32, 23, t[4]);
        } else if (kind === 'grain') stem(32, 36, wood);
        else {
          blossom(
            32,
            31,
            11,
            t[1],
            kind === 'mixer' ? p.blush : t[0],
            kind === 'dial' ? 12 : kind === 'address' ? 4 : 8
          );
          if (kind === 'wheel') {
            for (let k of [-1, 1]) l(19, 31 - 8 * k, 45, 31 + 8 * k, p.walnut);
          }
          if (kind === 'dial') {
            l(32, 31, 41, 16, p.ink);
            l(32, 31, 25, 30, p.ink);
          }
          if (kind === 'address') slab(22, 27, 20, 8, wood);
          if (kind === 'coin') gem(32, 31, 7, t[2]);
          gem(32, 31, 2, p.ivory);
        }
      }
      break;
    case 'crown':
      slab(24, 32, 16, 16, wood);
      disc(32, 29, 13, glaze);
      gem(32, 16, 7, p.walnut);
      gem(32, 16, 5, p.gilt);
      gem(32, 29, 4, p.ivory);
      break;
    case 'map':
    case 'filter':
    case 'screen':
    case 'grid':
    case 'stars':
    case 'bands':
    case 'card':
    case 'hive':
      {
        const t = {
          screen: blue,
          filter: wood,
          stars: dark,
          bands: glaze,
          card: fired,
          hive: brass,
          map: fired,
          grid: wood,
        }[kind];
        slab(13, 16, 38, 30, t);
        for (let j = 0; j < 4; j++) {
          if (kind === 'stars' || kind === 'card')
            for (let k = 0; k < 7; k++) if (rand(3)) r(17 + 4 * k, 19 + j * 6, 2, 2, p.ink);
          if (kind === 'hive' || kind === 'bands')
            r(16, 20 + j * 6, 32, 3, kind === 'hive' ? p.walnut : t[j]);
          if (kind === 'grid' || kind === 'screen' || kind === 'filter') {
            r(16, 20 + j * 6, 32, 1, t[1]);
            r(20 + j * 8, 18, 1, 23, t[0]);
            if (kind === 'filter')
              for (let k = 0; k < 28; k++) d(16 + rand(31), 19 + rand(22), p.walnut);
          }
          if (kind === 'map') {
            r(22 + j * 8, 17, 2, 25, t[2]);
            l(16 + j * 8, j % 2 ? 22 : 36, 24 + j * 8, j % 2 ? 36 : 22, glaze[1]);
            gem(16 + j * 8, j % 2 ? 22 : 36, 2, p.red);
          }
        }
      }
      break;
    default: {
      const t = {
        slip: fired,
        tablet: clay,
        date: steel,
        street: blue,
        way: wood,
        ticket: wood,
        record: glaze,
        tally: wood,
        berth: steel,
      }[kind];
      if (!t) throw Error('Unmarked study ' + kind);
      slab(13, 19, 38, 25, t);
      if (kind === 'way') {
        for (let i = 0; i < 7; i++) r(30 + i, 24 + i, 3, 14 - i * 2, t[0]);
        r(20, 29, 13, 4, t[0]);
      } else if (kind === 'record') {
        slab(30, 20, 20, 22, clay);
        gem(32, 30, 7, p.ink);
        gem(32, 30, 4, p.gilt);
      } else {
        for (let j = 0; j < 6; j++) r(20 + 4 * j, 28, 2, 3 + rand(6), t[0]);
        r(19, 24, 26, 1, t[1]);
        if (kind === 'tally' || kind === 'ticket') oval(17, 31, 2, 2, p.ink);
        if (kind === 'street') for (let k = 0; k < 7; k++) gem(20 + 4 * k, 39, 1, p.ivory);
        if (kind === 'date' || kind === 'berth') for (let k of [16, 47]) gem(k, 31, 1, p.ivory);
      }
    }
  }
}
export function specimen(profile) {
  const w = workbench({ id: profile.name }, 'oasis'),
    kind = pieces[profile.c][profile.id];
  w.layer('Specimen', 0, 0, 64, 64, 0, (b) => {
    const { r, d, gem } = b;
    const t = fabric[profile.c % 4];
    r(0, 0, 64, 64, p.ink);
    r(1, 1, 62, 62, t[1]);
    r(2, 2, 60, 60, t[3]);
    r(3, 3, 58, 58, t[0]);
    r(5, 5, 54, 54, p.shade);
    for (let x = 8; x < 59; x += 4) for (let y = 8; y < 59; y += 4) d(x, y, t[1]);
    for (let x of [5, 58])
      for (let y of [5, 58]) {
        gem(x, y, 3, t[0]);
        gem(x, y, 2, p.straw);
        d(x, y, p.ivory);
      }
    object(b, kind);
    const n = profile.id + 1;
    for (let i = 0; i < n; i++) gem(32 + i * 6 - (n - 1) * 3, 56, 1, p.gilt);
  });
  return w.extras[0].canvas;
}
