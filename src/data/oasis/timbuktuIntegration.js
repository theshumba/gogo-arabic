import {freshTimbuktu,validateTimbuktu,applyTimbuktuEvent} from './timbuktu.js';
import {TIMBUKTU_SPACES,TIMBUKTU_IDS,TIMBUKTU_CAST,TIMBUKTU_ART} from './timbuktuPlaces.js';
import {canonicalTimbuktuCommand} from './timbuktuCommands.js';
import {canonicalTimbuktuSkip,skipTimbuktuStep} from './timbuktuDemo.js';
export const timbuktuPlacementInputs=()=>({spaces:TIMBUKTU_SPACES,ids:TIMBUKTU_IDS,cast:TIMBUKTU_CAST,assets:TIMBUKTU_ART});
export const withTimbuktuJourney=(journey,demo=false)=>({...journey,timbuktu:validateTimbuktu(journey.timbuktu,{demo:demo===true})});
export const resetTimbuktuDemo=(journey,demo=false)=>demo===true?{...journey,timbuktu:freshTimbuktu()}:journey;
// Owned plain source snapshots only. Later real Redux reducers must clone the leaf inside Immer.
export function timbuktuCommandAdapter(root,event,demo=false){try{validateTimbuktu(root?.oasisJourney?.timbuktu,{demo:demo===true});}catch{return false;}if(event?.type==='skip')return canonicalTimbuktuSkip(root,event,demo)?skipTimbuktuStep(root.oasisJourney.timbuktu):false;const e=canonicalTimbuktuCommand(root,event,demo);return e?applyTimbuktuEvent(root.oasisJourney.timbuktu,e):false;}
