import assert from 'node:assert/strict';
import {MountainArrivalTraveller} from '../src/game/systems/MountainArrivalTraveller.js';
import {MOUNTAIN_ARRIVAL_SPACES as spaces,MOUNTAIN_ARRIVAL_TRAVELLER as traveller} from '../src/data/oasis/mountainArrivalPlaces.js';
import {freshMountainArrivalWork,validateMountainArrivalWork,applyMountainArrivalWorkEvent,arrivalTerrainBlocked,arrivalAt,arrivalPortals,mountainArrivalRoute} from '../src/data/oasis/mountainArrivalWork.js';
import {canonicalMountainArrivalWorkCommand} from '../src/data/oasis/mountainArrivalWorkCommands.js';
export function exerciseMountainArrivalWork(predecessor,destination='shade'){
 let state=structuredClone(predecessor),controller;const events=[],snapshots=[],restores=[];
 state.oasisJourney.mountainArrival={destination,requested:true,clarified:false,confirmed:false,restConfirmed:false,accountReceived:false,reported:false,work:freshMountainArrivalWork()};
 state.time={...state.time,isPaused:false};state.settings={...state.settings,reducedMotion:false};
 const story=()=>state.oasisJourney.mountainArrival,work=()=>story().work;
 const move=(map,x,y,dir='up')=>{assert(!arrivalTerrainBlocked(map,x,y));assert(!spaces[map].people.some(n=>n.id!==traveller.person&&n.x===x&&n.y===y));assert(!arrivalAt({map,x,y},work().traveller));state.opening.map=map;state.opening.position={x,y,dir};};
 const command=(event,physical={})=>{const e=canonicalMountainArrivalWorkCommand(state,event,false,physical);if(!e)return null;const result=applyMountainArrivalWorkEvent(work(),e);if(result){events.push(e);assert.deepEqual(validateMountainArrivalWork(work()),work());}return result;};
 const reset=()=>controller=new MountainArrivalTraveller(()=>state,()=>null,command);
 const save=label=>snapshots.push({label,work:structuredClone(work()),opening:{map:state.opening.map,position:{...state.opening.position}}});
 const restore=()=>{const before=structuredClone(work());state=JSON.parse(JSON.stringify(state));story().work=validateMountainArrivalWork(work());reset();assert.deepEqual(work(),before);restores.push(work().phase);};
 const approach=()=>{const p=work().traveller;for(const[dx,dy]of[[-1,0],[1,0],[0,1],[0,-1]]){const q={map:p.map,x:p.x+dx,y:p.y+dy};if(!arrivalTerrainBlocked(q.map,q.x,q.y)&&!spaces[q.map].people.some(n=>n.id!==traveller.person&&n.x===q.x&&n.y===q.y)){move(q.map,q.x,q.y);return;}}throw new Error('No authored nearby approach.');};
 const follow=()=>{
  const p=work().traveller,goal=mountainArrivalRoute(work()),o=state.opening;
  if(o.map===p.map&&Math.abs(o.position.x-p.x)+Math.abs(o.position.y-p.y)<=4&&!arrivalAt({map:o.map,...o.position},goal))return;
  for(const[dx,dy]of[[0,2],[-2,0],[2,0],[0,-2],[0,3],[-3,0],[3,0],[0,-3]]){
   const q={map:p.map,x:p.x+dx,y:p.y+dy};
   if(!arrivalTerrainBlocked(q.map,q.x,q.y)&&!spaces[q.map].people.some(n=>n.id!==traveller.person&&n.x===q.x&&n.y===q.y)&&!arrivalAt(q,goal)&&!arrivalPortals(q.map).some(t=>arrivalAt(t,q))){move(q.map,q.x,q.y);return;}
  }
  throw new Error('No clear fixture player following bay.');
 };
 const tickUntil=phase=>{let ticks=0;const seen=new Set();while(work().phase!==phase&&ticks<6000){if(work().phase==='walking')follow();controller.tick(50);ticks++;assert.deepEqual(validateMountainArrivalWork(work()),work());const key=work().phase+':'+work().leg;if(!seen.has(key)&&ticks>12){seen.add(key);save('partial-'+key);restore();}}assert.equal(work().phase,phase,'Actual traveller must reach '+phase);};
 move('ridgesquare',34,29);reset();assert.equal(command({type:'start-request',destination:destination==='shade'?'inside':'shade'}),true);assert.equal(work().destination,destination);save('requested');restore();
 for(const[type,flag]of[['clarify-request','clarified'],['confirm-plan','confirmed']]){
  assert.equal(command({type}),null);story()[flag]=true;move('ridgeentry',28,28);assert.equal(command({type,map:'ridgesquare',x:34,y:29}),null,'Payload cannot move the player');approach();assert.equal(command({type}),true);save(flag);restore();
 }
 move('ridgeentry',28,28);const held=structuredClone(work());for(let i=0;i<20;i++)controller.tick(50);assert.deepEqual(work(),held,'Escort waits for the distant player');
 tickUntil('await-rest');save('rest-arrival');const resting=structuredClone(work());for(let i=0;i<30;i++)controller.tick(50);assert.deepEqual(work(),resting);
 for(const[type,flag]of[['confirm-rest','restConfirmed'],['receive-account','accountReceived']]){assert.equal(command({type}),null);story()[flag]=true;move('ridgeentry',28,28);assert.equal(command({type}),null);approach();assert.equal(command({type}),true);save(flag);restore();}
 move('ridgeentry',28,28);tickUntil('await-report');save('returned');assert.equal(work().reported,false);assert.equal(command({type:'report-arrival'}),null);
 story().reported=true;move('ridgeguidehouse',13,17);assert.equal(command({type:'report-arrival',map:'ridgeentry',x:29,y:28}),null);move('ridgeentry',29,28);assert.equal(command({type:'report-arrival'}),true);save('reported');restore();
 const done=structuredClone(work());for(const type of ['start-request','clarify-request','confirm-plan','confirm-rest','receive-account','report-arrival','traveller-arrived'])assert.equal(command({type,destination}),null);assert.deepEqual(work(),done);
 for(const[k,v]of Object.entries(predecessor.oasisJourney))if(k!=='mountainArrival')assert.deepEqual(state.oasisJourney[k],v,k);
 for(const[k,v]of Object.entries(predecessor.opening))if(!['map','position'].includes(k))assert.deepEqual(state.opening[k],v,k);
 return {state,events,snapshots,restores,destination,sourceFixtures:'Request/dialogue completion flags and actual saved player approaches/following positions are explicit source fixtures. Traveller movement uses the real measured native grid walker. No runtime registration, audio, teaching, learning, browser journey or human outcome is inferred.'};
}
