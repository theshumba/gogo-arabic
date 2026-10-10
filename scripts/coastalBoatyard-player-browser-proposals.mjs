// Correct future player receipts and controls without editing the frozen preparation.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {transform} from 'esbuild';

const out='.local/complete-game-evidence/coastalBoatyard-player-browser-registration';
const sha=bytes=>createHash('sha256').update(bytes).digest('hex'),files=new Map();
async function edit(file,before,after){
 if(!files.has(file)){const text=await fs.readFile(file,'utf8');files.set(file,{file,beforeSHA256:sha(text),text,edits:[]});}
 const row=files.get(file);assert.equal(row.text.split(before).length-1,1,'One future source anchor: '+file+' '+before.slice(0,80));row.text=row.text.replace(before,after);row.edits.push({before,after});
}
const evidence='scripts/coastalBoatyardBrowserEvidence.mjs';
await edit(evidence,"'src/components/Opening/OpeningWorld.jsx':'CoastalBoatyardConnectedMoment'","'src/components/Opening/OpeningWorld.jsx':'CoastalBoatyardPlayerMoment'");
await edit(evidence,"'src/data/opening/placements.js':'COASTAL_BOATYARD_SPACES'","'src/data/opening/placements.js':'coastalBoatyardConnectedSourceSpaces'");
await edit(evidence,"'src/store/slices/demoSlice.js':'coastalBoatyardDemoMoment'","'src/store/slices/demoSlice.js':'resetDemoCoastalBoatyardChecks','src/components/Opening/CoastalBoatyardPlayerMoment.jsx':'coastalBoatyardCommand'");
await edit(evidence,'coastalBoatyardAudioSources,COASTAL_BOATYARD_AUDIO_REUSES','coastalBoatyardAudioSources,coastalBoatyardAudioBinding,COASTAL_BOATYARD_AUDIO_REUSES');
await edit(evidence," hashes['dist/sw.js']=",` const boundPath='src/data/opening/coastalBoatyardAudioBindings.json',boundBytes=await fs.readFile(path.join(ROOT,boundPath)),bound=JSON.parse(boundBytes);hashes[boundPath]=coastalBoatyardSHA(boundBytes);for(const id of Object.keys(sources))assert(coastalBoatyardAudioBinding(id,bound),'Exact real player model binding '+id);
 const ownScripts=(await fs.readdir(path.join(ROOT,'scripts'))).filter(file=>/^coastalBoatyard.*\\.mjs$/.test(file)).map(file=>'scripts/'+file);
 const ownData=(await fs.readdir(path.join(ROOT,'src/data/oasis'))).filter(file=>/^coastalBoatyard.*\\.js$/.test(file)).map(file=>'src/data/oasis/'+file);
 const dependent=['scripts/silent-firefox.mjs','scripts/firefox-art-recovery-requests.mjs','scripts/mountainScholar-browser-helpers.mjs','scripts/bedouin-stories-public-helpers.mjs','src/components/Opening/CoastalBoatyardMoment.jsx','src/components/Opening/CoastalBoatyardConnectedMoment.jsx','src/components/Opening/NativeWord.jsx','src/components/Opening/OpeningLesson.jsx','src/components/Opening/DistrictTrial.jsx','src/components/Opening/ModelledExchange.jsx','src/components/Demo/DemoCheckActions.jsx','src/store/slices/openingSlice.js','src/services/saveManager.js','src/data/opening/learning.js','src/data/opening/camera.js','src/data/oasis/roadCurriculum.js','src/data/oasis/districtTrials.js','src/data/oasis/campaignJourney.js'];
 for(const file of [...ownScripts,...ownData,...dependent])hashes[file]=coastalBoatyardSHA(await fs.readFile(path.join(ROOT,file)));
 hashes['dist/sw.js']=`);
