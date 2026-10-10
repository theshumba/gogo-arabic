import assert from 'node:assert/strict';
import {buildOpeningPlacements,OPENING_PLACEMENTS,openingBlocked} from '../src/data/opening/placements.js';
import {PALACE_COUNCIL_SPACES as spaces,PALACE_COUNCIL_IDS as ids,PALACE_COUNCIL_CAST as cast} from '../src/data/oasis/palaceCouncilPlaces.js';
import {PALACE_COUNCIL_ART as assets,PALACE_COUNCIL_PALETTE as palette,PALACE_COUNCIL_CAST_STYLE as castStyle} from '../src/data/oasis/palaceCouncilArt.js';
import {PALACE_COUNCIL_DEMO_MOMENTS,palaceCouncilDemoMoment,palaceCouncilDemoPose} from '../src/data/oasis/palaceCouncilDemo.js';
import {projectPalaceCouncilSpace} from '../src/data/oasis/palaceCouncilProjection.js';
import {freshPalaceCouncilWork} from '../src/data/oasis/palaceCouncilWork.js';
const initial=Object.fromEntries(Object.keys(spaces).map(id=>[id,projectPalaceCouncilSpace(id,freshPalaceCouncilWork())])),full=buildOpeningPlacements({spaces:initial,ids,assets,cast});
for(const[id,map]of Object.entries(OPENING_PLACEMENTS.maps))assert.deepEqual(full.maps[id],map,'Earlier place remains exact: '+id);
assert.deepEqual(full.peopleRows.slice(0,OPENING_PLACEMENTS.peopleRows.length),OPENING_PLACEMENTS.peopleRows);
const data={...full,maps:Object.fromEntries(Object.keys(ids).map(id=>[id,full.maps[id]])),palacePalette:palette,palaceCastStyle:castStyle},states=Object.fromEntries(Object.entries(data.maps).map(([id,map])=>[id,{map,player:map.start,constructionOnly:true}]));
for(const variant of ['one-window','two-windows'])for(const id of Object.keys(PALACE_COUNCIL_DEMO_MOMENTS)){
 const story=palaceCouncilDemoMoment(id,variant),pose=palaceCouncilDemoPose(id,variant),projected=Object.fromEntries(Object.keys(spaces).map(id=>[id,projectPalaceCouncilSpace(id,story.work)])),built=buildOpeningPlacements({spaces:projected,ids,assets,cast}),map=built.maps[pose.map];
 assert(!openingBlocked(map,pose.position.x,pose.position.y),id);assert(!map.people.some(p=>p.x===pose.position.x&&p.y===pose.position.y),id);states[variant+'-'+id]={map,player:pose.position,constructionOnly:true};
}
for(const[id,map]of Object.entries(data.maps)){
 assert(!openingBlocked(map,map.start.x,map.start.y),id);
 for(const i of map.interactions.filter(x=>x.warp&&!x.requiresIntegration)){const to=data.maps[i.warp.to];assert(to,'Actual internal portal: '+i.id);assert(!openingBlocked(to,i.warp.x,i.warp.y),'Safe arrival: '+i.id);assert(!to.people.some(p=>p.x===i.warp.x&&p.y===i.warp.y),'Unoccupied arrival: '+i.id);}
}
console.log(JSON.stringify({data,states,registeredMaps:Object.keys(OPENING_PLACEMENTS.maps).length,registeredRows:OPENING_PLACEMENTS.peopleRows.length,sourceFixturesOnly:true,limits:'The Gardens connection, actual report and predecessor trial and real seventh page are explicit future integration dependencies. No normal or public browser journey has occurred.'}));
