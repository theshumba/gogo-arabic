import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {findPath,move,surface,walkable} from './movement.js';
const colliders=JSON.parse(readFileSync(new URL('./assets/world.json',import.meta.url))).colliders;
for(const [x,n,r] of [[13,-1.5,.6],[15.5,-1.5,.6],[-6,.8,.6],[13.4,1.7,.5]])colliders.push({type:'circle',x,n,r,base:0,top:1.2});
const start=()=>({x:-5,n:-14.15,h:.04});
function follow(from,to,gateOpen){const route=findPath(from,to,colliders,gateOpen);assert.ok(route.length,'A connected path must exist');const state={...from};for(const p of route){for(let i=0;i<120;i++){const dx=p.x-state.x,dn=p.n-state.n,d=Math.hypot(dx,dn);if(d<.06)break;const k=Math.min(.044,d)/d,old={...state};move(state,dx*k,dn*k,colliders,gateOpen);assert.ok(Math.hypot(state.x-old.x,state.n-old.n)>.001,`Movement stuck at ${JSON.stringify(state)}`);assert.ok(walkable(state.x,state.n,colliders,gateOpen));}}assert.ok(Math.hypot(state.x-to.x,state.n-to.n)<.55);return state;}
test('The complete delivery route is physically traversable with the garden locked',()=>{let p=start();for(const [x,n] of [[-10.7,-7.8],[3.7,-7.25],[-5.25,-.5],[13,.2]])p=follow(p,{x,n},false);});
test('The garden is inaccessible before delivery and reachable afterward',()=>{assert.equal(findPath(start(),{x:12.8,n:8.3},colliders,false).length,0);const p=follow(start(),{x:12.8,n:8.3},true);assert.equal(p.h,1.4);});
test('Running cannot tunnel through a building',()=>{const p={x:-10.7,n:-7.8,h:.1};move(p,0,14,colliders,false);assert.ok(p.n<-6.6);});
test('Canal water rejects movement, while the bridge provides a rising surface',()=>{const p={x:0,n:-14,h:.04};move(p,0,10,colliders,false);assert.ok(p.n<-13);assert.equal(surface(0,-11),null);const b=follow(start(),{x:-5,n:-10.8},false);assert.ok(b.h>.8);});
test('Upper terrace uses physical stairs and correct elevation',()=>{const p=follow(start(),{x:-4.8,n:10.7},false);assert.equal(p.h,1.4);const below={x:1.3,n:5.2,h:.1};move(below,0,2,colliders,false);assert.ok(below.n<5.7);});
