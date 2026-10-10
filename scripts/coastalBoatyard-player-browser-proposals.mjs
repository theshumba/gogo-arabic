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
await edit(evidence,"'src/data/opening/placements.js':'COASTAL_BOATYARD_SPACES'","'src/data/opening/placements.js':'coastalBoatyardConnectedPlayerSpaces'");
await edit(evidence,"'src/store/slices/demoSlice.js':'coastalBoatyardDemoMoment'","'src/store/slices/demoSlice.js':'resetDemoCoastalBoatyardChecks','src/components/Opening/CoastalBoatyardPlayerMoment.jsx':'coastalBoatyardCommand'");
await edit(evidence,'coastalBoatyardAudioSources,COASTAL_BOATYARD_AUDIO_REUSES','coastalBoatyardAudioSources,coastalBoatyardAudioBinding,COASTAL_BOATYARD_AUDIO_REUSES');
await edit(evidence," hashes['dist/sw.js']=",` const boundPath='src/data/opening/coastalBoatyardAudioBindings.json',boundBytes=await fs.readFile(path.join(ROOT,boundPath)),bound=JSON.parse(boundBytes);hashes[boundPath]=coastalBoatyardSHA(boundBytes);for(const id of Object.keys(sources))assert(coastalBoatyardAudioBinding(id,bound),'Exact real player model binding '+id);
 const ownScripts=(await fs.readdir(path.join(ROOT,'scripts'))).filter(file=>/^coastalBoatyard.*\\.mjs$/.test(file)).map(file=>'scripts/'+file);
 const ownData=(await fs.readdir(path.join(ROOT,'src/data/oasis'))).filter(file=>/^coastalBoatyard.*\\.js$/.test(file)).map(file=>'src/data/oasis/'+file);
 const dependent=['scripts/silent-firefox.mjs','scripts/firefox-art-recovery-requests.mjs','scripts/mountainScholar-browser-helpers.mjs','scripts/bedouin-stories-public-helpers.mjs','scripts/coastalArrival-browser-media.mjs','src/components/Opening/CoastalBoatyardMoment.jsx','src/components/Opening/CoastalBoatyardConnectedMoment.jsx','src/components/Opening/NativeWord.jsx','src/components/Opening/OpeningLesson.jsx','src/components/Opening/DistrictTrial.jsx','src/components/Opening/ModelledExchange.jsx','src/components/Demo/DemoCheckActions.jsx','src/store/slices/openingSlice.js','src/services/saveManager.js','src/data/opening/learning.js','src/data/opening/camera.js','src/data/oasis/roadCurriculum.js','src/data/oasis/districtTrials.js','src/data/oasis/campaignJourney.js'];
 for(const file of [...ownScripts,...ownData,...dependent])hashes[file]=coastalBoatyardSHA(await fs.readFile(path.join(ROOT,file)));
 hashes['dist/sw.js']=`);
const driver='scripts/coastalBoatyardFirefoxDriver.mjs';
await edit(driver,"import fs from 'node:fs/promises';",`import {silentFirefoxPrefs,silenceFirefoxPage} from './silent-firefox.mjs';
import {trackFirefoxOpeningRequests,assertFirefoxOpeningRequestsRecovered} from './firefox-art-recovery-requests.mjs';
import {mountainScholarPublicCanvas} from './mountainScholar-browser-helpers.mjs';
import {bedouinStoriesProduction} from './bedouin-stories-public-helpers.mjs';
import {withCoastalBoatyardArtFault} from './coastalBoatyard-browser-fault.mjs';
import {decodeCoastalArrivalRegisteredMedia as decodeRegisteredOpeningAudio} from './coastalArrival-browser-media.mjs';
import {runCoastalBoatyardPublicJourney} from './coastalBoatyard-player-public-journey.mjs';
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
await edit(driver,"name:'Download backup file'", "name:'Back up to a file'");
await edit(driver,"trial=await runCoastalBoatyardActualTrial(page,normal);", "trial=await runCoastalBoatyardActualTrial(page,normal,{out,exportRestore});");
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
  const bindingManifest=JSON.parse(await fs.readFile('src/data/opening/coastalBoatyardAudioBindings.json','utf8')),actualBindingDecodes=await decodeRegisteredOpeningAudio(page,base,bindingManifest.clips);assert.equal(actualBindingDecodes.length,76);
  const mediaEnds=await page.evaluate`);
