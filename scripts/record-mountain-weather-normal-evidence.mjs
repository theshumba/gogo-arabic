// Retain compact receipts only after every requested actual route and earlier-world return finishes.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {normalEvidenceDir,normalCheckpointPath} from './normal-evidence-paths.mjs';
import {MOUNTAIN_WEATHER_DISTRICT} from '../src/data/oasis/mountainWeatherCurriculum.js';
import {weatherLedger,weatherWorkComplete} from '../src/data/oasis/mountainWeatherWork.js';
const read=p=>JSON.parse(fs.readFileSync(p)),sha=p=>createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const requested=process.argv.slice(2);assert(requested.length===0||(requested.length===1&&['reader','letters','beginner'].includes(requested[0])));
const selected=requested.length?requested:['reader','letters','beginner'],profiles=[],rawEvidenceSha256={};let sharedHashes;
for(const profile of selected){
 const dir=normalEvidenceDir('mountain-weather',profile),priorPath=normalCheckpointPath('mountain-hearth',profile),prior=read(priorPath);
 assert.equal(fs.readFileSync(dir+'/exit-code.txt','utf8').trim(),'0');
 const result=read(dir+'/result.json'),taught=read(dir+'/taught-state.json'),trial=read(dir+'/trial-state.json'),s=trial.oasisJourney.mountainWeather;
 assert.equal(result.browser,'Firefox');assert.equal(result.profile,profile);assert.deepEqual(result.errors,[]);
 assert.equal(result.actualPredecessorSha256,sha(priorPath));assert.equal(new Set(result.lessons).size,12);
 assert.equal(result.turns.length,35);assert.equal(s.attempts.filter(a=>a.correct).length,35);assert.equal(s.attempts.filter(a=>!a.correct).length,3);
 assert.equal(s.attempts.filter(a=>a.mode==='written').length,profile==='beginner'?0:2);assert.equal(s.repetitions,3);assert.equal(s.readings.length,4);assert.equal(s.returns.length,6);
 assert(s.reported&&s.work.reported&&s.discovery&&s.rested&&s.oldAccountRetained&&s.uncertaintyExplained&&s.meetingConfirmed);assert.equal(s.personal,'shelter-memory');assert.equal(weatherLedger(s.work).delivered,2);assert(weatherWorkComplete(s.work));assert.equal(weatherLedger(s.work).westVessel,'table');assert.equal(weatherLedger(s.work).eastVessel,'table');assert.equal(weatherLedger(s.work).waterUnits,1);
 assert(result.sawWestVessel&&result.sawEastVessel&&result.sawCarriedNote);assert(result.panelHoldsThreeWorkers&&result.actualFiniteObservationAndMessengerWork&&result.twoNotesAndReturnedVessels&&result.correctReplyPositionVaries);
 assert(result.twentyCurrentDelayedRecallsAndPerfectTrialAnswers&&result.trialReloadAfterEightAndPublicBackupAfterTwelve&&result.demoSkipResetAndActualFailedArtPreserveNormalLocalAndIndexedDbBytes);
 assert.equal(taught.opening.facts.mountainWeatherReady,true);assert.equal(trial.opening.facts.mountainWeatherPassed,true);assert.equal(trial.opening.trialHistory.length,prior.opening.trialHistory.length+1);
 assert.deepEqual(trial.opening.trialHistory.slice(0,-1),prior.opening.trialHistory);assert.equal(trial.opening.trialHistory.at(-1).district,'mountainWeather');assert.equal(trial.opening.trialHistory.at(-1).status,'passed');assert.deepEqual(trial.opening.trialHistory.at(-1).missed,[]);for(const id of MOUNTAIN_WEATHER_DISTRICT.words){const m=trial.opening.words[id].modalities[profile==='beginner'?'listen':'read'];assert(m.taughtAt&&m.delayedRecallAt&&m.independent>=2&&m.lastCorrect);assert.equal(m.lastKind,'trial');}assert.deepEqual(trial.opening.letters,prior.opening.letters);
 assert.deepEqual(trial.oasisJourney.campaign.pages,prior.oasisJourney.campaign.pages);assert.equal(trial.oasisJourney.campaign.pages.length,5);
 for(const[k,v]of Object.entries(prior.oasisJourney))if(k!=='mountainWeather')assert.deepEqual(trial.oasisJourney[k],v);
 for(const[id,w]of Object.entries(prior.opening.words)){assert.deepEqual(taught.opening.words[id],w);if(!MOUNTAIN_WEATHER_DISTRICT.words.includes(id))assert.deepEqual(trial.opening.words[id],w);}
 for(const[path,hash]of Object.entries(result.sourceHashes))assert.equal(sha(path),hash,path);
 if(sharedHashes)assert.deepEqual(result.sourceHashes,sharedHashes);else sharedHashes=result.sourceHashes;
 const fault=read(dir+'/http-art-fault.json');assert(fault.actualHttp404ImageRequests.length>0);
 const back=dir+'/earlier-camp-world-return';assert.equal(fs.readFileSync(back+'/exit-code.txt','utf8').trim(),'0');const returned=read(back+'/result.json'),state=read(back+'/state.json');
 assert.equal(returned.profile,profile);assert.equal(returned.browser,'Firefox');assert.equal(returned.actualCompletedWeatherPredecessorSha256,sha(dir+'/trial-state.json'));assert.deepEqual(returned.errors,[]);
 assert.equal(state.opening.map,'mountainroad');assert.deepEqual(state.oasisJourney,trial.oasisJourney);for(const k of ['words','letters','trialHistory'])assert.deepEqual(state.opening[k],trial.opening[k]);
 for(const[path,hash]of Object.entries(returned.sourceHashes))assert.equal(sha(path),hash,path);
 for(const name of ['result.json','trial-state.json','taught-state.json','http-art-fault.json','earlier-camp-world-return/result.json','earlier-camp-world-return/state.json'])rawEvidenceSha256['gogo-mountain-weather-'+profile+'/'+name]=sha(dir+'/'+name);
 profiles.push({profile,order:s.order,variant:s.variant,newLessons:12,correctReplies:35,wrongRecoveries:3,familiarWrites:profile==='beginner'?0:2,repetitions:3,readings:4,returns:6,restores:result.restores.length,workSamples:result.workSamples.length,sawWestVessel:result.sawWestVessel,sawEastVessel:result.sawEastVessel,sawCarriedNote:result.sawCarriedNote,ledger:weatherLedger(s.work),earlierCampWorldReturn:returned.steps,actualTrialCheckpointSha256:sha(dir+'/trial-state.json')});
}
const connectionPath='docs/complete-game/mountain-weather-player-connection-evidence.json',connection=read(connectionPath);
assert.equal(connection.publicCompiledChapterProof.chapters,72);assert.equal(connection.publicCompiledChapterProof.decodedEndedDevelopmentClips,87);assert.equal(connection.completePublicSkipRoutes,4);
for(const[path,hash]of Object.entries(connection.publicCompiledChapterProof.sourceHashes))assert.equal(sha(path),hash,path);
const full=profiles.length===3;
const receipt={checkpoint:`Weather ${profiles.length} actual same-profile normal journeys and earlier Camp-world returns`,profiles,sourceHashes:sharedHashes,connectionReceiptSha256:sha(connectionPath),compiledBuild:connection.publicCompiledChapterProof.build,rawEvidenceSha256,acceptance:{acceptedDistricts:full?34:33,acceptedManuscriptPages:5,weatherDistrictAccepted:full,actualNormalWeatherBrowserJourneys:profiles.length,wholeGameGoal:'active',published:false},fixtures:'Same-profile accepted Hearth saves, controlled model ends and delayed-recall clock, suppressed background review prompts, existing Run control, real HTTP art fault. Physical pointer movement and finite observation/messenger work execute normally. Actual development-clip decoding is proved separately by the compiled receipt.',pending:[...(full?[]:['The other two actual same-profile normal journeys and earlier Camp-world returns before Weather district acceptance']),'Qualified/native Arabic and voice review','Owner scene judgement and learner/device/controller/duration/retention/transfer checks',`The remaining ${full?14:15} districts, beginning with ${full?'Shelter Workshop':'Weather normal acceptance'}, three scholars/pages, sixteen post-story destinations, ending, optional/continuing life and full-game release requirements`],releaseReady:false};
fs.writeFileSync('docs/complete-game/mountain-weather-normal'+(full?'':'-'+selected[0])+'-evidence.json',JSON.stringify(receipt,null,2)+'\n');console.log(JSON.stringify({normalJourneys:profiles.length,earlierCampReturns:profiles.length,acceptedDistricts:full?34:33,acceptedPages:5,releaseReady:false}));
