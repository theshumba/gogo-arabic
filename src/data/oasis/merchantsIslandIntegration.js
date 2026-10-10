import {freshMerchantsIsland,validateMerchantsIsland,applyMerchantsIslandEvent} from './merchantsIsland.js';
import {MERCHANTS_ISLAND_SPACES,MERCHANTS_ISLAND_IDS,MERCHANTS_ISLAND_CAST,MERCHANTS_ISLAND_ART} from './merchantsIslandPlaces.js';
import {canonicalMerchantsIslandCommand} from './merchantsIslandCommands.js';
import {canonicalMerchantsIslandSkip,skipMerchantsIslandStep} from './merchantsIslandDemo.js';
export const merchantsIslandPlacementInputs=()=>({spaces:MERCHANTS_ISLAND_SPACES,ids:MERCHANTS_ISLAND_IDS,cast:MERCHANTS_ISLAND_CAST,assets:MERCHANTS_ISLAND_ART});
export const withMerchantsIslandJourney=(journey,demo=false)=>({...journey,merchantsIsland:validateMerchantsIsland(journey.merchantsIsland,{demo:demo===true})});
export const resetMerchantsIslandDemo=(journey,demo=false)=>demo===true?{...journey,merchantsIsland:freshMerchantsIsland()}:journey;
// Owned plain source snapshots only. Later real Redux reducers must clone the leaf inside Immer.
export function merchantsIslandCommandAdapter(root,event,demo=false){try{validateMerchantsIsland(root?.oasisJourney?.merchantsIsland,{demo:demo===true});}catch{return false;}if(event?.type==='skip')return canonicalMerchantsIslandSkip(root,event,demo)?skipMerchantsIslandStep(root.oasisJourney.merchantsIsland):false;const e=canonicalMerchantsIslandCommand(root,event,demo);return e?applyMerchantsIslandEvent(root.oasisJourney.merchantsIsland,e):false;}
