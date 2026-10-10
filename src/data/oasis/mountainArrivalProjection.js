import {MOUNTAIN_ARRIVAL_SPACES as spaces,MOUNTAIN_ARRIVAL_TRAVELLER as traveller,MOUNTAIN_ARRIVAL_ROUTES as routes} from './mountainArrivalPlaces.js';
import {arrivalSame} from './mountainArrivalWork.js';
export function mountainArrivalRestPose(work){
 if(work?.phase!=='await-account'||!work.rested||!arrivalSame(work.traveller,routes[work.destination]?.at(-1)))return {};
 return {poseAsset:'ridge-arrival-seated-kamal',poseFrame:0,poseOffsetY:work.destination==='shade'?-24:-26};
}
export function projectMountainArrivalSpace(id,work){
 const source=spaces[id];if(!source||!work)return source;
 const people=source.people.filter(p=>p.id!==traveller.person);
 if(work.traveller.map===id)people.push({id:traveller.person,...work.traveller,...mountainArrivalRestPose(work),activity:'ridge-arrival-guest'});
 return {...source,people};
}
export function projectMountainArrivalMap(map,work,baseMaps){
 if(!spaces[map?.id]||!work)return map;
 const people=map.people.filter(p=>p.id!==traveller.person),p=work.traveller;
 if(p.map===map.id){
  const row=Object.values(baseMaps).flatMap(m=>m.people).find(n=>n.id===traveller.person);
  if(!row)throw new Error('Missing native Mountain traveller row.');
  const pose=mountainArrivalRestPose(work);
  people.push({...row,...p,...pose,xPx:p.x*16,yPx:p.y*16+(pose.poseOffsetY??-8),frame:Math.floor(row.frame/16)*16+{down:0,left:4,right:8,up:12}[p.dir],depth:(p.y+1)*16});
 }
 return {...map,people};
}
const arrivalArt=s=>({
 'ridge-lookout-weather-frame':'ridge-arrival-weather-'+s.weather,
 'ridge-guide-weather-frame':'ridge-arrival-weather-'+s.weather,
 ...(s.reported?{'ridge-entry-rest-card':'ridge-arrival-rest-'+(s.destination==='shade'?'shade':'room'),'ridge-lodge-account-card':'ridge-arrival-rest-'+(s.destination==='shade'?'shade':'room')}:{}),
});
export function projectMountainArrivalStoryMap(map,s,baseMaps){
 const projected=projectMountainArrivalMap(map,s?.work,baseMaps);if(!spaces[map?.id]||!s?.situation)return projected;
 const replacements=arrivalArt(s);
 return {...projected,sprites:projected.sprites.map(p=>replacements[p.objectId]?{...p,asset:replacements[p.objectId]}:p),interactions:projected.interactions.map(p=>replacements[p.id]?{...p,asset:replacements[p.id]}:p)};
}
