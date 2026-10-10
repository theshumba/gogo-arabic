import {freshSamarkand,validateSamarkand,applySamarkandEvent} from './samarkand.js';
import {SAMARKAND_SPACES,SAMARKAND_IDS,SAMARKAND_CAST,SAMARKAND_ART} from './samarkandPlaces.js';
import {canonicalSamarkandCommand} from './samarkandCommands.js';
import {canonicalSamarkandSkip,skipSamarkandStep} from './samarkandDemo.js';
export const samarkandPlacementInputs=()=>({spaces:SAMARKAND_SPACES,ids:SAMARKAND_IDS,cast:SAMARKAND_CAST,assets:SAMARKAND_ART});
export const withSamarkandJourney=(journey,demo=false)=>({...journey,samarkand:validateSamarkand(journey.samarkand,{demo:demo===true})});
export const resetSamarkandDemo=(journey,demo=false)=>demo===true?{...journey,samarkand:freshSamarkand()}:journey;
// Owned plain source snapshots only. Later real Redux reducers must clone the leaf inside Immer.
export function samarkandCommandAdapter(root,event,demo=false){try{validateSamarkand(root?.oasisJourney?.samarkand,{demo:demo===true});}catch{return false;}if(event?.type==='skip')return canonicalSamarkandSkip(root,event,demo)?skipSamarkandStep(root.oasisJourney.samarkand):false;const e=canonicalSamarkandCommand(root,event,demo);return e?applySamarkandEvent(root.oasisJourney.samarkand,e):false;}
