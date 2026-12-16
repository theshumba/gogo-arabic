// A kitchen puzzle in six game marks. The dial moves in notches of two.
// The vessel follows one mark at a time and needs a steady dial to settle.
const routes = {
  Bread: ['Warm the stone', 2, 'Lift the loaf', 6, 'Brown the crust', 4],
  Flatbread: ['Heat the plate', 6, 'Turn the bread', 5, 'Wrap to rest', 1],
  Pie: ['Set the pastry', 5, 'Bubble the filling', 3, 'Gild the rim', 4],
  Cake: ['Warm the tin', 2, 'Raise the centre', 4, 'Cool the crumb', 1],
  Biscuit: ['Set the dough', 4, 'Toast the edges', 5, 'Cool the tray', 2],
  Dough: ['Rest the dough', 1, 'Puff the pockets', 5, 'Crisp the seams', 4],
  Tea: ['Warm the pot', 2, 'Draw the flavour', 5, 'Pour', 3],
  Coffee: ['Warm the pot', 3, 'Lift the foam', 6, 'Settle the cup', 2],
  Shake: ['Crush', 5, 'Blend', 4, 'Froth', 6],
  Juice: ['Split the fruit', 3, 'Press', 6, 'Strain', 1],
  Cooler: ['Bruise', 2, 'Press', 4, 'Swirl', 3],
};
const stations = {
  oven: { title: 'Bake by hand', signal: 'Oven', dial: 'Fire', verbs: ['Cool', 'Hold', 'Stoke'] },
  kettle: { title: 'Brew by hand', signal: 'Pot', dial: 'Fire', verbs: ['Cool', 'Hold', 'Stoke'] },
  press: {
    title: 'Mix by hand',
    signal: 'Jar',
    dial: 'Pressure',
    verbs: ['Ease', 'Hold', 'Press'],
  },
};
export function stationFor(recipe) {
  const route = routes[recipe.method];
  if (!route) return null;
  const kind =
    recipe.category === 'Bakery'
      ? 'oven'
      : ['Tea', 'Coffee'].includes(recipe.method)
        ? 'kettle'
        : 'press';
  return {
    kind,
    ...stations[kind],
    steps: [0, 2, 4].map((i) => ({ label: route[i], mark: route[i + 1] })),
  };
}
export const coldStart = () => ({ dial: 0, vessel: 0, stage: 0 });
export const hearthLimit = 40;
export function turnKnob(station, state, move) {
  if (!station || !state || ![-1, 0, 1].includes(move) || !station.steps[state.stage]) return null;
  const dial = Math.max(0, Math.min(6, state.dial + 2 * move));
  const vessel = state.vessel + Math.sign(dial - state.vessel);
  const target = station.steps[state.stage].mark;
  // Odd marks settle between dial settings. Even marks need an exact hold.
  const stable = Math.abs(dial - target) === target % 2;
  const stage = state.stage + Number(stable && vessel === target);
  return { dial, vessel, stage };
}
export function replayKnobs(station, moves) {
  if (!station || !Array.isArray(moves) || moves.length > hearthLimit) return null;
  let state = coldStart();
  for (const move of moves) {
    state = turnKnob(station, state, move);
    if (!state) return null;
  }
  return state;
}
export function solvedKnobs(recipe, log) {
  const station = stationFor(recipe);
  return (
    log?.meal === recipe.name &&
    station != null &&
    replayKnobs(station, log.moves)?.stage === station.steps.length
  );
}
// An optional, untimed hint finds the shortest route from the player's
// current settings. No puzzle state depends on animation or frame timing.
export function nextKnobs(station, start = coldStart()) {
  const paths = [{ state: start, moves: [] }],
    seen = new Set();
  for (const { state, moves } of paths) {
    if (state.stage === station.steps.length) return moves;
    const key = 100 * state.stage + 10 * state.dial + state.vessel;
    if (seen.has(key)) continue;
    seen.add(key);
    for (const move of [0, 1, -1])
      paths.push({ state: turnKnob(station, state, move), moves: [...moves, move] });
  }
  return null;
}
