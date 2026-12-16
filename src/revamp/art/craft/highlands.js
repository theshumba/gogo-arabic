import { paint as p, threads, hash } from './pixel.js';
import { braid } from './details.js';
import { post, pennant } from './canvaswork.js';
import { field, terrace, wornPath } from './paths.js';

const snow = {
  drift: '#a0bfd9',
  rim: '#748eaf',
  cold: '#d9e7ef',
  fresh: '#f4faff',
  stone: '#8e91a6',
  slate: '#565574',
  rock: '#545565',
};

// Warm timber gables carry different trades. Chimneys are part of the
// original roof on the right, so the dormer and snow stay left of the flue.
function gable(b, cx, base, size, t, open) {
  const { r, d, gem, l, rand } = b;
  for (let dx = -size; dx <= size; dx++) {
    const span = Math.round((size - Math.abs(dx)) * 0.79);
    const y = base - span;
    r(cx + dx, y, 1, span + 3, p.walnut);
    r(cx + dx, y + 2, 1, span, dx < 0 ? p.cedar : p.timber);
    if (dx % 5 === 0) r(cx + dx, y, 1, span + 2, p.walnut, 0.6);
    r(cx + dx, y - 4, 1, 6, t[0]);
    r(cx + dx, y - 2, 1, 2, t[2]);
    const h = rand(2) + 3;
    r(cx + dx, y - 3 - h, 1, h, snow.fresh);
    if (rand(4)) d(cx + dx, y - 3, snow.drift);
    if (rand(6) === 2) r(cx + dx, y - 4, 1, rand(4) + 1, snow.cold);
  }
  r(cx - size, base + 1, 2 * size + 1, 3, p.ink);
  r(cx - size + 1, base + 1, 2 * size - 1, 1, p.oak);
  if (open) {
    r(cx - 7, base - 10, 15, 11, p.walnut);
    for (let x = -5; x < 6; x += 6) {
      r(cx + x, base - 9, 5, 9, t[0]);
      r(cx + x + 1, base - 8, 3, 7, p.straw);
      r(cx + x + 1, base - 8, 1, 6, p.ivory);
    }
    r(cx - 6, base - 6, 13, 1, p.timber);
    r(cx - 9, base - 1, 19, 2, p.walnut);
    r(cx - 8, base - 1, 17, 1, snow.fresh);
  } else {
    l(cx - 8, base, cx, base - 10, p.straw);
    l(cx, base - 10, cx + 8, base, p.straw);
    gem(cx, base - 4, 4, t[0]);
    gem(cx, base - 4, 3, t[3]);
    gem(cx, base - 4, 1, p.gilt);
  }
}

function hut(w, o) {
  const [, , width] = o.frame,
    key = hash(o.name + w.place.id);
  const t = [threads.pine, threads.mulberry, threads.indigo, threads.lagoon][key % 4];
  w.layer(
    'Alpine roof of ' + o.name,
    o.x - 2,
    o.y - 27,
    width + 4,
    58,
    o.depth + 0.81,
    (b) => {
      const { r, d, rand } = b;
      for (let x = 5; x < width - 3; x++) {
        const y = 32 + Math.round(Math.sin(x * 0.25) * 1.5);
        if (x < width - 19 || x > width - 9) {
          r(x, y, 1, rand(4) + 3, snow.cold);
          r(x, y, 1, 3, snow.fresh);
          if (!rand(6)) r(x, y + 2, 1, rand(6), snow.drift);
        }
        if (rand(2)) d(x, 46 + rand(3), snow.cold);
      }
      const large = width >= 96;
      gable(b, large ? 34 : width / 2 - 4, 45, large ? 33 : 23, t, large || key % 2 === 0);
      if (large) gable(b, width - 26, 46, 15, t, false);
      braid(b, 3, 51, width - 2, t, w.primary);
    },
    o
  );
}

function drift(w, x, y, width, height) {
  w.layer('Lying snow', x, y, width, height, -79800, ({ r, d, rand }) => {
    const off = rand(9);
    for (let j = 0; j < width; j++) {
      const heave = Math.sin((Math.PI * j) / width);
      const crest =
        Math.round((0.53 - heave * (0.29 + 0.13 * Math.sin(j * 0.12 + off))) * height) + rand(3);
      const span = Math.round(heave * height * (0.49 + 0.11 * Math.cos(j * 0.16))) + 1;
      r(j, crest, 1, span + 3, snow.rim, 0.61);
      r(j, crest, 1, span + 2, snow.drift);
      r(j, crest, 1, Math.ceil(span * 0.9), snow.cold);
      r(j, crest, 1, Math.ceil(span * 0.67) + rand(3), snow.fresh);
      if (rand(8) === 1) d(j, crest + span + rand(5), snow.cold);
    }
  });
}

