// Actual predecessor and current registered bytes only. No browser or checkpoint creation.
import fs from 'node:fs/promises';import assert from 'node:assert/strict';import {createHash} from 'node:crypto';
import {normalEvidenceDir,normalCheckpointPath,readCompletedNormalCheckpoint} from './normal-evidence-paths.mjs';
import {COASTAL_ARRIVAL_PREVIOUS_PAGES} from '../src/data/oasis/coastalArrivalConnection.js';
import {freshCoastalArrival,validateCoastalArrival,COASTAL_ARRIVAL_LINES} from '../src/data/oasis/coastalArrival.js';
import {coastalArrivalAvailable} from '../src/data/oasis/coastalArrivalCommands.js';
import {COASTAL_ARRIVAL_WORDS,COASTAL_ARRIVAL_REUSES,COASTAL_ARRIVAL_DISTRICT} from '../src/data/oasis/coastalArrivalCurriculum.js';
import {COASTAL_ARRIVAL_IDS,COASTAL_ARRIVAL_CAST} from '../src/data/oasis/coastalArrivalPlaces.js';
import {COASTAL_ARRIVAL_DEMO_MOMENTS} from '../src/data/oasis/coastalArrivalDemo.js';
import {COASTAL_ARRIVAL_ART} from '../src/data/oasis/coastalArrivalArt.js';
import {coastalArrivalTeachingDefinition} from '../src/data/oasis/coastalArrivalTeaching.js';
import {MOUNTAIN_SCHOLAR_WORDS,MOUNTAIN_SCHOLAR_FACTS} from '../src/data/oasis/mountainScholarCurriculum.js';
import {OPENING_PLACEMENTS} from '../src/data/opening/placements.js';
import {WORDS,wordModality,modalityStrength} from '../src/data/opening/learning.js';
export const coastalArrivalBrowserSHA=b=>createHash('sha256').update(b).digest('hex');
export const COASTAL_ARRIVAL_BROWSER_LIMITS='Prepared disposable Firefox pointer journeys, no browser launched by preparation. Successful media requires actual muted decoding and ended events at 4x speed. Normal Date.now and scheduled-review suppression are explicit development fixtures. Assisted identity selections/writing and synthetic negative test objects do not prove human learning, speaking, native Arabic/voice, owner art or transfer acceptance. Inherited actual Scholar checkpoint may retain its own declared callback/clock fixtures. No earned predecessor is fabricated.';
export function validateCoastalArrivalScholarPredecessor(prior,result,profile){
 assert(['beginner','reader','letters'].includes(profile));assert.equal(prior.opening?.profile,profile,'Require the same actual completed Mountain Scholar profile');
 assert.equal(result.browser,'Firefox');assert.equal(result.profile,profile);assert.deepEqual(result.errors,[]);assert.equal(result.currentDelayedIndependentRecalls,MOUNTAIN_SCHOLAR_WORDS.length);assert.equal(result.perfectTrialAnswers,MOUNTAIN_SCHOLAR_WORDS.length);
 for(const key of ['separateNearbyPageCollection','idempotentSixthPage','oldPagesAndUnrelatedWordsPreserved','pagePreservesWordsLettersAndTrialHistory','negativeFixturesNotUsedToEarnPage','normalLocalAndIndexedDbExactAcrossDemoAndRecovery'])assert.equal(result[key],true,'Require completed actual Scholar receipt '+key);
 assert.equal(prior.opening?.facts?.mountainMasterPassed,true);assert(MOUNTAIN_SCHOLAR_FACTS.every(id=>prior.opening.facts[id]===true));assert.deepEqual(prior.oasisJourney?.campaign?.pages,COASTAL_ARRIVAL_PREVIOUS_PAGES,'Keep the six actually earned earlier pages');assert(coastalArrivalAvailable(prior));
 assert(prior.opening.trialHistory?.some(t=>t.district==='mountainMaster'&&t.status==='passed'),'Require actual passed Mountain master trial history');assert.notEqual(prior.opening.trial?.status,'active');
 assert.deepEqual(validateCoastalArrival(prior.oasisJourney.coastalArrival),freshCoastalArrival(),'Require a checkpoint before Arrival work');assert.equal(prior.opening.facts.coastalArrivalPassed,undefined);
 assert(result.sourceHashes&&result.assetHashes&&/^[a-f0-9]{64}$/.test(result.actualPassCheckpointSHA256)&&/^[a-f0-9]{64}$/.test(result.actualPassResultSHA256),'Retain the actual Scholar predecessor source/media chain');if(result.failed!==undefined)assert.deepEqual(result.failed,[]);return prior;
}
export async function coastalArrivalBrowserPreflight(profile){
 // readCompletedNormalCheckpoint requires exit0/result/same-profile before returning page-state.
 let bytes;try{bytes=await readCompletedNormalCheckpoint('mountain-scholar',profile,'page-state.json');}catch(e){throw Error('Require the entire actual same-profile Mountain Scholar page-state/result/exit0 before Arrival. No browser is opened and no sixth page is inferred. '+e.message);}
 const resultBytes=await fs.readFile(normalEvidenceDir('mountain-scholar',profile)+'/result.json'),result=JSON.parse(resultBytes),prior=validateCoastalArrivalScholarPredecessor(JSON.parse(bytes),result,profile);
 const passBytes=await readCompletedNormalCheckpoint('mountain-pass',profile,'trial-state.json'),passResultBytes=await fs.readFile(normalEvidenceDir('mountain-pass',profile)+'/result.json');assert.equal(coastalArrivalBrowserSHA(passBytes),result.actualPassCheckpointSHA256,'Retain the actual Pass state consumed by Scholar');assert.equal(coastalArrivalBrowserSHA(passResultBytes),result.actualPassResultSHA256,'Retain the actual Pass result consumed by Scholar');
 return {prior,bytes,path:normalCheckpointPath('mountain-scholar',profile,'page-state.json'),sha256:coastalArrivalBrowserSHA(bytes),resultSHA256:coastalArrivalBrowserSHA(resultBytes),inheritedFixtureDeclaration:{endedCallbacks:Boolean(result.explicitModelEndedCallbacks),recallClock:result.explicitRecallClock||null,humanAcceptance:result.humanAcceptance}};
}
export async function coastalArrivalBrowserSourceHashes(){
 const own=(await fs.readdir('scripts')).filter(f=>/^coastalArrival-browser.*\.mjs$/.test(f)||['coastalArrival-normal-firefox.mjs','coastalArrival-public-firefox.mjs'].includes(f)).map(f=>'scripts/'+f);
 const district=(await fs.readdir('src/data/oasis')).filter(f=>/^coastalArrival.*\.js$/.test(f)).map(f=>'src/data/oasis/'+f);
 const paths=[...own,...district,'scripts/silent-firefox.mjs','scripts/opening-browser-helpers.mjs','scripts/bedouin-stories-public-helpers.mjs','scripts/normal-evidence-paths.mjs','src/data/opening/learning.js','src/data/opening/placements.js','src/data/opening/camera.js','src/data/oasis/journey.js','src/data/oasis/save.js','src/data/oasis/campaignJourney.js','src/data/oasis/roadCurriculum.js','src/data/oasis/districtTrials.js','src/store/slices/openingSlice.js','src/store/slices/oasisJourneySlice.js','src/store/slices/demoSlice.js','src/services/openingAudio.js','src/services/saveManager.js','src/components/Opening/CoastalArrivalMoment.jsx','src/components/Opening/CoastalArrivalConnectedMoment.jsx','src/components/Opening/OpeningWorld.jsx','src/components/Opening/NativeWord.jsx','src/components/Opening/OpeningLesson.jsx','src/components/Opening/ModelledExchange.jsx','src/components/Opening/DistrictTrial.jsx','src/components/Demo/DemoCheckActions.jsx','src/game/scenes/OpeningScene.js'];
 paths.push('scripts/firefox-art-recovery-requests.mjs','scripts/mountainScholar-browser-helpers.mjs');
 return Object.fromEntries(await Promise.all(paths.map(async p=>[p,coastalArrivalBrowserSHA(await fs.readFile(p))])));
}
export async function coastalArrivalBrowserAssets(){
 const banks=(await fs.readdir('src/data/opening')).filter(f=>f==='audioModels.json'||f.endsWith('AudioModels.json')).sort(),manifest={},hashes={};
 for(const f of banks){const p='src/data/opening/'+f,bytes=await fs.readFile(p);hashes[p]=coastalArrivalBrowserSHA(bytes);for(const[id,row]of Object.entries(JSON.parse(bytes))){assert(!manifest[id],'No duplicate canonical model rows: '+id);manifest[id]=row;}}
 const sources={...COASTAL_ARRIVAL_WORDS,...COASTAL_ARRIVAL_LINES},bindings={};
 for(const[id,source]of Object.entries(sources)){const canonical=id==='caUnderstood'?'mhUnderstood':id,row=manifest[canonical];assert.equal(row?.ar,source.ar,id);assert.equal(row?.en,source.en,id);if(id!=='caUnderstood')assert.equal(row?.source,source.source,id);assert.equal(row?.review,'pending-native-review');assert.equal(row?.nativeHumanRecording,false);assert(Number.isFinite(row?.seconds)&&row.seconds>0);assert(/^[A-Za-z0-9_-]+\.wav$/.test(row?.file));const p='public/assets/opening/audio/'+row.file,bytes=await fs.readFile(p);assert.equal(coastalArrivalBrowserSHA(bytes),row.sha256);hashes[p]=row.sha256;bindings[id]={canonicalAudioId:canonical,file:row.file,sha256:row.sha256,seconds:row.seconds,source:row.source};}
 for(const id of Object.keys(COASTAL_ARRIVAL_WORDS)){const exact=coastalArrivalTeachingDefinition(id);assert(exact&&Object.entries(exact).every(([k,v])=>WORDS[id]?.[k]===v),'Current exact NativeWord dictionary/context '+id);}
 for(const id of Object.keys(COASTAL_ARRIVAL_IDS)){assert(OPENING_PLACEMENTS.maps[id],'Registered actual Arrival map '+id);for(const p of OPENING_PLACEMENTS.maps[id].people)assert(COASTAL_ARRIVAL_CAST.some(c=>c[0]===p.id));}
 const paths=[...Object.keys(COASTAL_ARRIVAL_ART).map(id=>'public/assets/opening/'+id+'.png'),...Object.keys(COASTAL_ARRIVAL_IDS).map(id=>'public/assets/opening/ground-'+id+'.png'),...Object.keys(COASTAL_ARRIVAL_WORDS).flatMap(id=>['public/assets/opening/word-'+id+'.png','public/assets/opening/coastalArrival-word-'+id+'.png']),'public/assets/opening/people.png'];
 for(const p of paths)hashes[p]=coastalArrivalBrowserSHA(await fs.readFile(p));
 const counts={maps:Object.keys(COASTAL_ARRIVAL_IDS).length,cast:COASTAL_ARRIVAL_CAST.length,newWords:Object.keys(COASTAL_ARRIVAL_WORDS).length,models:Object.keys(COASTAL_ARRIVAL_LINES).length,bindings:Object.keys(bindings).length,registeredCanonicalAudioRows:Object.keys(manifest).length,chapters:Object.keys(COASTAL_ARRIVAL_DEMO_MOMENTS).length,chapterAccountCombinations:Object.keys(COASTAL_ARRIVAL_DEMO_MOMENTS).length*2,trialWords:COASTAL_ARRIVAL_DISTRICT.words.length};
 assert.deepEqual([counts.maps,counts.cast,counts.newWords,counts.trialWords],[6,6,24,20]);return {hashes,bindings,counts};
}
export function assertCoastalArrivalBrowserEarlierPreserved(final,prior){
 for(const[id,value]of Object.entries(prior.oasisJourney))if(id!=='coastalArrival')assert.deepEqual(final.oasisJourney[id],value,'Earlier normal journey '+id);
 for(const k of ['letters','exchanges','requests'])assert.deepEqual(final.opening[k],prior.opening[k],'Earlier normal learning '+k);
 for(const[id,v]of Object.entries(prior.opening.facts))assert.deepEqual(final.opening.facts[id],v,'Earlier normal fact '+id);
 assert.deepEqual(final.opening.trialHistory.slice(0,prior.opening.trialHistory.length),prior.opening.trialHistory);
 for(const[id,v]of Object.entries(prior.opening.words))if(!COASTAL_ARRIVAL_REUSES.includes(id))assert.deepEqual(final.opening.words[id],v,'Earlier unrelated word '+id);
}
export function assertCoastalArrivalBrowserTrialStrength(state,at){for(const id of COASTAL_ARRIVAL_DISTRICT.words){const r=state.opening.words[id]?.modalities?.[wordModality(state.opening,id)];assert(r?.taughtAt&&r.delayedRecallAt&&r.lastCorrect&&modalityStrength(r,at)>=.97,'Current 97% delayed independent modality '+id);}}
