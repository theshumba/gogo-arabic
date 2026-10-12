// A genuine whole eighth-Scholar parent is separate from the source-only definition kernel.
import assert from 'node:assert/strict';
import {PALACE_ENDING_REGISTRATION_PAGES as PAGES,PALACE_ENDING_REGISTRATION_PROFILES as PROFILES,palaceEndingRegistrationBytes as bytes,palaceEndingRegistrationJSON as json,palaceEndingRegistrationSHA as sha,palaceEndingRegistrationPrivateFile as privateFile,palaceEndingRegistrationFrozenData,palaceEndingRegistrationRejectFixture as rejectFixture} from './palaceEndingRegistration-io.mjs';

export function palaceEndingRegistrationScholarState(prior,profile,k){
 rejectFixture(prior);assert(PROFILES.includes(profile));assert.equal(prior.opening?.profile,profile);
 assert.equal(k.PALACE_SCHOLAR_WORDS.length,178);assert.equal(new Set(k.PALACE_SCHOLAR_WORDS).size,178);
 assert(k.palaceScholarPrerequisites(prior),'All six genuine reported Palace stories and retained perfect district histories are required');
 const trial=k.palaceScholarPassed(prior),leaf=k.validatePalaceScholar(prior.oasisJourney?.palaceScholar);
 assert(trial,'The genuine separate perfect palaceMaster history is required');
 assert.equal(trial.district,'palaceMaster');assert.equal(trial.status,'passed');assert.deepEqual(trial.missed,[]);
 assert.equal(prior.opening.facts.royalMasterPassed,true);assert.notEqual(prior.opening.trial?.status,'active');
 assert.equal(leaf.met,true);assert.equal(leaf.demoTrialPassed,false);
 assert.deepEqual(Object.keys(leaf.pageReceipt||{}).sort(),['at','demo','folio','trialId','world']);
 assert.equal(leaf.pageReceipt.world,'royal_palace');assert.equal(leaf.pageReceipt.folio,'palaceScholar-folio-card');
 assert.equal(leaf.pageReceipt.demo,false);assert.equal(leaf.pageReceipt.trialId,trial.id);
 assert(Number.isFinite(leaf.pageReceipt.at)&&leaf.pageReceipt.at>=trial.completedAt,'The eighth page must be collected after its matching actual master pass');
 assert.deepEqual(prior.oasisJourney.campaign.pages,PAGES);
 for(const id of k.PALACE_SCHOLAR_WORDS){
  const word=prior.opening.words?.[id],modality=word?.modalities?.[k.wordModality(prior.opening,id)];
  assert(word?.taughtAt&&modality?.taughtAt&&modality?.delayedRecallAt,'Retain real teaching and the delayed independent recall for '+id);
 }
 assert(k.palaceEndingPrerequisites(prior),'The exact original eight-page ending entrance contract is required');
 assert.deepEqual(k.validatePalaceEnding(prior.oasisJourney.palaceEnding),k.freshPalaceEnding());
 assert.equal(prior.oasisJourney.campaign.ending,undefined,'The ending has not already been awarded by a predecessor');
 return{trial,leaf};
}
export async function validatePalaceEndingRegistrationScholarParent(prior,result,profile,stateBytes,backupBytes){
 rejectFixture(result);const k=await palaceEndingRegistrationFrozenData(),{trial,leaf}=palaceEndingRegistrationScholarState(prior,profile,k);
 for(const[key,value]of Object.entries({browser:'Firefox',mode:'normal',profile,actualNormalJourney:true,actualPageCollection:true,currentDelayedIndependentRecalls:178,perfectTrialAnswers:178,clockFixture:false,predecessorFixture:false,actualWholeAudiencePredecessor:true,actualPublicBackup:true,qualifiedNativeOwnerAcceptance:'pending',published:false,releaseReady:false}))assert.equal(result[key],value,key);
 assert.equal(result.finalStateSHA256,sha(stateBytes));assert.equal(result.publicBackupSHA256,sha(backupBytes));
 assert.deepEqual(result.errors,[]);assert.deepEqual(result.failed,[]);
 assert.equal(result.trial?.actualTrialPassed,true);assert.equal(result.trial?.noClockOverride,true);
 assert.equal(result.trial?.answers?.length,178);
 assert.deepEqual([...new Set(result.trial.answers.map(row=>row.id))].sort(),[...k.PALACE_SCHOLAR_WORDS].sort());
 assert(result.trial.answers.every(row=>row.actualTrialAnswer===true));
 assert.equal(result.separateIdempotentPage,true);assert.equal(result.actualPageCount,8);
 assert.equal(result.masterTrialId,trial.id);assert.deepEqual(result.folioReceipt,leaf.pageReceipt);
 assert.equal(result.actualModelsEnded,true);assert.equal(result.actualBindingDecodes?.length,18);
 assert(result.actualBindingDecodes.every(row=>row.ended&&row.duration>0&&row.muted&&row.volume===0));
 const backup=JSON.parse(backupBytes);assert.equal(backup.format,'gogo-arabic-save');assert.equal(backup.mode,'normal');
 const decoded=JSON.parse(Buffer.from(backup.data,'base64').toString('utf8'));
 assert.deepEqual(decoded.opening,prior.opening);assert.deepEqual(decoded.oasisJourney,prior.oasisJourney);
 return prior;
}
export async function validatePalaceEndingRegistrationPageEvidence(profile,receipts){
 assert(PROFILES.includes(profile));assert.equal(receipts?.length,8,'Eight separate genuinely earned page records are required');
 for(const[index,receipt]of receipts.entries()){
  assert.equal(receipt.world,PAGES[index]);rejectFixture(receipt);
  const[stateBytes,resultBytes,code]=await Promise.all([bytes(await privateFile(receipt.statePath)),bytes(await privateFile(receipt.resultPath)),bytes(await privateFile(receipt.exitPath))]);
  assert.equal(code.toString().trim(),'0');assert.equal(sha(stateBytes),receipt.stateSHA256);assert.equal(sha(resultBytes),receipt.resultSHA256);
  const state=JSON.parse(stateBytes),result=JSON.parse(resultBytes);rejectFixture(state);rejectFixture(result);
  assert.equal(state.opening?.profile,profile);assert.deepEqual(state.oasisJourney?.campaign?.pages,PAGES.slice(0,index+1));
  assert.equal(result.browser,'Firefox');assert.equal(result.mode,'normal');assert.equal(result.profile,profile);assert.deepEqual(result.errors,[]);
  if(index===7){
   const k=await palaceEndingRegistrationFrozenData(),{trial,leaf}=palaceEndingRegistrationScholarState(state,profile,k);
   assert.equal(result.actualPageCollection,true);assert.equal(result.masterTrialId,trial.id);assert.equal(result.pageStateSHA256,sha(stateBytes));
   assert.equal(leaf.pageReceipt.trialId,trial.id);
  }
 }
 return true;
}
export async function validatePalaceEndingRegistrationScholarPublic(result,backupBytes){
 rejectFixture(result);for(const[key,value]of Object.entries({browser:'Firefox',district:'palaceScholar',mode:'demo',predecessorFixture:false,actualWholeAudiencePredecessor:true,actualPlayedStory:false,actualPublicBackup:true,normalLocalAndIndexedDbExactAcrossDemo:true,qualifiedNativeOwnerAcceptance:'pending',published:false,releaseReady:false}))assert.equal(result[key],value,key);
 const k=await palaceEndingRegistrationFrozenData(),journey=result.publicJourney;
 assert.deepEqual(journey.chapters.map(row=>row.id).sort(),[...k.PALACE_SCHOLAR_DEMO_MOMENTS].sort());
 assert(journey.chapters.every(row=>row.actualPublicPreset&&row.actualConsequentAction&&row.normalEarnedPagesAdded===0));
 for(const key of ['actualDemoTrialCompletion','actualReset','actualReload','normalLocalAndIndexedDbExact'])assert.equal(journey[key],true,key);
 assert.equal(journey.normalLearningEvidenceCreated,false);assert.equal(journey.normalEarnedPageCountAdded,0);
 assert.equal(result.actualModelsEnded,true);assert.equal(result.actualBindingDecodes?.length,18);
 assert(result.actualBindingDecodes.every(row=>row.ended&&row.duration>0&&row.muted&&row.volume===0));
 assert.equal(sha(backupBytes),result.publicBackupSHA256);assert.equal(JSON.parse(backupBytes).mode,'demo');return true;
}
