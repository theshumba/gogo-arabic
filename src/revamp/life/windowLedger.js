// A cook saves only a list of moves, a variety preference and a receipt
// label. All food stays on its real shelf until the last confirmation.
import { byRecipe, seedBank } from './catalog.js';
import { makeService, readService, cookVersion, serviceScore, moveLimit } from './windowCook.js';

function validate(recipe, record) {
  if (!recipe || record?.v !== cookVersion || !Array.isArray(record.moves)) return null;
  const board = makeService(recipe);
  if (!readService(board, record.moves)) return null;
  const preferred =
    typeof record.preferred === 'string' &&
    (Object.hasOwn(seedBank, record.preferred) || record.preferred === 'Exact stock')
      ? record.preferred
      : 'Use stock';
  const label = typeof record.label === 'string' && record.label.length <= 180 ? record.label : '';
  return {
    v: cookVersion,
    moves: record.moves.slice(),
    preferred,
    label,
    groceries: record.groceries !== false,
  };
}
export function restoreWindow(farm) {
  if (farm.windowDrafts !== undefined) {
    const clean = {};
    for (const [name, record] of Object.entries(farm.windowDrafts || {})) {
      if (!Object.hasOwn(byRecipe, name)) continue;
      const good = validate(byRecipe[name], record);
      if (good?.moves.length) clean[name] = good;
    }
    farm.windowDrafts = clean;
  }
  if (farm.windowBests !== undefined) {
    farm.windowBests = Object.fromEntries(
      Object.entries(farm.windowBests || {}).filter(
        ([name, n]) =>
          Object.hasOwn(byRecipe, name) &&
          Number.isInteger(n) &&
          n <= moveLimit &&
          n >= serviceScore(makeService(byRecipe[name]))
      )
    );
  }
}
export function rememberWindow(next, { name, draft }) {
  const good = Object.hasOwn(byRecipe, name) && validate(byRecipe[name], draft);
  if (!good) return [null, 'That step no longer fits the recipe.'];
  next.windowDrafts ||= {};
  delete next.windowDrafts[name];
  if (good.moves.length) next.windowDrafts[name] = good;
  return [
    next,
    good.moves.length
      ? 'Supper saved. Your supplies are still on the shelf.'
      : 'The ingredients are back on the shelf.',
  ];
}
export function servedWindow(next, recipe, log) {
  const saved = next.windowDrafts?.[recipe.name];
  if (
    !saved ||
    saved.v !== cookVersion ||
    log?.meal !== recipe.name ||
    !Array.isArray(log.moves) ||
    saved.moves.length !== log.moves.length ||
    !saved.moves.every((m, i) => log.moves[i] === m)
  )
    return false;
  return Boolean(readService(makeService(recipe), saved.moves)?.done);
}
export function finishWindow(next, recipe) {
  const { moves } = next.windowDrafts[recipe.name];
  next.windowBests ||= {};
  next.windowBests[recipe.name] = Math.min(next.windowBests[recipe.name] ?? Infinity, moves.length);
  delete next.windowDrafts[recipe.name];
}