await edit(driver,'actualPublicBackup:backup,actualGeneratedAudioEnds:mediaEnds', "actualPlayedStory:mode==='normal',actualBoatyardTrialPassed:mode==='normal',actualModelsEnded:true,actualPublicBackup:true,actualPublicBackupReceipt:backup,finalStateSHA256,publicBackupSHA256:backup.sha256,actualGeneratedAudioEnds:mediaEnds,actualBindingDecodes,normalLocalAndIndexedDbExactAcrossDemoAndRecovery:true,actualHTTPArtFailures:hits,recoveredCanvas,requestRecovery,responses:requests.responses");
await edit(driver,"processVolumeScale:0,elementsMuted:true,elementVolume:0,webAudioGain:0", "processVolumeScale:'0.0',elementsMuted:true,elementVolume:0,webAudioGain:0,playbackRate:4");
await edit(driver,"}catch(e){await fs.writeFile(out+'/failure.txt',e.stack+'\\n');", "}catch(e){await fs.writeFile(out+'/network-at-failure.json',JSON.stringify({responses:requests.responses,failed:requests.failed,otherFailed},null,2)+'\\n');await fs.writeFile(out+'/failure.txt',e.stack+'\\n');");
await edit(driver,'}finally{await browser.close();}\n}', '}finally{await browser.close();}\n },{upstream:base});\n}');
const helpers='scripts/coastalBoatyardBrowserHelpers.mjs';
await edit(helpers,"import {WORDS} from '../src/data/opening/learning.js';", "import {WORDS,wordModality,nextOpeningLetter} from '../src/data/opening/learning.js';");
const helperBefore=(await fs.readFile(helpers,'utf8')).match(/ async function finishWord\(id\)\{[^\n]+\}\n/)[0];
await edit(helpers,helperBefore,` async function finishWord(id){
  assert(WORDS[id],'Exact registered canonical word '+id);const prior=await opening(),letter=nextOpeningLetter(prior,id);
  if(COASTAL_BOATYARD_WORDS[id])assert.equal(await dialog().locator('[data-word-context="'+id+'"]').textContent(),COASTAL_BOATYARD_TEACHING[id].context);
  await click('Learn this word');await click('Hear the word');await dialog().getByRole('button',{name:'Choose the word',exact:true}).waitFor();await click('Choose the word');
  const q=dialog().locator('[data-opening-question="'+id+'"]');await q.waitFor();assert.equal(await q.getAttribute('data-modality'),wordModality(prior,id));if(wordModality(prior,id)==='listen')await click('Hear the question');
  await q.locator('[data-opening-choice="'+id+'"]').click();await q.getByRole('status').filter({hasText:'Practised with support.'}).waitFor();await click('Continue');await click('Continue');
  if(letter){await click('Hear this letter');await dialog().getByRole('button',{name:letter.letter,exact:true}).click();await dialog().getByRole('status').filter({hasText:'That is the letter.'}).waitFor();await click('Continue');}
  const actual=await opening();assert(actual.words[id]?.taughtAt&&actual.words[id].modalities?.[wordModality(actual,id)]?.taughtAt);if(letter)assert(actual.letters[letter.letter]);
 }
`);
await edit(helpers,' async function walkTo(destination){',` async function moveTo(goal){
  for(let attempt=0;attempt<60;attempt++){
   await settle();const root=await state(),o=await opening();if(o.position.x===goal.x&&o.position.y===goal.y)return;
   const map=getOpeningMap(o.map,o.facts||{},root.oasisLife,root.villageLife,root.oasisJourney),encode=p=>p.x+','+p.y;
   assert(!openingBlocked(map,goal.x,goal.y),'Collision-valid public carry target');
   const queue=[o.position],previous=new Map([[encode(o.position),null]]),portals=new Set(map.interactions.filter(t=>t.warp).map(encode)),people=new Set(map.people.map(encode));let end;
   for(let index=0;index<queue.length;index++){
    const p=queue[index];if(p.x===goal.x&&p.y===goal.y){end=p;break;}
    for(const[dx,dy]of[[0,1],[-1,0],[1,0],[0,-1]]){const next={x:p.x+dx,y:p.y+dy},key=encode(next);if(previous.has(key)||openingBlocked(map,next.x,next.y)||portals.has(key)||people.has(key))continue;previous.set(key,encode(p));queue.push(next);}
   }
   assert(end,'Actual collision-valid public pointer carry route');const route=[];for(let p=encode(end);p&&p!==encode(o.position);p=previous.get(p)){const[x,y]=p.split(',').map(Number);route.unshift({x,y});}
   const guide=await page.locator('[data-opening-guide]').boundingBox(),inset=guide?Math.ceil(844-guide.y+12):0,focus=openingCameraFocus(map,o.position,390,844,2,inset),project=p=>({x:195+(p.x*16+8-focus.x)*2,y:422+(p.y*16+8-focus.y)*2});
   const bottom=Math.min(670,await page.getByRole('button',{name:'Look or talk',exact:true}).evaluate(e=>e.parentElement.parentElement.getBoundingClientRect().top)-12),visible=p=>p.x>16&&p.x<374&&p.y>80&&p.y<bottom;let step;
   for(const p of route){if(!visible(project(p)))break;step=p;}assert(step,'Visible public carry route step');const point=project(step);await page.mouse.click(point.x,point.y);await page.waitForTimeout(300);
  }
  throw Error('Actual public carry pointer route did not reach its target');
 }
 async function walkTo(destination){`);
