import {openingProgress,wordModality} from '../opening/learning.js';
import {validateMountainPass,mountainPassReadings} from './mountainPass.js';
import {MOUNTAIN_PASS_DISTRICT} from './mountainPassCurriculum.js';
import {mountainPassAvailable} from './mountainPassWorkCommands.js';
export const MOUNTAIN_PASS_TRIAL={...MOUNTAIN_PASS_DISTRICT,fact:'mountainPassPassed',requires:['mountainShelterPassed','mountainPassReady'],gate:'mountainShelterPassed',title:'Nabil’s departure trial',label:'Pass Departure',storyMessage:'Relay the observations and separate needs, check the three rehearsal stops, retain and correct the retelling, agree the conditional future plan and read all four accounts.',after:'The checked stages and corrected departure account are remembered. Take the linked account to the Mountain scholar.'};
export function mountainPassStoryReady(s){try{const v=validateMountainPass(s);return v.reported&&v.work.reported&&v.work.checked.length===3&&v.oldRetellingRetained&&v.retellingClarified&&v.corrected&&v.conditionAgreed&&mountainPassReadings(v).every(r=>v.readings.includes(r.id));}catch{return false;}}
export function mountainPassReadiness(state,at=Date.now()){
 const opening={...state.opening,words:state.opening?.words||{}},progress=openingProgress(opening,at,MOUNTAIN_PASS_DISTRICT),s=state.oasisJourney?.mountainPass;
 const contextMatches=s?.weatherVariant===state.oasisJourney?.mountainWeather?.variant&&s?.shelterVariant===state.oasisJourney?.mountainShelter?.variant;
 const storyReady=mountainPassAvailable(state)&&contextMatches&&mountainPassStoryReady(s);
 const modalityTaught=MOUNTAIN_PASS_DISTRICT.words.every(id=>opening.words[id]?.modalities?.[wordModality(opening,id)]?.taughtAt);
 return {...progress,storyReady,ready:storyReady&&modalityTaught&&progress.ready};
}
