// Root-only outer loader. The original canonical helper pins stay separate from effective bytes.
import fs from 'node:fs/promises';
import fsSync from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {registerHooks} from 'node:module';
import {pathToFileURL} from 'node:url';
import {ROOT,sha,nativeLifecycleAwaitGuard,nativeLifecycleAwaitPaths} from './nativeLifecycleAwaitPrepare.mjs';
const preflightOnly=process.argv.slice(2).includes('--preflight');assert.deepEqual(process.argv.slice(2),preflightOnly?['--preflight']:[]);
const plan=process.env.GOGO_NATIVE_RESTORE_PLAN;assert(plan?.startsWith('.local/nativeLifecycleAwait/root-plans/')&&!plan.split('/').includes('..'));
const planBytes=await fs.readFile(path.resolve(ROOT,plan));assert.equal(sha(planBytes),process.env.GOGO_NATIVE_RESTORE_PLAN_SHA256);const config=JSON.parse(planBytes),manifest=await nativeLifecycleAwaitGuard(config),rows=new Map(manifest.rows.map(row=>[pathToFileURL(path.resolve(ROOT,row.file)).href,row])),loaded=[];
const hook=registerHooks({load(url,context,next){const u=new URL(url);u.search='';u.hash='';const row=rows.get(u.href);if(!row)return next(url,context);assert.equal(sha(fsSync.readFileSync(path.resolve(ROOT,row.file))),row.canonicalSHA256);assert.equal(sha(fsSync.readFileSync(path.resolve(ROOT,row.priorCandidate))),row.priorCandidateSHA256);const bytes=fsSync.readFileSync(path.resolve(ROOT,row.candidate));assert.equal(sha(bytes),row.loadedSHA256);loaded.push(row);return{format:'module',source:bytes.toString(),shortCircuit:true};}});
let returned=false;
try{await import(pathToFileURL(path.resolve(ROOT,nativeLifecycleAwaitPaths.entry)).href);assert.deepEqual(loaded.map(row=>row.file).sort(),(preflightOnly?[nativeLifecycleAwaitPaths.entry]:[nativeLifecycleAwaitPaths.entry,nativeLifecycleAwaitPaths.observe]).sort());assert.equal(new Set(loaded.map(row=>row.file)).size,loaded.length);returned=true;}
finally{
 hook.deregister();const provenance={rootPlan:plan,rootPlanSHA256:sha(planBytes),separateLifecycleDeclaration:config.nativeLifecycleAwait,retainedSettlementEntryOverride:manifest.rows[1].priorCandidate,declaredEffectiveEntryOverride:manifest.rows[1],declaredEffectiveObserveOverride:manifest.rows[0],loadedEffectiveOverrides:loaded,retainedInnerHelperPins:config.helperPins,innerConfigExtraDeclarationRemovedOnly:true,canonicalObserveSHA256:manifest.rows[0].canonicalSHA256,effectiveObserveSHA256:manifest.rows[0].loadedSHA256,actualEntryReturned:returned,readOnlyPreflight:preflightOnly,driverResultUnmodified:true,actualPlayerAcceptance:false,performanceComparison:'pending independent uncontended baseline',published:false};
 if(!preflightOnly){const output=path.resolve(ROOT,config.output);if(output.startsWith(path.join(ROOT,'.local/nativeStreamingApplication/runs')+path.sep)&&await fs.stat(output).catch(()=>null))await fs.writeFile(path.join(output,'native-lifecycle-await-actual-loaded-provenance.json'),JSON.stringify(provenance,null,2)+'\n',{flag:'wx'});}console.log(JSON.stringify(provenance));
}
