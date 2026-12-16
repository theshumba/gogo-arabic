// Native pixel brushes from GoGo's Sun Court and Moon Crossing (docs/stills-royal-court/paint.js).
const W = 400,
  { sin, cos, round: R, abs: A, PI } = Math;
let ctx, seed;
const rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
const int = (n) => Math.floor(rand() * n),
  pick = (a) => a[int(a.length)];
const dark = '#281c38',
  gold = '#efa448',
  sun = '#ffe594',
  lit = '#fff7cc',
  copper = '#ae593a',
  ink = '#162341';
const dayStone = ['#60384a', '#9c5a4b', '#c28262', '#e6ac79', '#ffd49a', '#ffe8bd', '#fff7dc'];
const nightStone = ['#101738', '#23214c', '#363467', '#565188', '#8475a3', '#c790a3', '#f8bf98'];
const tile = ['#122442', '#164067', '#166388', '#198ba0', '#2ab9b2', '#71e2c7', '#d7ffdf'];
const cobalt = ['#111436', '#18276a', '#244997', '#3468b2', '#3699cd', '#68daeb', '#b6fdff'];
const jade = ['#19333b', '#165147', '#247452', '#47964e', '#7db74b', '#b9d960', '#f9f49d'];
const rose = ['#652543', '#a02e51', '#e94b5d', '#ff8271', '#ffbf8c'];
const blossom = ['#261945', '#541e5d', '#982956', '#d83769', '#ff686b', '#ffae87'];
const leaves = ['#0e1a37', '#112c45', '#195064', '#197170', '#47a480', '#7ccf92'];
const fill = (x, y, w, h, col) => {
  ctx.fillStyle = col;
  ctx.fillRect(R(x), R(y), R(w), R(h));
};
const dot = (x, y, col) => fill(x, y, 1, 1, col);
function line(x, y, u, v, col, n = 1) {
  let m = Math.max(A(u - x), A(v - y), 1);
  for (let j = 0; j <= m; j++) fill(x + ((u - x) * j) / m, y + ((v - y) * j) / m, n, n, col);
}
function oval(x, y, w, h, col) {
  for (let j = -h; j <= h; j++) {
    const dx = R(w * Math.sqrt(1 - (j / h) ** 2));
    fill(x - dx, y + j, 2 * dx + 1, 1, col);
  }
}
function diamond(x, y, d, col) {
  for (let j = -d; j <= d; j++) fill(x - d + A(j), y + j, 2 * (d - A(j)) + 1, 1, col);
}
function glow(x, y, r, col, opacity = 1) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, col);
  g.addColorStop(1, col + '00');
  ctx.save();
  ctx.globalAlpha = opacity;
  fill(x - r, y - r, 2 * r, 2 * r, g);
  ctx.restore();
}
function wash(x, y, w, h, colors) {
  let g = ctx.createLinearGradient(0, y, 0, y + h);
  colors.forEach((c, i) => g.addColorStop(i / (colors.length - 1), c));
  fill(x, y, w, h, g);
}
function star(x, y, r, col) {
  diamond(x, y, R(r * 0.64), col);
  fill(x - r, y, r * 2 + 1, 1, col);
  fill(x, y - r, 1, 2 * r + 1, col);
  for (let i = 1; i <= r * 0.65; i++)
    for (const s of [-1, 1]) for (const j of [-1, 1]) dot(x + s * i, y + j * i, col);
}
function moon(x, y, r, col) {
  for (let i = -r; i <= r; i++)
    for (let j = -r; j <= r; j++)
      if (i * i + j * j <= r * r && (i - r * 0.39) ** 2 + (j + r * 0.25) ** 2 > (r * 0.88) ** 2)
        dot(x + i, y + j, col);
}
function rim(x, y, w, h, p) {
  fill(x, y, w, h, p[0]);
  fill(x + 1, y + 1, w - 2, h - 2, p[3]);
  fill(x + 1, y + 1, w - 3, 1, p[6]);
  fill(x + 1, y + h - 2, w - 2, 1, p[1]);
  fill(x + 1, y + 1, 1, h - 3, p[5]);
}
function strip(x, y, w, p) {
  fill(x, y, w, 7, p[0]);
  fill(x, y + 1, w, 5, p[2]);
  for (let i = x + 3; i < x + w - 2; i += 6) {
    diamond(i, y + 3, 2, p[4]);
    diamond(i, y + 3, 1, p[6]);
    dot(i, y + 3, p[3]);
  }
}
function arch(x, b, r, h, col) {
  for (let i = -r; i <= r; i++) {
    let n = h - R((1 - Math.sqrt(1 - (0.5 + A(i / r) * 0.5) ** 2)) * r * 1.3);
    fill(x + i, b - n, 1, n, col);
  }
}
function windowAt(x, b, r, h, p, night = false) {
  arch(x, b, r + 2, h + 2, p[6]);
  arch(x, b - 1, r + 1, h + 1, p[1]);
  arch(x, b - 1, r, h, p[0]);
  arch(x, b - 2, r - 1, h - 2, night ? gold : p[2]);
  if (night) {
    arch(x, b - 2, r - 2, h - 4, sun);
    glow(x, b - h / 2, r * 3, gold, 0.24);
  } else arch(x, b - 2, r - 2, h - 4, '#402844');
  fill(x, b - h + 3, 1, h - 5, p[0]);
  fill(x - r, b - 7, r * 2, 1, p[0]);
  fill(x - r - 2, b, 2 * r + 5, 1, p[5]);
  fill(x - r - 2, b + 1, 2 * r + 5, 1, p[1]);
}
function finial(x, y, n) {
  fill(x - 1, y - n + 3, 3, n - 3, copper);
  fill(x, y - n, 1, n, sun);
  diamond(x, y - 4, 3, copper);
  diamond(x - 1, y - 5, 2, sun);
  dot(x, y - 7, lit);
  diamond(x, y - n + 3, 2, gold);
  dot(x - 1, y - n + 3, lit);
}
// Draw the dome in horizontal bands. The ribs follow the curve at each height.
function dome(x, b, w, h, p) {
  for (let j = 0; j < h; j++) {
    const t = j / h,
      dx = R(w * Math.pow(sin(t * 2), 0.83));
    for (let i = -dx; i <= dx; i++) {
      const a = i / (dx || 1),
        u = Math.asin(a) * 4.5;
      let shade = R(3.5 - 1.55 * a + 0.52 * cos(u * 2) + 0.45 * cos(t * 4));
      if (A(sin(u)) < 0.13) shade++;
      if (j > h - 5 && j < h - 2 && (i + dx) % 5 < 2) shade++;
      if (int(30) === 0) shade--;
      dot(x + i, b - h + j, A(i) === dx ? p[0] : p[Math.max(1, Math.min(6, shade))]);
    }
  }
  const r = R(w * 0.93);
  rim(x - r - 2, b - 1, 2 * r + 5, 5, dayStone);
  fill(x - r, b, 2 * r + 1, 1, sun);
  finial(x, b - h, w > 18 ? 16 : 10);
}
function bush(x, y, w, h, p, flowers = false) {
  oval(x, y, w, h, p[0]);
  for (let i = 0; i < w * h * 0.42; i++) {
    let a = rand() * PI * 2,
      d = Math.sqrt(rand()),
      u = R(cos(a) * d * w),
      v = R(sin(a) * d * h);
    let k = Math.max(1, Math.min(p.length - 2, R(2.5 - v / h - u / w + rand() - 0.6)));
    fill(x + u - 1, y + v - 1, 3 + int(3), 2 + int(2), p[k]);
    if (int(3)) fill(x + u, y + v - 2, 2, 1, p[k + 1]);
  }
  if (flowers)
    for (let i = 0; i < w * 0.68; i++) {
      const u = x + int(2 * w) - w,
        v = y + int(h) - h;
      diamond(u, v, 2, rose[1]);
      fill(u - 1, v - 1, 3, 2, pick(rose.slice(2)));
      dot(u - 1, v - 1, lit);
    }
}
function palm(x, y, s = 1) {
  oval(x + 11, y, 21, 4, '#67384550');
  for (let j = 0; j < 53; j++) {
    const a = x + R(s * (sin(j / 18) * 4 - j / 6));
    fill(a - 4, y - j, 9, 1, dayStone[0]);
    fill(a - 3, y - j, 6, 1, dayStone[j % 5 === 0 ? 1 : 2]);
    fill(a - 3, y - j, 2, 1, j % 5 === 0 ? dayStone[2] : dayStone[4]);
  }
  x -= 8 * s;
  y -= 53;
  for (let k = 0; k < 12; k++) {
    let side = k % 2 ? 1 : -1,
      dx = side * (k < 3 ? 13 : k < 8 ? 26 : 19),
      dy = k < 4 ? -16 : k < 8 ? -4 : 10;
    for (let j = 0; j < 23; j++) {
      let t = j / 22,
        u = x + t * dx,
        v = y + dy * t - 10 * sin(PI * t),
        l = R(sin(PI * t) * 7);
      line(u, v, u + side * 3, v + l + int(4), jade[k > 7 ? 0 : 1], 2);
      line(u, v, u + side * 2, v + l, jade[k > 7 ? 2 : 3], 2);
      fill(u, v, 3, 1, jade[k > 7 ? 4 : 5]);
    }
  }
  for (let j = 0; j < 17; j++)
    fill(x + int(13) - 6, y + int(8) + 2, 2, 3, pick([copper, gold, dayStone[1]]));
}
function rosette(x, y, r, c1, c2, c3) {
  diamond(x, y, r, c1);
  let d = R(r * 0.7);
  fill(x - d, y - d, 2 * d + 1, 2 * d + 1, c1);
  diamond(x, y, r - 2, c2);
  fill(x - d + 2, y - d + 2, 2 * d - 3, 2 * d - 3, c2);
  star(x, y, r - 3, c1);
  diamond(x, y, R(r / 3), c3);
  dot(x, y, c2);
}
function paving(x, y, w, h, p) {
  fill(x, y, w, h, p[0]);
  for (let j = 0; j < h; j += 8) {
    for (let i = j % 16 ? -8 : 0; i < w; i += 16) {
      const a = Math.max(i, 0),
        b = Math.min(i + 16, w);
      fill(x + a, y + j, b - a - 1, 7, pick(p.slice(1, 4)));
      fill(x + a, y + j, b - a - 1, 1, p[4]);
      if (b - a > 7) fill(x + a + int(5), y + j + int(5) + 2, 2, 1, p[1]);
    }
  }
}
function skyline() {
  wash(0, 0, W, 177, ['#100f3f', '#342270', '#954188', '#ff8972', '#ffd184']);
  glow(145, 47, 85, '#ff986a', 0.53);
  for (let i = 0; i < 245; i++) {
    const u = int(W),
      v = int(120);
    if (i % 15 === 0) star(u, v, 2, lit);
    else dot(u, v, pick(['#ffc4a7', '#ad90e8', '#fcddbc', '#fffbde']));
  }
  moon(143, 44, 26, lit);
  glow(143, 44, 38, sun, 0.21);
  for (let i = 0; i < 24; i++) {
    const x = int(W),
      y = 43 + int(78);
    for (let j = 0; j < 11; j++)
      fill(x + int(40) - 18, y + int(8), 10 + int(43), 1 + int(2), '#ff98a12d');
  }
  for (let k = 0; k < 3; k++) {
    let col = ['#a44e80', '#643675', '#32255e'][k],
      x = -10;
    while (x < W) {
      const y = 108 + k * 15 - int(22),
        w = 9 + int(17);
      fill(x, y, w, 175 - y, col);
      if (int(2)) {
        oval(x + R(w / 2), y, R(w / 2), R(w * 0.47), col);
        fill(x + R(w / 2), y - w * 0.7, 1, w, col);
      } else if (int(3) === 0) {
        fill(x, y - 28, 5, 30, col);
        diamond(x + 2, y - 28, 3, col);
        fill(x - 1, y - 20, 7, 2, col);
      }
      for (let j = 0; j < 6; j++)
        fill(x + int(w - 2), y + int(20), 1, 2, pick([sun, '#ed8e79', col]));
      x += w - 1;
    }
  }
  for (let x = 0; x < W; x += 15) {
    fill(x, 152, 15, 24, ink);
    arch(x + 7, 176, 5, 18, '#e27277');
    arch(x + 7, 176, 4, 16, '#693673');
    dot(x, 153, gold);
  }
}
function sheet(w, h, n, draw) {
  const c = Object.assign(document.createElement('canvas'), { width: w * n, height: h });
  ctx = c.getContext('2d');
  for (let i = 0; i < n; i++) {
    ctx.save();
    ctx.translate(w * i, 0);
    ctx.beginPath();
    ctx.rect(0, 0, w, h);
    ctx.clip();
    seed = 4317;
    draw(i);
    ctx.restore();
  }
  return c;
}

