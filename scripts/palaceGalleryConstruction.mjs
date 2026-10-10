import assert from 'node:assert/strict';
import {buildOpeningPlacements,OPENING_PLACEMENTS,openingBlocked} from '../src/data/opening/placements.js';
import {PALACE_GALLERY_SPACES as spaces,PALACE_GALLERY_IDS as ids,PALACE_GALLERY_CAST as cast} from '../src/data/oasis/palaceGalleryPlaces.js';
import {PALACE_GALLERY_ART as assets,PALACE_GALLERY_PALETTE as palette,PALACE_GALLERY_CAST_STYLE as castStyle} from '../src/data/oasis/palaceGalleryArt.js';
import {PALACE_GALLERY_DEMO_MOMENTS,palaceGalleryDemoMoment,palaceGalleryDemoPose} from '../src/data/oasis/palaceGalleryDemo.js';
import {projectPalaceGallerySpace} from '../src/data/oasis/palaceGalleryProjection.js';
import {freshPalaceGalleryWork} from '../src/data/oasis/palaceGalleryWork.js';
const initial=Object.fromEntries(Object.keys(spaces).map(id=>[id,projectPalaceGallerySpace(id,freshPalaceGalleryWork())])),full=buildOpeningPlacements({spaces:initial,ids,assets,cast});
for(const[id,map]of Object.entries(OPENING_PLACEMENTS.maps))assert.deepEqual(full.maps[id],map,'Earlier place remains exact: '+id);
assert.deepEqual(full.peopleRows.slice(0,OPENING_PLACEMENTS.peopleRows.length),OPENING_PLACEMENTS.peopleRows);
const data={...full,maps:Object.fromEntries(Object.keys(ids).map(id=>[id,full.maps[id]])),palacePalette:palette,palaceCastStyle:castStyle},states=Object.fromEntries(Object.entries(data.maps).map(([id,map])=>[id,{map,player:map.start,constructionOnly:true}]));
for(const variant of ['book-to-line','line-to-book'])for(const id of Object.keys(PALACE_GALLERY_DEMO_MOMENTS)){
 const story=palaceGalleryDemoMoment(id,variant),pose=palaceGalleryDemoPose(id,variant),projected=Object.fromEntries(Object.keys(spaces).map(id=>[id,projectPalaceGallerySpace(id,story.work)])),built=buildOpeningPlacements({spaces:projected,ids,assets,cast}),map=built.maps[pose.map];
 assert(!openingBlocked(map,pose.position.x,pose.position.y),id);assert(!map.people.some(p=>p.x===pose.position.x&&p.y===pose.position.y),id);states[variant+'-'+id]={map,player:pose.position,constructionOnly:true};
}
for(const[id,map]of Object.entries(data.maps)){
 assert(!openingBlocked(map,map.start.x,map.start.y),id);
 for(const i of map.interactions.filter(x=>x.warp&&!x.requiresIntegration)){const to=data.maps[i.warp.to];assert(to,'Actual internal portal: '+i.id);assert(!openingBlocked(to,i.warp.x,i.warp.y),'Safe arrival: '+i.id);assert(!to.people.some(p=>p.x===i.warp.x&&p.y===i.warp.y),'Unoccupied arrival: '+i.id);}
}
console.log(JSON.stringify({data,states,registeredMaps:Object.keys(OPENING_PLACEMENTS.maps).length,registeredRows:OPENING_PLACEMENTS.peopleRows.length,sourceFixturesOnly:true,limits:'The Chancery connection, actual report and predecessor trial and real seventh page are explicit future integration dependencies. No normal or public browser journey has occurred.'}));
