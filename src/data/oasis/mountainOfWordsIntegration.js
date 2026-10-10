import {freshMountainOfWords,validateMountainOfWords,applyMountainOfWordsEvent} from './mountainOfWords.js';
import {MOUNTAIN_OF_WORDS_SPACES,MOUNTAIN_OF_WORDS_IDS,MOUNTAIN_OF_WORDS_CAST,MOUNTAIN_OF_WORDS_ART} from './mountainOfWordsPlaces.js';
import {canonicalMountainOfWordsCommand} from './mountainOfWordsCommands.js';
import {canonicalMountainOfWordsSkip,skipMountainOfWordsStep} from './mountainOfWordsDemo.js';
export const mountainOfWordsPlacementInputs=()=>({spaces:MOUNTAIN_OF_WORDS_SPACES,ids:MOUNTAIN_OF_WORDS_IDS,cast:MOUNTAIN_OF_WORDS_CAST,assets:MOUNTAIN_OF_WORDS_ART});
export const withMountainOfWordsJourney=(journey,demo=false)=>({...journey,mountainOfWords:validateMountainOfWords(journey.mountainOfWords,{demo:demo===true})});
export const resetMountainOfWordsDemo=(journey,demo=false)=>demo===true?{...journey,mountainOfWords:freshMountainOfWords()}:journey;
// Owned plain source snapshots only. Later real Redux reducers must clone the leaf inside Immer.
export function mountainOfWordsCommandAdapter(root,event,demo=false){try{validateMountainOfWords(root?.oasisJourney?.mountainOfWords,{demo:demo===true});}catch{return false;}if(event?.type==='skip')return canonicalMountainOfWordsSkip(root,event,demo)?skipMountainOfWordsStep(root.oasisJourney.mountainOfWords):false;const e=canonicalMountainOfWordsCommand(root,event,demo);return e?applyMountainOfWordsEvent(root.oasisJourney.mountainOfWords,e):false;}
