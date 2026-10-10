import assert from 'node:assert/strict';
import {MountainHealerWorkers} from '../src/game/systems/MountainHealerWorkers.js';
import {MOUNTAIN_HEALER_SPACES as spaces,MOUNTAIN_HEALER_ACTORS as actors} from '../src/data/oasis/mountainHealerPlaces.js';
import {freshMountainHealerWork,validateMountainHealerWork,applyMountainHealerWorkEvent,healerAt,healerBlocked,healerPortals,HEALER_DYNAMIC_IDS} from '../src/data/oasis/mountainHealerWork.js';
import {canonicalMountainHealerWorkCommand,healerReserved} from '../src/data/oasis/mountainHealerWorkCommands.js';
export function exerciseMountainHealerWork(predecessor,{destination='inside',order='chair-first'}={}){
 assert(['inside','shade'].includes(destination));assert(['chair-first','message-first'].includes(order));
 let state=structuredClone(predecessor),controller,halted=false;const events=[],snapshots=[],restores=[],sourceFixtures='Request/account completion and saved player approaches are explicit source fixtures. Three workers use real measured NativeGridWalker movement. JSON work restores are not main-save/public-codec or browser learning evidence.';
 state.oasisJourney.mountainHealer={quietRequested:false,familyRequested:false,recipient:actors.relative.person,initialDestination:destination==='inside'?'shade':'inside',destination,requestRevised:false,planConfirmed:false,messageRelayed:false,helpConfirmed:false,reported:false,work:freshMountainHealerWork()};state.time={...state.time,isPaused:false};state.settings={...state.settings,reducedMotion:false};
 const story=()=>state.oasisJourney.mountainHealer,work=()=>story().work;
 const command=(e,physical={})=>{const canon=canonicalMountainHealerWorkCommand(state,e,false,physical);if(!canon)return null;const changed=applyMountainHealerWorkEvent(work(),canon);if(changed){events.push(canon);assert.deepEqual(validateMountainHealerWork(work()),work());}return changed;};
 const reset=()=>controller=new MountainHealerWorkers(()=>state,()=>null,command,()=>halted);
 const move=(map,x,y,dir='up')=>{assert(!healerBlocked(map,x,y));assert(!healerReserved({...state,opening:null},work(),{},{map,x,y}));state.opening.map=map;state.opening.position={x,y,dir};};
 const approach=p=>{for(const[dx,dy]of[[-1,0],[1,0],[0,1],[0,-1]]){const q={map:p.map,x:p.x+dx,y:p.y+dy};if(!healerBlocked(q.map,q.x,q.y)&&!healerReserved({...state,opening:null},work(),{},q)){move(q.map,q.x,q.y);return;}}throw new Error('No clear source approach.');};
 const save=label=>snapshots.push({label,work:structuredClone(work()),opening:{map:state.opening.map,position:{...state.opening.position}}});
 const restore=label=>{const before=structuredClone(work());state=JSON.parse(JSON.stringify(state));story().work=validateMountainHealerWork(work());reset();assert.deepEqual(work(),before);restores.push(label);};
 const quietPlayer=()=>move('healerherbgarden',9,30);
 const tickUntil=(predicate,label)=>{
  quietPlayer();let ticks=0;const seen=new Set();
  while(!predicate(work())&&ticks<6000){controller.tick(50);ticks++;assert.deepEqual(validateMountainHealerWork(work()),work());
   if(work().towel.carried){const label='carrying-'+work().actors.steward.dir;if(!seen.has(label)){seen.add(label);save(label);}}
   for(const[role,a]of Object.entries(work().actors)){const key=role+':'+a.phase+':'+a.map;if(ticks>2&&!seen.has(key)){seen.add(key);save('partial-'+key);restore(key);}}
  }
  assert(predicate(work()),'Actual source workers must finish '+label);return ticks;
 };
 reset();approach(work().actors.steward);assert.equal(command({type:'record-requests',destination}),null);
 story().quietRequested=true;story().familyRequested=true;move('healerherbgarden',9,30);assert.equal(command({type:'record-requests',map:'healerreception',x:11,y:13}),null,'Payload does not approach a person');approach(work().actors.steward);assert.equal(command({type:'record-requests',destination}),true);assert.equal(work().initialDestination,story().initialDestination);save('requests-recorded');restore('requests');
 const message=()=>{assert.equal(command({type:'deliver-message'}),null);story().messageRelayed=true;move('healerherbgarden',9,30);assert.equal(command({type:'deliver-message',recipient:'courtbadrvisitor',map:'healerfamilyhouse',x:11,y:12}),null);approach(work().actors.relative);assert.equal(command({type:'deliver-message',recipient:'courtbadrvisitor'}),true);save('message-delivered');restore('message');};
 if(order==='message-first'){message();tickUntil(s=>s.actors.relative.phase==='joined','family arrival before changed chair plan');assert.equal(work().towel.store,1);assert.equal(work().prepared,false);}
 story().requestRevised=true;const healer=spaces.healerreception.people.find(p=>p.id==='courtanwarhealer');approach({map:'healerreception',...healer});assert.equal(command({type:'revise-request',destination:story().initialDestination}),true);assert.equal(work().destination,destination);assert.notEqual(work().destination,work().initialDestination);save('changed-plan');restore('changed-plan');
 assert.equal(command({type:'confirm-plan'}),null);story().planConfirmed=true;approach(work().actors.steward);assert.equal(command({type:'confirm-plan'}),true);save('plan-confirmed');restore('plan');
 tickUntil(s=>s.towel.carried,'one finite towel collected');save('carrying');restore('carrying');
 const held=structuredClone(work());halted=true;for(let i=0;i<20;i++)controller.tick(50);assert.deepEqual(work(),held);halted=false;state.time.isPaused=true;for(let i=0;i<20;i++)controller.tick(50);assert.deepEqual(work(),held);state.time.isPaused=false;
 tickUntil(s=>s.prepared&&s.actors.steward.phase==='home'&&s.actors.visitor.phase==='settled','requested waiting place and steward return');assert.equal(work().towel.store,0);assert.equal(work().towel.carried,false);assert.equal(work().towel.placed,destination);save('prepared-and-arrived');restore('arrived');
 if(order==='chair-first'){assert.equal(work().actors.relative.phase,'waiting-message');assert.equal(work().phase,'helping');message();tickUntil(s=>s.phase==='await-confirmation','family arrival after waiting place');}
 assert.equal(work().phase,'await-confirmation');assert.equal(command({type:'confirm-help'}),null);story().helpConfirmed=true;move('healerherbgarden',9,30);assert.equal(command({type:'confirm-help'}),null);approach(work().actors.visitor);assert.equal(command({type:'confirm-help'}),true);save('accepted-help');restore('accepted');
 story().reported=true;assert.equal(command({type:'report-help'}),null);approach(work().actors.steward);assert.equal(command({type:'report-help'}),true);save('reported');restore('reported');
 const done=structuredClone(work());for(const type of ['record-requests','revise-request','confirm-plan','deliver-message','confirm-help','report-help','worker-arrived'])assert.equal(command({type,destination,role:'steward'}),null);assert.deepEqual(work(),done);
 for(const[k,v]of Object.entries(predecessor.oasisJourney))if(k!=='mountainHealer')assert.deepEqual(state.oasisJourney[k],v,'Earlier journey '+k);
 for(const[k,v]of Object.entries(predecessor.opening))if(!['map','position'].includes(k))assert.deepEqual(state.opening[k],v,'Earlier opening '+k);
 assert.equal(events.filter(e=>e.type==='worker-arrived'&&e.role==='steward').length,3);assert(events.some(e=>e.type==='worker-warp'&&e.role==='relative'));assert.equal(new Set(events.filter(e=>e.type==='worker-step').map(e=>e.role)).size,3);
 return {state,events,snapshots,restores,destination,order,sourceFixtures,heldPanelAndPausedClockExact:true,oneTowelConserved:true,separateChangedRequestAndFamilyRecipient:true,noTreatmentOrLearningConsequence:true};
}
