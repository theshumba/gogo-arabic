import {openingProgress,wordModality} from '../opening/learning.js';
import {validateMountainShelter,mountainShelterReadings} from './mountainShelter.js';
import {MOUNTAIN_SHELTER_DISTRICT} from './mountainShelterCurriculum.js';
import {mountainShelterAvailable} from './mountainShelterWorkCommands.js';
export const MOUNTAIN_SHELTER_TRIAL={...MOUNTAIN_SHELTER_DISTRICT,fact:'mountainShelterPassed',requires:['mountainWeatherPassed','mountainShelterReady'],gate:'mountainWeatherPassed',title:'Basim’s Shelter trial',label:'Shelter Workshop',storyMessage:'Hear both requests, allocate finite materials, finish the repair work, inspect both places, retain and correct the swapped assignment, confirm tomorrow’s promise and read all four cards.',after:'The two inspected places, retained assignment and tomorrow’s promise are remembered. Revisit the court, cloth room, repair house, quiet lane, covered stop and store.'};
export function mountainShelterStoryReady(s){try{const v=validateMountainShelter(s);return v.reported&&v.work.reported&&v.work.quietChecked&&v.work.dryChecked&&mountainShelterReadings(v).every(r=>v.readings.includes(r.id));}catch{return false;}}
export function mountainShelterReadiness(state,at=Date.now()){
 const opening={...state.opening,words:state.opening?.words||{}},progress=openingProgress(opening,at,MOUNTAIN_SHELTER_DISTRICT);
 const storyReady=mountainShelterAvailable(state)&&mountainShelterStoryReady(state.oasisJourney?.mountainShelter);
 const modalityTaught=MOUNTAIN_SHELTER_DISTRICT.words.every(id=>opening.words?.[id]?.modalities?.[wordModality(opening,id)]?.taughtAt);
 return {...progress,storyReady,ready:storyReady&&modalityTaught&&progress.ready};
}
