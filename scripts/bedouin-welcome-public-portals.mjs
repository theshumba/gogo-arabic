import assert from 'node:assert/strict';
import {getOpeningMap,openingBlocked} from '../src/data/opening/placements.js';
export function publicCampPortal(page,world,ready){
async function portal(id,to){
 for(let attempt=0;attempt<28;attempt++){
  const saved=await world.opening(),map=getOpeningMap(saved.map,{},null,undefined,await world.journey()),target=map.interactions.find(i=>i.id===id);assert(target);assert.equal(target.warp.to,to);
  const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),cx=map.width*16<195?map.width*8:clamp(saved.position.x*16+8,97.5,map.width*16-97.5),cy=map.height*16<422?map.height*8:clamp(saved.position.y*16+8,211,map.height*16-211),project=p=>({x:195+(p.x*16+8-cx)*2,y:422+(p.y*16+8-cy)*2}),bottom=Math.min(670,await page.getByRole('button',{name:'Look or talk',exact:true}).evaluate(el=>el.parentElement.parentElement.getBoundingClientRect().top)-12),visible=p=>p.x>16&&p.x<374&&p.y>80&&p.y<bottom;
  if(visible(project(target))){const p=project(target);await page.mouse.click(p.x,p.y);await page.waitForFunction(to=>JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic')).demo).opening.map===to,to);await ready();return;}
  const key=p=>p.x+','+p.y,q=[saved.position],previous=new Map([[key(saved.position),null]]),portals=new Set(map.interactions.filter(i=>i.warp&&i.id!==id).map(key));let end;
  for(let i=0;i<q.length;i++){const p=q[i];if(p.x===target.x&&p.y===target.y){end=p;break;}for(const[dx,dy]of[[0,1],[-1,0],[1,0],[0,-1]]){const n={x:p.x+dx,y:p.y+dy},k=key(n);if(previous.has(k)||portals.has(k)||openingBlocked(map,n.x,n.y))continue;previous.set(k,key(p));q.push(n);}}
  assert(end,'Clear public portal route '+id);const path=[];for(let k=key(end);k&&k!==key(saved.position);k=previous.get(k)){const[x,y]=k.split(',').map(Number);path.unshift({x,y});}let waypoint;for(const p of path){if(!visible(project(p)))break;waypoint=p;}assert(waypoint);const point=project(waypoint);await page.mouse.click(point.x,point.y);await page.waitForFunction(p=>{const s=JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic')).demo).opening;return s.position.x===p.x&&s.position.y===p.y;},waypoint);await page.waitForTimeout(100);
 }
 throw new Error('Public portal did not arrive '+id);
}
return portal;
}
