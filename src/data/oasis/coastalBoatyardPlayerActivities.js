// Preserve the frozen authored places and qualify their two work supports.
import {coastalBoatyardConnectedSourceSpaces} from './coastalBoatyardConnection.js';

export const COASTAL_BOATYARD_PLAYER_SUPPORTS=Object.freeze({
 'coastalBoatyard-kit-rack':Object.freeze({map:'coastalBoatyardTimber',activity:'coastal-boatyard-kit-work'}),
 'coastalBoatyard-cutting-bench':Object.freeze({map:'coastalBoatyardLoft',activity:'coastal-boatyard-cloth-work'}),
});

export function coastalBoatyardPlayerInteraction(object){
 const row=COASTAL_BOATYARD_PLAYER_SUPPORTS[object?.id];
 if(!row)return object;
 if(object.kind!=='table'||object.activity&&object.activity!==row.activity)throw Error('Unexpected Boatyard physical work support: '+object.id);
 return object.activity===row.activity?object:{...object,activity:row.activity};
}

export function coastalBoatyardConnectedPlayerSpaces(work){
 const spaces=coastalBoatyardConnectedSourceSpaces(work),next={...spaces};
 for(const[id,row]of Object.entries(COASTAL_BOATYARD_PLAYER_SUPPORTS)){
  const source=spaces[row.map];
  if(!source||source.objects.filter(object=>object.id===id).length!==1)throw Error('Missing unique Boatyard physical work support: '+id);
  next[row.map]={...source,objects:source.objects.map(coastalBoatyardPlayerInteraction)};
 }
 return next;
}
