import assert from 'node:assert/strict';
import {buildOpeningPlacements,OPENING_PLACEMENTS,OPENING_PLACE_IDS,openingBlocked} from '../src/data/opening/placements.js';
import {MOUNTAIN_WEATHER_SPACES as spaces,MOUNTAIN_WEATHER_IDS as ids,MOUNTAIN_WEATHER_ART as assets,MOUNTAIN_WEATHER_CAST as cast} from '../src/data/oasis/mountainWeatherPlaces.js';
export function mountainWeatherConstruction(){
 const registered=Object.keys(ids).every(id=>OPENING_PLACE_IDS.includes(id));
 assert(registered||Object.keys(ids).every(id=>!OPENING_PLACE_IDS.includes(id)),'Weather registration is atomic');
 const full=registered?OPENING_PLACEMENTS:buildOpeningPlacements({spaces,ids,assets,cast});
 for(const[id,map]of Object.entries(OPENING_PLACEMENTS.maps))assert.deepEqual(full.maps[id],map,'Preserve registered place '+id);
 const data={...full,maps:Object.fromEntries(Object.keys(ids).map(id=>[id,full.maps[id]]))};
 for(const map of Object.values(data.maps))map.review={composition:'native observation mast, paired observation places, supported measuring vessels, dated record comparison, covered route and note relay; owner review pending',language:'pending-qualified-review',audio:'local-development-placeholder; native review pending'};
 const views={weatherridge:{x:48,y:30,dir:'up'},weatherinstruments:{x:17,y:16,dir:'up'},weatherlookout:{x:39,y:28,dir:'up'},weatherrecords:{x:16,y:15,dir:'left'},weathercovered:{x:35,y:30,dir:'right'},weatherrelay:{x:14,y:16,dir:'left'}};
 const states=Object.fromEntries(Object.entries(data.maps).map(([id,map])=>[id,{map,player:views[id],constructionOnly:true}]));
 states['weather-instruments-vessels']={map:data.maps.weatherinstruments,player:{x:17,y:13,dir:'up'},constructionOnly:true};
 states['weather-records-comparison']={map:data.maps.weatherrecords,player:{x:16,y:12,dir:'down'},constructionOnly:true};
 let reachablePurposes=0,checkedDoors=0,supportedItems=0;
 for(const[id,map]of Object.entries(data.maps)){
  const poses=[map.start,...Object.values(states).filter(s=>s.map.id===id).map(s=>s.player),...map.people];
  for(const p of poses)assert(!openingBlocked({...map,people:map.people.filter(n=>n.id!==p.id)},p.x,p.y),'Clear pose '+id+':'+JSON.stringify(p));
  const key=p=>p.x+','+p.y,q=[map.start],seen=new Set([key(map.start)]);
  for(let i=0;i<q.length;i++)for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const n={x:q[i].x+dx,y:q[i].y+dy},k=key(n);if(!seen.has(k)&&!openingBlocked(map,n.x,n.y)){seen.add(k);q.push(n);}}
  for(const t of [...map.interactions.filter(t=>t.activity||t.warp),...map.people]){assert(q.some(p=>Math.abs(p.x-t.x)+Math.abs(p.y-t.y)<=1),'Reachable purpose '+id+':'+t.id);reachablePurposes++;}
  for(const t of map.interactions.filter(t=>t.warp)){const destination=data.maps[t.warp.to]||OPENING_PLACEMENTS.maps[t.warp.to];assert(destination,'Known return '+t.id);assert(!openingBlocked(destination,t.warp.x,t.warp.y),'Clear return '+t.id);checkedDoors++;}
  for(const s of map.sprites.filter(s=>s.supportId)){const support=map.supports.find(v=>v.id===s.supportId);assert(support,'Known object support '+s.objectId);assert(s.x>=support.x&&s.x+s.width<=support.x+support.width,'Item fits support '+s.objectId);supportedItems++;}

 }
 const queue=['weatherridge'],seen=new Set(queue);for(let i=0;i<queue.length;i++)for(const t of data.maps[queue[i]].interactions.filter(t=>t.warp&&data.maps[t.warp.to]))if(!seen.has(t.warp.to)){seen.add(t.warp.to);queue.push(t.warp.to);}assert.equal(seen.size,6,'All six spaces connected');
 return {data,states,registeredMaps:Object.keys(OPENING_PLACEMENTS.maps).length,registeredCastRows:OPENING_PLACEMENTS.peopleRows.length,constructionChecks:{reachablePurposes,checkedDoors,supportedItems,allSixPlacesConnected:true},runtimeWordsVoicesTrialsPagesAdded:0};
}
if(process.argv[1]?.endsWith('/mountain-weather-construction.mjs'))console.log(JSON.stringify(mountainWeatherConstruction()));
