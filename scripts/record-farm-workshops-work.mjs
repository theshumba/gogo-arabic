// Actual controller simulation and canonical Redux handoffs, with explicit chapter/language/player fixtures.
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {createServer} from 'vite';
import {configureStore} from '@reduxjs/toolkit';
const target='docs/complete-game/farm-workshops-work-evidence.json';
try{await fs.access(target);throw new Error('Preserve the historical Workshop work proof.');}catch(e){if(e.code!=='ENOENT')throw e;}
const hash=v=>createHash('sha256').update(v).digest('hex');
const server=await createServer({server:{middlewareMode:true,hmr:false,ws:false}});
try{
 const load=p=>server.ssrLoadModule('/src/'+p);
 const {default:openingReducer}=await load('store/slices/openingSlice.js');
 const {default:journeyReducer,farmWorkshopsCommand}=await load('store/slices/oasisJourneySlice.js');
 const {default:timeReducer,tickTime,setPaused}=await load('store/slices/timeSlice.js');
 const {freshOpeningLearning}=await load('data/opening/learning.js');
 const {freshOasisJourney,validateOasisJourney}=await load('data/oasis/journey.js');
 const {freshFarmWorkshops,farmWorkshopsTurn,FARM_WORKSHOPS_INSPECTIONS,FARM_WORKSHOPS_CASES,FARM_WORKSHOPS_LINES,farmWorkshopsStock,farmWorkshopsCargo}=await load('data/oasis/farmWorkshops.js');
 const {FARM_WORKSHOPS_DISTRICT}=await load('data/oasis/farmWorkshopsCurriculum.js');
 const {farmWorkshopsMakerAt}=await load('data/oasis/farmWorkshopsWork.js');
 const {FarmWorkshopsWorkers}=await load('game/systems/FarmWorkshopsWorkers.js');
 const {NativeGridWalker}=await load('game/systems/NativeGridWalker.js');
 const {getOpeningMap,openingBlocked}=await load('data/opening/placements.js');
 const opening=freshOpeningLearning();opening.facts.animalCarePassed=true;opening.words=Object.fromEntries(FARM_WORKSHOPS_DISTRICT.words.map(id=>[id,{taughtAt:1}]));
 const oasisJourney=freshOasisJourney();oasisJourney.campaign.met=['desert_marketplace'];oasisJourney.campaign.pages=['desert_marketplace'];oasisJourney.farmWorkshops=freshFarmWorkshops();
 const make=s=>configureStore({reducer:{opening:openingReducer,oasisJourney:journeyReducer,time:timeReducer},preloadedState:structuredClone(s)});
 let store=make({opening,oasisJourney,time:{totalGameMinutes:360,isPaused:false,speedMultiplier:1}});
 const state=()=>store.getState(),work=()=>state().oasisJourney.farmWorkshops,call=e=>store.dispatch(farmWorkshopsCommand(e));
 const prior=Object.fromEntries(Object.entries(oasisJourney).filter(([k])=>k!=='farmWorkshops')),words=structuredClone(opening.words),facts=structuredClone(opening.facts);
 const places=[];
 const near=(map,predicate)=>{
  const region=getOpeningMap(map,{},null,undefined,state().oasisJourney),target=[...region.interactions,...region.people].find(predicate);assert(target);
  const b=target.bounds||{x:target.x,y:target.y,width:1,height:1},options=[];
  for(let x=b.x;x<b.x+b.width;x++)options.push({x,y:b.y-1,dir:'down'},{x,y:b.y+b.height,dir:'up'});
  for(let y=b.y;y<b.y+b.height;y++)options.push({x:b.x-1,y,dir:'right'},{x:b.x+b.width,y,dir:'left'});
  const p=options.find(p=>!openingBlocked(region,p.x,p.y));assert(p);
  const s=structuredClone(state());s.opening.map=map;s.opening.position=p;store=make(s);places.push({map,target:target.id,position:p});
 };
 const refused=e=>{const before=structuredClone(state());call(e);assert.deepEqual(state(),before);};
 const createWorkers=()=>new FarmWorkshopsWorkers(state,()=>({map:state().opening.map,walker:new NativeGridWalker(state().opening.position,()=>false)}),call);
 const walks=[];
 const walk=(id,station,restore=false)=>{
  let w=createWorkers(),reloaded=false;const trace=[];
  for(let tick=0;tick<200&&!farmWorkshopsMakerAt(work(),id,station);tick++){
   w.tick(50);assert.deepEqual(validateOasisJourney(state().oasisJourney),state().oasisJourney);trace.push({...work().makers[id]});
   const occupied=new Set();for(const [other,walker]of w.walkers){const map=work().makers[other].map;const own=new Map([walker.position,walker.motion?.to].filter(Boolean).map(p=>[map+':'+p.x+','+p.y,p]));
    for(const [key,p]of own){assert.equal(occupied.has(key),false);occupied.add(key);assert.equal(openingBlocked(getOpeningMap(map),p.x,p.y,false),false);assert.equal(w.occupied(map,p.x,p.y),true);assert.equal(state().opening.map===map&&state().opening.position.x===p.x&&state().opening.position.y===p.y,false);}
   }
   if(restore&&tick===8){store=make(JSON.parse(JSON.stringify(state())));w=createWorkers();reloaded=true;}
  }
  assert.equal(farmWorkshopsMakerAt(work(),id,station),true);walks.push({maker:id,station,ticks:trace.length,simulatedFrameMs:50,midWalkJsonRestore:reloaded,first:trace[0],last:trace.at(-1),traceSha256:hash(JSON.stringify(trace)),collisionAndReservationChecks:true});return w;
 };
 near('workshopcourt',t=>t.activity==='farm-workshops-plan');call({type:'start'});
 for(const i of FARM_WORKSHOPS_INSPECTIONS){near(i.map,t=>t.inspection===i.id);call({type:'inspect',id:i.id});}assert.equal(work().phase,'talking');
 let nonce=0;const production=[];
 for(const c of FARM_WORKSHOPS_CASES){
  near('workshopcourt',t=>t.activity==='farm-workshops-plan');
  for(let turn=0;turn<7;turn++){
   const t=farmWorkshopsTurn(work());call({type:'hear',id:c.id,turn});t.choices.forEach(id=>call({type:'model',id}));if(t.repeat)call({type:'replay'});
   if(turn===0)call({type:'answer',id:c.id,turn,selected:t.choices.find(id=>id!==t.answer),mode:'selected',token:'work-proof:'+ ++nonce,at:1});
   call({type:'answer',id:c.id,turn,selected:t.answer,text:turn===6?FARM_WORKSHOPS_LINES[t.answer].ar:undefined,mode:turn===6?'written':'selected',token:'work-proof:'+ ++nonce,at:1});
  }
  assert.equal(work().phase,'reserving');near(c.source,t=>t.activity==='farm-workshops-source'&&t.case===c.id);
  const input={id:c.id,input:c.input,quantity:c.quantity};refused({type:'reserve',...input,quantity:99});call({type:'reserve',...input});call({type:'collect-input',...input});assert.equal(farmWorkshopsCargo(work()).item,c.input);
  near(c.site,t=>t.activity==='farm-workshops-station'&&t.case===c.id);refused({type:'place-input',...input});walk(c.id,'site',true);call({type:'place-input',...input,minute:9999});assert.equal(work().productionMinute[c.id],state().time.totalGameMinutes);
  let w=createWorkers();store.dispatch(setPaused(true));const held=structuredClone(state());for(let i=0;i<50;i++){store.dispatch(tickTime(1));w.tick(50);}assert.deepEqual(state(),held);store.dispatch(setPaused(false));
  for(let beat=1;beat<=3;beat++){
   w.tick(50);assert.equal(work().progress[c.id],beat-1);store.dispatch(tickTime(1));w.tick(50);assert.equal(work().progress[c.id],beat);production.push({id:c.id,beat,minute:state().time.totalGameMinutes});
   if(beat===1){store=make(JSON.parse(JSON.stringify(state())));w=createWorkers();}
  }
  const output={id:c.id,output:c.output,quantity:1};call({type:'collect-output',...output});store=make(JSON.parse(JSON.stringify(state())));assert.equal(farmWorkshopsCargo(work()).item,c.output);refused({type:'collect-output',...output});
  near(c.id==='mill'?'workshopseedstore':'workshopcourt',t=>t.activity==='farm-workshops-deliver');refused({type:'deliver',...output,map:c.destination});
  near(c.destination,t=>t.activity==='farm-workshops-deliver'&&t.case===c.id);call({type:'deliver',...output});refused({type:'deliver',...output});assert.equal(farmWorkshopsCargo(work()),null);
  near('workshopcourt',t=>t.activity==='farm-workshops-plan');call({type:'report',id:c.id});walk(c.id,'home');
 }
 assert.equal(work().reported,true);assert.equal(work().attempts.filter(a=>a.correct).length,14);assert.equal(work().attempts.filter(a=>!a.correct).length,2);assert.equal(work().repetitions,2);
 assert.deepEqual(state().opening.words,words);assert.deepEqual(state().opening.facts,facts);for(const [k,v]of Object.entries(prior))assert.deepEqual(state().oasisJourney[k],v);
 const baseline=JSON.parse(await fs.readFile('/tmp/gogo-workshops-before-work.json','utf8')),changed=[];
 for(const [path,sha]of Object.entries(baseline))if(hash(await fs.readFile(path))!==sha)changed.push(path);
 // Old construction recipe state JSON may gain canonical fields, but its rendered pixels must be unchanged.
 assert.deepEqual(changed,[]);
 const recipes=JSON.parse(await fs.readFile('docs/stills-complete-opening/states.json','utf8')),newStills=[];
 for(const id of ['mill','joinery'])for(const pose of ['walking','at-bench']){const name='farm-workshops-'+id+'-maker-'+pose;assert(recipes[name]);newStills.push({path:'docs/stills-complete-opening/png/'+name+'-laptop.png',sha256:hash(await fs.readFile('docs/stills-complete-opening/png/'+name+'-laptop.png'))});}
 const tests=await fs.readFile('/tmp/gogo-workshops-work-tests-final2.log'),build=await fs.readFile('/tmp/gogo-workshops-work-build.log'),render=await fs.readFile('/tmp/gogo-workshops-work-stills.log');
 assert.match(tests.toString(),/Tests\s+172 passed/);assert.match(tests.toString(),/Test Files\s+12 passed/);assert.match(render.toString(),/Rendered 803 opening stills/);
 const stamp=build.toString().match(/precache: (\d+) files, build ([a-f0-9]+)/);assert(stamp);
 const paths=['src/data/oasis/farmWorkshops.js','src/data/oasis/farmWorkshopsPlaces.js','src/data/oasis/farmWorkshopsWork.js','src/data/oasis/farmWorkshopsCommands.js','src/data/opening/placements.js','src/game/systems/FarmWorkshopsWorkers.js','src/game/scenes/OpeningScene.js','src/store/slices/oasisJourneySlice.js','src/data/__tests__/farmWorkshopsCommands.test.js','src/game/scenes/__tests__/OpeningScene.workshops.test.js','scripts/build-opening.mjs','scripts/record-farm-workshops-work.mjs'];
 const sourceSha256={};for(const p of paths)sourceSha256[p]=hash(await fs.readFile(p));
 const proof={scope:'Automated actual saved Workshop makers, canonical physical handoffs, native rendering method checks and shared clock, not a Firefox/player learning journey',parentCheckpoint:execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),sourceSha256,fixtures:'Animal-care pass and third page, candidate taught words, controlled completed-model/hear/replay dispatch, physical player-position fixtures and reducer minute ticks. No actual lessons/audio ends/browser input.',playerPositionFixtures:places,walks,production,finalMakerPositions:work().makers,finalStock:Object.fromEntries(FARM_WORKSHOPS_CASES.map(c=>[c.id,farmWorkshopsStock(work(),c.id)])),canonicalDelivered:work().delivered,canonicalReports:work().reports,correctReplies:14,recoverableWrongReplies:2,familiarWrittenReplies:2,actualRepetitionDispatches:2,earlierJourneysAndLearningUnchanged:true,prior799StillAndAllArtAudioBytesUnchanged:true,newSavedPositionStills:newStills,checks:{passed:172,files:12,handle:66341,exitCode:0,logSha256:hash(tests)},build:{id:stamp[2],precacheFiles:Number(stamp[1]),logSha256:hash(build)},render:{count:803,startedAfterBuildTerminal:true,logSha256:hash(render)},newWordsRegistered:false,newVoicesGenerated:false,publicBrowserProof:false,normalBrowserProfiles:'not run',playerPanelsAndNormalRoad:'next',humanReview:'pending',fullRegression:'not run',releaseReady:false};
 await fs.writeFile(target,JSON.stringify(proof,null,2)+'\n');console.log(JSON.stringify({walks:walks.length,productionBeats:production.length,checks:172,build:stamp[2],stills:803}));
}finally{await server.close();}