export function nightSky() {
  return sheet(400, 240, 1, () => {
    skyline();
    wash(0, 176, 400, 64, [nightStone[2], ink, nightStone[0]]);
    for (let i = 0; i < 900; i++) {
      const x = int(400),
        y = 176 + int(64);
      fill(
        x,
        y,
        1 + int(8),
        1,
        pick(
          A(x - 143) < 6 + int(24)
            ? [sun, rose[3], gold, nightStone[3]]
            : [nightStone[1], nightStone[2], nightStone[3]]
        )
      );
    }
    for (const x of [4, 32, 392, 355]) palm(x, 219 + int(30), x < 200 ? -1 : 1);
    for (let x = 0; x < 425; x += 21) bush(x, 243 + int(8), 20, 14, leaves, true);
  });
}

function awning(x, y, n, w) {
  for (let i = 0; i < n; i++) {
    const a = x + i * w,
      p = i % 2 ? [dayStone[2], sun, lit] : [rose[0], rose[1], rose[2]];
    fill(a, y, w, w + 4, p[0]);
    fill(a, y, w, w + 1, p[1]);
    fill(a, y + 1, w, w - 2, p[2]);
    fill(a + 1, y + w, w - 2, 5, p[0]);
    fill(a + 1, y + w, w - 2, 4, p[1]);
    fill(a, y + w, w, 1, p[2]);
  }
}
function facade(shop) {
  const p = dayStone,
    w = shop ? 96 : 80,
    c = shop ? 40 : 24;
  rim(1, 22, w - 2, 58, p);
  wash(3, 32, w - 7, 44, [p[2], p[5], p[4]]);
  rim(3, 15, w - 9, 15, p);
  strip(2, 20, w - 6, tile);
  rim(0, 27, w, 5, p);
  fill(1, 32, w - 2, 4, '#88404756');
  for (let i = 0; i < 85; i++)
    fill(5 + int(w - 11), 39 + int(36), 2 + int(3), 1, pick([p[5], p[3]]));
  for (let x of [4, w - 9]) {
    rim(x, 31, 6, 45, p);
    rim(x - 1, 71, 8, 7, p);
    rim(x - 1, 31, 8, 5, p);
  }
  for (let i = 0; i < 4; i++) arch(c, 79, 14 - i, 37 - i, [lit, p[1], gold, dark][i]);
  for (let j = -8; j < 9; j += 4) {
    fill(c + j, 54, 3, 24, p[1]);
    fill(c + j, 54, 1, 23, p[2]);
  }
  for (let x of [c - 4, c + 4]) diamond(x, 66, 1, sun);
  rim(c - 12, 76, 25, 4, p);
  if (shop) {
    rim(52, 0, 14, 23, p);
    rim(50, 1, 18, 4, p);
    arch(73, 71, 12, 30, p[1]);
    arch(73, 71, 10, 27, dark);
    for (let j = 0; j < 4; j++) oval(73, 69 - j * 3, 9 - j, 4 - j, gold);
    awning(9, 32, 9, 8);
    rim(8, 47, 19, 14, tile);
    oval(17, 54, 6, 3, copper);
    oval(16, 53, 6, 3, sun);
    for (let j = -1; j <= 1; j++) line(16 + 3 * j, 51, 18 + 3 * j, 53, copper);
    glow(73, 70, 19, gold, 0.45);
    for (let j = 0; j < 22; j++) dot(33 + int(18), 76 + int(4), lit);
  } else {
    windowAt(54, 59, 8, 21, p);
    rim(40, 60, 28, 7, tile);
    bush(53, 57, 11, 4, jade, true);
    for (let x of [14, 39, 65]) bush(x, 14, 11, 5, jade, true);
    for (let x of [5, 72]) rim(x, 11, 6, 10, p);
    strip(12, 36, 25, tile);
  }
}

