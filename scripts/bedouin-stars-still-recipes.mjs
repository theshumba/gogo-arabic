import assert from 'node:assert/strict';
import {BEDOUIN_STARS_DEMO_MOMENTS,bedouinStarsDemoMoment} from '../src/data/oasis/bedouinStarsDemo.js';
import {getOpeningMap,openingBlocked} from '../src/data/opening/placements.js';

// Explicit chapter fixtures projected through the actual registered game map.
// These recipes do not claim earned learning, human approval or browser play.
export function bedouinStarsStillRecipes(){
 const states={};
 for(const route of ['outward','return'])for(const[id,p]of Object.entries(BEDOUIN_STARS_DEMO_MOMENTS)){
  const campStars=bedouinStarsDemoMoment(id,route,400),journey={campStars},map=getOpeningMap(p.map,{},null,undefined,journey);
  assert(!openingBlocked(map,p.position.x,p.position.y));assert(!map.people.some(n=>n.x===p.position.x&&n.y===p.position.y));
  states['camp-stars-'+route+'-'+id]={map:p.map,player:p.position,journey,views:[['phone',390,844,2],['laptop',1280,768,4],['monitor',1920,1080,4]],evidence:'Authored Stars chapter fixture through registered runtime projection, not an earned reply, measured walk, actual player travel or learning record.'};
 }
 return states;
}
