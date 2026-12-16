import { paint as p, threads, workbench } from '../../art/craft/pixel.js';
import { plots } from './season.js';
import { frameRect } from '../../shell/looks.js';
import { W, H, S, n, xy, delta, chance, label } from './land.js';
import { colours, sprites } from './objects.js';
import { model, playback, beam, plates } from './works.js';

const styles = [
  ['39533c', 'f5cf7a', 'bc7944', 'fff2ac'],
  ['185154', 'dbac63', '854c37', 'fde895'],
  ['8d4841', 'f8d487', 'c47240', 'fff2bc'],
  ['316294', 'edfbeb', '7aa2b8', 'ffffff'],
  ['10456d', 'f1c082', 'a86748', 'fff1be'],
  ['5f3145', 'de9561', '87443b', 'ffd38c'],
  ['72522e', 'ecbe62', 'ab6843', 'fff5a0'],
  ['2f2755', 'a68794', '614258', 'f1c786'],
  ['385b83', 'f9e5b6', 'ad7f52', 'fff9db'],
  ['372852', 'ae7b70', '624152', 'f5c679'],
  ['29405d', 'c4996d', '795055', 'ffc671'],
  ['30245c', 'ad93cd', '5e467c', 'fad194'],
].map((r) => r.map((c) => '#' + c));

