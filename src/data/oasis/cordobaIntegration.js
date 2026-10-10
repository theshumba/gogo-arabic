import {freshCordoba,validateCordoba,applyCordobaEvent} from './cordoba.js';
import {CORDOBA_SPACES,CORDOBA_IDS,CORDOBA_CAST,CORDOBA_ART} from './cordobaPlaces.js';
import {canonicalCordobaCommand} from './cordobaCommands.js';
import {canonicalCordobaSkip,skipCordobaStep} from './cordobaDemo.js';
export const cordobaPlacementInputs=()=>({spaces:CORDOBA_SPACES,ids:CORDOBA_IDS,cast:CORDOBA_CAST,assets:CORDOBA_ART});
export const withCordobaJourney=(journey,demo=false)=>({...journey,cordoba:validateCordoba(journey.cordoba,{demo:demo===true})});
export const resetCordobaDemo=(journey,demo=false)=>demo===true?{...journey,cordoba:freshCordoba()}:journey;
// Owned plain source snapshots only. Later real Redux reducers must clone the leaf inside Immer.
export function cordobaCommandAdapter(root,event,demo=false){if(event?.type==='skip')return canonicalCordobaSkip(root,event,demo)?skipCordobaStep(root.oasisJourney.cordoba):false;const e=canonicalCordobaCommand(root,event,demo);return e?applyCordobaEvent(root.oasisJourney.cordoba,e):false;}
