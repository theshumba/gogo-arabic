import { drawPerson } from '../../character/traveller.js';
import { danger } from './round.js';
import { xy, roof, colours, view } from './sunroom.js';
import { ground, raised, brackets } from './mosaic.js';
import { tools } from './tools.js';
import { dirs } from './floor.js';

function handle(g, r, x, y, t) {
  const { line, dot, oval, r: rect } = g;
  const [u, v] = dirs[r.dir],
    right = v ? 1 : 0;
  const a = x + u * 6 + right * 5,
    b = y - 6 + v * 3;
  const angle =
    Math.atan2(v, u) +
    (r.dir === 'left' ? -1 : 1) * (t ? Math.sin(Math.PI * t) * 1.7 - 0.8 : -0.75);
  const point = (l, w = 0) => [
    a + Math.round(l * Math.cos(angle) - w * Math.sin(angle)),
    b + Math.round(l * Math.sin(angle) + w * Math.cos(angle)),
  ];
  const join = (l, w, h, k, c, d = 1) => line(...point(l, w), ...point(h, k), c, d);
  const shine = ['chalk', 'flame', 'ice', 'pulse'][r.sleeve];
  const key = tools[r.tool].key;
  if (key === 'sword' || key === 'spear') {
    join(-2, 0, key === 'spear' ? 13 : 10, 0, 'ink', 3);
    join(-1, 1, key === 'spear' ? 12 : 9, 1, key === 'spear' ? 'peach' : shine);
    if (key === 'spear') {
      join(10, 1, 14, 0, shine, 2);
      join(11, 2, 14, 0, 'paper');
    } else join(3, -2, 3, 4, 'gold');
  } else if (key === 'bow' || key === 'crossbow') {
    join(3, 0, 0, -6, 'night', 2);
    join(3, 0, 0, 6, 'night', 2);
    join(0, -6, 0, 6, 'paper');
    join(3, 1, 0, -5, 'gold');
    join(3, 1, 0, 6, 'gold');
    join(0, 0, 9, 0, shine);
    if (key === 'crossbow') {
      join(-2, 0, 8, 0, 'deep', 3);
      join(-2, 0, 8, 0, shine);
    }
  } else if (key === 'shield' || key === 'grenade' || key === 'gloves') {
    const size = key === 'shield' ? 6 : 3;
    oval(a, b, size, size + 1, 'ink');
    oval(a, b, size - 1, size, shine);
    oval(a, b, size - 2, size - 1, 'burnt');
    dot(a - 1, b - 1, 'paper');
  } else if (key === 'hammer') {
    join(-2, 0, 9, 0, 'ink', 2);
    join(-2, 1, 8, 1, 'gold');
    join(8, -3, 8, 4, 'ink', 4);
    join(9, -2, 9, 5, shine, 2);
  } else if (key === 'pistol') {
    join(0, 0, 7, 0, 'ink', 3);
    join(0, 0, 0, 3, 'ink', 2);
    join(1, 0, 7, 0, shine);
  } else if (key === 'drone') {
    rect(a - 3, b - 1, 7, 4, 'ink');
    rect(a - 2, b, 5, 1, 'aqua');
    for (const s of [-1, 1]) {
      const i = a + s * 5;
      line(a, b, i, b - 3, 'ink');
      line(i - 3, b - 3, i + 3, b - 3, shine);
    }
  } else if (key === 'return') {
    join(4, -5, 0, 0, 'ink', 3);
    join(0, 0, 6, 4, 'ink', 3);
    join(5, -4, 1, 1, shine);
    join(1, 1, 7, 5, shine);
  } else {
    for (let j = 1; j < 11; j++) {
      const w = Math.round(Math.sin(j * 0.55) * 2);
      const p = point(j, w);
      rect(...p, 2, 2, 'ink');
      dot(...p, key === 'chain' && j % 2 ? 'gold' : shine);
    }
    if (key === 'hook') join(10, -1, 7, -4, 'gold', 2);
  }
  dot(a, b, 'sand');
}
function effects(g, r, amount) {
  if (amount <= 0 || amount >= 1 || !r.flash) return;
  const { path, pulse, changes, cells, tool, from, sleeve, parry, surge } = r.flash;
  const { row, oval, line, dot } = g;
  if (surge)
    for (const n of surge) {
      const [x, y] = xy(n);
      for (let i = -1; i <= 1; i++)
        row(x - 6 + i * 3, y + 6 - Math.round(amount * 10) + i * 2, 12, parry ? 'gold' : 'aqua');
    }
  if (!cells?.length) return;
  const color = ['paper', 'flame', 'wind', 'pulse'][sleeve];
  const route = [from, ...path];
  const pos = amount * (route.length - 1),
    index = Math.floor(pos);
  const [x, y] = xy(route[index]),
    [a, b] = xy(route[index + 1]);
  const f = pos - index;
  const u = Math.round(x + (a - x) * f),
    v = Math.round(
      y +
        (b - y) * f -
        6 -
        (['drone', 'grenade'].includes(tools[tool].key) ? Math.sin(amount * Math.PI) * 15 : 0)
    );
  line(x, y - 5, u, v, color, 2);
  oval(u, v, 3, 3, 'ink');
  oval(u, v, 2, 2, color);
  dot(u - 1, v - 1, 'white');
  for (const n of pulse) {
    const [x, y] = xy(n);
    line(x - 6, y - 5, x + 1, y + 1, 'white', 2);
    line(x + 1, y + 1, x + 6, y - 3, 'pulse', 2);
  }
  if (amount > 0.32)
    for (const n of new Set([...cells, ...changes])) {
      const [x, y] = xy(n);
      const k = 1 + Math.round(amount * 6);
      for (let j = 0; j < 6; j++)
        g.r(
          x + Math.round(k * Math.cos(j * 1.05)),
          y + Math.round(k * Math.sin(j * 1.05) - 4 * amount),
          2,
          2,
          color
        );
    }
}
export function paint(
  ctx,
  r,
  cast,
  actor = 0,
  t = 0,
  progress = 1,
  cache = null,
  mark = null,
  hint = null,
  preview = []
) {
  ctx.imageSmoothingEnabled = false;
  const g = colours(ctx, r.garden, mark);
  if (cache) ctx.drawImage(cache, 0, 0);
  else roof(ctx, r.garden, mark);
  ground(g, r, t);
  const alarm = danger(r);
  if (!r.done && !r.stagger && alarm.left <= 2)
    for (const n of alarm.tiles) {
      const [x, y] = xy(n);
      for (let j = -7; j < 9; j += 5)
        g.line(x + j - 1, y + 8, x + j + 2, y + 4, alarm.left === 1 ? 'stripe' : 'link', 2);
      if (alarm.left === 1) g.row(x - 9, y - 9, 18, 'stripe');
    }
  raised(g, r, t);
  for (const n of preview ?? []) {
    const [x, y] = xy(n);
    g.oval(x, y, 3, 3, 'ink');
    g.oval(x, y, 2, 2, 'paper');
  }
  if (hint != null && !r.done) brackets(g, hint, 'white', 11);
  if (!r.done) {
    const [x, y] = xy(r.aim);
    brackets(g, r.aim, 'pulse', 7);
    if (!r.lock) {
      g.row(x - 3, y, 7, 'white');
      g.r(x, y - 3, 1, 7, 'white');
    }
  }
  const [tx, ty] = xy(r.at),
    [sx, sy] = xy(r.flash?.from ?? r.at);
  const moving = sx !== tx || sy !== ty;
  const q = Math.min(1, progress * 1.4),
    d = 1 - (1 - q) ** 3;
  const x = Math.round(sx + d * (tx - sx)),
    y =
      Math.round(sy + d * (ty - sy)) -
      Math.round(moving && r.flash?.cmd === 'dash' ? Math.sin(q * Math.PI) * 7 : 0);
  g.oval(x, y + 6, 8, 3, 'groove');
  if (r.guard || (r.flash?.parry && progress < 1)) {
    for (let i = 0; i < 24; i++) {
      const a = (i * Math.PI) / 12;
      g.r(
        x + Math.round(11 * Math.cos(a)),
        y - 4 + Math.round(14 * Math.sin(a)),
        2,
        2,
        i % 2 ? 'white' : 'pulse'
      );
    }
  }
  if (cast && (cast.complete === undefined || (cast.complete && cast.naturalWidth))) {
    drawPerson(ctx, cast, actor, x - 8, y - 17, r.dir, moving && q < 1 ? (q < 0.5 ? 1 : 3) : 0);
    if (!r.done) handle(g, r, x, y, r.flash?.cells && progress < 1 ? progress : 0);
  }
  g.record('Traveller', x - 8, y - 17, 16, 24);
  effects(g, r, progress);
}
export { view, roof };
