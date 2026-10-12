// Exact native BFS/collision and front-tile identity, for a new public keyboard input route.
import assert from 'node:assert/strict';
import {NativeGridWalker,GRID_DIRECTIONS} from '../src/game/systems/NativeGridWalker.js';
import {openingBlocked} from '../src/data/opening/placements.js';
import {guidedBoatyardActualTargetAt} from './guidedBoatyardTargetsV3.mjs';
const key=p=>p.x+','+p.y;
export function keyboardDirection(from,to){const dx=to.x-from.x,dy=to.y-from.y;assert.equal(Math.abs(dx)+Math.abs(dy),1,'Exactly one orthogonal native step');return dx<0?'left':dx>0?'right':dy<0?'up':'down';}
export function keyboardFacingTarget(map,pose,id){const d=GRID_DIRECTIONS[pose.dir];assert(d);return guidedBoatyardActualTargetAt(map,pose.x+d[0],pose.y+d[1])?.id===id;}
function route(map,position,goal){const portals=new Set(map.interactions.filter(t=>t.warp).map(key)),walker=new NativeGridWalker(position,(x,y)=>openingBlocked(map,x,y));assert(!openingBlocked(map,goal.x,goal.y)&&!portals.has(key(goal)));if(!walker.walkTo(goal,map.width,map.height,(x,y)=>portals.has(x+','+y)))return null;return walker.path.map(p=>({...p}));}
export function keyboardCarryRoute(map,position,goal){const p=route(map,position,goal);assert(p,'An unchanged collision-valid native carry route');assert(p.length<=60,'Keep the original sixty movement attempts; never enlarge a route budget');return p;}
export function keyboardApproachRoute(map,position,target){
  assert(target?.id,'An exact registered intended target');if(keyboardFacingTarget(map,position,target.id))return [];
  const b=target.bounds||{x:target.x,y:target.y,width:1,height:1};assert([b.x,b.y,b.width,b.height].every(Number.isInteger)&&b.width>0&&b.height>0&&b.width*b.height<=256);
  const candidates=[];
  for(let y=b.y;y<b.y+b.height;y++)for(let x=b.x;x<b.x+b.width;x++){
    if(guidedBoatyardActualTargetAt(map,x,y)?.id!==target.id)continue;
    for(const[dir,[dx,dy]]of Object.entries(GRID_DIRECTIONS)){
      const end={x:x-dx,y:y-dy},before={x:x-2*dx,y:y-2*dy};
      if(openingBlocked(map,end.x,end.y)||openingBlocked(map,before.x,before.y)||map.interactions.some(p=>p.warp&&[key(end),key(before)].includes(key(p))))continue;
      const prefix=route(map,position,before);if(!prefix)continue;
      const path=[...prefix,end];assert(keyboardFacingTarget(map,{...end,dir},target.id));candidates.push({path,dir});
    }
  }
  candidates.sort((a,b)=>a.path.length-b.path.length);assert(candidates.length,'No genuine landed approach can face the exact target '+target.id);
  const selected=candidates[0];assert(selected.path.length<=60,'Keep the original sixty attempts for the exact facing approach '+target.id);return selected.path;
}
