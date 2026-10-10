import assert from 'node:assert/strict';
import {buildOpeningPlacements,OPENING_PLACEMENTS,OPENING_PLACE_IDS,openingBlocked} from '../src/data/opening/placements.js';
import {MOUNTAIN_HEARTH_SPACES as spaces,MOUNTAIN_HEARTH_IDS as ids,MOUNTAIN_HEARTH_ART as assets,MOUNTAIN_HEARTH_CAST as cast} from '../src/data/oasis/mountainHearthPlaces.js';
export function mountainHearthConstruction(){
 const full=buildOpeningPlacements({spaces,ids,assets,cast});
 assert(Object.keys(ids).every(id=>OPENING_PLACE_IDS.includes(id)),'Every Hearth place is registered');
 for(const[id,map]of Object.entries(OPENING_PLACEMENTS.maps))assert.deepEqual(full.maps[id],map,'Preserve registered place '+id);
 const data={...full,maps:Object.fromEntries(Object.keys(ids).map(id=>[id,full.maps[id]]))};
 for(const map of Object.values(data.maps))map.review={composition:'native shared-meal lane, separate cooking/serving, measured pantry, household rest, flour/dough/bread and terrace account; owner review pending',language:'pending-qualified-review',audio:'local-development-placeholder; native review pending'};
 const views={hearthlane:{x:42,y:36,dir:'up'},hearthkitchen:{x:17,y:17,dir:'up'},hearthpantry:{x:15,y:14,dir:'left'},hearthcourtyard:{x:35,y:29,dir:'up'},hearthbakery:{x:18,y:16,dir:'up'},hearthterrace:{x:39,y:29,dir:'right'}};
 const states=Object.fromEntries(Object.entries(data.maps).map(([id,map])=>[id,{map,player:views[id],constructionOnly:true}]));
 states['hearth-kitchen-cooking']={map:data.maps.hearthkitchen,player:{x:11,y:12,dir:'left'},constructionOnly:true};
 states['hearth-bakery-oven']={map:data.maps.hearthbakery,player:{x:11,y:12,dir:'left'},constructionOnly:true};
 let reachablePurposes=0,checkedDoors=0,supportedItems=0;
 for(const[id,map]of Object.entries(data.maps)){
  const poses=[map.start,...Object.values(states).filter(s=>s.map.id===id).map(s=>s.player),...map.people];
  for(const p of poses)assert(!openingBlocked({...map,people:map.people.filter(n=>n.id!==p.id)},p.x,p.y),'Clear pose '+id+':'+JSON.stringify(p));
  const key=p=>p.x+','+p.y,q=[map.start],seen=new Set([key(map.start)]);
  for(let i=0;i<q.length;i++)for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const n={x:q[i].x+dx,y:q[i].y+dy},k=key(n);if(!seen.has(k)&&!openingBlocked(map,n.x,n.y)){seen.add(k);q.push(n);}}
  for(const t of [...map.interactions.filter(t=>t.activity||t.warp),...map.people]){assert(q.some(p=>Math.abs(p.x-t.x)+Math.abs(p.y-t.y)<=1),'Reachable purpose '+id+':'+t.id);reachablePurposes++;}
  for(const t of map.interactions.filter(t=>t.warp)){const destination=data.maps[t.warp.to]||OPENING_PLACEMENTS.maps[t.warp.to];assert(destination,'Known return '+t.id);assert(!openingBlocked(destination,t.warp.x,t.warp.y),'Clear return '+t.id);checkedDoors++;}
  for(const s of map.sprites.filter(s=>s.supportId)){const support=map.supports.find(v=>v.id===s.supportId);assert(support,'Known object support '+s.objectId);assert(s.x>=support.x&&s.x+s.width<=support.x+support.width,'Item fits support '+s.objectId);supportedItems++;}
  for(const t of map.interactions.filter(t=>t.portionSlots)){
   assert.deepEqual(t.surface,data.assets[t.asset].surface,'Shared table support');assert.deepEqual(t.portionSlots,data.assets[t.asset].portionSlots,'Shared serving positions');
   for(const slot of t.portionSlots)assert(slot.x-6>=t.surface.x&&slot.x+9<=t.surface.x+t.surface.w&&slot.y-6>=t.surface.y&&slot.y+5<=t.surface.y+t.surface.h,'Each setting fits the supported tabletop');
  }
 }
 const queue=['hearthlane'],seen=new Set(queue);for(let i=0;i<queue.length;i++)for(const t of data.maps[queue[i]].interactions.filter(t=>t.warp&&data.maps[t.warp.to]))if(!seen.has(t.warp.to)){seen.add(t.warp.to);queue.push(t.warp.to);}assert.equal(seen.size,6,'All six spaces connected');
 return {data,states,registeredMaps:Object.keys(OPENING_PLACEMENTS.maps).length,registeredCastRows:OPENING_PLACEMENTS.peopleRows.length,constructionChecks:{reachablePurposes,checkedDoors,supportedItems,allSixPlacesConnected:true},runtimeWordsVoicesTrialsPagesAdded:0};
}
if(process.argv[1]?.endsWith('/mountain-hearth-construction.mjs'))console.log(JSON.stringify(mountainHearthConstruction()));
