import assert from 'node:assert/strict';
import {MOUNTAIN_ARRIVAL_DEMO_MOMENTS,mountainArrivalDemoMoment,mountainArrivalDemoPose} from '../src/data/oasis/mountainArrivalDemo.js';
import {getOpeningMap,openingBlocked} from '../src/data/opening/placements.js';
// Independent authored chapter fixtures, without earned learning or walked routes.
export function mountainArrivalStillRecipes(){
 const states={};
 for(const situation of ['heat','cold'])for(const id of Object.keys(MOUNTAIN_ARRIVAL_DEMO_MOMENTS)){
  const mountainArrival=mountainArrivalDemoMoment(id,situation),pose=mountainArrivalDemoPose(id,situation),journey={mountainArrival},map=getOpeningMap(pose.map,{},null,undefined,journey);
  assert(!openingBlocked(map,pose.position.x,pose.position.y));
  assert(!map.people.some(p=>p.x===pose.position.x&&p.y===pose.position.y));
  states['mountain-arrival-'+situation+'-'+id]={map:pose.map,player:pose.position,journey,evidence:'Explicit Arrival chapter fixture through registered projection. No walked route, audio end, earned learning or human approval.'};
 }
 return states;
}
