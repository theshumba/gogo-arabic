import {openingProgress,wordModality} from '../opening/learning.js';
import {validatePalaceCouncil,palaceCouncilReadings} from './palaceCouncil.js';
import {PALACE_COUNCIL_DISTRICT} from './palaceCouncilCurriculum.js';
import {palaceCouncilAvailable} from './palaceCouncilCommands.js';
export const PALACE_COUNCIL_TRIAL={...PALACE_COUNCIL_DISTRICT,id:'palace_council',fact:'palaceCouncilPassed',requires:['palaceGardensPassed','palaceCouncilReady'],gate:'palaceGardensPassed',title:'Abeer’s Palace Council trial',label:'Palace Council',storyMessage:'Compare both retained proposals and the available-session notice, clarify the disagreement, record the bounded decision with its named pending next action and remember four supported readings.',after:'The claims and decision remain distinct. Ghada’s follow-up stays pending, and earlier worlds remain available.'};
export function palaceCouncilStoryReady(s){try{const v=validatePalaceCouncil(s);return v.phase==='reported'&&v.work.reported&&v.work.reviewed&&v.work.acknowledged&&v.work.clarified&&v.work.retainedClaims&&v.work.comparisons.length===3&&v.work.nextActor==='palaceCouncilGhada'&&v.work.nextAction==='compare-retained-record'&&palaceCouncilReadings(v).every(r=>v.readings.includes(r.id));}catch{return false;}}
export function palaceCouncilReadiness(state,at=Date.now()){
 const opening={...state.opening,words:state.opening?.words||{}},progress=openingProgress(opening,at,PALACE_COUNCIL_DISTRICT);
 const storyReady=palaceCouncilAvailable(state)&&palaceCouncilStoryReady(state.oasisJourney?.palaceCouncil),modalityTaught=PALACE_COUNCIL_DISTRICT.words.every(id=>opening.words[id]?.modalities?.[wordModality(opening,id)]?.taughtAt);
 return {...progress,storyReady,ready:storyReady&&modalityTaught&&progress.ready};
}
