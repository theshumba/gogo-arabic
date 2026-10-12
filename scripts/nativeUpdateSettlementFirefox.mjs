// Root-only outer entry. It preserves the frozen inner gates and separately records every transition.
import fs from 'node:fs/promises';
import fsSync from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {registerHooks} from 'node:module';
import {pathToFileURL} from 'node:url';
import {ROOT,sha,nativeUpdateSettlementGuard,nativeUpdateSettlementPaths} from './nativeUpdateSettlementPrepare.mjs';
const preflightOnly=process.argv.slice(2).includes('--preflight');assert.deepEqual(process.argv.slice(2),preflightOnly?['--preflight']:[]);
const plan=process.env.GOGO_NATIVE_RESTORE_PLAN;assert(plan?.startsWith('.local/nativeUpdateSettlement/root-plans/')&&!plan.split('/').includes('..'));
const planBytes=await fs.readFile(path.resolve(ROOT,plan));assert.equal(sha(planBytes),process.env.GOGO_NATIVE_RESTORE_PLAN_SHA256);const config=JSON.parse(planBytes),manifest=await nativeUpdateSettlementGuard(config),row=manifest.rows.find(row=>row.file===nativeUpdateSettlementPaths.entry),loaded=[];
const entryURL=pathToFileURL(path.resolve(ROOT,row.file)).href;
const hook=registerHooks({load(url,context,next){const actual=new URL(url);actual.search='';actual.hash='';if(actual.href!==entryURL)return next(url,context);assert.equal(sha(fsSync.readFileSync(path.resolve(ROOT,row.file))),row.canonicalSHA256);assert.equal(sha(fsSync.readFileSync(path.resolve(ROOT,row.priorCandidate))),row.priorCandidateSHA256);const bytes=fsSync.readFileSync(path.resolve(ROOT,row.candidate));assert.equal(sha(bytes),row.loadedSHA256);loaded.push(row);return{format:'module',source:bytes.toString(),shortCircuit:true};}});
let returned=false;
try{
 // The sparse entry successor explicitly accepts the new namespace; all old prefix checks remain.
 await import(entryURL);assert.deepEqual(loaded,[row]);returned=true;
}finally{
 hook.deregister();
 const provenance={rootPlan:plan,rootPlanSHA256:sha(planBytes),retainedBoundaryEntryOverride:config.nativeRestoreBoundary.entryOverride,declaredSettlementEntryOverride:row,loadedEntryOverrides:loaded,retainedInnerOverridesDeclared:true,actualEntryReturned:returned,readOnlyPreflight:preflightOnly,driverResultUnmodified:true,actualPlayerAcceptance:false,performanceComparison:'pending independent uncontended baseline',published:false};
 if(!preflightOnly){const output=path.resolve(ROOT,config.output);if(output.startsWith(path.join(ROOT,'.local/nativeStreamingApplication/runs')+path.sep)&&await fs.stat(output).catch(()=>null))await fs.writeFile(path.join(output,'native-update-settlement-actual-loaded-provenance.json'),JSON.stringify(provenance,null,2)+'\n',{flag:'wx'});}
 console.log(JSON.stringify(provenance));
}
