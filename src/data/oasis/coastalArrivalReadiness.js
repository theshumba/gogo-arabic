import {openingProgress,wordModality} from '../opening/learning.js';
import {validateCoastalArrival,coastalArrivalReadings} from './coastalArrival.js';
import {COASTAL_ARRIVAL_DISTRICT} from './coastalArrivalCurriculum.js';
import {coastalArrivalAvailable} from './coastalArrivalCommands.js';
export const COASTAL_ARRIVAL_TRIAL={...COASTAL_ARRIVAL_DISTRICT,fact:'coastalArrivalPassed',requires:['mountainMasterPassed','coastalArrivalReady'],gate:'mountainMasterPassed',title:'Amin’s Arrival Quay trial',label:'Arrival Quay',storyMessage:'Hear the arrival, check the original manifest, complete the two actual crate deliveries, clarify and retain the correction, report what happened and read all four supported accounts.',after:'The arrival and corrected delivery account are remembered. Earlier worlds remain available.'};
export function coastalArrivalStoryReady(s){try{const v=validateCoastalArrival(s);return v.phase==='reported'&&v.work.reported&&v.work.tasks.length===4&&v.retainedOld&&coastalArrivalReadings(v).every(r=>v.readings.includes(r.id));}catch{return false;}}
export function coastalArrivalReadiness(state,at=Date.now()){
 const opening={...state.opening,words:state.opening?.words||{}},progress=openingProgress(opening,at,COASTAL_ARRIVAL_DISTRICT);
 const storyReady=coastalArrivalAvailable(state)&&coastalArrivalStoryReady(state.oasisJourney?.coastalArrival),modalityTaught=COASTAL_ARRIVAL_DISTRICT.words.every(id=>opening.words[id]?.modalities?.[wordModality(opening,id)]?.taughtAt);
 return {...progress,storyReady,ready:storyReady&&modalityTaught&&progress.ready};
}
