import {openingProgress,wordModality} from '../opening/learning.js';
import {validateMountainArrival,mountainArrivalReadings} from './mountainArrival.js';
import {MOUNTAIN_ARRIVAL_DISTRICT} from './mountainArrivalCurriculum.js';
import {mountainArrivalAvailable} from './mountainArrivalWorkCommands.js';
// Source trial contract, to be registered with the complete playable addition.
export const MOUNTAIN_ARRIVAL_TRIAL={...MOUNTAIN_ARRIVAL_DISTRICT,fact:'mountainArrivalPassed',requires:['campMasterPassed','mountainArrivalReady'],gate:'campMasterPassed',title:'Mahir’s Arrival trial',label:'Mountain Arrival',storyMessage:'Ask what help Kamal wants, clarify his request, walk together, confirm the rest, hear his account, observe and relay the weather, report to Zayna and remember the four supported readings first.',after:'The requested rest, observed weather and your word work are remembered. Revisit the lodge, lookout, guide and Camp road.'};
export function mountainArrivalStoryReady(s){
 try{
  const v=validateMountainArrival(s);return v.reported&&v.work.reported&&mountainArrivalReadings(v).every(r=>v.readings.includes(r.id));
 }catch{return false;}
}
export function mountainArrivalReadiness(state,at=Date.now()){
 const opening={...state.opening,words:state.opening?.words||{}},progress=openingProgress(opening,at,MOUNTAIN_ARRIVAL_DISTRICT);
 const storyReady=mountainArrivalAvailable(state)&&mountainArrivalStoryReady(state.oasisJourney?.mountainArrival);
 const modalityTaught=MOUNTAIN_ARRIVAL_DISTRICT.words.every(id=>opening.words?.[id]?.modalities?.[wordModality(opening,id)]?.taughtAt);
 return {...progress,storyReady,ready:storyReady&&modalityTaught&&progress.ready};
}
