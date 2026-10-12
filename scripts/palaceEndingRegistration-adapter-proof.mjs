// Synthetic 178-word Scholar ancestry and model callbacks only, never a real ending or browser parent.
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {palaceScholarRegistrationCompleteFixture} from './palaceScholarRegistration-fixtures.mjs';
import {palaceEndingRegistrationKernel} from './palaceEndingRegistration-graph.mjs';
import {PALACE_ENDING_REGISTRATION_ROOT as ROOT,PALACE_ENDING_REGISTRATION_NORMAL_DATA as NORMAL_DATA,palaceEndingRegistrationJSON as json,palaceEndingRegistrationSHA as sha,palaceEndingRegistrationBytes as bytes} from './palaceEndingRegistration-io.mjs';

const normal=await json(NORMAL_DATA);assert.equal(normal.sourceOnly,true);assert.equal(sha(await bytes(normal.file)),normal.sha256);
const k=await import(pathToFileURL(path.join(ROOT,normal.file)).href),demo=await palaceEndingRegistrationKernel('demo'),d=demo.kernel;
const copy=value=>structuredClone(value),physical=(root,mode=false)=>{const o=mode?root.demo.opening:root.opening;return{player:{map:o.map,...o.position},playerTarget:null,entityTargets:[],halted:false};};
function store(module,initial){let root=initial;return{getState:()=>root,dispatch(action){if(typeof action==='function')return action(this.dispatch.bind(this),this.getState);root={...root,opening:module.openingReducer(root.opening,action),oasisJourney:module.journeyReducer(root.oasisJourney,action),demo:module.demoReducer(root.demo,action)};return action;},pose(target){root=copy(root);const space=k.projectPalaceEndingSpace(k.PALACE_ENDING_MAP,root.oasisJourney.palaceEnding.work),t=[...space.people,...space.objects].find(row=>row.id===target);assert(t,target);const support=t.on?space.objects.find(row=>row.id===t.on):t;root.opening.map=k.PALACE_ENDING_MAP;root.opening.position={x:support.x-1,y:support.y,dir:'right'};}};}
const branches=[];
for(const profile of ['reader','letters','beginner']){
 const fixture=await palaceScholarRegistrationCompleteFixture(profile);assert.equal(fixture.sourceFixtureOnly,true);assert.equal(fixture.actualGenuineParent,false);
 const root={...copy(fixture.root),sourceFixtureOnly:true,oasisJourney:{...copy(fixture.root.oasisJourney),palaceEnding:k.freshPalaceEnding()},demo:d.demoReducer(undefined,{type:'source-init'}),time:{...fixture.root.time,isPaused:false}};
 assert(k.palaceEndingPrerequisites(root));k.validateOasisJourney(root.oasisJourney);const st=store(k,root),before=copy(root);let commands=0,restores=0,wrongs=0,writes=0,nativeCarryFrames=0;
 function run(event){
  const state=st.getState(),leaf=state.oasisJourney.palaceEnding,e={...event,revision:leaf.revision,...(['answer','assemble','take','place'].includes(event.type)?{token:'source-ending-'+profile+'-'+commands,at:Date.now()}:{})};
  assert.equal(st.dispatch(k.palaceEndingRegistrationCommand({event:e,physical:physical(state)})),true,JSON.stringify({phase:leaf.phase,event:e}));commands++;
  const restored=k.readBackup(k.buildBackup(st.getState())).data;assert.deepEqual(restored.oasisJourney,st.getState().oasisJourney);restores++;
 }
 st.pose(k.PALACE_ENDING_PERSON);
 const stale=physical(st.getState());stale.player.x++;assert.equal(st.dispatch(k.palaceEndingRegistrationCommand({event:{type:'start',revision:0},physical:stale})),false);
 const moving=physical(st.getState());moving.playerTarget={map:k.PALACE_ENDING_MAP,x:13,y:17};assert.equal(st.dispatch(k.palaceEndingRegistrationCommand({event:{type:'start',revision:0},physical:moving})),false);
 const occupied=physical(st.getState());occupied.entityTargets.push({...occupied.player,id:'reserved-source-tile'});assert.equal(st.dispatch(k.palaceEndingRegistrationCommand({event:{type:'start',revision:0},physical:occupied})),false);
 run({type:'start'});
 while(st.getState().oasisJourney.palaceEnding.phase!=='complete'){
  const leaf=st.getState().oasisJourney.palaceEnding,talk=k.palaceEndingConversation(leaf);
  assert.equal(k.palaceEndingRegistrationContinueRoute(st.getState(),'return-to-earlier-worlds'),null);
  if(talk){
   st.pose(k.PALACE_ENDING_PERSON);const turn=talk.turns[leaf.turn],context={id:talk.id,turn:leaf.turn};
   const original=copy(st.getState());assert.equal(st.dispatch(k.palaceEndingRegistrationCommand({event:{type:'answer',...context,revision:leaf.revision,selected:turn.answer,mode:'selected',token:'source-premature-'+commands,at:Date.now()},physical:physical(st.getState())})),false);assert.deepEqual(st.getState(),original);
   run({type:'hear',...context});for(const line of turn.choices)run({type:'model',line,...context});
   if(leaf.turn===0){run({type:'answer',...context,selected:turn.choices.find(id=>id!==turn.answer),mode:'selected'});wrongs++;}
   if(turn.repeat)run({type:'replay',line:turn.repeat,...context});
   if(profile!=='beginner'&&turn.familiarWrite){run({type:'answer',...context,mode:'written',text:k.palaceEndingLine(turn.answer).ar});writes++;}
   else run({type:'answer',...context,selected:turn.answer,mode:'selected'});
   continue;
  }
  if(leaf.phase==='assemble'){
   st.pose(k.PALACE_ENDING_ASSEMBLY);for(const line of ['peAssembly','peErase'])run({type:'assembly-model',line});
   for(const bad of [{keepOriginal:false,pages:[...k.PALACE_ENDING_PAGES]},{keepOriginal:true,pages:[...k.PALACE_ENDING_PAGES].reverse()}])assert.equal(st.dispatch(k.palaceEndingRegistrationCommand({event:{type:'assemble',selected:'peAssembly',revision:leaf.revision,token:'source-bad-assembly',at:Date.now(),...bad},physical:physical(st.getState())})),false);
   run({type:'assemble',selected:'peAssembly',pages:[...k.PALACE_ENDING_PAGES],keepOriginal:true});continue;
  }
  if(leaf.phase==='take'){
   st.pose(k.PALACE_ENDING_BOOK);run({type:'take'});const held=st.getState().oasisJourney.palaceEnding;
   assert.equal(held.work.held,true);assert.equal(k.projectPalaceEndingSpace(k.PALACE_ENDING_MAP,held.work).objects.filter(row=>row.id===k.PALACE_ENDING_BOOK).length,0);
   for(const dir of ['up','down','left','right'])for(const frame of [0,1,2,3]){
    const calls=[],sprite={setTexture(v){calls.push(['texture',v]);return this;},setPosition(x,y){calls.push(['position',x,y]);return this;},setScale(v){calls.push(['scale',v]);return this;},setDepth(v){calls.push(['depth',v]);return this;},setVisible(v){calls.push(['visible',v]);return this;}};
    assert(k.palaceEndingDrawCarry({map:{id:k.PALACE_ENDING_MAP},walker:{position:{dir},display:{x:22,y:9,frame}},textures:{exists:key=>key==='opening:palaceEnding-manuscript'}},sprite,held));assert(calls.some(row=>row[0]==='scale'&&row[1]===1));nativeCarryFrames++;
   }continue;
  }
  assert.equal(leaf.phase,'place');st.pose(k.PALACE_ENDING_DESK);run({type:'place'});
  assert.equal(st.getState().oasisJourney.campaign.ending,undefined,'Placement alone cannot create the ending');
 }
 const final=st.getState();assert.equal(commands,38);assert.equal(restores,38);assert.equal(wrongs,3);assert.equal(writes,profile==='beginner'?0:4);assert.equal(nativeCarryFrames,16);
 assert.equal(final.oasisJourney.palaceEnding.receipts.length,6);assert.equal(final.oasisJourney.campaign.ending.id,'manuscript-ending');
 for(const[key,value]of Object.entries(before.oasisJourney))if(!['campaign','palaceEnding'].includes(key))assert.deepEqual(final.oasisJourney[key],value,key);
 for(const key of ['met','pages','arrivals'])assert.deepEqual(final.oasisJourney.campaign[key],before.oasisJourney.campaign[key]);
 for(const key of ['words','letters','facts','trial','trialHistory'])assert.deepEqual(final.opening[key],before.opening[key],key);
 const route=k.palaceEndingRegistrationContinueRoute(final,'return-to-earlier-worlds');assert(route?.actualNativeWalkRequired);assert.equal(route.target,'palaceEnding-return');assert.equal(route.to,'palaceAudienceHomeward');
 const retained=copy(final);st.dispatch(k.setDemoPalaceEndingRegistrationMoment('complete'));st.dispatch(k.resetDemoPalaceEndingRegistration());assert.deepEqual(st.getState(),retained);
 const incomplete=copy(final.oasisJourney);delete incomplete.campaign.ending;assert.throws(()=>k.validateOasisJourney(incomplete),/acknowledgement projection/);
 const missing=copy(final.oasisJourney);missing.campaign.pages.pop();assert.throws(()=>k.validateOasisJourney(missing));
 const forged=copy(final.oasisJourney);forged.campaign.ending.pagesObserved.reverse();assert.throws(()=>k.validateOasisJourney(forged));
 branches.push({profile,commands,restores,wrongRecoveries:wrongs,familiarWrites:writes,nativeCarryFrames,orderedReceipts:6,conservedManuscript:true,allEarlierPagesAndLearningExact:true,nativeContinuationDeclared:true,actualNativeContinuation:0,sourceFixtureOnly:true,actualGenuineParent:false,actualEndingPlayed:false});
}
let chapters=0;
for(const chapter of Object.keys(d.PALACE_ENDING_DEMO_MOMENTS)){
 const st=store(d,{opening:k.openingReducer(undefined,{type:'source-init'}),demo:d.demoReducer(undefined,{type:'source-init'}),oasisJourney:d.freshOasisJourney(),time:{isPaused:false}}),old=copy(st.getState());
 st.dispatch(d.setDemoPalaceEndingRegistrationMoment(chapter));assert.deepEqual(st.getState().oasisJourney.palaceEnding,d.palaceEndingDemoMoment(chapter));
 assert.deepEqual(d.readBackup(d.buildBackup(st.getState())).data.oasisJourney,st.getState().oasisJourney);
 if(chapter==='complete')assert.equal(st.getState().oasisJourney.campaign.pages.length,0,'The demo frame is not an earned-page reward');
 st.dispatch(d.resetDemoPalaceEndingRegistration());st.dispatch(d.resetDemoPalaceEndingRegistrationChecks());
 assert.deepEqual(st.getState().oasisJourney.palaceEnding,d.freshPalaceEnding());assert.deepEqual(st.getState().oasisJourney.campaign,old.oasisJourney.campaign);assert.deepEqual(st.getState().opening,old.opening);
 for(const[key,value]of Object.entries(old.oasisJourney))if(!['campaign','palaceEnding'].includes(key))assert.deepEqual(st.getState().oasisJourney[key],value);
 assert.throws(()=>k.readBackup(d.buildBackup(st.getState())),/other play mode|other play|mode/);chapters++;
}
const result={sourceOnly:true,scholarGraphPinned:true,compositionReady:true,branches,demoChapters:chapters,unearnedSourceAncestry:true,actualGenuineParents:0,actualPlayerLearning:0,actualNativeAudioEnds:0,actualBrowser:0,actualEndingPlayed:false,sharedWrites:0,published:false};
await fs.writeFile('.local/palaceEndingRegistration/adapter-proof.json',JSON.stringify(result,null,2)+'\n',{flag:'wx'});
await fs.writeFile('.local/palaceEndingRegistration/source-data.json',JSON.stringify({sourceOnly:true,scholarGraphPinned:true,compositionReady:true,file:normal.file,sha256:normal.sha256},null,2)+'\n',{flag:'wx'});
console.log(JSON.stringify(result));
