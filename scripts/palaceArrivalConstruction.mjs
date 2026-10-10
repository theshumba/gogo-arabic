import assert from 'node:assert/strict';
import {buildOpeningPlacements,OPENING_PLACEMENTS,openingBlocked} from '../src/data/opening/placements.js';
import {PALACE_ARRIVAL_SPACES as spaces,PALACE_ARRIVAL_IDS as ids,PALACE_ARRIVAL_CAST as cast} from '../src/data/oasis/palaceArrivalPlaces.js';
import {PALACE_ARRIVAL_ART as assets,PALACE_ARRIVAL_PALETTE as palette,PALACE_ARRIVAL_CAST_STYLE as castStyle} from '../src/data/oasis/palaceArrivalArt.js';
import {PALACE_ARRIVAL_DEMO_MOMENTS,palaceArrivalDemoMoment,palaceArrivalDemoPose} from '../src/data/oasis/palaceArrivalDemo.js';
import {projectPalaceArrivalSpace} from '../src/data/oasis/palaceArrivalProjection.js';
import {freshPalaceArrivalWork} from '../src/data/oasis/palaceArrivalWork.js';
const initial=Object.fromEntries(Object.keys(spaces).map(id=>[id,projectPalaceArrivalSpace(id,freshPalaceArrivalWork())])),full=buildOpeningPlacements({spaces:initial,ids,assets,cast});
for(const[id,map]of Object.entries(OPENING_PLACEMENTS.maps))assert.deepEqual(full.maps[id],map,'Earlier place remains exact: '+id);
assert.deepEqual(full.peopleRows.slice(0,OPENING_PLACEMENTS.peopleRows.length),OPENING_PLACEMENTS.peopleRows);
const data={...full,maps:Object.fromEntries(Object.keys(ids).map(id=>[id,full.maps[id]])),palacePalette:palette,palaceCastStyle:castStyle},states=Object.fromEntries(Object.entries(data.maps).map(([id,map])=>[id,{map,player:map.start,constructionOnly:true}]));
for(const variant of ['library-first','garden-first'])for(const id of Object.keys(PALACE_ARRIVAL_DEMO_MOMENTS)){
 const story=palaceArrivalDemoMoment(id,variant),pose=palaceArrivalDemoPose(id,variant),projected=Object.fromEntries(Object.keys(spaces).map(id=>[id,projectPalaceArrivalSpace(id,story.work)])),built=buildOpeningPlacements({spaces:projected,ids,assets,cast}),map=built.maps[pose.map];
 assert(!openingBlocked(map,pose.position.x,pose.position.y),id);assert(!map.people.some(p=>p.x===pose.position.x&&p.y===pose.position.y),id);states[variant+'-'+id]={map,player:pose.position,constructionOnly:true};
}
for(const[id,map]of Object.entries(data.maps)){
 assert(!openingBlocked(map,map.start.x,map.start.y),id);
 for(const i of map.interactions.filter(x=>x.warp&&!x.requiresIntegration)){const to=data.maps[i.warp.to];assert(to,'Actual internal portal: '+i.id);assert(!openingBlocked(to,i.warp.x,i.warp.y),'Safe arrival: '+i.id);assert(!to.people.some(p=>p.x===i.warp.x&&p.y===i.warp.y),'Unoccupied arrival: '+i.id);}
}
console.log(JSON.stringify({data,states,registeredMaps:Object.keys(OPENING_PLACEMENTS.maps).length,registeredRows:OPENING_PLACEMENTS.peopleRows.length,sourceFixturesOnly:true,limits:'The Coastal return and real seventh page are explicit future integration dependencies. No normal or public browser journey has occurred.'}));