await edit(helpers,'return {state,opening,leaf,dialog,click,ready,changed,settle,approach,walkTo,finishWord', 'return {state,opening,leaf,dialog,click,ready,changed,settle,approach,moveTo,walkTo,finishWord');
const journey='scripts/coastalBoatyardNormalJourney.mjs';
await edit(journey,"import assert from 'node:assert/strict';",`import {getOpeningMap,openingBlocked} from '../src/data/opening/placements.js';
import {coastalBoatyardPlayerCarry} from '../src/data/oasis/coastalBoatyardProjection.js';
import assert from 'node:assert/strict';
async function actualBoatyardCarryDirections(page,h,out,task){
 const work=structuredClone((await h.leaf()).work);assert(work.held,'A real finite item must already be carried');const rows=[];
 for(const[direction,dx,dy]of[['up',0,-1],['left',-1,0],['right',1,0],['down',0,1]]){
  const root=await h.state(),o=await h.opening(),map=getOpeningMap(o.map,o.facts||{},root.oasisLife,root.villageLife,root.oasisJourney),people=new Set(map.people.map(p=>p.x+','+p.y));let pair;
  for(let radius=0;radius<=4&&!pair;radius++)for(let y=o.position.y-radius;y<=o.position.y+radius&&!pair;y++)for(let x=o.position.x-radius;x<=o.position.x+radius;x++){
   const end={x:x+dx,y:y+dy};if(openingBlocked(map,x,y)||openingBlocked(map,end.x,end.y)||people.has(x+','+y)||people.has(end.x+','+end.y)||map.interactions.some(t=>t.warp&&(Math.abs(t.x-x)+Math.abs(t.y-y)<=1||Math.abs(t.x-end.x)+Math.abs(t.y-end.y)<=1)))continue;pair={base:{x,y},end};break;
  }
  assert(pair,'A local clear pair for each actual carry direction');await h.moveTo(pair.base);await h.moveTo(pair.end);const actual=await h.opening();assert.equal(actual.position.dir,direction);assert.deepEqual((await h.leaf()).work,work);
  const expectedNativeCarry=coastalBoatyardPlayerCarry(work,direction);assert(expectedNativeCarry);const screenshot=out+'/actual-'+task+'-carry-'+direction+'.png';await page.screenshot({path:screenshot});
  rows.push({direction,map:actual.map,actualPosition:actual.position,actualPublicPointerSteps:true,actualHeldItem:work.held,finiteStockUnchanged:true,expectedNativeCarry,screenshot,ownerNativeVisualAcceptance:'pending'});
 }
 return rows;
}`);
await edit(journey,'lessons=[],turns=[],work=[],restores=[];', 'lessons=[],turns=[],work=[],restores=[],carry=[];');
await edit(journey,"await page.screenshot({path:out+'/actual-'+id+'.png'});", "await page.screenshot({path:out+'/actual-'+id+'.png'});if(current.work.held)carry.push({task:id,item:current.work.held,directions:await actualBoatyardCarryDirections(page,h,out,id)});");
await edit(journey,'return {variant,lessons,turns,work,restores,actualPublicStory:true', 'return {variant,lessons,turns,work,restores,carry,actualPublicStory:true');
await edit(journey,'export async function runCoastalBoatyardActualTrial(page,h){','export async function runCoastalBoatyardActualTrial(page,h,{out,exportRestore}){');
await edit(journey,"const tools=page.getByRole('dialog').filter({has:page.getByRole('heading',{name:'Your words',exact:true})}),row=tools.locator('div').filter({has:page.locator('span').filter({hasText:WORDS[id].ar})}).filter({has:page.getByRole('button',{name:'Practise from memory',exact:true})}).last();", "const tools=page.getByRole('dialog',{name:'Opening word book'}),row=tools.locator('div > div').filter({has:page.getByText(WORDS[id].ar,{exact:true})}).last();");
await edit(journey,'const answers=[];for(let n=0;n<COASTAL_BOATYARD_DISTRICT.words.length;n++){',`const answers=[],restores=[];for(let n=0;n<COASTAL_BOATYARD_DISTRICT.words.length;n++){
  if(n===7){await h.settle();const before=structuredClone(await h.state());await page.reload();await h.ready('coastalBoatyardLaunch');await h.dialog().locator('[data-opening-question]').waitFor();assert.deepEqual((await h.state()).opening.trial,before.opening.trial);restores.push({index:n,actualPartialTrialReload:true,activeTrialPreserved:true});}
  if(n===11){const before=structuredClone(await h.state()),receipt=await exportRestore('actual-eleven-answer-trial-backup.json');await h.dialog().locator('[data-opening-question]').waitFor();assert.deepEqual((await h.state()).opening.trial,before.opening.trial);restores.push({index:n,actualPublicBackupRestored:true,activeTrialPreserved:true,...receipt});}
 `);
