export const RADIUS=.28;
export const bounds={street:{minX:-5.5,maxX:6.8,minZ:-45.4,maxZ:16.4},bakery:{minX:65.5,maxX:74.5,minZ:-5,maxZ:5}};
export function walkable(x,z,solids,area='street',radius=RADIUS){
 const b=bounds[area];if(!b||x<b.minX+radius||x>b.maxX-radius||z<b.minZ+radius||z>b.maxZ-radius)return false;
 return !solids.some(s=>{const dx=Math.max(Math.abs(x-s.x)-s.w/2,0),dz=Math.max(Math.abs(z-s.z)-s.d/2,0);return dx*dx+dz*dz<radius*radius;});
}
export function move(state,dx,dz,solids){
 const steps=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.12));
 for(let i=0;i<steps;i++){if(walkable(state.x+dx/steps,state.z,solids,state.area))state.x+=dx/steps;if(walkable(state.x,state.z+dz/steps,solids,state.area))state.z+=dz/steps;}
 return state;
}
// Small A* grid for optional click-to-walk and the single destination shortcut.
export function findPath(start,target,solids){
 const b=bounds[start.area],step=.4,nx=Math.ceil((b.maxX-b.minX)/step)+1,nz=Math.ceil((b.maxZ-b.minZ)/step)+1;
 const pos=id=>({x:b.minX+(id%nx)*step,z:b.minZ+Math.floor(id/nx)*step});
 const idFor=p=>Math.round((p.x-b.minX)/step)+Math.round((p.z-b.minZ)/step)*nx;
 const okay=id=>id>=0&&id<nx*nz&&walkable(pos(id).x,pos(id).z,solids,start.area,RADIUS+.04);
 const nearest=p=>{const centre=idFor(p);let best=null,dist=Infinity;for(let z=-4;z<=4;z++)for(let x=-4;x<=4;x++){const id=centre+x+z*nx;if(!okay(id))continue;const q=pos(id),d=Math.hypot(q.x-p.x,q.z-p.z);if(d<dist){dist=d;best=id;}}return best;};
 const a=nearest(start),goal=nearest(target);if(a===null||goal===null)return [];
 const open=new Set([a]),came=new Map(),g=new Map([[a,0]]),f=new Map([[a,0]]),closed=new Set();
 while(open.size){let cur=null,score=Infinity;for(const id of open){if(f.get(id)<score){score=f.get(id);cur=id;}}if(cur===goal){const ids=[cur];while(came.has(ids[0]))ids.unshift(came.get(ids[0]));return ids.map(pos);}
 open.delete(cur);closed.add(cur);const p=pos(cur);
 for(const [dx,dz] of [[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,-1],[-1,1],[1,1]]){
  const id=cur+dx+dz*nx;if(closed.has(id)||!okay(id))continue;
  const q=pos(id);if(Math.abs(q.x-p.x)>step*1.5||Math.abs(q.z-p.z)>step*1.5)continue;
  if(dx&&dz&&(!okay(cur+dx)||!okay(cur+dz*nx)))continue;
  const tentative=g.get(cur)+Math.hypot(dx,dz);if(tentative>=(g.get(id)??Infinity))continue;
  came.set(id,cur);g.set(id,tentative);f.set(id,tentative+Math.hypot(q.x-pos(goal).x,q.z-pos(goal).z)/step);open.add(id);
 }
 }return [];
}
export function nextStage(stage,action){
 const transition={find:{meet:'learn'},learn:{request:'carry'},carry:{deliver:'complete'},complete:{}};
 return transition[stage]?.[action]??stage;
}
export function normaliseSave(raw){
 const fresh={version:1,stage:'find',area:'street',x:0,z:12};
 if(!raw||raw.version!==1||!['find','learn','carry','complete'].includes(raw.stage))return fresh;
 return {...fresh,stage:raw.stage}; // Always resume at a safe arrival point, preserving the errand.
}
