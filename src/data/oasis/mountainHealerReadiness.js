import {openingProgress,wordModality} from '../opening/learning.js';
import {validateMountainHealer,mountainHealerReadings} from './mountainHealer.js';
import {MOUNTAIN_HEALER_DISTRICT} from './mountainHealerCurriculum.js';
import {mountainHealerAvailable} from './mountainHealerWorkCommands.js';
export const MOUNTAIN_HEALER_TRIAL={...MOUNTAIN_HEALER_DISTRICT,fact:'mountainHealerPassed',requires:['mountainArrivalPassed','mountainHealerReady'],gate:'mountainArrivalPassed',title:'Anwar’s Court trial',label:'Healer’s Court',storyMessage:'Hear both requests, clarify them, confirm the changed waiting place, relay the actual family message, see both help tasks finish, report to reception and remember the four readings first.',after:'The two requests and waiting help are remembered. Revisit the court, garden, family and washing place.'};
export function mountainHealerStoryReady(s){try{const v=validateMountainHealer(s);return v.reported&&v.work.reported&&mountainHealerReadings(v).every(r=>v.readings.includes(r.id));}catch{return false;}}
export function mountainHealerReadiness(state,at=Date.now()){
 const opening={...state.opening,words:state.opening?.words||{}},progress=openingProgress(opening,at,MOUNTAIN_HEALER_DISTRICT);
 const storyReady=mountainHealerAvailable(state)&&mountainHealerStoryReady(state.oasisJourney?.mountainHealer);
 const modalityTaught=MOUNTAIN_HEALER_DISTRICT.words.every(id=>opening.words?.[id]?.modalities?.[wordModality(opening,id)]?.taughtAt);
 return {...progress,storyReady,ready:storyReady&&modalityTaught&&progress.ready};
}
