import assert from 'node:assert/strict';
import {MOUNTAIN_HEALER_DEMO_MOMENTS,mountainHealerDemoMoment,mountainHealerDemoPose} from '../src/data/oasis/mountainHealerDemo.js';
import {getOpeningMap,openingBlocked} from '../src/data/opening/placements.js';
// Explicit chapter fixtures through the registered projector, without walked or learned outcomes.
export function mountainHealerStillRecipes(){
 const states={};
 for(const variant of ['inside','shade'])for(const order of ['chair-first','message-first'])for(const id of Object.keys(MOUNTAIN_HEALER_DEMO_MOMENTS)){
  const mountainHealer=mountainHealerDemoMoment(id,variant,order),pose=mountainHealerDemoPose(id,variant,order),journey={mountainHealer},map=getOpeningMap(pose.map,{},null,undefined,journey);
  assert(!openingBlocked(map,pose.position.x,pose.position.y));assert(!map.people.some(p=>p.x===pose.position.x&&p.y===pose.position.y));
  states['mountain-healer-'+variant+'-'+order+'-'+id]={map:pose.map,player:pose.position,journey,evidence:'Authored Court chapter fixture. No walked route, audio end, earned learning or human approval.'};
 }
 return states;
}
