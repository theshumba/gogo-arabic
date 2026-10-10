import assert from 'node:assert/strict';
import {buildOpeningPlacements,OPENING_PLACEMENTS,openingBlocked} from '../src/data/opening/placements.js';
import {COASTAL_ARRIVAL_SPACES as spaces,COASTAL_ARRIVAL_IDS as ids,COASTAL_ARRIVAL_CAST as cast} from '../src/data/oasis/coastalArrivalPlaces.js';
import {COASTAL_ARRIVAL_ART as assets,COASTAL_ARRIVAL_PALETTE as palette,COASTAL_ARRIVAL_CAST_STYLE as castStyle} from '../src/data/oasis/coastalArrivalArt.js';
import {COASTAL_ARRIVAL_DEMO_MOMENTS,coastalArrivalDemoMoment,coastalArrivalDemoPose} from '../src/data/oasis/coastalArrivalDemo.js';
import {freshCoastalArrivalWork} from '../src/data/oasis/coastalArrivalWork.js';
import {projectCoastalArrivalSpace,coastalArrivalPlayerCarry} from '../src/data/oasis/coastalArrivalProjection.js';
const initialSpaces=Object.fromEntries(Object.keys(spaces).map(id=>[id,projectCoastalArrivalSpace(id,freshCoastalArrivalWork())]));
const full=buildOpeningPlacements({spaces:initialSpaces,ids,assets,cast});
for(const [id,map]of Object.entries(OPENING_PLACEMENTS.maps))assert.deepEqual(full.maps[id],map,'Existing compiled place remains exact: '+id);
const data={...full,maps:Object.fromEntries(Object.keys(ids).map(id=>[id,full.maps[id]])),coastalPalette:palette,coastalCastStyle:castStyle};
const states=Object.fromEntries(Object.entries(data.maps).map(([id,map])=>[id,{map,player:map.start,constructionOnly:true}]));
for(const variant of ['warehouse-first','court-first'])for(const id of Object.keys(COASTAL_ARRIVAL_DEMO_MOMENTS)){
 const story=coastalArrivalDemoMoment(id,variant),pose=coastalArrivalDemoPose(id,variant),projected=Object.fromEntries(Object.keys(spaces).map(key=>[key,projectCoastalArrivalSpace(key,story.work)]));
 const built=buildOpeningPlacements({spaces:projected,ids,assets,cast}),map=built.maps[pose.map];assert(!openingBlocked(map,pose.position.x,pose.position.y),id);assert(!map.people.some(p=>p.x===pose.position.x&&p.y===pose.position.y),id);
 const carry=coastalArrivalPlayerCarry(story.work,pose.position.dir);
 states[variant+'-'+id]={map,player:pose.position,constructionOnly:true,...(carry?{playerCarry:{...carry,carryName:'the labelled '+story.work.held+' crate'}}:{})};
 if(['first-carry','second-carry'].includes(id))for(const dir of ['down','left','right','up'])for(let frame=0;frame<4;frame++)states[`${variant}-${id}-${dir}-${frame}`]={map,player:{...pose.position,dir},playerWalkFrame:frame,playerCarry:{...coastalArrivalPlayerCarry(story.work,dir),carryName:'the labelled '+story.work.held+' crate'},constructionOnly:true};
}
for(const [id,map]of Object.entries(data.maps)){
 assert(!openingBlocked(map,map.start.x,map.start.y),id);
 for(const interaction of map.interactions.filter(x=>x.warp&&!x.requiresIntegration)){const to=data.maps[interaction.warp.to];assert(to,'Known internal portal '+interaction.id);assert(!openingBlocked(to,interaction.warp.x,interaction.warp.y),'Clear portal arrival '+interaction.id);assert(!to.people.some(p=>p.x===interaction.warp.x&&p.y===interaction.warp.y),'Unoccupied portal arrival '+interaction.id);}
}
console.log(JSON.stringify({data,states,registeredMaps:Object.keys(OPENING_PLACEMENTS.maps).length,registeredRows:OPENING_PLACEMENTS.peopleRows.length,limits:'Unregistered six-place native art and source work construction only. Mountain scholar return and sixth page remain an explicit integration dependency.'}));
