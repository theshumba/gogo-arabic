// Root-owned outer entry loader. The frozen inner preflight/journey/review hooks remain exact.
import fs from 'node:fs/promises';
import fsSync from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {registerHooks} from 'node:module';
import {pathToFileURL} from 'node:url';
import {ROOT,sha,nativeRestoreBoundaryGuard,nativeRestoreBoundaryPaths} from './nativeRestoreBoundaryPrepare.mjs';
const preflightOnly=process.argv.slice(2).includes('--preflight');assert.deepEqual(process.argv.slice(2),preflightOnly?['--preflight']:[]);
const plan=process.env.GOGO_NATIVE_RESTORE_PLAN;assert(plan?.startsWith('.local/nativeRestoreIntegration/root-plans/')&&!plan.split('/').includes('..'));
const planBytes=await fs.readFile(path.resolve(ROOT,plan));assert.equal(sha(planBytes),process.env.GOGO_NATIVE_RESTORE_PLAN_SHA256);const config=JSON.parse(planBytes),proposal=await nativeRestoreBoundaryGuard(config),row=proposal.entryOverride;
const entryURL=pathToFileURL(path.resolve(ROOT,nativeRestoreBoundaryPaths.entry)).href,loaded=[];
const hook=registerHooks({load(url,context,next){const u=new URL(url);u.search='';u.hash='';if(u.href!==entryURL)return next(url,context);assert.equal(sha(fsSync.readFileSync(path.resolve(ROOT,row.file))),row.originalSHA256);const bytes=fsSync.readFileSync(path.resolve(ROOT,row.candidate));assert.equal(sha(bytes),row.loadedSHA256);loaded.push(row);return {format:'module',source:bytes.toString(),shortCircuit:true};}});
let returned=false;
try{await import(entryURL);assert.deepEqual(loaded,[row]);returned=true;}
finally{
 hook.deregister();const provenance={rootPlan:plan,rootPlanSHA256:sha(planBytes),declaredEntryOverride:row,loadedEntryOverrides:loaded,actualEntryReturned:returned,readOnlyPreflight:preflightOnly,frozenInnerOverridesUnchanged:true,driverResultUnmodified:true,actualPlayerAcceptance:false,performanceComparison:'pending independent uncontended baseline',published:false};
 if(!preflightOnly){const output=path.resolve(ROOT,config.output);if(output.startsWith(path.join(ROOT,'.local/nativeStreamingApplication/runs')+path.sep)&&await fs.stat(output).catch(()=>null))await fs.writeFile(path.join(output,'native-restore-boundary-actual-loaded-provenance.json'),JSON.stringify(provenance,null,2)+'\n',{flag:'wx'});}
 console.log(JSON.stringify(provenance));
}
