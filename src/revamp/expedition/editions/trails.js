import { worlds, siteFor, mix } from '../routes.js';
import { country, same, col } from '../country.js';
import { startPoint } from '../fieldProgress.js';
import { lanes } from '../rounds/lane.js';
import { bookOf, edition, prints } from './book.js';

const directions = [
  ['shamal', 0, -1],
  ['sharq', 1, 0],
  ['janub', 0, 1],
  ['gharb', -1, 0],
];
const colours = ['color_red', 'color_green', 'color_blue', 'color_yellow'];
// Search from an actual named threshold. Every square of each instruction is
// walkable on that very field, including its old bridges and landing cells.
function trail(board, from, seed, avoid, alternate = true) {
  const seen = new Set([col(from.x, from.y)]),
    options = [];
  const queue = [{ at: from, path: [from], steps: [] }];
  const closed = [...board.pins, board.cache, ...avoid];
  for (let i = 0; i < queue.length; i++) {
    const { at, path, steps } = queue[i];
    if (path.length > 3 && steps.length > 1 && steps.length < 5 && !closed.some((p) => same(p, at)))
      options.push(queue[i]);
    if (path.length > 8) continue;
    const r = mix(seed + i) % 4;
    for (let k = 0; k < 4; k++) {
      const [id, dx, dy] = directions[(r + k) % 4];
      const x = at.x + dx,
        y = at.y + dy,
        cell = col(x, y);
      if (!board.clear(x, y) || seen.has(cell)) continue;
      seen.add(cell);
      const s = steps.at(-1);
      const step = { id, n: 1, end: path.length };
      const group =
        s?.id === id ? [...steps.slice(0, -1), { ...step, n: s.n + 1 }] : [...steps, step];
      queue.push({ at: { x, y }, path: [...path, { x, y }], steps: group });
    }
  }
  const visible = options.filter(
    ({ at }) =>
      !board.buildings.some((o) => at.x >= o.a && at.x <= o.b && at.y < o.y && o.y - at.y < 4) &&
      !board.art.some(
        (o) =>
          o.y > at.y &&
          o.y - at.y < (o.tag != null ? 4 : 3) &&
          Math.abs(o.x - at.x) <= (o.tag != null ? 1 : 0)
      )
  );
  if (!visible.length && alternate) return trail(board, board.inn, seed, avoid, false);
  const allowed = visible.length ? visible : options;
  const best = allowed.filter((o) => o.path.length > 5 && o.steps.length > 2);
  const pool = best.length ? best : allowed;
  if (!pool.length) throw Error('No trail at ' + board.site.id);
  return { from, ...pool[mix(seed) % pool.length] };
}

function labelFor(noun, seed) {
  const colour = seed % 4,
    big = (seed >>> 4) & 1;
  const sizes = ['saghir', 'kabir'],
    words = [noun, sizes[big], colours[colour]];
  const others = [
    [noun, sizes[big], colours[(colour + 1 + ((seed >>> 5) % 3)) % 4]],
    [noun, sizes[1 - big], colours[colour]],
  ];
  return {
    words,
    choices: [words, ...others]
      .map((ids, k) => ({ ids, k }))
      .sort((a, b) => mix(seed + a.k) - mix(seed + b.k)),
  };
}
export function traces(board) {
  const { site, world } = board,
    print = prints[world.c],
    seed = mix(site.seed + 17);
  const origin = board.buildings[0].pin;
  const next = board.buildings[1].pin;
  const first = trail(board, origin, seed, []);
  const second = trail(board, next, seed + 91, [first.at]);
  return [first, second].map((route, i) => ({
    ...route,
    ...labelFor(print.objects[i], mix(seed + 439 * i)),
  }));
}
export function postMove(st, action) {
  if (action.site !== st.site || st.below?.site === st.site) return st;
  const { act, value } = action;
  if (act === 'wear') {
    if (value === null) return { ...st, postcard: null };
    if (siteFor(value).id !== value || edition(st, value) < 3 || st.postcard === value) return st;
    return { ...st, postcard: value };
  }
  const board = lanes(country(siteFor(st.site))),
    at = startPoint(board, st);
  const stage = edition(st);
  const save = (stamp, extra) => ({
    ...st,
    ...extra,
    postcards: { ...bookOf(st), [st.site]: stamp },
  });
  if (act === 'trace' && stage < 2 && action.stage === stage) {
    const spot = traces(board)[stage];
    const row = spot.choices[value];
    if (same(at, spot.at) && Number.isInteger(value) && row?.k === 0) return save(stage + 1);
  }
  if (act === 'press' && stage === 2 && same(at, board.inn) && (value === 0 || value === 1)) {
    // A complete set of field prints earns a second sample, once.
    const all = worlds[board.site.world].sites.every(
      (s) => s.id === st.site || edition(st, s.id) >= 3
    );
    return save(value + 3, { postcard: st.site, samples: st.samples + 1 + Number(all) });
  }
  return st;
}
