// Actual public codecs and root reducers, with source teaching/model-end/player-position fixtures.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
const mode=process.env.GOGO_HEARTH_CODEC_MODE;
if(!mode){
 const results=['normal','demo'].map(mode=>JSON.parse(execFileSync(process.execPath,[process.argv[1]],{env:{...process.env,GOGO_HEARTH_CODEC_MODE:mode},encoding:'utf8',maxBuffer:8000000})));
 const paths=['src/data/oasis/journey.js','src/store/slices/oasisJourneySlice.js','src/store/slices/openingSlice.js','src/store/slices/demoSlice.js','src/services/saveManager.js','src/store/demoGuard.js','scripts/verify-mountain-hearth-root.mjs'],sourceHashes=Object.fromEntries(paths.map(p=>[p,createHash('sha256').update(fs.readFileSync(p)).digest('hex')]));
 const result={results,sourceHashes,normalBrowserJourneys:0,publicBrowserJourneys:0,mainJourneySaveRegistered:true,runtimeRegistrationAssessed:true,fixtures:'Disposable in-memory storage and source teaching/model-end/player-position fixtures. Real root reducers and public save codec. No decoded clips or walked browser learning is inferred.',releaseReady:false};
 fs.writeFileSync('.local/complete-game-evidence/mountain-hearth-root-result.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify({modes:results.map(r=>({mode:r.mode,branches:r.branches.length,restores:r.branches.reduce((n,b)=>n+b.restores,0),chapters:r.chapters.length})),mainJourneySaveRegistered:true}));
}else{
 const records=new Map([['gogo_save_1','normal-sentinel'],['persist:gogo-arabic','normal-persist-sentinel']]);
 const storage={getItem:k=>records.get(k)||null,setItem:(k,v)=>records.set(k,v),removeItem:k=>records.delete(k)};
 globalThis.window={location:{search:'?mode='+mode},sessionStorage:storage,localStorage:storage};
 const [{configureStore,combineReducers},journey,opening,demo,save,{withLoadSave,loadSave},{createDemoGuard},{MOUNTAIN_HEARTH_WORDS},{mountainHearthPeople},{MOUNTAIN_HEARTH_SPACES:spaces},{hearthBlocked},{freshMountainHearth},{MOUNTAIN_HEARTH_DEMO_MOMENTS},{MOUNTAIN_HEARTH_LINES}]=await Promise.all([
  import('@reduxjs/toolkit'),import('../src/store/slices/oasisJourneySlice.js'),import('../src/store/slices/openingSlice.js'),import('../src/store/slices/demoSlice.js'),import('../src/services/saveManager.js'),import('../src/store/loadSave.js'),import('../src/store/demoGuard.js'),import('../src/data/oasis/mountainHearthCurriculum.js'),import('../src/data/oasis/mountainHearthCommands.js'),import('../src/data/oasis/mountainHearthPlaces.js'),import('../src/data/oasis/mountainHearthWork.js'),import('../src/data/oasis/mountainHearth.js'),import('../src/data/oasis/mountainHearthDemo.js'),import('../src/data/oasis/mountainHearthLines.js')]);
 const source=JSON.parse(fs.readFileSync('.local/complete-game-evidence/mountain-hearth-story-result.json')).sourceEvidence,branches=[],chapters=[];
 const parents=new Map();
 const readParent=b=>{const parent=JSON.parse(fs.readFileSync(b.actualPredecessorPath));if(mode==='demo')for(const id of ['mountainHealer','mountainArrival','campDeparture','campStars','campStories','campWeavers']){parent.oasisJourney[id].attempts=[];parent.oasisJourney[id].practised=[];}return parent;};
 const makeStore=state=>configureStore({reducer:withLoadSave(combineReducers({oasisJourney:journey.default,opening:opening.default,demo:demo.default,time:(s={isPaused:false})=>s,settings:(s={})=>s,...Object.fromEntries(Object.keys(state).filter(k=>!['oasisJourney','opening','demo','time','settings'].includes(k)).map(k=>[k,(s=state[k])=>s]))})),preloadedState:state,middleware:get=>get({serializableCheck:false,immutableCheck:false}).concat(createDemoGuard(mode==='demo'))});
 for(const b of source.branches.filter(b=>b.demo===(mode==='demo'))){
  // Demo uses a separate authored predecessor fixture. A normal backup with
  // earned dialogue records is deliberately invalid in the demo codec.
  const parent=readParent(b);parents.set(b.profile,parent);
  const migrated=save.readBackup(save.buildBackup(parent)).data;assert.deepEqual(migrated.oasisJourney.mountainHearth,freshMountainHearth());for(const[k,v]of Object.entries(parent.oasisJourney))assert.deepEqual(migrated.oasisJourney[k],v);
  const state=structuredClone(migrated);state.demo=structuredClone(demo.default(undefined,{type:'init'}));if(mode==='demo')state.demo.opening=structuredClone(parent.opening);state.time={...state.time,isPaused:false};
  if(mode==='normal')for(const id of Object.keys(MOUNTAIN_HEARTH_WORDS)){const modality=state.opening.profile==='beginner'?'listen':'read';state.opening.words[id]={taughtAt:1,primary:modality,modalities:{[modality]:{taughtAt:1}},sourceTeachingFixture:true};}
  const store=makeStore(state),get=()=>store.getState(),o=()=>mode==='demo'?get().demo.opening:get().opening;
  const place=(map,x,y)=>{assert(!hearthBlocked(map,x,y));assert(!mountainHearthPeople(map,get().oasisJourney.mountainHearth).some(p=>p.x===x&&p.y===y));const next=structuredClone(get()),target=mode==='demo'?next.demo.opening:next.opening;target.map=map;target.position={x,y,dir:'up'};store.dispatch(loadSave(next));};
  const approach=(map,t)=>{const support=t.on?spaces[map].objects.find(p=>p.id===t.on):t;for(const[dx,dy]of[[-1,0],[support.w||1,0],[0,support.h||1],[0,-1]]){const x=support.x+dx,y=support.y+dy;if(!hearthBlocked(map,x,y)&&!mountainHearthPeople(map,get().oasisJourney.mountainHearth).some(p=>p.x===x&&p.y===y)){place(map,x,y);return;}}throw new Error('Missing source approach.');};
  let restores=0;
  for(const event of b.events){
   if(event.type.startsWith('worker-'))place('hearthcourtyard',60,28);
   else{
    const target=event.person||(event.type==='start'?'hearthnaylaorganiser':null);
    if(target){const found=Object.keys(spaces).flatMap(map=>mountainHearthPeople(map,get().oasisJourney.mountainHearth).filter(p=>p.id===target).map(p=>({map,...p})))[0];assert(found);approach(found.map,found);}
    else{
     const leaf=get().oasisJourney.mountainHearth;
     const person=event.type==='return'?{organiser:'hearthnaylaorganiser',cook:'hearthharuncook',keeper:'hearthfawzikeeper',firstHousehold:'hearthsalwahousehold',secondHousehold:'hearthrashidbaker',neighbour:'hearthlubnaneighbour'}[event.id]:event.type==='personal'?'hearthlubnaneighbour':null;
     if(person){const found=Object.keys(spaces).flatMap(map=>mountainHearthPeople(map,leaf).filter(p=>p.id===person).map(p=>({map,...p})))[0];approach(found.map,found);}
     else{const id=event.type==='rest'?'hearth-family-rest-bench':event.type==='discover'?'hearth-terrace-remembered-card':{'meal-plan':'hearth-kitchen-plan-card','portion-ledger':'hearth-pantry-count-card','bakery-note':'hearth-bakery-promise-card','terrace-account':'hearth-terrace-remembered-card'}[event.id],found=Object.entries(spaces).flatMap(([map,s])=>s.objects.filter(p=>p.id===id).map(p=>({map,...p})))[0];assert(found);approach(found.map,found);}
    }
   }
   // Canonical source receipts intentionally omit typed text. Supply the authored
   // line as an explicit writing fixture at the actual command boundary.
   const command=event.type==='answer'&&event.mode==='written'?{...event,text:MOUNTAIN_HEARTH_LINES[event.selected].ar}:event;
   const before=structuredClone(get().oasisJourney.mountainHearth);store.dispatch(journey.mountainHearthCommand(command));assert.notDeepEqual(get().oasisJourney.mountainHearth,before,event.type);
   const restored=save.readBackup(save.buildBackup(get())).data;assert.deepEqual(restored,get());store.dispatch(loadSave(restored));restores++;
  }
  const finished=get().oasisJourney.mountainHearth;assert(finished.reported&&finished.work.reported);assert.equal(finished.readings.length,4);assert.equal(finished.returns.length,6);assert.deepEqual(finished,b.snapshots.at(-1).story);assert.equal(get().opening.facts.mountainHearthPassed,undefined);
  if(mode==='normal')assert.equal(get().opening.facts.mountainHearthReady,true);else assert.deepEqual(get().opening,parent.opening);
  for(const[k,v]of Object.entries(parent.oasisJourney))assert.deepEqual(get().oasisJourney[k],v);
  for(const[id,record]of Object.entries(parent.opening.words))assert.deepEqual(get().opening.words[id],record);
  const snapshot=structuredClone(get()),bad=structuredClone(snapshot);bad.oasisJourney.mountainHearth.work.actors.cook.task=999;assert.throws(()=>save.readBackup(save.buildBackup(bad)),/invalid/);assert.deepEqual(get(),snapshot);
  branches.push({profile:b.profile,variant:b.variant,order:b.order,restores,correct:finished.attempts.filter(a=>a.correct).length,written:finished.attempts.filter(a=>a.mode==='written').length,earlierRecordsExact:true,normalPassAwarded:false});
 }
 if(mode==='demo'){
  const parent=parents.get('reader'),state=save.readBackup(save.buildBackup(parent)).data;state.demo=structuredClone(demo.default(undefined,{type:'init'}));state.time={...state.time,isPaused:false};const store=makeStore(state),before=structuredClone(store.getState());
  for(const variant of ['breakfast','lunch'])for(const order of ['cook-first','baker-first'])for(const id of Object.keys(MOUNTAIN_HEARTH_DEMO_MOMENTS)){store.dispatch(journey.setDemoMountainHearthMoment({id,variant,order}));const current=store.getState();assert.equal(current.oasisJourney.mountainHearth.variant,variant);assert.deepEqual(save.readBackup(save.buildBackup(current)).data,current);assert.deepEqual(current.opening,before.opening);assert.deepEqual(current.demo.opening,before.demo.opening);chapters.push({id,variant,order});}
  await save.saveToSlot(1,store);assert.deepEqual(save.loadSlot(1).data,store.getState());assert.equal(records.get('gogo_save_1'),'normal-sentinel');assert.equal(records.get('persist:gogo-arabic'),'normal-persist-sentinel');store.dispatch(demo.completeDemoCheck('mountainHearth:report'));store.dispatch(demo.completeDemoCheck('campMaster:trial'));store.dispatch(journey.resetDemoMountainHearth());store.dispatch(demo.resetDemoMountainHearthChecks());assert.deepEqual(store.getState().oasisJourney.mountainHearth,freshMountainHearth());assert(!store.getState().demo.completedChecks['mountainHearth:report']);assert(store.getState().demo.completedChecks['campMaster:trial']);
 }
 const result={mode,branches,chapters,actualPublicCodec:true,slotIsolation:mode==='demo',malformedImportLeavesStoreUnchanged:true,sourceActorAndPlayerFixturesExplicit:true,demoPredecessor:mode==='demo'?'Separate source fixture derived from earlier story outcomes, omitting earlier bounded dialogue attempts/practised. Not a normal backup import.':null};
 fs.writeFileSync('.local/complete-game-evidence/mountain-hearth-root-'+mode+'-result.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));
}
