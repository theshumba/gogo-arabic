// Root-owned launch only, with explicit loaded-source provenance and a fresh private output.
import fs from 'node:fs/promises';
import fsSync from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {registerHooks} from 'node:module';
import {pathToFileURL} from 'node:url';
import {nativeRestoreIntegrationRoot as ROOT,nativeRestoreIntegrationSHA as sha} from './nativeRestoreIntegrationPrepare.mjs';
const preflightOnly=process.argv.slice(2).includes('--preflight');assert.deepEqual(process.argv.slice(2),preflightOnly?['--preflight']:[],'Only the explicit read-only preflight option is supported');
const plan=process.env.GOGO_NATIVE_RESTORE_PLAN;assert(plan?.startsWith('.local/nativeRestoreIntegration/root-plans/')&&!plan.split('/').includes('..'));
const planBytes=await fs.readFile(path.join(ROOT,plan));assert.equal(sha(planBytes),process.env.GOGO_NATIVE_RESTORE_PLAN_SHA256);const config=JSON.parse(planBytes);assert.equal(config.rootSerialLaunchAuthorized,true);
const proposalBytes=await fs.readFile(path.join(ROOT,config.nativeRestoreIntegration.proposal.path));assert.equal(sha(proposalBytes),config.nativeRestoreIntegration.proposal.sha256);const proposal=JSON.parse(proposalBytes),overrides=proposal.driverRows.map(r=>({...r,originalSHA256:r.beforeSHA256,loadedSHA256:r.afterSHA256}));
const review=config.rootNodeReviewContinuation;assert(review?.file==='scripts/guidedBoatyardControlsV2.mjs');assert.equal(review.originalSHA256,'8cb53e7f69bde4596a7a4f3063cfd3eb6220818cab68e7c423b9d20e5b126f67');assert.equal(review.loadedSHA256,'c1a738b3e404ec31245d623402a66251e367ee911c8c841416e269847a65579e');overrides.push({...review,beforePath:review.file});
const replacements=new Map(),loaded=[];
for(const row of overrides){assert.equal(sha(await fs.readFile(path.join(ROOT,row.beforePath))),row.originalSHA256);assert.equal(sha(await fs.readFile(path.join(ROOT,row.candidate))),row.loadedSHA256);assert(row.candidate.startsWith('.local/'));replacements.set(pathToFileURL(path.join(ROOT,row.file)).href,row);}
const output=path.resolve(ROOT,config.output);assert(output.startsWith(path.join(ROOT,'.local/nativeStreamingApplication/runs/')+path.sep));await assert.rejects(fs.access(output));
const hook=registerHooks({load(url,context,next){const u=new URL(url);u.search='';u.hash='';const row=replacements.get(u.href);if(!row)return next(url,context);assert.equal(sha(fsSync.readFileSync(path.join(ROOT,row.beforePath))),row.originalSHA256);const bytes=fsSync.readFileSync(path.join(ROOT,row.candidate));assert.equal(sha(bytes),row.loadedSHA256);loaded.push(row);return{format:'module',source:bytes.toString(),shortCircuit:true};}});
let returned=false;
try{
 if(preflightOnly){
  const {nativeStreamingApplicationPreflight}=await import('./nativeStreamingApplicationPreflight.mjs');await nativeStreamingApplicationPreflight(config);
  assert.equal(loaded.length,1);assert.equal(loaded[0].file,'scripts/nativeStreamingApplicationPreflight.mjs');await assert.rejects(fs.access(output));
  console.log(JSON.stringify({rootPlan:plan,rootPlanSHA256:sha(planBytes),compiledCohort:config.appliedCohort,actualPreflightReturned:true,loadedOverrides:loaded,actualBrowser:0,outputCreated:false,published:false}));
 }else{const {runNativeStreamingApplication}=await import('./nativeStreamingApplicationJourney.mjs');await runNativeStreamingApplication(config);assert.equal(loaded.length,3);returned=true;console.log(JSON.stringify({rootPlan:plan,rootPlanSHA256:sha(planBytes),result:config.output+'/result.json',actualJourneyReturned:true,published:false}));}
}
finally{hook.deregister();if(!preflightOnly&&await fs.stat(output).catch(()=>null))await fs.writeFile(path.join(output,'native-restore-actual-loaded-provenance.json'),JSON.stringify({rootPlan:plan,rootPlanSHA256:sha(planBytes),loadedOverrides:loaded,originalCanonicalSourcesUnchanged:true,driverResultUnmodified:true,actualJourneyReturned:returned,creditedLearning:false,performanceComparison:'pending independent uncontended baseline',published:false},null,2)+'\n',{flag:'wx'});}
