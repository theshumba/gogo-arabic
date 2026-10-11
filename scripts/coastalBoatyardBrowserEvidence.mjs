import {nativePeopleAtlasInfo,NATIVE_PEOPLE_BASELINE_SHA256} from '../src/data/oasis/nativePeopleAtlas.js';
// Future real-player preflight. No checkpoint fabrication, launch, production generation or writes.
import fs from 'node:fs/promises';import path from 'node:path';import {fileURLToPath} from 'node:url';import assert from 'node:assert/strict';import {createHash} from 'node:crypto';
import {coastalBoatyardAvailable} from '../src/data/oasis/coastalBoatyardCommands.js';
import {freshCoastalBoatyard,validateCoastalBoatyard} from '../src/data/oasis/coastalBoatyard.js';
import {COASTAL_ARRIVAL_PREVIOUS_PAGES} from '../src/data/oasis/coastalArrivalConnection.js';
import {coastalArrivalStoryReady} from '../src/data/oasis/coastalArrivalReadiness.js';
import {COASTAL_BOATYARD_WORDS,COASTAL_BOATYARD_REUSES} from '../src/data/oasis/coastalBoatyardCurriculum.js';
import {coastalBoatyardTeachingDefinition} from '../src/data/oasis/coastalBoatyardTeaching.js';
import {coastalBoatyardAudioSources,coastalBoatyardAudioBinding,COASTAL_BOATYARD_AUDIO_REUSES} from '../src/data/oasis/coastalBoatyardAudio.js';
import {COASTAL_BOATYARD_IDS,COASTAL_BOATYARD_CAST} from '../src/data/oasis/coastalBoatyardPlaces.js';
import {COASTAL_BOATYARD_ART} from '../src/data/oasis/coastalBoatyardArt.js';
import {WORDS} from '../src/data/opening/learning.js';
import {OPENING_PLACEMENTS} from '../src/data/opening/placements.js';
export const coastalBoatyardSHA=b=>createHash('sha256').update(b).digest('hex');
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),PRIVATE=path.join(ROOT,'.local/complete-game-evidence');
export const COASTAL_BOATYARD_BROWSER_LIMITS='Prepared future disposable Firefox public pointer journeys. No fabricated Arrival save, direct store/pose injection, fake ended callback or clock override. Development voice decoding and assisted selections/writing are not qualified Arabic, native voice, human learning, speaking, transfer or owner acceptance.';
export function validateCoastalBoatyardPredecessor(prior,result,profile,stateBytes,backupBytes){
 assert(['beginner','reader','letters'].includes(profile));assert.equal(result.browser,'Firefox');assert.equal(result.mode,'normal');assert.equal(result.profile,profile);assert.equal(result.district,'coastalArrival');assert.equal(result.predecessorFixture,false);assert.equal(result.actualPlayedStory,true);assert.equal(result.actualArrivalTrialPassed,true);assert.equal(result.actualModelsEnded,true);assert.equal(result.actualPublicBackup,true);assert.deepEqual(result.errors,[]);assert.deepEqual(result.failed,[]);
 assert.equal(result.finalStateSHA256,coastalBoatyardSHA(stateBytes));assert.equal(result.publicBackupSHA256,coastalBoatyardSHA(backupBytes));assert.equal(prior.opening?.profile,profile,'Use the actual same-profile completed Arrival checkpoint');
 assert.equal(prior.opening?.facts?.coastalArrivalPassed,true);assert.equal(prior.opening?.facts?.mountainMasterPassed,true);assert(coastalArrivalStoryReady(prior.oasisJourney?.coastalArrival));assert(coastalBoatyardAvailable(prior));assert.deepEqual(prior.oasisJourney?.campaign?.pages,COASTAL_ARRIVAL_PREVIOUS_PAGES);assert.notEqual(prior.opening?.trial?.status,'active');
 assert.deepEqual(validateCoastalBoatyard(prior.oasisJourney?.coastalBoatyard),freshCoastalBoatyard(),'Checkpoint must precede Boatyard work');
 const passed=prior.opening?.trialHistory?.filter(t=>t.district==='coastalArrival');assert(passed?.some(t=>t.status==='passed'),'Require actual completed Arrival trial history, not only its fact');
 const backup=JSON.parse(backupBytes.toString('utf8'));assert.equal(backup.format,'gogo-arabic-save');assert.equal(backup.mode,'normal');assert.equal(typeof backup.data,'string');const decoded=JSON.parse(Buffer.from(backup.data,'base64').toString('utf8'));assert.deepEqual(decoded.oasisJourney,prior.oasisJourney);assert.deepEqual(decoded.opening,prior.opening);
 assert.equal(result.qualifiedNativeOwnerAcceptance,'pending','Automation never labels qualified/native/owner acceptance complete');return prior;
}
async function withinPrivate(name){const real=await fs.realpath(path.resolve(name)),base=await fs.realpath(PRIVATE);assert(real.startsWith(base+path.sep),'Use actual private disposable evidence');return real;}
export async function coastalBoatyardPreflight(profile,predecessorDir){
 assert(predecessorDir,'Set GOGO_BOATYARD_PREDECESSOR to the real completed same-profile Arrival Firefox checkpoint. No browser is opened and no save is fabricated.');
 const dir=await withinPrivate(predecessorDir),statePath=await withinPrivate(path.join(dir,'final-state.json')),backupPath=await withinPrivate(path.join(dir,'actual-coastal-arrival-backup.json')),resultPath=await withinPrivate(path.join(dir,'result.json')),exitPath=await withinPrivate(path.join(dir,'exit-code.txt'));
 const stateBytes=await fs.readFile(statePath),backupBytes=await fs.readFile(backupPath),resultBytes=await fs.readFile(resultPath);assert.equal((await fs.readFile(exitPath,'utf8')).trim(),'0');const result=JSON.parse(resultBytes),prior=validateCoastalBoatyardPredecessor(JSON.parse(stateBytes),result,profile,stateBytes,backupBytes);
 assert(result.sourceAndMediaHashes&&Object.keys(result.sourceAndMediaHashes).length>0,'Retain actual predecessor code/media receipt');
 return {prior,backupBytes,dir,statePath,stateSHA256:coastalBoatyardSHA(stateBytes),backupSHA256:coastalBoatyardSHA(backupBytes),resultSHA256:coastalBoatyardSHA(resultBytes)};
}
export async function coastalBoatyardRuntimePreflight(){
 const hashes={},registration={'src/data/oasis/journey.js':'coastalBoatyard','src/store/slices/oasisJourneySlice.js':'coastalBoatyardCommand','src/components/Opening/OpeningWorld.jsx':'CoastalBoatyardPlayerMoment','src/data/opening/placements.js':'coastalBoatyardConnectedPlayerSpaces','src/game/scenes/OpeningScene.js':'coastalBoatyardDrawCarry','src/services/openingAudio.js':'coastalBoatyardAudioModels','src/store/slices/demoSlice.js':'resetDemoCoastalBoatyardChecks','src/components/Opening/CoastalBoatyardPlayerMoment.jsx':'coastalBoatyardCommand'};
 for(const[file,marker]of Object.entries(registration)){const bytes=await fs.readFile(path.join(ROOT,file));assert(bytes.toString().includes(marker),'Shared Boatyard runtime remains unregistered: '+file);hashes[file]=coastalBoatyardSHA(bytes);}
 for(const[id]of COASTAL_BOATYARD_CAST)assert(Object.values(OPENING_PLACEMENTS.maps).some(m=>m.people.some(p=>p.id===id)),'Registered Boatyard cast '+id);
 for(const id of Object.keys(COASTAL_BOATYARD_IDS))assert(OPENING_PLACEMENTS.maps[id],'Registered actual native Boatyard place '+id);
 for(const id of Object.keys(COASTAL_BOATYARD_WORDS)){const exact=coastalBoatyardTeachingDefinition(id);assert(WORDS[id]&&Object.entries(exact).every(([k,v])=>WORDS[id][k]===v),'Registered exact contextual definition '+id);}
 const manifestPath='src/data/opening/coastalBoatyardAudioModels.json',bytes=await fs.readFile(path.join(ROOT,manifestPath)),manifest=JSON.parse(bytes),sources=coastalBoatyardAudioSources(),newIds=Object.keys(sources).filter(id=>!COASTAL_BOATYARD_AUDIO_REUSES[id]);assert.deepEqual(Object.keys(manifest).sort(),newIds.sort(),'No missing or duplicate familiar audio alias rows');hashes[manifestPath]=coastalBoatyardSHA(bytes);
 const earlier={};for(const f of await fs.readdir(path.join(ROOT,'src/data/opening')))if(f==='audioModels.json'||f.endsWith('AudioModels.json'))Object.assign(earlier,JSON.parse(await fs.readFile(path.join(ROOT,'src/data/opening',f),'utf8')));
 const privateManifest=JSON.parse(await fs.readFile(path.join(ROOT,'.local/coastalBoatyard/audio/manifest.json'),'utf8'));
 for(const[id,source]of Object.entries(sources)){const canonical=COASTAL_BOATYARD_AUDIO_REUSES[id]||id,row=earlier[canonical],expected=privateManifest.clips[id];assert.equal(row?.ar,source.ar,id);assert.equal(row?.en,source.en,id);assert.equal(row?.source,COASTAL_BOATYARD_AUDIO_REUSES[id]?expected.reusedSource:source.source,id);assert.equal(row?.sha256,expected.sha256,id);assert.equal(row?.review,'pending-native-review');assert.equal(row?.nativeHumanRecording,false);assert(/^[A-Za-z0-9_-]+\.wav$/.test(row.file));const file='public/assets/opening/audio/'+row.file,clip=await fs.readFile(path.join(ROOT,file));assert.equal(coastalBoatyardSHA(clip),row.sha256);hashes[file]=row.sha256;}
 const assets=[...Object.keys(COASTAL_BOATYARD_ART),...Object.keys(COASTAL_BOATYARD_IDS).map(id=>'ground-'+id),...Object.keys(COASTAL_BOATYARD_WORDS).flatMap(id=>['coastalBoatyard-word-'+id,'word-'+id]),'people'];for(const key of assets){const file='public/assets/opening/'+key+'.png';hashes[file]=coastalBoatyardSHA(await fs.readFile(path.join(ROOT,file)));}
 const boundPath='src/data/opening/coastalBoatyardAudioBindings.json',boundBytes=await fs.readFile(path.join(ROOT,boundPath)),bound=JSON.parse(boundBytes);hashes[boundPath]=coastalBoatyardSHA(boundBytes);for(const id of Object.keys(sources))assert(coastalBoatyardAudioBinding(id,bound),'Exact real player model binding '+id);
 const ownScripts=(await fs.readdir(path.join(ROOT,'scripts'))).filter(file=>/^coastalBoatyard.*\.mjs$/.test(file)).map(file=>'scripts/'+file);
 const ownData=(await fs.readdir(path.join(ROOT,'src/data/oasis'))).filter(file=>/^coastalBoatyard.*\.js$/.test(file)).map(file=>'src/data/oasis/'+file);
 const dependent=['scripts/coastalArrival-browser-navigation.mjs','src/data/oasis/nativePeopleAtlas.js','src/data/oasis/nativePeopleAtlasBaseline.json','scripts/silent-firefox.mjs','scripts/firefox-art-recovery-requests.mjs','scripts/mountainScholar-browser-helpers.mjs','scripts/bedouin-stories-public-helpers.mjs','scripts/coastalArrival-browser-media.mjs','src/components/Opening/CoastalBoatyardMoment.jsx','src/components/Opening/CoastalBoatyardConnectedMoment.jsx','src/components/Opening/NativeWord.jsx','src/components/Opening/OpeningLesson.jsx','src/components/Opening/DistrictTrial.jsx','src/components/Opening/ModelledExchange.jsx','src/components/Demo/DemoCheckActions.jsx','src/store/slices/openingSlice.js','src/services/saveManager.js','src/data/opening/learning.js','src/data/opening/camera.js','src/data/oasis/roadCurriculum.js','src/data/oasis/districtTrials.js','src/data/oasis/campaignJourney.js'];
 for(const file of [...ownScripts,...ownData,...dependent])hashes[file]=coastalBoatyardSHA(await fs.readFile(path.join(ROOT,file)));
 const atlas=nativePeopleAtlasInfo(OPENING_PLACEMENTS.peopleRows);assert(atlas&&atlas.rowCount===223,'Require the exact expanded Boatyard cast sheet');
 const oldSheet=await fs.readFile(path.join(ROOT,'public/assets/opening/people.png'));assert.equal(coastalBoatyardSHA(oldSheet),NATIVE_PEOPLE_BASELINE_SHA256,'The owner-mixed original remains byte exact');
 const expandedPath='public/assets/opening/'+atlas.filename,expanded=await fs.readFile(path.join(ROOT,expandedPath));
 assert.equal(expanded.subarray(0,8).toString('hex'),'89504e470d0a1a0a');assert.equal(expanded.readUInt32BE(16),atlas.width);assert.equal(expanded.readUInt32BE(20),atlas.height);
 const pixelsReceipt=JSON.parse(await fs.readFile(path.join(ROOT,'.local/complete-game-evidence/native-people-atlas-registration/Boatyard/art/actual-generated-sheet.json'),'utf8'));
 assert.equal(pixelsReceipt.originalRGBAExact,true);assert.equal(pixelsReceipt.preservedOriginalFrames,3472);assert.equal(coastalBoatyardSHA(expanded),pixelsReceipt.candidateSHA256,'Use the exact privately decoded original-prefix-preserving sheet');hashes[expandedPath]=coastalBoatyardSHA(expanded);
 hashes['dist/sw.js']=coastalBoatyardSHA(await fs.readFile(path.join(ROOT,'dist/sw.js')));return hashes;
}
export function assertCoastalBoatyardEarlierPreserved(final,prior){
 for(const[id,value]of Object.entries(prior.oasisJourney))if(id!=='coastalBoatyard')assert.deepEqual(final.oasisJourney[id],value,'Earlier normal journey '+id);
 for(const key of ['letters','exchanges','requests'])assert.deepEqual(final.opening[key],prior.opening[key],'Earlier normal learning '+key);
 for(const[key,value]of Object.entries(prior.opening.facts))assert.deepEqual(final.opening.facts[key],value,'Earlier normal fact '+key);
 assert.deepEqual(final.opening.trialHistory.slice(0,prior.opening.trialHistory.length),prior.opening.trialHistory,'Earlier normal trial history');
 for(const[id,value]of Object.entries(prior.opening.words))if(!COASTAL_BOATYARD_REUSES.includes(id))assert.deepEqual(final.opening.words[id],value,'Earlier unrelated word '+id);
}
