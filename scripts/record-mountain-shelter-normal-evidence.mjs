// Compact receipts require completed normal routes and physical earlier-world returns.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {normalEvidenceDir,normalCheckpointPath} from './normal-evidence-paths.mjs';
import path from 'node:path';
import {MOUNTAIN_SHELTER_DISTRICT,MOUNTAIN_SHELTER_WORDS} from '../src/data/oasis/mountainShelterCurriculum.js';
import {shelterLedger,shelterWorkComplete} from '../src/data/oasis/mountainShelterWork.js';
const read=p=>JSON.parse(fs.readFileSync(p)),sha=p=>createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const requested=process.argv.slice(2);assert(requested.length<=3&&new Set(requested).size===requested.length&&requested.every(p=>['reader','letters','beginner'].includes(p)));
const selected=requested.length?requested:['reader','letters','beginner'],profiles=[],rawEvidenceSha256={};let sharedHashes;
for(const profile of selected){
 const dir=normalEvidenceDir('mountain-shelter',profile),priorPath=normalCheckpointPath('mountain-weather',profile),prior=read(priorPath);
 assert.equal(fs.readFileSync(dir+'/exit-code.txt','utf8').trim(),'0');
 const result=read(dir+'/result.json'),taught=read(dir+'/taught-state.json'),trial=read(dir+'/trial-state.json'),s=trial.oasisJourney.mountainShelter,ledger=shelterLedger(s.work);
 assert.equal(result.browser,'Firefox');assert.equal(result.profile,profile);assert.deepEqual(result.errors,[]);
 assert.equal(result.actualPredecessorSha256,sha(priorPath));assert.equal(new Set(result.lessons).size,26);assert.deepEqual([...result.lessons].sort(),Object.keys(MOUNTAIN_SHELTER_WORDS).sort());
 assert.equal(result.turns.length,38);assert.equal(s.attempts.filter(a=>a.correct).length,38);assert.equal(s.attempts.filter(a=>!a.correct).length,3);
 assert.equal(s.attempts.filter(a=>a.mode==='written').length,profile==='beginner'?0:2);assert.equal(s.repetitions,3);assert.equal(s.readings.length,4);assert.equal(s.returns.length,6);
 assert(s.reported&&s.work.reported&&s.discovery&&s.rested&&s.oldAssignmentRetained&&s.promiseClarified);assert.equal(s.personal,'quiet-memory');assert(shelterWorkComplete(s.work));
 assert(s.work.quietChecked&&s.work.dryChecked&&s.work.assignmentsCorrected&&s.work.oldAssignmentKept&&s.work.promiseKept);
 assert.deepEqual([ledger.clothStock,ledger.patchStock,ledger.boardStock,ledger.fastenerStock],[1,1,2,2]);assert(ledger.quietPrepared&&ledger.dryPrepared);assert.equal(ledger.sewingTools,'table');assert.equal(ledger.carpentryTools,'table');assert.notDeepEqual(ledger.assignment,ledger.oldAssignment);
 assert(result.panelHoldsTwoWorkers&&result.actualFiniteClothAndCarpentryWork&&result.twoSeparatePhysicalBayChecks&&result.correctReplyPositionVaries&&result.readOnlyWorkSubscription);
 assert.deepEqual(result.observedDedicatedCarryOutputs,{curtain:true,cover:true,bench:true,shelf:true});assert(result.workSamples.length>0);
 assert(result.twentyCurrentDelayedRecallsAndPerfectTrialAnswers&&result.trialReloadAfterEightAndPublicBackupAfterTwelve&&result.demoSkipResetAndActualFailedArtPreserveNormalLocalAndIndexedDbBytes);
 assert(result.onePassNoSixthPage&&result.physicalWeatherEntryAndRidgeReturn&&result.reportedPublicBackupRestored&&result.allEarlierJourneysAndFivePagesRetained);
 assert.equal(result.canvasCampaignRecovery.renderer,1);assert.equal(taught.opening.facts.mountainShelterReady,true);assert.equal(trial.opening.facts.mountainShelterPassed,true);assert.equal(trial.opening.trialHistory.length,prior.opening.trialHistory.length+1);
 assert.deepEqual(trial.opening.trialHistory.slice(0,-1),prior.opening.trialHistory);assert.equal(trial.opening.trialHistory.at(-1).district,'mountainShelter');assert.equal(trial.opening.trialHistory.at(-1).status,'passed');assert.deepEqual(trial.opening.trialHistory.at(-1).missed,[]);
 for(const id of MOUNTAIN_SHELTER_DISTRICT.words){const m=trial.opening.words[id].modalities[profile==='beginner'?'listen':'read'];assert(m.taughtAt&&m.delayedRecallAt&&m.independent>=2&&m.lastCorrect);assert.equal(m.lastKind,'trial');}
 assert.deepEqual(trial.opening.letters,prior.opening.letters);assert.deepEqual(trial.oasisJourney.campaign.pages,prior.oasisJourney.campaign.pages);assert.equal(trial.oasisJourney.campaign.pages.length,5);
 for(const[k,v]of Object.entries(prior.oasisJourney))if(k!=='mountainShelter')assert.deepEqual(trial.oasisJourney[k],v);
 for(const[id,w]of Object.entries(prior.opening.words)){assert.deepEqual(taught.opening.words[id],w);if(!MOUNTAIN_SHELTER_DISTRICT.words.includes(id))assert.deepEqual(trial.opening.words[id],w);}
 for(const[path,hash]of Object.entries(result.sourceHashes))assert.equal(sha(path),hash,path);
 if(sharedHashes)assert.deepEqual(result.sourceHashes,sharedHashes);else sharedHashes=result.sourceHashes;
 const fault=read(dir+'/http-art-fault.json');assert(fault.actualHttp404ImageRequests.length>0);
 const back=dir+'/earlier-camp-world-return';assert.equal(fs.readFileSync(back+'/exit-code.txt','utf8').trim(),'0');const returned=read(back+'/result.json'),state=read(back+'/state.json');
 assert.equal(returned.profile,profile);assert.equal(returned.browser,'Firefox');assert.equal(returned.actualCompletedShelterPredecessorSha256,sha(dir+'/trial-state.json'));assert.deepEqual(returned.errors,[]);
 assert.equal(state.opening.map,'mountainroad');assert.deepEqual(state.oasisJourney,trial.oasisJourney);for(const k of ['words','letters','trialHistory'])assert.deepEqual(state.opening[k],trial.opening[k]);
 for(const[path,hash]of Object.entries(returned.sourceHashes))assert.equal(sha(path),hash,path);
 for(const name of ['result.json','trial-state.json','taught-state.json','http-art-fault.json','earlier-camp-world-return/result.json','earlier-camp-world-return/state.json'])rawEvidenceSha256[path.relative(process.cwd(),dir+'/'+name)]=sha(dir+'/'+name);
 profiles.push({profile,order:s.order,variant:s.variant,newLessons:26,correctReplies:38,wrongRecoveries:3,familiarWrites:profile==='beginner'?0:2,repetitions:3,readings:4,returns:6,restores:result.restores.length,workSamples:result.workSamples.length,observedDedicatedCarryOutputs:result.observedDedicatedCarryOutputs,separatePhysicalBayChecks:true,ledger,earlierCampWorldReturn:returned.steps,actualTrialCheckpointSha256:sha(dir+'/trial-state.json')});
}
const publicPath='docs/complete-game/mountain-shelter-public-evidence.json',publicProof=read(publicPath);
assert.equal(publicProof.chapterCombinations,84);assert.equal(publicProof.developmentClipsDecodedAndEnded,111);assert.equal(publicProof.completePublicDemoSkipRoutes,4);assert.equal(publicProof.skipStepsPerRoute,19);assert(publicProof.publicControlsOnly&&publicProof.developmentHooksAbsent&&publicProof.normalWebStorageAndIndexedDbExact);
const full=profiles.length===3;
const compiledPublicSourcesCurrent=Object.entries(publicProof.sourceHashes).every(([path,hash])=>sha(path)===hash);
if(full)assert(compiledPublicSourcesCurrent,'Full Shelter acceptance requires the public proof to match every current source and driver.');
const choiceDependencies=['src/data/opening/questionChoices.js','src/components/Opening/OpeningLesson.jsx'];
const compiledSharedChoiceDependenciesCurrent=choiceDependencies.every(p=>sharedHashes[p]&&sharedHashes[p]===publicProof.sourceHashes[p]);
if(full)assert(compiledSharedChoiceDependenciesCurrent,'The compiled public proof must hash the same repaired choices and question component as all normal routes.');
const receipt={checkpoint:`Shelter ${profiles.length} actual same-profile normal journeys and earlier Camp-world returns`,profiles,sourceHashes:sharedHashes,publicReceiptSha256:sha(publicPath),compiledBuild:publicProof.build,rawEvidenceSha256,acceptance:{acceptedDistricts:full?35:34,acceptedManuscriptPages:5,shelterDistrictAccepted:full,actualNormalShelterBrowserJourneys:profiles.length,wholeGameGoal:'active',published:false},fixtures:'Same-profile accepted Weather saves, controlled model ends and delayed-recall clock, suppressed background review prompts, existing Run control, real HTTP art fault. Physical pointer movement and both finite repair routines execute normally. Actual development-clip decoding and owner-demo chapters/skips are separate compiled proofs.',pending:[...(full?[]:['Remaining actual same-profile normal journeys and earlier Camp-world returns before Shelter district acceptance']),'Qualified/native Arabic and voice review','Owner scene judgement and learner/device/controller/offline/duration/retention/transfer checks',`The remaining ${full?13:14} districts, beginning with ${full?'Pass Departure':'Shelter normal acceptance'}, three scholars/pages, sixteen post-story destinations, ending, optional/continuing life and full-game release requirements`],releaseReady:false};
receipt.compiledSharedChoiceDependenciesCurrent=compiledSharedChoiceDependenciesCurrent;
receipt.compiledPublicSourcesCurrent=compiledPublicSourcesCurrent;
if(!compiledPublicSourcesCurrent)receipt.pending.unshift('The retained public receipt is historical. Rebuilt public chapter/skip proofs are required before full district acceptance.');
if(!compiledSharedChoiceDependenciesCurrent)receipt.pending.unshift('Fresh compiled public chapter/skip proof must include the repaired shared choice and component hashes.');
fs.writeFileSync('docs/complete-game/mountain-shelter-normal'+(full?'':'-'+selected.join('-'))+'-evidence.json',JSON.stringify(receipt,null,2)+'\n');console.log(JSON.stringify({normalJourneys:profiles.length,earlierCampReturns:profiles.length,compiledSharedChoiceDependenciesCurrent,compiledPublicSourcesCurrent,acceptedDistricts:full?35:34,acceptedPages:5,releaseReady:false}));
