// Prepare exact private helper/driver derivatives against the unchanged played host.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {GUIDED_BOATYARD_ROOT,guidedBoatyardSHA,guidedBoatyardAppliedHost as v4Host} from './guidedBoatyardPrepareV4.mjs';
export {GUIDED_BOATYARD_ROOT,guidedBoatyardSHA};
export const GUIDED_BOATYARD_MANIFEST='.local/guidedBoatyard/preparation5/manifest.json';
const V4_MANIFEST='.local/guidedBoatyard/preparation4/manifest.json',V4_SHA='a93fb5d09754fca93ca604cd05c30ab8be9454d946f323ededa556747293feba';
const BASELINE='.local/guidedBoatyard/diagnosis5/protected-before.json',BASELINE_SHA='aade6055d6825442417bb6ba79dcf05882021165bf4f5dd190c6f7d59c7a7d0e';
const read=file=>fs.readFile(path.join(GUIDED_BOATYARD_ROOT,file));
const sha=guidedBoatyardSHA;
export async function guidedBoatyardAppliedHost(){
 const host=await v4Host(),bytes=await read(V4_MANIFEST);assert.equal(sha(bytes),V4_SHA);
 const parent=JSON.parse(bytes);assert.deepEqual(parent.host,host);
 for(const[file,hash]of Object.entries(parent.executables))assert.equal(sha(await read(file)),hash,file);
 for(const row of parent.rows){assert.equal(sha(await read(row.file)),row.originalSHA256);assert.equal(sha(await read(row.retained)),row.originalSHA256);assert.equal(sha(await read(row.candidate)),row.loadedSHA256);}
 return host;
}
const movement=` async function approach(id,person=false,warp=false){
  let expectedMap;
  for(let n=0;n<60;n++){
   await settle();const root=await state(),o=await opening();
   if(warp&&expectedMap&&o.map===expectedMap){await ready(expectedMap);return;}
   const map=getOpeningMap(o.map,o.facts||{},root.oasisLife,root.villageLife,root.oasisJourney),target=(person?map.people:map.interactions).find(t=>t.id===id);assert(target,'Actual registered native target '+id);
   if(warp){assert(target.warp,'Actual registered public portal '+id);expectedMap=target.warp.to;}
   const frame=await guidedBoatyardMovementFrame(page,{opening});
   // Close can resume an existing public walk. Re-read its actual pose before planning.
   if(frame.closedReviewCount)continue;
   const plan=guidedBoatyardApproachPlan(map,o.position,target,frame);await page.mouse.click(plan.point.x,plan.point.y);
   if(plan.kind==='movement')await page.waitForTimeout(300);
   const outcome=await guidedBoatyardPointerOutcome(page,{opening,beforeOpening:o,intent:plan.kind==='target'?(warp?'warp':'target'):'movement',expectedMap});
   if(outcome.kind==='review-retry')continue;
   if(plan.kind==='target'){if(warp)await ready(expectedMap);return;}
  }
  throw Error('Public pointer could not reach '+id+' within sixty actual movement attempts');
 }
 async function moveTo(goal){
  for(let attempt=0;attempt<60;attempt++){
   await settle();const root=await state(),o=await opening();if(o.position.x===goal.x&&o.position.y===goal.y)return;
   const map=getOpeningMap(o.map,o.facts||{},root.oasisLife,root.villageLife,root.oasisJourney),frame=await guidedBoatyardMovementFrame(page,{opening});
   if(frame.closedReviewCount)continue;
   const plan=guidedBoatyardCarryPlan(map,o.position,goal,frame);await page.mouse.click(plan.point.x,plan.point.y);await page.waitForTimeout(300);
   await guidedBoatyardPointerOutcome(page,{opening,beforeOpening:o,intent:'movement'});
  }
  throw Error('Actual public carry pointer route did not reach its target within sixty attempts');
 }
`;
export function deriveGuidedBoatyardHelperV5(text){
 const start=text.indexOf(' async function approach(id,person=false,warp=false){'),end=text.indexOf(' async function walkTo(destination)',start);
 assert(start>=0&&end>start,'Require exact original approach and moveTo span');
 assert.equal(text.split(' async function approach(').length-1,1);assert.equal(text.split(' async function moveTo(').length-1,1);
 const prefix="import {guidedBoatyardMovementFrame,guidedBoatyardPointerOutcome} from './guidedBoatyardControlsV5.mjs';\nimport {guidedBoatyardApproachPlan,guidedBoatyardCarryPlan} from './guidedBoatyardMotionV5.mjs';\n";
 return{candidate:prefix+text.slice(0,start)+movement+text.slice(end),derivation:{originalMovementSpanSHA256:sha(Buffer.from(text.slice(start,end))),newMovementSpanSHA256:sha(Buffer.from(movement)),unchangedOriginalPrefixSHA256:sha(Buffer.from(text.slice(0,start))),unchangedOriginalSuffixSHA256:sha(Buffer.from(text.slice(end))),actualPublicPointerEvents:true,maximumPointerAttempts:60}};
}
export async function prepareGuidedBoatyard(){
 const host=await guidedBoatyardAppliedHost(),baselineBytes=await read(BASELINE);assert.equal(sha(baselineBytes),BASELINE_SHA);
 const baseline=JSON.parse(baselineBytes);for(const row of baseline.files)assert.equal(sha(await read(row.file)),row.sha256,row.file);
 const directory=path.dirname(path.join(GUIDED_BOATYARD_ROOT,GUIDED_BOATYARD_MANIFEST));assert.equal(await fs.stat(directory).catch(()=>null),null,'Keep any previous preparation intact');
 const definitions=[
  {file:'scripts/coastalBoatyardBrowserHelpers.mjs',hash:'72f8a8078c64e30afb2c97d59079893598a54f281922906d3e265bddde4c7af5',derive:deriveGuidedBoatyardHelperV5},
  {file:'scripts/coastalBoatyardFirefoxDriver.mjs',hash:'4ea23b41bc1fc833c07c1780e4155367b48b375264fc89cf985ba139b575e6f7',derive(text){const needle="out='.local/coastalBoatyard/player/'+mode+'-'+profile+'-'+variant";assert.equal(text.split(needle).length-1,1);return{candidate:text.replace(needle,'out=process.env.GOGO_GUIDED_BOATYARD_OUTPUT'),derivation:{freshPrivateOutputOnly:true,originalJourneyAndLearningUnchanged:true}};}}
 ];
 const rows=[];
 for(const definition of definitions){const before=await read(definition.file);assert.equal(sha(before),definition.hash);const derived=definition.derive(before.toString()),candidate=Buffer.from(derived.candidate),base='.local/guidedBoatyard/preparation5/',retained=base+'before/'+definition.file,file=base+'candidates/'+definition.file;
  for(const p of [retained,file])await fs.mkdir(path.dirname(path.join(GUIDED_BOATYARD_ROOT,p)),{recursive:true});
  await fs.writeFile(path.join(GUIDED_BOATYARD_ROOT,retained),before,{flag:'wx'});await fs.writeFile(path.join(GUIDED_BOATYARD_ROOT,file),candidate,{flag:'wx'});
  rows.push({file:definition.file,originalSHA256:definition.hash,retained,candidate:file,loadedSHA256:sha(candidate),originalDiskSourceUnchanged:true,derivation:derived.derivation});
 }
 const executableFiles=['scripts/guidedBoatyardTargetsV3.mjs','scripts/guidedBoatyardControlsV5.mjs','scripts/guidedBoatyardMotionV5.mjs','scripts/guidedBoatyardPrepareV5.mjs','scripts/guidedBoatyardFirefoxV5.mjs','scripts/guidedBoatyardPrepareV4.mjs','scripts/silent-firefox.mjs','scripts/recordWholeGoalProcess.mjs'],executables={};
 for(const file of executableFiles)executables[file]=sha(await read(file));
 const v4=JSON.parse(await read(V4_MANIFEST)),runtimeProvenancePins={[V4_MANIFEST]:V4_SHA,...v4.executables};
 for(const row of v4.rows){runtimeProvenancePins[row.retained]=row.originalSHA256;runtimeProvenancePins[row.candidate]=row.loadedSHA256;}
 const manifest={schemaVersion:1,version:5,host,rows,executables,runtimeProvenancePins,protectedSourceOnlyBaseline:{file:BASELINE,sha256:BASELINE_SHA,files:baseline.fileCount},atomicMovementFrame:true,modalAbsenceAndGuideAndControlsOneDOMSnapshot:true,currentlyVisibleMultiTileSelectionUsesActualSceneTargetAt:true,originalRequestedTargetAtModuleUnchanged:true,originalAuthoredBFSAndCollisionRules:true,maximumRecognizedPublicReviewClosesPerFrame:4,maximumPointerAttemptsPerApproachOrCarry:60,transitionTimeoutMilliseconds:5000,postPointerPolls:40,postPointerPollMilliseconds:150,recognizedPostPointerReviewRequiresResampleAndRetry:true,unknownDialogsNeverAutomaticallyClosed:true,learningBeforePointerAndBeforeAndAfterCloseVerified:true,publicMovementOnly:true,sceneStoreClockWrites:false,creditedLearning:false,privateV4ProductCloseDeferralApplied:false,actualPlayerAcceptance:false,published:false};
 await fs.writeFile(path.join(GUIDED_BOATYARD_ROOT,GUIDED_BOATYARD_MANIFEST),JSON.stringify(manifest,null,2)+'\n',{flag:'wx'});
 return{manifest:GUIDED_BOATYARD_MANIFEST,sha256:sha(await read(GUIDED_BOATYARD_MANIFEST)),rows:rows.length,executableFiles:executableFiles.length,host,protectedBeforeFiles:baseline.fileCount,actualPlayerAcceptance:false,published:false};
}
if(process.argv[1]===fileURLToPath(import.meta.url))console.log(JSON.stringify(await prepareGuidedBoatyard()));
