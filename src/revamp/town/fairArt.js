import { tools, inks, ornament } from '../life/pixels.js';
import { eventFor, attendedToday, trails } from './festival.js';
import { available } from './lane.js';
import { neighbours } from './town.js';
const {
  ink,
  gold,
  cream,
  oak,
  glint,
  blush,
  jade,
  water,
  plum,
  rust,
  leaf,
  sea,
  red,
  ochre,
  shade,
} = inks;
const fabrics = [red, sea, rust, plum];
const flowers = [blush, water, gold, cream];
const tasks = {
  Baker: 'Loaf',
  Weaver: 'Scroll',
  Dyer: 'Blue vase',
  Potter: 'Water jug',
  Carpenter: 'Scroll',
  Bookbinder: 'Book',
  Gardener: 'Blossom',
  Courier: 'Letter',
  'Tea seller': 'Teapot',
  Beekeeper: 'Honey jar',
};
export function fairCanopy(g, s, map, camera, frame = 0) {
  const t = tools(g),
    { r, box, line, gem, oval } = t;
  const event = eventFor(s.day);
  const active = event.lane === map.lane,
    season = event.season;
  const fabric = fabrics[season],
    accent = flowers[season];
  const flying = Math.floor(frame / 4) % 3;
  const stamps = trails(s).filter((x) => x.done);
  const location = (o) => [(o.x - camera.x) * 16, (o.y - camera.y) * 16];
  const visible = (o) =>
    o.x + o.w >= camera.x &&
    o.x < camera.x + camera.w &&
    o.y + 1 >= camera.y &&
    o.y - 4 < camera.y + camera.h;
  if (active) {
    const mark = map.byKey[event.key];
    if (mark && visible(mark)) {
      const [x, y] = location(mark);
      // Mount the pennants to the two front corners, leaving the queue and
      // the approach square beneath the stall clear.
      for (let j = 0; j < 2; j++) {
        const px = x + (j ? 61 : 3);
        box(px - 1, y - 43, 3, 45, oak);
        box(px - 2, y - 3, 5, 5, ochre);
        oval(px, y - 43, 2, 2, ink);
        gem(px, y - 43, gold);
        const left = px + (j ? -12 : 2);
        for (let i = 0; i < 11; i++) {
          const wave = Math.floor(1.3 * Math.sin((i + flying * 2) * 0.5));
          r(left + i, y - 42 + wave, 1, 11, fabric);
          r(left + i, y - 35 + wave, 1, 2, accent);
          r(left + i, y - 42 + wave, 1, 1, glint);
          if (i < 3 || i >= 8) r(left + i, y - 31 + wave, 1, 2, fabric);
        }
        gem(left + 5, y - 38, cream);
        if (s.period === 2) {
          const lx = x + (j ? 49 : 15);
          r(lx, y - 41, 1, 13, oak);
          ornament(t, 'Lantern', lx, y - 21, fabric);
        }
      }
      const done = attendedToday(s);
      for (let i = 0; i < 5; i++) {
        const x0 = x + 5 + i * 13,
          y0 = y - 42 + Math.round(3 * Math.sin((Math.PI * i) / 4));
        if (i < 4)
          line(x0, y0, x0 + 13, y - 42 + Math.round(3 * Math.sin((Math.PI * (i + 1)) / 4)), ink);
        if (i > 0 && i < 4) {
          for (let j = 0; j < 4; j++)
            r(x0 - 4 + j, y0 + 1 + j, 9 - j * 2, 1, done ? gold : i === 2 ? cream : accent);
        }
      }
    }
  }
  for (const { counter, people } of map.groups) {
    if (!visible(counter)) continue;
    const [x, y] = location(counter),
      open = available(s, counter.id);
    const shopkeeper = neighbours[people[(s.day + s.period + counter.id) % people.length].id];
    if (open) ornament(t, tasks[shopkeeper.job], x + 38, y + 2, fabric);
    if (active || stamps.length) {
      box(x + 2, y + 3, 44, 7, fabric);
      for (let i = 0; i < 5; i++) gem(x + 8 + i * 8, y + 6, i % 2 ? accent : cream);
      r(x + 4, y + 9, 40, 1, shade);
      if (active) {
        for (const dx of [7, 40]) {
          r(x + dx, y - 20, 1, 9, ink);
          ornament(
            t,
            s.period === 2
              ? 'Lantern'
              : season === 0
                ? 'Blossom'
                : season === 1
                  ? 'Glass flask'
                  : season === 2
                    ? 'Fruit bowl'
                    : 'Scroll',
            x + dx,
            y - 7,
            season === 0 ? leaf : jade
          );
        }
      }
      for (const badge of stamps) gem(x + 8 + 10 * badge.season, y - 28, flowers[badge.season]);
    }
  }
}
export function roomPrizes(g, s) {
  const t = tools(g);
  for (const v of trails(s))
    if (v.done) {
      const x = [67, 80, 240, 253][v.season];
      t.r(x - 2, 8, 5, 6, fabrics[v.season]);
      t.gem(x, 15, gold);
    }
}
