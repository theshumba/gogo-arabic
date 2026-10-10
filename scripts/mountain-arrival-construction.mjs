import assert from 'node:assert/strict';
import {buildOpeningPlacements,OPENING_PLACEMENTS,OPENING_PLACE_IDS,openingBlocked,getOpeningMap} from '../src/data/opening/placements.js';
import {MOUNTAIN_ARRIVAL_SPACES as spaces,MOUNTAIN_ARRIVAL_IDS as ids,MOUNTAIN_ARRIVAL_ART as assets,MOUNTAIN_ARRIVAL_CAST as cast} from '../src/data/oasis/mountainArrivalPlaces.js';
export function mountainArrivalConstruction(){
const full=buildOpeningPlacements({spaces,ids,assets,cast});
const registered=Object.keys(ids).filter(id=>OPENING_PLACE_IDS.includes(id));
assert(registered.length===0||registered.length===6,'Arrival registration must include all six native places');
for(const[id,map]of Object.entries(OPENING_PLACEMENTS.maps))assert.deepEqual(full.maps[id],map,'Preserve actual registered map '+id);
const data={...full,maps:Object.fromEntries(Object.keys(ids).map(id=>[id,full.maps[id]]))};
for(const map of Object.values(data.maps))map.review={composition:'original native stone/stair/rest-centre construction; inspected unreviewed reference relationships; pending owner review',language:'pending-native-review',audio:'not-authored'};
const states=Object.fromEntries(Object.entries(data.maps).map(([id,map])=>[id,{map,player:map.start,constructionOnly:true}]));
states['ridge-guide-door']={map:data.maps.ridgesquare,player:{x:28,y:29,dir:'up'},constructionOnly:true};
states['ridge-lodge-door']={map:data.maps.ridgesquare,player:{x:42,y:29,dir:'up'},constructionOnly:true};
states['before-camp-boundary']={map:getOpeningMap('mountainroad'),player:{x:57,y:27,dir:'right'},constructionOnly:true};
for(const[id,map]of Object.entries(data.maps)){
 assert(!openingBlocked(map,map.start.x,map.start.y),'Clear arrival '+id);
 const key=p=>p.x+','+p.y,q=[map.start],seen=new Set([key(map.start)]);
 for(let i=0;i<q.length;i++)for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const n={x:q[i].x+dx,y:q[i].y+dy},k=key(n);if(!seen.has(k)&&!openingBlocked(map,n.x,n.y)){seen.add(k);q.push(n);}}
 for(const t of [...map.interactions.filter(t=>t.activity||t.warp),...map.people])assert(q.some(p=>Math.abs(p.x-t.x)+Math.abs(p.y-t.y)<=1),'Clear nearby target '+id+':'+t.id);
 for(const t of map.interactions.filter(t=>t.warp)){const target=data.maps[t.warp.to]||OPENING_PLACEMENTS.maps[t.warp.to];assert(target,'Known return '+t.id);assert(!openingBlocked(target,t.warp.x,t.warp.y),'Clear destination '+t.id);}
}
return {data,states,registeredMaps:Object.keys(OPENING_PLACEMENTS.maps).length,registeredCastRows:OPENING_PLACEMENTS.peopleRows.length};
}
if(process.argv[1]?.endsWith('/mountain-arrival-construction.mjs'))console.log(JSON.stringify(mountainArrivalConstruction()));
