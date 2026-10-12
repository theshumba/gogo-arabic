import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {pathToFileURL,fileURLToPath} from 'node:url';
import {build,transform,stop} from 'esbuild';
import {JSDOM} from 'jsdom';
import {ROOT,OUT,BASE,sha,pin,ref,context,writeNew,capacity} from './professionDepthCompletePreviewCompose.mjs';

const FIXTURE=String.raw`
import assert from 'node:assert/strict';
import React,{act} from 'react';
import {render,fireEvent,cleanup} from '@testing-library/react';
import {configureStore,combineReducers} from '@reduxjs/toolkit';
import {IS_DEMO,PLAY_MODE} from 'src/services/playMode.js';
import openingReducer from 'src/store/slices/openingSlice.js';
import craftingReducer from 'src/store/slices/craftingSlice.js';
import demoReducer from 'src/store/slices/demoSlice.js';
import journeyReducer from 'src/store/slices/oasisJourneySlice.js';
import lifeReducer from 'src/store/slices/oasisLifeSlice.js';
import villageReducer from 'src/store/slices/villageLifeSlice.js';
import homeReducer from 'src/store/slices/homeSlice.js';
import timeReducer from 'src/store/slices/timeSlice.js';
import {postStoryRootReducer,freshGardenOfHarmony} from 'src/data/oasis/postStoryCompletePreviewRuntime.js';
import {postStoryHomeRootReducer} from 'src/data/oasis/postStoryHomeCompletePreviewRuntime.js';
import {focusJourneysCompleteRootReducer} from 'src/data/oasis/focusJourneysCompletePreviewRuntime.js';
import {withProfessionDepthCompletePreview,professionDepthCompletePreviewPassiveReducer,professionDepthCompletePreviewValidate,professionDepthCompletePreviewStoreView} from 'src/data/oasis/professionDepthCompletePreviewState.js';
import {professionDepthCompletePreviewBindModel,professionDepthCompletePreviewModels,createProfessionDepthCompletePreviewModel,professionDepthCompletePreviewModelContext} from 'src/data/oasis/professionDepthCompletePreviewModels.js';
import {createProfessionDepthCompletePreviewAudio,PROFESSION_DEPTH_COMPLETE_BINDINGS,professionDepthCompletePreviewBinding} from 'src/data/oasis/professionDepthCompletePreviewAudio.js';
import * as runtime from 'src/data/oasis/professionDepthCompletePreviewRuntime.js';
import {PROFESSION_DEPTH_PATHS,PROFESSION_DEPTH_WORD_IDS} from 'src/data/oasis/professionDepthDefinitions.js';
import {professionDepthScene,professionDepthTarget,professionDepthReachable} from 'src/data/oasis/professionDepthScene.js';
import {professionDepthExpected} from 'src/data/oasis/professionDepthCommands.js';
import {professionDepthWorkChallenge} from 'src/data/oasis/professionDepthWork.js';
import {professionDepthFishingBank} from 'src/data/oasis/professionDepthFishing.js';
import {professionDepthRideMoveAllowed} from 'src/data/oasis/professionDepthRiding.js';
import {PROFESSION_DEPTH_STARTERS} from 'src/data/oasis/professionDepthRecipeCandidates.js';
import {OPENING_PLACEMENTS,openingBlocked} from 'src/data/opening/placements.js';
import {OpeningScene} from 'src/game/scenes/OpeningScene.js';
import {withLoadSave,loadSave} from 'src/store/loadSave.js';
import {buildBackup,readBackup as professionDepthReadBackup} from 'src/services/saveManager.js';
import ProfessionMoment from 'src/components/Opening/ProfessionDepthCompletePreviewMoment.jsx';

class FixtureAudio{
 static made=[];
 constructor(url){this.url=url;this.preload=null;this.paused=false;FixtureAudio.made.push(this);}
 play(){return Promise.resolve();}pause(){this.paused=true;}
}
globalThis.Audio=FixtureAudio;
const baseRootReducer=combineReducers({opening:openingReducer,crafting:craftingReducer,demo:demoReducer,oasisJourney:journeyReducer,oasisLife:lifeReducer,villageLife:villageReducer,home:homeReducer,time:timeReducer,gardenOfHarmony:(state=freshGardenOfHarmony())=>state,professionDepth:professionDepthCompletePreviewPassiveReducer,sourceFixturesOnly:()=>true,inventory:(state={fixture:true})=>state,economy:(state={fixture:true})=>state});
const rootReducer=__ACTUAL_ROOT_EXPRESSION__;
const makeStore=()=>configureStore({reducer:withLoadSave(rootReducer),middleware:get=>get({serializableCheck:false,immutableCheck:false})});
const player=store=>runtime.professionDepthCompletePreviewPlayer(store.getState(),{demo:IS_DEMO});
const leaf=store=>player(store).professionDepth;
const sourceRows=[];
const record=(name,details={})=>sourceRows.push({name,passed:true,...details});
function installFixtureWords(store){
 const root=structuredClone(store.getState()),o=IS_DEMO?root.demo.opening:root.opening;o.profile='beginner';
 for(const id of PROFESSION_DEPTH_WORD_IDS){const old=o.words[id]||{};o.words[id]={...old,taughtAt:1,modalities:Object.fromEntries(['listen','read'].map(kind=>[kind,{...old.modalities?.[kind],taughtAt:1,independent:1,delayedRecallAt:2,lastCorrect:true,card:{...old.modalities?.[kind]?.card,reps:1,stability:1}}]))};}
 store.dispatch(loadSave(root));
}
class FixtureImage{
 static made=[];
 constructor(scene,texture){this.scene=scene;this.texture={key:texture};this.originalTexture=texture;this.visible=true;this.depth=0;FixtureImage.made.push(this);}
 setOrigin(){return this;}setVisible(v){this.visible=v;return this;}setTexture(k,f){this.texture={key:k};this.frame=f;return this;}
 setPosition(x,y){this.x=x;this.y=y;return this;}setDepth(v){this.depth=v;return this;}setFrame(v){this.frame=v;return this;}
 setFlipX(v){this.flipX=v;return this;}setScale(v){this.scale=v;return this;}destroy(){this.scene=null;this.destroyed=true;}
}
function makeScene(store){
 globalThis.__PROFESSION_DEPTH_FIXTURE_STORE__=store;
 const scene=new OpeningScene();scene.displays=[];scene.loadFailed=false;scene.frozen=false;scene.objectArts=new Map();scene.peopleArts=new Map();scene.commandHandler=()=>{};scene.resizeHandler=()=>{};
 scene.add={image:(_x,_y,texture)=>new FixtureImage(scene,texture)};scene.textures={exists:()=>true};scene.scale={width:1280,height:769,off(){}};
 const camera={zoom:3,setBackgroundColor(){return this;},setZoom(v){this.zoom=v;return this;},setRoundPixels(){return this;},centerOn(x,y){this.focus={x,y};}};
 scene.cameras={main:camera};scene.events={once(){}};scene.load={image(){},spritesheet(){},once(){},on(){},start(){}};return scene;
}
function adjacent(target,state){
 const map=professionDepthScene().candidate.maps[target.map],reachable=professionDepthReachable(map),choices=[];
 for(let x=target.x-1;x<=target.x+target.w;x++)for(let y=target.y-1;y<=target.y+target.h;y++){
  const dx=Math.max(target.x-x,0,x-(target.x+target.w-1)),dy=Math.max(target.y-y,0,y-(target.y+target.h-1));
  if(dx+dy!==1||!reachable.has(x+','+y)||openingBlocked(map,x,y)||map.people.some(p=>p.x===x&&p.y===y))continue;
  for(const dir of ['up','right','down','left']){const pos={x,y,dir};if(target.role==='fish'&&!professionDepthFishingBank(map,pos))continue;
   if(state.paths.builder.riding.mounted&&!professionDepthRideMoveAllowed(state,map,{x:x-1,y},pos))continue;choices.push(pos);}
 }assert(choices.length,'Actual free stopped work position '+target.id);return choices[0];
}
let mountedTicks=0,mountedSteps=0;
function goTo(scene,store,path){
 const state=leaf(store),target=professionDepthTarget(state,path),pose=adjacent(target,state);
 if(state.paths.builder.riding.mounted){
  assert.equal(scene.map.id,'northroad');assert(scene.walker.walkTo(pose,scene.map.width,scene.map.height),'Mounted actual walker route '+target.role);
  for(let count=0;scene.walker.path.length||scene.walker.motion;count++){
   assert(count<4000,'Finite mounted source callback run');const before=scene.walker.position;
   scene.walker.tick(50);mountedTicks++;if(scene.walker.position!==before)mountedSteps++;
  }
  scene.walker.position.dir=pose.dir;scene.savePosition(scene.map.id,{...scene.walker.position});
 }else scene.enter(target.map,pose);
 scene.refreshLife();return target;
}
function command(store,scene,path,type='answer',extra={}){
 const state=leaf(store),q=professionDepthExpected(state,path),target=professionDepthTarget(state,path),challenge=professionDepthWorkChallenge(state,path);
 return {type:type==='enrol'?'professionDepth/enrol':type==='cue'?'professionDepth/fish-cue':'professionDepth/command',payload:{mode:PLAY_MODE,command:{type:type==='enrol'||type==='cue'?undefined:type,path,revision:state.revision,target:target.id,answer:q?.answer,workSolution:challenge?.solution,...extra},physical:runtime.professionDepthCompletePreviewPhysical(scene,store.getState()),at:1000+state.revision}};
}
async function hear(models,id){const promise=models.hear(id),audio=FixtureAudio.made.at(-1);assert.equal(audio.preload,'none');audio.onended();return promise;}
export async function runFixture(){
 assert.equal(Object.keys(OPENING_PLACEMENTS.maps).length,384);assert.equal(OPENING_PLACEMENTS.peopleRows.length,388);
 const source=professionDepthScene(),targets=Object.values(source.targets).flatMap(Object.values);assert.equal(targets.length,22);
 let activities=0;
 for(const target of targets){const map=source.candidate.maps[target.map];for(const id of [target.id,target.supportId]){assert.equal(map.interactions.find(row=>row.id===id)?.activity,'profession-depth');activities++;}}
 assert.equal(activities,44);assert.equal(Object.keys(source.candidate.maps).length,384);assert.deepEqual(source.candidate.peopleRows,OPENING_PLACEMENTS.peopleRows);
 for(const map of Object.values(OPENING_PLACEMENTS.maps))for(const key of ['sprites','supports','collision','interactions'])assert.deepEqual(source.candidate.maps[map.id][key].slice(0,map[key].length),map[key]);
 record('384 maps, 388 cast and all earlier placement prefixes remain exact',{stations:22,activities:44});
 assert.equal(Object.keys(PROFESSION_DEPTH_COMPLETE_BINDINGS).length,168);assert.equal(professionDepthCompletePreviewBinding('unknown'),null);
 assert.equal(runtime.professionDepthCompletePreviewMoment({map:'unknown',id:'unknown'},null),null);
 assert.equal(runtime.professionDepthCompletePreviewMap({id:'unknown'},{}),null);assert.equal(runtime.professionDepthCompletePreviewGuide({},'unknown',{}),null);assert.equal(professionDepthCompletePreviewModels('unknown'),null);
 for(const id of ['constructor','__proto__']){assert.equal(professionDepthCompletePreviewBinding(id),null);assert.equal(runtime.professionDepthCompletePreviewMap({id},{}),null);assert.equal(runtime.professionDepthCompletePreviewGuide({},id,{}),null);}
 record('Unknown lookup IDs return null; all 168 model texts bind');
 const store=makeStore();globalThis.__PROFESSION_DEPTH_FIXTURE_STORE__=store;const scene=makeScene(store);
 assert.deepEqual(runtime.professionDepthCompletePreviewRigAssets('letterworkshop',leaf(store)),[]);assert.deepEqual(runtime.professionDepthCompletePreviewRigAssets('northroad',leaf(store)),['professionDepth-amal-horse','professionDepth-rod']);assert.equal(runtime.professionDepthCompletePreviewRigAssets('unknown',leaf(store)),null);
 const audio=createProfessionDepthCompletePreviewAudio({stop(){}}),models=createProfessionDepthCompletePreviewModel(audio,()=>professionDepthCompletePreviewModelContext(player(store))),unbind=professionDepthCompletePreviewBindModel(PLAY_MODE,models);
 const initialCraft=structuredClone(store.getState().crafting),initialOther=structuredClone(IS_DEMO?store.getState().professionDepth:store.getState().demo.professionDepth),normalInventory=JSON.stringify(store.getState().inventory),normalEconomy=JSON.stringify(store.getState().economy);
 let target=goTo(scene,store,'calligrapher'),q=professionDepthExpected(leaf(store),'calligrapher'),before=leaf(store);
 const ended=await hear(models,q.model);assert(ended);store.dispatch(command(store,scene,'calligrapher','enrol'));assert.strictEqual(leaf(store),before);assert.deepEqual(store.getState().crafting,initialCraft);
 if(!IS_DEMO)record('Normal enrolment refuses untaught or undelayed words');
 if(!IS_DEMO)installFixtureWords(store);target=goTo(scene,store,'calligrapher');q=professionDepthExpected(leaf(store),'calligrapher');
 if(!IS_DEMO){await hear(models,q.model);store.dispatch(command(store,scene,'calligrapher','enrol'));assert(store.getState().crafting.professions.calligrapher);record('Actual native enrolment needs the complete ended model and stopped target');}
 const pending=models.hear(professionDepthExpected(leaf(store),'calligrapher').model),lateEnded=FixtureAudio.made.at(-1).onended;
 models.stop();lateEnded?.();assert.equal(await pending,null);assert.equal(models.current(),null);
 const replacement=models.hear(professionDepthExpected(leaf(store),'calligrapher').model);const failedAudio=FixtureAudio.made.at(-1);failedAudio.onerror();assert.equal(await replacement,null);
 record('Stopped, late and failed playback cannot become model evidence');
 const id=professionDepthExpected(leaf(store),'calligrapher').model,oldHear=models.hear(id),oldAudio=FixtureAudio.made.at(-1),oldEnded=oldAudio.onended,newHear=models.hear(id),newAudio=FixtureAudio.made.at(-1);
 assert(oldAudio.paused);assert.equal(await oldHear,null);assert.equal(typeof newAudio.onended,'function');newAudio.onended();assert(await newHear);oldEnded?.();assert(models.current());models.stop();
 record('Replacing a pending Hear preserves only the new completed model');
 let nativeStops=0;const native={stop(){nativeStops++;}},aAudio=createProfessionDepthCompletePreviewAudio(native),bAudio=createProfessionDepthCompletePreviewAudio(native),aModel=createProfessionDepthCompletePreviewModel(aAudio,()=>professionDepthCompletePreviewModelContext(player(store))),bModel=createProfessionDepthCompletePreviewModel(bAudio,()=>professionDepthCompletePreviewModelContext(player(store)));
 const aHear=aModel.hear(id),bHear=bModel.hear(id),bClip=FixtureAudio.made.at(-1);assert.equal(await aHear,null);const stopsBeforeDestroy=nativeStops;aModel.destroy();assert.equal(nativeStops,stopsBeforeDestroy);assert.equal(typeof bClip.onended,'function');bClip.onended();assert(await bHear);bModel.destroy();record('An older model owner cannot stop the newer clip or native service');
 const moving=models.hear(professionDepthExpected(leaf(store),'calligrapher').model),movingAudio=FixtureAudio.made.at(-1);
 scene.walker.position.dir=scene.walker.position.dir==='up'?'down':'up';scene.savePosition(scene.map.id,{...scene.walker.position});movingAudio.onended();assert.equal(await moving,null);
 record('A changed actual opening position invalidates a late model');
 const pauseHear=models.hear(professionDepthExpected(leaf(store),'calligrapher').model),pauseEnded=FixtureAudio.made.at(-1).onended,pausedBefore=leaf(store);store.dispatch({type:'time/setPaused',payload:true});pauseEnded?.();assert.equal(await pauseHear,null);store.dispatch(command(store,scene,'calligrapher',IS_DEMO?'demo-skip':'answer'));assert.strictEqual(leaf(store),pausedBefore);store.dispatch({type:'time/setPaused',payload:false});record('Actual pause interrupts the model and refuses work');
 for(const bad of [null,{path:'unknown',revision:0},{path:'calligrapher',revision:NaN}]){before=leaf(store);store.dispatch({type:'professionDepth/command',payload:{mode:PLAY_MODE,command:bad,at:1000}});assert.strictEqual(leaf(store),before);}
 before=leaf(store);store.dispatch({...command(store,scene,'calligrapher','demo-skip'),payload:{...command(store,scene,'calligrapher').payload,mode:IS_DEMO?'normal':'demo'}});assert.strictEqual(leaf(store),before);
 if(!IS_DEMO){goTo(scene,store,'calligrapher');before=leaf(store);store.dispatch(command(store,scene,'calligrapher'));assert.strictEqual(leaf(store),before);
  await hear(models,professionDepthExpected(before,'calligrapher').model);const action=command(store,scene,'calligrapher');action.payload.physical.playerTarget={map:scene.map.id,x:0,y:0};store.dispatch(action);assert.strictEqual(leaf(store),before);
  record('Normal commands need a completed live model and actual stopped adjacency');
 }
 scene.walker.path=[{x:0,y:0}];assert.equal(runtime.professionDepthCompletePreviewPhysical(scene,store.getState()),null);scene.walker.path=[];
 scene.worldStreamingBusy=true;assert.equal(runtime.professionDepthCompletePreviewPhysical(scene,store.getState()),null);scene.worldStreamingBusy=false;
 assert.equal(scene.walker.step('bad-direction'),false);record('Malformed commands, foreign mode and queued/loading poses refuse progress');
 let receipts=0,fishCues=0;
 for(const path of Object.keys(PROFESSION_DEPTH_PATHS)){
  if(!IS_DEMO&&!store.getState().crafting.professions[path]){goTo(scene,store,path);q=professionDepthExpected(leaf(store),path);await hear(models,q.model);store.dispatch(command(store,scene,path,'enrol'));assert(store.getState().crafting.professions[path]);}
  for(let index=0;index<6;index++){
   assert.equal(leaf(store).paths[path].index,index);
   for(let guard=0;leaf(store).paths[path].phase!=='complete';guard++){
    assert(guard<25);goTo(scene,store,path);const state=leaf(store),p=state.paths[path];q=professionDepthExpected(state,path);
    if(p.fishing.phase==='cast'){
      for(let cue=0;cue<2;cue++){const action=command(store,scene,path,'cue'),revision=leaf(store).revision;store.dispatch(action);assert.equal(leaf(store).revision,revision+1);store.dispatch(action);assert.equal(leaf(store).revision,revision+1);fishCues++;}
    }
    if(!IS_DEMO)await hear(models,q.model);
    const action=command(store,scene,path,IS_DEMO?'demo-skip':'answer'),revision=leaf(store).revision;
    store.dispatch(action);assert.equal(leaf(store).revision,revision+1,'Real accepted commission step '+path+':'+index+':'+p.phase+':'+p.step);
    store.dispatch(action);assert.equal(leaf(store).revision,revision+1,'Replay is inert');
    if(!p.riding.mounted&&leaf(store).paths[path].riding.mounted){const pose={...scene.walker.position};assert.equal(runtime.professionDepthCompletePreviewWarpAllowed(scene,'village',store.getState(),{demo:IS_DEMO}),false);assert.equal(scene.enter('village',OPENING_PLACEMENTS.maps.village.start),false);assert.equal(scene.portal({id:'fixture-warp',warp:{to:'village'}}),false);assert.equal(scene.map.id,'northroad');assert.deepEqual(scene.walker.position,pose);scene.frozen=false;}
    scene.refreshLife();scene.drawPlayer();
   }
   receipts++;const p=leaf(store).paths[path];assert.equal(p.receipts.length,index+1);assert.equal(p.installed,p.consumed);assert.equal(p.stock,0);assert.equal(p.output,0);assert(!p.riding.mounted);
   if(index<5){goTo(scene,store,path);store.dispatch(command(store,scene,path,'next'));}
  }
  before=leaf(store);goTo(scene,store,path);store.dispatch(command(store,scene,path,'next'));assert.strictEqual(leaf(store),before);
  if(!IS_DEMO){const learned=store.getState().crafting.professions[path];assert.equal(learned.xp,225);assert(store.getState().crafting.discoveredRecipes.includes(PROFESSION_DEPTH_STARTERS[path]));}
 }
 assert.equal(receipts,36);assert.equal(fishCues,4);assert(mountedSteps>0&&mountedTicks>0);professionDepthCompletePreviewValidate(store.getState(),{demo:IS_DEMO});
 assert.deepEqual(IS_DEMO?store.getState().professionDepth:store.getState().demo.professionDepth,initialOther);
 assert.equal(JSON.stringify(store.getState().inventory),normalInventory);assert.equal(JSON.stringify(store.getState().economy),normalEconomy);if(IS_DEMO)assert.deepEqual(store.getState().crafting,initialCraft);
 record('All 18 commissions and 18 bounded returns cause actual finite work once',{mode:PLAY_MODE,receipts,fishCues,mountedSteps,mountedTicks,otherModeLeafExact:true,currencyAndInventoryExact:true});
 const backup=buildBackup(store.getState()),saved=professionDepthReadBackup(backup);assert.deepEqual(IS_DEMO?saved.data.demo.professionDepth:saved.data.professionDepth,leaf(store));
 const preserved=JSON.stringify(leaf(store));store.dispatch({type:'professionDepth/restore',payload:{mode:PLAY_MODE,text:'bad'}});assert.equal(JSON.stringify(leaf(store)),preserved);
 const foreign=JSON.parse(backup);foreign.mode=IS_DEMO?'normal':'demo';assert.throws(()=>professionDepthReadBackup(JSON.stringify(foreign)));
 store.dispatch(loadSave(saved.data));assert.equal(JSON.stringify(leaf(store)),preserved);
 const broken=structuredClone(saved.data);(IS_DEMO?broken.demo.professionDepth:broken.professionDepth).paths.builder.riding.mounted=true;
 assert.throws(()=>store.dispatch(loadSave(broken)));assert.equal(JSON.stringify(leaf(store)),preserved);
 record('Current public backup/load codec round-trips and rejects bad, foreign and inconsistent restores');
 unbind();scene.shutdown();assert(!scene.professionDepthRigs);assert.equal(scene.playerArt.visible,true);
 for(const key of ['opening:professionDepth-rod','opening:professionDepth-amal-horse']){const images=FixtureImage.made.filter(image=>image.originalTexture===key);assert(images.length>0);assert(images.every(image=>image.destroyed));}
 record('Actual scene enter/draw/destroy callbacks bind and remove both rigs');
 const uiStore=makeStore();globalThis.__PROFESSION_DEPTH_FIXTURE_STORE__=uiStore;const uiScene=makeScene(uiStore);goTo(uiScene,uiStore,'calligrapher');
 const view=professionDepthCompletePreviewStoreView(uiStore,{demo:IS_DEMO});assert.strictEqual(view.getState(),view.getState());
 let guide=0,closed=0;const moment={professionDepthPath:'calligrapher',map:uiScene.map.id};let ui;
 await act(async()=>{ui=render(<ProfessionMoment store={uiStore} demo={IS_DEMO} moment={moment} audio={{stop(){}}} physical={()=>runtime.professionDepthCompletePreviewPhysical(uiScene,uiStore.getState())} onGuide={()=>guide++} onClose={()=>closed++}/>);});
 assert(!ui.container.textContent.includes('letterworkshop'));assert(!ui.container.textContent.includes('source fixture'));assert(!ui.container.textContent.includes('bounded return'));
 const current=leaf(uiStore).revision;
 if(IS_DEMO){await act(async()=>fireEvent.click(ui.getByRole('button',{name:'Skip this check for demo'})));assert.equal(leaf(uiStore).revision,current+1);assert.equal(uiStore.getState().demo.opening.words,undefined);}
 else{let button=ui.getByRole('button',{name:'Start this apprenticeship'});assert(button.disabled);await act(async()=>fireEvent.click(ui.getByRole('button',{name:/Hear the complete/})));await act(async()=>{FixtureAudio.made.at(-1).onended();await Promise.resolve();});assert(!button.disabled);await act(async()=>fireEvent.click(button));assert.equal(leaf(uiStore).revision,current);assert(ui.getByRole('alert'));
  await act(async()=>installFixtureWords(uiStore));await act(async()=>fireEvent.click(ui.getByRole('button',{name:/Hear the complete/})));await act(async()=>{FixtureAudio.made.at(-1).onended();await Promise.resolve();});button=ui.getByRole('button',{name:'Start this apprenticeship'});assert(!button.disabled);await act(async()=>fireEvent.click(button));assert.equal(leaf(uiStore).revision,current+1);assert(uiStore.getState().crafting.professions.calligrapher);
 }
 await act(async()=>fireEvent.click(ui.getByRole('button',{name:'Walk to the next work'})));assert.equal(guide,1);
 await act(async()=>fireEvent.click(ui.getByRole('button',{name:'Return to the world'})));assert.equal(closed,1);
 await act(async()=>ui.unmount());cleanup();assert.equal(professionDepthCompletePreviewModels(PLAY_MODE),null);
 record('Actual connected React screen delivers callbacks and keeps raw map IDs out of its text');
 return {mode:PLAY_MODE,cases:sourceRows,sourceFixturesOnly:true,fixtureLearnerRecordsEarned:false,fixtureStoryParentEarned:false,phaserCanvasRendered:false,actualBrowser:false,actualPlayed:false,ownerAcceptance:false};
}
`;

