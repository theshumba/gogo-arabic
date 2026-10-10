import {openingProgress,wordModality} from '../opening/learning.js';
import {validatePalaceGardens,palaceGardensReadings} from './palaceGardens.js';
import {PALACE_GARDENS_DISTRICT} from './palaceGardensCurriculum.js';
import {palaceGardensAvailable} from './palaceGardensCommands.js';
export const PALACE_GARDENS_TRIAL={...PALACE_GARDENS_DISTRICT,id:'palace_gardens',fact:'palaceGardensPassed',requires:['palaceGalleryPassed','palaceGardensReady'],gate:'palaceGalleryPassed',title:'Maysa’s Palace Gardens trial',label:'Palace Gardens',storyMessage:'Inspect both garden passages, conserve two water units across two beds, revise the visitor reservation, retain the original explanation and remember four supported readings.',after:'The shared plan is remembered. The original, correction and cared-for beds remain visible. Earlier worlds remain available.'};
export function palaceGardensStoryReady(s){try{const v=validatePalaceGardens(s);return v.phase==='reported'&&v.work.reported&&v.work.retainedOriginal&&v.work.reviewed&&v.work.inspections.length===2&&v.work.watered.length===2&&v.work.unitsRemaining===0&&palaceGardensReadings(v).every(r=>v.readings.includes(r.id));}catch{return false;}}
export function palaceGardensReadiness(state,at=Date.now()){
 const opening={...state.opening,words:state.opening?.words||{}},progress=openingProgress(opening,at,PALACE_GARDENS_DISTRICT);
 const storyReady=palaceGardensAvailable(state)&&palaceGardensStoryReady(state.oasisJourney?.palaceGardens),modalityTaught=PALACE_GARDENS_DISTRICT.words.every(id=>opening.words[id]?.modalities?.[wordModality(opening,id)]?.taughtAt);
 return {...progress,storyReady,ready:storyReady&&modalityTaught&&progress.ready};
}
