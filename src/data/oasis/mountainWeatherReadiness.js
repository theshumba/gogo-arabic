import {openingProgress,wordModality} from '../opening/learning.js';
import {validateMountainWeather,mountainWeatherReadings} from './mountainWeather.js';
import {MOUNTAIN_WEATHER_DISTRICT} from './mountainWeatherCurriculum.js';
import {mountainWeatherAvailable} from './mountainWeatherWorkCommands.js';
export const MOUNTAIN_WEATHER_TRIAL={...MOUNTAIN_WEATHER_DISTRICT,fact:'mountainWeatherPassed',requires:['mountainHearthPassed','mountainWeatherReady'],gate:'mountainHearthPassed',title:'Nadir’s Weather trial',label:'Weather Ridge',storyMessage:'Hear the older expectation and visitor’s account, compare both stations and vessels, deliver both notes, retain and correct the record, explain uncertainty, agree tomorrow’s covered route and read all four accounts.',after:'The observations, retained expectation and agreed route are remembered. Revisit the ridge, tools, lookout, record room, covered passage and relay.'};
export function mountainWeatherStoryReady(s){try{const v=validateMountainWeather(s);return v.reported&&v.work.reported&&mountainWeatherReadings(v).every(r=>v.readings.includes(r.id));}catch{return false;}}
export function mountainWeatherReadiness(state,at=Date.now()){
 const opening={...state.opening,words:state.opening?.words||{}},progress=openingProgress(opening,at,MOUNTAIN_WEATHER_DISTRICT);
 const storyReady=mountainWeatherAvailable(state)&&mountainWeatherStoryReady(state.oasisJourney?.mountainWeather);
 const modalityTaught=MOUNTAIN_WEATHER_DISTRICT.words.every(id=>opening.words?.[id]?.modalities?.[wordModality(opening,id)]?.taughtAt);
 return {...progress,storyReady,ready:storyReady&&modalityTaught&&progress.ready};
}