function path(w) {
  // A visible switch from warm sand to irregular weathered slabs.
  const { height } = w;
  for (let top = 0; top < height; top += 112) {
    w.layer(
      'Road of pale shale',
      284,
      top,
      72,
      Math.min(112, height - top),
      -100100,
      ({ r, d, rand }) => {
        for (let row = 0; row < 8; row++) {
          if (w.place.id === 'hearth-lane' && top + row * 14 >= 187 && top + row * 14 < 280)
            continue;
          let x = rand(4) + 4;
          const y = row * 14;
          r(x, y, 64, 14, snow.rock, 0.53);
          while (x < 64) {
            const span = Math.min(67 - x, rand(13) + 12);
            r(x, y + 1, span - 1, 12, rand(2) ? snow.stone : snow.slate, 0.56);
            r(x + 1, y + 2, span - 3, 9, p.ivory, 0.29);
            r(x, y + 1, span - 1, 1, p.ivory, 0.62);
            r(x + 1, y + 12, span - 2, 1, p.shade, 0.36);
            r(x + 1, y + 11, 3, 1, snow.rock, 0.43);
            d(x + 3, y + 7, p.ivory, 0.57);
            x += span;
          }
          for (const edge of [5, 63]) {
            r(edge, y, 4, rand(12) + 1, snow.cold, 0.7);
            r(edge + rand(3), y + 5, 2, rand(8), snow.fresh);
            if (rand(2)) r(edge + 1, y + 9, 4, 2, snow.cold, 0.79);
          }
        }
      }
    );
  }
}

function windsock(w, o) {
  const t = threads.mulberry;
  const corner = o.x + 7;
  w.layer(
    'Anemometer tower',
    corner - 18,
    o.y - 55,
    37,
    67,
    -1002,
    (b) => {
      const { r, l } = b;
      post(b, 18, 9, 58, t);
      for (let side of [-1, 1]) {
        l(18, 20, 18 + side * 12, 64, p.walnut);
        l(18, 21, 18 + side * 11, 64, p.oak);
      }
      r(8, 34, 21, 2, p.walnut);
    },
    o
  );
  w.layer(
    'Wind cups',
    corner - 18,
    o.y - 58,
    37,
    22,
    -990,
    ({ oval, l }, i) => {
      for (let j = 0; j < 3; j++) {
        const angle = (i * Math.PI) / 12 + (j * Math.PI * 2) / 3;
        const dx = 18 + Math.round(14 * Math.cos(angle)),
          dy = 10 + Math.round(6 * Math.sin(angle));
        l(18, 10, dx, dy, p.walnut);
        oval(dx, dy, 4, 3, t[0]);
        oval(dx, dy - 1, 3, 2, t[3]);
        oval(dx, dy - 2, 2, 1, snow.cold);
      }
    },
    o,
    8,
    6
  );
  pennant(w, corner + 1, o.y - 39, threads.lagoon, o);
}

function shed(w, x, y, width, label) {
  w.layer(label, x, y, width, 65, -3000, (b) => {
    const { r, d, rand } = b;
    for (const xx of width > 90 ? [16, 64, 112] : width === 52 ? [16, 36] : [8, 72])
      post(b, xx, 21, 41, threads.pine);
    for (let j = 0; j < 24; j++) {
      const x = 12 - Math.floor(j / 2);
      r(x, j, width - 2 * x, 1, snow.rock);
      r(
        x + 1,
        j,
        width - 2 * x - 2,
        1,
        j % 6 === 5 ? p.ink : j % 6 === 0 ? snow.drift : snow.slate
      );
      for (let k = x; k < width - x; k += 12) d(k, j, snow.stone);
    }
    r(12, 0, width - 24, 4, snow.fresh);
    for (let j = 13; j < width - 13; j++) r(j, 3, 1, rand(5) + 1, snow.cold);
    braid(b, 0, 23, width, threads.pine, w.accent);
    for (let k = 1; k < width - 3; k += 4) r(k, 28, 2, rand(5), snow.drift);
  });
}

