// Actual authored projections and the actual scene method, source fixtures only.
import test from 'node:test';
import assert from 'node:assert/strict';
import {getOpeningMap} from '../src/data/opening/placements.js';
import {freshCoastalBoatyardWork,COASTAL_BOATYARD_WORK_STEPS} from '../src/data/oasis/coastalBoatyardWork.js';
import {guidedBoatyardActualTargetAt as hit,guidedBoatyardPointerTarget as point} from './guidedBoatyardTargetsV3.mjs';
const actualMap=(id,work=freshCoastalBoatyardWork())=>getOpeningMap(id,{},undefined,undefined,{coastalBoatyard:{work}});
const pick=(map,id)=>{const t=map.interactions.find(t=>t.id===id);assert(t);const p=point(map,t);return {t,p,selected:hit(map,p.x,p.y)};};
test('the supported hull kit cannot hide the requested workbench from the public pointer',()=>{
 const map=actualMap('coastalBoatyardTimber'),t=map.interactions.find(t=>t.id==='coastalBoatyard-kit-rack');
 assert.equal(hit(map,t.x,t.y).id,'coastalBoatyard-hull-kit');
 const {p,selected}=pick(map,t.id);assert.equal(selected.id,t.id);assert.deepEqual(p,{x:11,y:12});
});
test('the cloth stock cannot hide the requested cutting bench',()=>{
 const map=actualMap('coastalBoatyardLoft'),t=map.interactions.find(t=>t.id==='coastalBoatyard-cutting-bench');
 assert.equal(hit(map,t.x,t.y).id,'coastalBoatyard-cloth-stock');
 assert.equal(pick(map,t.id).selected.id,t.id);
});
test('the retained two-piece remnant still leaves the stitching bench selectable',()=>{
 const work={...freshCoastalBoatyardWork(),variant:'two-piece',originalChecked:true,hullChecked:true,measured:true,revised:true,tasks:COASTAL_BOATYARD_WORK_STEPS.slice(0,5),held:'raw-patch'};
 const map=actualMap('coastalBoatyardLoft',work),t=map.interactions.find(t=>t.id==='coastalBoatyard-cutting-bench');
 assert.equal(hit(map,t.x,t.y).id,'coastalBoatyard-cloth-remnant');assert.equal(pick(map,t.id).selected.id,t.id);
});
test('people and authored portals retain their actual hit targets without mutating map bytes',()=>{
 const map=actualMap('coastalBoatyardGate'),before=structuredClone(map),person=map.people[0],portal=map.interactions.find(t=>t.warp);
 for(const t of [person,portal]){assert(t);const p=point(map,t);assert.equal(hit(map,p.x,p.y).id,t.id);}
 assert.deepEqual(map,before);
});
test('a fully covered requested support fails clearly instead of opening another target',()=>{
 const map=actualMap('coastalBoatyardTimber'),t=map.interactions.find(t=>t.id==='coastalBoatyard-kit-rack'),clone=structuredClone(map);
 clone.interactions.find(t=>t.id==='coastalBoatyard-hull-kit').bounds={...t.bounds};
 assert.throws(()=>pick(clone,t.id),/No actual pointer tile selects requested target/);
});
