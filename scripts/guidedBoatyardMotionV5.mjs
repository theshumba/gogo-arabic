// The unchanged authored collision/BFS rules, planned from one real DOM movement frame.
import assert from 'node:assert/strict';
import {openingCameraFocus} from '../src/data/opening/camera.js';
import {openingBlocked} from '../src/data/opening/placements.js';
import {guidedBoatyardPointerTarget,guidedBoatyardActualTargetAt} from './guidedBoatyardTargetsV3.mjs';
function projection(map,position,frame){
 assert(frame?.kind==='movement'&&frame.guide&&frame.controls,'Require a coherent movement frame');
 assert(frame.viewport?.width===390&&frame.viewport?.height===844,'Require the actual pinned player viewport');
 for(const r of [frame.guide,frame.controls])assert(['x','y','width','height'].every(k=>Number.isFinite(r[k]))&&r.width>0&&r.height>0,'Require visible movement frame bounds');
 assert.equal(frame.guide.y,frame.controls.y,'Require one coherent movement frame');
 const inset=Math.ceil(844-frame.guide.y+12),focus=openingCameraFocus(map,position,390,844,2,inset);
 const project=p=>({x:195+(p.x*16+8-focus.x)*2,y:422+(p.y*16+8-focus.y)*2});
 const bottom=Math.min(670,frame.controls.y-12),visible=p=>p.x>16&&p.x<374&&p.y>80&&p.y<bottom;
 return{project,visible};
}
const encode=p=>p.x+','+p.y;
function routeFrom(previous,end,start){const route=[];for(let p=encode(end);p&&p!==encode(start);p=previous.get(p)){const[x,y]=p.split(',').map(Number);route.unshift({x,y});}return route;}
function visibleStep(route,{project,visible},message){let step;for(const p of route){if(!visible(project(p)))break;step=p;}assert(step,message);return{step,point:project(step)};}
export function guidedBoatyardApproachPlan(map,position,target,frame){
 const screen=projection(map,position,frame),pointerTile=guidedBoatyardPointerTarget(map,target);
 // The first logical hit tile can be off-screen even when a wide object is adjacent.
 const tiles=target.bounds||{x:target.x,y:target.y,width:1,height:1};
 for(let y=tiles.y;y<tiles.y+tiles.height;y++)for(let x=tiles.x;x<tiles.x+tiles.width;x++){
  const visibleTile={x,y};if(screen.visible(screen.project(visibleTile))&&guidedBoatyardActualTargetAt(map,x,y)?.id===target.id)return{kind:'target',point:screen.project(visibleTile),pointerTile:visibleTile,route:[]};
 }
 const bounds=target.bounds||{x:target.x,y:target.y,width:1,height:1},queue=[position],previous=new Map([[encode(position),null]]),portals=new Set(map.interactions.filter(t=>t.warp&&t.id!==target.id).map(encode));let end;
 for(let i=0;i<queue.length;i++){
  const p=queue[i],distance=Math.max(bounds.x-p.x,0,p.x-bounds.x-(bounds.width||1)+1)+Math.max(bounds.y-p.y,0,p.y-bounds.y-(bounds.height||1)+1);
  if(distance<=1){end=p;break;}
  for(const[dx,dy]of[[0,1],[-1,0],[1,0],[0,-1]]){const q={x:p.x+dx,y:p.y+dy},k=encode(q);if(previous.has(k)||openingBlocked(map,q.x,q.y)||portals.has(k))continue;previous.set(k,encode(p));queue.push(q);}
 }
 assert(end,'Collision-valid adjacent support/person '+target.id);const route=routeFrom(previous,end,position);
 return{kind:'movement',...visibleStep(route,screen,'Visible pointer route step '+target.id),pointerTile,route};
}
export function guidedBoatyardCarryPlan(map,position,goal,frame){
 const screen=projection(map,position,frame);assert(!openingBlocked(map,goal.x,goal.y),'Collision-valid public carry target');
 const queue=[position],previous=new Map([[encode(position),null]]),portals=new Set(map.interactions.filter(t=>t.warp).map(encode)),people=new Set(map.people.map(encode));let end;
 for(let index=0;index<queue.length;index++){
  const p=queue[index];if(p.x===goal.x&&p.y===goal.y){end=p;break;}
  for(const[dx,dy]of[[0,1],[-1,0],[1,0],[0,-1]]){const next={x:p.x+dx,y:p.y+dy},key=encode(next);if(previous.has(key)||openingBlocked(map,next.x,next.y)||portals.has(key)||people.has(key))continue;previous.set(key,encode(p));queue.push(next);}
 }
 assert(end,'Actual collision-valid public pointer carry route');const route=routeFrom(previous,end,position);
 return{kind:'movement',...visibleStep(route,screen,'Visible public carry route step'),route};
}