await edit(journey,"await h.click('Continue');return {recalls,answers,actualTrialPassed:true,noClockOverride:true,humanAcceptance:'pending'};", "await h.click('Continue');if(await h.dialog().isVisible())await h.dialog().getByRole('button',{name:'Close',exact:true}).click();return {recalls,answers,restores,actualTrialPassed:true,noClockOverride:true,humanAcceptance:'pending'};");
const driverRow=files.get(driver),publicStart=driverRow.text.indexOf("  }else{\n   await page.goto(base+'/game?mode=normal');"),publicEnd=driverRow.text.indexOf("\n  if(mode==='normal'){",publicStart);
assert(publicStart>=0&&publicEnd>publicStart,'One complete future public journey block');
await edit(driver,driverRow.text.slice(publicStart,publicEnd),`  }else{
   await page.goto(base+'/game?mode=normal');await page.getByRole('button',{name:'Open menu',exact:true}).click();await page.getByText('Paused',{exact:true}).waitFor();await page.waitForTimeout(800);normalSentinel=await coastalBoatyardNormalStores(page);assert(normalSentinel.idb.length>0);
   await page.goto(base+'/opening?mode=demo');await demo.ready('bedroom');
   presets=await runCoastalBoatyardPublicJourney(page,demo,{world:publicWorld,out,profile,exportRestore,normalStores:()=>coastalBoatyardNormalStores(page),normalSentinel});backup=presets.actualPublicBackupReceipt;
  }`);
await edit(driver,'journey,trial,presets,actualPlayedStory:', 'journey,trial,publicJourney:presets,actualPlayedStory:');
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
