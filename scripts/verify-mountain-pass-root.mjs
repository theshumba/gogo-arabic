// Main reducers/public saves, with explicit source teaching, media and approach fixtures.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
const mode=process.env.GOGO_PASS_CODEC_MODE,out='.local/complete-game-evidence';
const sha=p=>createHash('sha256').update(fs.readFileSync(p)).digest('hex');
if(!mode){
 const results=['normal','demo'].map(mode=>JSON.parse(execFileSync(process.execPath,[process.argv[1]],{env:{...process.env,GOGO_PASS_CODEC_MODE:mode},encoding:'utf8',maxBuffer:8000000})));
 const paths=['src/data/oasis/journey.js','src/store/slices/oasisJourneySlice.js','src/store/slices/openingSlice.js','src/store/slices/demoSlice.js','src/services/saveManager.js','src/store/demoGuard.js','scripts/verify-mountain-pass-root.mjs','scripts/mountain-pass-story-exercise.mjs','src/data/oasis/mountainPass.js','src/data/oasis/mountainPassCommands.js','src/data/oasis/mountainPassDemo.js','src/data/oasis/mountainPassReadiness.js'];
 const result={results,sourceHashes:Object.fromEntries(paths.map(p=>[p,sha(p)])),mainJourneySaveRegistered:true,playerRegistrationAssessed:false,normalBrowserJourneys:0,publicBrowserJourneys:0,fixtures:'Actual completed same-profile Shelter parents. Disposable in-memory storage, new-word teaching, model ends and adjacent player positions are explicit source fixtures. Recorded measured-guide commands replay at the real root boundary, with public backup/import after each event. The source exercise performs actual measured walking separately. Demo uses a separate authored predecessor, not a normal backup imported into demo. No decoded clips, walked browser learning, trial pass, page or human outcome is inferred.',releaseReady:false};
 fs.writeFileSync(out+'/mountain-pass-root-result.json',JSON.stringify(result,null,2)+'\n');
 console.log(JSON.stringify({modes:results.map(r=>({mode:r.mode,branches:r.branches.length,restores:r.branches.reduce((n,b)=>n+b.restores,0),chapters:r.chapters.length})),mainJourneySaveRegistered:true}));
}else{
 assert(['normal','demo'].includes(mode));
 const records=new Map([['gogo_save_1','normal-sentinel'],['persist:gogo-arabic','normal-persist-sentinel']]);
 const storage={getItem:k=>records.get(k)||null,setItem:(k,v)=>records.set(k,v),removeItem:k=>records.delete(k)};
 globalThis.window={location:{search:'?mode='+mode},sessionStorage:storage,localStorage:storage};
 const [{configureStore,combineReducers},journey,opening,demo,save,{withLoadSave,loadSave},{createDemoGuard},{exercisePassStory},{normalCheckpointPath,readCompletedNormalCheckpoint},{MOUNTAIN_PASS_WORDS},{mountainPassPeople},{MOUNTAIN_PASS_SPACES:spaces,MOUNTAIN_PASS_ROUTES:routes},{passBlocked},{freshMountainPass,PASS_RETURNS,mountainPassReadings,mountainPassTurn,MOUNTAIN_PASS_LINES},{MOUNTAIN_PASS_DEMO_MOMENTS},{mountainPassReadiness}]=await Promise.all([
  import('@reduxjs/toolkit'),import('../src/store/slices/oasisJourneySlice.js'),import('../src/store/slices/openingSlice.js'),import('../src/store/slices/demoSlice.js'),import('../src/services/saveManager.js'),import('../src/store/loadSave.js'),import('../src/store/demoGuard.js'),import('./mountain-pass-story-exercise.mjs'),import('./normal-evidence-paths.mjs'),import('../src/data/oasis/mountainPassCurriculum.js'),import('../src/data/oasis/mountainPassCommands.js'),import('../src/data/oasis/mountainPassPlaces.js'),import('../src/data/oasis/mountainPassWork.js'),import('../src/data/oasis/mountainPass.js'),import('../src/data/oasis/mountainPassDemo.js'),import('../src/data/oasis/mountainPassReadiness.js')]);
 const makeStore=state=>configureStore({reducer:withLoadSave(combineReducers({oasisJourney:journey.default,opening:opening.default,demo:demo.default,time:(s={isPaused:false})=>s,settings:(s={})=>s,...Object.fromEntries(Object.keys(state).filter(k=>!['oasisJourney','opening','demo','time','settings'].includes(k)).map(k=>[k,(s=state[k])=>s]))})),preloadedState:state,middleware:get=>get({serializableCheck:false,immutableCheck:false}).concat(createDemoGuard(mode==='demo'))});
 const branches=[],chapters=[],parents={};let demoParent;
 for(const profile of ['reader','letters','beginner']){
  const bytes=await readCompletedNormalCheckpoint('mountain-shelter',profile),original=JSON.parse(bytes),parentPath=normalCheckpointPath('mountain-shelter',profile);parents[profile]={path:parentPath,sha256:sha(parentPath)};
  assert(original.opening.facts.mountainShelterPassed&&original.oasisJourney.mountainShelter.work.reported);assert.equal(original.oasisJourney.campaign.pages.length,5);
  for(const route of Object.keys(routes))for(const variant of ['wrong-time','wrong-need']){
   const source=exercisePassStory(original,route,variant),parent=structuredClone(original);
   if(mode==='demo')for(const leaf of Object.values(parent.oasisJourney))if(leaf&&Object.hasOwn(leaf,'practised')&&Object.hasOwn(leaf,'attempts')){leaf.attempts=[];leaf.practised=[];}
   delete parent.oasisJourney.mountainPass;
   const migrated=save.readBackup(save.buildBackup(parent)).data;assert.deepEqual(migrated.oasisJourney.mountainPass,freshMountainPass());
   for(const[k,v]of Object.entries(parent.oasisJourney))assert.deepEqual(migrated.oasisJourney[k],v);
   const state=structuredClone(migrated);state.demo=structuredClone(demo.default(undefined,{type:'init'}));state.time={...state.time,isPaused:false};
   if(mode==='demo'){state.demo.opening=structuredClone(parent.opening);state.demo.profile=profile;}
   else for(const id of Object.keys(MOUNTAIN_PASS_WORDS)){const modality=profile==='beginner'?'listen':'read';state.opening.words[id]={taughtAt:1700000000000,primary:modality,modalities:{[modality]:{taughtAt:1700000000000}}};}
   const store=makeStore(state),get=()=>store.getState(),leaf=()=>get().oasisJourney.mountainPass;let restores=0;
   const place=(map,x,y)=>{assert(!passBlocked(map,x,y));assert(!mountainPassPeople(map,leaf()).some(p=>p.x===x&&p.y===y));const next=structuredClone(get()),o=mode==='demo'?next.demo.opening:next.opening;o.map=map;o.position={x,y,dir:'up'};store.dispatch(loadSave(next));};
   const approach=(map,t)=>{assert(t);const b=t.on?spaces[map].objects.find(p=>p.id===t.on):t;for(const[dx,dy]of[[-1,0],[b.w||1,0],[0,b.h||1],[0,-1]]){const x=b.x+dx,y=b.y+dy;if(!passBlocked(map,x,y)&&!mountainPassPeople(map,leaf()).some(p=>p.x===x&&p.y===y)){place(map,x,y);return;}}throw Error('Missing source approach '+map);};
   const person=id=>{const found=Object.keys(spaces).flatMap(map=>mountainPassPeople(map,leaf()).filter(p=>p.id===id).map(p=>({map,...p})))[0];assert(found,id);approach(found.map,found);};
   for(const event of source.events){
    if(event.type.startsWith('guide-'))place('passcouncil',15,21);
    else if(event.person||event.type==='start')person(event.person||PASS_RETURNS.coordinator);
    else if(event.type==='return')person(PASS_RETURNS[event.id]);
    else if(event.type==='personal')person(PASS_RETURNS[event.id==='plan-memory'?'planner':'attendant']);
    else{
     const reading=mountainPassReadings(leaf()).find(r=>r.id===event.id),map=event.type==='check-stop'?{shelter:'passshelter',station:'passstation',pass:'highpass'}[event.stop]:event.type==='discover'?'passcouncil':event.type==='rest'?event.map:reading?.map;
     assert(map,event.type);const object=spaces[map].objects.find(p=>event.type==='check-stop'?p.activity==='pass-stop-check'&&p.stop===event.stop:event.type==='discover'?p.id==='pass-council-earlier-card':event.type==='rest'?p.activity==='pass-rest':p.id===reading.object);approach(map,object);
    }
    const command=event.type==='answer'&&event.mode==='written'?{...event,text:MOUNTAIN_PASS_LINES[event.selected].ar}:event,before=structuredClone(leaf());
    store.dispatch(journey.mountainPassCommand(command));
    if(mode==='demo'&&event.type==='answer'&&event.selected!==mountainPassTurn(before)?.answer){assert.deepEqual(leaf().attempts,[]);assert.equal(leaf().turn,before.turn);assert.equal(leaf().supported,true);}
    else assert.notDeepEqual(leaf(),before,event.type);
    const restored=save.readBackup(save.buildBackup(get())).data;assert.deepEqual(restored,get());store.dispatch(loadSave(restored));restores++;
   }
   const finished=leaf();assert(finished.reported&&finished.work.reported&&finished.work.checked.length===3);assert.equal(finished.readings.length,4);assert.equal(finished.returns.length,6);assert(finished.oldRetellingRetained&&finished.corrected&&finished.conditionAgreed);
   assert.equal(get().opening.facts.mountainPassPassed,undefined);
   if(mode==='normal'){assert.deepEqual(finished,source.state.oasisJourney.mountainPass);assert.equal(get().opening.facts.mountainPassReady,true);assert.equal(mountainPassReadiness(get()).ready,false);}
   else{assert.deepEqual(finished.attempts,[]);assert.deepEqual(finished.practised,[]);assert.deepEqual(get().opening,parent.opening);}
   for(const[k,v]of Object.entries(parent.oasisJourney))assert.deepEqual(get().oasisJourney[k],v);
   for(const[id,v]of Object.entries(parent.opening.words))assert.deepEqual(get().opening.words[id],v);
   for(const k of ['letters','trialHistory'])assert.deepEqual(get().opening[k],parent.opening[k]);
   const snapshot=structuredClone(get());for(const damage of [s=>s.work.guide.x=999,s=>s.work.checked=[],s=>s.corrected=false,s=>s.extra='raw reply']){const bad=structuredClone(snapshot);damage(bad.oasisJourney.mountainPass);assert.throws(()=>save.readBackup(save.buildBackup(bad)),/invalid/);assert.deepEqual(get(),snapshot);}
   branches.push({profile,route,variant,weatherVariant:finished.weatherVariant,shelterVariant:finished.shelterVariant,restores,correct:finished.attempts.filter(a=>a.correct).length,wrong:finished.attempts.filter(a=>!a.correct).length,written:finished.attempts.filter(a=>a.mode==='written').length,readings:4,returns:6,threeIndependentChecks:true,retainedCorrectionAndCondition:true,earlierRecordsExact:true,normalPassAwarded:false,sourceTeachingCannotEstablishReadiness:mode==='normal'});
   if(profile==='reader')demoParent=parent;
  }
 }
 if(mode==='demo'){
  const state=save.readBackup(save.buildBackup(demoParent)).data;state.demo=structuredClone(demo.default(undefined,{type:'init'}));state.time={...state.time,isPaused:false};const store=makeStore(state),before=structuredClone(store.getState());
  for(const variant of ['wrong-time','wrong-need'])for(const route of Object.keys(routes))for(const weatherVariant of ['east-wet','west-wet'])for(const shelterVariant of ['sami-quiet','rana-quiet'])for(const id of Object.keys(MOUNTAIN_PASS_DEMO_MOMENTS)){
   store.dispatch(journey.setDemoMountainPassMoment({id,variant,route,weatherVariant,shelterVariant}));const current=store.getState();assert.deepEqual(save.readBackup(save.buildBackup(current)).data,current);assert.deepEqual(current.opening,before.opening);assert.deepEqual(current.demo.opening,before.demo.opening);assert.equal(current.oasisJourney.mountainPass.phase==='idle',id==='beginning');chapters.push({id,variant,route,weatherVariant,shelterVariant});
  }
  await save.saveToSlot(1,store);assert.deepEqual(save.loadSlot(1).data,store.getState());assert.equal(records.get('gogo_save_1'),'normal-sentinel');assert.equal(records.get('persist:gogo-arabic'),'normal-persist-sentinel');
  store.dispatch(demo.completeDemoCheck('mountainPass:report'));store.dispatch(demo.completeDemoCheck('campMaster:trial'));store.dispatch(demo.setDemoOpeningFact('mountainPassPassed'));assert.equal(store.getState().demo.opening.facts.mountainPassPassed,true);
  const earlier=structuredClone(store.getState().oasisJourney);store.dispatch(journey.resetDemoMountainPass());store.dispatch(demo.resetDemoMountainPassChecks());assert.deepEqual(store.getState().oasisJourney.mountainPass,freshMountainPass());assert(!store.getState().demo.completedChecks['mountainPass:report']);assert(store.getState().demo.completedChecks['campMaster:trial']);assert.equal(store.getState().demo.opening.facts.mountainPassPassed,undefined);for(const[k,v]of Object.entries(earlier))if(k!=='mountainPass')assert.deepEqual(store.getState().oasisJourney[k],v);
 }
 assert.equal(branches.length,12);assert.equal(chapters.length,mode==='demo'?432:0);
 const result={mode,branches,chapters,parents,actualPublicCodec:true,malformedImportLeavesStoreUnchanged:true,sourceGuideAndPlayerFixturesExplicit:true,slotIsolation:mode==='demo',demoPredecessor:mode==='demo'?'Separate authored predecessor derived from earlier outcomes, omitting bounded dialogue attempts/practised. Normal opening sentinel remains exact. Not a normal backup import.':null};
 fs.writeFileSync(out+'/mountain-pass-root-'+mode+'-result.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));
}
