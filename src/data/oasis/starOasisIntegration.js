import {freshStarOasis,validateStarOasis,applyStarOasisEvent} from './starOasis.js';
import {STAR_OASIS_SPACES,STAR_OASIS_IDS,STAR_OASIS_CAST,STAR_OASIS_ART} from './starOasisPlaces.js';
import {canonicalStarOasisCommand} from './starOasisCommands.js';
import {canonicalStarOasisSkip,skipStarOasisStep} from './starOasisDemo.js';
export const starOasisPlacementInputs=()=>({spaces:STAR_OASIS_SPACES,ids:STAR_OASIS_IDS,cast:STAR_OASIS_CAST,assets:STAR_OASIS_ART});
export const withStarOasisJourney=(journey,demo=false)=>({...journey,starOasis:validateStarOasis(journey.starOasis,{demo:demo===true})});
export const resetStarOasisDemo=(journey,demo=false)=>demo===true?{...journey,starOasis:freshStarOasis()}:journey;
// Owned plain source snapshots only. Later real Redux reducers must clone the leaf inside Immer.
export function starOasisCommandAdapter(root,event,demo=false){try{validateStarOasis(root?.oasisJourney?.starOasis,{demo:demo===true});}catch{return false;}if(event?.type==='skip')return canonicalStarOasisSkip(root,event,demo)?skipStarOasisStep(root.oasisJourney.starOasis):false;const e=canonicalStarOasisCommand(root,event,demo);return e?applyStarOasisEvent(root.oasisJourney.starOasis,e):false;}
