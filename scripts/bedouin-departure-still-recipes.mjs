import assert from 'node:assert/strict';
import {BEDOUIN_DEPARTURE_DEMO_MOMENTS,bedouinDepartureDemoMoment} from '../src/data/oasis/bedouinDepartureDemo.js';
import {departureCarry} from '../src/data/oasis/bedouinDepartureProjection.js';
import {getOpeningMap,openingBlocked} from '../src/data/opening/placements.js';
// Authored chapter fixtures using registered runtime projection, not an earned journey.
export function bedouinDepartureStillRecipes(){
 const states={};
 for(const order of ['blue','green'])for(const lastLandmark of ['hill','valley'])for(const[id,p]of Object.entries(BEDOUIN_DEPARTURE_DEMO_MOMENTS)){
  const campDeparture=bedouinDepartureDemoMoment(id,order,lastLandmark,400),journey={campDeparture},map=getOpeningMap(p.map,{},null,undefined,journey),playerCarry=departureCarry(campDeparture.work,'player',p.position.dir);
  assert(!openingBlocked(map,p.position.x,p.position.y));assert(!map.people.some(n=>n.x===p.position.x&&n.y===p.position.y));
  states['camp-departure-'+order+'-'+lastLandmark+'-'+id]={map:p.map,player:p.position,journey,...(playerCarry.carryAsset?{playerCarry}:{}),evidence:'Explicit Departure chapter fixture through registered projection. No walked path, model playback, earned learning or human approval.'};
 }
 return states;
}
