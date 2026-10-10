// Compact receipts require actual completed normal routes and earlier-world returns.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import path from 'node:path';
import {normalEvidenceDir,normalCheckpointPath} from './normal-evidence-paths.mjs';
import {MOUNTAIN_PASS_DISTRICT,MOUNTAIN_PASS_WORDS} from '../src/data/oasis/mountainPassCurriculum.js';
import {validateMountainPass} from '../src/data/oasis/mountainPass.js';
import {passLedger} from '../src/data/oasis/mountainPassWork.js';

const read=p=>JSON.parse(fs.readFileSync(p)),sha=p=>createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const requested=process.argv.slice(2);
assert(requested.length<=3&&new Set(requested).size===requested.length&&requested.every(p=>['reader','letters','beginner'].includes(p)));
const selected=requested.length?requested:['reader','letters','beginner'],profiles=[],rawEvidenceSha256={};let sharedHashes;
for(const profile of selected){
 const dir=normalEvidenceDir('mountain-pass',profile),priorPath=normalCheckpointPath('mountain-shelter',profile),prior=read(priorPath);
 assert.equal(fs.readFileSync(dir+'/exit-code.txt','utf8').trim(),'0');
 const result=read(dir+'/result.json'),taught=read(dir+'/taught-state.json'),trial=read(dir+'/trial-state.json'),s=trial.oasisJourney.mountainPass,ledger=passLedger(s.work);
 assert.equal(result.browser,'Firefox');assert.equal(result.profile,profile);assert.deepEqual(result.errors,[]);
 assert.equal(result.actualPredecessorSha256,sha(priorPath));assert.equal(result.lessons.length,39);
 assert.deepEqual([...result.lessons].sort(),Object.keys(MOUNTAIN_PASS_WORDS).sort());
 assert.deepEqual(validateMountainPass(s),s);
 assert.equal(result.turns.length,47);assert.equal(s.attempts.filter(a=>a.correct).length,47);assert.equal(s.attempts.filter(a=>!a.correct).length,3);
 assert.equal(s.attempts.filter(a=>a.mode==='written').length,profile==='beginner'?0:2);assert.equal(s.repetitions,3);assert.equal(s.readings.length,4);assert.equal(s.returns.length,6);
 assert(s.reported&&s.work.reported&&s.discovery&&s.rested&&s.oldRetellingRetained&&s.corrected&&s.conditionAgreed);
 assert.equal(s.personal,'rest-memory');assert.equal(ledger.routeBook,'guide');
 assert.deepEqual(s.work.checked,s.route==='shelter-first'?['shelter','station','pass']:['station','shelter','pass']);
 assert(ledger.earlierRetellingRetained&&ledger.correctedRetelling&&ledger.conditionalPlan&&ledger.reported);
 for(const key of ['actualMeasuredGuideWithoutBypasses','oneDedicatedRouteBookObserved','threeIndependentSupportedCardChecks','retainedRetellingCorrectionAndCondition','readOnlyGuideSubscription','failedPromptDoesNotAdvance','correctReplyPositionVaries','twentyCurrentDelayedRecallsAndPerfectTrialAnswers','trialReloadAfterEightAndPublicBackupAfterTwelve','demoSkipResetAndActualFailedArtPreserveNormalLocalAndIndexedDbBytes','onePassNoSixthPage','physicalShelterEntryAndReturn','reportedPublicBackupRestored','allEarlierJourneysAndFivePagesRetained'])assert.equal(result[key],true,key);
 assert(result.workSamples.length>0);assert.equal(result.canvasCampaignRecovery.renderer,1);
 assert.equal(taught.opening.facts.mountainPassReady,true);assert.equal(trial.opening.facts.mountainPassPassed,true);
 assert.equal(trial.opening.trialHistory.length,prior.opening.trialHistory.length+1);
 assert.deepEqual(trial.opening.trialHistory.slice(0,-1),prior.opening.trialHistory);
 assert.equal(trial.opening.trialHistory.at(-1).district,'mountainPass');assert.equal(trial.opening.trialHistory.at(-1).status,'passed');assert.deepEqual(trial.opening.trialHistory.at(-1).missed,[]);
 for(const id of MOUNTAIN_PASS_DISTRICT.words){const m=trial.opening.words[id].modalities[profile==='beginner'?'listen':'read'];assert(m.taughtAt&&m.delayedRecallAt&&m.independent>=2&&m.lastCorrect);assert.equal(m.lastKind,'trial');}
 assert.deepEqual(trial.opening.letters,prior.opening.letters);assert.deepEqual(trial.oasisJourney.campaign.pages,prior.oasisJourney.campaign.pages);assert.equal(trial.oasisJourney.campaign.pages.length,5);
 for(const[k,v]of Object.entries(prior.oasisJourney))if(k!=='mountainPass')assert.deepEqual(trial.oasisJourney[k],v);
 for(const[id,w]of Object.entries(prior.opening.words)){assert.deepEqual(taught.opening.words[id],w);if(!MOUNTAIN_PASS_DISTRICT.words.includes(id))assert.deepEqual(trial.opening.words[id],w);}
 for(const[p,h]of Object.entries(result.sourceHashes))assert.equal(sha(p),h,p);
 if(sharedHashes)assert.deepEqual(result.sourceHashes,sharedHashes);else sharedHashes=result.sourceHashes;
 assert(read(dir+'/http-art-fault.json').actualHttp404ImageRequests.length>0);
 const back=dir+'/earlier-camp-world-return';assert.equal(fs.readFileSync(back+'/exit-code.txt','utf8').trim(),'0');
 const returned=read(back+'/result.json'),state=read(back+'/state.json');
 assert.equal(returned.profile,profile);assert.equal(returned.browser,'Firefox');assert.equal(returned.actualCompletedPassPredecessorSha256,sha(dir+'/trial-state.json'));assert.deepEqual(returned.errors,[]);
 assert.equal(state.opening.map,'mountainroad');assert.deepEqual(state.oasisJourney,trial.oasisJourney);
 for(const key of ['words','letters','trialHistory'])assert.deepEqual(state.opening[key],trial.opening[key]);
 for(const[p,h]of Object.entries(returned.sourceHashes))assert.equal(sha(p),h,p);
 for(const name of ['result.json','trial-state.json','taught-state.json','http-art-fault.json','earlier-camp-world-return/result.json','earlier-camp-world-return/state.json'])rawEvidenceSha256[path.relative(process.cwd(),dir+'/'+name)]=sha(dir+'/'+name);
 profiles.push({profile,route:s.route,variant:s.variant,weatherVariant:s.weatherVariant,shelterVariant:s.shelterVariant,newLessons:39,correctReplies:47,wrongRecoveries:3,familiarWrites:profile==='beginner'?0:2,repetitions:3,readings:4,returns:6,restores:result.restores.length,workSamples:result.workSamples.length,threeSeparatePhysicalChecks:true,ledger,earlierCampWorldReturn:returned.steps,actualTrialCheckpointSha256:sha(dir+'/trial-state.json')});
}
const publicPath='docs/complete-game/mountain-pass-player-evidence.json',publicProof=read(publicPath);
const compiledSourcesCurrent=Object.entries(publicProof.sourceHashes).every(([p,h])=>sha(p)===h);
const sharedChoicesCurrent=['src/data/opening/questionChoices.js','src/components/Opening/OpeningLesson.jsx'].every(p=>sharedHashes[p]&&sharedHashes[p]===publicProof.sourceHashes[p]);
const fullPublic=publicProof.allPublicContextsProbed&&publicProof.allContinuousPublicSkipContexts&&publicProof.compiledChapterProbes===432&&publicProof.continuousPublicSkipJourneys===16;
const accepted=profiles.length===3&&fullPublic&&compiledSourcesCurrent&&sharedChoicesCurrent;
const receipt={checkpoint:`Pass ${profiles.length} actual same-profile normal journeys and earlier Camp-world returns`,profiles,sourceHashes:{...sharedHashes,'scripts/record-mountain-pass-normal-evidence.mjs':sha('scripts/record-mountain-pass-normal-evidence.mjs')},publicReceiptSha256:sha(publicPath),compiledBuild:publicProof.build,rawEvidenceSha256,compiledSourcesCurrent,sharedChoicesCurrent,fullPublic,
 acceptance:{acceptedDistricts:accepted?36:35,acceptedManuscriptPages:5,passDistrictAccepted:accepted,actualNormalPassBrowserJourneys:profiles.length,wholeGameGoal:'active',published:false},
 fixtures:'Actual same-profile Shelter predecessors, controlled model ends and delayed-recall clock, suppressed background review prompts and existing Run control. Physical pointer movement, measured guide and three separate supported checks execute normally. Real HTTP art failure and earlier-world return are retained. Actual decoded development audio is separate explicit evidence.',
 pending:[...(accepted?[]:['Remaining normal journeys or current complete public chapter/skip evidence before district acceptance']),'Qualified/native Arabic and voice review','Owner scene judgement and learner/device/controller/offline/duration/retention/transfer checks','The remaining campaign, scholars/pages, sixteen post-story destinations, ending, optional and continuing-life systems and full release requirements'],releaseReady:false};
const target='docs/complete-game/mountain-pass-normal'+(profiles.length===3?'':'-'+selected.join('-'))+'-evidence.json';
fs.writeFileSync(target,JSON.stringify(receipt,null,2)+'\n');console.log(JSON.stringify(receipt.acceptance));
