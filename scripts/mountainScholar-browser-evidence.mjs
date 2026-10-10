import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {normalCheckpointPath,readCompletedNormalCheckpoint} from './normal-evidence-paths.mjs';
import {MOUNTAIN_SCHOLAR_WORDS,MOUNTAIN_SCHOLAR_FACTS,MOUNTAIN_SCHOLAR_PREVIOUS_PAGES} from '../src/data/oasis/mountainScholarCurriculum.js';
import {freshMountainScholar,validateMountainScholar} from '../src/data/oasis/mountainScholar.js';
import {MOUNTAIN_SCHOLAR_RECAPS} from '../src/data/oasis/mountainScholar.js';
import {normalEvidenceDir} from './normal-evidence-paths.mjs';

export const MOUNTAIN_SCHOLAR_BROWSER_SOURCES=[
 'src/components/Opening/MountainScholarMoment.jsx','src/components/Opening/DistrictTrial.jsx','src/components/Opening/NativeWord.jsx','src/components/Opening/OpeningLesson.jsx','src/components/Opening/OpeningWorld.jsx','src/components/Opening/CampaignMoment.jsx',
 'src/data/oasis/mountainScholar.js','src/data/oasis/mountainScholarCurriculum.js','src/data/oasis/mountainScholarPlaces.js','src/data/oasis/mountainScholarReadiness.js','src/data/oasis/mountainScholarCommands.js','src/data/oasis/mountainScholarActions.js','src/data/oasis/mountainScholarProjection.js',
 'src/data/oasis/campaignJourney.js','src/data/oasis/journey.js','src/data/oasis/districtTrials.js','src/data/oasis/roadCurriculum.js','src/data/oasis/mountainPassTeaching.js','src/data/opening/learning.js','src/data/opening/placements.js','src/data/opening/camera.js','src/game/scenes/OpeningScene.js',
 'src/store/slices/openingSlice.js','src/store/slices/oasisJourneySlice.js','src/store/slices/demoSlice.js','src/store/demoGuard.js','src/services/saveManager.js','src/services/openingAudio.js',
 'scripts/silent-firefox.mjs','scripts/firefox-art-recovery-requests.mjs','scripts/mountainScholar-normal-firefox.mjs','scripts/mountainScholar-public-firefox.mjs','scripts/mountainScholar-browser-helpers.mjs','scripts/mountainScholar-browser-evidence.mjs','scripts/mountainScholar-art-fault-server.mjs','scripts/mountainScholar-art.py','scripts/opening-browser-helpers.mjs','scripts/bedouin-stories-public-helpers.mjs','scripts/normal-evidence-paths.mjs',
];
export const mountainScholarSHA=bytes=>createHash('sha256').update(bytes).digest('hex');
export async function mountainScholarSourceHashes(){return Object.fromEntries(await Promise.all(MOUNTAIN_SCHOLAR_BROWSER_SOURCES.map(async p=>[p,mountainScholarSHA(await fs.readFile(p))])));}
export function validateMountainScholarPredecessor(prior,profile){
 assert(['reader','letters','beginner'].includes(profile));assert.equal(prior.opening?.profile,profile,'Continue the same actual learner profile');
 assert(MOUNTAIN_SCHOLAR_FACTS.every(f=>prior.opening.facts[f]===true),'All six real district passes are required');
 assert.deepEqual(prior.oasisJourney?.campaign?.pages,MOUNTAIN_SCHOLAR_PREVIOUS_PAGES,'Retain exactly the five real earlier pages');
 const pass=prior.oasisJourney.mountainPass;
 assert(pass?.reported&&pass.work?.reported&&pass.work.checked?.length===3&&pass.oldRetellingRetained&&pass.corrected&&pass.conditionAgreed,'The actual Pass story and measured rehearsal must finish first');
 assert.equal(prior.opening.facts.mountainMasterPassed,undefined,'Use a checkpoint before the sixth scholar pass');
 assert.equal(prior.opening.trial?.status==='active',false,'Finish the predecessor trial first');
 assert.deepEqual(validateMountainScholar(prior.oasisJourney.mountainScholar),freshMountainScholar(),'Use a checkpoint before the scholar visit');
 return prior;
}
export async function mountainScholarPreflight(profile){
 // This runs before Firefox or the fault proxy. Never fabricate a predecessor.
 const bytes=await readCompletedNormalCheckpoint('mountain-pass',profile,'trial-state.json'),prior=validateMountainScholarPredecessor(JSON.parse(bytes),profile);
 const resultBytes=await fs.readFile(normalEvidenceDir('mountain-pass',profile)+'/result.json'),result=JSON.parse(resultBytes);
 assert.equal(result.onePassNoSixthPage,true);assert.equal(result.twentyCurrentDelayedRecallsAndPerfectTrialAnswers,true);assert.equal(result.thirtyNineActualNewLessonsAndSixEarlierCoreReuses,true);
 return {prior,bytes,path:normalCheckpointPath('mountain-pass',profile,'trial-state.json'),sha256:mountainScholarSHA(bytes),resultSHA256:mountainScholarSHA(resultBytes)};
}
export async function mountainScholarAssetHashes(){
 const keys=['mountain-scholar-folio-closed','mountain-scholar-folio-open','ground-mountainscholarroom','people','pass-station-front',...MOUNTAIN_SCHOLAR_WORDS.map(id=>'word-'+id)];
 const paths=keys.map(k=>'public/assets/opening/'+k+'.png'),manifest={};
 for(const name of ['audioModels','mountainHealerAudioModels','mountainHearthAudioModels','mountainWeatherAudioModels','mountainShelterAudioModels','mountainPassAudioModels']){
  const path='src/data/opening/'+name+'.json';paths.push(path);Object.assign(manifest,JSON.parse(await fs.readFile(path,'utf8')));
 }
 for(const id of [...MOUNTAIN_SCHOLAR_WORDS,...MOUNTAIN_SCHOLAR_RECAPS.map(r=>r.line)]){assert(manifest[id],'Registered model '+id);paths.push('public/assets/opening/audio/'+manifest[id].file);}
 return Object.fromEntries(await Promise.all([...new Set(paths)].map(async p=>[p,mountainScholarSHA(await fs.readFile(p))])));
}
export function assertMountainScholarEarlierPreserved(final,prior){
 for(const[k,v]of Object.entries(prior.oasisJourney))if(!['campaign','mountainScholar'].includes(k))assert.deepEqual(final.oasisJourney[k],v,'Earlier story '+k);
 assert.deepEqual(final.oasisJourney.campaign.pages.slice(0,5),prior.oasisJourney.campaign.pages);
 assert.deepEqual(final.opening.letters,prior.opening.letters);assert.deepEqual(final.opening.trialHistory.slice(0,-1),prior.opening.trialHistory);
 for(const[id,v]of Object.entries(prior.opening.words))if(!MOUNTAIN_SCHOLAR_WORDS.includes(id))assert.deepEqual(final.opening.words[id],v,'Earlier unrelated word '+id);
 for(const[k,v]of Object.entries(prior.opening.facts))assert.deepEqual(final.opening.facts[k],v,'Earlier fact '+k);
}
export const MOUNTAIN_SCHOLAR_BROWSER_LIMITS='Disposable Firefox pointer journeys with explicit model-ended callbacks and delayed-recall clock in normal runs. Public demo uses real muted accelerated development clips. These are automated journeys, not human learning, Arabic, voice, duration or transfer acceptance. No predecessor is created, and no build, asset generation or publication is performed.';
