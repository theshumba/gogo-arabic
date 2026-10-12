// Root-only plan allocation after the genuine new source/worker/shell compile admission.
import fs from 'node:fs/promises';import path from 'node:path';import assert from 'node:assert/strict';
import {ROOT,NS,sha,pin,SOURCE4_CONTROLS_PLAN} from './nativePlayableOverlayCompositionCoreV2.mjs';
import {nativePlayableOverlayCompositionManifest} from './nativePlayableOverlayCompositionPrepareV2.mjs';
import {nativePlayableOverlayDeclaration,nativeDownloadControlsGuard} from './nativePlayableOverlayCompositionAdmissionV2.mjs';
import {nativePackStorageContinuationManifest,nativePackStorageContinuationDeclaration} from './nativePackStorageContinuationPrepare.mjs';
export async function nativePlayableOverlayCompositionRootPlan(name,{cohort,preparedSource,rootClosedTool},baseURL){
 assert.equal(process.env.NATIVE_PLAYABLE_OVERLAY_V2_ROOT_PLAN,'1','Root explicitly allocates this future actual plan');assert(/^[A-Za-z0-9_-]+$/.test(name));const {m,hash}=await nativePlayableOverlayCompositionManifest(),{m:pack,hash:packHash}=await nativePackStorageContinuationManifest(),config=JSON.parse(await pin(SOURCE4_CONTROLS_PLAN));
 config.output='.local/nativeStreamingApplication/runs/native-settlement-lifecycle-saved-route-download-controls-reader-playable-overlay-v2-'+name;config.baseURL=baseURL;config.rootParallelProfileIsolation.nativeOrigin=baseURL;config.appliedCohort=cohort;config.nativePackStorage=nativePackStorageContinuationDeclaration(pack,packHash);config.nativePlayableOverlayComposition=nativePlayableOverlayDeclaration(m,hash,{cohort,preparedSource,rootClosedTool});await nativeDownloadControlsGuard(config);
 const directory=NS+'/root-plans/'+name;await assert.rejects(fs.access(path.join(ROOT,directory)));await fs.mkdir(path.join(ROOT,directory),{recursive:true});const file=directory+'/reader-playable-overlay-v2-authorized-plan.json';await fs.writeFile(path.join(ROOT,file),JSON.stringify(config,null,2)+'\n',{flag:'wx'});return{plan:file,sha256:sha(await fs.readFile(path.join(ROOT,file))),output:config.output,baseURL,actualWholeJourney:false,published:false};
}
if(process.argv[1]===new URL(import.meta.url).pathname){assert.equal(process.argv.length,5);console.log(JSON.stringify(await nativePlayableOverlayCompositionRootPlan(process.argv[2],JSON.parse(await fs.readFile(path.resolve(ROOT,process.argv[3]))),process.argv[4])));}
