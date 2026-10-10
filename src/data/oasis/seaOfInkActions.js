import { SEA_OF_INK_COMMAND } from './seaOfInkStore.js';
import { canonicalSeaOfInkCommand } from './seaOfInkCommands.js';
export function seaOfInkPlayerCommand(event, readPhysical, { demo = false } = {}) {
  return (dispatch, getState) => {
    if (typeof readPhysical !== 'function') return false;
    const root = getState(),
      old = root.oasisJourney?.seaOfInk,
      physical = readPhysical(),
      timed = [
        'answer',
        'supply',
        'copy',
        'lift-wet',
        'seat-wet',
        'dry',
        'lift-dry',
        'bind',
        'shelve',
      ].includes(event.type),
      e = { ...event, ...(timed ? { at: Date.now(), token: globalThis.crypto.randomUUID() } : {}) };
    if (!canonicalSeaOfInkCommand(root, e, { demo, physical })) return false;
    dispatch({ type: SEA_OF_INK_COMMAND, payload: { event: e, physical, demo } });
    return getState().oasisJourney?.seaOfInk !== old;
  };
}
