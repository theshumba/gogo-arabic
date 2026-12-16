// The seafront is painted in GoGo's native 16 pixel units. All source
// coordinates below are integers. The walk cycle comes from the opening.
window.seafront = function seafront(canvas, cast, still, capture) {
  const w = 384,
    h = 112;
  canvas.width = w;
  canvas.height = h;
  const colors = {
    midnight: '#100f2e',
    night: '#1a1642',
    star: '#ffefc3',
    milk: '#fffcdc',
    haze: '#63528a',
    wisp: '#ac7297',
    dusk: '#e27880',
    amber: '#fdba69',
    mountain: '#594374',
    peak: '#865284',
    cliff: '#433565',
    low: '#31295a',
    ridge: '#c56c88',
    sea: '#224062',
    wave: '#34708a',
    mist: '#56a4a1',
    aqua: '#86e4c8',
    spark: '#b1f7dc',
    leaf: '#135464',
    palm: '#133451',
    peacock: '#20747b',
    frond: '#469b82',
    moss: '#87b66b',
    ink: '#14142e',
    shade: '#261d3c',
    board: '#452445',
    edge: '#723850',
    wood: '#ac5949',
    brass: '#e68c46',
    gold: '#ffc252',
    shine: '#ffdf86',
    paper: '#fff6c2',
    lamp: '#fff7bb',
    brick: '#914856',
    wall: '#ce7666',
    plaster: '#fca974',
    stone: '#5e435f',
    cut: '#976073',
    tile: '#196282',
    gem: '#24a4ab',
    turquoise: '#53dbc5',
    ruby: '#b23946',
    coral: '#fa5b58',
  };
  const ctx = canvas.getContext('2d'),
    layer = document.createElement('canvas');
  layer.width = w;
  layer.height = h;
  let g = layer.getContext('2d');
  let seed = 71;
  function random(n) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return Math.floor((n * seed) / 4294967296);
  }
  function r(x, y, a, b, c) {
    if (!(a && b)) return;
    g.fillStyle = colors[c] || c;
    g.fillRect(Math.round(x), Math.round(y), Math.round(a), Math.round(b));
  }
  const dot = (x, y, c) => r(x, y, 1, 1, c),
    bar = (x, y, a, c) => r(x, y, a, 1, c);
  function glow(x, y, sz, c, a = 0.4) {
    const rad = g.createRadialGradient(x, y, 0, x, y, sz);
    rad.addColorStop(0, colors[c]);
    rad.addColorStop(1, 'transparent');
    g.globalAlpha = a;
    g.fillStyle = rad;
    g.fillRect(x - sz, y - sz, sz * 2, sz * 2);
    g.globalAlpha = 1;
  }
  function fade(y, b, ...list) {
    const f = g.createLinearGradient(0, y, 0, y + b);
    list.forEach((c, j) => f.addColorStop(j / (list.length - 1), colors[c]));
    g.fillStyle = f;
    g.fillRect(0, y, w, b);
  }
  function point(x, y, n, c) {
    for (let i = -n; i <= n; i++) bar(x - n + Math.abs(i), y + i, (n - Math.abs(i)) * 2 + 1, c);
  }
  function dome(x, y, n, c, edge) {
    for (let i = 0; i <= n; i++) {
      const v = Math.round(Math.sqrt(n * n - i * i));
      bar(x - v, y - i, v * 2 + 1, c);
      bar(x - v, y - i, Math.min(v + 1, Math.ceil(v * 0.55)), edge);
    }
  }
  function mark(name, x, y, a, b) {
    capture?.(name, x, y, a, b);
  }
  const lights = [],
    stars = [];
  fade(0, 65, 'midnight', 'night', 'cliff', 'haze', 'wisp', 'dusk', 'amber');
  glow(180, 53, 85, 'amber', 0.42);
  for (let i = 0; i < 125; i++) {
    const x = random(w),
      y = random(42);
    dot(x, y, ['haze', 'wisp', 'peak', 'star', 'mist'][random(5)]);
    if (i % 6 === 0) stars.push([x, y, random(24)]);
  }
  for (const [x, y] of [
    [47, 12],
    [136, 17],
    [256, 10],
    [189, 8],
    [358, 14],
    [15, 8],
  ]) {
    bar(x - 1, y, 3, 'wisp');
    r(x, y - 1, 1, 3, 'wisp');
    dot(x, y, 'milk');
    glow(x, y, 4, 'star', 0.24);
  }
  for (let j = 0; j < 28; j++) {
    const x = random(388) - 12,
      y = random(19) + 22;
    g.globalAlpha = 0.42;
    bar(x - 4, y + 2, 19 + random(20), 'wisp');
    for (let t = 0; t < 5; t++) bar(x + random(12), y + random(3), 6 + random(18), 'wisp');
    g.globalAlpha = 0.23;
    bar(x + 2, y + 3, 10 + random(8), 'amber');
    g.globalAlpha = 1;
  }
  // A cut-out crescent preserves the painted sky behind it.
  glow(163, 24, 31, 'amber', 0.33);
  for (let x = -13; x <= 13; x++)
    for (let y = -13; y <= 13; y++) {
      if (x * x + y * y <= 164 && (x - 5) ** 2 + (y + 5) ** 2 > 142)
        dot(163 + x, 24 + y, y > 10 ? 'shine' : 'paper');
    }
  mark('Moon', 150, 11, 26, 26);
  function crags(nodes, c, d) {
    for (let i = 1; i < nodes.length; i++) {
      const [x, a] = nodes[i - 1],
        [end, b] = nodes[i];
      for (let j = x; j < end; j++) {
        const top = Math.round(
          a + ((b - a) * (j - x)) / (end - x) + Math.sin(j * 0.45) * 1.2 + random(2)
        );
        r(j, top, 1, 63 - top, c);
        if (b > a && !random(3)) r(j, top, 1, random(5), d);
        if (a > b) r(j, top, 1, 1 + random(3), d);
      }
    }
  }
  crags(
    [
      [0, 43],
      [56, 30],
      [87, 47],
      [114, 37],
      [139, 53],
      [171, 47],
      [188, 53],
      [226, 28],
      [237, 34],
      [253, 20],
      [293, 46],
      [337, 26],
      [384, 38],
    ],
    'peak',
    'ridge'
  );
  crags(
    [
      [0, 36],
      [47, 46],
      [76, 38],
      [112, 56],
      [134, 45],
      [174, 58],
      [197, 52],
      [215, 44],
      [219, 44],
      [236, 32],
      [253, 48],
      [270, 35],
      [294, 46],
      [337, 32],
      [384, 27],
    ],
    'mountain',
    'haze'
  );
  crags(
    [
      [0, 45],
      [94, 41],
      [122, 54],
      [146, 49],
      [173, 56],
      [205, 56],
      [228, 48],
      [261, 45],
      [292, 54],
      [384, 47],
    ],
    'cliff',
    'mountain'
  );
  for (let x = 0; x < w; ) {
    const a = random(7) + 2,
      y = random(9) + 51;
    r(x, y, a, 65 - y, 'low');
    if (!random(3)) dome(x + (a >> 1), y, a >> 1, 'low', 'cliff');
    if (!random(4)) r(x + 1, y - 4, 2, 5, 'low');
    for (let i = 0; i < 4; i++) dot(x + random(a), y + random(5), random(2) ? 'wood' : 'gold');
    x += a;
  }
  fade(62, 26, 'wave', 'sea', 'low', 'night');
  for (let j = 0; j < 500; j++) {
    const y = 62 + random(26),
      x = random(w);
    bar(x, y, 1 + random(6), ['sea', 'wave', 'cliff', 'haze', 'low'][random(5)]);
  }
  for (let j = 0; j < 32; j++) {
    const y = 62 + random(22),
      d = 2 + Math.floor((y - 62) * 0.57);
    bar(163 + random(d * 2) - d, y, 1 + random(7), ['wall', 'wisp', 'paper', 'gold'][random(4)]);
  }
  function reflect(x, n) {
    for (let i = 0; i < 10; i++)
      bar(
        x + random(n * 2) - n,
        63 + random(17),
        1 + random(4),
        ['wall', 'cut', 'gold', 'wave', 'wood'][random(5)]
      );
  }
  function arch(x, y, width, height, frame, core) {
    r(x, y + 2, width, height - 2, frame);
    bar(x + 1, y + 1, width - 2, frame);
    bar(x + 2, y, width - 4, frame);
    r(x + 1, y + 3, width - 2, height - 3, core);
    bar(x + 2, y + 2, width - 4, core);
  }
  function pane(x, y, open = true) {
    arch(x - 2, y, 5, 8, 'ink', open ? 'gold' : 'cliff');
    if (open) {
      r(x - 1, y + 3, 1, 4, 'paper');
      r(x, y + 3, 1, 5, 'brass');
      bar(x - 1, y + 5, 3, 'brass');
      lights.push([x, y + 4]);
    }
    bar(x - 2, y + 8, 5, 'plaster');
  }
  function home(x, y, a, b, face) {
    r(x, y, a, b, 'shade');
    r(x + 1, y + 1, a - 2, b - 2, 'edge');
    r(x + 1, y + 1, Math.floor(a * 0.7), b - 2, face);
    r(x + 1, y + 2, 1, b - 4, 'plaster');
    for (let j = 0; j < a / 2; j++) {
      const ix = x + 2 + random(a - 5),
        iy = y + 3 + random(b - 5);
      bar(ix, iy, random(3), random(2) ? 'wood' : 'edge');
    }
    r(x - 1, y, a + 2, 3, 'board');
    bar(x - 1, y, a + 2, 'wall');
    bar(x, y - 1, a, 'plaster');
    for (let i = 4; i < a - 2; i += 7) pane(x + i, y + 5, random(3) !== 0);
  }
  function mosaic(x, y, half) {
    r(x - half, y, half * 2 + 1, 5, 'shade');
    bar(x - half, y, half * 2 + 1, 'gold');
    bar(x - half + 1, y + 4, half * 2 - 1, 'wood');
    for (let i = x - half + 2; i <= x + half - 1; i += 4) point(i, y + 2, 1, 'gem');
    for (let i = x - half + 2; i <= x + half - 1; i += 4) dot(i, y + 2, 'gold');
  }
  function roof(x, y, sz, blue = true) {
    const n = sz;
    for (let i = 0; i < n; i++) {
      const z = i / n,
        dx = Math.round(n * Math.sin(Math.pow(z, 1.2) * Math.PI * 0.55));
      const left = x - dx;
      bar(left - 1, y - n + i, dx * 2 + 3, 'ink');
      bar(left, y - n + i, dx * 2 + 1, blue ? 'tile' : 'brick');
      bar(left, y - n + i, dx + 1, blue ? 'gem' : 'wall');
      if (dx > 2) {
        bar(left, y - n + i, 2, blue ? 'turquoise' : 'shine');
        dot(x - Math.round(dx * 0.45), y - n + i, blue ? 'aqua' : 'plaster');
        dot(x + Math.round(dx * 0.65), y - n + i, blue ? 'peacock' : 'wood');
        dot(x + dx, y - n + i, 'board');
      }
    }
    r(x, y - n - 6, 1, 7, 'gold');
    point(x, y - n - 3, 1, 'gold');
    dot(x, y - n - 4, 'milk');
    bar(x - n, y - 1, n * 2 + 1, 'brass');
    bar(x - n, y, n * 2 + 1, 'gold');
  }
  function spire(x, y, b) {
    r(x - 4, y, 9, b - y, 'ink');
    r(x - 3, y, 7, b - y, 'brick');
    r(x - 3, y, 4, b - y, 'wall');
    r(x - 3, y, 1, b - y, 'shine');
    for (let z = y + 13; z < b - 7; z += 14) {
      pane(x, z - 1);
      bar(x - 4, z + 9, 9, 'board');
      bar(x - 4, z + 10, 9, 'brass');
    }
    r(x - 5, y, 11, 10, 'ink');
    r(x - 4, y, 9, 10, 'plaster');
    for (let i = -3; i <= 3; i += 3) {
      r(x + i - 1, y + 2, 3, 6, 'edge');
      r(x + i, y + 1, 1, 7, 'shine');
    }
    mosaic(x, y + 8, 6);
    roof(x, y, 5);
  }
  function plants(x, y, sz, c, d) {
    for (let k = 0; k < sz; k++) {
      const dx = random(sz * 3) - sz,
        dy = random(sz >> 1),
        n = 2 + random(4);
      dome(x + dx, y - dy, n, c, d);
      for (let j = 0; j < n; j++) dot(x + dx + random(n) - n, y - dy - random(n), d);
    }
  }
  function palm(x, y, n, left) {
    const bend = left ? -1 : 1;
    for (let i = 0; i < n; i++) {
      const a = x + Math.round(4 * bend * Math.sin((1.8 * i) / n));
      bar(a - 2, y - i, 5, 'ink');
      bar(a - 1, y - i, 2, i % 3 === 0 ? 'wood' : 'edge');
      dot(a - 1, y - i, i % 3 === 0 ? 'plaster' : 'brick');
    }
    x += 4 * bend;
    y -= n;
    for (const side of [-1, 1])
      for (let k = 0; k < 3; k++) {
        const len = 17 - k * 3 + random(5),
          lift = 5 + k * 3;
        for (let i = 0; i < len; i++) {
          const a = x + i * side,
            b = y + Math.round(i * (k === 0 ? 0.47 : 0.19) - Math.sin((i / len) * 2.9) * lift);
          r(a, b, 1, 5 + random(4) - k, 'ink');
          r(a, b, 1, 3 + random(2), 'palm');
          dot(a, b, side === -1 ? 'frond' : 'peacock');
          if (i % 3) r(a, b + 1, 1, 1 + random(3), 'leaf');
        }
      }
    for (let i = -2; i <= 2; i++)
      r(x + i, y + random(2), 1, 2 + random(3), i % 2 ? 'brass' : 'wood');
  }
  for (let x = 13; x <= 110; x += 8) reflect(x, 7);
  home(95, 51, 21, 13, 'brick');
  roof(105, 51, 9, false);
  home(74, 45, 22, 20, 'wall');
  roof(84, 44, 9);
  spire(66, 35, 64);
  home(39, 43, 23, 21, 'wall');
  home(48, 49, 26, 19, 'brick');
  for (let x = 34; x < 105; x += 5) {
    r(x, 59, 5, 5, 'ink');
    r(x, 59, 4, 3, x % 2 ? 'coral' : 'shine');
    bar(x, 62, 4, x % 2 ? 'ruby' : 'wall');
  }
  r(30, 64, 84, 4, 'shade');
  bar(31, 64, 83, 'wood');
  r(28, 68, 72, 3, 'board');
  mark('The market awnings', 34, 59, 71, 5);
  // The working ferry with sail and fluttering pennant.
  const sail = (x, y) => {
    r(x, y - 20, 1, 20, 'board');
    bar(x + 1, y - 20, 5, 'ruby');
    bar(x + 1, y - 19, 3, 'coral');
    for (let i = 0; i < 15; i++) {
      const a = Math.round(i * 0.59 + Math.sin(i * 0.18) * 2);
      bar(x - a, y - 17 + i, a, 'plaster');
      bar(x - a, y - 17 + i, a - 2 > 0 ? a - 2 : 0, 'paper');
      if (i > 3) bar(x + 1, y - 17 + i, Math.floor(i / 2), 'wall');
    }
    bar(x - 13, y - 2, 25, 'shade');
    bar(x - 12, y - 1, 22, 'wood');
    bar(x - 10, y, 18, 'ink');
    bar(x - 8, y + 1, 13, 'cliff');
    bar(x - 14, y + 2, 23, 'mist');
    bar(x - 8, y + 3, 7, 'aqua');
    mark('The ferry', x - 13, y - 20, 25, 23);
  };
  sail(196, 70);
  for (let x = 255; x < 379; x += 8) reflect(x, 7);
  home(274, 41, 82, 23, 'brick');
  for (let i = 0; i < 9; i++) arch(275 + i * 9, 49, 8, 16, 'wood', 'ink');
  for (const x of [281, 339]) {
    home(x - 10, 36, 21, 19, 'wall');
    roof(x, 36, 9);
    mosaic(x, 36, 11);
  }
  spire(263, 33, 64);
  spire(355, 29, 64);
  spire(291, 27, 60);
  spire(329, 27, 60);
  home(295, 29, 31, 35, 'plaster');
  roof(310, 28, 14);
  mosaic(310, 28, 16);
  r(296, 34, 29, 29, 'wood');
  r(297, 34, 27, 29, 'brick');
  for (let s of [298, 321]) for (let i = 0; i < 5; i++) point(s + 1, 36 + i * 5, 1, 'gold');
  arch(301, 35, 19, 29, 'ink', 'gem');
  arch(302, 37, 17, 27, 'gold', 'shade');
  arch(303, 39, 15, 25, 'ruby', 'brass');
  arch(304, 40, 13, 24, 'brass', 'gold');
  arch(305, 42, 11, 22, 'gold', 'paper');
  for (let i = 0; i < 3; i++) {
    bar(300 - i * 2, 61 + i * 2, 21 + 4 * i, 'plaster');
    bar(300 - i * 2, 62 + i * 2, 21 + 4 * i, 'edge');
  }
  glow(310, 51, 23, 'gold', 0.56);
  for (const x of [264, 350]) {
    home(x, 53, 14, 12, 'brick');
    roof(x + 7, 52, 6, false);
  }
  for (let i = 0; i < 8; i++) plants(258 + random(38) + 48 * (i % 2), 65, 8, 'palm', 'peacock');
  mark('The palace across the harbour', 255, 8, 109, 60);
  // Arches land on a stone embankment, above the reflection.
  for (let i = 0; i < 6; i++) {
    const x = 228 + i * 26;
    r(x, 61, 27, 4, 'low');
    r(x, 65, 5, 10, 'shade');
    for (let j = 0; j < 5; j++) {
      bar(x + 4, 65 + j, 5 - j, 'shade');
      bar(x + 21 + j, 65 + j, 6 - j, 'shade');
    }
    bar(x, 62, 26, 'wood');
    bar(x, 61, 26, 'shine');
    r(x, 58, 4, 4, 'ink');
    bar(x, 58, 4, 'brass');
    bar(x, 75, 7, 'cliff');
    bar(x, 76, 12, 'wave');
  }
  for (let i = 0; i < 13; i++) {
    const x = i < 6 ? random(65) : 340 + random(47);
    plants(x, 75, 14, 'palm', 'leaf');
  }
  palm(22, 80, 48, false);
  palm(47, 78, 31, true);
  palm(368, 81, 43, true);
  for (let i = 0; i < 18; i++)
    plants(
      i < 9 ? random(55) - 8 : 333 + random(47),
      84,
      12,
      'palm',
      random(2) ? 'peacock' : 'frond'
    );
  for (const side of [0, 1]) {
    const left = side ? 327 : 0;
    for (let i = 0; i < 34; i++) {
      const x = left + random(56),
        y = 74 + random(10);
      point(x, y, 1, random(2) ? 'ruby' : 'wood');
      dot(x, y, random(2) ? 'lamp' : 'coral');
    }
  }
  // A stone causeway carries the walk and the meter.
  r(0, 83, w, 29, 'ink');
  bar(0, 84, w, 'cut');
  bar(0, 85, w, 'wall');
  r(0, 86, w, 4, 'stone');
  for (let i = 0; i < w; i += 13) {
    bar(i, 86, 10, 'cut');
    r(i + 11, 85, 1, 3, 'board');
    bar(i + 4, 89, 11, 'shade');
  }
  fade(92, 20, 'shade', 'night');
  for (let x of [11, 372]) {
    r(x - 2, 56, 5, 29, 'ink');
    r(x - 1, 56, 2, 28, 'wood');
    r(x - 4, 51, 9, 11, 'ink');
    r(x - 3, 52, 7, 8, 'brass');
    r(x - 2, 52, 5, 7, 'paper');
    r(x - 1, 54, 3, 5, 'lamp');
    bar(x - 5, 51, 11, 'gold');
    bar(x - 5, 61, 11, 'brass');
    point(x, 49, 3, 'ink');
    bar(x - 2, 50, 5, 'brass');
    r(x, 44, 1, 4, 'gold');
    r(x - 4, 81, 9, 4, 'edge');
    bar(x - 4, 81, 9, 'gold');
    bar(x - 2, 82, 5, 'wood');
    glow(x, 56, 18, 'gold');
    lights.push([x, 55]);
    mark('Pier lantern', x - 4, 44, 9, 41);
  }
  // The line itself is a brass setting, with a small stone for each milestone.
  const left = 14,
    right = 369,
    span = right - left;
  r(left - 4, 92, span + 9, 15, 'ink');
  r(left - 3, 93, span + 7, 13, 'wood');
  r(left - 2, 94, span + 5, 11, 'brass');
  r(left - 1, 95, span + 3, 9, 'ink');
  r(left, 96, span + 1, 7, 'night');
  bar(left, 105, span + 1, 'edge');
  for (let x of [left - 4, right + 4]) {
    point(x, 99, 7, 'ink');
    point(x, 99, 6, 'brass');
    point(x, 99, 5, 'board');
    point(x, 99, 3, 'tile');
    point(x, 99, 2, 'gem');
    dot(x - 1, 98, 'milk');
  }
  mark('The brass rail', left - 4, 92, span + 9, 15);
  for (const [x, y] of lights) glow(x, y, 6, 'gold', 0.25);
  g = ctx;
  function draw(ratio, t, step, way = 1) {
    ctx.drawImage(layer, 0, 0);
    for (const [x, y, j] of stars) {
      const d = (t + j) % 38;
      if (d < 15) dot(x, y, d < 4 ? 'milk' : d < 8 ? 'star' : 'wisp');
      if (d < 2) {
        bar(x - 1, y, 3, 'star');
        r(x, y - 1, 1, 3, 'star');
        dot(x, y, 'milk');
      }
    }
    for (let i = 0; i < 18; i++) {
      const x = 90 + ((23 * i + Math.floor((t + i) / 5)) % 227),
        y = 69 + ((3 * i) % 11);
      if ((t + i * 5) % 26 < 15 && x > 102 && x < 284)
        bar(x, y, (i % 3) + 1, i % 4 ? 'mist' : 'shine');
    }
    const fill = Math.round(ratio * span),
      end = left + fill;
    const x = Math.round(19 + 346 * ratio);
    r(left, 96, fill, 7, 'tile');
    r(left, 97, fill, 4, 'gem');
    bar(left, 97, fill, 'spark');
    bar(left, 98, fill, 'turquoise');
    bar(left, 102, fill, 'peacock');
    for (let i = 0; i < fill; i++) {
      if ((i + t) % 15 < 4) bar(left + i, 100, 1, 'turquoise');
      if ((i + t + 2) % 15 < 4) bar(left + i, 101, 1, 'mist');
    }
    for (let i = 1; i < 8; i++) {
      const c = Math.round(left + (span * i) / 8);
      point(c, 99, 5, 'ink');
      point(c, 99, 4, c <= end ? 'gold' : 'stone');
      point(c, 99, 3, c <= end ? 'brass' : 'low');
      point(c, 99, 2, c <= end ? 'paper' : 'haze');
      dot(c - 1, 98, 'star');
    }
    if (fill > 0) {
      r(end - 1, 96, 2, 7, 'milk');
      glow(end, 99, 11, 'aqua', 0.55);
    }
    bar(x - 6, 86, 12, 'shade');
    bar(x - 4, 87, 8, 'board');
    if (cast?.naturalWidth)
      ctx.drawImage(cast, (way === -1 ? 64 : 128) + step * 16, 0, 16, 24, x - 8, 63, 16, 24);
    const b = still ? 0 : Math.round(Math.sin(t / 4));
    bar(x - 3, 57 + b, 7, 'ink');
    bar(x - 2, 58 + b, 5, 'gold');
    bar(x - 1, 59 + b, 3, 'brass');
    dot(x, 60 + b, 'ink');
    if (!still)
      for (let i = 0; i < 10; i++) {
        const cycle = (t + 5 * i) % 28,
          j = x + ((i * 11 + Math.round(cycle / 4)) % 37) - 18;
        if (Math.abs(j - x) > 8 && cycle < 22) dot(j, 92 - cycle, cycle < 9 ? 'shine' : 'gold');
      }
  }
  return draw;
};
