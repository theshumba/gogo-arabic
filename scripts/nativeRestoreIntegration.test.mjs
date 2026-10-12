import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {configureStore} from '@reduxjs/toolkit';
import React,{act} from 'react';
import {createRoot} from 'react-dom/client';
import {JSDOM} from 'jsdom';
import {nativeRestoreIntegrationTestGraph,nativeRestoreIntegrationReadyPredicate} from './nativeRestoreIntegrationHarness.mjs';
const baseline=JSON.parse(await fs.readFile('.local/nativeRestoreIntegration/baseline.json'));
const phase=process.env.NATIVE_RESTORE_INTEGRATION_PHASE||'before';
const initial={store:null,flush:async()=>{}};
const normal=await nativeRestoreIntegrationTestGraph({phase,mode:'normal',host:initial});
function configure(data,flush){const store=configureStore({reducer:normal.withLoadSave(s=>s||{}),preloadedState:structuredClone(data),middleware:g=>g({serializableCheck:false,immutableCheck:false}),devTools:false});return{store,flush};}
async function withEnvironment(host,callback,mode='normal'){
 const old=globalThis.window,oldHost=globalThis.__NATIVE_RESTORE_INTEGRATION_TEST_HOST__,assignments=[];
 globalThis.__NATIVE_RESTORE_INTEGRATION_TEST_HOST__=host;globalThis.window={location:{search:'?mode='+mode,assign:url=>assignments.push(url)},sessionStorage:{getItem:()=>mode,setItem(){}}};
 try{return await callback(assignments);}finally{globalThis.window=old;globalThis.__NATIVE_RESTORE_INTEGRATION_TEST_HOST__=oldHost;}
}
test('genuine completed public Arrival save resumes its native counciltent through /opening, retaining every loaded slice',async()=>{
 const text=await fs.readFile(baseline.genuinePublicBackups.reader.backup,'utf8'),save=normal.readBackup(text),before=structuredClone(save.data);assert.equal(before.opening.map,'counciltent');assert.equal(before.opening.started,true);assert.equal(before.opening.facts.roadOpen,true);assert.equal(before.oasisLife.town,null);assert.equal(before.oasisJourney.campaign.pages.length,6);
 const host=configure(before,async()=>{});await withEnvironment(host,async urls=>{await normal.applySave(save.data);assert.deepEqual(urls,['/opening?mode=normal']);assert.deepEqual(host.store.getState(),before);assert.deepEqual(save.data,before);});
});
test('genuine letters and beginner backups keep all earlier learning, trial, world and unrelated fields in native restore',async()=>{
 for(const profile of ['letters','beginner']){const save=normal.readBackup(await fs.readFile(baseline.genuinePublicBackups[profile].backup,'utf8')),before=structuredClone(save.data),host=configure(before,async()=>{});await withEnvironment(host,async urls=>{await normal.applySave(save.data);assert.deepEqual(urls,['/opening?mode=normal']);assert.deepEqual(host.store.getState(),before);assert.equal(host.store.getState().opening.profile,profile);});}
});
test('native restore does not navigate before actual flush completion and does not navigate after a flush failure',async()=>{
 const save=normal.readBackup(await fs.readFile(baseline.genuinePublicBackups.reader.backup,'utf8'));let finish;const flush=new Promise(resolve=>finish=resolve),host=configure(save.data,()=>flush);
 await withEnvironment(host,async urls=>{const running=normal.applySave(save.data);await Promise.resolve();assert.deepEqual(urls,[]);finish();await running;assert.deepEqual(urls,['/opening?mode=normal']);});
 const failed=configure(save.data,async()=>{throw Error('file-only injected quota failure');});await withEnvironment(failed,async urls=>{await assert.rejects(normal.applySave(save.data),/quota failure/);assert.deepEqual(urls,[]);assert.deepEqual(failed.store.getState(),save.data);});
});
test('new native routing preserves unknown fields inside saved records instead of normalizing or granting progress',async()=>{
 const data=normal.readBackup(await fs.readFile(baseline.genuinePublicBackups.reader.backup,'utf8')).data;data.settings.futureDevicePreference={version:57,notes:['retained original']};data.opening.futureLearningObservation={raw:['unverified'],credited:false};const before=structuredClone(data),host=configure(before,async()=>{});
 await withEnvironment(host,async urls=>{await normal.applySave(data);assert.deepEqual(host.store.getState(),before);assert.deepEqual(data,before);assert.deepEqual(urls,['/opening?mode=normal']);});
});
test('readiness waits without throwing before a real native renderer/view/map/lastDraw exists',async()=>{
 const ready=await nativeRestoreIntegrationReadyPredicate(phase),old=globalThis.window;
 try{for(const window of [{__WORLD_RUNTIME_EVIDENCE__:{nativeView:()=>undefined}}, {__WORLD_RUNTIME_EVIDENCE__:{nativeView:()=>null}}, {__WORLD_RUNTIME_EVIDENCE__:{nativeView:()=>({})}}, {__WORLD_RUNTIME_EVIDENCE__:{nativeView:()=>({map:{id:'counciltent'}})}}, {}, undefined]){globalThis.window=window;assert.equal(ready('counciltent'),false);}}finally{globalThis.window=old;}
});
test('readiness still requires actual matching fresh completed draw and stopped native movement',async()=>{
 const ready=await nativeRestoreIntegrationReadyPredicate(phase),old=globalThis.window,view={map:{id:'counciltent'},lastDraw:{map:'counciltent',monotonicMs:performance.now()},motion:null};
 try{globalThis.window={__WORLD_RUNTIME_EVIDENCE__:{nativeView:()=>view}};assert.equal(ready('counciltent'),true);assert.equal(ready('backlanes'),false);view.motion={moving:true};assert.equal(ready('counciltent'),false);view.motion=null;view.lastDraw.map='backlanes';assert.equal(ready('counciltent'),false);view.lastDraw.map='counciltent';view.lastDraw.monotonicMs=performance.now()-3000;assert.equal(ready('counciltent'),false);}finally{globalThis.window=old;}
});
test('genuine public demo restore resumes the native world while the normal store remains outside its mode',async()=>{
 const demo=await nativeRestoreIntegrationTestGraph({phase,mode:'demo',host:initial}),text=await fs.readFile(baseline.genuinePublicBackups.public.backup,'utf8'),save=demo.readBackup(text),before=structuredClone(save.data),host=configure(before,async()=>{});
 assert.equal(save.mode,'demo');assert.throws(()=>normal.readBackup(text),/other play mode/);
 await withEnvironment(host,async urls=>{await demo.applySave(save.data);assert.deepEqual(urls,['/opening?mode=demo']);assert.deepEqual(host.store.getState(),before);},'demo');
});
async function mountDOM(host,Component,callback){
 const dom=new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>',{url:'http://127.0.0.1:3199/save-load?mode=normal'}),previous={window:globalThis.window,document:globalThis.document,HTMLElement:globalThis.HTMLElement,act:globalThis.IS_REACT_ACT_ENVIRONMENT,host:globalThis.__NATIVE_RESTORE_INTEGRATION_TEST_HOST__},urls=[];
 const navigation={href:dom.window.location.href,origin:dom.window.location.origin,search:dom.window.location.search,assign:url=>urls.push(url)};
 globalThis.window=new Proxy(dom.window,{get:(target,key)=>key==='location'?navigation:Reflect.get(target,key,target)});globalThis.document=dom.window.document;globalThis.HTMLElement=dom.window.HTMLElement;globalThis.IS_REACT_ACT_ENVIRONMENT=true;globalThis.__NATIVE_RESTORE_INTEGRATION_TEST_HOST__=host;
 let root;try{root=createRoot(dom.window.document.getElementById('root'));await act(async()=>root.render(React.createElement(Component,{onClose(){}})));await callback(dom,urls);}finally{await act(async()=>{await new Promise(resolve=>setTimeout(resolve,2700));});if(root)await act(async()=>root.unmount());dom.window.close();globalThis.window=previous.window;globalThis.document=previous.document;globalThis.HTMLElement=previous.HTMLElement;globalThis.IS_REACT_ACT_ENVIRONMENT=previous.act;globalThis.__NATIVE_RESTORE_INTEGRATION_TEST_HOST__=previous.host;}
}
test('actual mounted public Save / Load file control restores a genuine backup and waits for persistence before native navigation',async()=>{
 const text=await fs.readFile(baseline.genuinePublicBackups.reader.backup,'utf8'),data=normal.readBackup(text).data;let finish,flushed=false;const flush=new Promise(resolve=>finish=()=>{flushed=true;resolve();}),host=configure(data,()=>flush);
 await mountDOM(host,normal.SaveLoadMenu,async(dom,urls)=>{const input=dom.window.document.querySelector('input[aria-label="Choose a backup file to restore"]');assert(input);Object.defineProperty(input,'files',{configurable:true,value:[{text:async()=>text}]});await act(async()=>{input.dispatchEvent(new dom.window.Event('change',{bubbles:true}));await Promise.resolve();});assert(dom.window.document.body.textContent.includes('Restoring'));assert.equal(flushed,false);assert.deepEqual(urls,[]);await act(async()=>{finish();await flush;});assert.deepEqual(urls,['/opening?mode=normal']);assert.deepEqual(host.store.getState(),data);});
});
test('actual mounted public file control rejects a cross-mode genuine backup without changing the loaded game',async()=>{
 const text=await fs.readFile(baseline.genuinePublicBackups.public.backup,'utf8'),data=normal.readBackup(await fs.readFile(baseline.genuinePublicBackups.reader.backup,'utf8')).data,host=configure(data,async()=>{assert.fail('Rejected backup cannot flush')});
 await mountDOM(host,normal.SaveLoadMenu,async(dom,urls)=>{const input=dom.window.document.querySelector('input[aria-label="Choose a backup file to restore"]');Object.defineProperty(input,'files',{configurable:true,value:[{text:async()=>text}]});await act(async()=>{input.dispatchEvent(new dom.window.Event('change',{bubbles:true}));await Promise.resolve();});assert(dom.window.document.body.textContent.includes('other play mode'));assert.deepEqual(urls,[]);assert.deepEqual(host.store.getState(),data);});
});
test('an offline offer is dismissed only for the exact pinned active edition, and a different active edition requires its pinned waiting download',async()=>{
 const flow=await import('./nativeRestoreIntegrationUpdateFlow.mjs').catch(error=>{if(error.code==='ERR_MODULE_NOT_FOUND')return null;throw error;});assert(flow,'A source/shell-validated public offline update choice is required');
 const expected={sourceCohort:'a'.repeat(64),shellVersion:'b'.repeat(64)},different={sourceCohort:'c'.repeat(64),shellVersion:'d'.repeat(64)};
 assert.equal(flow.nativeRestoreIntegrationUpdateDecision({current:expected,waiting:different},expected),'keep-matching-edition');
 assert.equal(flow.nativeRestoreIntegrationUpdateDecision({current:different,waiting:expected},expected),'download-pinned-update');
 assert.equal(flow.nativeRestoreIntegrationUpdateDecision({current:null,waiting:expected},expected),'download-pinned-update');
 assert.throws(()=>flow.nativeRestoreIntegrationUpdateDecision({current:different,waiting:different},expected),/matching pinned/);
 assert.throws(()=>flow.nativeRestoreIntegrationUpdateDecision({current:null,waiting:null},expected),/matching pinned/);
 assert.throws(()=>flow.nativeRestoreIntegrationUpdateDecision({current:{...expected,shellVersion:'invalid'},waiting:different},expected));
});
