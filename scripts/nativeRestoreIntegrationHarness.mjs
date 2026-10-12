// File-only test graph. Only browser persistence/worker primitives are supplied by fixtures.
import fs from 'node:fs/promises';
import path from 'node:path';
import {build} from 'esbuild';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
export const nativeRestoreIntegrationTestRoot=path.resolve(path.dirname(new URL(import.meta.url).pathname),'..');
let sequence=0;const fixtureSession=randomUUID();
export async function nativeRestoreIntegrationTestGraph({phase='before',mode='normal',host}){
 assert(['before','after'].includes(phase));assert(['normal','demo'].includes(mode));
 const root=nativeRestoreIntegrationTestRoot,baseline=JSON.parse(await fs.readFile(root+'/.local/nativeRestoreIntegration/baseline.json')),
  source=path.join(root,baseline.sourceRoot),overrides=new Map();
 if(phase==='after')overrides.set(path.join(source,'src/services/applySave.js'),await fs.readFile(root+'/.local/nativeRestoreIntegration/candidates/src/services/applySave.js','utf8'));
 const storeFile=path.join(source,'src/store/store.js');
 const plugin={name:'native-restore-file-only-fixture',setup(api){api.onLoad({filter:/\.(js|jsx)$/},a=>{
  if(a.path===storeFile)return{contents:'const host=()=>globalThis.__NATIVE_RESTORE_INTEGRATION_TEST_HOST__;export const store={getState:()=>host().store.getState(),dispatch:a=>host().store.dispatch(a)};export const persistor={flush:()=>host().flush()};export const nativeRuntimeEditionAtomicInstalled='+JSON.stringify(baseline.nativeIndex.sha256===undefined?'':JSON.parse(fsSync.readFileSync(path.join(root,baseline.nativeIndex.path))).sourceCohort)+';',loader:'js'};
  if(overrides.has(a.path))return{contents:overrides.get(a.path),loader:'js',resolveDir:path.dirname(a.path)};
 });}};
 const entry=`export{applySave}from'./src/services/applySave.js';export{readBackup,buildBackup,migrateState,loadSlot}from'./src/services/saveManager.js';export{withLoadSave,loadSave}from'./src/store/loadSave.js';export{default as SaveLoadMenu}from'./src/components/SaveLoad/SaveLoadMenu.jsx';export{default as UpdatePrompt}from'./src/services/NativeOfflineIntegrationUpdatePrompt.jsx';export{installNativeOfflineIntegration,closeNativeOfflineIntegration,nativeOfflineIntegrationWaitingDownload,nativeOfflineIntegrationApplyUpdate}from'./src/services/nativeOfflineIntegrationRegistration.js';export{nativeRuntimeEditionIndex}from'./src/services/nativeRuntimeEditionIndex.js';export{worldContentPacksStorage}from'./src/services/worldContentPacksStorage.js';export{nativeOfflineIntegrationUpdateManifest,nativeOfflineIntegrationCompletedPlace}from'./src/services/nativeOfflineIntegrationActivation.js';export{PLAY_MODE}from'./src/services/playMode.js';`;
 const out=path.join(root,'.local/nativeRestoreIntegration/graphs',phase+'-'+mode+'-'+fixtureSession+'-'+(++sequence)+'.mjs');
 const result=await build({stdin:{contents:entry,resolveDir:source},bundle:true,format:'esm',platform:'node',jsx:'automatic',packages:'external',write:false,outfile:out,loader:{'.css':'empty'},define:{'import.meta.env.BASE_URL':JSON.stringify('/'),'import.meta.env.DEV':'false'},plugins:[plugin],logLevel:'silent'});
 await fs.mkdir(path.dirname(out),{recursive:true});await fs.writeFile(out,result.outputFiles[0].contents,{flag:'wx'});
 const prior=globalThis.window,priorHost=globalThis.__NATIVE_RESTORE_INTEGRATION_TEST_HOST__;
 globalThis.window={location:{search:'?mode='+mode,href:'http://127.0.0.1:3199/save-load?mode='+mode},sessionStorage:{getItem:()=>mode,setItem(){}}};
 globalThis.__NATIVE_RESTORE_INTEGRATION_TEST_HOST__=host;
 try{return await import(pathToFileURL(out).href);}finally{globalThis.window=prior;globalThis.__NATIVE_RESTORE_INTEGRATION_TEST_HOST__=priorHost;}
}
import fsSync from 'node:fs';
export async function nativeRestoreIntegrationReadyPredicate(phase='before'){
 const root=nativeRestoreIntegrationTestRoot,file=root+'/.local/nativeRestoreIntegration/'+(phase==='before'?'before':'candidates')+'/scripts/nativeStreamingApplicationJourney.mjs',source=await fs.readFile(file,'utf8');
 const start=source.indexOf('await page.waitForFunction(map=>{'),end=source.indexOf('},map,{timeout:60000});',start);assert(start>=0&&end>start,'Actual native readiness predicate');
 return Function('return ('+source.slice(start+'await page.waitForFunction('.length,end+1)+');')();
}