const drifts = {
  'mountain-arrival': [
    [0, 80, 89, 44],
    [110, 49, 134, 45],
    [344, 34, 110, 47],
    [468, 96, 111, 48],
    [349, 280, 76, 44],
    [126, 326, 151, 35],
  ],
  'healer-court': [
    [1, 56, 65, 54],
    [162, 26, 106, 58],
    [366, 31, 206, 48],
    [531, 387, 109, 45],
  ],
  'hearth-lane': [
    [143, 15, 119, 46],
    [367, 33, 111, 30],
    [199, 300, 71, 38],
    [504, 379, 123, 52],
  ],
  'weather-station': [
    [18, 6, 171, 35],
    [384, 96, 151, 44],
    [499, 66, 123, 26],
    [60, 295, 90, 53],
    [469, 265, 119, 61],
    [388, 357, 96, 43],
    [11, 374, 132, 48],
  ],
  'shelter-yard': [
    [22, 59, 101, 39],
    [168, 67, 115, 38],
    [388, 51, 113, 57],
    [434, 204, 167, 34],
    [58, 372, 97, 40],
  ],
  'pass-gate': [
    [35, 10, 173, 53],
    [388, 16, 147, 59],
    [454, 95, 159, 59],
    [30, 251, 133, 41],
    [399, 248, 130, 51],
    [51, 344, 150, 34],
    [404, 354, 139, 48],
  ],
};

export function summit(w) {
  const id = w.place.id;
  path(w);
  for (const row of drifts[id] || []) drift(w, ...row);
  for (const o of w.place.objects) {
    if (o.kind === 'building') hut(w, o);
    if (o.kind === 'post') {
      if (id === 'weather-station') windsock(w, o);
      else pennant(w, o.x + 7, o.y - 7, w.accent, o);
    }
    if (o.kind === 'wall') {
      w.layer(
        'Snow on stone',
        o.x,
        o.y - 4,
        o.frame[2],
        11,
        o.depth + 0.3,
        ({ r, rand }) => {
          for (let k = 0; k < o.frame[2]; k++) {
            if (rand(4)) r(k, 1, 1, 5 + rand(4), snow.cold);
            r(k, 1, 1, 3, snow.fresh);
          }
        },
        o
      );
    }
    if (o.kind === 'gate')
      w.layer(
        'Gabled pass gate',
        o.x - 10,
        o.y - 26,
        68,
        41,
        -1160,
        (b) => gable(b, 34, 34, 33, w.primary, false),
        o
      );
  }
  if (id === 'mountain-arrival') {
    terrace(w, 71, 193, 121, 47);
    wornPath(
      w,
      [
        [191, 216],
        [245, 236],
        [286, 235],
      ],
      13,
      true
    );
    field(w, 35, 309, 125, 34);
    field(w, 455, 309, 125, 36);
  } else if (id === 'healer-court') {
    field(w, 367, 83, 195, 124);
    terrace(w, 388, 243, 171, 109, w.accent);
    wornPath(
      w,
      [
        [352, 253],
        [407, 296],
      ],
      10,
      true
    );
    shed(w, 198, 252, 52, 'Snow roof above the well');
  } else if (id === 'hearth-lane') {
    shed(w, 88, 184, 158, 'Shelter for the shared meal');
    for (let x of [87, 170, 436, 532])
      wornPath(
        w,
        [
          [x, 126],
          [x - 7, 180],
          [x + 3, 201],
        ],
        10,
        true
      );
    w.layer('Hearth pattern', 391, 205, 85, 65, -58000, (b) => {
      for (let y = 8; y < 60; y += 22)
        for (let x = 13; x < 85; x += 22) {
          b.gem(x, y, 9, w.primary[1]);
          b.gem(x, y, 8, p.gilt);
          b.gem(x, y, 6, w.accent[2]);
          b.gem(x, y, 3, w.accent[1]);
          b.d(x, y, p.ivory);
        }
    });
  } else if (id === 'weather-station') {
    wornPath(
      w,
      [
        [124, 195],
        [152, 228],
        [211, 268],
        [281, 271],
      ],
      10,
      true
    );
    wornPath(
      w,
      [
        [353, 169],
        [410, 179],
        [453, 176],
      ],
      11,
      true
    );
    terrace(w, 154, 233, 87, 44);
  } else if (id === 'shelter-yard') {
    shed(w, 112, 139, 80, 'A covered woodpile');
    field(w, 374, 223, 148, 57);
    wornPath(
      w,
      [
        [441, 130],
        [395, 177],
        [348, 181],
      ],
      10,
      true
    );
  } else {
    for (const x of [232, 408]) {
      w.layer('Pass marker', x - 6, 314, 12, 61, -1100, (b) => post(b, 6, 4, 55, w.primary));
      pennant(w, x, 313, w.accent);
    }
    wornPath(
      w,
      [
        [102, 138],
        [148, 160],
        [240, 154],
        [287, 164],
      ],
      11,
      true
    );
    wornPath(
      w,
      [
        [357, 208],
        [429, 236],
        [506, 218],
      ],
      10,
      true
    );
  }
}
