// Distant cliffs, lanterns and the two banks stay on a one-pixel grid.
// A painted route is a plan. The party walks it only on a keeper's return.
import { draw as dress } from '../../character/tailor.js';
import { studio } from '../../art/folio/paper.js';
import { chisels } from '../../art/folio/tools.js';
import { wildSprites, spriteSize } from '../trailArt.js';
import { frame, home, at, pier, crossing } from './spans.js';

const skies = ['farm', 'palace', 'oasis', 'coast', 'mountain', 'camp'];
const foot = {
  duck: 22,
  horse: 29,
  sheep: 22,
  cow: 25,
  chicken: 22,
  frog: 19,
  goose: 22,
  swan: 22,
  mouse: 19,
  capybara: 24,
  camel: 29,
  vulture: 33,
};
const edges = [
  ['forest', 'cedar', 'leaf', 'pear', 'lime'],
  ['deep', 'burnt', 'clay', 'peach', 'sand'],
  ['earth', 'clay', 'peach', 'sand', 'chalk'],
  ['bank', 'pine', 'cedar', 'leaf', 'lime'],
  ['steep', 'rock', 'far', 'smoke', 'chalk'],
  ['night', 'earth', 'clay', 'peach', 'chalk'],
];
const upper = [
  [
    [0, 17],
    [14, 6],
    [41, 27],
    [82, 12],
    [115, 25],
    [150, 17],
    [198, 28],
    [224, 10],
    [240, 13],
  ],
  [
    [0, 10],
    [28, 18],
    [49, 22],
    [86, 33],
    [115, 26],
    [151, 28],
    [180, 19],
    [230, 10],
    [240, 16],
  ],
  [
    [0, 30],
    [46, 14],
    [58, 12],
    [110, 28],
    [152, 11],
    [166, 9],
    [190, 25],
    [217, 29],
    [240, 22],
  ],
  [
    [0, 12],
    [44, 22],
    [56, 31],
    [99, 36],
    [170, 31],
    [202, 18],
    [215, 21],
    [240, 9],
  ],
  [
    [0, 27],
    [28, 9],
    [39, 15],
    [74, 1],
    [93, 18],
    [104, 12],
    [155, 34],
    [183, 25],
    [211, 5],
    [240, 23],
  ],
  [
    [0, 23],
    [25, 19],
    [51, 23],
    [86, 15],
    [112, 20],
    [150, 29],
    [196, 14],
    [222, 20],
    [240, 10],
  ],
];
function vessel(g, x, y, right, sail) {
  const { polygon, line, r, row, dot } = g;
  const f = (pts) => pts.map(([a, b]) => [x + (right ? 1 : -1) * a, y + b]);
  row(x - 14, y + 1, 30, 'bank');
  polygon(
    f([
      [-14, -7],
      [9, -6],
      [16, -10],
      [11, -2],
      [7, 0],
      [-9, 0],
    ]),
    'ink'
  );
  polygon(
    f([
      [-12, -6],
      [9, -5],
      [13, -7],
      [9, -2],
      [-9, -2],
    ]),
    'earth'
  );
  row(x - 11, y - 5, 22, 'clay');
  row(x - 12, y - 7, 24, 'sand');
  row(x - 9, y - 3, 16, 'peach');
  for (let j = -2; j <= 2; j++) dot(x + j * 4, y - 5, 'gold');
  if (sail) {
    line(x, y - 7, x, y - 31, 'night');
    polygon(
      f([
        [1, -29],
        [10, -18],
        [12, -10],
        [1, -12],
      ]),
      'paper'
    );
    polygon(
      f([
        [-1, -25],
        [-10, -10],
        [-2, -12],
      ]),
      'peach'
    );
    polygon(
      f([
        [1, -29],
        [8, -19],
        [11, -10],
        [7, -18],
      ]),
      'sand'
    );
    line(x, y - 29, x + (right ? 9 : -9), y - 31, 'red', 2);
  } else {
    r(x - 8, y - 9, 14, 3, 'burnt');
    line(x + 4, y - 8, x - 5, y + 2, 'sand', 2);
  }
}
function skyLine(g, v) {
  const { r, sky, water, ridge, oval, line, row, dot, rnd, rampart, palm, record, polygon } = g;
  const { site: i, frame: t } = v;
  const sun = [137, 80, 97, 151, 173, 153][i];
  sky(39, i === 1 || i === 5 ? 35 : 0);
  oval(sun, 18, 11, 11, i === 5 ? 'cloud' : 'chalk');
  oval(sun, 18, 8, 8, 'white');
  if (i === 5) oval(sun - 4, 15, 8, 8, 'mid');
  ridge(42, upper[i], 'far', i === 4 ? 'frost' : 'haze');
  if (i === 0 || i === 4) {
    for (const x of [0, 17, 216, 230]) {
      const z = 20 + rnd(8);
      r(x, z, 18, 19, 'rock');
      for (let a = 0; a < 6; a++) r(x + rnd(16), z + rnd(6), 2, 4 + rnd(6), 'steep');
      if (i === 0) for (let a = 0; a < 6; a++) oval(x + rnd(18), z - 1 - rnd(5), 7, 4, 'cedar');
    }
    const x = i === 0 ? 30 : 210;
    r(x - 9, 21, 18, 20, 'steep');
    row(x - 11, 20, 21, 'chalk');
    r(x - 6, 21, 11, 21, 'blue');
    for (let a = 0; a < 11; a++) {
      const y = 21 + ((a * 17 + t) % 15);
      r(x - 6 + a, y, 1, 4, 'spray');
    }
    record('Waterfall', x - 9, 20, 18, 26);
  } else if (i === 5 || i === 1) {
    rampart(39, 'rock', 'peach', 'steep', 'gold');
    for (let x of [23, 208]) {
      const h = x > 50 ? 19 : 24;
      r(x - 5, 39 - h, 10, h, 'steep');
      oval(x, 39 - h, 5, 4, 'steep');
      r(x - 1, 42 - h, 2, 4, 'gold');
      line(x, 34 - h, x, 31 - h, 'night');
      dot(x, 31 - h, 'gold');
      for (let j = 0; j < 3; j++) row(x - 6, 39 - h + j * 6, 13, 'far');
    }
  } else if (i === 2) {
    for (let j = 0; j < 4; j++) {
      const u = 17 + j * 68;
      const h = 13 + rnd(10);
      polygon(
        [
          [u - 18, 41],
          [u - 5, 41 - h],
          [u + 6, 41 - h],
          [u + 8, 35],
          [u + 17, 41],
        ],
        'rock'
      );
      line(u - 5, 41 - h, u + 5, 41 - h, 'peach');
    }
  } else {
    for (let x of [5, 215]) palm(x, 42, 23, 5, 14);
    for (let z = 0; z < 4; z++) {
      let x = 53 + 36 * z;
      row(x, 35, 11, 'bank');
      line(x + 3, 34, x + 3, 25, 'bank');
      polygon(
        [
          [x + 4, 25],
          [x + 10, 33],
          [x + 4, 33],
        ],
        'chalk'
      );
    }
  }
  water(39, 154, [0, 3].includes(i) ? 'pool' : 'lake', sun, 5);
  if (i === 0 || i === 4) {
    const u = i === 0 ? 30 : 210;
    oval(u, 40, 11, 3, 'aqua');
    for (let j = 0; j < 7; j++) oval(u - 8 + j * 3, 39 + ((j + t) % 3), 2, 1, 'spray');
  }
  for (let j = 0; j < 97; j++) {
    const x = rnd(239),
      y = 41 + rnd(112),
      k = (t + j * 11) % 26;
    row(
      x + Math.round(Math.sin(k * 0.24) * 1.6),
      y,
      2 + (j % 4),
      k < 4 ? 'spray' : k < 18 ? 'aqua' : 'pool'
    );
  }
  for (let j = 0; j < 2; j++) {
    const a = j ? 243 : -4;
    oval(a, 96, 15, 9, 'bank');
    oval(a, 94, 14, 8, 'burnt');
    for (let k = -2; k < 3; k++) row(a - 10, 94 + k * 2, 21, 'sand');
    r(a + (j ? -7 : 7), 81, 2, 14, 'night');
    r(a + (j ? -7 : 7), 81, 6, 4, 'red');
  }
  record('Far shore', 0, 0, 240, 39);
}
function landing(g, v, k) {
  const { oval, row, r, rnd, plant, record } = g;
  const [x, z] = pier(v.site, k),
    y = z - 2;
  const [deep, shade, midtone, bright, sun] = edges[v.site];
  const span = 20 + ((k + v.site) % 4);
  oval(x + 1, y + 5, span + 3, 13, 'bank');
  oval(x - 1, y + 6, span + 1, 10, 'blue');
  for (let a = -15; a < 16; a += 8) row(x + a, y + 17 + rnd(3), 3 + rnd(4), 'aqua');
  oval(x, y + 3, span, 12, deep);
  oval(x, y + 1, span, 11, shade);
  oval(x, y, span, 10, midtone);
  for (let a = 0; a < 12; a++) {
    const u = x + (a % 2 ? 1 : -1) * (span - rnd(7)),
      b = y - 3 + rnd(12);
    oval(u, b + 3, 3, 2, deep);
    oval(u, b + 1, 3, 2, shade);
    row(u - 2, b, 3, a % 3 ? midtone : bright);
  }
  oval(x, y - 2, span, 9, bright);
  for (let a = 0; a < 46; a++) {
    const u = x - 14 + rnd(28),
      b = y - 9 + rnd(14);
    row(u, b, rnd(4), a % 3 ? midtone : sun);
  }
  for (let a of [-1, 1]) {
    const u = x + span * a;
    plant(u, y + 2, 6, deep, v.site === 2 ? 'saffron' : 'pear', a > 0 && v.site !== 2);
    if (v.restored || v.clean) plant(u - a * 4, y + 7, 7, 'forest', 'leaf', v.restored);
  }
  if (v.site === 1 || v.site === 5) {
    r(x - 16, y - 1, 32, 9, deep);
    for (let j = 0; j < 3; j++) {
      row(x - 16, y - 2 + j * 3, 32, 'peach');
      row(x - 16, y - 1 + j * 3, 32, shade);
    }
    for (let a of [-1, 1]) r(x + a * 16, y - 2, 2, 12, 'earth');
  }

  record(at(v.site, k) + ' landing', x - span, y - 11, 2 * span, 24);
}
function icon(g, v, k) {
  const { r, oval, row, dot, line, rnd, palm, lamp, plant, record, arch } = g;
  const [u, z] = pier(v.site, k),
    x = u - 3,
    y = z - 5;
  const mark = home(v.site, k);
  if (mark === 0) {
    oval(x, y - 1, 9, 2, 'earth');
    palm(x - 3, y, 26, 4, 16, 'deep', 'forest', 'leaf', 'lime');
    r(x + 2, y - 25, 4, 4, 'warm');
    dot(x + 2, y - 25, 'gold');
    dot(x + 4, y - 24, 'paper');
  } else if (mark === 1) {
    oval(x, y - 2, 18, 6, 'bank');
    oval(x, y - 4, 18, 6, 'lake');
    oval(x, y - 3, 17, 4, 'pool');
    r(x - 15, y - 7, 2, 8, 'earth');
    row(x - 15, y - 8, 2, 'gold');
    vessel(g, x, y - 2, true, true);
    row(x - 10, y - 1, 9, 'aqua');
    row(x + 5, y - 2, 7, 'spray');
  } else if (mark === 2) {
    arch(x, y - 24, 12, 26, 'deep');
    arch(x - 1, y - 25, 11, 26, 'clay');
    arch(x - 2, y - 25, 10, 26, 'sand');
    arch(x - 1, y - 20, 6, 21, 'burnt');
    arch(x, y - 19, 5, 20, 'night');
    row(x - 8, y - 23, 14, 'chalk');
    for (let n of [-1, 1]) {
      const a = x + 9 * n;
      for (let j = 0; j < 3; j++) row(a - 3, y - 12 + 5 * j, 6, j === 0 ? 'paper' : 'peach');
      row(a - 4, y, 8, 'burnt');
    }
    r(x - 2, y - 26, 4, 5, 'peach');
    row(x - 2, y - 26, 4, 'paper');
    for (let a = 0; a < 4; a++) row(x - 4 - a, y - 2 + a * 2, 8 + 2 * a, a % 2 ? 'sand' : 'chalk');
  } else if (mark === 3) {
    oval(x, y - 2, 15, 8, 'earth');
    oval(x, y - 4, 15, 7, 'peach');
    oval(x, y - 6, 14, 6, 'chalk');
    oval(x, y - 6, 12, 5, 'lake');
    oval(x, y - 5, 10, 4, 'blue');
    oval(x, y - 5, 7, 2, 'spray');
    for (let n = 0; n < 18; n++) {
      const u = n / 18;
      for (let a of [-1, 1]) {
        const b = y - 6 - (1 - u) * 10 - 38 * u * (1 - u);
        r(x + u * 8 * a, b, 1, 2, n % 7 === Math.floor(v.frame / 2) % 7 ? 'white' : 'aqua');
      }
    }
    r(x - 2, y - 17, 4, 11, 'pool');
    r(x - 2, y - 17, 2, 11, 'spray');
    for (let n of [-1, 1]) plant(x + n * 13, y + 1, 6, 'cedar', 'pear', true);
  } else if (mark === 4) {
    oval(x, y, 6, 3, 'burnt');
    r(x - 1, y - 25, 4, 24, 'ink');
    r(x - 1, y - 25, 1, 24, 'sand');
    row(x - 11, y - 25, 25, 'ink');
    row(x - 11, y - 26, 25, 'peach');
    for (let n of [-1, 1]) {
      line(x, y - 17, x + n * 8, y - 24, 'deep', 2);
      lamp(x + n * 10, y - 25, 5);
    }
    r(x - 1, y - 29, 3, 3, 'gold');
    dot(x, y - 29, 'white');
  } else {
    oval(x, y, 9, 2, 'forest');
    r(x - 1, y - 16, 5, 16, 'night');
    r(x - 1, y - 15, 2, 15, 'clay');
    for (let i = 0; i < 4; i++) {
      let a = x - 12 + i * 8;
      const b = y - 16 - rnd(5);
      line(x, y - 6, a, b, 'earth', 2);
      oval(a, b, 7, 8, 'forest');
      oval(a - 1, b - 3, 7, 6, 'cedar');
      oval(a - 2, b - 5, 6, 4, 'leaf');
      row(a - 4, b - 8, 5, 'pear');
      for (let j = 0; j < 3; j++) {
        const n = a - 4 + rnd(8),
          z = b + rnd(4);
        r(n, z, 2, 3, 'berry');
        dot(n, z, 'pink');
      }
    }
  }
  record(at(v.site, k), x - 15, y - 31, 30, 34);
}
function bridge(g, [x0, y0], [x1, y1], built) {
  const { r, row, line } = g;
  const n = x1 - x0;
  const level = (a) => y0 + (y1 - y0) * a + Math.sin(a * Math.PI) * 2;
  for (let j = 0; j <= n; j++) {
    const y = Math.round(level(j / n));
    if (!built) {
      if (j % 6 < 4) {
        r(x0 + j, y + 4, 1, 5, 'bank');
        r(x0 + j, y + 3, 1, 3, 'chalk');
      }
    } else {
      r(x0 + j, y + 8, 1, 4, 'bank');
      r(x0 + j, y, 1, 10, 'night');
      if (j % 4) r(x0 + j, y + 1, 1, 7, j % 4 === 1 ? 'sand' : 'peach');
      else r(x0 + j, y + 1, 1, 7, 'burnt');
    }
  }
  if (built) {
    for (let k = 0; k <= 1; k++) {
      let a = x0,
        b = level(0);
      for (let j = 1; j <= 5; j++) {
        const c = x0 + Math.round((n * j) / 5),
          d = level(j / 5);
        line(a, b - 3 + 8 * k, c, d - 3 + 8 * k, 'earth');
        r(c - 1, d - 5 + 8 * k, 2, 8, 'deep');
        row(c - 1, d - 5 + 8 * k, 2, 'gold');
        a = c;
        b = d;
      }
    }
  }
}
function animal(g, ctx, art, v) {
  const id = v.guest;
  if (!id || v.returnTo == null) return;
  const [a, b] = pier(v.site, v.returnTo);
  const x = a + 9,
    y = b + 6;
  const size = spriteSize(id),
    img = art?.[wildSprites[id]];
  const col = Math.floor(v.frame / 5) % (id === 'capybara' ? 9 : 2);
  const dx = x - Math.floor(size / 2) + (id === 'camel' ? 5 : 0);
  g.oval(x, y, size > 32 ? 9 : 6, 2, 'deep');
  if (img) {
    if (id === 'capybara') {
      // The pool in the sheet is opaque. Cut it into the edge of a backwater.
      g.oval(x, y - 1, 17, 13, 'bank');
      g.oval(x, y - 4, 17, 13, 'pool');
      g.oval(x, y - 4, 16, 12, 'aqua');
      for (let j = 0; j < 24; j++) {
        const w = Math.round(Math.sqrt(1 - ((j - 11) / 12) ** 2) * 15);
        if (w) ctx.drawImage(img, col * 32 + 16 - w, j + 5, w * 2, 1, x - w, y - 16 + j, w * 2, 1);
      }
      g.row(x - 6, y + 7, 9, 'aqua');
      g.plant(x + 14, y + 6, 8, 'pine', 'pear');
      g.plant(x - 12, y + 7, 5, 'forest', 'lime');
      g.row(x + 1, y + 7, 6, 'paper');
    } else
      ctx.drawImage(
        img,
        col * size,
        0,
        size,
        id === 'camel' ? 32 : size,
        dx,
        y - foot[id],
        size,
        id === 'camel' ? 32 : size
      );
  }
  g.record('Quiet return · ' + id, dx, y - foot[id], size, foot[id]);
}
function traffic(g, ctx, art, v, route) {
  if (!art?.people) return;
  const t = (v.frame % 120) / 30,
    j = Math.floor(t),
    a = t - j;
  const [x, y] = route[j],
    [u, z] = route[j + 1];
  const dx = Math.round(x + (u - x) * a),
    dy = Math.round(y + (z - y) * a + Math.sin(a * Math.PI) * 2 + 5);
  g.oval(dx, dy, 5, 2, 'deep');
  const step = Math.floor(v.frame / 2) % 4;
  if (v.fit) dress(ctx, v.fit, dx - 8, dy - 23, 'right', step, 'walk', v.frame % 4);
  else
    ctx.drawImage(art.people, 128 + 16 * step, (v.row ?? 0) * 24, 16, 24, dx - 8, dy - 23, 16, 24);
  g.record('Visitor', dx - 8, dy - 23, 16, 24);
}
function edgesOfScreen(g, v) {
  const { r, row, line, dot, plant, oval, rnd } = g;
  for (let k = 0; k < 2; k++) {
    let x = k ? 233 : 5;
    const dry = v.site === 2;
    for (let j = 0; j < 3; j++) {
      const u = k === 0 ? x + j * 7 : x - j * 7;
      oval(u, 152 + j, 13, 10 - j, dry ? 'earth' : 'forest');
      for (let h = 0; h < 6; h++) {
        const a = u - 4 + rnd(8),
          b = 147 - rnd(13) + 3 * j;
        line(a, 151 + j * 2, a + 2, b, dry ? 'clay' : 'pine', 2);
        if (h % 2) r(a + 2, b, 2, 6, dry ? 'sand' : 'saffron');
        dot(a + 2, b, 'chalk');
      }
      plant(u, 154, 9, dry ? 'earth' : 'cedar', dry ? 'peach' : 'leaf', j === 1);
    }
    for (let j = 0; j < 6; j++) {
      let u = k ? x - j * 6 : x + j * 6;
      oval(u, j - 2, 9, 6, 'forest');
      row(u - 3, j + 4, 4, 'cedar');
      if (j % 2 === 0) {
        r(u, j, 1, 10, 'pine');
        for (let a = 0; a < 3; a++) row(u - (a % 2), j + 7 + a * 2, 3, 'leaf');
      }
    }
  }
}
export function paintCrossing(ctx, art, data, take) {
  const v = { site: 0, frame: 0, marked: [], ...data };
  const g = chisels(
    studio(
      (x, y, w, h, tone) => {
        ctx.fillStyle = tone;
        ctx.fillRect(x, y, w, h);
      },
      skies[v.site],
      take,
      frame
    )
  );
  skyLine(g, v);
  const route = Number.isInteger(v.bits) ? crossing(v.site, v.bits) : null;
  if (route) for (let i = 0; i < 4; i++) bridge(g, route[i], route[i + 1], v.built);
  for (let i = 0; i < 6; i++) {
    landing(g, v, i);
    icon(g, v, i);
    if (v.marked?.includes(i)) {
      const [x, y] = pier(v.site, i);
      g.oval(x + 14, y + 6, 5, 5, 'ink');
      g.oval(x + 14, y + 6, 4, 4, 'gold');
      g.line(x + 12, y + 6, x + 13, y + 8, 'earth');
      g.line(x + 13, y + 8, x + 16, y + 4, 'earth');
    }
  }
  animal(g, ctx, art, v);
  if (v.built && route) traffic(g, ctx, art, v, route);
  edgesOfScreen(g, v);
}