function ground(b, land, weather, restored) {
  const { r, d, oval, l, rand, gem } = b;
  const { road, world, water, quick, deck, marsh, pins } = land,
    c = world.c;
  const [deep, grass, shade, blade] = world.palette;
  const [shadow, path, edge, glint] = styles[c];
  const [t, u] = colours(land);
  const built = c >= 9;
  const earth = c === 2 || c === 5;
  const sky = c === 8 || c === 11;
  const snow = c === 3;
  r(0, 0, W * S, H * S, grass);
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const a = x * S,
        v = y * S,
        cell = n(x, y),
        canal = water.has(cell),
        bridge = deck.has(cell) && (!quick.has(cell) || weather.open);
      if (canal) {
        r(a, v, 16, 16, deep);
        if (!sky)
          r(
            a,
            v,
            16,
            16,
            [p.sky, p.blush, threads.lagoon[3]][c === 5 ? 1 : c === 0 || c === 1 ? 2 : 0],
            0.24
          );
        for (let k = 0; k < 7; k++) {
          const xx = a + rand(10),
            yy = v + rand(16);
          if (sky) d(xx, yy, p.ivory, rand(3) ? 0.26 : 0.82);
          else r(xx, yy, 2 + rand(5), 1, k % 3 ? deep : c === 5 ? p.straw : p.mist, 0.42);
        }
        if (!water.has(cell - W)) {
          r(a, v, 16, 5, shadow);
          r(a, v + 1, 16, 2, edge);
          r(a, v + 5, 16, 1, deep);
          for (let k = 0; k < 3; k++) r(a + rand(13), v, 3, 2, path);
        }
        if (!water.has(cell + W)) {
          r(a, v + 14, 16, 2, glint);
          r(a, v + 13, 16, 1, shadow);
        }
        if (!water.has(cell - 1)) r(a, v, 2, 16, shadow);
        if (!water.has(cell + 1)) r(a + 14, v, 2, 16, shadow);
        if (quick.has(cell) && !bridge) {
          for (const side of [1, 11]) {
            r(a + side, v + 7, 4, 4, p.walnut);
            r(a + side, v + 7, 3, 2, p.blush);
          }
        }
        if (bridge) {
          r(a, v, 16, 16, p.walnut);
          const across = deck.has(cell + 1) || deck.has(cell - 1);
          for (let k = 0; k < 4; k++) {
            if (across) {
              r(a + k * 4, v + 1, 3, 14, p.cedar);
              r(a + k * 4, v + 1, 1, 13, p.oak);
            } else {
              r(a + 1, v + k * 4, 14, 3, p.cedar);
              r(a + 1, v + k * 4, 14, 1, p.oak);
            }
          }
          for (let k of [0, 14]) {
            if (across) r(a, v + k, 16, 1, quick.has(cell) ? p.mist : p.straw);
            else r(a + k, v, 1, 16, quick.has(cell) ? p.mist : p.straw);
          }
        }
        continue;
      }
      const intensity = chance(land.site.seed, n(x >> 2, y >> 2), 5);
      if (intensity === 0 || intensity === 4)
        r(a, v, 16, 16, intensity ? blade : shade, 0.1 + rand(8) * 0.01);
      if (built) {
        for (let k = 0; k < 2; k++) {
          r(a, v + k * 8, 16, 1, shade, 0.46);
          r(a + ((y + k) % 2) * 8, v + k * 8, 1, 8, shade, 0.42);
          r(a + ((y + k) % 2) * 8 + 1, v + 1 + k * 8, 6, 1, blade, 0.31);
        }
      } else if (earth || snow) {
        if (rand(3))
          for (let k = 0; k < 14; k++) {
            const q = Math.round(Math.sin(k * 0.29) * 2);
            d(a + k, v + 8 + q, shade, 0.33);
            d(a + k, v + 9 + q, blade, 0.41);
          }
      }
      for (let k = 0; k < 6; k++)
        r(a + rand(14), v + rand(15), rand(2) + 1, 1, rand(2) ? shade : blade, 0.42);
      if (marsh.has(cell))
        for (let j = 0; j < 5; j++) {
          const xx = a + 2 + rand(10),
            yy = v + 3 + rand(11);
          l(xx - 1, yy - 3, xx, yy, shadow, 0.7);
          l(xx + 1, yy - 4, xx, yy, blade);
          d(xx + 1, yy - 4, restored ? u[4] : blade);
        }
      if (road.has(cell)) {
        const horizontal = road.has(cell - 1) || road.has(cell + 1);
        const vertical = road.has(cell - W) || road.has(cell + W);
        if (vertical || !horizontal)
          for (let j = 0; j < 16; j++) {
            const k = earth || !built ? rand(3) : 0;
            r(a - 1 + k, v + j, 18 - k, 1, edge);
            r(a + k, v + j, 16 - k, 1, path);
            r(a + 2 + rand(9), v + j, 2, 1, j % 2 ? glint : shadow, 0.23);
          }
        if (horizontal)
          for (let j = 0; j < 16; j++) {
            const k = earth || !built ? rand(3) : 0;
            r(a + j, v - 1 + k, 1, 18 - k, edge);
            r(a + j, v + k, 1, 16 - k, path);
            r(a + j, v + 2 + rand(9), 1, 2, j % 2 ? glint : shadow, 0.23);
          }
        if (built || snow) {
          r(a + 1, v + 8, 13, 1, edge, 0.5);
          r(a + 6, v + 1, 1, 6, edge, 0.5);
          r(a + 11, v + 9, 1, 6, edge, 0.5);
        }
      }
    }
  for (const [tag, cell] of Object.entries(pins)) {
    const [cx, cy] = xy(cell),
      x = cx * S + 8,
      y = cy * S + 8;
    const dig = tag === 'D',
      work = tag === 'C';
    if (dig || work) {
      const mat = dig ? p.cedar : t[2];
      r(x - 56, y - 56, 112, 112, p.ink);
      r(x - 55, y - 55, 110, 110, edge);
      r(x - 53, y - 53, 106, 106, mat);
      for (let i = 0; i < 310; i++)
        r(x - 53 + rand(104), y - 52 + rand(104), 1 + rand(2), 1, rand(2) ? glint : shade, 0.24);
      for (let a of [-48, -16, 16, 48]) {
        r(x - 48, y + a, 97, 1, p.ink, 0.6);
        r(x + a, y - 48, 1, 97, p.ink, 0.6);
        for (let k of [-48, -16, 16, 48]) {
          r(x + a - 2, y + k - 2, 5, 5, p.walnut);
          r(x + a - 1, y + k - 1, 3, 3, p.straw);
          d(x + a - 1, y + k - 1, p.ivory);
        }
      }
      for (let k of [-1, 1])
        for (let h = -44; h <= 44; h += 8) {
          r(x + h, y + 52 * k, 6, 2, p.straw);
          r(x + 52 * k, y + h, 2, 6, p.straw);
        }
      continue;
    }
    if (tag === 'L') {
      const ring = land.profile.id % 3;
      for (const rad of [45, 43, 41]) {
        const tone = rad === 45 ? shadow : rad === 43 ? path : edge;
        if (ring === 0) oval(x, y - 22, rad, rad * 0.52, tone);
        else if (ring === 1) r(x - rad, y - 42, rad * 2, rad, tone);
        else
          for (let k = -rad; k <= rad; k++)
            r(
              x + k,
              y - 20 - Math.round((rad - Math.abs(k)) * 0.6),
              1,
              2 * Math.round((rad - Math.abs(k)) * 0.6) + 1,
              tone
            );
      }
      for (let j = 0; j < 55; j++) {
        const a = x - 35 + rand(68),
          h = y - 38 + rand(32);
        r(a, h, 2, 1, glint, 0.52);
      }
      for (const [i, s] of land.sensors.entries()) {
        const [a, v] = xy(s);
        const f = [threads.brick, threads.azure, threads.olive, threads.plum][i];
        const xx = a * 16 + 8,
          h = v * 16 + 8;
        const dist = delta(cell, s);
        for (let j = 0; j < 6; j++)
          r(xx - j * dist[0] * 0.86, h - j * dist[1] * 0.86, 2, 1, glint, 0.86);
        oval(xx, h, 10, 7, p.walnut);
        oval(xx, h - 1, 9, 6, f[3]);
        oval(xx, h - 1, 7, 5, f[0]);
        for (let j = 0; j <= i; j++) r(xx - i * 2 + j * 4 - 1, h - 3, 2, 5, p.ivory);
      }
    }
    if (tag === 'U')
      for (const s of land.hollows) {
        const [a, v] = xy(s),
          xx = a * 16 + 8,
          h = v * 16 + 8;
        for (let k = 0; k < 7; k++) r(xx + rand(13) - 6, h + rand(9) - 4, 2, 1, shade);
        r(xx - 4, h - 3, 8, 6, edge);
        r(xx - 4, h - 3, 8, 2, glint);
      }
    if (tag === 'V' && restored)
      for (let k = -5; k <= 5; k++)
        for (const s of [-1, 1]) {
          const y0 = y + 2 + k * 4;
          r(x + s * 56 - 2, y0 - 1, 5, 4, threads.olive[1]);
          r(x + s * 56 - 2, y0 - 2, 4, 3, threads.olive[3]);
          d(x + s * 56, y0 - 2, p.ivory);
        }
    if (tag === 'O' || tag === 'V') {
      const rug = tag === 'V' ? u : t;
      for (let k = -1; k <= 1; k++) {
        r(x - 23, y + 8 + 16 * k, 46, 14, rug[1]);
        r(x - 21, y + 9 + 16 * k, 42, 12, rug[2]);
        for (let j = -1; j <= 1; j++) {
          gem(x + j * 14, y + 15 + 16 * k, 5, rug[3]);
          gem(x + j * 14, y + 15 + 16 * k, 3, p.straw);
          d(x + j * 14, y + 15 + 16 * k, p.ivory);
        }
      }
    }
  }
}
function mechanism(b, m, state, record) {
  const { r, gem, d, oval, l } = b;
  const labels = plates(m, state);

  const completed = record.work;
  const digits = {
    0: '75557',
    1: '26227',
    2: '71747',
    3: '71717',
    4: '55711',
    5: '74717',
    6: '74757',
    7: '71111',
    8: '75757',
    9: '75717',
    '+': '02720',
    '−': '00700',
    A: '25755',
    B: '65656',
    '×': '55255',
    '·': '00200',
    '✓': '00125',
  };
  function digit(char, x, y, c) {
    const shape = digits[char];
    if (!shape) return;
    for (let i = 0; i < 5; i++)
      for (let j = 0; j < 3; j++)
        if ((Number(shape[i]) >> (2 - j)) & 1) r(x + j * 2, y + i * 2, 2, 2, c);
  }
  const light = m.kind === 'light',
    ray = light ? beam(m, state) : [],
    path = light ? m.data.path : [];
  const centre = (i) => [48 + ((i % 3) - 1) * 32, 48 + (Math.floor(i / 3) - 1) * 32];
  for (let k = 1; k < path.length; k++) {
    const a = centre(path[k - 1]),
      z = centre(path[k]);
    for (let j = -2; j <= 2; j++)
      l(a[0] + j, a[1] + j, z[0] + j, z[1] + j, k < ray.length ? p.gilt : p.walnut);
  }
  for (let i = 0; i < 9; i++) {
    const [x, y] = centre(i),
      val = labels[i],
      lit = completed || val === '✓' || ray.includes(i);
    const tint = lit ? threads.olive : m.kind === 'tide' ? threads.azure : threads.lagoon;
    oval(x, y + 1, 11, 10, p.ink);
    oval(x, y, 10, 9, lit ? p.gilt : p.oak);
    oval(x, y, 8, 8, tint[0]);
    oval(x, y - 1, 8, 7, tint[1]);
    const c = lit ? p.ivory : p.gilt;
    const a = ['↑', '→', '↓', '←'].indexOf(val);
    if (a >= 0) {
      const [h, v] = [
        [0, -1],
        [1, 0],
        [0, 1],
        [-1, 0],
      ][a];
      for (let k = -1; k <= 1; k++)
        l(x - 4 * h + k * v, y - 4 * v + k * h, x + 4 * h + k * v, y + 4 * v + k * h, c);
      for (let k = -4; k <= 4; k++)
        r(x + h * (4 - Math.abs(k)) + k * v, y + v * (4 - Math.abs(k)) + k * h, 2, 2, c);
    } else if (val === '◆') gem(x, y - 1, 5, c);
    else if (val === '○' || val === '◎' || val === '●') {
      oval(x, y - 1, 5, 5, c);
      if (val !== '●') oval(x, y - 1, 3, 3, p.deep);
      if (val === '◎') gem(x, y - 1, 1, c);
    } else if (val === '▴') for (let k = 0; k < 7; k++) r(x - k, y - 4 + k, k * 2 + 1, 1, c);
    else [...val].forEach((ch, j) => digit(ch, x - 3 - (val.length - 1) * 4 + j * 8, y - 5, c));
    d(x - 7, y - 5, p.ivory);
  }
}
function excavation(b, record) {
  const { r, oval, d, rand, gem } = b;
  for (let i = 0; i < 9; i++) {
    const x = 48 + ((i % 3) - 1) * 32,
      y = 48 + (Math.floor(i / 3) - 1) * 32;
    const cut = record.cuts & (1 << i),
      dark = [p.oak, p.cedar, p.timber][record.depth % 3];
    r(x - 14, y - 14, 29, 29, cut ? p.walnut : dark);
    if (cut) {
      for (let j = 0; j < 3; j++) {
        r(x - 14 + j, y - 13 + j * 2, 28 - j * 2, 3, [p.cedar, p.timber, p.ink][j]);
      }
      oval(x, y + 4, 7, 4, p.ink);
      r(x - 4, y, 9, 5, p.straw);
      r(x - 3, y + 1, 7, 3, p.cedar);
      d(x - 2, y + 1, p.ivory);
    } else {
      for (let j = 0; j < 43; j++)
        r(x - 13 + rand(26), y - 13 + rand(26), 1 + rand(2), 1, rand(2) ? p.straw : p.walnut, 0.45);
      if (i % 2)
        for (let j = -4; j <= 4; j++) r(x + j, y - Math.floor(Math.abs(j) / 2), 1, 3, p.gilt);
      else gem(x, y, 4, p.gilt);
      gem(x, y, 2, p.walnut);
    }
  }
}
export function landscape(land, art, weather, rec) {
  const w = workbench({ id: land.site.id + '-trail' }, 'oasis');
  w.layer('Trail', 0, 0, W * S, H * S, 0, (b) => ground(b, land, weather, rec.returned));
  const glyphs = sprites(land, !!rec.secret);
  const objects = land.props.map((o) => ({ ...o, im: glyphs[o.kind] }));
  for (const kind of ['trim', 'crown'])
    for (const cell of kind === 'trim' ? land.trim : land.cover) {
      const [x, y] = xy(cell);
      objects.push({ kind, x, y, cell, im: glyphs[kind + chance(land.site.seed, cell, 6)] });
    }
  objects.sort((a, b) => a.y - b.y || a.x - b.x);
  const ripples = [...land.water].filter(
    (c) => !land.deck.has(c) && chance(land.site.seed, c, 3) === 0
  );
  return { surface: w.extras[0].canvas, land, art, objects, weather, ripples };
}
export function panels(land, record) {
  const w = workbench({ id: land.site.id + '-work' }, 'oasis');
  const m = model(land, record.day || 0),
    progress = playback(m, record.orders);
  w.layer('Model', 0, 0, 96, 96, 0, (b) => mechanism(b, m, progress.state, record));
  w.layer('Cut', 0, 0, 96, 96, 0, (b) => excavation(b, record));
  return w.extras.map((e) => e.canvas);
}
export function metadata(scene, view) {
  const things = [];
  for (const o of scene.objects) {
    const wide = o.width || 1,
      high = o.height || 1;
    things.push({
      name: o.tag ? label(scene.land, o.tag) : o.kind,
      kind: o.kind,
      x: o.x - Math.floor(wide / 2),
      y: o.y - high + 1,
      w: wide,
      h: high,
      note: 'Solid base',
    });
  }
  function mark(name, cell, kind) {
    const [x, y] = xy(cell);
    things.push({ name, kind, x, y, w: 1, h: 1, note: 'Approach square' });
  }
  for (const [key, cell] of Object.entries(scene.land.pins))
    mark(label(scene.land, key), cell, 'place');
  for (const key of ['plate', 'dig', 'hollows', 'sensors'])
    scene.land[key].forEach((c, i) => mark(key + ' ' + (i + 1), c, 'interaction'));
  if (scene.restored)
    plots(scene.land).forEach((cell, i) => mark(i ? 'East bed' : 'West bed', cell, 'interaction'));
  mark('Traveller', n(view.x, view.y), 'person');
  return things;
}
export function camera(canvas, view) {
  return {
    x: Math.max(0, Math.min(W * S - canvas.width, Math.round(view.x * S + 8 - canvas.width / 2))),
    y: Math.max(0, Math.min(H * S - canvas.height, Math.round(view.y * S + 8 - canvas.height / 2))),
  };
}
export function draw(canvas, scene, panels, view) {
  const { x, y } = camera(canvas, view);
  const ctx = canvas.getContext('2d'),
    { land, weather, objects, art } = scene;
  ctx.imageSmoothingEnabled = false;
  const rect = (a, b, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(a), Math.round(b), w, h);
  };
  ctx.save();
  ctx.translate(-x, -y);
  ctx.drawImage(scene.surface, 0, 0);
  const frame = view.frame || 0;
  for (const cell of scene.ripples) {
    const [i, j] = xy(cell);
    const a = i * S + 2,
      b = j * S + 2;
    if (a < x - 12 || a > x + canvas.width || b < y - 12 || b > y + canvas.height) continue;
    rect(
      a + ((cell + Math.floor(frame / 4)) % 6),
      b + (cell % 11),
      3 + (cell % 5),
      1,
      land.world.c === 5 ? p.gilt : p.mist
    );
  }
  for (const [i, tag] of ['C', 'D'].entries()) {
    const [a, b] = xy(land.pins[tag]);
    ctx.drawImage(panels[i], a * S - 40, b * S - 40);
  }
  for (const cell of view.path ?? []) {
    const [a, b] = xy(cell);
    rect(a * S + 6, b * S + 6, 5, 5, p.ink);
    rect(a * S + 7, b * S + 7, 3, 3, p.gilt);
  }
  const avatar = (a, b, row, dir, step) => {
    const u = Math.round(a * S),
      v = Math.round(b * S);
    rect(u + 2, v + 13, 12, 3, p.shade);
    if (art.cast) {
      const f = frameRect(row, dir, step);
      ctx.drawImage(art.cast, f.x, f.y, 16, 24, u, v - 9, 16, 24);
    }
  };
  let drawn = false;
  const actor = () => {
    avatar(view.x, view.y, view.row ?? 0, view.dir ?? 'up', view.slot ?? 0);
    drawn = true;
  };
  for (const o of objects) {
    if (!drawn && o.y > Math.round(view.y)) actor();
    const a = o.x * S + 8 - o.im.width / 2,
      b = o.y * S + 16 - o.im.height;
    if (a + o.im.width < x || a > x + canvas.width || b + o.im.height < y || b > y + canvas.height)
      continue;
    const hidden =
      o.y > view.y + 0.2 &&
      o.y - view.y < o.im.height / S + 0.5 &&
      Math.abs(view.x - o.x) < o.im.width / 32;
    if (hidden) ctx.globalAlpha = 0.42;
    ctx.drawImage(o.im, a, b);
    if (o.kind === 'tent') avatar(o.x - 1, o.y - 0.45, 6 + land.world.c * 4, 'down', 0);
    if (o.kind === 'feature' && land.profile.art === 'sail') {
      const offset = Math.floor(frame / 4) % 4;
      rect(o.x * S + 7, o.y * S - 27 + offset, 3, 2, p.ivory);
    }
    if (hidden) ctx.globalAlpha = 1;
  }
  if (!drawn) actor();
  if (weather.dim) {
    ctx.globalAlpha = 0.12;
    rect(x, y, canvas.width, canvas.height, p.mist);
    ctx.globalAlpha = 1;
  }
  if (weather.weather !== 'Clear') {
    for (let k = 0; k < 38; k++) {
      const a = x + ((k * 79 + frame) % canvas.width),
        b = y + ((k * 127 + frame * (weather.weather === 'Rain' ? 3 : 1)) % canvas.height);
      rect(
        a,
        b,
        weather.dim ? 10 : 2,
        weather.weather === 'Rain' ? 4 : 1,
        land.world.c === 5 ? p.gilt : p.mist
      );
    }
  }
  if (view.goal != null) {
    const [ax, ay] = xy(view.goal),
      dx = ax * S + 8,
      dy = ay * S + 8;
    if (Math.abs(view.x - ax) + Math.abs(view.y - ay) > 0.45) {
      const a = Math.max(x + 9, Math.min(x + canvas.width - 9, dx)),
        b = Math.max(y + 12, Math.min(y + canvas.height - 12, dy - 8));
      for (let i = 0; i < 7; i++) {
        rect(a - 6 + i, b - 8 + i, 13 - 2 * i, 1, p.ink);
        if (i > 0 && i < 5) rect(a - 4 + i, b - 8 + i, 9 - 2 * i, 1, p.gilt);
      }
    }
  }
  ctx.restore();
  return { x, y };
}
export const spot = (land, cell, view = {}) => {
  const [x, y] = xy(cell);
  return { x, y, frame: 0, slot: 0, dir: 'up', row: 0, ...view };
};
