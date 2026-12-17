// Rehearse all the intermediate turns. Discarding an incorrect response should leave the puzzle open.
export function rehearsal(game) {
  const list = [];
  const send = () => list.push(['send', 0]);
  if (game.kind === 'count') {
    for (const [, from, to] of game.rounds) {
      const gap = to - from;
      if (!to) list.push(['add', 0]);
      else {
        for (let i = 0; i < Math.floor(Math.abs(gap) / 5); i++)
          list.push(['add', Math.sign(gap) * 5]);
        for (let i = 0; i < Math.abs(gap) % 5; i++) list.push(['add', Math.sign(gap)]);
      }
      send();
      list.push(['count-next', 0]);
    }
  } else if (game.kind === 'calls') {
    for (const [, goal] of game.rounds) {
      goal.forEach((k, i) => list.push(['call', i + '-' + k]));
      send();
      list.push(['wheel', 0], ['wheel', 0], ['wheel', 0], ['call-next', 0]);
    }
  } else if (game.kind === 'thread') {
    for (const [, path] of game.rounds) {
      for (let j = 1; j < path.length; j++)
        list.push(['step', [-1, -7, 7, 1].indexOf(path[j] - path[j - 1])]);
      send();
    }
  } else if (game.kind === 'scales') {
    for (const [n, [, left, right, dates]] of game.rounds.entries()) {
      if (n === 2) list.push(['swap', 0]);
      else if (n < 4) list.push(['load', left], ['load', right]);
      for (let k = 0; k < dates; k++) list.push(['date', 0]);
      send();
    }
  } else if (game.kind === 'repair') {
    let mask = game.initial;
    for (const [, target, , proof] of game.puzzles) {
      for (let i = 0; i < game.switches.length; i++) {
        if ((mask ^ target) & (1 << i)) list.push(['toggle', i]);
      }
      mask = target;
      if (game.proof) list.push(['proof', proof]);
      send();
    }
  } else if (game.kind === 'relay') {
    for (const [, h, r] of game.rounds) {
      list.push(['hand', h], ['route', r]);
      send();
      list.push(['relay-next', 0]);
    }
  } else if (game.kind === 'tally') {
    for (const [, start, goal] of game.pieces) {
      for (const [i, n] of start.entries()) {
        for (let k = 0; k < Math.abs(n - goal[i]); k++)
          list.push([n > goal[i] ? 'less' : 'more', i]);
      }
      send();
    }
  } else return null;
  return list;
}
