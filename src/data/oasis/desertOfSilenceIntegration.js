import {freshDesertOfSilence,validateDesertOfSilence,applyDesertOfSilenceEvent} from './desertOfSilence.js';
import {DESERT_OF_SILENCE_SPACES,DESERT_OF_SILENCE_IDS,DESERT_OF_SILENCE_CAST,DESERT_OF_SILENCE_ART} from './desertOfSilencePlaces.js';
import {canonicalDesertOfSilenceCommand} from './desertOfSilenceCommands.js';
import {canonicalDesertOfSilenceSkip,skipDesertOfSilenceStep} from './desertOfSilenceDemo.js';
export const desertOfSilencePlacementInputs=()=>({spaces:DESERT_OF_SILENCE_SPACES,ids:DESERT_OF_SILENCE_IDS,cast:DESERT_OF_SILENCE_CAST,assets:DESERT_OF_SILENCE_ART});
export const withDesertOfSilenceJourney=(journey,demo=false)=>({...journey,desertOfSilence:validateDesertOfSilence(journey.desertOfSilence,{demo:demo===true})});
export const resetDesertOfSilenceDemo=(journey,demo=false)=>demo===true?{...journey,desertOfSilence:freshDesertOfSilence()}:journey;
// Owned plain source snapshots only. Later real Redux reducers must clone the leaf inside Immer.
export function desertOfSilenceCommandAdapter(root,event,demo=false){try{validateDesertOfSilence(root?.oasisJourney?.desertOfSilence,{demo:demo===true});}catch{return false;}if(event?.type==='skip')return canonicalDesertOfSilenceSkip(root,event,demo)?skipDesertOfSilenceStep(root.oasisJourney.desertOfSilence):false;const e=canonicalDesertOfSilenceCommand(root,event,demo);return e?applyDesertOfSilenceEvent(root.oasisJourney.desertOfSilence,e):false;}