export const firstPlaces = [
  'bedroom',
  'downstairs',
  'bakery',
  'village-corner',
  'spring',
  'spring-cave',
  'north-road',
  'palm-groves',
];

// Compose against the original map, retaining walkable squares, speech, saves and doors.
// One drawing operation owns each new sprite's bounds, depth and animation in both viewers.
export function dress(base) {
  if (!firstPlaces.includes(base.id)) return base;
  const p = {
    ...base,
    people: [...base.people],
    objects: base.objects.map((o) => ({ ...o })),
    looks: [...base.looks],
  };
  const w = p.width * 16,
    h = p.height * 16;
  const add = (name, x, y, width, height, depth, draw, when, n = 1, fps = 5) => {
    const canvas = sheet(width, height, n, draw);
    p.objects.push({
      name,
      kind: 'detail',
      x,
      y,
      depth,
      when,
      canvas,
      fps,
      frames: Array.from({ length: n }, (_, i) => [i * width, 0, width, height]),
    });
  };
  const remove = (name) => {
    p.objects = p.objects.filter((o) => o.name !== name);
  };
  const floor = -80000,
    light = 9000;
  if (p.id === 'bedroom') {
    add('Sunrise through the lattice', 0, 0, w, h, floor, () => {
      strip(0, 2, w, tile);
      for (let x of [6, 20, 34, 91, 126, 141, 155]) {
        diamond(x, 16, 3, dayStone[2]);
        diamond(x, 16, 2, sun);
      }
      for (let i = 0; i < 3; i++) arch(108, 37, 13 - i, 28 - i, [lit, copper, ink][i]);
      arch(108, 36, 10, 25, tile[5]);
      oval(111, 20, 4, 4, lit);
      fill(98, 26, 21, 10, dayStone[4]);
      awning(98, 25, 7, 3);
      rim(94, 35, 29, 4, dayStone);
      for (let x of [102, 113]) {
        fill(x, 15, 2, 20, dark);
        fill(x, 15, 1, 20, copper);
      }
      for (let x of [93, 120]) {
        fill(x, 12, 4, 20, tile[1]);
        fill(x, 13, 2, 16, tile[4]);
        fill(x, 24, 4, 2, gold);
      }
      for (let i = 0; i < 72; i++) {
        for (let j = 0; j < 3; j++) fill(98 + 8 * j + i * 0.47, 39 + i, 6, 1, '#ffda822e');
      }
      for (let x of [12, 42, 86])
        for (let y of [66, 92, 116]) rosette(x, y, 4, dayStone[1], dayStone[3], sun);
      rim(126, 43, 32, 4, dayStone);
      rim(126, 43, 4, 22, dayStone);
      for (let i = 0; i < 5; i++) fill(131 + i * 5, 48 + i * 2, 5, 1, sun);
    });
    add('Bed quilt', 9, 102, 18, 13, 123, () => {
      strip(0, 2, 18, tile);
      rosette(8, 6, 6, sun, tile[2], lit);
    });
    add(
      'Candle on desk',
      72,
      24,
      11,
      10,
      62,
      (i) => {
        oval(5, 6, 1, 2 + (i % 2), gold);
        fill(5, 6, 1, 3, lit);
        glow(5, 6, 6, gold, 0.6);
      },
      null,
      3
    );
    add(
      'Morning dust',
      0,
      0,
      w,
      h,
      light,
      (i) => {
        glow(109, 25, 52, sun, 0.34);
        glow(77, 31, 19, gold, 0.46);
        for (let j = 0; j < 16; j++) dot(98 + int(20) + j * 2, 35 + ((7 * j + i) % 48), lit);
      },
      null,
      12,
      4
    );
  }
  if (p.id === 'downstairs') {
    remove('storage jars');
    add('Herbs in a tiled trough', 144, 106, 32, 22, 128, () => {
      rim(0, 11, 32, 11, dayStone);
      strip(1, 12, 30, tile);
      bush(15, 8, 12, 5, jade, true);
    });
    p.objects.find((o) => o.name === 'bread basket').when = 'delivered';
    add(
      'Empty bread basket',
      67,
      33,
      15,
      8,
      301,
      () => {
        oval(7, 4, 7, 3, copper);
        oval(7, 3, 7, 3, gold);
        oval(7, 2, 6, 2, dayStone[0]);
        for (let x = 2; x < 14; x += 3) fill(x, 5, 1, 2, sun);
      },
      '!delivered'
    );
    add(
      'Cup from Fatima',
      98,
      83,
      6,
      8,
      303,
      () => {
        rim(0, 2, 6, 6, tile);
        fill(0, 1, 6, 2, lit);
        fill(1, 1, 4, 1, tile[4]);
      },
      'delivered&cup'
    );
    add('Morning', 0, 0, w, h, light, () => {
      glow(39, 47, 39, gold, 0.39);
      glow(99, 20, 36, sun, 0.44);
      glow(88, 135, 26, lit, 0.3);
      for (let i = 0; i < 75; i++) fill(89 + R(i * 0.55), 28 + i, 19, 1, '#ffe19421');
    });
  }
  if (p.id === 'bakery') {
    add('Oven tiles', 112, 49, 50, 8, 62, () => strip(0, 0, 50, tile));
    add(
      'Steam from the loaves',
      51,
      58,
      60,
      24,
      101,
      (i) => {
        for (let j = 0; j < 3; j++)
          for (let k = 0; k < 10; k++) {
            const y = (k + i + j * 4) % 16;
            fill(5 + j * 22 + sin(y * 0.6) * 2, 22 - y, 2, 1, '#fff4cf55');
          }
      },
      null,
      16,
      6
    );
    add(
      'Light from the oven',
      0,
      0,
      w,
      h,
      light,
      (i) => {
        glow(137, 44, 50, gold, 0.44 + sin(i) * 0.05);
        glow(88, 118, 43, sun, 0.34);
      },
      null,
      6
    );
  }
  if (p.id === 'village-corner') {
    for (const [name, x, shop] of [
      ["Amal's house", 16, false],
      ["Fatima's bakery", 144, true],
    ]) {
      remove(name);
      add(name, x, 16, shop ? 96 : 80, 80, 96, () => facade(shop));
    }
    add(
      'Sami’s sandals',
      179,
      126,
      18,
      16,
      135,
      () => {
        for (let x of [5, 12]) {
          oval(x, 9, 3, 5, dayStone[0]);
          oval(x, 8, 2, 4, copper);
          line(x - 2, 8, x, 6, sun);
          line(x, 6, x + 2, 8, gold);
          fill(x - 2, 10, 5, 1, tile[4]);
        }
      },
      'gaveWater&!guidedSami'
    );
    for (const x of [40, 184]) {
      add(
        'Opening door',
        x - 10,
        69,
        21,
        23,
        97,
        (i) => {
          if (i === 0) return;
          fill(10 - i * 2, 0, 1 + i * 4, 23, ink);
          fill(10 - i * 2, 0, 1, 22, dayStone[0]);
          fill(10 + i * 2, 0, 1, 22, dayStone[0]);
          fill(10 - i * 2, 22, 1 + i * 4, 1, dayStone[2]);
        },
        null,
        5
      );
      p.objects.at(-1).doorX = (x - 8) / 16;
    }
    add('The bread lane', 0, 0, w, h, floor, () => {
      const sand = ['#be8462', '#eeb682', '#f3c690', '#f6cd98', '#ffe5ac'];
      paving(24, 96, 177, 32, sand);
      paving(56, 128, 32, 104, sand);
      paving(88, 200, 72, 32, sand);
      for (let y of [97, 125]) fill(24, y, 176, 2, dayStone[2]);
      for (let x of [40, 72, 120, 184]) rosette(x, 111, 9, copper, sun, tile[3]);
      for (let y of [150, 181, 214]) rosette(72, y, 6, copper, sun, tile[3]);
      for (let x of [40, 184]) {
        rim(x - 13, 94, 27, 6, dayStone);
        rim(x - 16, 99, 33, 4, dayStone);
      }
      for (let j = 0; j < 44; j++) dot(168 + int(34), 99 + int(24), lit);
      for (let x = 0; x < w; x += 9) if (x < 250 || x > 295) bush(x, 18, 6, 3, jade, x % 3 === 0);
      for (let x of [26, 86, 159, 232, 310, 405, 465]) bush(x, 12, 12, 7, jade, true);
      for (let x of [40, 184]) glow(x, 99, 38, sun, 0.23);
    });
    for (const o of p.objects.filter((o) => o.name === 'date palm')) {
      add('Date palm', o.x - 20, o.y - 14, 76, 84, o.depth, () => palm(36, 75));
    }
    remove('date palm');
    for (const [x, y, row, name] of [
      [10, 6, 14, 'Salma'],
      [8, 6, 7, 'Ali'],
      [6, 7, 16, 'Layla'],
    ]) {
      p.people.push({
        x,
        y,
        row,
        id: 'queue' + x,
        name,
        dir: 'right',
        when: '!bread',
        talk: ['Smell that? The first loaves are out. Follow the stripes to Fatima’s door.'],
      });
    }
    for (const live of [false, true]) {
      add(
        'Mill wheel on the channel',
        79,
        233,
        31,
        38,
        269,
        (i) => {
          rim(12, 16, 7, 22, dayStone);
          for (let a = 0; a < 128; a++)
            for (let r = 11; r <= 14; r++)
              dot(15 + cos(a / 20) * r, 17 + sin(a / 20) * r, r === 13 ? gold : dayStone[0]);
          for (let a = 0; a < 8; a++) {
            const t = ((a + i / 8) * PI) / 4;
            line(15, 17, 15 + cos(t) * 13, 17 + sin(t) * 13, dark, 2);
            line(15, 17, 15 + cos(t) * 13, 17 + sin(t) * 13, copper);
          }
          diamond(15, 17, 3, tile[1]);
          diamond(15, 17, 2, sun);
          if (live) for (let j = 0; j < 9; j++) fill(int(27), 32 + ((i + int(5)) % 5), 3, 1, lit);
        },
        live ? 'springFlowing' : '!springFlowing',
        live ? 8 : 1,
        9
      );
    }
    add('Flowering vines on the gate', 241, 0, 64, 19, 31, () => {
      for (let x of [6, 56]) bush(x, 5, 7, 6, jade, true);
    });
    // The front of the wheel rises one square above the original channel.
    // Nobody can stand hidden inside its spokes, including after restoring an old save.
    const rimSquares = [[5, 15], [6, 15]];
    p.solid = [...p.solid, ...rimSquares];
    p.looks.unshift({
      name: 'wheel',
      squares: [
        ...rimSquares,
        [5, 16],
        [6, 16],
      ],
      word: 'maa',
      text: 'The wheel beside the washing line.',
    });
  }
  if (p.id === 'spring') {
    for (const o of p.objects.filter((o) => o.name === 'date palm')) {
      add('Spring palm', o.x - 20, o.depth - 80, 80, 86, o.depth, () =>
        palm(36, 76, o.x > 580 ? -1 : 1)
      );
    }
    remove('date palm');
    const stone = ['#9c735b', '#d7a377', '#e2b887', '#ecc491', '#f6daa8'];
    add('The gardeners’ footpath', 512, 168, 156, 254, floor, () => {
      paving(0, 8, 102, 16, stone);
      paving(80, 24, 26, 48, stone);
      paving(15, 56, 106, 24, stone);
      paving(60, 80, 22, 80, stone);
      paving(64, 160, 16, 88, stone);
      for (let [x, y] of [
        [9, 16],
        [92, 16],
        [92, 67],
        [31, 67],
        [71, 126],
      ])
        rosette(x, y, 6, dayStone[1], sun, tile[2]);
      for (let j = 0; j < 120; j++) {
        const y = int(145),
          x = int(130);
        if (y < 6 || (y > 80 && x > 90) || (y > 82 && x < 54))
          fill(x, y, 2 + int(3), 1, pick([stone[2], stone[3], dayStone[2]]));
      }
      for (let j = 0; j < 26; j++) diamond(8 + int(80), 9 + int(13), 1, pick(rose.slice(1, 5)));
    });
    add('Shade for the herb table', 564, 135, 57, 88, 223, () => {
      for (let x of [13, 39]) {
        rim(x, 29, 5, 55, dayStone);
        for (let y of [38, 45, 50]) fill(x, y, 5, 2, tile[3]);
        rim(x - 1, 33, 7, 4, dayStone);
      }
      rim(5, 24, 48, 9, dayStone);
      strip(6, 26, 46, tile);
      for (let i = 0; i < 7; i++) bush(8 + i * 7, 19 + int(5), 7, 8, jade, true);
      for (let i = 0; i < 5; i++) bush(10 + i * 9, 12 + int(3), 8, 6, jade, i % 2 === 0);
      for (let x of [6, 50]) {
        for (let i = 0; i < 18; i++) fill(x + int(4) - 2, 28 + i, 2, 2, pick(jade.slice(1, 5)));
        diamond(x, 46, 2, rose[2]);
      }
    });
    for (const live of [false, true]) {
      add(
        'Irrigation between the stones',
        513,
        189,
        132,
        49,
        floor + 1,
        (i) => {
          for (const [a, b] of [
            [0, 28],
            [45, 60],
            [96, 122],
          ]) {
            fill(a, 0, b - a, 6, dayStone[1]);
            fill(a, 1, b - a, 4, live ? tile[2] : dayStone[2]);
            for (let x = a + 1; x < b - 3; x += 6)
              fill(x + (i % 3), 2 + (x % 2), 2, 1, live ? tile[5] : dayStone[3]);
          }
          fill(118, 0, 6, 7, dayStone[1]);
          fill(119, 1, 4, 6, live ? tile[3] : dayStone[2]);
          for (let y = 35; y < 48; y += 4)
            fill(116 + int(7), y, 2, 1, live ? tile[5] : dayStone[3]);
        },
        live ? 'springFlowing' : '!springFlowing',
        live ? 6 : 1
      );
      for (let y of [336, 384])
        for (let x of [528, 592])
          add(
            'Herbs under the palms',
            x,
            y - 4,
            48,
            36,
            y + 32,
            () => {
              for (let k = 0; k < 3; k++)
                for (let j = 0; j < 4; j++)
                  bush(
                    6 + 12 * j,
                    8 + k * 11,
                    live ? 5 : 3,
                    live ? 4 : 2,
                    live ? jade : leaves,
                    live && k === 1
                  );
            },
            live ? 'springFlowing' : '!springFlowing'
          );
    }
    for (const o of p.objects.filter((o) => o.name === 'bush')) {
      add('Bankside flowers', o.x - 8, o.y - 9, 32, 25, o.depth, () =>
        bush(16, 14, 12, 7, jade, true)
      );
    }
    add(
      'Reflections below the falls',
      319,
      98,
      176,
      112,
      floor + 3,
      (i) => {
        for (let j = 0; j < 66; j++) {
          const x = 6 + int(149),
            y = int(100);
          if (x > 98 && y < 83) continue;
          ctx.globalAlpha = 0.22 + 0.18 * sin(((i + j) * PI) / 4);
          fill(x + R(2 * cos(((i + j) * PI) / 4)), y, 3 + (j % 7), 1, lit);
        }
        ctx.globalAlpha = 1;
      },
      null,
      8,
      5
    );

    add('Hanging gardens', 0, 0, w, 96, -60000, () => {
      for (let x = 0; x < w; x += 10) {
        const l = 7 + int(21);
        bush(x, 1, 11, l, jade, true);
        for (let j = 0; j < l; j++) if (int(2)) fill(x, l + j, 2, 3, jade[int(5)]);
      }
      for (let x of [294, 316, 465, 481, 502]) bush(x, 79, 12, 9, jade, true);
    });
    add(
      'Curtain across the cave',
      415,
      16,
      45,
      84,
      98,
      (i) => {
        for (let x = 1; x < 43; x++) {
          const centre = x > 13 && x < 36;
          ctx.globalAlpha = centre ? 0.46 : 0.9;
          fill(x, 0, 1, 80, x % 6 ? tile[4] : tile[5]);
          for (let j = 0; j < 4; j++) fill(x, (int(75) + i * 4) % 76, 1, 4, lit);
        }
        ctx.globalAlpha = 1;
        for (let j = 0; j < 55; j++)
          oval(int(44), 78 + int(5) - (i % 2), 2, 1, pick([tile[5], lit]));
      },
      null,
      10,
      8
    );
    add(
      'Mist',
      287,
      0,
      200,
      138,
      120,
      (i) => {
        glow(103, 85, 91, tile[5], 0.21);
        for (let j = 0; j < 55; j++) dot(30 + int(142), 104 - ((int(28) + i) % 28), lit);
      },
      null,
      10
    );
  }
  if (p.id === 'spring-cave') {
    add('Light reflected off the pool', 0, 0, w, h, light, () => {
      fill(0, 0, w, h, '#15124a44');
      glow(43, 85, 55, tile[4], 0.37);
      glow(88, 26, 25, sun, 0.44);
      for (let x of [56, 152]) {
        fill(x, 0, 1, 27, dark);
        glow(x, 32, 25, gold, 0.54);
      }
    });
  }
  if (['bedroom', 'bakery', 'downstairs'].includes(p.id)) {
    add('Cool edge shadows', 0, 0, w, h, light, () => {
      for (let j = 0; j < 15; j++) {
        fill(j, j, 1, h - j * 2, '#31174109');
        fill(w - 1 - j, j, 1, h - j * 2, '#31174112');
        fill(j, h - j - 1, w - j * 2, 1, '#31174111');
      }
    });
  }
  if (p.id === 'north-road' || p.id === 'palm-groves') {
    const farm = p.id === 'palm-groves';
    const sand = ['#bd875a', '#e0ad73', '#ecc68e', '#edc281', '#ffe6b6'];
    // Keep the cast, harvest markers, palm feet and all original path squares.
    for (const o of p.objects.filter((o) => o.name === 'date palm')) {
      const neighbour = p.people.find(
        (q) =>
          Math.abs(q.y * 16 + 3 - (o.depth - 53)) < 26 && Math.abs(q.x * 16 + 8 - (o.x + 16)) < 44
      );
      const flip = neighbour
        ? neighbour.x * 16 + 8 < o.x + 16
          ? -1
          : 1
        : (o.x + o.depth) % 48 === 0
          ? -1
          : 1;
      add('Date palm', o.x - 24, o.depth - 80, 80, 85, o.depth, () => {
        palm(40, 76, flip);
        if ((o.x + o.depth) % 5 < 2) bush(41, 76, 10, 4, jade, false);
      });
    }
    remove('date palm');
    for (const o of p.objects.filter((o) => o.name === 'bush')) {
      add('Roadside sage', o.x - 8, o.y - 10, 32, 26, o.depth, () =>
        bush(15, 14, 11, 7, jade, o.x % 3 === 0)
      );
    }
    if (!farm) {
      add('Caravan tracks', 0, 0, w, h, floor, () => {
        for (let y = 0; y < 398; y++) {
          const centre = R(204 + Math.min(1, Math.max(0, (y - 173) / 145)) * 67);
          for (const offset of [-13, 13]) {
            if (int(6)) fill(centre + offset, y, 3, 1, dayStone[2]);
            if (int(3)) fill(centre + offset - 1, y, 1, 1, sand[4]);
          }
          if (y % 13 === 3) {
            const a = centre + (y % 2 ? 3 : -3);
            oval(a, y, 1, 2, dayStone[2]);
            fill(a - 1, y - 4, 3, 1, dayStone[2]);
          }
          if (y % 39 === 1)
            for (let k = 0; k < 12; k++) fill(centre - 24 + int(48), y + int(9), 2, 1, pick(sand));
        }
        for (let y of [30, 103, 370]) {
          const x = y === 370 ? 247 : 184;
          paving(x, y, 48, 16, sand);
          strip(x, y, 48, dayStone);
          rosette(x + 24, y + 8, 7, copper, sun, tile[2]);
        }
        // A second set of tracks leads from the road to the shaded trough.
        for (let i = 0; i < 23; i++)
          oval(231 - 6 * i, 285 + R(sin(i / 6) * 16) + (i % 2 ? 3 : 0), 2, 1, sand[0]);
        for (let i = 0; i < 50; i++)
          fill(392 + int(149), 142 + int(72), 2, 1, pick([gold, lit, copper]));
      });
      for (const o of p.objects.filter((o) => o.name === 'standing stone')) {
        const ht = o.frame[3];
        add('Tiled capstone', o.x - 3, o.y, 26, ht, o.depth + 1, () => {
          rim(0, 0, 26, 7, dayStone);
          strip(3, 7, 20, tile);
          fill(6, 16, 2, ht - 23, dayStone[5]);
          rim(1, ht - 6, 24, 6, dayStone);
          diamond(13, 23, 5, copper);
          diamond(13, 23, 3, sun);
          diamond(13, 23, 2, tile[2]);
          for (let j = 0; j < 6; j++) dot(11 + int(10), 29 + int(10), dayStone[2]);
        });
      }
      add('Shade of the crossing', 177, 0, 60, 130, floor + 1, () => {
        ctx.globalAlpha = 0.23;
        for (let y of [42, 112]) for (let j = 0; j < 12; j++) fill(0, y + j, 52 - j * 3, 1, ink);
      });
      add('Light on the north road', 0, 0, w, h, light, () => {
        glow(346, 76, 148, sun, 0.21);
        glow(112, 276, 73, lit, 0.15);
      });
    } else {
      add('Omar’s threshing yard', 328, 96, 289, 96, floor, () => {
        paving(16, 0, 227, 24, sand);
        paving(84, 20, 48, 72, sand);
        for (let x of [32, 108, 224]) rosette(x, 11, 9, copper, sun, jade[2]);
        for (let j = 0; j < 90; j++) fill(6 + int(260), 22 + int(54), 2, 1, pick(sand.slice(1)));
      });
      for (const name of ["Omar's hut", 'date storehouse']) {
        const o = p.objects.find((q) => q.name === name),
          width = o.frame[2];
        add('Orchard eaves', o.x - 3, o.y, width + 6, o.frame[3], 97, () => {
          const b = o.frame[3];
          for (let x of [4, width - 1]) {
            rim(x, b - 38, 5, 37, dayStone);
            rim(x - 1, b - 7, 7, 7, dayStone);
          }
          rim(0, b - 45, width + 6, 8, dayStone);
          strip(2, b - 44, width + 2, jade);
          for (let j = 0; j < width / 8; j++) fill(4 + j * 8, b - 37, 4, 4, copper);
          for (let x of [7, width - 8]) bush(x, b - 49, 8, 5, jade, true);
          if (width === 80)
            for (let j = 0; j < 3; j++) {
              const u = 46 + j * 7;
              fill(u, b - 34, 1, 9, dark);
              for (let k = 0; k < 13; k++)
                fill(u - 2 + int(5), b - 27 + int(9), 2, 2, pick([rose[0], copper, gold]));
            }
        });
      }
      add('Sluice bridge', 414, 476, 52, 24, -98000, () => {
        for (let j = 0; j < 8; j++) {
          rim(j * 6 + 2, 3, 7, 18, dayStone);
          dot(5 + j * 6, 6, dark);
          dot(5 + j * 6, 18, dark);
        }
        for (let x of [0, 47]) for (let y of [0, 17]) rim(x, y, 5, 7, tile);
      });
      add('Old palm crown', 345, 272, 80, 84, 353, () => {
        palm(39, 76, -1);
        bush(38, 75, 12, 5, jade, true);
      });
      remove('the old palm');
      for (const o of p.objects.filter(
        (o) => o.name === 'seedling bed' && o.when === 'channelOpen'
      )) {
        add(
          'Watered seedlings',
          o.x,
          o.y - 4,
          64,
          36,
          o.depth + 1,
          () => {
            for (let j = 0; j < 3; j++)
              for (let k = 0; k < 5; k++)
                bush(6 + 12 * k, 7 + j * 11, 4, 4, jade, (j + k + o.x) % 4 === 0);
          },
          'channelOpen'
        );
      }
      for (let x of [21, 236, 470]) {
        add('Patches of shade', x, 178, 156, 255, floor + 3, () => {
          for (let y = 0; y < 225; y += 64) {
            ctx.globalAlpha = 0.12;
            oval(86, y + 29, 64, 15, ink);
            for (let j = 0; j < 50; j++) fill(27 + int(108), y + 17 + int(26), 3, 2, ink);
          }
        });
      }
    }
  }
  return p;
}
