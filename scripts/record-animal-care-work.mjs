import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {createServer} from 'vite';
import {configureStore} from '@reduxjs/toolkit';

const target='docs/complete-game/animal-care-work-evidence.json';
try{await fs.access(target);throw new Error('Preserve the existing historical worker proof.');}catch(e){if(e.code!=='ENOENT')throw e;}
const hash=data=>createHash('sha256').update(data).digest('hex');
const server=await createServer({server:{middlewareMode:true,hmr:false,ws:false}});
try{
 const load=p=>server.ssrLoadModule('/src/'+p);
 const {default:openingReducer}=await load('store/slices/openingSlice.js');
 const {default:journeyReducer,animalCareCommand}=await load('store/slices/oasisJourneySlice.js');
 const {freshOpeningLearning}=await load('data/opening/learning.js');
 const {freshOasisJourney,validateOasisJourney}=await load('data/oasis/journey.js');
 const {freshAnimalCare,applyAnimalCareEvent,animalCareTurn,ANIMAL_CARE_INSPECTIONS,ANIMAL_CARE_TALK_WORDS,ANIMAL_CARE_READING}=await load('data/oasis/animalCare.js');
 const {animalCareKeeperAt}=await load('data/oasis/animalCareWork.js');
 const {AnimalCareWorkers}=await load('game/systems/AnimalCareWorkers.js');
 const {NativeGridWalker}=await load('game/systems/NativeGridWalker.js');
 const {getOpeningMap,openingBlocked}=await load('data/opening/placements.js');
 const opening=freshOpeningLearning();opening.facts.orchardPassed=true;
 opening.words=Object.fromEntries([...new Set([...ANIMAL_CARE_TALK_WORDS,...ANIMAL_CARE_READING.flatMap(r=>r.words),'muslah'])].map(id=>[id,{taughtAt:1}]));
 const journey=freshOasisJourney();journey.campaign.met=['desert_marketplace'];journey.campaign.pages=['desert_marketplace'];journey.animalCare=freshAnimalCare();
 applyAnimalCareEvent(journey.animalCare,{type:'start'});for(const i of ANIMAL_CARE_INSPECTIONS)applyAnimalCareEvent(journey.animalCare,{type:'inspect',...i});
 const make=s=>configureStore({reducer:{opening:openingReducer,oasisJourney:journeyReducer},preloadedState:structuredClone(s)});
 let store=make({opening,oasisJourney:journey});
 const language=JSON.stringify(opening.words),facts=JSON.stringify(opening.facts),earlier=Object.fromEntries(Object.entries(journey).filter(([k])=>k!=='animalCare'));
 const place=(map,position)=>{const s=structuredClone(store.getState());s.opening.map=map;s.opening.position=position;store=make(s);};
 const call=e=>store.dispatch(animalCareCommand(e));
 let nonce=0;const agree=id=>{
  place('keepersyard',{x:34,y:23,dir:'up'});
  for(let turn=0;turn<7;turn++){
   const t=animalCareTurn(store.getState().oasisJourney.animalCare);call({type:'hear',id,turn});for(const id of t.choices)call({type:'model',id});if(t.repeat)call({type:'replay'});
   call({type:'answer',id,turn,selected:t.answer,mode:'selected',token:'worker-proof:'+ ++nonce,at:1});
  }
  assert.equal(store.getState().oasisJourney.animalCare.phase,'dispatch');
 };
 const walks=[];
 const walk=(id,station,restore=false)=>{
  let workers=new AnimalCareWorkers(()=>store.getState(),()=>({map:store.getState().opening.map,walker:new NativeGridWalker(store.getState().opening.position,()=>false)}),call),trace=[],reload=false;
  for(let tick=0;tick<2000&&!animalCareKeeperAt(store.getState().oasisJourney.animalCare,id,station);tick++){
   workers.tick(50);const s=store.getState();trace.push({...s.oasisJourney.animalCare.keepers[id]});assert.deepEqual(validateOasisJourney(s.oasisJourney),s.oasisJourney);
   const reserved=new Set();for(const [caseId,w]of workers.walkers){const map=workers.maps.get(caseId);for(const p of [w.position,w.motion?.to].filter(Boolean)){assert.equal(openingBlocked(getOpeningMap(map),p.x,p.y,false),false);const key=map+':'+p.x+','+p.y;assert.equal(reserved.has(key),false);reserved.add(key);assert.equal(map===s.opening.map&&p.x===s.opening.position.x&&p.y===s.opening.position.y,false);}}
   if(restore&&tick===100){store=make(JSON.parse(JSON.stringify(store.getState())));workers=new AnimalCareWorkers(()=>store.getState(),()=>({map:store.getState().opening.map,walker:new NativeGridWalker(store.getState().opening.position,()=>false)}),call);reload=true;}
  }
  assert.equal(animalCareKeeperAt(store.getState().oasisJourney.animalCare,id,station),true);
  const visits=trace.map(p=>p.map).filter((map,i,a)=>!i||map!==a[i-1]);
  walks.push({keeper:id,station,ticks:trace.length,simulatedFrameMs:50,visitedInOrder:visits,midRouteJsonRestore:reload,first:trace[0],last:trace.at(-1),traceSha256:hash(JSON.stringify(trace)),reservedAndFloorChecks:true});
 };
 agree('water');place('animalfeedstore',{x:11,y:10,dir:'right'});call({type:'collect',id:'water',supply:'water-jar'});assert.deepEqual(store.getState().oasisJourney.animalCare.collected,[]);walk('water','source');call({type:'collect',id:'water',supply:'water-jar'});
 assert.equal(getOpeningMap('animalfeedstore',{},null,undefined,store.getState().oasisJourney).sprites.filter(s=>s.carrierId).length,1);
 place('pastureroute',{x:32,y:24,dir:'up'});call({type:'work',id:'water',supply:'water-jar'});assert.deepEqual(store.getState().oasisJourney.animalCare.worked,[]);walk('water','site',true);call({type:'work',id:'water',supply:'water-jar'});call({type:'verify',id:'water',condition:'acWaterPresent'});place('keepersyard',{x:34,y:23,dir:'up'});call({type:'report',id:'water'});
 agree('gate');place('animalcareroom',{x:11,y:10,dir:'right'});call({type:'collect',id:'gate',supply:'repair-kit'});place('animalstable',{x:13,y:18,dir:'right'});walk('gate','site',true);call({type:'work',id:'gate',supply:'repair-kit'});place('animalstable',{x:10,y:17,dir:'up'});call({type:'verify',id:'gate',condition:'acDoorRepaired'});place('keepersyard',{x:34,y:23,dir:'up'});call({type:'report',id:'gate'});walk('gate','home');
 const result=store.getState();assert.equal(result.oasisJourney.animalCare.reported,true);assert.equal(JSON.stringify(result.opening.words),language);assert.equal(JSON.stringify(result.opening.facts),facts);for(const [k,v]of Object.entries(earlier))assert.deepEqual(result.oasisJourney[k],v);
 const tests=await fs.readFile('/tmp/gogo-animal-care-walking-tests.log'),build=await fs.readFile('/tmp/gogo-animal-care-walking-build.log');
 assert.match(tests.toString(),/Tests\s+138 passed/);assert.match(tests.toString(),/Test Files\s+10 passed/);
 const stamp=build.toString().match(/precache: (\d+) files, build ([a-f0-9]+)/);assert(stamp);
 const paths=['src/data/oasis/animalCare.js','src/data/oasis/animalCarePlaces.js','src/data/oasis/animalCareWork.js','src/data/oasis/animalCareCommands.js','src/data/oasis/nativePlaceTools.js','src/data/opening/placements.js','src/game/scenes/OpeningScene.js','src/game/systems/AnimalCareWorkers.js','src/store/slices/oasisJourneySlice.js','src/data/__tests__/animalCareCommands.test.js','scripts/build-opening.mjs'];
 const sourceHashes=Object.fromEntries(await Promise.all(paths.map(async p=>[p,hash(await fs.readFile(p))])));
 const proof={scope:'Automated saved native keeper walking and physical command boundary, not a Firefox/player journey or complete district',parentCheckpoint:execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),sourceHashes,fixtures:'Earlier Orchard pass and third page, draft taught words, controlled model/hear/replay dispatch and physical player-position fixtures; no actual lessons, audio ends or player browser input',walks,finalKeeperPositions:result.oasisJourney.animalCare.keepers,canonicalCollected:result.oasisJourney.animalCare.collected,canonicalWorked:result.oasisJourney.animalCare.worked,canonicalVerified:result.oasisJourney.animalCare.verified,canonicalReports:result.oasisJourney.animalCare.reports,earlierJourneysAndLearningUnchanged:true,checks:{tests:138,files:10,exitCode:0,logSha256:hash(tests)},rootBuild:{id:stamp[2],precacheFiles:Number(stamp[1]),exitCode:0,logSha256:hash(build)},controls:'Redux command boundary and OpeningScene workers connected; player panels, forward road, teaching/trial and demo tools remain pending',nativeWordsRegistered:false,newVoicesGenerated:false,publicBrowserProof:false,normalBrowserProfiles:'not run',humanReview:'pending',fullRegression:'not run',releaseReady:false};
 await fs.writeFile(target,JSON.stringify(proof,null,2)+'\n');console.log(JSON.stringify({walks:walks.length,checks:138,rootBuild:stamp[2]}));
}finally{await server.close();}
