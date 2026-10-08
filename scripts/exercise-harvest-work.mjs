// Actual controller/Redux exercise with explicit chapter, teaching, media-end and player-square fixtures.
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {createServer} from 'vite';
import {configureStore} from '@reduxjs/toolkit';
const proofPrefix=process.env.GOGO_HARVEST_PROOF_PREFIX||'/tmp/gogo-harvest-worker';
const hash=v=>createHash('sha256').update(v).digest('hex');
const server=await createServer({server:{middlewareMode:true,hmr:false,ws:false}});
try{
 const load=p=>server.ssrLoadModule('/src/'+p);
 const {default:openingReducer}=await load('store/slices/openingSlice.js');
 const {default:journeyReducer,harvestCommand}=await load('store/slices/oasisJourneySlice.js');
 const {default:timeReducer,tickTime,setPaused}=await load('store/slices/timeSlice.js');
 const {freshOpeningLearning}=await load('data/opening/learning.js');
 const {freshOasisJourney,validateOasisJourney}=await load('data/oasis/journey.js');
 const {freshHarvest,validateHarvest,harvestTurn,harvestConversation,harvestLine,FARM_HARVEST_INSPECTIONS,FARM_HARVEST_TALK_WORDS,FARM_HARVEST_READING,harvestStock,harvestCargo}=await load('data/oasis/harvest.js');
 const {harvestWorkerAt,harvestWorkerPositions}=await load('data/oasis/harvestWork.js');
 const {HarvestWorkers}=await load('game/systems/HarvestWorkers.js');
 const {NativeGridWalker}=await load('game/systems/NativeGridWalker.js');
 const {getOpeningMap,openingBlocked}=await load('data/opening/placements.js');
 const opening=freshOpeningLearning();opening.facts.farmWorkshopsPassed=true;opening.words=Object.fromEntries([...new Set([...FARM_HARVEST_TALK_WORDS,...FARM_HARVEST_READING.flatMap(r=>r.words)])].map(id=>[id,{taughtAt:1}]));
 const oasisJourney=freshOasisJourney();oasisJourney.harvest=freshHarvest();oasisJourney.campaign.met=['desert_marketplace'];oasisJourney.campaign.pages=['desert_marketplace'];
 const make=s=>configureStore({reducer:{opening:openingReducer,oasisJourney:journeyReducer,time:timeReducer},preloadedState:structuredClone(s)});
 let store=make({opening,oasisJourney,time:{totalGameMinutes:360,isPaused:false,speedMultiplier:1}});
 const state=()=>store.getState(),work=()=>state().oasisJourney.harvest,call=e=>store.dispatch(harvestCommand(e));
 const prior=Object.fromEntries(Object.entries(oasisJourney).filter(([k])=>k!=='harvest')),words=structuredClone(opening.words),facts=structuredClone(opening.facts),places=[],walks=[],captures=[],production=[];
 const at=(map,p)=>{const s=structuredClone(state());s.opening.map=map;s.opening.position=p;store=make(s);places.push({map,position:p});};
 const near=(map,predicate)=>{
  const region=getOpeningMap(map,{},null,undefined,state().oasisJourney),target=[...region.interactions,...region.people].find(predicate);assert(target);const b=target.bounds||{x:target.x,y:target.y,width:1,height:1},options=[];
  for(let x=b.x;x<b.x+b.width;x++)options.push({x,y:b.y-1,dir:'down'},{x,y:b.y+b.height,dir:'up'});for(let y=b.y;y<b.y+b.height;y++)options.push({x:b.x-1,y,dir:'right'},{x:b.x+b.width,y,dir:'left'});
  const p=options.find(p=>!openingBlocked(region,p.x,p.y));assert(p);at(map,p);
 };
 const refused=e=>{const before=structuredClone(state());call(e);assert.deepEqual(state(),before);};
 const capture=(id,map,preferred)=>{
  const harvest=structuredClone(work());Object.assign(harvest,{attempts:[],practised:[],repetitions:0});validateHarvest(harvest);
  const region=getOpeningMap(map,{},null,undefined,{harvest}),options=preferred?[preferred,...[[2,0],[-2,0],[0,2],[0,-2],[2,2],[-2,2],[2,-2],[-2,-2]].map(([dx,dy])=>({...preferred,x:preferred.x+dx,y:preferred.y+dy}))]:[region.start],player=options.find(p=>!openingBlocked(region,p.x,p.y)&&!region.interactions.some(t=>t.warp&&t.x===p.x&&t.y===p.y));assert(player,'No clear still arrival for '+id);
  captures.push(['farm-harvest-'+id,{map,player,journey:{harvest},evidence:'canonical saved square from the actual Harvest controller exercise; chapter/language/media/player fixtures explicit'}]);
 };
 const createWorkers=()=>new HarvestWorkers(state,()=>({map:state().opening.map,walker:new NativeGridWalker(state().opening.position,()=>false)}),call);
 const walk=(id,station,restore=false,observe=()=>{})=>{
  let c=createWorkers(),reloaded=false;const trace=[];
  for(let tick=0;tick<1800&&!harvestWorkerAt(work(),id,station);tick++){
   c.tick(50);assert.deepEqual(validateHarvest(work()),work());const current={...harvestWorkerPositions(work())[id]};trace.push(current);observe(current);
   const occupied=new Set();for(const[other,walker]of c.walkers){const p=harvestWorkerPositions(work())[other],points=[p,c.maps.get(other)===p.map?walker.motion?.to:null].filter(Boolean),own=new Set(points.map(q=>p.map+':'+q.x+','+q.y));
    for(const key of own){assert.equal(occupied.has(key),false);occupied.add(key);}for(const q of points){assert.equal(openingBlocked(getOpeningMap(p.map),q.x,q.y,false),false);assert.equal(c.occupied(p.map,q.x,q.y),true);assert.equal(state().opening.map===p.map&&state().opening.position.x===q.x&&state().opening.position.y===q.y,false);}
   }
   if(restore&&tick===30){store=make(JSON.parse(JSON.stringify(state())));c=createWorkers();reloaded=true;}
  }
  assert.equal(harvestWorkerAt(work(),id,station),true);if(restore)assert(reloaded);assert.deepEqual(validateOasisJourney(state().oasisJourney),state().oasisJourney);
  walks.push({role:id,station,ticks:trace.length,frameMs:50,midWalkJsonRestore:reloaded,visitedMaps:[...new Set(trace.map(p=>p.map))],first:trace[0]||harvestWorkerPositions(work())[id],last:trace.at(-1)||harvestWorkerPositions(work())[id],traceSha256:hash(JSON.stringify(trace)),collisionAndReservedSquareChecks:true});
  return c;
 };
 let nonce=0;const talk=()=>{
  const conversation=harvestConversation(work());near(conversation.map,t=>t.role===conversation.role);
  for(let turn=0;turn<conversation.turns.length;turn++){
   const t=harvestTurn(work());call({type:'hear',id:conversation.id,turn});
   if(!t.familiarWrite){t.choices.forEach(id=>call({type:'model',id}));if(t.repeat)call({type:'replay'});}
   if(turn===0)call({type:'answer',id:conversation.id,turn,selected:t.choices.find(id=>id!==t.answer),mode:'selected',token:'harvest-work:'+ ++nonce,at:1});
   call({type:'answer',id:conversation.id,turn,selected:t.answer,text:t.familiarWrite?harvestLine(t.answer).ar:undefined,mode:t.familiarWrite?'written':'selected',token:'harvest-work:'+ ++nonce,at:1});
  }
 };
 at('harvestgreen',{x:39,y:24,dir:'down'});call({type:'start'});
 for(const i of FARM_HARVEST_INSPECTIONS){near(i.map,t=>t.inspection===i.id);call({type:'inspect',id:i.id});}assert.equal(work().phase,'plan-talk');talk();
 for(const[id,task]of [['grower','gather'],['carrier','carry'],['cook','prepare']])call({type:'assign',id,task});assert.equal(work().phase,'field-work');
 near('harvestfieldroute',t=>t.activity==='harvest-source');refused({type:'gather',role:'grower',item:'harvest-produce',quantity:3});walk('grower','site');capture('grower-at-ready-stock','harvestfieldroute');call({type:'gather',role:'grower',item:'harvest-produce',quantity:3});assert.equal(work().phase,'field-ready');
 walk('carrier','site');near('harvestfieldroute',t=>t.role==='carrier');call({type:'begin-carrier'});talk();assert.equal(work().phase,'barn-collect');
 near('harvestfieldroute',t=>t.activity==='harvest-collect');call({type:'collect-barn',role:'carrier',item:'harvest-produce',quantity:3});assert.equal(harvestCargo(work()).quantity,3);store=make(JSON.parse(JSON.stringify(state())));
 near('harvestbarn',t=>t.activity==='harvest-barn');refused({type:'place-barn',role:'carrier',item:'harvest-produce',quantity:3});let capturedBarn=false;
 walk('carrier','barn',true,p=>{if(!capturedBarn&&p.map==='harvestgreen'&&p.x===60){capture('carrier-to-barn-saved-square',p.map,{x:62,y:p.y+2,dir:'left'});capturedBarn=true;}});assert(capturedBarn);capture('carrier-at-barn','harvestbarn');
 call({type:'place-barn',role:'carrier',item:'harvest-produce',quantity:3});refused({type:'place-barn',role:'carrier',item:'harvest-produce',quantity:3});refused({type:'allocate',meal:3,reserve:0});call({type:'allocate',meal:2,reserve:1});assert.equal(harvestStock(work()).barnReserve,1);
 near('harvestkitchen',t=>t.activity==='harvest-preparation');walk('cook','site');talk();assert.equal(work().phase,'kitchen-collect');near('harvestbarn',t=>t.activity==='harvest-meal-pickup');walk('carrier','meal');call({type:'collect-meal',role:'carrier',item:'harvest-produce',quantity:2});store=make(JSON.parse(JSON.stringify(state())));assert.equal(harvestCargo(work()).quantity,2);
 near('harvestkitchen',t=>t.activity==='harvest-preparation');refused({type:'place-meal',role:'carrier',item:'harvest-produce',quantity:2});let capturedKitchen=false;
 walk('carrier','kitchen',true,p=>{if(!capturedKitchen&&p.map==='harvestgreen'&&p.x===30){capture('carrier-to-kitchen-saved-square',p.map,{x:32,y:p.y+2,dir:'right'});capturedKitchen=true;}});assert(capturedKitchen);capture('carrier-at-kitchen','harvestkitchen');
 call({type:'place-meal',role:'carrier',item:'harvest-produce',quantity:2,minute:9999});assert.equal(work().preparationMinute,360);let c=createWorkers();store.dispatch(setPaused(true));const paused=structuredClone(state());for(let i=0;i<20;i++){store.dispatch(tickTime(1));c.tick(50);}assert.deepEqual(state(),paused);store.dispatch(setPaused(false));
 for(let beat=1;beat<=2;beat++){c.tick(50);assert.equal(work().prepareProgress,beat-1);store.dispatch(tickTime(1));c.tick(50);assert.equal(work().prepareProgress,beat);production.push({beat,minute:state().time.totalGameMinutes});if(beat===1){store=make(JSON.parse(JSON.stringify(state())));c=createWorkers();}}
 near('harvestkitchen',t=>t.activity==='harvest-serving');refused({type:'serve',role:'cook',item:'harvest-produce',quantity:2});walk('cook','serving');capture('cook-at-serving-table','harvestkitchen');call({type:'serve',role:'cook',item:'harvest-produce',quantity:2});call({type:'check',condition:'two-shared-one-reserved'});at('harvestgreen',{x:39,y:24,dir:'down'});call({type:'report'});assert(work().reported);
 walk('carrier','home');walk('cook','home');
 for(const id of ['grower','carrier','cook','coordinator']){const p=harvestWorkerPositions(work())[id];near(p.map,t=>t.role===id);call({type:'return',id});}
 near('seedlibrary',t=>t.activity==='harvest-reading');for(const r of FARM_HARVEST_READING){r.models.forEach(line=>call({type:'reading-model',id:r.id,line}));call({type:'reading',id:r.id,selected:r.answer});}assert.equal(work().readings.length,4);
 near('seedlibrary',t=>t.activity==='harvest-personal');call({type:'personal',id:'gather'});call({type:'personal',id:'prepare'});near('camproad',t=>t.activity==='harvest-discover');call({type:'discover'});
 assert.equal(work().attempts.filter(a=>a.correct).length,17);assert.equal(work().attempts.filter(a=>!a.correct).length,3);assert.equal(work().attempts.filter(a=>a.mode==='written'&&!a.supported).length,2);assert.equal(work().repetitions,2);assert.equal(work().returns.length,4);assert(work().discovery);assert.equal(work().personal,'prepare');assert.equal(harvestCargo(work()),null);assert.deepEqual(state().opening.words,words);assert.deepEqual(state().opening.facts,{...facts,harvestReady:true});for(const[k,v]of Object.entries(prior))assert.deepEqual(state().oasisJourney[k],v);
 const proof={scope:'Actual controller and canonical Redux work with source-level chapter/page, candidate taught-word, completed-model, player-square and minute fixtures; no Firefox journey, lessons, real media ends or learning outcome',walks,production,playerPositionFixtures:places,correctReplies:17,recoverableWrongReplies:3,familiarWritesBeforeCurrentHelp:2,repetitions:2,partialCarrierJsonRestores:2,partialPreparationJsonRestore:true,timePausedHoldsWork:true,stock:harvestStock(work()),cargo:harvestCargo(work()),finalWorkers:work().workers,returns:work().returns,earlierJourneysWordsFactsUnchanged:true,newHarvestReadyRecorded:true,releaseReady:false};
 await fs.writeFile(proofPrefix+'-exercise.json',JSON.stringify(proof,null,2)+'\n');
 await fs.writeFile(proofPrefix+'-still-recipes.json',JSON.stringify(Object.fromEntries(captures),null,2)+'\n');
 console.log(JSON.stringify({walks:walks.length,productionBeats:production.length,correctReplies:17,clearFamiliarWrites:2,savedSquareStills:captures.length,stock:proof.stock}));
}finally{await server.close();}
