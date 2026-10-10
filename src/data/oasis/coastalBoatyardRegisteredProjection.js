import {COASTAL_BOATYARD_IDS} from './coastalBoatyardPlaces.js';
import {COASTAL_BOATYARD_ART} from './coastalBoatyardArt.js';
import {projectCoastalBoatyardSpace} from './coastalBoatyardProjection.js';
import {coastalBoatyardPlayerInteraction} from './coastalBoatyardPlayerActivities.js';

const stockIds=new Set(['coastalBoatyard-hull-kit','coastalBoatyard-cloth-stock','coastalBoatyard-cloth-remnant','coastalBoatyard-thread-spool']);
const changingIds=new Set(['coastalBoatyard-boat','coastalBoatyard-measurement-card','coastalBoatyard-record-current-card']);

// Project this district's finite work without recompiling any earlier place.
// Geometry and support heights come from the actual registered placement.
export function projectCoastalBoatyardMap(map,story){
 if(!COASTAL_BOATYARD_IDS[map?.id]||!story?.work)return map;
 const projected=projectCoastalBoatyardSpace(map.id,story.work);
 const changed=new Map(projected.objects.filter(object=>changingIds.has(object.id)).map(object=>[object.id,object]));
 const sprites=map.sprites.filter(sprite=>!stockIds.has(sprite.objectId)).map(sprite=>{
  const object=changed.get(sprite.objectId);
  if(!object?.asset||object.asset===sprite.asset)return sprite;
  const art=COASTAL_BOATYARD_ART[object.asset];
  if(!art||art.w!==sprite.width||art.h!==sprite.height)throw Error('Boatyard work must retain its registered native hull bounds.');
  return {...sprite,asset:object.asset};
 });
 const interactions=map.interactions.filter(object=>!stockIds.has(object.id)).map(object=>coastalBoatyardPlayerInteraction(changed.has(object.id)?{...changed.get(object.id),bounds:object.bounds}:object));
 for(const object of projected.objects.filter(object=>stockIds.has(object.id))){
  const support=map.supports.find(support=>support.id===object.on),art=COASTAL_BOATYARD_ART[object.asset],offset=object.offset||0;
  if(!support||!art||offset<0||offset+art.w>support.width)throw Error('Boatyard stock requires its actual supported native surface.');
  sprites.push({id:`${object.id}:coastal-boatyard-work`,objectId:object.id,asset:object.asset,x:support.x+offset,y:support.y+6-art.h,width:art.w,height:art.h,depth:(object.y+(object.h||1))*16+1,frames:1,supportId:object.on});
  interactions.push({...object,bounds:{x:object.x,y:object.y,width:object.w||1,height:object.h||1}});
 }
 return {...map,sprites,interactions};
}
