import assert from 'node:assert/strict';
import {freshMountainHearthWork,validateMountainHearthWork,applyMountainHearthWorkEvent,hearthLedger,hearthBlocked,hearthAt,hearthTask} from '../src/data/oasis/mountainHearthWork.js';
import {canonicalMountainHearthWorkCommand} from '../src/data/oasis/mountainHearthWorkCommands.js';
import {MountainHearthWorkers} from '../src/game/systems/MountainHearthWorkers.js';
export function exerciseMountainHearthWork(prior,{meal='breakfast',order='cook-first'}={}){
 const state=structuredClone(prior),earlier=structuredClone(prior.oasisJourney),originalOpening=structuredClone(prior.opening),originalTime=structuredClone(prior.time);
 state.oasisJourney.mountainHearth={initialMeal:meal,householdsAsked:false,morningRestRequested:false,kitchenTimeChanged:false,planAgreed:false,mealAccepted:false,reported:false,work:freshMountainHearthWork()};
 state.time={...state.time,isPaused:false};let halted=false,restores=0,workers,events=[],snapshots=[];const seen=new Set();
 const work=()=>state.oasisJourney.mountainHearth.work;
 const approach=target=>{for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const p={map:target.map,x:target.x+dx,y:target.y+dy,dir:'up'};if(!hearthBlocked(p.map,p.x,p.y)&&!Object.values(work().actors).some(a=>hearthAt(a,p))){state.opening.map=p.map;state.opening.position={x:p.x,y:p.y,dir:p.dir};return;}}throw new Error('No source player approach.');};
 const park=()=>{state.opening.map='hearthcourtyard';state.opening.position={x:60,y:28,dir:'left'};};
 const restore=()=>{state.oasisJourney.mountainHearth.work=validateMountainHearthWork(JSON.parse(JSON.stringify(work())));restores++;createWorkers();};
 const snap=label=>{if(seen.has(label))return;seen.add(label);snapshots.push({label,work:structuredClone(work()),ledger:hearthLedger(work())});};
 const command=(e,physical={})=>{const canonical=canonicalMountainHearthWorkCommand(state,e,false,physical);if(!canonical)return false;const result=applyMountainHearthWorkEvent(work(),canonical);if(result){events.push(canonical);validateMountainHearthWork(work());snap(work().phase);for(const role of ['cook','baker']){const a=work().actors[role],t=hearthTask(role,work());snap(role+':'+a.task+':'+(a.started?'working':'walking')+':'+a.map);if(role==='cook'&&hearthLedger(work()).tray==='carried')snap('tray-'+a.dir);if(role==='cook'&&hearthLedger(work()).trayFood)snap('food-tray-'+a.dir);if(t?.id==='cook'&&a.started)snap('pot-cooking');if(t?.id==='knead'&&a.started)snap('bench-kneading');if(t?.id==='bake'&&a.started)snap('oven-baking');}snap('served-'+hearthLedger(work()).served);}return result;};
 const createWorkers=()=>{workers=new MountainHearthWorkers(()=>state,()=>null,command,()=>halted);};createWorkers();snap('before-requests');
 const organiser={map:'hearthlane',x:43,y:35};approach(organiser);assert.equal(command({type:'record-requests'}),false);
 state.oasisJourney.mountainHearth.householdsAsked=true;state.oasisJourney.mountainHearth.morningRestRequested=true;assert(command({type:'record-requests'}));restore();
 assert.equal(command({type:'revise-plan'}),false);state.oasisJourney.mountainHearth.kitchenTimeChanged=true;assert(command({type:'revise-plan'}));restore();
 assert.equal(command({type:'confirm-plan'}),false);state.oasisJourney.mountainHearth.planAgreed=true;assert(command({type:'confirm-plan'}));restore();
 const roles=order==='cook-first'?['cook','baker']:['baker','cook'];for(const role of roles){approach(work().actors[role]);assert(command({type:'start-job',role}));assert.equal(command({type:'start-job',role}),false);park();workers.tick(50);}
 const held=JSON.stringify(work());halted=true;for(let i=0;i<50;i++)workers.tick(50);assert.equal(JSON.stringify(work()),held);halted=false;state.time.isPaused=true;for(let i=0;i<50;i++)workers.tick(50);assert.equal(JSON.stringify(work()),held);state.time.isPaused=false;
 park();let previous='',ticks=0;for(;ticks<20000&&work().phase==='working';ticks++){
  workers.tick(50);const key=JSON.stringify(Object.values(work().actors).map(a=>[a.task,a.started,a.map]));
  if(key!==previous){previous=key;restore();}
 }
 assert.equal(work().phase,'await-confirmation','Finite work completes: '+JSON.stringify(work()));
 assert.deepEqual(hearthLedger(work()),{rawReserve:4,rawCarried:0,potRaw:0,potCooked:0,trayFood:0,served:4,flourReserve:1,flourCarried:0,dough:0,ovenDough:0,bakerBread:0,rackBread:0,trayBread:0,woodReserve:0,woodUsed:2,tray:'table'});
 approach(work().actors.cook);assert.equal(command({type:'confirm-meal'}),false);state.oasisJourney.mountainHearth.mealAccepted=true;assert(command({type:'confirm-meal'}));restore();
 approach(organiser);assert.equal(command({type:'report-meal'}),false);state.oasisJourney.mountainHearth.reported=true;assert(command({type:'report-meal'}));restore();const finished=JSON.stringify(work());for(let i=0;i<50;i++)workers.tick(50);assert.equal(JSON.stringify(work()),finished);assert.equal(command({type:'report-meal'}),false);
 assert.equal(work().meal,'supper');assert.equal(work().morningRest,true);state.opening=originalOpening;if(Object.hasOwn(prior,'time'))state.time=originalTime;else delete state.time;assert.deepEqual(state.opening,prior.opening);const after={...state.oasisJourney};delete after.mountainHearth;assert.deepEqual(after,earlier);assert.deepEqual({...state,oasisJourney:after},prior);
 return {state,events,snapshots,restores,ticks,sourceFixtures:'Request/agreement/report flags and adjacent player approaches are explicit source fixtures. Actual bounded controllers, measured grid movement, authored portals and work timers run. Work-leaf JSON restores do not prove root/public save registration, browser journeys or learner outcomes.'};
}
