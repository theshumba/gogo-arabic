// Rehearse all the intermediate turns. Discarding an incorrect response should leave the puzzle open.
export function rehearsal(game) {
  const list = [];
  const send = () => list.push(['send', 0]);
  if (game.kind === 'twoSides') {
    for (let i = 0; i < game.rounds.length; i++) {
      list.push(['side', i % 3]);
      send();
    }
  } else if (game.kind === 'folds') {
    for (const [, i] of game.rounds) {
      list.push(['fold', i]);
      send();
      list.push(['pass', 0]);
    }
  } else if (game.kind === 'books') {
    for (const [, n, w] of game.rounds) {
      for (let i = 0; i < w / 2 - n; i++) list.push(['finger', 0], ['finger', 1]);
      send();
      list.push(['pass', 0]);
    }
  } else if (game.kind === 'shore') {
    for (const [, goal] of game.rounds) {
      list.push(['listen', goal]);
      send();
    }
  } else if (game.kind === 'opposite') {
    for (const [, , goal, , why] of game.rounds) {
      list.push(['contrary', goal], ['because', why]);
      send();
      list.push(['pass', 0]);
    }
  } else if (game.kind === 'shelter') {
    for (const [, start, goal, , , where] of game.rounds) {
      if (where != null) list.push(['search-place', where]);
      for (let i = 0; i < 3; i++) {
        const n = goal[i] - start[i] - (where != null && i === 0 ? 1 : 0);
        for (let j = 0; j < Math.abs(n); j++) list.push(['adjust', i + (n > 0 ? '-up' : '-down')]);
      }
      send();
      list.push(['pass', 0]);
    }
  } else if (game.kind === 'timing') {
    for (const [, , goal] of game.rounds) {
      list.push(['act', goal]);
      send();
      list.push(['pass', 0]);
    }
  } else if (game.kind === 'soup') {
    for (const [, goal, n] of game.rounds) {
      list.push(['sense', goal]);
      for (let k = 0; k < n; k++) list.push(['measure', 0]);
      send();
      list.push(['pass', 0]);
    }
  } else if (game.kind === 'signs') {
    for (const [i, [, goal]] of game.rounds.entries()) {
      list.push(['spin', i % 2], ['point', goal]);
      if (i === 3) list.push(['nail', 1]);
      send();
      list.push(['pass', 0]);
    }
  } else if (game.kind === 'trace') {
    game.rounds.forEach(([, word, , target], i) => {
      for (let j = 0; j < (i === 0 ? 7 : word === 0 ? 3 : 2); j++) list.push(['trace', 0]);
      list.push(['reading', target]);
      send();
    });
  } else if (game.kind === 'loom') {
    for (const [at, [, [y, m]]] of game.rounds.entries()) {
      if (at === 4) list.push(['unweave', 0]);
      list.push(['weave', '0-' + y], ['weave', '1-' + m]);
      send();
    }
  } else if (game.kind === 'bearing') {
    for (const [, start, aim, arm] of game.rounds) {
      const n = (4 + aim - start) % 4;
      if (n === 3) list.push(['bear', 0]);
      else for (let i = 0; i < n; i++) list.push(['bear', 1]);
      list.push(['loaf', arm]);
      send();
    }
  } else if (game.kind === 'dates') {
    for (const [, choice] of game.rounds) {
      list.push(['take', choice]);
      send();
      list.push(['pass', 0]);
    }
  } else if (game.kind === 'rocks') {
    for (const [, , , order] of game.rounds) {
      list.push(['voice', order < 0 ? 0 : 1]);
      if (order === 1) list.push(['order', 0]);
      send();
      list.push(['pass', 0]);
    }
  } else if (game.kind === 'count') {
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
