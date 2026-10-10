// Explicit isolated adapters for later root integration. Importing this registers nothing.
import { BAGHDAD_SPACES, BAGHDAD_CAST, BAGHDAD_IDS, BAGHDAD_ART, BAGHDAD_ARRIVAL } from './baghdadPlaces.js';
import { freshBaghdad, validateBaghdad, baghdadAvailable, applyBaghdadEvent } from './baghdad.js';
import { canonicalBaghdadCommand } from './baghdadCommands.js';
import { canonicalBaghdadDemoSkip, skipBaghdadStep } from './baghdadDemo.js';
export const baghdadPlacementInputs = () => ({ spaces: BAGHDAD_SPACES, cast: BAGHDAD_CAST, ids: BAGHDAD_IDS, assets: BAGHDAD_ART });
export function withBaghdadJourney(journey, demo = false) {
  return { ...journey, baghdad: validateBaghdad(journey.baghdad, { demo: demo === true }) };
}
// For owned mutable source snapshots, not Redux getState() results.
// Real Redux thunks canonicalise first, then dispatch a leaf reducer event inside Immer.
export function baghdadCommandAdapter(root, event, demo = false) {
  if (event?.type === 'skip') {
    if (!canonicalBaghdadDemoSkip(root, event, demo)) return false;
    return skipBaghdadStep(root.oasisJourney.baghdad);
  }
  const canonical = canonicalBaghdadCommand(root, event, demo);
  return canonical ? applyBaghdadEvent(root.oasisJourney.baghdad, canonical) : false;
}
export function baghdadTravelEntry(root, demo = false) {
  return { id: 'baghdad', name: 'Baghdad', available: baghdadAvailable(root, demo), ...structuredClone(BAGHDAD_ARRIVAL), ...(baghdadAvailable(root, demo) ? {} : { reason: 'Complete the eight-page manuscript story and its ending before visiting Baghdad.' }) };
}
// Scoped demo reset stays outside normal progress, words, FSRS, achievements and pages.
export function resetBaghdadDemo(journey, demo = false) {
  return demo === true ? { ...journey, baghdad: freshBaghdad() } : journey;
}
