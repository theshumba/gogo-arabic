import { freshSeaOfInk, validateSeaOfInk } from './seaOfInk.js';
import { seaOfInkCommandResult } from './seaOfInkCommands.js';
import { canonicalSeaOfInkCommand } from './seaOfInkCommands.js';
import { seaOfInkDemoAdvance, seaOfInkDemoPreset } from './seaOfInkDemo.js';
export const SEA_OF_INK_COMMAND = 'seaOfInk/player-command';
// A reducer action includes the fresh current physical evidence; all state changes pass the central command.
export function seaOfInkReduce(root, action, { demo = false } = {}) {
  if (action?.type !== SEA_OF_INK_COMMAND) return root;
  const p = action.payload;
  if (p?.demo !== demo) return root;
  if (p.event?.type === 'skip') {
    if (!demo || !canonicalSeaOfInkCommand(root, p.event, { demo, physical: p.physical }))
      return root;
    const leaf = validateSeaOfInk(root.oasisJourney.seaOfInk, { demo });
    if (!seaOfInkDemoAdvance(leaf)) return root;
    return { ...root, oasisJourney: { ...root.oasisJourney, seaOfInk: leaf } };
  }
  const leaf = seaOfInkCommandResult(root, p.event, { demo, physical: p.physical });
  return leaf ? { ...root, oasisJourney: { ...root.oasisJourney, seaOfInk: leaf } } : root;
}
export const seaOfInkDemoJourney = (journey, chapter, variant, demo = false) => {
  if (!demo) return journey;
  const leaf = seaOfInkDemoPreset(chapter, variant);
  return leaf ? { ...journey, seaOfInk: leaf } : journey;
};
export const seaOfInkResetDemoChecks = (state, demo = false) => {
  if (!demo) return state;
  return {
    ...state,
    completedChecks: Object.fromEntries(
      Object.entries(state.completedChecks || {}).filter(([key]) => !key.startsWith('seaOfInk:'))
    ),
    opening: {
      ...state.opening,
      words: Object.fromEntries(
        Object.entries(state.opening?.words || {}).filter(
          ([id]) => !['tibaa', 'tabaa', 'matbaa'].includes(id)
        )
      ),
    },
  };
};
