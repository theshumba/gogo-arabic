// Exact sparse successors only. No original or prior private candidate is rewritten.
import assert from 'node:assert/strict';
export function nativeUpdateSettlementJourneyRecipe(original){
 let result=original;const edits=[];
 const replace=(before,after,label)=>{assert.equal(result.split(before).length,2,label);result=result.replace(before,after);edits.push({label,before,after});};
 replace("import {nativeRestoreIntegrationResolveOffer} from './nativeRestoreIntegrationUpdateFlow.mjs';","import {createNativeUpdateSettlement} from './nativeUpdateSettlementFlow.mjs';\nimport {nativeUpdateSettlementObserveRegistration} from './nativeUpdateSettlementObserve.mjs';",'Import only the new observation and bounded settlement helpers');
 replace("const route=(name='',mode='normal')=>new URL(name+'?mode='+mode,url).href;","const route=(name='',mode='normal')=>new URL(name+'?mode='+mode,url).href;\n  const settleUpdate=createNativeUpdateSettlement({page:()=>page,cohort,baseURL:url.href,evidence:result.offlineUpdateChoices});",'Separate ephemeral settlement state, retaining all result keys');
 replace('const ready=async map=>{await nativeRestoreIntegrationResolveOffer(page,{cohort,baseURL:url.href,evidence:result.offlineUpdateChoices});',"const ready=async map=>{await settleUpdate('document-ready');",'Await actual registration and the offered update before document guidance');
 replace("async function installed(){await page.waitForFunction(()=>Boolean(navigator.serviceWorker?.controller)","async function installed(){await settleUpdate('installation-boundary');await page.waitForFunction(()=>Boolean(navigator.serviceWorker?.controller)",'Preserve original installed proof after actual lifecycle settlement');
 replace("const publicMenu=async mode=>{await coastalArrivalDrainNavigation(page);","const publicMenu=async mode=>{await settleUpdate('before-public-save-load');await coastalArrivalDrainNavigation(page);",'Settle only actual offers before public navigation');
 replace("async function keepPlace(){await page.getByRole('button'","async function keepPlace(){await settleUpdate('before-place-download');await page.getByRole('button'",'Settle an offered update before later pack download');
 replace('async function travel(step){const active=',"async function travel(step){await settleUpdate('before-physical-travel:'+step.id);const active=",'Settle an offered update before later real pointer travel');
 replace('page=await context.newPage();await silenceFirefoxPage(page);','page=await context.newPage();await silenceFirefoxPage(page);await nativeUpdateSettlementObserveRegistration(page,{baseURL:url.href});','Observe actual app registration before the first goto, preserving Firefox silence');
 replace('result.initialWorker=await installed();result.actualInstalled=true;','result.initialWorker=await installed();result.actualInstalled=true;await settleUpdate(\'before-first-cold-offline-pointer\');','Finish real offer settlement while online before the first cold pointer');
 // Every independent draw, pack, backup, selected clip, pageerror and request guard stays exact.
 return {candidate:result,edits};
}
export function nativeUpdateSettlementEntryRecipe(original){
 let result=original;const edits=[];
 const replace=(before,after,label)=>{assert.equal(result.split(before).length,2,label);result=result.replace(before,after);edits.push({label,before,after});};
 result="import {nativeUpdateSettlementEntryDriver} from './nativeUpdateSettlementPrepare.mjs';\n"+result;edits.push({label:'Add the exact new driver declaration guard',before:'',after:"import {nativeUpdateSettlementEntryDriver} from './nativeUpdateSettlementPrepare.mjs';\n"});
 replace("plan?.startsWith('.local/nativeRestoreIntegration/root-plans/')&&!plan.split('/').includes('..')","(plan?.startsWith('.local/nativeRestoreIntegration/root-plans/')||plan?.startsWith('.local/nativeUpdateSettlement/root-plans/'))&&!plan.split('/').includes('..')",'Admit the separately guarded new plan namespace while retaining the original plan check');
 replace('const proposal=JSON.parse(proposalBytes),overrides=proposal.driverRows.map(r=>({...r,originalSHA256:r.beforeSHA256,loadedSHA256:r.afterSHA256}));','const proposal=JSON.parse(proposalBytes),retainedInnerOverrides=proposal.driverRows.map(r=>({...r,originalSHA256:r.beforeSHA256,loadedSHA256:r.afterSHA256}));\nconst settlement=await nativeUpdateSettlementEntryDriver(config),overrides=retainedInnerOverrides.map(row=>row.file===settlement.file?{...row,candidate:settlement.candidate,afterSHA256:settlement.loadedSHA256,loadedSHA256:settlement.loadedSHA256,retainedInnerOverride:row,settlementDriver:true}:row);','Declare retained frozen inner overrides separately from the sparse journey successor');
 replace('overrides.push({...review,beforePath:review.file});','retainedInnerOverrides.push({...review,beforePath:review.file});overrides.push({...review,beforePath:review.file});','Retain the exact existing scheduled-review override independently');
 replace('loadedOverrides:loaded,originalCanonicalSourcesUnchanged:true','loadedOverrides:loaded,retainedInnerOverrides,declaredSettlementDriver:settlement,originalCanonicalSourcesUnchanged:true','Record exact effective and retained inner provenance without modifying result.json');
 return {candidate:result,edits};
}
