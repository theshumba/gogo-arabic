import assert from 'node:assert/strict';
import {buildOpeningPlacements,OPENING_PLACEMENTS,openingBlocked} from '../src/data/opening/placements.js';
import {COASTAL_BOATYARD_SPACES as spaces,COASTAL_BOATYARD_IDS as ids,COASTAL_BOATYARD_CAST as cast} from '../src/data/oasis/coastalBoatyardPlaces.js';
import {COASTAL_BOATYARD_ART as assets,COASTAL_BOATYARD_PALETTE as palette,COASTAL_BOATYARD_CAST_STYLE as castStyle} from '../src/data/oasis/coastalBoatyardArt.js';
import {projectCoastalBoatyardSpace,coastalBoatyardPlayerCarry,coastalBoatyardCradleSupport} from '../src/data/oasis/coastalBoatyardProjection.js';
import {freshCoastalBoatyardWork} from '../src/data/oasis/coastalBoatyardWork.js';
import {COASTAL_BOATYARD_DEMO_MOMENTS,coastalBoatyardDemoMoment,coastalBoatyardDemoPose} from '../src/data/oasis/coastalBoatyardDemo.js';
const build=work=>{
 const full=buildOpeningPlacements({spaces:Object.fromEntries(Object.keys(spaces).map(id=>[id,projectCoastalBoatyardSpace(id,work)])),ids,assets,cast});
 for(const[id,map]of Object.entries(OPENING_PLACEMENTS.maps))assert.deepEqual(full.maps[id],map,'Earlier compiled place: '+id);
 return {...full,maps:Object.fromEntries(Object.keys(ids).map(id=>[id,coastalBoatyardCradleSupport(full.maps[id])])),coastalBoatyardPalette:palette,coastalBoatyardCastStyle:castStyle};
};
const data=build(freshCoastalBoatyardWork()),states=Object.fromEntries(Object.entries(data.maps).map(([id,map])=>[id,{map,player:map.start,constructionOnly:true}]));
for(const variant of ['two-piece','three-piece'])for(const id of Object.keys(COASTAL_BOATYARD_DEMO_MOMENTS)){
 const s=coastalBoatyardDemoMoment(id,variant),pose=coastalBoatyardDemoPose(id,variant),built=build(s.work),map=built.maps[pose.map];assert(!openingBlocked(map,pose.position.x,pose.position.y));assert(!map.people.some(p=>p.x===pose.position.x&&p.y===pose.position.y));
 const carry=coastalBoatyardPlayerCarry(s.work,pose.position.dir);states[variant+'-'+id]={map,player:pose.position,constructionOnly:true,...(carry?{playerCarry:{...carry,carryName:s.work.held}}:{})};
 if(['kit-held','patch-cut','attach-sail'].includes(id))for(const dir of ['down','left','right','up'])for(let frame=0;frame<4;frame++)states[`${variant}-${id}-${dir}-${frame}`]={map,player:{...pose.position,dir},playerWalkFrame:frame,playerCarry:{...coastalBoatyardPlayerCarry(s.work,dir),carryName:s.work.held},constructionOnly:true};
}
for(const[id,map]of Object.entries(data.maps)){
 assert(!openingBlocked(map,map.start.x,map.start.y),id);assert(!map.people.some(p=>p.x===map.start.x&&p.y===map.start.y),id);
 for(const interaction of map.interactions.filter(i=>i.warp&&!i.requiresIntegration)){
  const target=data.maps[interaction.warp.to];assert(target,interaction.id);assert(!openingBlocked(target,interaction.warp.x,interaction.warp.y),interaction.id);assert(!target.people.some(p=>p.x===interaction.warp.x&&p.y===interaction.warp.y),interaction.id);
 }
}
console.log(JSON.stringify({data,states,registeredMaps:Object.keys(OPENING_PLACEMENTS.maps).length,registeredRows:OPENING_PLACEMENTS.peopleRows.length,limits:'Private six-place source construction. Arrival and later external route connections remain pending, with actual earned predecessor required.'}));
