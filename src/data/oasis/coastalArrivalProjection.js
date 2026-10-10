import {COASTAL_ARRIVAL_SPACES as spaces,COASTAL_ARRIVAL_DESTINATIONS as destinations} from './coastalArrivalPlaces.js';
import {coastalArrivalCargoLocation} from './coastalArrivalWork.js';
import {surfaceItem} from './nativePlaceTools.js';
// Carry offsets use the native 16x24 cast top-left, matching the existing still/runtime renderer.
// A 12x12 crate body sits below the 16x24 cast's head, including side and back views.
export const COASTAL_ARRIVAL_HELD_GRIPS={down:{x:0,y:10,layer:'front'},left:{x:-6,y:8,layer:'front'},right:{x:6,y:8,layer:'front'},up:{x:6,y:8,layer:'behind'}};
export function coastalArrivalPlayerCarry(work,dir){const grip=COASTAL_ARRIVAL_HELD_GRIPS[dir];return work?.held&&grip?{carryAsset:'coastal-arrival-crate',carryGrip:{...grip},cargoId:work.held}:null;}
export function projectCoastalArrivalSpace(id,work){
 const source=spaces[id];if(!source||!work)return source;
 const objects=[...source.objects];
 for(const cargoId of ['one','two']){
  const location=coastalArrivalCargoLocation(work,cargoId);
  if(location==='rack'&&id==='arrivalquay')objects.push(surfaceItem('quay-crate-'+cargoId,'coastal-arrival-crate',cargoId==='one'?25:26,25,'quay-cargo-rack','coastal-arrival-take',{cargoId,offset:cargoId==='one'?0:16}));
  const to=destinations[location];if(to?.map===id){const support=source.objects.find(x=>x.id===to.object);objects.push(surfaceItem('quay-crate-'+cargoId,'coastal-arrival-crate',support.x,support.y,to.object,'coastal-arrival-delivered',{cargoId}));}
 }
 return {...source,objects};
}
// Runtime registration can use this projection without rebuilding unrelated places or moving static cast.
export function projectCoastalArrivalMap(map,story){
 if(!spaces[map?.id]||!story?.work)return map;
 const cargoIds=['quay-crate-one','quay-crate-two'];
 const sprites=map.sprites.filter(x=>!cargoIds.includes(x.objectId)),interactions=map.interactions.filter(x=>!cargoIds.includes(x.id));
 const projected=projectCoastalArrivalSpace(map.id,story.work);
 for(const object of projected.objects.filter(x=>cargoIds.includes(x.id))){
  const support=map.supports.find(x=>x.id===object.on);
  if(!support)throw new Error('Missing actual Coastal crate support: '+object.on);
  const offset=object.offset||0;
  if(offset<0||offset+16>support.width)throw new Error('Coastal crate extends beyond its actual support.');
  sprites.push({id:`${object.id}:coastal-work`,objectId:object.id,asset:object.asset,x:support.x+offset,y:support.y+6-16,width:16,height:16,depth:(object.y+1)*16+1,frames:1,supportId:object.on});
  interactions.push({...object,bounds:{x:object.x,y:object.y,width:1,height:1}});
 }
 return {...map,sprites,interactions};
}
