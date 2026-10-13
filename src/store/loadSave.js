import {courtyardCampaignApplySave} from '../services/courtyardCampaignIntegration.js';
import {PLAY_MODE} from '../services/playMode.js';
import {freshStoryConnection,validateStoryConnection} from '../data/oasis/campaignCompleteStoryConnection.js';
import {freshCampaignCompletePocket,campaignCompletePocketValidateRoot} from '../services/campaignCompletePocketState.js';
import {professionDepthCompletePreviewValidate} from '../data/oasis/professionDepthCompletePreviewState.js';
import {professionDepthCompletePreviewModels} from '../data/oasis/professionDepthCompletePreviewModels.js';
import {focusJourneysCompleteValidate} from '../data/oasis/focusJourneysCompletePreviewRuntime.js';
import {postStoryHomeValidate} from '../data/oasis/postStoryHomeCompletePreviewRuntime.js';
import {IS_DEMO} from '../services/playMode.js';
/**
 * Loading a save slot or backup file replaces the saved slices in one step.
 * Slices missing from the save (transient ones such as ui) keep their live value, and nested
 * redux-persist slices keep their live `_persist` bookkeeping so persistence carries on normally.
 */
export const LOAD_SAVE = 'save/load';

export const loadSave = (data) => ({ type: LOAD_SAVE, payload: data });

export const withLoadSave = (reducer) => (state, action) => {
  if (action.type !== LOAD_SAVE || !state) return reducer(state, action);
  action={...action,payload:{...action.payload,storyConnection:action.payload?.storyConnection||freshStoryConnection(IS_DEMO?'demo':'normal')}};validateStoryConnection(action.payload.storyConnection,{mode:IS_DEMO?'demo':'normal',root:{...state,...action.payload}});
  if(!IS_DEMO){action={...action,payload:{...action.payload,campaignCompletePocket:action.payload?.campaignCompletePocket||freshCampaignCompletePocket()}};campaignCompletePocketValidateRoot({...state,...action.payload});}
  action={...action,payload:focusJourneysCompleteValidate(postStoryHomeValidate({...state,...action.payload},{demo:IS_DEMO}),{demo:IS_DEMO})};
  action={...action,payload:professionDepthCompletePreviewValidate({...state,...action.payload},{demo:IS_DEMO})};
  professionDepthCompletePreviewModels(IS_DEMO?'demo':'normal')?.stop();
  action={...action,payload:courtyardCampaignApplySave(action.payload,PLAY_MODE)};
  const next = { ...state };
  for (const [key, value] of Object.entries(action.payload || {})) {
    if (key === '_persist' || !(key in state)) continue;
    const liveMeta = state[key]?._persist;
    next[key] = liveMeta ? { ...value, _persist: liveMeta } : value;
  }
  return reducer(next, { type: `${LOAD_SAVE}/applied` });
};
