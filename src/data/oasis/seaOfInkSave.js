import { validateSeaOfInk, seaOfInkAvailable, freshSeaOfInk } from './seaOfInk.js';
export function withSeaOfInkJourney(journey, { demo = false } = {}) {
  return { ...journey, seaOfInk: validateSeaOfInk(journey?.seaOfInk, { demo }) };
}
export function validateSeaOfInkRoot(root, { demo = false } = {}) {
  const leaf = validateSeaOfInk(root?.oasisJourney?.seaOfInk, { demo });
  if (!demo && leaf.phase !== 'idle' && !seaOfInkAvailable(root))
    throw Error('Sea of Ink must retain its eight genuinely earned pages and played ending');
  return root;
}
export const seaOfInkChangedJourney = (root, leaf, { demo = false } = {}) => {
  const journey = { ...root.oasisJourney, seaOfInk: validateSeaOfInk(leaf, { demo }) };
  validateSeaOfInkRoot({ ...root, oasisJourney: journey }, { demo });
  return journey;
};
