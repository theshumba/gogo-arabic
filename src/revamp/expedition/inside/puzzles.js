import { WORDS } from '../../../data/opening/learning.js';
import { mix } from '../routes.js';
import { wagonPlan, width, point, tile, gap } from './rooms.js';
import { directions } from '../walk.js';

// The cart can only be pushed from the square behind it. The assistant
// searches the same floor and points out that square. It never moves a crate.
const inside = ({ x, y }) => x >= 4 && x <= 17 && y >= 5 && y <= 10;
export function pushOn(board, from, cell) {
  const box = point(cell);
  if (gap(from, box) !== 1) return null;
  const to = { x: box.x * 2 - from.x, y: box.y * 2 - from.y };
  if (!inside(to) || !board.clear(to.x, to.y)) return null;
  return tile(to.x, to.y);
}
function bank(board, at, wall, start) {
  const ok = new Set([at]),
    visit = [at];
  for (let i = 0; i < visit.length; i++) {
    const { x, y } = point(visit[i]);
    for (const { dx, dy } of directions) {
      const q = tile(x + dx, y + dy);
      if (q === wall || ok.has(q) || (q !== start && !board.clear(x + dx, y + dy))) continue;
      ok.add(q);
      visit.push(q);
    }
  }
  return ok;
}
export function nextPush(board, at) {
  const first = board.get('wagon'),
    origin = tile(first.x, first.y),
    goal = wagonPlan(board.site).goal;
  if (origin === goal) return null;
  const seen = new Set(),
    queue = [{ who: tile(at.x, at.y), wagon: origin, first: null }];
  for (let head = 0; head < queue.length; head++) {
    const current = queue[head],
      box = point(current.wagon);
    const reachable = bank(board, current.who, current.wagon, origin);
    const key = current.wagon * width * 14 + Math.min(...reachable);
    if (seen.has(key)) continue;
    seen.add(key);
    for (const { dx, dy, name } of directions) {
      const behind = tile(box.x - dx, box.y - dy);
      const x = box.x + dx,
        y = box.y + dy,
        wagon = tile(x, y);
      if (!reachable.has(behind) || !inside({ x, y }) || (wagon !== origin && !board.clear(x, y)))
        continue;
      const first = current.first || { ...point(behind), direction: name, cell: wagon };
      if (wagon === goal) return first;
      queue.push({ first, who: current.wagon, wagon });
    }
  }
  return null;
}

export const normaliseCart = (site, cell) => {
  const plan = wagonPlan(site);
  if (!Number.isInteger(cell) || !inside(point(cell))) return plan.start;
  return [...plan.columns, ...plan.blocks.map((p) => [p.x, p.y])].some(
    ([x, y]) => tile(x, y) === cell
  )
    ? plan.start
    : cell;
};
export const dirs = ['shamal', 'sharq', 'janub', 'gharb'];
const hues = ['color_red', 'color_blue', 'color_green'];
const shapes = ['Diamond', 'Triangle', 'Square'];
export function perm(n) {
  const a = n % 3,
    b = (a + 1 + ((n >>> 3) & 1)) % 3;
  return [a, b, 3 - a - b];
}
export const tint = (i) => hues[i];
export const emblem = (i) => shapes[i];
export const label = (id) => WORDS[id]?.en;
export const arabic = (id) => WORDS[id]?.ar;
export const read = (id) => WORDS[id]?.tr;
export const wordList = (ids) => ids.map(arabic).join(' ');
// The order is read left to right on the instrument. The label is an
// unaltered, fully vocalised course word. English support stays available.
export function instrument(site, conditions, port, care) {
  const seed = mix(site.seed + 913);
  const damp = ['Rain', 'Fog', 'Blizzard'].includes(conditions.weather);
  const dust = ['Ash fall', 'Spore cloud', 'Dust storm'].includes(conditions.weather);
  const first = damp ? 3 : dust ? 1 : conditions.weather === 'Heat wave' ? 2 : 0;
  const target = [first, (seed + port) % 4, (Math.abs(conditions.temperature) + site.v) % 4];
  const handed = !!(site.seed & 2);
  const start = target.map((value, i) =>
    i === (handed ? 2 : 0) && care ? value : (value + 1 + ((seed >>> (i * 3)) % 3)) % 4
  );
  return { target, start, damp, dust, handed, order: handed ? [2, 1, 0] : [0, 1, 2] };
}
export function rotate(angles, index, handed) {
  return angles.map((angle, i) =>
    i === index || i === index + (handed ? -1 : 1) ? (angle + 1) % 4 : angle
  );
}
export const pointerHint = (data) => data.order.find((i) => data.target[i] !== data.angles[i]);
export const correct = (state) => pointerHint(state) === undefined;
export function cargo(site, port, choice) {
  const seed = mix(site.seed + port * 193 + choice * 17);
  const colours = perm(seed),
    large = !!(mix(seed + 491) & 1);
  const request = (seed >>> 3) % 3;
  // The three parcels share one noun. Two have the same colour, two
  // the same size. The stamp and ribbon together identify exactly one.
  const packed = colours.map((_, i) => ({
    hue: i === (request + 1) % 3 ? colours[request] : colours[i],
    large: i === (request + 1) % 3 ? !large : large,
  }));
  const words = ['tard', packed[request].large ? 'kabir' : 'saghir', hues[packed[request].hue]];
  return { packed, request, words };
}

// Margin questions use what is actually on the floor on this visit. A
// reading can be filed at the object itself or at the room's open notebook.
export function margin(q, n) {
  const neighbours = ['shamal', 'janub', 'sharq', 'gharb'];
  const cart = wagonPlan(q.site);
  const answers = [
    null,
    [
      'Which way is the brass catch from the cart’s starting column?',
      point(cart.goal).x > point(cart.start).x ? 'sharq' : 'gharb',
      neighbours,
    ],
    [
      'Read the weather book. Which bearing belongs to the middle pointer?',
      dirs[q.target[1]],
      neighbours,
    ],
    [
      'Read the gauge. Which bank had to open first?',
      q.first === 'east' ? 'sharq' : 'gharb',
      neighbours,
    ],
    [
      'The keeper sketched the final seal. Which ribbon colour goes with it?',
      tint(q.sealOrder[2]),
      hues,
    ],
    [
      'The first tracing was taken to the ' +
        (q.choice === 1 ? 'road' : 'garden') +
        '. Choose that label for the album.',
      q.choice === 1 ? 'tariq' : 'hadiqa',
      ['tariq', 'hadiqa', 'nafidha'],
    ],
  ];
  const item = answers[n];
  if (!item) return null;
  const [question, answer, ids] = item;
  return {
    question,
    answer,
    choices: [...ids].sort(
      (a, b) => mix(q.site.seed + n + ids.indexOf(a)) - mix(q.site.seed + n + ids.indexOf(b))
    ),
  };
}
