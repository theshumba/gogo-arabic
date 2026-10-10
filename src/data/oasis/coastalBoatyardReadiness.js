import {openingProgress,wordModality} from '../opening/learning.js';
import {validateCoastalBoatyard,coastalBoatyardReadings} from './coastalBoatyard.js';
import {COASTAL_BOATYARD_DISTRICT} from './coastalBoatyardCurriculum.js';
import {coastalBoatyardAvailable} from './coastalBoatyardCommands.js';
export const COASTAL_BOATYARD_TRIAL={...COASTAL_BOATYARD_DISTRICT,fact:'coastalBoatyardPassed',requires:['coastalArrivalPassed','coastalBoatyardReady'],gate:'coastalArrivalPassed',title:'Marwan’s Boatyard trial',label:'The working boatyard',storyMessage:'Complete and inspect the finite hull and sail repairs, retain the old estimate beside the measured correction, recount actual cloth use and read the four supported accounts.',after:'The repaired boat remains on its cradle. The next district and earlier returns require deliberate integration.'};
export function coastalBoatyardStoryReady(s){try{const v=validateCoastalBoatyard(s);return v.phase==='reported'&&v.work.reported&&v.work.hullChecked&&v.work.sailChecked&&v.retainedOld&&coastalBoatyardReadings(v).every(r=>v.readings.includes(r.id));}catch{return false;}}
export function coastalBoatyardReadiness(state,at=Date.now()){
 const opening={...state.opening,words:state.opening?.words||{}},progress=openingProgress(opening,at,COASTAL_BOATYARD_DISTRICT),storyReady=coastalBoatyardAvailable(state)&&coastalBoatyardStoryReady(state.oasisJourney?.coastalBoatyard),modalityTaught=COASTAL_BOATYARD_DISTRICT.words.every(id=>opening.words[id]?.modalities?.[wordModality(opening,id)]?.taughtAt);
 return {...progress,storyReady,ready:storyReady&&modalityTaught&&progress.ready};
}
