import {freshGranada,validateGranada,applyGranadaEvent} from './granada.js';
import {GRANADA_SPACES,GRANADA_IDS,GRANADA_CAST,GRANADA_ART} from './granadaPlaces.js';
import {canonicalGranadaCommand} from './granadaCommands.js';
import {canonicalGranadaSkip,skipGranadaStep} from './granadaDemo.js';
export const granadaPlacementInputs=()=>({spaces:GRANADA_SPACES,ids:GRANADA_IDS,cast:GRANADA_CAST,assets:GRANADA_ART});
export const withGranadaJourney=(journey,demo=false)=>({...journey,granada:validateGranada(journey.granada,{demo:demo===true})});
export const resetGranadaDemo=(journey,demo=false)=>demo===true?{...journey,granada:freshGranada()}:journey;
// Owned plain source snapshots only. Later real Redux reducers must clone the leaf inside Immer.
export function granadaCommandAdapter(root,event,demo=false){try{validateGranada(root?.oasisJourney?.granada,{demo:demo===true});}catch{return false;}if(event?.type==='skip')return canonicalGranadaSkip(root,event,demo)?skipGranadaStep(root.oasisJourney.granada):false;const e=canonicalGranadaCommand(root,event,demo);return e?applyGranadaEvent(root.oasisJourney.granada,e):false;}
