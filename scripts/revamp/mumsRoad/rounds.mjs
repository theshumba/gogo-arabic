// Rehearse all the intermediate turns. Discarding an incorrect response should leave the puzzle open.
export function rehearsal(game) {
  const list = [];
  const send = () => list.push(['send', 0]);
  if (game.kind === 'repair') {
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
