import assert from 'node:assert/strict';
import {MOUNTAIN_SHELTER_SPACES as spaces} from '../src/data/oasis/mountainShelterPlaces.js';
import {freshMountainShelterWork,validateMountainShelterWork,applyMountainShelterWorkEvent,shelterLedger,shelterBlocked,shelterAt,shelterTask} from '../src/data/oasis/mountainShelterWork.js';
import {canonicalMountainShelterWorkCommand} from '../src/data/oasis/mountainShelterWorkCommands.js';
import {MountainShelterWorkers} from '../src/game/systems/MountainShelterWorkers.js';
export function exerciseMountainShelterWork(prior,{variant='sami-quiet',order='cloth-first'}={}){
 const state=structuredClone(prior),earlier=structuredClone(prior.oasisJourney),originalOpening=structuredClone(prior.opening),originalTime=structuredClone(prior.time);
 state.oasisJourney.mountainShelter={requestVariant:variant,requestsHeard:[],materialsExplained:false,quietCheckExplained:false,dryCheckExplained:false,correctionExplained:false,oldAssignmentRetained:false,promiseExplained:false,reported:false,work:freshMountainShelterWork()};
 state.time={...state.time,isPaused:false};let halted=false,restores=0,workers,events=[],snapshots=[];const seen=new Set();
 const story=()=>state.oasisJourney.mountainShelter,work=()=>story().work;
 const approach=target=>{for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const p={map:target.map,x:target.x+dx,y:target.y+dy,dir:'up'};if(!shelterBlocked(p.map,p.x,p.y)&&!Object.values(work().actors).some(a=>shelterAt(a,p))){state.opening.map=p.map;state.opening.position={x:p.x,y:p.y,dir:p.dir};return;}}throw new Error('No source player approach.');};
 const park=()=>{state.opening.map='sheltercourt';state.opening.position={x:80,y:40,dir:'up'};};
 const restore=()=>{story().work=validateMountainShelterWork(JSON.parse(JSON.stringify(work())));restores++;createWorkers();};
 const snap=label=>{if(seen.has(label))return;seen.add(label);snapshots.push({label,work:structuredClone(work()),ledger:shelterLedger(work())});};
 const command=(e,physical={})=>{const canonical=canonicalMountainShelterWorkCommand(state,e,false,physical);if(!canonical)return false;const result=applyMountainShelterWorkEvent(work(),canonical);if(result){events.push(canonical);validateMountainShelterWork(work());snap(work().phase);for(const role of ['cloth','carpentry']){const a=work().actors[role],t=shelterTask(role,work());snap(role+':'+a.task+':'+(a.started?'working':'walking')+':'+a.map);const l=shelterLedger(work());for(const output of role==='cloth'?['curtain','cover']:['bench','shelf'])if(l[output]==='carried')snap(output+'-'+a.dir);if(t?.duration&&a.started)snap(t.id+'-working');}}return result;};
 const createWorkers=()=>{workers=new MountainShelterWorkers(()=>state,()=>null,command,()=>halted);};createWorkers();snap('before-requests');
 const coordinator={map:'sheltercourt',x:49,y:29},keeper={map:'shelterstore',x:15,y:15};approach(coordinator);assert.equal(command({type:'record-requests'}),false);
 story().requestsHeard=['sami'];assert.equal(command({type:'record-requests'}),false);story().requestsHeard.push('rana');assert(command({type:'record-requests',variant:variant==='sami-quiet'?'rana-quiet':'sami-quiet'}));assert.equal(work().variant,variant);restore();
 assert.equal(command({type:'reserve-supplies'}),false);approach(keeper);assert.equal(command({type:'reserve-supplies'}),false);story().materialsExplained=true;assert(command({type:'reserve-supplies'}));assert.equal(command({type:'reserve-supplies'}),false);restore();
 for(const type of ['correct-assignments','keep-promise','report-work'])assert.equal(command({type}),false);
 const roles=order==='cloth-first'?['cloth','carpentry']:['carpentry','cloth'];for(const role of roles){approach(work().actors[role]);assert(command({type:'start-job',role}));assert.equal(command({type:'start-job',role}),false);park();workers.tick(50);}
 const held=JSON.stringify(work());halted=true;for(let i=0;i<50;i++)workers.tick(50);assert.equal(JSON.stringify(work()),held);halted=false;state.time.isPaused=true;for(let i=0;i<50;i++)workers.tick(50);assert.equal(JSON.stringify(work()),held);state.time.isPaused=false;
 park();let previous='',ticks=0;for(;ticks<30000&&work().phase==='working';ticks++){
  workers.tick(50);const key=JSON.stringify(Object.values(work().actors).map(a=>[a.task,a.started,a.map]));if(key!==previous){previous=key;restore();}
 }
 assert.equal(work().phase,'await-checks','Finite work completes: '+JSON.stringify(work()));
 assert.deepEqual(Object.fromEntries(['clothStock','patchStock','boardStock','fastenerStock','curtain','cover','bench','shelf','sewingTools','carpentryTools','quietPrepared','dryPrepared'].map(k=>[k,shelterLedger(work())[k]])),{clothStock:1,patchStock:1,boardStock:2,fastenerStock:2,curtain:'quiet-bay',cover:'dry-bay',bench:'quiet-bay',shelf:'dry-bay',sewingTools:'table',carpentryTools:'table',quietPrepared:true,dryPrepared:true});
 for(const place of order==='cloth-first'?['quiet','dry']:['dry','quiet']){
  const map=place==='quiet'?'shelterlane':'sheltercovered',table=spaces[map].objects.find(o=>o.id==='shelter-'+(place==='quiet'?'lane':'covered')+'-test-table');approach({map,...table});assert.equal(command({type:'check-place',place}),false);story()[place+'CheckExplained']=true;assert(command({type:'check-place',place}));assert.equal(command({type:'check-place',place}),false);restore();
 }
 approach(keeper);assert.equal(command({type:'correct-assignments'}),false);story().correctionExplained=true;assert.equal(command({type:'correct-assignments'}),false);story().oldAssignmentRetained=true;assert(command({type:'correct-assignments'}));restore();
 approach(coordinator);assert.equal(command({type:'keep-promise'}),false);story().promiseExplained=true;assert(command({type:'keep-promise'}));restore();assert.equal(command({type:'report-work'}),false);story().reported=true;assert(command({type:'report-work'}));restore();
 const finished=JSON.stringify(work());for(let i=0;i<50;i++)workers.tick(50);assert.equal(JSON.stringify(work()),finished);assert.equal(command({type:'report-work'}),false);
 state.opening=originalOpening;if(Object.hasOwn(prior,'time'))state.time=originalTime;else delete state.time;const after={...state.oasisJourney};delete after.mountainShelter;assert.deepEqual(after,earlier);assert.deepEqual({...state,oasisJourney:after},prior);assert.deepEqual(prior.oasisJourney,earlier);
 return {state,events,snapshots,restores,ticks,sourceFixtures:'Request/material/check/correction/promise/report dialogue flags and adjacent player approaches are explicit source fixtures. Actual bounded controllers, measured grid movement, authored portals and work timers run. Work-leaf JSON restores do not prove root/public save registration, browser journeys or learner outcomes.'};
}
