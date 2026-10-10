import { IS_DEMO } from '../../services/playMode.js';
import { canonicalBaghdadCommand } from './baghdadCommands.js';
import { canonicalBaghdadDemoSkip, baghdadDemoMoment } from './baghdadDemo.js';
// Unregistered until the guarded shared reducer proposal is deliberately applied.
export const baghdadCommand = event => (dispatch, getState) => {
  const before = getState().oasisJourney?.baghdad;
  const canonical = event?.type === 'skip'
    ? canonicalBaghdadDemoSkip(getState(), event, IS_DEMO)
    : canonicalBaghdadCommand(getState(), event, IS_DEMO);
  if (!canonical) return false;
  dispatch({ type: 'oasisJourney/baghdadEvent', payload: canonical });
  return getState().oasisJourney?.baghdad?.revision !== before?.revision;
};
export const resetDemoBaghdad = () => dispatch => {
  if (!IS_DEMO) return false;
  dispatch({ type: 'oasisJourney/resetDemoBaghdad' });
  return true;
};
export const setDemoBaghdadMoment = payload => dispatch => {
  if (!IS_DEMO) return false;
  try { baghdadDemoMoment(payload?.id, payload?.variant); } catch { return false; }
  dispatch({ type: 'oasisJourney/setDemoBaghdadMoment', payload });
  return true;
};
