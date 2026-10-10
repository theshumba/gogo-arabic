import assert from 'node:assert/strict';
import {MOUNTAIN_HEARTH_DEMO_MOMENTS,mountainHearthDemoMoment,mountainHearthDemoPose} from '../src/data/oasis/mountainHearthDemo.js';
import {getOpeningMap,openingBlocked} from '../src/data/opening/placements.js';
// Chapter fixtures use the runtime projector. They do not establish played or learned outcomes.
export function mountainHearthStillRecipes(){
 const states={};
 for(const variant of ['breakfast','lunch'])for(const order of ['cook-first','baker-first'])for(const id of Object.keys(MOUNTAIN_HEARTH_DEMO_MOMENTS)){
  const mountainHearth=mountainHearthDemoMoment(id,variant,order),pose=mountainHearthDemoPose(id,variant,order),journey={mountainHearth},map=getOpeningMap(pose.map,{},null,undefined,journey);
  assert(!openingBlocked(map,pose.position.x,pose.position.y));assert(!map.people.some(p=>p.x===pose.position.x&&p.y===pose.position.y));
  states['mountain-hearth-'+variant+'-'+order+'-'+id]={map:pose.map,player:pose.position,journey,evidence:'Authored Hearth chapter fixture. No walked route, audio end, earned learning or human approval.'};
 }
 return states;
}
