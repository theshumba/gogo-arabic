import {openingProgress,wordModality} from '../opening/learning.js';
import {validatePalaceArrival,palaceArrivalReadings} from './palaceArrival.js';
import {PALACE_ARRIVAL_DISTRICT} from './palaceArrivalCurriculum.js';
import {palaceArrivalAvailable} from './palaceArrivalCommands.js';
export const PALACE_ARRIVAL_TRIAL={...PALACE_ARRIVAL_DISTRICT,id:'palace_arrival',fact:'palaceArrivalPassed',requires:['coastalMasterPassed','palaceArrivalReady'],gate:'coastalMasterPassed',title:'Sami’s Petition Court trial',label:'Petition Court',storyMessage:'Read both petitions, register their correct subjects and offices, obtain both acknowledgements, retain the old entry and correction, report fairly and remember four supported readings.',after:'The petition accounts are remembered. Acknowledgements do not grant requests. Earlier worlds remain available.'};
export function palaceArrivalStoryReady(s){try{const v=validatePalaceArrival(s);return v.phase==='reported'&&v.work.reported&&v.work.retainedOld&&v.work.firstReceived&&v.work.secondReceived&&palaceArrivalReadings(v).every(r=>v.readings.includes(r.id));}catch{return false;}}
export function palaceArrivalReadiness(state,at=Date.now()){
 const opening={...state.opening,words:state.opening?.words||{}},progress=openingProgress(opening,at,PALACE_ARRIVAL_DISTRICT);
 const storyReady=palaceArrivalAvailable(state)&&palaceArrivalStoryReady(state.oasisJourney?.palaceArrival),modalityTaught=PALACE_ARRIVAL_DISTRICT.words.every(id=>opening.words[id]?.modalities?.[wordModality(opening,id)]?.taughtAt);
 return {...progress,storyReady,ready:storyReady&&modalityTaught&&progress.ready};
}
