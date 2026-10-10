import assert from 'node:assert/strict';
import {buildOpeningPlacements,OPENING_PLACEMENTS,OPENING_PLACE_IDS,openingBlocked} from '../src/data/opening/placements.js';
import {MOUNTAIN_HEALER_SPACES as spaces,MOUNTAIN_HEALER_IDS as ids,MOUNTAIN_HEALER_ART as assets,MOUNTAIN_HEALER_CAST as cast} from '../src/data/oasis/mountainHealerPlaces.js';
export function mountainHealerConstruction(){
 const full=buildOpeningPlacements({spaces,ids,assets,cast});
 assert(!Object.keys(ids).some(id=>OPENING_PLACE_IDS.includes(id)),'Healer construction is not registered yet');
 for(const[id,map]of Object.entries(OPENING_PLACEMENTS.maps))assert.deepEqual(full.maps[id],map,'Preserve registered place '+id);
 const data={...full,maps:Object.fromEntries(Object.keys(ids).map(id=>[id,full.maps[id]]))};
 for(const map of Object.values(data.maps))map.review={composition:'native shaded waiting centre and separate supported reception, quiet chair, garden, family message and spring work; pending owner review',language:'pending-qualified-review',audio:'not-authored'};
 const views={healercourt:{x:41,y:33,dir:'up'},healerreception:{x:14,y:13,dir:'up'},healerquietroom:{x:12,y:14,dir:'left'},healerherbgarden:{x:34,y:31,dir:'up'},healerfamilyhouse:{x:13,y:15,dir:'up'},healerspringwalk:{x:40,y:27,dir:'up'}};
 const states=Object.fromEntries(Object.entries(data.maps).map(([id,map])=>[id,{map,player:views[id],constructionOnly:true}]));
 for(const[id,map]of Object.entries(data.maps)){
  for(const p of [map.start,views[id],...map.people])assert(!openingBlocked({...map,people:map.people.filter(n=>n.id!==p.id)},p.x,p.y),'Clear pose '+id+':'+JSON.stringify(p));
  const key=p=>p.x+','+p.y,q=[map.start],seen=new Set([key(map.start)]);
  for(let i=0;i<q.length;i++)for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const n={x:q[i].x+dx,y:q[i].y+dy},k=key(n);if(!seen.has(k)&&!openingBlocked(map,n.x,n.y)){seen.add(k);q.push(n);}}
  for(const t of [...map.interactions.filter(t=>t.activity||t.warp),...map.people])assert(q.some(p=>Math.abs(p.x-t.x)+Math.abs(p.y-t.y)<=1),'Reachable purpose '+id+':'+t.id);
  for(const t of map.interactions.filter(t=>t.warp)){const destination=data.maps[t.warp.to]||OPENING_PLACEMENTS.maps[t.warp.to];assert(destination,'Known return '+t.id);assert(!openingBlocked(destination,t.warp.x,t.warp.y),'Clear return '+t.id);}
 }
 return {data,states,registeredMaps:Object.keys(OPENING_PLACEMENTS.maps).length,registeredCastRows:OPENING_PLACEMENTS.peopleRows.length};
}
if(process.argv[1]?.endsWith('/mountain-healer-construction.mjs'))console.log(JSON.stringify(mountainHealerConstruction()));
