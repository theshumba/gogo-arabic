import { longLimits } from './progress.js';
import { bindMatter } from './testimony.js';

// Keep the card on the desk. Fetch its pages only when it is opened.
export const docket = [
  [
    'HRG-01',
    'Palace',
    'The dog with two families',
    'He visits one family by day and another by night. Is he getting two breakfasts?',
    () => import('./matters/HRG-01.js'),
  ],
].map(([id, world, title, brief, load]) => ({
  id,
  world,
  title,
  brief,
  load,
  size: longLimits[id],
}));
export const matterById = Object.fromEntries(docket.map((c) => [c.id, c]));
export async function readMatter(id) {
  const card = matterById[id];
  const module = await card.load();
  return { ...card, ...bindMatter(id, module.default) };
}
