import assert from 'node:assert/strict';
import {BedouinStarsGuide} from '../src/game/systems/BedouinStarsGuide.js';
import {freshBedouinStarsWork,validateBedouinStarsWork,applyBedouinStarsWorkEvent,starsCurrentStop,starsSame,starsTerrainBlocked} from '../src/data/oasis/bedouinStarsWork.js';
import {canonicalBedouinStarsWorkCommand} from '../src/data/oasis/bedouinStarsWorkCommands.js';
import {BEDOUIN_STARS_GUIDE as guide,BEDOUIN_STARS_STOPS as stops} from '../src/data/oasis/bedouinStarsPlaces.js';
export function exerciseStarsWork(predecessor,route='outward'){
 let state=structuredClone(predecessor),controller;const events=[],snapshots=[],restores=[];
 state.oasisJourney.campStars={route,agreed:true,briefed:false,stopReplies:[],compared:false,corrected:false,relayed:false,reported:false,work:freshBedouinStarsWork()};
 state.time={...state.time,isPaused:false};state.settings={...state.settings,reducedMotion:false};
 const story=()=>state.oasisJourney.campStars,work=()=>story().work;
 const move=(map,x,y,dir='up')=>{assert(!starsTerrainBlocked(map,x,y));state.opening.map=map;state.opening.position={x,y,dir};};
 const command=(event,physical={})=>{const e=canonicalBedouinStarsWorkCommand(state,event,false,physical);if(!e)return null;const result=applyBedouinStarsWorkEvent(work(),e);if(result)events.push(e);return result;};
 const reset=()=>controller=new BedouinStarsGuide(()=>state,()=>null,command);
 const save=label=>snapshots.push({label,work:structuredClone(work()),opening:{map:state.opening.map,position:{...state.opening.position}}});
 const restore=()=>{const before=structuredClone(work());state=JSON.parse(JSON.stringify(state));state.oasisJourney.campStars.work=validateBedouinStarsWork(work());reset();assert.deepEqual(work(),before);restores.push(work().phase);};
 const tickUntil=phase=>{let ticks=0;while(work().phase!==phase&&ticks<5000){controller.tick(50);ticks++;assert.deepEqual(validateBedouinStarsWork(work()),work());const p=controller.physical().entityTargets[0];if(p)assert(!starsTerrainBlocked(p.map,p.x,p.y));if(ticks===50){save('partial-'+work().phase);restore();}}assert.equal(work().phase,phase);};
 move('watchground',32,29);reset();assert.equal(command({type:'start-guide',route:route==='outward'?'return':'outward'}),true);assert.equal(work().route,route);
 move('charttent',13,12);tickUntil('await-plan');save('meeting');assert.equal(command({type:'leave-watch'}),null);
 story().briefed=true;move('watchground',34,26);assert.equal(command({type:'leave-watch'}),true);move('guidetent',13,12);
 for(let n=0;n<3;n++){
  tickUntil('await-observation');const stop=starsCurrentStop(work()),p=stops[stop];assert(starsSame(work().guide,p));save(stop+'-arrival');
  const held=structuredClone(work());for(let i=0;i<30;i++)controller.tick(50);assert.deepEqual(work(),held);
  assert.equal(command({type:'observe-landmark',stop}),null);story().stopReplies.push(stop);
  assert.equal(command({type:'observe-landmark',stop,map:p.map,x:p.x-1,y:p.y}),null,'Payload cannot replace the actual distant player');
  move(p.map,p.x-1,p.y);assert.equal(command({type:'observe-landmark',stop:stop==='hill'?'slope':'hill'}),null);
  assert.equal(command({type:'observe-landmark',stop}),true);save(stop+'-confirmed');restore();move('guidetent',13,12);
 }
 assert.equal(work().phase,'await-comparison');assert.equal(work().reported,false);
 for(const[type,flag,map,x,y]of [['compare-observations','compared','observationshelter',13,11],['correct-route','corrected','charttent',13,11],['relay-route','relayed','travellerstop',28,23]]){
  assert.equal(command({type}),null);story()[flag]=true;assert.equal(command({type}),null);move(map,x,y);assert.equal(command({type}),true);save(flag);restore();move('guidetent',13,12);
 }
 tickUntil('await-report');assert(starsSame(work().guide,guide.report));assert.equal(work().reported,false);
 story().reported=true;assert.equal(command({type:'report-route'}),null);move('watchground',32,29);assert.equal(command({type:'report-route'}),true);save('reported');restore();
 const done=structuredClone(work());for(const type of ['start-guide','leave-watch','observe-landmark','compare-observations','correct-route','relay-route','report-route','guide-arrived'])assert.equal(command({type,stop:'hill'}),null);assert.deepEqual(work(),done);
 for(const[key,value]of Object.entries(predecessor.oasisJourney))if(key!=='campStars')assert.deepEqual(state.oasisJourney[key],value,key);
 assert.deepEqual(state.opening.words,predecessor.opening.words);assert.deepEqual(state.opening.trialHistory,predecessor.opening.trialHistory);assert.deepEqual(state.opening.facts,predecessor.opening.facts);
 return {state,events,snapshots,restores,route,sourceFixtures:'Agreement, brief, landmark reply, comparison, correction, relay and report flags are explicit authored fixtures. No audio, teaching, independent recall, trial, runtime registration or browser journey is inferred.'};
}
