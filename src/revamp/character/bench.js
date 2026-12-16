import { ports, region } from './quays.js';
const shades = ['Blue', 'Red', 'Gold', 'Jade'];
export function puzzle(id) {
  const v = ports.indexOf(id) % 4;
  const build = (title, aim, buttons, start, change, done, read) => ({
    title,
    aim,
    buttons,
    start,
    change,
    done,
    read,
  });
  switch (region(id)) {
    case 0: {
      const masks = [3, 6, 12, 24];
      return build(
        'The binding press',
        'Turn every folded page upright. Each clamp turns a pair together.',
        ['1 + 2', '2 + 3', '3 + 4', '4 + 5'],
        [15, 27, 9, 18][v],
        (state, i) => state ^ masks[i],
        (s) => s === 0,
        (s) =>
          Array.from({ length: 5 }, (_, i) => i + 1 + ' · ' + (s & (1 << i) ? 'Folded' : 'Ready'))
      );
    }
    case 1: {
      const target = [10, 8, 11, 7][v];
      return build(
        'The water mark',
        'Bring the level to ' + target + ' marks. The jar holds twelve.',
        ['Add 3', 'Add 5', 'Pour out 2'],
        [3, 1, 2, 0][v],
        (n, i) => {
          const x = n + [3, 5, -2][i];
          return x > 12 || x < 0 ? null : x;
        },
        (n) => n === target,
        (n) => [n + ' now', target + ' needed']
      );
    }
    case 2: {
      const seeds = [
        [1, 0, 2],
        [2, 2, 1],
        [0, 2, 2],
        [2, 1, 2],
      ];
      return build(
        'Three channels',
        'Raise each channel to 2. A raised channel goes back to 0 at the next turn.',
        ['Left pair', 'All three', 'Right pair'],
        seeds[v],
        (s, i) => s.map((n, j) => (Math.abs(i - j) < 2 ? (n + 1) % 3 : n)),
        (s) => s.every((n) => n === 2),
        (s) => s.map((n, i) => ['Left', 'Middle', 'Right'][i] + ' · ' + n)
      );
    }
    case 3: {
      const sample = [
        [0, 1, 2, 1],
        [3, 1, 0, 2],
        [1, 3, 2, 0],
        [2, 2, 1, 3],
      ][v];
      const target = sample.slice().reverse();
      return build(
        'The return row',
        'Weave the row back from the right. The first row reads ' +
          sample.map((i) => shades[i]).join(', ') +
          '.',
        shades,
        [],
        (s, i) => (s.length < 4 ? [...s, i] : null),
        (s) => s.length === 4 && s.every((n, i) => n === target[i]),
        (s) => target.map((_, i) => shades[s[i]] || 'Empty')
      );
    }
    case 4: {
      const times = ['Dawn', 'Morning', 'Noon', 'Evening'];
      const starts = [
        [1, 0, 3, 2],
        [0, 3, 1, 2],
        [2, 1, 3, 0],
        [3, 1, 0, 2],
      ];
      return build(
        'The mail coach',
        'Put the mail in time order, from dawn to evening.',
        ['Send first to back', 'Exchange first two'],
        starts[v],
        (s, i) => (i ? [s[1], s[0], s[2], s[3]] : [...s.slice(1), s[0]]),
        (s) => s.every((n, i) => i === n),
        (s) => s.map((i) => times[i])
      );
    }
    case 5: {
      const knots = [1, 2, 4, 6, 7],
        target = [11, 13, 14, 12][v];
      const total = (s) => knots.reduce((n, m, i) => n + (s & (1 << i) ? m : 0), 0);
      return build(
        'The packing bench',
        'Select three bundles totalling ' + target + '. Tap again to put one back.',
        knots.map((n) => n + ' units'),
        0,
        (s, i) => s ^ (1 << i),
        (s) => total(s) === target && knots.filter((_, i) => s & (1 << i)).length === 3,
        (s) => ['Loaded · ' + total(s), knots.filter((_, i) => s & (1 << i)).join(' + ') || 'Empty']
      );
    }
    default:
      return null;
  }
}
export function replay(game, moves) {
  if (!game || !Array.isArray(moves) || moves.length > 48) return null;
  let state = game.start;
  for (const index of moves) {
    if (!Number.isInteger(index) || !game.buttons[index] || game.done(state)) return null;
    state = game.change(state, index);
    if (state == null) return null;
  }
  return state;
}
function solve(game, state) {
  const open = [[state, []]],
    seen = new Set();
  for (const [at, moves] of open) {
    if (game.done(at)) return moves;
    const key = JSON.stringify(at);
    if (seen.has(key)) continue;
    seen.add(key);
    for (const i of game.buttons.keys()) {
      const next = game.change(at, i);
      if (next !== null) open.push([next, [...moves, i]]);
    }
  }
  return null;
}
// A hint is never a penalty. It can also back out of an impossible weave.
export function guide(game, moves = []) {
  let kept = moves.length;
  while (kept >= 0) {
    const start = replay(game, moves.slice(0, kept));
    const route = start == null ? null : solve(game, start);
    if (route && route.length + kept <= 48) return { undo: moves.length - kept, route };
    kept--;
  }
  return null;
}
