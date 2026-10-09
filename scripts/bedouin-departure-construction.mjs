import assert from 'node:assert/strict';
import {buildOpeningPlacements,OPENING_PLACE_IDS,openingBlocked} from '../src/data/opening/placements.js';
import {BEDOUIN_DEPARTURE_SPACES as spaces,BEDOUIN_DEPARTURE_IDS as ids,BEDOUIN_DEPARTURE_ART as assets,BEDOUIN_DEPARTURE_CAST as cast,BEDOUIN_DEPARTURE_LOADS as loads,BEDOUIN_DEPARTURE_COMPANION as companion} from '../src/data/oasis/bedouinDeparturePlaces.js';
const evidence='Static source construction. Bundle and plan states are poses, not earned work, saved progress, dialogue, a page or owner approval.';
function reachable(map){
 const seen=new Set([map.start.x+','+map.start.y]),queue=[[map.start.x,map.start.y]];
 for(let i=0;i<queue.length;i++)for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){
  const[x,y]=[queue[i][0]+dx,queue[i][1]+dy],key=x+','+y;
  if(!seen.has(key)&&!openingBlocked(map,x,y)){seen.add(key);queue.push([x,y]);}
 }
 return seen;
}
export function departureConstruction(){
 const base=buildOpeningPlacements(),compile=s=>{
  const compiled=buildOpeningPlacements({spaces:s,ids,assets,cast});
  for(const id of Object.keys(ids))compiled.maps[id].review={composition:'original-native-source-construction; pending-owner-review',language:'pending-native-review',audio:'development-clips-and-native-review-require-separate-build-evidence'};
  return compiled;
 },full=compile(spaces);
 const registered=Object.keys(ids).every(id=>OPENING_PLACE_IDS.includes(id));
 assert(registered||Object.keys(ids).every(id=>!OPENING_PLACE_IDS.includes(id)),'Departure registration must be all six places or none');
 for(const[id,map]of Object.entries(base.maps))if(!ids[id])assert.deepEqual(full.maps[id],map,id+' unchanged');
 assert.deepEqual(full.peopleRows.slice(0,base.peopleRows.length),base.peopleRows);
 const data={...full,maps:Object.fromEntries(Object.keys(ids).map(id=>[id,full.maps[id]]))};
 const reachability={};
 for(const[id,map]of Object.entries(data.maps)){
  const seen=reachable(map);assert(!openingBlocked(map,map.start.x,map.start.y),id+' start');
  const checks=[];
  for(const p of [...map.people,...map.interactions.filter(o=>o.activity||o.warp)]){
   const adjacent=[[p.x-1,p.y],[p.x+1,p.y],[p.x,p.y-1],[p.x,p.y+1]].filter(([x,y])=>seen.has(x+','+y));
   assert(adjacent.length,id+':'+p.id+' reachable approach');checks.push({id:p.id,adjacent});
   if(p.warp){const target=full.maps[p.warp.to];assert(target,p.id+' target');assert(!openingBlocked(target,p.warp.x,p.warp.y),p.id+' safe arrival');}
  }
  for(const s of map.sprites.filter(s=>s.supportId)){
   const support=map.supports.find(support=>support.id===s.supportId);assert(support,s.id+' support');
   assert(s.x>=support.x&&s.x+s.width<=support.x+support.width,s.id+' fits support');
  }
  reachability[id]={reachableCells:seen.size,approaches:checks};
 }
 const states=Object.fromEntries(Object.entries(data.maps).map(([id,map])=>[id,{map,player:map.start,constructionOnly:true,evidence}]));
 for(const loaded of [['blue'],['green'],['blue','green']]){
  const s=structuredClone(spaces);
  for(const key of loaded){const b=loads[key];s.packingroute.objects=s.packingroute.objects.map(o=>o.id===b.id?{...o,...b.destination}:o);}
  s.packingroute.objects=s.packingroute.objects.map(o=>o.id==='departure-load-manifest-card'?{...o,asset:'camp-departure-manifest-'+(loaded.length===2?'loaded':loaded[0])}:o);
  const map=compile(s).maps.packingroute;
  states['loaded-'+loaded.join('-')]={map,player:{x:32,y:23,dir:'right'},constructionOnly:true,evidence};
  for(const b of Object.values(loads))assert.equal(map.sprites.filter(sprite=>sprite.objectId===b.id).length,1,b.id+' conserved in pose');
 }
 for(const stage of ['agreed','delayed','reported']){
  const s=structuredClone(spaces);s.departurecircle.objects=s.departurecircle.objects.map(o=>o.id==='departure-decision-card'?{...o,asset:'camp-departure-plan-'+stage}:o);
  states['plan-'+stage]={map:compile(s).maps.departurecircle,player:{x:34,y:30,dir:'up'},constructionOnly:true,evidence};
 }
 for(const[id,state]of Object.entries(states))assert(!openingBlocked(state.map,state.player.x,state.player.y),id+' camera square');
 const routeMap=data.maps.packingroute;
 for(const b of Object.values(loads))for(const pos of [b.source,b.destination])assert(reachable(routeMap).has(pos.x+','+(pos.y+1)),'bundle working square');
 assert(!openingBlocked({...routeMap,people:routeMap.people.filter(p=>p.id!==companion.person)},companion.home.x,companion.home.y));
 return {data,states,reachability,registeredMaps:Object.keys(base.maps).length,registeredCastRows:base.peopleRows.length,registeredDeparture:registered};
}
if(process.argv[1]?.endsWith('/bedouin-departure-construction.mjs'))console.log(JSON.stringify(departureConstruction()));
