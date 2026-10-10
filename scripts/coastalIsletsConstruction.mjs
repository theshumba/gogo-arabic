// Private original construction only. No registered maps or art writes.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {buildOpeningPlacements,OPENING_PLACEMENTS,openingBlocked} from '../src/data/opening/placements.js';
import {COASTAL_ISLETS_SPACES as spaces,COASTAL_ISLETS_IDS as ids,COASTAL_ISLETS_CAST as cast} from '../src/data/oasis/coastalIsletsPlaces.js';
import {COASTAL_ISLETS_ART as assets,COASTAL_ISLETS_PALETTE as palette,COASTAL_ISLETS_CAST_STYLE as castStyle} from '../src/data/oasis/coastalIsletsArt.js';
import {projectCoastalIsletsSpace} from '../src/data/oasis/coastalIsletsProjection.js';
import {freshCoastalIsletsWork} from '../src/data/oasis/coastalIsletsWork.js';
import {COASTAL_ISLETS_DEMO_MOMENTS,coastalIsletsDemoMoment,coastalIsletsDemoPose} from '../src/data/oasis/coastalIsletsDemo.js';
const plan=JSON.parse(fs.readFileSync('docs/complete-game/route-plan.json'));for(const map of Object.values(spaces)){const planned=plan.maps.find(p=>p.id===map.plannedRouteId);assert(planned,map.plannedRouteId);assert.equal(map.plannedPurpose,planned.purpose);assert.equal(map.districtId,planned.districtId);}
const build=work=>{const full=buildOpeningPlacements({spaces:Object.fromEntries(Object.keys(spaces).map(id=>[id,projectCoastalIsletsSpace(id,work)])),ids,assets,cast});for(const[id,map]of Object.entries(OPENING_PLACEMENTS.maps))assert.deepEqual(full.maps[id],map,'Earlier registered place '+id);return {...full,maps:Object.fromEntries(Object.keys(ids).map(id=>[id,full.maps[id]])),coastalIsletsPalette:palette,coastalIsletsCastStyle:castStyle};};
const data=build(freshCoastalIsletsWork()),states=Object.fromEntries(Object.entries(data.maps).map(([id,map])=>[id,{map,player:map.start,constructionOnly:true}]));
for(const variant of ['watch-route','fisher-route'])for(const id of Object.keys(COASTAL_ISLETS_DEMO_MOMENTS)){const s=coastalIsletsDemoMoment(id,variant),pose=coastalIsletsDemoPose(id,variant),built=build(s.work),map=built.maps[pose.map];assert(!openingBlocked(map,pose.position.x,pose.position.y),id);assert(!map.people.some(p=>p.x===pose.position.x&&p.y===pose.position.y),id);states[variant+'-'+id]={map,player:pose.position,constructionOnly:true};}
for(const[id,map]of Object.entries(data.maps)){assert(!openingBlocked(map,map.start.x,map.start.y),id);assert(!map.people.some(p=>p.x===map.start.x&&p.y===map.start.y),id);for(const i of map.interactions.filter(i=>i.warp&&!i.requiresIntegration)){const target=data.maps[i.warp.to];assert(target,i.id);assert(!openingBlocked(target,i.warp.x,i.warp.y),i.id);assert(!target.people.some(p=>p.x===i.warp.x&&p.y===i.warp.y),i.id);}}
console.log(JSON.stringify({data,states,registeredMaps:Object.keys(OPENING_PLACEMENTS.maps).length,registeredRows:OPENING_PLACEMENTS.peopleRows.length,limits:'Private 48 demo-fixture chapters and six original places. No player journeys, actual predecessor or release acceptance.'}));
