import test,{after} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {stop} from 'esbuild';
import {OPENING_PLACEMENTS} from '../src/data/opening/placements.js';
import {boatyardPublicTravelActualOptions,boatyardPublicTravelFixture,boatyardPublicTravelSourceAt,boatyardPublicTravelSourceRecovery} from './boatyardPublicTravelHarness.mjs';
const phase=process.env.BOATYARD_PUBLIC_TRAVEL_PHASE||'after';assert(['before','after'].includes(phase));
const baseline=JSON.parse(await fs.readFile('.local/boatyardPublicTravel/baseline.json'));
const product=phase==='before'?null:JSON.parse(await fs.readFile('.local/boatyardPublicTravel/product-proposal.json'));
const travel=phase==='before'?undefined:(await import('./boatyardPublicTravelControls.mjs')).boatyardPublicTravel;
const journey=phase==='before'?'scripts/coastalBoatyard-player-public-journey.mjs':'.local/guidedBoatyard/preparation6-public-travel/candidates/scripts/coastalBoatyard-player-public-journey.mjs';
const driver=phase==='before'?'.local/guidedBoatyard/preparation5/candidates/scripts/coastalBoatyardFirefoxDriver.mjs':'.local/guidedBoatyard/preparation6-public-travel/candidates/scripts/coastalBoatyardFirefoxDriver.mjs';
const expected={coastalBoatyardGate:'The boatyard gate',coastalBoatyardSlip:'The dry repair slip',coastalBoatyardTimber:'The timber workshop',coastalBoatyardLoft:'The sail loft',coastalBoatyardRecords:'The work account room',coastalBoatyardLaunch:'The launch walk'};
after(async()=>{await stop();});
for(const [label,original] of [['original',baseline.originalWorld],['actual finite native',baseline.actualFiniteNativeWorld]])test(label+' public select offers every registered Boatyard place',async()=>{
 const row=product?.rows.find(row=>row.beforePath===original),options=await boatyardPublicTravelActualOptions(row?.candidate||original,original);
 for(const [id,label] of Object.entries(expected))assert.equal(options[id],label);
 if(row){const previous=await boatyardPublicTravelActualOptions(original,original);for(const [id,label] of Object.entries(previous))assert.equal(options[id],label);assert.equal(Object.keys(options).length,Object.keys(previous).length+6);}
});
test('reading travel inside the Boatyard uses real registered portal source',async()=>{
 const f=await boatyardPublicTravelFixture('coastalBoatyardLaunch'),at=await boatyardPublicTravelSourceAt(journey,f,travel);await at('coastalBoatyardTimber','coastalBoatyard-original-card');
 assert.equal(f.current(),'coastalBoatyardTimber');assert.equal(f.events.filter(e=>e.kind==='dropdown').length,0);assert.deepEqual(f.events.filter(e=>e.kind==='portal').map(e=>[e.from,e.to]),[['coastalBoatyardLaunch','coastalBoatyardSlip'],['coastalBoatyardSlip','coastalBoatyardTimber']]);
});
test('outside travel uses the existing harbour anchor before physical Boatyard entry',async()=>{
 const f=await boatyardPublicTravelFixture('counciltent'),at=await boatyardPublicTravelSourceAt(journey,f,travel);await at('coastalBoatyardGate','coastalBoatyardSawsan',true);
 assert.equal(f.current(),'coastalBoatyardGate');assert.deepEqual(f.events.filter(e=>e.kind==='dropdown').map(e=>e.to),['harbourlookout']);assert.deepEqual(f.events.filter(e=>e.kind==='portal').map(e=>[e.from,e.to]),[['harbourlookout','coastalBoatyardGate']]);
});
test('outside destinations retain the original public dropdown',async()=>{
 const f=await boatyardPublicTravelFixture('coastalBoatyardGate'),at=await boatyardPublicTravelSourceAt(journey,f,travel);await at('mountainscholarroom','unused-fixture-target');
 assert.deepEqual(f.events.filter(e=>e.kind==='dropdown').map(e=>e.to),['mountainscholarroom']);assert.equal(f.events.filter(e=>e.kind==='portal').length,0);
});
test('both driver recovery travel expressions use public physical entry',async()=>{
 const f=await boatyardPublicTravelFixture('bedroom');await boatyardPublicTravelSourceRecovery(driver,f,travel);assert.equal(f.current(),'coastalBoatyardGate');assert.deepEqual(f.events.filter(e=>e.kind==='dropdown').map(e=>e.to),['harbourlookout']);assert.equal(f.events.filter(e=>e.kind==='portal').length,1);
});
test('actual Scene portal keeps normal Arrival gates while demo uses public controls',async()=>{
 const f=await boatyardPublicTravelFixture('harbourlookout'),target=OPENING_PLACEMENTS.maps.harbourlookout.interactions.find(t=>t.id==='arrival-coastalBoatyard-passage'),emissions=[];assert(target.requiresCoastalArrivalStory);
 const normalRoot={opening:{profile:'reader',facts:{}},oasisJourney:{},demo:{profile:'reader',completedChecks:{}}},normal=f.createPortal(false,{getState:()=>normalRoot},{emit:(name,data)=>emissions.push(data)},{OPENING_INTERACT:'fixture'},[],()=>null,()=>false,()=>null);
 normal.call({map:{id:'harbourlookout'},openingSave:normalRoot.opening,enter(){throw Error('Normal gate was bypassed');}},target);assert.equal(emissions.length,1);assert.equal(emissions[0].gateMessage,target.gateMessage);assert.equal(f.current(),'harbourlookout');
 await f.h.walkTo('coastalBoatyardGate');assert.equal(f.current(),'coastalBoatyardGate');assert.equal(f.root.opening,undefined);assert.deepEqual(f.root.demo.completedChecks,{});
});
