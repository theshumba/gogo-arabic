import {freshFortressOfMemory,validateFortressOfMemory,applyFortressOfMemoryEvent} from './fortressOfMemory.js';
import {FORTRESS_OF_MEMORY_SPACES,FORTRESS_OF_MEMORY_IDS,FORTRESS_OF_MEMORY_CAST,FORTRESS_OF_MEMORY_ART} from './fortressOfMemoryPlaces.js';
import {canonicalFortressOfMemoryCommand} from './fortressOfMemoryCommands.js';
import {canonicalFortressOfMemorySkip,skipFortressOfMemoryStep} from './fortressOfMemoryDemo.js';
export const fortressOfMemoryPlacementInputs=()=>({spaces:FORTRESS_OF_MEMORY_SPACES,ids:FORTRESS_OF_MEMORY_IDS,cast:FORTRESS_OF_MEMORY_CAST,assets:FORTRESS_OF_MEMORY_ART});
export const withFortressOfMemoryJourney=(journey,demo=false)=>({...journey,fortressOfMemory:validateFortressOfMemory(journey.fortressOfMemory,{demo:demo===true})});
export const resetFortressOfMemoryDemo=(journey,demo=false)=>demo===true?{...journey,fortressOfMemory:freshFortressOfMemory()}:journey;
// Owned plain source snapshots only. Later real Redux reducers must clone the leaf inside Immer.
export function fortressOfMemoryCommandAdapter(root,event,demo=false){try{validateFortressOfMemory(root?.oasisJourney?.fortressOfMemory,{demo:demo===true});}catch{return false;}if(event?.type==='skip')return canonicalFortressOfMemorySkip(root,event,demo)?skipFortressOfMemoryStep(root.oasisJourney.fortressOfMemory):false;const e=canonicalFortressOfMemoryCommand(root,event,demo);return e?applyFortressOfMemoryEvent(root.oasisJourney.fortressOfMemory,e):false;}
