import { drawBerths, berthPoints } from './berths.js';
import { xy } from '../works.js';
import { staff } from '../shifts.js';
import { neighbours } from '../../town/town.js';
import { plant } from './plant.js';
import { deck } from './floor.js';
import { kit, flags } from './ink.js';
import { gallery, basin, plate } from './masonry.js';
const at = (p) => xy(p).map((z) => z * 16);
function galleryCrew(r, frame) {
  const crew = staff(r.config);
  return Array.from({ length: 4 }, (_, i) => {
    const v = (frame + 14 * i) % 74,
      x = 7 + i * 106;
    const z = r.teams?.[i]?.work || 0,
      n = Math.round(Math.min(34, z / 3));
    const left = x + 12 + Math.max(0, Math.min(30, v < 37 ? v : 73 - v));
    const first = neighbours[crew[i].person],
      mate = neighbours[crew[4 + i].person];
    return { x, n, left, dir: v > 37 ? 'left' : 'right', first, mate };
  });
}
function crews(k, r) {
  const { box, b, person, lamp, rail, num, frame, rivet } = k;
  b(0, 230, 432, 42, 'ink');
  for (let j = 0; j < 5; j++)
    for (let x = j % 2 ? -11 : 0; x < 432; x += 22) {
      b(x, 232 + j * 8, 21, 7, 'bark');
      b(x + 1, 232 + j * 8, 18, 1, 'grain');
    }
  rail(0, 229, 432, 6);
  galleryCrew(r, frame).forEach(({ x, n, left, dir, first, mate }, i) => {
    const c = flags[i];
    rail(x, 232, 5, 38);
    lamp(x + 2, 241, 8);
    person(left, 246, first.row, dir, [0, 1, 2, 3][frame % 4]);
    person(x + 63, 245, mate.row, 'down', 0);
    box(x + 56, 252, 41, 13, 'grain');
    b(x + 57, 253, 39, 6, 'oak');
    b(x + 57, 253, 39, 1, 'straw');
    rivet(x + 58, 259);
    rivet(x + 91, 259);
    box(x + 77, 237, 18, 18, 'ink', c);
    num(x + 83, 241, i + 1, c, 2);
    b(x + 62, 261, n, 2, c);
    if (r.focus === i) b(x + 81, 234, 9, 2, 'ivory');
  });
  rail(0, 266, 432, 6);
}
function pin(k, x, y, c) {
  const { b, frame } = k;
  const v = y - 9 - (frame % 6 > 2 ? 1 : 0);
  for (let j = 0; j < 6; j++) b(x + 1 + j, v + j, 14 - j * 2, 1, 'ink');
  for (let j = 0; j < 4; j++) b(x + 3 + j, v + 1 + j, 10 - j * 2, 1, c);
}
export function drawUnderways(canvas, cast, r, row = 0, frame = 0, t = 1) {
  const p = plant(r.config.machine, r.phase, r.config.course);
  const g = canvas.getContext('2d');
  g.imageSmoothingEnabled = false;
  const k = kit(g, cast, frame, p.shape),
    m = deck(r);
  const { box, b, person } = k;
  basin(k, m, p.shape);
  drawBerths(k, m, r);
  gallery(k, p, r, m);
  crews(k, r);
  m.consoles.forEach((v, i) => plate(k, ...at(v), i, (r.teams?.[i]?.work ?? 0) >= 100));
  const [dx, dy] = at(m.desk);
  box(dx + 1, dy + 1, 14, 14, 'inlet', r.aided ? 'lemon' : 'ice');
  box(dx + 3, dy + 3, 10, 9, 'ivory');
  b(dx + 5, dy + 5, 6, 1, 'clay');
  b(dx + 5, dy + 7, 4, 1, 'clay');
  if (!r.aided && m.desk !== r.pos) pin(k, dx, dy, 'ice');
  const [ex, ey] = at(m.exit);
  box(ex, ey + 2, 16, 13, 'deep', r.cleared ? 'lemon' : 'grain');
  for (let j = 0; j < 3; j++) b(ex + 3 + j * 4, ey + 5, 2, 7, r.cleared ? 'lemon' : 'grain');
  if (r.cleared && r.pos !== m.exit) pin(k, ex, ey, 'lemon');
  if (r.marker != null && r.pos !== r.marker && r.marker !== m.exit)
    pin(k, ...at(r.marker), 'gold');
  for (const pos of r.path ?? []) {
    const [x, y] = at(pos);
    if (!m.consoles.includes(pos) && pos !== m.exit && pos !== m.desk)
      box(x + 5, y + 5, 5, 5, 'gold');
  }
  const [a, d] = at(r.prev ?? r.pos),
    [x, y] = at(r.pos);
  const u = Math.round(a + (x - a) * t),
    v = Math.round(d + (y - d) * t);
  person(
    u,
    v,
    row,
    r.dir || 'right',
    t < 1 && r.prev !== r.pos ? [1, 2, 3, 0][Math.floor(t * 4)] : 0,
    r.fit
  );
  pin(k, u, v - 10, 'ivory');
}
export function placements(r, frame = 0) {
  const p = plant(r.config.machine, r.phase, r.config.course),
    m = deck(r);
  const things = [];
  const add = (name, kind, x, y, w, h, note = '') =>
    things.push({ name, kind, x: x / 16, y: y / 16, w: w / 16, h: h / 16, note });
  for (const [x, y, w, h] of berthPoints(m)) add(w < 48 ? 'Mooring' : 'Boat', 'berth', x, y, w, h);
  add(p.name, 'plant', 125, 0, 182, 89, p.tip);
  for (const x of [0, 307]) add('Gallery', 'wall', x, 0, 125, 89);
  for (const point of m.open) add('Landing', 'ground', ...at(point), 16, 16);
  for (const [i, point] of m.consoles.entries()) add(p.labels[i], 'plate', ...at(point), 16, 16);
  add('Service call', 'letter', ...at(m.desk), 16, 16);
  add('Next landing', 'door', ...at(m.exit), 16, 16);
  add('Player', 'person', at(r.pos)[0], at(r.pos)[1] - 8, 16, 24);
  for (const { x, left, first, mate } of galleryCrew(r, frame)) {
    add(first.name, 'person', left, 238, 16, 24);
    add(mate.name, 'person', x + 63, 237, 16, 24);
    add('Bench', 'table', x + 56, 252, 41, 13);
  }
  return things;
}
