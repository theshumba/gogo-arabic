import {freshDamascus,validateDamascus,applyDamascusEvent} from './damascus.js';
import {DAMASCUS_SPACES,DAMASCUS_IDS,DAMASCUS_CAST,DAMASCUS_ART} from './damascusPlaces.js';
import {canonicalDamascusCommand} from './damascusCommands.js';
import {canonicalDamascusSkip,skipDamascusStep} from './damascusDemo.js';
export const damascusPlacementInputs=()=>({spaces:DAMASCUS_SPACES,ids:DAMASCUS_IDS,cast:DAMASCUS_CAST,assets:DAMASCUS_ART});
export const withDamascusJourney=(journey,demo=false)=>({...journey,damascus:validateDamascus(journey.damascus,{demo:demo===true})});
export const resetDamascusDemo=(journey,demo=false)=>demo===true?{...journey,damascus:freshDamascus()}:journey;
// Owned plain source snapshots only. Later real Redux reducers must clone the leaf inside Immer.
export function damascusCommandAdapter(root,event,demo=false){try{validateDamascus(root?.oasisJourney?.damascus,{demo:demo===true});}catch{return false;}if(event?.type==='skip')return canonicalDamascusSkip(root,event,demo)?skipDamascusStep(root.oasisJourney.damascus):false;const e=canonicalDamascusCommand(root,event,demo);return e?applyDamascusEvent(root.oasisJourney.damascus,e):false;}
