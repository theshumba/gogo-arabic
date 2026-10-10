import {describe,it,expect} from 'vitest';
import {buildOpeningPlacements,openingBlocked,OPENING_PLACE_IDS} from '../opening/placements.js';
import {BEDOUIN_STORIES_SPACES as spaces,BEDOUIN_STORIES_IDS as ids,BEDOUIN_STORIES_ART as assets,BEDOUIN_STORIES_CAST as cast,BEDOUIN_STORIES_STATIONS as stations} from '../oasis/bedouinStoriesPlaces.js';
import {nativeSpaceBlocked} from '../oasis/nativePlaceTools.js';
const base=buildOpeningPlacements(),data=buildOpeningPlacements({spaces,ids,assets,cast});
const reach=map=>{
 const seen=new Set(),queue=[[map.start.x,map.start.y]];
 for(let i=0;i<queue.length;i++){
  const[x,y]=queue[i],key=x+','+y;
  if(seen.has(key)||openingBlocked(map,x,y))continue;
  seen.add(key);for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]])queue.push([x+dx,y+dy]);
 }
 return seen;
};
describe('registered Camp Stories construction',()=>{
 it('compiles the six stable places idempotently and appends the six cast rows',()=>{
  expect(Object.values(ids)).toEqual(['story-circle','memory-path','storyteller-tent','record-tent','guest-shelter','quiet-tent'].map(id=>'bedouin_camp:stories:'+id));
  expect(Object.keys(ids).every(id=>OPENING_PLACE_IDS.includes(id))).toBe(true);
  expect((Object.keys(base.maps)).length).toBeGreaterThanOrEqual(212);expect((base.peopleRows).length).toBeGreaterThanOrEqual(198);
  expect(base.peopleRows.slice(156,162)).toEqual(cast.map(([id])=>id));
  expect(data.peopleRows.slice(0,base.peopleRows.length)).toEqual(base.peopleRows);
  expect(data.peopleRows).toEqual(base.peopleRows);
  for(const[id,map]of Object.entries(base.maps))expect(data.maps[id],id).toEqual(map);
 });
 for(const id of ['storycircle','memorypath','storytellertent','recordtent','storyguestshelter','quietstorytent'])it(id+' has safe entrances and reachable work/conversation approaches',()=>{
  const map=data.maps[id],seen=reach(map);
  expect(openingBlocked(map,map.start.x,map.start.y)).toBe(false);
  for(const p of map.people){
   expect(openingBlocked(map,p.x,p.y,false),p.id).toBe(false);
   expect([[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>seen.has((p.x+dx)+','+(p.y+dy))),p.id+' approach').toBe(true);
  }
  for(const o of map.interactions.filter(o=>o.warp||o.activity)){
   if(o.warp){
    expect(seen.has(o.x+','+o.y),o.id).toBe(true);
    const target=data.maps[o.warp.to];expect(target,o.id).toBeTruthy();expect(openingBlocked(target,o.warp.x,o.warp.y),o.id+' arrival').toBe(false);
   }else{
    const cells=[];
    for(let x=o.x;x<o.x+(o.w||1);x++)cells.push([x,o.y-1],[x,o.y+(o.h||1)]);
    for(let y=o.y;y<o.y+(o.h||1);y++)cells.push([o.x-1,y],[o.x+(o.w||1),y]);
    expect(cells.some(([x,y])=>seen.has(x+','+y)),o.id).toBe(true);
   }
  }
 });
 it('supports every account/study card and leaves all four interior return doors reachable',()=>{
  for(const[id,s]of Object.entries(spaces)){
   for(const o of s.objects.filter(o=>o.on))expect(s.objects.some(t=>t.id===o.on&&t.kind==='table'),o.id).toBe(true);
   expect(s.objects.some(o=>o.kind==='jars-out'||o.kind==='waterjar'&&!o.on),id+' floor jars').toBe(false);
   if(s.interior)expect(data.maps[id].interactions.some(o=>o.warp&&o.y===20)).toBe(true);
  }
 });
 it('reserves reachable meeting and recording squares clear of return thresholds',()=>{
  for(const actor of Object.values(stations))for(const p of Object.values(actor).filter(p=>p&&typeof p==='object')){
   expect(nativeSpaceBlocked(spaces[p.map],p.x,p.y),JSON.stringify(p)).toBe(false);
   // A moving actor may leave its own home square; other people remain obstacles.
   const map=data.maps[p.map],ownFree={...map,people:map.people.filter(person=>person.id!==actor.person)};
   expect(reach(ownFree).has(p.x+','+p.y),JSON.stringify(p)).toBe(true);
   expect(data.maps[p.map].interactions.some(o=>o.warp&&o.x===p.x&&o.y===p.y),JSON.stringify(p)+' doorway').toBe(false);
  }
 });
});
