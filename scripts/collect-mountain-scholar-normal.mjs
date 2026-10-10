// Collect actual completed visits. Retain historical harness hashes separately.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {normalEvidenceDir} from './normal-evidence-paths.mjs';
import {MOUNTAIN_SCHOLAR_WORDS,MOUNTAIN_SCHOLAR_PREVIOUS_PAGES} from '../src/data/oasis/mountainScholarCurriculum.js';
import {validateMountainScholarPredecessor,assertMountainScholarEarlierPreserved} from './mountainScholar-browser-evidence.mjs';
import {wordModality,modalityStrength} from '../src/data/opening/learning.js';

const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const read=async p=>JSON.parse(await fs.readFile(p,'utf8'));
const hashFile=async p=>sha(await fs.readFile(p));
const harness='scripts/mountainScholar-normal-firefox.mjs';
const historicalCommit='8d46270512908851c2e91b6b6241361949e7edf9';
const historical=execFileSync('git',['show',historicalCommit+':'+harness]);
const current=await fs.readFile(harness);
const actionBytes=bytes=>{
 const text=bytes.toString('utf8'),start=text.indexOf('const times='),end=text.indexOf('const requestRecovery=');
 assert.equal(text.split('const times=').length,2);assert.equal(text.split('const requestRecovery=').length,2);
 assert(start>=0&&end>start,'Capture the complete original actual UI action sequence');return Buffer.from(text.slice(start,end));
};
assert.deepEqual(actionBytes(current),actionBytes(historical),'Every actual UI, clock, lesson, recall, trial, folio, restore and travel action is unchanged');
const allowedHistoricalHash=sha(historical),compatibility=[];
async function exactSourceCohort(sources,label){
 for(const[p,h]of Object.entries(sources)){
  const actual=await hashFile(p);if(actual===h)continue;
  assert.equal(p,harness,'Any runtime or other helper mismatch requires a new actual journey: '+label+' '+p);
  assert.equal(h,allowedHistoricalHash,'Only the exact preserved original normal harness is eligible');
  compatibility.push({receipt:label,path:p,historicalCommit,historicalSHA256:h,currentSHA256:actual,actualPlayerActionsByteExact:true,delta:'Strict registered HTTP validation, failure observations and additional evidence fields only',historicalSourceHashesRetained:true});
 }
}
const profiles=[],rawHashes={};
const terminalLedger=await read('.local/complete-game-evidence/mountain-scholar-same-player-compatibility/actual-terminal-receipts.json');
for(const profile of ['reader','letters','beginner']){
 const dir=normalEvidenceDir('mountain-scholar',profile),result=await read(dir+'/result.json');
 const terminal=terminalLedger.normal.find(row=>row.profile===profile);assert(terminal?.actualObservedToolExitCode===0);
 assert.equal(terminal.resultSHA256,await hashFile(dir+'/result.json'));
 assert.equal((await fs.readFile(dir+'/exit-code.txt','utf8')).trim(),'0');assert.equal(result.browser,'Firefox');assert.equal(result.profile,profile);
 assert.deepEqual(result.errors,[]);assert.deepEqual(result.failed,[]);
 await exactSourceCohort(result.sourceHashes,profile);
 for(const[p,h]of Object.entries(result.assetHashes))assert.equal(await hashFile(p),h,'Registered media remain exact');
 const priorBytes=await fs.readFile(result.actualPassCheckpoint),prior=validateMountainScholarPredecessor(JSON.parse(priorBytes),profile);
 assert.equal(sha(priorBytes),result.actualPassCheckpointSHA256);
 const passDir=path.dirname(result.actualPassCheckpoint),passResult=await read(passDir+'/result.json');
 assert.equal((await fs.readFile(passDir+'/exit-code.txt','utf8')).trim(),'0');assert.equal(await hashFile(passDir+'/result.json'),result.actualPassResultSHA256);
 assert.equal(passResult.profile,profile);assert.deepEqual(passResult.errors,[]);assert.equal(passResult.onePassNoSixthPage,true);
 const taught=await read(dir+'/taught-state.json'),recalled=await read(dir+'/recalled-state.json'),trial=await read(dir+'/trial-state.json'),page=await read(dir+'/page-state.json');
 assert.equal(result.currentTaughtModalityWords,189);assert.equal(result.currentDelayedIndependentRecalls,189);assert.equal(result.perfectTrialAnswers,189);
 for(const id of MOUNTAIN_SCHOLAR_WORDS){
  const modality=wordModality(recalled.opening,id),t=taught.opening.words[id]?.modalities?.[modality],r=recalled.opening.words[id]?.modalities?.[modality];
  assert(t?.taughtAt&&r?.taughtAt&&r.delayedRecallAt&&r.lastCorrect,'Current independent modality '+id);
  assert(modalityStrength(r,result.explicitRecallClock.recallAt)>=.97,'Actual saved 97% delayed recall '+id);
 }
 assert.deepEqual(trial.oasisJourney.campaign.pages,MOUNTAIN_SCHOLAR_PREVIOUS_PAGES,'The perfect trial does not collect the folio');
 assert.equal(trial.opening.facts.mountainMasterPassed,true);
 const master=trial.opening.trialHistory.filter(t=>t.district==='mountainMaster');assert.equal(master.length,1);assert.equal(master[0].status,'passed');assert.deepEqual(master[0].missed,[]);
 assert.deepEqual(page.oasisJourney.campaign.pages,[...MOUNTAIN_SCHOLAR_PREVIOUS_PAGES,'mountain_village']);
 assertMountainScholarEarlierPreserved(page,prior);
 for(const key of ['words','letters','trialHistory'])assert.deepEqual(page.opening[key],trial.opening[key],'Separate page collection preserves learning '+key);
 for(const key of ['separateNearbyPageCollection','idempotentSixthPage','oldPagesAndUnrelatedWordsPreserved','pagePreservesWordsLettersAndTrialHistory','normalLocalAndIndexedDbExactAcrossDemoAndRecovery','artFailureRemovedAndOpeningRecovered','negativeFixturesNotUsedToEarnPage'])assert.equal(result[key],true,key);
 assert.equal(result.recapsRequired,false);assert.equal(result.explicitModelEndedCallbacks,true);assert.equal(result.canvasRecovery.renderer,1);assert(result.actualHTTPArtFailures.length>0);
 assert(result.restores.some(r=>r.index===48&&r.reload));assert(result.restores.some(r=>r.index===73&&r.actualPublicBackupExportAndImport));
 const partial=await read(dir+'/partial-state.json');assert.equal(partial.opening.trial.index,48);
 const backups=[];
 for(const[name,index]of [['actual-Mountain-scholar-73-answer-public-backup.json',73],['actual-earned-sixth-page-public-backup.json',null]]){
  const backup=await read(dir+'/'+name);assert.equal(backup.mode,'normal');assert.equal(backup.format,'gogo-arabic-save');
  const decoded=JSON.parse(Buffer.from(backup.data,'base64').toString('utf8'));
  if(index!==null)assert.equal(decoded.opening.trial.index,index);else assert.deepEqual(decoded.oasisJourney.campaign.pages,page.oasisJourney.campaign.pages);
  backups.push({path:dir+'/'+name,sha256:await hashFile(dir+'/'+name),actualPublicExportAndImport:true});
 }
 if(profile==='beginner'){
  assert.equal(result.httpGuardSourceSHA256,await hashFile('scripts/mountainScholar-http-responses.mjs'));
  assert.deepEqual(result.httpResponseGuard.unexpectedHTTPResponses,[]);assert.equal(result.httpResponseGuard.actualPartialMedia.length,189);
  for(const row of result.httpResponseGuard.actualPartialMedia){assert.equal(row.actualCompleteHTTPStatus,200);assert.equal(row.actualCompleteSHA256,await hashFile('public/assets/opening/audio/'+row.file));}
 }
 for(const name of ['result.json','taught-state.json','recalled-state.json','partial-state.json','trial-state.json','page-state.json'])rawHashes[dir+'/'+name]=await hashFile(dir+'/'+name);
 profiles.push({profile,observedToolSessionId:terminal.sessionId,observedToolExitCode:0,actualPassParentSHA256:result.actualPassCheckpointSHA256,actualResultSHA256:terminal.resultSHA256,actualPageStateSHA256:rawHashes[dir+'/page-state.json'],taughtCurrentModality:189,delayedIndependentRecalls:189,perfectMasterAnswers:189,separateFolioCollection:true,idempotent:true,earlierWorldReturn:result.earlierWorldRoute,restores:result.restores,backups,successfulModelEnds:'Explicit synthetic callbacks, not real native listening evidence',recallClock:'Explicit fixture',humanLearning:'pending'});
}
const publicPath='.local/complete-game-evidence/gogo-mountain-scholar-public-canvas-ready-silent/result.json',publicProof=await read(publicPath);
assert.equal(terminalLedger.public.actualObservedToolExitCode,0);assert.equal(terminalLedger.public.resultSHA256,await hashFile(publicPath));
assert.equal((await fs.readFile(path.dirname(publicPath)+'/exit-code.txt','utf8')).trim(),'0');await exactSourceCohort(publicProof.sourceHashes,'compiled-public');
assert.equal(publicProof.buildVersion,'12dff2d0a40c');assert.equal(publicProof.distSW_SHA256,await hashFile('dist/sw.js'));
assert.equal(publicProof.publicControlsOnly,true);assert.equal(publicProof.developmentHooksAbsent,true);assert.deepEqual(publicProof.errors,[]);assert.deepEqual(publicProof.failed,[]);
let passAccepted=false;try{passAccepted=(await read('docs/complete-game/mountain-pass-normal-evidence.json')).acceptance.passDistrictAccepted===true;}catch{}
const receipt={version:1,status:passAccepted?'Three actual completed normal scholar visits and sixth pages with current Pass acceptance':'Three actual completed normal scholar visits, awaiting whole current Pass acceptance',currentBuild:'12dff2d0a40c',normalProfiles:profiles,public:{path:publicPath,sha256:await hashFile(publicPath),observedToolSessionId:terminalLedger.public.sessionId,observedToolExitCode:0,actualCompiledControls:true,realSilentAcceleratedModels:true},normalPlayerActionsByteExactAcrossHistoricalHarnessDelta:true,historicalSourceCompatibility:compatibility,rawHashes,actualSixthPageHeldByAllThreeProfiles:true,aggregateAcceptance:{acceptedDistricts:passAccepted?36:35,acceptedPages:passAccepted?6:5,sixthPageAccepted:passAccepted,wholeGameGoal:'active',published:false},qualifiedNativeOwnerAndLearnerAcceptance:'pending',releaseReady:false};
await fs.writeFile('docs/complete-game/mountainScholar-normal-evidence.json',JSON.stringify(receipt,null,2)+'\n');
console.log(JSON.stringify({actualNormalProfiles:profiles.length,actual189WordMasters:profiles.length,actualSeparateSixthPages:profiles.length,historicalHarnessUIActionsByteExact:true,aggregateAcceptance:receipt.aggregateAcceptance}));
