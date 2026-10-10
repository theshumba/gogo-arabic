import assert from 'node:assert/strict';
import {MOUNTAIN_WEATHER_DEMO_MOMENTS,mountainWeatherDemoMoment,mountainWeatherDemoPose} from '../src/data/oasis/mountainWeatherDemo.js';
import {getOpeningMap,openingBlocked} from '../src/data/opening/placements.js';
// Chapter fixtures use the runtime projector. They do not establish played or learned outcomes.
export function mountainWeatherStillRecipes(){
 const states={};
 for(const variant of ['east-wet','west-wet'])for(const order of ['messenger-first','observer-first'])for(const id of Object.keys(MOUNTAIN_WEATHER_DEMO_MOMENTS)){
  const mountainWeather=mountainWeatherDemoMoment(id,variant,order),pose=mountainWeatherDemoPose(id,variant,order),journey={mountainWeather},map=getOpeningMap(pose.map,{},null,undefined,journey);
  assert(!openingBlocked(map,pose.position.x,pose.position.y));assert(!map.people.some(p=>p.x===pose.position.x&&p.y===pose.position.y));
  states['mountain-weather-'+variant+'-'+order+'-'+id]={map:pose.map,player:pose.position,journey,evidence:'Authored Weather chapter fixture. No walked route, audio end, earned learning or human approval.'};
 }
 return states;
}
