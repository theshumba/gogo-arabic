import {freshFez,validateFez,applyFezEvent} from './fez.js';
import {FEZ_SPACES,FEZ_IDS,FEZ_CAST,FEZ_ART} from './fezPlaces.js';
import {canonicalFezCommand} from './fezCommands.js';
import {canonicalFezSkip,skipFezStep} from './fezDemo.js';
export const fezPlacementInputs=()=>({spaces:FEZ_SPACES,ids:FEZ_IDS,cast:FEZ_CAST,assets:FEZ_ART});
export const withFezJourney=(journey,demo=false)=>({...journey,fez:validateFez(journey.fez,{demo:demo===true})});
export const resetFezDemo=(journey,demo=false)=>demo===true?{...journey,fez:freshFez()}:journey;
// Owned plain source snapshots only. Later real Redux reducers must clone the leaf inside Immer.
export function fezCommandAdapter(root,event,demo=false){try{validateFez(root?.oasisJourney?.fez,{demo:demo===true});}catch{return false;}if(event?.type==='skip')return canonicalFezSkip(root,event,demo)?skipFezStep(root.oasisJourney.fez):false;const e=canonicalFezCommand(root,event,demo);return e?applyFezEvent(root.oasisJourney.fez,e):false;}
