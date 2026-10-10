import {openingProgress,wordModality} from '../opening/learning.js';
import {validateMountainHearth,mountainHearthReadings} from './mountainHearth.js';
import {MOUNTAIN_HEARTH_DISTRICT} from './mountainHearthCurriculum.js';
import {mountainHearthAvailable} from './mountainHearthWorkCommands.js';
export const MOUNTAIN_HEARTH_TRIAL={...MOUNTAIN_HEARTH_DISTRICT,fact:'mountainHearthPassed',requires:['mountainHealerPassed','mountainHearthReady'],gate:'mountainHealerPassed',title:'Nayla’s Hearth trial',label:'Hearth Lane',storyMessage:'Hear both households, clarify their wishes, revise supper without removing rest, tell Lubna, watch four portions and bread reach the table, report the actual stock and revisit the four accounts.',after:'Supper and the promise of rest are remembered. Revisit the households, kitchen, pantry, bakery and terrace.'};
export function mountainHearthStoryReady(s){try{const v=validateMountainHearth(s);return v.reported&&v.work.reported&&mountainHearthReadings().every(r=>v.readings.includes(r.id));}catch{return false;}}
export function mountainHearthReadiness(state,at=Date.now()){
 const opening={...state.opening,words:state.opening?.words||{}},progress=openingProgress(opening,at,MOUNTAIN_HEARTH_DISTRICT);
 const storyReady=mountainHearthAvailable(state)&&mountainHearthStoryReady(state.oasisJourney?.mountainHearth);
 const modalityTaught=MOUNTAIN_HEARTH_DISTRICT.words.every(id=>opening.words?.[id]?.modalities?.[wordModality(opening,id)]?.taughtAt);
 return {...progress,storyReady,ready:storyReady&&modalityTaught&&progress.ready};
}
