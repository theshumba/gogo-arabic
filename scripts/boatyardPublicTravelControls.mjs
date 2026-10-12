// Use existing public demo travel outside the Boatyard and the retained pointer/portal helper inside it.
import assert from 'node:assert/strict';
import {COASTAL_BOATYARD_IDS} from '../src/data/oasis/coastalBoatyardPlaces.js';
export async function boatyardPublicTravel(world,h,map){
 const state=await h.state();assert.equal(state.opening,undefined,'Boatyard public continuation requires the separate demo mode');assert(state.demo?.opening);
 if(COASTAL_BOATYARD_IDS[map]){
  if(!COASTAL_BOATYARD_IDS[(await h.opening()).map]){await world.travel('harbourlookout');await h.ready('harbourlookout');}
  await h.walkTo(map);
 }else await world.travel(map);
}
