import {freshForestOfTales,validateForestOfTales,applyForestOfTalesEvent} from './forestOfTales.js';
import {FOREST_OF_TALES_SPACES,FOREST_OF_TALES_IDS,FOREST_OF_TALES_CAST,FOREST_OF_TALES_ART} from './forestOfTalesPlaces.js';
import {canonicalForestOfTalesCommand} from './forestOfTalesCommands.js';
import {canonicalForestOfTalesSkip,skipForestOfTalesStep} from './forestOfTalesDemo.js';
export const forestOfTalesPlacementInputs=()=>({spaces:FOREST_OF_TALES_SPACES,ids:FOREST_OF_TALES_IDS,cast:FOREST_OF_TALES_CAST,assets:FOREST_OF_TALES_ART});
export const withForestOfTalesJourney=(journey,demo=false)=>({...journey,forestOfTales:validateForestOfTales(journey.forestOfTales,{demo:demo===true})});
export const resetForestOfTalesDemo=(journey,demo=false)=>demo===true?{...journey,forestOfTales:freshForestOfTales()}:journey;
// Owned plain source snapshots only. Later real Redux reducers must clone the leaf inside Immer.
export function forestOfTalesCommandAdapter(root,event,demo=false){try{validateForestOfTales(root?.oasisJourney?.forestOfTales,{demo:demo===true});}catch{return false;}if(event?.type==='skip')return canonicalForestOfTalesSkip(root,event,demo)?skipForestOfTalesStep(root.oasisJourney.forestOfTales):false;const e=canonicalForestOfTalesCommand(root,event,demo);return e?applyForestOfTalesEvent(root.oasisJourney.forestOfTales,e):false;}