export async function checkProfession(layerPin,name='source-01'){
  assert(/^[a-z][a-z0-9-]{1,40}$/.test(name));
  const startedAtUTC=new Date().toISOString(),layer=JSON.parse(await pin(layerPin));assert(layerPin.path.startsWith(OUT+'/'));
  const ctx=await context(layer.parent,layer.focusLayer),sources=new Map([...ctx.source,...layer.files.map(row=>[row.file,row])]);
  for(const row of layer.files){const original=await ctx.resolve(row.file);assert.equal(row.beforeSHA256??null,original?.sha256??null);await pin({path:row.candidate,sha256:row.afterSHA256});}
  for(const row of layer.media)await pin({path:row.candidate,sha256:row.sha256});
  const directory=path.posix.dirname(layerPin.path)+'/proof/'+name,parsers=[],loaded=new Map();
  for(const row of layer.files.filter(row=>row.beforeSHA256!==row.afterSHA256)){
    const code=(await pin({path:row.candidate,sha256:row.afterSHA256})).toString();
    if(row.file.endsWith('.json'))JSON.parse(code);else await transform(code,{loader:row.file.endsWith('.jsx')?'jsx':'js',jsx:'automatic',format:'esm',target:'firefox128',logLevel:'silent'});
    parsers.push({file:row.file,sha256:row.afterSHA256,parsed:true});
  }
  const storeText=(await pin({path:sources.get('src/store/store.js').candidate,sha256:sources.get('src/store/store.js').afterSHA256})).toString(),expression=storeText.match(/^const rootReducer = (.+);$/m)?.[1];assert(expression?.includes('withProfessionDepthCompletePreview'));
  let fixture=FIXTURE.replace('__ACTUAL_ROOT_EXPRESSION__',expression);
  if(!sources.has('src/data/oasis/focusJourneysCompletePreviewRuntime.js'))fixture=fixture.replace("import {focusJourneysCompleteRootReducer} from 'src/data/oasis/focusJourneysCompletePreviewRuntime.js';\n",'');
  const entry=await writeNew(directory+'/source-fixture-entry.jsx',fixture);
  const fixtures=[];
  try{
    for(const mode of ['normal','demo']){
      const boundaryStore="export const store={getState:()=>globalThis.__PROFESSION_DEPTH_FIXTURE_STORE__.getState(),dispatch:a=>globalThis.__PROFESSION_DEPTH_FIXTURE_STORE__.dispatch(a)};export const persistor={flush:async()=>{}};";
      const phaser="import {EventEmitter} from 'node:events';class Scene{constructor(key){this.key=key;}}export default {Scene,Events:{EventEmitter},Scenes:{Events:{SHUTDOWN:'shutdown'}}};";
      const plugin={name:'bounded-profession-source-fixture',setup(api){
        const logical=async file=>{for(const candidate of path.posix.extname(file)?[file]:[file,file+'.js',file+'.jsx',file+'.json']){if(sources.has(candidate))return candidate;try{await fs.access(path.join(ROOT,candidate));return candidate;}catch(error){if(error.code!=='ENOENT')throw error;}}throw Error('Missing ordinary source fixture dependency '+file);};
        api.onResolve({filter:/.*/},async args=>{
          if(args.path==='phaser')return{path:'phaser',namespace:'fixture-boundary'};
          if(args.path.startsWith('src/'))return{path:await logical(args.path),namespace:'profession-source'};
          if(args.path===path.join(ROOT,entry.path))return{path:entry.path,namespace:'profession-source'};
          if(args.namespace==='profession-source'&&args.path.startsWith('.'))return{path:await logical(path.posix.normalize(path.posix.join(path.posix.dirname(args.importer),args.path))),namespace:'profession-source'};
          if(!args.path.startsWith('.')&&!path.isAbsolute(args.path))return{path:args.path,external:true};
        });
        api.onLoad({filter:/.*/,namespace:'fixture-boundary'},()=>({contents:phaser,loader:'js'}));
        api.onLoad({filter:/.*/,namespace:'profession-source'},async args=>{
          if(args.path==='src/store/store.js')return{contents:boundaryStore,loader:'js'};
          const row=sources.get(args.path),input=args.path===entry.path?entry:row?{path:row.candidate,sha256:row.afterSHA256}:await ref(args.path),bytes=await pin(input);
          loaded.set(args.path,{file:args.path,...input,bytes:bytes.length});return{contents:bytes.toString(),loader:args.path.endsWith('.json')?'json':args.path.endsWith('.jsx')?'jsx':'js'};
        });
      }};
      const built=await build({absWorkingDir:ROOT,entryPoints:[path.join(ROOT,entry.path)],bundle:true,write:false,format:'esm',platform:'node',target:'node22',jsx:'automatic',define:{'import.meta.env':JSON.stringify({BASE_URL:'/',DEV:false,PROD:true})},plugins:[plugin],logLevel:'warning',metafile:true});
      assert.equal(built.errors.length,0);assert.equal(built.outputFiles.length,1);assert(built.outputFiles[0].contents.length<16*1024*1024,'Bound the source fixture bundle');
      const bundle=await writeNew(directory+'/'+mode+'-source-fixture.mjs',Buffer.from(built.outputFiles[0].contents));
      const dom=new JSDOM('<!doctype html><html><body></body></html>',{url:'https://private-source.invalid/?mode='+mode,pretendToBeVisual:true});
      globalThis.window=dom.window;globalThis.document=dom.window.document;globalThis.HTMLElement=dom.window.HTMLElement;globalThis.IS_REACT_ACT_ENVIRONMENT=true;
      const result=await import(pathToFileURL(path.join(ROOT,bundle.path)).href);const cases=await result.runFixture();fixtures.push({...cases,bundle,sourceFixtureBytes:built.outputFiles[0].contents.length});
      dom.window.close();
    }
  }finally{stop();}
  const receipt={schemaVersion:1,kind:'bounded-real-profession-source-callback-receipt',layer:layerPin,parent:layer.parent,base:BASE,startedAtUTC,finishedAtUTC:new Date().toISOString(),actualSourceChildPID:process.pid,actualExecArgv:process.execArgv,actualCwd:process.cwd(),sourceFixtureEntry:entry,parsers,loadedSourceRows:[...loaded.values()].sort((a,b)=>a.file.localeCompare(b.file)),fixtures,totalCases:fixtures.reduce((sum,row)=>sum+row.cases.length,0),reserveBytes:1610612736,freeBytesAfter:await capacity(),actualProductBuild:false,actualBrowser:false,actualPlayed:false,actualOwnerSaveReads:0,actualOwnerSaveWrites:0,ownerAcceptance:false,qualifiedAcceptance:false,nativeHumanAcceptance:false,published:false};
  const proof=await writeNew(directory+'/source-callback-receipt.json',receipt);return{proof,sourceCases:receipt.totalCases,parsers:parsers.length,actualBrowser:false,actualBuild:false};
}
if(process.argv[1]===fileURLToPath(import.meta.url)){assert([4,5].includes(process.argv.length));console.log(JSON.stringify(await checkProfession({path:process.argv[2],sha256:process.argv[3]},process.argv[4]||'source-01')));}
