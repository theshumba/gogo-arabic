// Only played moves live in a save. No money or groceries are held while
// the cook is away. A draft may still be practised if the pantry changed.
import { byRecipe, seedBank } from './catalog.js';
import { prepFor, replayPrep, ready, trayLimit } from './trayWork.js';

function validate(recipe, data) {
  if (!recipe || !Array.isArray(data?.moves)) return null;
  const board = prepFor(recipe);
  if (!board || !replayPrep(board, data.moves)) return null;
  const preferred =
    typeof data.preferred === 'string' &&
    (Object.hasOwn(seedBank, data.preferred) || data.preferred === 'Exact stock')
      ? data.preferred
      : 'Use stock';
  const label = typeof data.label === 'string' && data.label.length <= 180 ? data.label : '';
  return {
    moves: data.moves.map((move) => [move[0], move[1]]),
    preferred,
    label,
    groceries: data.groceries !== false,
  };
}
export function rememberPrep(next, { name, draft }) {
  const value = Object.hasOwn(byRecipe, name) && validate(byRecipe[name], draft);
  if (!value) return [null, 'Try a different move.'];
  next.prepDrafts ||= {};
  delete next.prepDrafts[name];
  if (value.moves.length) next.prepDrafts[name] = value;
  return [
    next,
    value.moves.length
      ? 'Saved this board. You can come back later.'
      : 'Board cleared. All ingredients kept.',
  ];
}
export function restorePrep(farm) {
  if (farm.prepDrafts !== undefined) {
    const clean = {};
    for (const [name, draft] of Object.entries(farm.prepDrafts || {})) {
      if (!Object.hasOwn(byRecipe, name)) continue;
      const data = validate(byRecipe[name], draft);
      if (data?.moves.length) clean[name] = data;
    }
    farm.prepDrafts = clean;
  }
  if (farm.prepBests !== undefined) {
    farm.prepBests = Object.fromEntries(
      Object.entries(farm.prepBests || {}).filter(([name, n]) => {
        if (!Object.hasOwn(byRecipe, name) || !Number.isInteger(n) || n < 1 || n > trayLimit)
          return false;
        const board = prepFor(byRecipe[name]);
        if (!board) return false;
        return board.kind === 'tray' ? n === board.stamps.length : n >= board.shortest;
      })
    );
  }
}
export function prepProgress(recipe, record) {
  const board = prepFor(recipe),
    state = replayPrep(board, record.moves);
  if (!state) return '';
  if (ready(board, state)) return 'Ready to finish';
  if (board.kind === 'tray') return state.pieces.length + ' of ' + board.stamps.length + ' shapes';
  return record.moves.length + ' pour' + (record.moves.length === 1 ? '' : 's');
}
export function finishPrep(next, recipe, moves) {
  next.prepBests ||= {};
  const key = recipe.name;
  next.prepBests[key] = Math.min(next.prepBests[key] || Infinity, moves.length);
  if (next.prepDrafts) delete next.prepDrafts[key];
}