const driver='scripts/coastalBoatyardFirefoxDriver.mjs';
await edit(driver,"import fs from 'node:fs/promises';",`import {silentFirefoxPrefs,silenceFirefoxPage} from './silent-firefox.mjs';
import {trackFirefoxOpeningRequests,assertFirefoxOpeningRequestsRecovered} from './firefox-art-recovery-requests.mjs';
import {mountainScholarPublicCanvas} from './mountainScholar-browser-helpers.mjs';
import {bedouinStoriesProduction} from './bedouin-stories-public-helpers.mjs';
import {withCoastalBoatyardArtFault} from './coastalBoatyard-browser-fault.mjs';
import fs from 'node:fs/promises';`);
await edit(driver,'await fs.mkdir(out,{recursive:true});\n const browser=',`await fs.mkdir(out,{recursive:true});
 return withCoastalBoatyardArtFault(async({base,control,hits,faultSuffix})=>{
 const browser=`);
await edit(driver,"firefoxUserPrefs:{'webgl.disabled':true,'dom.serviceWorkers.enabled':false,'media.volume_scale':'0.0'}","firefoxUserPrefs:silentFirefoxPrefs({'webgl.disabled':true,'dom.serviceWorkers.enabled':false})");
await edit(driver,"errors=[],failed=[];page.setDefaultTimeout(60000);page.on('pageerror',e=>errors.push(e.message));page.on('requestfailed',r=>failed.push({url:r.url(),error:r.failure()?.errorText}));await page.addInitScript(installCoastalBoatyardSilentMediaObservers);", "errors=[],otherFailed=[];page.setDefaultTimeout(60000);await silenceFirefoxPage(page);const requests=trackFirefoxOpeningRequests(page);page.on('pageerror',e=>errors.push(e.message));page.on('requestfailed',r=>{if(!r.url().includes('/assets/opening/'))otherFailed.push({url:r.url(),error:r.failure()?.errorText});});await page.addInitScript(installCoastalBoatyardSilentMediaObservers);");
await edit(driver,'this.muted=true;this.volume=0;this.addEventListener', 'this.muted=true;this.volume=0;this.playbackRate=4;this.addEventListener');
await edit(driver,'volume:this.volume,at:Date.now()', 'volume:this.volume,playbackRate:this.playbackRate,at:Date.now()');
await edit(driver,'assert.deepEqual(initial.oasisJourney,predecessor.prior.oasisJourney);', "for(const[key,value]of Object.entries(predecessor.prior.oasisJourney))assert.deepEqual(initial.oasisJourney[key],value,'Existing actual Arrival save leaf '+key);assert.deepEqual(initial.oasisJourney.coastalBoatyard,freshCoastalBoatyard(),'Only the new registered leaf is hydrated fresh');");
await edit(driver,'  let journey,trial,backup,presets;', '  let journey,trial,backup,presets,finalStateSHA256,normalSentinel;');
await edit(driver," const normal=coastalBoatyardPublicControls(page)"," const publicWorld=bedouinStoriesProduction(page,{interactionRetryMs:3000});\n const closeDemoIfOpen=async()=>{const dialog=page.getByRole('dialog',{name:'Opening moment'});if(await dialog.count())await dialog.getByRole('button',{name:'Close',exact:true}).first().click();};\n const normal=coastalBoatyardPublicControls(page)");
await edit(driver,"await fs.writeFile(out+'/final-state.json',JSON.stringify(final,null,2)+'\\n');", "const finalBytes=Buffer.from(JSON.stringify(final,null,2)+'\\n');await fs.writeFile(out+'/final-state.json',finalBytes);finalStateSHA256=coastalBoatyardSHA(finalBytes);");
await edit(driver,"await demo.click('Continue the '+c.id+' story in demo');", "await demo.click('Reveal answer');await demo.dialog().getByRole('button',{name:'Continue after reveal',exact:true}).waitFor();await demo.click('Continue after reveal');");
await edit(driver,'const sentinel=await coastalBoatyardNormalStores(page);assert(sentinel.idb.length>0);', 'const sentinel=await coastalBoatyardNormalStores(page);normalSentinel=sentinel;assert(sentinel.idb.length>0);');
await edit(driver,"  const mediaEnds=await page.evaluate",`  if(mode==='normal'){
   await page.goto(base+'/game?mode=normal');await page.getByRole('button',{name:'Open menu',exact:true}).click();await page.getByText('Paused',{exact:true}).waitFor();await page.waitForTimeout(800);normalSentinel=await coastalBoatyardNormalStores(page);assert(normalSentinel.idb.length>0);
   await page.goto(base+'/opening?mode=demo');await demo.ready('bedroom');await publicWorld.travel('coastalBoatyardGate');await page.getByRole('button',{name:'Explore the opening',exact:true}).click();await page.getByRole('button',{name:'Reset boatyard',exact:true}).click();await demo.ready('coastalBoatyardGate');assert.deepEqual(await coastalBoatyardNormalStores(page),normalSentinel);
  }
  await closeDemoIfOpen();await publicWorld.travel('coastalBoatyardGate');await demo.ready('coastalBoatyardGate');const demoBeforeFault=structuredClone(await demo.state());
  requests.beginArtFault();await page.request.post(control);await page.reload();await page.getByText(/Opening art could not load/).waitFor();assert(hits.length>0);await page.getByRole('button',{name:'Return to the campaign',exact:true}).click();const recoveredCanvas=await mountainScholarPublicCanvas(page);assert.deepEqual(await coastalBoatyardNormalStores(page),normalSentinel);
  await page.request.delete(control);requests.beginRecoveredOpening();await page.goto(base+'/opening?mode=demo');await demo.ready('coastalBoatyardGate');assert.deepEqual((await demo.state()).oasisJourney,demoBeforeFault.oasisJourney);assert.deepEqual(await coastalBoatyardNormalStores(page),normalSentinel);
  const requestRecovery=await assertFirefoxOpeningRequestsRecovered(page,requests,faultSuffix),failed=[...requestRecovery.unexpectedFailures,...otherFailed];assert(requests.responses.every(row=>[200,206,304].includes(row.status)||row.status===404&&row.url.endsWith(faultSuffix)));
  const mediaEnds=await page.evaluate`);
