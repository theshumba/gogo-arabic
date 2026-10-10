import {openingProgress,wordModality} from '../opening/learning.js';
import {validatePalaceChancery,palaceChanceryReadings} from './palaceChancery.js';
import {PALACE_CHANCERY_DISTRICT} from './palaceChanceryCurriculum.js';
import {palaceChanceryAvailable} from './palaceChanceryCommands.js';
export const PALACE_CHANCERY_TRIAL={...PALACE_CHANCERY_DISTRICT,id:'palace_chancery',fact:'palaceChanceryPassed',requires:['palaceArrivalPassed','palaceChanceryReady'],gate:'palaceArrivalPassed',title:'Talal’s Letter Chancery trial',label:'Letter Chancery',storyMessage:'Compose both letters with ordered modelled parts, collate their fixed addresses and exact attachments, despatch both, obtain separate acknowledgements, retain the original time and amendment and remember four supported readings.',after:'The letters are remembered. Acknowledgements do not claim a completed meeting. Earlier worlds remain available.'};
export function palaceChanceryStoryReady(s){try{const v=validatePalaceChancery(s);return v.phase==='reported'&&v.work.reported&&v.work.retainedOriginal&&v.work.one.acknowledged&&v.work.two.acknowledged&&palaceChanceryReadings(v).every(r=>v.readings.includes(r.id));}catch{return false;}}
export function palaceChanceryReadiness(state,at=Date.now()){
 const opening={...state.opening,words:state.opening?.words||{}},progress=openingProgress(opening,at,PALACE_CHANCERY_DISTRICT);
 const storyReady=palaceChanceryAvailable(state)&&palaceChanceryStoryReady(state.oasisJourney?.palaceChancery),modalityTaught=PALACE_CHANCERY_DISTRICT.words.every(id=>opening.words[id]?.modalities?.[wordModality(opening,id)]?.taughtAt);
 return {...progress,storyReady,ready:storyReady&&modalityTaught&&progress.ready};
}
