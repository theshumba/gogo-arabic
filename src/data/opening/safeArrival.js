import {openingBlocked} from './placements.js';
import {GRID_DIRECTIONS} from '../../game/systems/NativeGridWalker.js';

// Moving escorts need a nearby clear arrival when they reach a doorway first.
// Older districts retain their established fallback at the authored start.
export function safeOpeningArrival(map,position,occupied=()=>false,nearRequested=false){
 const dir=['down','left','right','up'].includes(position?.dir)?position.dir:'down';
 const blocked=(x,y)=>openingBlocked(map,x,y)||occupied(x,y);
 if(!blocked(position?.x,position?.y))return {...position,dir};
 const valid=Number.isInteger(position?.x)&&Number.isInteger(position?.y)&&position.x>=0&&position.y>=0&&position.x<map.width&&position.y<map.height;
 const queue=[nearRequested&&valid?position:map.start],seen=new Set();
 for(let i=0;i<queue.length;i++){
  const p=queue[i],key=p.x+','+p.y;
  if(seen.has(key)||p.x<0||p.y<0||p.x>=map.width||p.y>=map.height)continue;
  seen.add(key);
  if(!blocked(p.x,p.y))return {x:p.x,y:p.y,dir:nearRequested&&valid?dir:'down'};
  for(const[dx,dy]of Object.values(GRID_DIRECTIONS))queue.push({x:p.x+dx,y:p.y+dy});
 }
 return null;
}
