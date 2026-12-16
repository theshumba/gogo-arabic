// Tiny untimed workbench challenges. The state is reconstructed from the
// actions at the bench so the next-step hint also works after a mistake.
const tint = ['Mint', 'Gold', 'Rose', 'Indigo'];
const equal = (x, y) => x.length === y.length && x.every((v, i) => v === y[i]);
const neighboursAt = (index) =>
  [
    index - 3,
    index + 3,
    ...(index % 3 ? [index - 1] : []),
    ...(index % 3 < 2 ? [index + 1] : []),
  ].filter((n) => n >= 0 && n < 9);
const buttons = (labels) => labels.map((label, i) => ({ label, i }));

export function challenge(person) {
  const k = person.lane * 2 + Number(person.id % 20 >= 10),
    v = k % 4;
  const base = { job: person.job, k };
  function spec(word, instruction, labels, start, change, solved, read) {
    return { ...base, word, instruction, buttons: buttons(labels), start, change, solved, read };
  }
  switch (person.job) {
    case 'Baker': {
      const target = 7 + (k % 6);
      return spec(
        'khubz',
        'Fill a tray of ' + target + ' rolls. A full batch must fit.',
        ['Round · 2', 'Twists · 3', 'Ring · 5'],
        0,
        (s, i) => (s + [2, 3, 5][i] <= target ? s + [2, 3, 5][i] : null),
        (s) => s === target,
        (s) => [s + ' on tray', target - s + ' left']
      );
    }
    case 'Weaver': {
      const left = [v, (v + 2) % 4, (v + 1 + (k % 2) * 2) % 4];
      const pattern = left.slice().reverse();
      return spec(
        'nawl',
        'Mirror ' + left.map((i) => tint[i]).join(' · ') + '. Start at the centre and work out.',
        tint,
        [],
        (s, i) => (s.length < 3 ? [...s, i] : null),
        (s) => equal(s, pattern),
        (s) => (s.length ? s.map((i) => tint[i]) : ['Three empty rows'])
      );
    }
    case 'Courier': {
      const address = [6, 8, 2, 0][v],
        depot = [0, 2, 6, 8][v],
        gate = [1, 4, 7, 3, 5][k % 5];
      return spec(
        'tard',
        'Reach door ' +
          (address + 1) +
          '. Doors run 1 to 9 across three rows. ' +
          (gate + 1) +
          ' is closed.',
        ['Up', 'Left', 'Right', 'Down'],
        depot,
        (s, i) => {
          const n = s + [-3, -1, 1, 3][i];
          return neighboursAt(s).includes(n) && n !== gate ? n : null;
        },
        (s) => s === address,
        (s) =>
          Array.from({ length: 9 }, (_, i) =>
            i === gate
              ? 'Shut'
              : i === address && s === i
                ? 'Here'
                : s === i
                  ? 'You'
                  : i === address
                    ? 'Post'
                    : String(i + 1)
          )
      );
    }
    case 'Gardener': {
      const channels = [
        [0, 1],
        [1, 2],
        [2, 3],
        [0, 3],
      ];
      const target = [
        [1, 2, 2, 1],
        [2, 1, 1, 2],
        [1, 1, 2, 2],
        [2, 2, 1, 1],
      ][v];
      return spec(
        'nabta',
        'Each gate waters two beds. Match ' + target.join(' · ') + '.',
        channels.map(([a, b]) => 'Beds ' + (a + 1) + ' + ' + (b + 1)),
        [0, 0, 0, 0],
        (s, i) =>
          s.every((n, j) => n + Number(channels[i].includes(j)) <= target[j])
            ? s.map((n, j) => n + Number(channels[i].includes(j)))
            : null,
        (s) => equal(s, target),
        (s) => s.map((n, i) => n + '/' + target[i])
      );
    }
    case 'Bookbinder': {
      const choices = [
        [2, 4, 1, 3],
        [3, 1, 4, 2],
        [4, 2, 3, 1],
        [2, 3, 4, 1],
      ];
      return spec(
        'kitab',
        'Put the four pages in order. Swap neighbouring pages.',
        ['Swap left', 'Swap middle', 'Swap right'],
        choices[v],
        (s, i) => s.map((n, j) => (i === j ? s[i + 1] : i + 1 === j ? s[i] : n)),
        (s) => equal(s, [1, 2, 3, 4]),
        (s) => s.map((n) => 'p. ' + n)
      );
    }
    case 'Potter': {
      const target = [(v + 2) % 5, (v + 3) % 5, (v + 4) % 5];
      return spec(
        'jarra',
        'Align the three bands to ' +
          target.map((n) => n + 1).join(' · ') +
          '. Each turns from five to one.',
        ['Top pair', 'Base pair', 'Base only'],
        [0, 0, 0],
        (s, i) => s.map((n, j) => (n + Number(j === i || j === i + 1)) % 5),
        (s) => equal(s, target),
        (s) => s.map((n) => String(n + 1))
      );
    }
    case 'Beekeeper': {
      const jars = [2 + v, 1, 3, 2 + v, 4, 2];
      return spec(
        'asal',
        'Balance both trays. Tap a jar to move it across.',
        jars.map((n, i) => 'Jar ' + (i + 1) + ' · ' + n),
        0,
        (s, i) => s ^ (1 << i),
        (s) => jars.reduce((n, w, i) => n + (s & (1 << i) ? w : -w), 0) === 0,
        (s) =>
          ['Left', 'Right'].map((label, j) => {
            const ids = jars.map((_, i) => i).filter((i) => Number(Boolean(s & (1 << i))) === j);
            return (
              label +
              ' · ' +
              ids.reduce((n, i) => n + jars[i], 0) +
              ' (' +
              (ids.map((i) => i + 1).join(', ') || 'empty') +
              ')'
            );
          })
      );
    }
    case 'Carpenter': {
      const length = 10 + v,
        stock = [2, 3, 4, 5, 6];
      return spec(
        'lawh',
        'Choose three offcuts totalling ' + length + '. Each can be used once.',
        stock.map((n) => 'Length ' + n),
        [],
        (s, i) => (s.length < 3 && !s.includes(i) ? [...s, i] : null),
        (s) => s.length === 3 && s.reduce((n, i) => n + stock[i], 0) === length,
        (s) => [
          s.map((i) => stock[i]).join(' + ') || 'No cuts',
          s.reduce((n, i) => n + stock[i], 0) + ' / ' + length,
        ]
      );
    }
    case 'Tea seller': {
      const target = [2, 4, 1, 3][v];
      return spec(
        'shay',
        'Leave exactly ' + target + ' measures in the big pot. Pour until a pot fills or empties.',
        ['Fill big', 'Fill small', 'Pour to small', 'Pour to big', 'Empty big', 'Empty small'],
        [0, 0],
        ([a, b], i) => {
          const down = Math.min(a, 3 - b),
            up = Math.min(b, 5 - a);
          const next = [
            [5, b],
            [a, 3],
            [a - down, b + down],
            [a + up, b - up],
            [0, b],
            [a, 0],
          ][i];
          return equal(next, [a, b]) ? null : next;
        },
        (s) => s[0] === target,
        (s) => ['Big ' + s[0] + '/5', 'Small ' + s[1] + '/3']
      );
    }
    case 'Dyer': {
      const paints = [
        [0, 1, 3, 4],
        [1, 2, 4, 5],
        [3, 4, 6, 7],
        [4, 5, 7, 8],
        [0, 4, 8],
      ];
      const target =
        paints[v].reduce((s, i) => s ^ (1 << i), 0) ^
        paints[(v + 2) % 5].reduce((s, i) => s ^ (1 << i), 0);
      return spec(
        'sibgh',
        'Turn all nine squares pale. Each stencil flips a corner block or the diagonal.',
        ['Top left', 'Top right', 'Lower left', 'Lower right', 'Diagonal'],
        target,
        (s, i) => paints[i].reduce((n, b) => n ^ (1 << b), s),
        (s) => s === 0,
        (s) => Array.from({ length: 9 }, (_, j) => (s & (1 << j) ? 'Ink' : 'Pale'))
      );
    }
    default:
      return null;
  }
}
export function runWork(game, actions) {
  if (!game || !Array.isArray(actions) || actions.length > 32) return null;
  let current = game.start;
  for (const i of actions) {
    if (!Number.isInteger(i) || !game.buttons[i] || game.solved(current)) return null;
    current = game.change(current, i);
    if (current === null) return null;
  }
  return current;
}
export function solveWork(game, current = game.start) {
  const seen = new Set();
  const todo = [{ at: current, path: [] }];
  for (const { at, path } of todo) {
    if (game.solved(at)) return path;
    const key = JSON.stringify(at);
    if (seen.has(key)) continue;
    seen.add(key);
    for (const { i } of game.buttons) {
      const n = game.change(at, i);
      if (n !== null) todo.push({ at: n, path: [...path, i] });
    }
  }
  return null;
}
export function nudge(game, actions = []) {
  const step = runWork(game, actions);
  if (step === null || game.solved(step)) return null;
  const route = solveWork(game, step);
  return route && actions.length + route.length <= 32 ? route[0] : -1;
}
