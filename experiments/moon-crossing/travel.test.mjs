import test from 'node:test';
import assert from 'node:assert/strict';
import {path,walk,places,allowed} from './travel.mjs';

function go(state,id,unlocked){
 const [u,v]=places[id],route=path(state,u,v,unlocked);
 for(const [x,z] of route){
  for(let i=0;i<1000;i++){
   const dx=x-state.x,dz=z-state.z,l=Math.hypot(dx,dz);
   if(l<.045)break;
   const r=Math.min(.055,l)/l;
   assert.ok(walk(state,r*dx,r*dz,unlocked)>0);
   assert.ok(allowed(state.x,state.z,unlocked));
  }
 }
 assert.ok(Math.hypot(state.x-u,state.z-v)<.045);
}
test('Either sign can be first, and the crossing works both ways',()=>{
 for(const [a,b] of [['qamar','najm'],['najm','qamar']]){
  const s={x:0,z:7};
  go(s,a,false);go(s,b,false);go(s,'gate',true);go(s,a,true);
 }
});
test('Steps cannot go into water, lantern piers or a missing bridge',()=>{
 assert.equal(allowed(0,-3,false),false);assert.equal(allowed(0,-3,true),true);
 assert.equal(allowed(2,-3,true),false);assert.equal(allowed(2.35,.47,false),false);
 assert.deepEqual(path({x:0,z:7},0,-15,false),[]);
});
