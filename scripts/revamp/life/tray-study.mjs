import { scene, save, place, finish } from './estateProof.mjs';
import { inks } from '../../../src/revamp/life/pixels.js';
import { drawStove } from '../../../src/revamp/life/hearthArt.js';
import { drawPrep, cellBounds, cupBounds } from '../../../src/revamp/life/trayArt.js';
import { prepFor, prepHint, replayPrep } from '../../../src/revamp/life/trayWork.js';
import { byRecipe } from '../../../src/revamp/life/catalog.js';
const recipeNames = [
  'Date tart',
  'Date and milk coffee',
  'Tomato and celery fresh juice',
  'Date maamoul',
  'Wheat loaf',
  'Ginger and lemon brew',
  'Spinach fatayer',
  'Onion skillet bread',
  'Orange cake',
  'Strawberry and vanilla smoothie',
  'Mint tea',
  'Date cooler',
];
const groups = [];
for (const name of recipeNames) {
  const recipe = byRecipe[name],
    id = recipe.method.toLowerCase() + '-' + name.split(' ')[0].toLowerCase();
  const board = prepFor(recipe),
    moves = prepHint(board, board.initial);
  const pastry = board.kind === 'tray';
  const phases = [];
  const before = scene(160, 112);
  before.fillStyle = inks.dark;
  before.fillRect(0, 0, 160, 112);
  before.save();
  before.translate(16, 13);
  drawStove(before, recipe, { dial: 4, vessel: 5, stage: 1 });
  before.restore();
  const things = [place('Existing ' + recipe.method, 'station', 16, 13, 128, 86)];
  for (const step of [0, Math.ceil(moves.length / 2), moves.length]) {
    const state = replayPrep(board, moves.slice(0, step));
    const frame = scene(160, 112),
      hint = moves[step],
      preview =
        pastry && hint && step ? replayPrep(board, moves.slice(0, step + 1)).pieces.at(-1) : [];
    drawPrep(frame, recipe, board, state, {
      turn: hint?.[1] || 0,
      preview,
      source: step && hint ? hint[0] : -1,
    });
    if (frame.clips)
      throw new Error('Out of frame ' + id + ' at step ' + step + ' (' + frame.clips + ')');
    const items = pastry
      ? [
          place('Tray', 'station', 2, 9, 118, 92),
          place('Stamp', 'tool', 121, 24, 38, 42),
          place('Rolling pin', 'tool', 121, 10, 38, 11),
          place('Filling', 'food', 126, 73, 28, 19),
        ]
      : [];
    for (let i = 0; i < (pastry ? 12 : 3); i++) {
      const { x, y, w, h } = pastry ? cellBounds(i) : cupBounds(i);
      const label = pastry
        ? state.slots[i] > 0
          ? name
          : state.slots[i] === 0
            ? 'Floured'
            : 'Folded paper'
        : name + ' ' + state[i] + '/' + board.cap[i];
      items.push(place(label, pastry ? 'paper' : 'pitcher', x, y, w, h));
    }
    phases.push({ frame, items });
  }
  const { frame, items } = phases[1];
  const right = items.map((d) => ({ ...d, x: d.x + 10 }));
  save(id + '-compare', [before, frame], 2, 3, [...things, ...right]);
  save(
    id + '-steps',
    phases.map((x) => x.frame),
    3,
    2,
    phases.flatMap(({ items }, i) => items.map((d) => ({ ...d, x: d.x + i * 10 })))
  );
  for (const size of ['phone', 'laptop', 'desktop']) {
    save(id + '-' + size, [frame], 1, 1, items);
    save(id + '-' + size + '-4x', [frame], 1, 4, items);
  }
  groups.push({ before, frame, parts: [...things, ...right] });
}
for (let n = 0; n < 3; n++) {
  const group = groups.slice(n * 4, n * 4 + 4);
  save(
    'worktop-' + n,
    group.flatMap((x) => [x.before, x.frame]),
    2,
    3,
    group.flatMap(({ parts }, i) => parts.map((d) => ({ ...d, y: d.y + i * 7 })))
  );
}
finish();
