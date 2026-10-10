import {freshCairo,validateCairo,applyCairoEvent} from './cairo.js';
import {CAIRO_SPACES,CAIRO_IDS,CAIRO_CAST,CAIRO_ART} from './cairoPlaces.js';
import {canonicalCairoCommand} from './cairoCommands.js';
import {canonicalCairoSkip,skipCairoStep} from './cairoDemo.js';
export const cairoPlacementInputs=()=>({spaces:CAIRO_SPACES,ids:CAIRO_IDS,cast:CAIRO_CAST,assets:CAIRO_ART});
export const withCairoJourney=(journey,demo=false)=>({...journey,cairo:validateCairo(journey.cairo,{demo:demo===true})});
export const resetCairoDemo=(journey,demo=false)=>demo===true?{...journey,cairo:freshCairo()}:journey;
// Owned plain source snapshots only. Later real Redux reducers must clone the leaf inside Immer.
export function cairoCommandAdapter(root,event,demo=false){try{validateCairo(root?.oasisJourney?.cairo,{demo:demo===true});}catch{return false;}if(event?.type==='skip')return canonicalCairoSkip(root,event,demo)?skipCairoStep(root.oasisJourney.cairo):false;const e=canonicalCairoCommand(root,event,demo);return e?applyCairoEvent(root.oasisJourney.cairo,e):false;}
