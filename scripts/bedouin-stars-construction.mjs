import assert from 'node:assert/strict';
import {buildOpeningPlacements,OPENING_PLACE_IDS,openingBlocked} from '../src/data/opening/placements.js';
import {BEDOUIN_STARS_SPACES as spaces,BEDOUIN_STARS_IDS as ids,BEDOUIN_STARS_ART as assets,BEDOUIN_STARS_CAST as cast,BEDOUIN_STARS_STOPS as stops,BEDOUIN_STARS_GUIDE as guide} from '../src/data/oasis/bedouinStarsPlaces.js';
export function starsConstruction(){
 const base=buildOpeningPlacements(),compile=s=>buildOpeningPlacements({spaces:s,ids,assets,cast}),full=compile(spaces);
 assert(!Object.keys(ids).some(id=>OPENING_PLACE_IDS.includes(id)),'Construction stays outside public runtime');
 for(const[id,map]of Object.entries(base.maps))assert.deepEqual(full.maps[id],map);
 assert.deepEqual(full.peopleRows.slice(0,base.peopleRows.length),base.peopleRows);
 const data={...full,maps:Object.fromEntries(Object.keys(ids).map(id=>[id,full.maps[id]]))};
 const evidence='Static construction pose, not a guide walk, controller event, earned story, language outcome or owner approval.';
 const states=Object.fromEntries(Object.entries(data.maps).map(([id,map])=>[id,{map,player:map.start,constructionOnly:true,evidence}]));
 for(const route of ['outward','return'])for(const stop of Object.keys(stops)){
  const s=structuredClone(spaces),p=stops[stop];
  for(const map of Object.values(s))map.people=map.people.filter(person=>person.id!==guide.person);
  s.ridgeroute.people.push({id:guide.person,x:p.x,y:p.y,dir:p.dir,activity:'camp-stars-stop',stop});
  states[route+'-'+stop]={map:compile(s).maps.ridgeroute,player:{x:p.x-1,y:p.y+1,dir:'up'},constructionOnly:true,evidence};
 }
 for(const route of ['outward','return']){
  const s=structuredClone(spaces);s.charttent.objects=s.charttent.objects.map(o=>o.id==='stars-corrected-route-card'?{...o,asset:'camp-stars-route-corrected-'+route}:o);
  states[route+'-corrected']={map:compile(s).maps.charttent,player:{x:10,y:10,dir:'up'},constructionOnly:true,evidence};
 }
 for(const[id,s]of Object.entries(states))assert(!openingBlocked(s.map,s.player.x,s.player.y),id+' camera square');
 return {data,states,registeredMaps:Object.keys(base.maps).length,registeredCastRows:base.peopleRows.length};
}
if(process.argv[1]?.endsWith('/bedouin-stars-construction.mjs'))console.log(JSON.stringify(starsConstruction()));
