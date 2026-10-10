import {describe,it,expect} from 'vitest';
import {buildOpeningPlacements,OPENING_PLACEMENTS,OPENING_PLACE_IDS,openingBlocked} from '../opening/placements.js';
import {MOUNTAIN_ARRIVAL_SPACES as spaces,MOUNTAIN_ARRIVAL_IDS as ids,MOUNTAIN_ARRIVAL_ART as assets,MOUNTAIN_ARRIVAL_CAST as cast} from '../oasis/mountainArrivalPlaces.js';
import {mountainArrivalConstruction} from '../../../scripts/mountain-arrival-construction.mjs';
const data=buildOpeningPlacements({spaces,ids,assets,cast});
const point=p=>p.x+','+p.y;
function reachable(map){const found=new Set([point(map.start)]),queue=[map.start];for(let i=0;i<queue.length;i++)for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const p={x:queue[i].x+dx,y:queue[i].y+dy};if(!found.has(point(p))&&!openingBlocked(map,p.x,p.y)){found.add(point(p));queue.push(p);}}return found;}
describe('Registered Mountain Arrival shared construction',()=>{
 it('uses the same six compiled scenes and safe poses in the isolated renderer',()=>{
  const construction=mountainArrivalConstruction();expect(Object.keys(construction.states)).toHaveLength(9);
  for(const id of Object.keys(ids))expect(construction.data.maps[id]).toEqual({...data.maps[id],review:construction.data.maps[id].review});
  for(const state of Object.values(construction.states))expect(openingBlocked(state.map,state.player.x,state.player.y)).toBe(false);
 });
 it('reuses registered places and cast without duplicate rows or changed maps',()=>{
  expect(Object.keys(ids)).toHaveLength(6);expect(cast).toHaveLength(6);
  expect(Object.keys(assets)).toHaveLength(37);
  for(const id of Object.keys(ids))expect(OPENING_PLACE_IDS).toContain(id);
  for(const[id,map]of Object.entries(OPENING_PLACEMENTS.maps))expect(data.maps[id]).toEqual(map);
  expect(data.peopleRows.slice(0,OPENING_PLACEMENTS.peopleRows.length)).toEqual(OPENING_PLACEMENTS.peopleRows);
  expect(data.peopleRows).toEqual(OPENING_PLACEMENTS.peopleRows);
  expect(data.peopleRows.slice(174,180)).toEqual(cast.map(([id])=>id));
 });
 for(const id of Object.keys(ids))it(id+' has reachable work, supported cards and safe portals',()=>{
  const map=data.maps[id],found=reachable(map);expect(openingBlocked(map,map.start.x,map.start.y)).toBe(false);
  for(const target of [...map.people,...map.interactions.filter(p=>p.activity||p.warp)]){
   expect([[0,0],[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>found.has(point({x:target.x+dx,y:target.y+dy})))).toBe(true);
   if(target.warp){const next=data.maps[target.warp.to];expect(next).toBeTruthy();expect(openingBlocked(next,target.warp.x,target.warp.y)).toBe(false);}
  }
  for(const s of map.sprites.filter(s=>s.supportId)){const support=map.supports.find(p=>p.id===s.supportId);expect(support).toBeTruthy();expect(s.x).toBeGreaterThanOrEqual(support.x);expect(s.x+s.width).toBeLessThanOrEqual(support.x+support.width);}
 });
 it('keeps the shade legs solid and the passage under its roof walkable',()=>{
  const map=data.maps.restcourtyard;
  expect(openingBlocked(map,26,25)).toBe(true);expect(openingBlocked(map,31,25)).toBe(true);
  for(let x=27;x<=30;x++)expect(openingBlocked(map,x,25)).toBe(false);
  const source=spaces.restcourtyard.objects,roof=source.find(p=>p.id==='ridge-rest-shade'),bench=source.find(p=>p.id==='ridge-rest-supported-bench');
  expect(roof.solid).toBe(false);expect(bench.x).toBeGreaterThan(roof.x);expect(bench.x+bench.w).toBeLessThan(roof.x+roof.w);expect(bench.y).toBe(roof.y-1);
 });
 it('puts each doorstep outside the wall with the matching interior return',()=>{
  const map=data.maps.ridgesquare;
  for(const[to,x]of[['travellerslodge',42],['ridgeguidehouse',28]]){
   expect(openingBlocked(map,x,29)).toBe(false);
   const door=map.interactions.find(p=>p.warp?.to===to);expect(door).toMatchObject({x,y:27});
   expect(data.maps[to].interactions.find(p=>p.warp?.to==='ridgesquare').warp).toMatchObject({x,y:29});
  }
 });
});
