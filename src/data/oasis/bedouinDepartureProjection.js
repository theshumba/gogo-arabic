import {BEDOUIN_DEPARTURE_SPACES as spaces,BEDOUIN_DEPARTURE_LOADS as loads,BEDOUIN_DEPARTURE_COMPANION as companion,BEDOUIN_DEPARTURE_GRIPS as grips} from './bedouinDeparturePlaces.js';
import {departureManifestAsset,departureWorkerLoad} from './bedouinDepartureWork.js';
const directions={down:0,left:4,right:8,up:12};
export function projectBedouinDepartureSpace(id,s){
 const source=spaces[id];if(!source||!s)return source;
 const objects=source.objects.flatMap(o=>{
  const key=Object.keys(loads).find(key=>loads[key].id===o.id);
  if(!key)return [o];
  if(['player','companion'].includes(s.loads[key]))return [];
  return [{...o,...(s.loads[key]==='loaded'?loads[key].destination:loads[key].source)}];
 });
 const template=spaces.packingroute.people.find(p=>p.id===companion.person),people=source.people.filter(p=>p.id!==companion.person);
 if(s.companion.map===id)people.push({...template,...s.companion});
 return {...source,objects,people};
}
export function departureCarry(s,holder,dir,frame=0){
 const key=holder==='player'?s.order:departureWorkerLoad(s),carried=key&&s.loads[key]===holder;
 return carried?{carryAsset:'camp-departure-held-'+key,carryGrip:{...grips[dir][frame]},carryName:'the '+key+' bundle'}:{};
}
export function projectBedouinDepartureMap(source,s,compiledMaps){
 if(!spaces[source?.id]||!s)return source;
 const map=structuredClone(source),original=compiledMaps.packingroute.people.find(p=>p.id===companion.person);
 if(!original)throw new Error('Compile the companion before projecting the loading work.');
 map.people=map.people.filter(p=>p.id!==companion.person);
 if(s.companion.map===map.id){const p=s.companion;map.people.push({...original,...p,...departureCarry(s,'companion',p.dir),xPx:p.x*16,yPx:p.y*16-8,depth:(p.y+1)*16,frame:Math.floor(original.frame/16)*16+directions[p.dir]});}
 const moved={},removed=new Set();
 for(const[key,b]of Object.entries(loads)){
  if(['player','companion'].includes(s.loads[key]))removed.add(b.id);
  else moved[b.id]=s.loads[key]==='loaded'?b.destination:b.source;
 }
 map.sprites=map.sprites.filter(sprite=>!removed.has(sprite.objectId)).map(sprite=>{
  const pos=moved[sprite.objectId];
  if(pos){const support=map.supports.find(p=>p.id===pos.on);if(!support)throw new Error('This bundle has no receiving support.');return {...sprite,x:support.x,y:support.y+6-sprite.height,depth:(pos.y+1)*16+1,supportId:pos.on};}
  return ['departure-load-manifest-card','departure-store-manifest-card'].includes(sprite.objectId)?{...sprite,asset:departureManifestAsset(s)}:sprite;
 });
 map.interactions=map.interactions.filter(o=>!removed.has(o.id)).map(o=>moved[o.id]?{...o,...moved[o.id],bounds:{x:moved[o.id].x,y:moved[o.id].y,width:1,height:1}}:['departure-load-manifest-card','departure-store-manifest-card'].includes(o.id)?{...o,asset:departureManifestAsset(s)}:o);
 return map;
}
export function projectBedouinDepartureStoryMap(source,story,compiledMaps){
 const map=projectBedouinDepartureMap(source,story.work,compiledMaps);if(!spaces[map?.id])return map;
 const stage=story.councilReported?'reported':story.delayed?'delayed':story.agreed?'agreed':'open';
 const replacements={'departure-decision-card':'camp-departure-plan-'+stage,'departure-council-account-card':'camp-departure-plan-'+stage,'departure-road-time-card':story.delayed?'camp-departure-evening':'camp-departure-morning','departure-road-memory-card':'camp-departure-timeline','departure-shared-council':stage==='open'?'camp-departure-council-frame':'camp-departure-council-frame-'+stage};
 return {...map,sprites:map.sprites.map(s=>replacements[s.objectId]?{...s,asset:replacements[s.objectId]}:s),interactions:map.interactions.map(o=>replacements[o.id]?{...o,asset:replacements[o.id]}:o)};
}
