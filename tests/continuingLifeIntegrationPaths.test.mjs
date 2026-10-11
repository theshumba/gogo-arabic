import {test} from 'node:test';import assert from 'node:assert/strict';import {configureStore} from '@reduxjs/toolkit';
import {continuingLifeIntegrationRootReducer} from '../src/data/oasis/continuingLifeIntegrationState.js';
import {continuingLifePlayerRoot,continuingLifeWorkTarget} from '../src/data/oasis/continuingLifeCommands.js';
import {continuingLifeSkipThunk} from '../src/data/oasis/continuingLifeDemoCommands.js';
import {continuingLifeFixture,continuingLifePose} from '../src/data/oasis/__tests__/continuingLifeFixtures.js';
import {CONTINUING_LIFE_PATHS} from '../src/data/oasis/continuingLifeLines.js';
import {freshContinuingLife,validateContinuingLife} from '../src/data/oasis/continuingLife.js';
import {continuingLifeFixtureHome} from '../src/data/oasis/continuingLifeDemo.js';
import {continuingLifeIntegrationCodec} from '../scripts/continuingLifeIntegrationCodec.mjs';
// Explicit authored demo source fixtures, not genuine normal teaching, end callbacks or played parents.
const codec=await continuingLifeIntegrationCodec('demo');
for(const profile of ['beginner','letters','reader'])await test('finite public demo skips carry exact stock/retained accounts across all four paths '+profile,()=>{
 const initial=continuingLifeFixture(profile);delete initial.continuingLife;initial.demo={profile,opening:{...initial.opening},continuingLife:freshContinuingLife('demo',profile),continuingLifeHomeFixture:continuingLifeFixtureHome()};
 const parent=(root=initial,a)=>a.type==='fixture/pose'?{...root,demo:{...root.demo,opening:{...root.demo.opening,...a.payload}}}:root;
 const store=configureStore({reducer:continuingLifeIntegrationRootReducer(parent,{demo:true}),middleware:g=>g({serializableCheck:false,immutableCheck:false})}),before=structuredClone(store.getState());let actions=0;
 for(const path of Object.keys(CONTINUING_LIFE_PATHS)){
  let budget=20;
  while(store.getState().demo.continuingLife.paths[path].phase!=='complete'&&budget--){
   const player=continuingLifePlayerRoot(store.getState(),true),leaf=player.continuingLife,p=leaf.paths[path],target=p.phase==='work'?continuingLifeWorkTarget(leaf,path):CONTINUING_LIFE_PATHS[path].target,physical=continuingLifePose(player,target);
   store.dispatch({type:'fixture/pose',payload:{map:player.opening.map,position:player.opening.position}});
   assert.equal(store.dispatch(continuingLifeSkipThunk(path,leaf.revision,()=>physical,true)),true);actions++;
  }
  const leaf=store.getState().demo.continuingLife,p=leaf.paths[path];assert.equal(p.phase,'complete');assert.ok(p.original);assert.ok(p.corrected);assert.equal(p.settings,2);assert.equal(p.held,null);assert.equal(p.placed,0);assert.ok(p.work.length>0);
  if(['visit','ramadan'].includes(path))assert.equal(p.returned,2);
  if(['ramadan','eid'].includes(path)){assert.equal(p.schedule.ownerChosen,true);assert.equal(p.schedule.realReligiousDate,false);}
 }
 const after=store.getState();assert.equal(actions,24);assert.equal(Object.hasOwn(after,'continuingLife'),false);for(const k of ['opening','home','oasisJourney','inventory','player','companions','professionDepth'])assert.deepEqual(after[k],before[k]);
 validateContinuingLife(after.demo.continuingLife,{mode:'demo',profile,root:{...after,home:after.demo.continuingLifeHomeFixture}});
 assert.deepEqual(codec.native.readBackup(codec.native.buildBackup(after)).data.demo.continuingLife,after.demo.continuingLife);
 const leaf=after.demo.continuingLife;assert.equal(store.dispatch(continuingLifeSkipThunk('home',leaf.revision,()=>null,true)),false);assert.deepEqual(store.getState(),after);
 store.dispatch({type:'continuingLife/demoReset'});assert.deepEqual(store.getState().demo.continuingLife,freshContinuingLife('demo',profile));for(const k of ['opening','home','oasisJourney','inventory','player'])assert.deepEqual(store.getState()[k],before[k]);
});
