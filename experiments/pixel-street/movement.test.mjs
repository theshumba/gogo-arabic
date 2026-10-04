import {test} from 'node:test';
import assert from 'node:assert/strict';
import {registerHooks} from 'node:module';
import {move,walkable,findPath,nextStage,normaliseSave} from './movement.js';
registerHooks({resolve(spec,ctx,next){if(spec==='three')return next(new URL('../oasis-3d/vendor/three.module.js',import.meta.url).href,ctx);if(spec.startsWith('three/addons/'))return next(new URL('../oasis-3d/vendor/addons/'+spec.slice(13),import.meta.url).href,ctx);return next(spec,ctx);}});
// Only texture painting is stubbed. All meshes, world placement and colliders are real.
globalThis.document={createElement:()=>({width:0,height:0,getContext:()=>({fillStyle:'',fillRect(){}})})};
const T=await import('../oasis-3d/vendor/three.module.js');
const {buildWorld}=await import('./world.js');
const world=buildWorld(new T.Scene());
function travelPath(state,target){const route=findPath(state,target,world.solids);assert.ok(route.length>0,'route exists');for(const p of route){let guard=0;while(Math.hypot(state.x-p.x,state.z-p.z)>.08&&guard++<150){const dx=p.x-state.x,dz=p.z-state.z,d=Math.hypot(dx,dz);move(state,dx/d*.055,dz/d*.055,world.solids);}assert.ok(guard<150,'walk actually reaches each path node');assert.ok(walkable(state.x,state.z,world.solids,state.area));}return state;}
test('street arrival reaches the bakery bridge and interaction',()=>{const s=travelPath({x:0,z:12,area:'street'},{x:5.2,z:.8});const door=world.interactions.find(i=>i.id==='bakery');assert.ok(Math.hypot(s.x-door.x,s.z-door.z)<door.r);});
test('loaf route reaches neighbour and garden around fountain',()=>{const s=travelPath({x:3.62,z:.8,area:'street'},{x:-2.7,z:-17.5});const n=world.interactions.find(i=>i.id==='neighbour');assert.ok(Math.hypot(s.x-n.x,s.z-n.z)<n.r);travelPath(s,{x:0,z:-39});});
test('bakery entry, counter and return door are reachable',()=>{const s=travelPath({x:70,z:2.55,area:'bakery'},{x:70,z:.15});assert.ok(Math.hypot(s.x-70,s.z+.35)<2.4);travelPath(s,{x:70,z:4.6});});
test('running cannot cross building walls, canal, counter or fountain',()=>{for(const [s,dx,dz] of [[{x:0,z:10,area:'street'},-15,0],[{x:3,z:7,area:'street'},10,0],[{x:70,z:0,area:'bakery'},0,-10],[{x:0,z:-20,area:'street'},0,-8]]){move(s,dx,dz,world.solids);assert.ok(walkable(s.x,s.z,world.solids,s.area));if(s.area==='bakery')assert.ok(s.z>-.83);else if(dx>0)assert.ok(s.x<4);else if(dz<0)assert.ok(s.z>-22);else assert.ok(s.x>-5.4);}});
test('quest cannot skip learning or deliver before collecting',()=>{assert.equal(nextStage('find','deliver'),'find');assert.equal(nextStage('find','request'),'find');let s='find';for(const a of ['meet','request','deliver'])s=nextStage(s,a);assert.equal(s,'complete');assert.equal(nextStage(s,'deliver'),'complete');});
test('save resume preserves progress but discards invalid positions',()=>{assert.deepEqual(normaliseSave({version:1,stage:'carry',x:Infinity,z:-999,area:'bad'}),{version:1,stage:'carry',area:'street',x:0,z:12});assert.equal(normaliseSave({version:1,stage:'invalid'}).stage,'find');});
