import {test} from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs/promises';import {configureStore} from '@reduxjs/toolkit';
import {continuingLifeIntegrationGraph} from '../scripts/continuingLifeIntegrationGraph.mjs';
import {continuingLifeIntegrationRootReducer} from '../src/data/oasis/continuingLifeIntegrationState.js';
import {nativeRuntimeEditionRootReducer,nativeRuntimeEditionCommit} from '../src/services/continuingLifeIntegrationCommit.js';
import {nativeRuntimeEditionRevision} from '../src/services/continuingLifeIntegrationAccess.js';
import {continuingLifeIntegrationCodec} from '../scripts/continuingLifeIntegrationCodec.mjs';
import {continuingLifeCompile} from '../src/data/oasis/continuingLifeScene.js';
const edition='current231',opening=(await continuingLifeIntegrationGraph(edition,'src/store/slices/openingSlice.js')).exports.default,demo=(await continuingLifeIntegrationGraph(edition,'src/store/slices/demoSlice.js')).exports.default;
const normalCodec=await continuingLifeIntegrationCodec('normal'),initial=normalCodec.native.readBackup(await fs.readFile('.local/complete-game-evidence/coastal-arrival-delivery-reruns/resumed-after-checkpoint-d9a1b01-20261011T111358Z/evidence/gogo-coastal-arrival-reader-warehouse-first/actual-coastal-arrival-backup.json','utf8')).data;
const base=JSON.parse(await fs.readFile('.local/nativeOfflineIntegration/preparation12/current231/source/src/services/nativeRuntimeEditionCurrent.json','utf8'));
for(const mode of ['normal','demo'])await test('real candidate pose reducers and owned atomic root preserve all unrelated records '+mode,()=>{
 // Metadata-only expanded demo catalogue, no media/played parent acceptance. Normal uses real prep12 catalogue.
 const raw=mode==='demo'?{...base,maps:{...base.maps,...continuingLifeCompile().maps}}:base;
 const parent=(s=initial,a)=>({...s,opening:opening(s.opening,a),demo:demo(s.demo,a)});
 const wrapped=continuingLifeIntegrationRootReducer(parent,{demo:mode==='demo'}),store=configureStore({reducer:nativeRuntimeEditionRootReducer(wrapped,[raw],{demo:mode==='demo'}),middleware:g=>g({serializableCheck:false,immutableCheck:false})}),before=store.getState();
 const map=mode==='demo'?'continuingLifehome':before.opening.map,position=mode==='demo'?{x:12,y:21,dir:'up'}:before.opening.position,expected=nativeRuntimeEditionRevision(before,mode==='demo'),action={type:mode==='demo'?'demo/setDemoOpeningPosition':'opening/setOpeningPosition',payload:{map,position}};
 nativeRuntimeEditionCommit(store,raw,mode==='demo',{map,position},[action],expected,raw.sourceCohort);const after=store.getState();
 assert.deepEqual((mode==='demo'?after.demo.opening:after.opening).position,position);assert.equal((mode==='demo'?after.demo.opening:after.opening).map,map);
 for(const k of Object.keys(before).filter(k=>!['opening','demo','continuingLife'].includes(k)))assert.equal(after[k],before[k]);assert.equal(mode==='demo'?after.opening:after.demo,mode==='demo'?before.opening:before.demo);
 const stable=store.getState();assert.throws(()=>nativeRuntimeEditionCommit(store,raw,mode==='demo',{map,position},[action],'stale',raw.sourceCohort),/context/);assert.equal(store.getState(),stable);
});