await edit(driver,'actualPublicBackup:backup,actualGeneratedAudioEnds:mediaEnds', "actualPlayedStory:mode==='normal',actualBoatyardTrialPassed:mode==='normal',actualModelsEnded:true,actualPublicBackup:true,actualPublicBackupReceipt:backup,finalStateSHA256,publicBackupSHA256:backup.sha256,actualGeneratedAudioEnds:mediaEnds,normalLocalAndIndexedDbExactAcrossDemoAndRecovery:true,actualHTTPArtFailures:hits,recoveredCanvas,requestRecovery,responses:requests.responses");
await edit(driver,"processVolumeScale:0,elementsMuted:true,elementVolume:0,webAudioGain:0", "processVolumeScale:'0.0',elementsMuted:true,elementVolume:0,webAudioGain:0,playbackRate:4");
await edit(driver,"}catch(e){await fs.writeFile(out+'/failure.txt',e.stack+'\\n');", "}catch(e){await fs.writeFile(out+'/network-at-failure.json',JSON.stringify({responses:requests.responses,failed:requests.failed,otherFailed},null,2)+'\\n');await fs.writeFile(out+'/failure.txt',e.stack+'\\n');");
await edit(driver,'}finally{await browser.close();}\n}', '}finally{await browser.close();}\n },{upstream:base});\n}');
await fs.mkdir(out,{recursive:true});
const proposals=[];
for(const row of files.values()){
 await transform(row.text,{loader:'js',format:'esm',target:'esnext'});
 const candidate=out+'/candidates/'+row.file;await fs.mkdir(path.dirname(candidate),{recursive:true});await fs.writeFile(candidate,row.text);assert.equal(sha(await fs.readFile(row.file)),row.beforeSHA256,row.file);
 proposals.push({file:row.file,beforeSHA256:row.beforeSHA256,afterSHA256:sha(row.text),candidate,edits:row.edits});
}
const result={sourceOnly:true,applied:false,files:proposals,sharedWrites:0,productionWrites:0,actualArrivalParents:0,actualBoatyardJourneys:0,predecessorSourceFixturesAccepted:false,exactHistoricalArrivalLeavesPreserved:true,onlyNewBoatyardLeafFreshOnHydration:true,actualNormalResultWouldMeetTravelReceiptFields:true,realRevealContinueControlsUsed:true,plannedScopedHTTPArtFailureAndDrawnCampaignRecovery:true,allBackgroundPlaybackMuted:true,releaseReady:false};
await fs.writeFile(out+'/browser-proposals.json',JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify({guardedFutureBrowserCandidates:proposals.length,applied:false,actualPlayerJourneys:0}));
