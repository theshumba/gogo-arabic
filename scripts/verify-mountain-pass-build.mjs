// Compiled public controls and real media, kept separate from normal learning evidence.
import {firefox} from 'playwright';
import {silentFirefoxPrefs,silenceFirefoxPage} from './silent-firefox.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {bedouinStoriesProduction} from './bedouin-stories-public-helpers.mjs';
import {openingBrowser} from './opening-browser-helpers.mjs';
import {readCompletedNormalCheckpoint} from './normal-evidence-paths.mjs';
import {buildBackup} from '../src/services/saveManager.js';
import {MOUNTAIN_PASS_DEMO_MOMENTS,mountainPassDemoPose} from '../src/data/oasis/mountainPassDemo.js';
import {mountainPassConversation,mountainPassTurn,mountainPassReadings,validateMountainPass,MOUNTAIN_PASS_LINES} from '../src/data/oasis/mountainPass.js';
import {MOUNTAIN_PASS_CAST,MOUNTAIN_PASS_SPACES} from '../src/data/oasis/mountainPassPlaces.js';
import {MOUNTAIN_PASS_WORDS} from '../src/data/oasis/mountainPassCurriculum.js';

const base=process.env.GOGO_BASE_URL||'http://127.0.0.1:3167/gogo-arabic';
const out=process.env.GOGO_PASS_PUBLIC_OUT||'.local/complete-game-evidence/gogo-mountain-pass-public';
const contextLimit=Number(process.env.GOGO_PASS_CONTEXT_LIMIT||16);
assert(Number.isInteger(contextLimit)&&contextLimit>=1&&contextLimit<=16);
await fs.mkdir(out,{recursive:true});
const paths=['scripts/silent-firefox.mjs','scripts/verify-mountain-pass-build.mjs','scripts/bedouin-stories-public-helpers.mjs','scripts/opening-browser-helpers.mjs','src/components/Opening/MountainPassMoment.jsx','src/components/Opening/ModelledExchange.jsx','src/data/opening/questionChoices.js','src/components/Opening/OpeningLesson.jsx','src/components/Opening/OpeningWorld.jsx','src/game/scenes/OpeningScene.js','src/data/opening/placements.js','src/data/oasis/roadCurriculum.js','src/data/oasis/districtTrials.js','src/data/oasis/mountainPass.js','src/data/oasis/mountainPassCommands.js','src/data/oasis/mountainPassDemo.js','src/data/oasis/mountainPassProjection.js','src/game/systems/MountainPassGuide.js','src/store/slices/oasisJourneySlice.js','src/store/slices/demoSlice.js','src/services/openingAudio.js'];
const sha=b=>createHash('sha256').update(b).digest('hex'),sourceHashes={};
for(const p of paths)sourceHashes[p]=sha(await fs.readFile(p));
await fs.writeFile(out+'/source-hashes-at-start.json',JSON.stringify(sourceHashes,null,2));
const browser=await firefox.launch({headless:true,firefoxUserPrefs:silentFirefoxPrefs({'webgl.disabled':true,'dom.serviceWorkers.enabled':false})});
const page=await browser.newPage({viewport:{width:390,height:844}}),errors=[],failed=[],responses=[],textures=[];
await silenceFirefoxPage(page);page.setDefaultTimeout(30000);
await page.addInitScript(()=>{const OriginalAudio=window.Audio;window.Audio=function(src){const a=new OriginalAudio(src);a.muted=true;a.playbackRate=4;return a;};});
page.on('pageerror',e=>errors.push(e.message));
page.on('console',m=>{if(/texture.*(not found|missing)|missing.*texture/i.test(m.text()))textures.push(m.text());});
page.on('requestfailed',r=>{if(r.url().includes('/assets/opening/'))failed.push({url:r.url(),error:r.failure()?.errorText});});
page.on('response',r=>{if(r.url().includes('/assets/opening/'))responses.push({url:r.url(),status:r.status()});});
const world=bedouinStoriesProduction(page,{interactionRetryMs:3000}),normalSave=openingBrowser(page).normalSave;
const dialog=()=>page.getByRole('dialog',{name:'Opening moment'}),click=name=>dialog().getByRole('button',{name,exact:true}).click();
const back=()=>click('Back to the Departure story'),entry=async()=>(await world.journey()).mountainPass;
const names=Object.fromEntries(MOUNTAIN_PASS_CAST.map(([id,name])=>[id,name]));
async function ready(){await page.getByRole('button',{name:'Look or talk',exact:true}).waitFor();await page.getByText('Opening the village...',{exact:true}).waitFor({state:'hidden'});await page.waitForTimeout(300);}
async function preset(id,context){
 await page.getByRole('button',{name:'Explore the opening',exact:true}).click();
 for(const [label,value] of [['Pass Departure moment',id],['Retelling detail',context.variant],['Departure stop order',context.route],['Departure weather account',context.weatherVariant],['Departure visitor requests',context.shelterVariant]])await page.getByLabel(label,{exact:true}).selectOption(value);
 await page.getByRole('button',{name:'Enter Pass Departure moment',exact:true}).click();await ready();
}
const contexts=[];
for(const variant of ['wrong-time','wrong-need'])for(const route of ['shelter-first','station-first'])for(const weatherVariant of ['east-wet','west-wet'])for(const shelterVariant of ['sami-quiet','rana-quiet'])contexts.push({variant,route,weatherVariant,shelterVariant});
try{
 const sw=await fs.readFile('dist/sw.js','utf8'),parse=text=>JSON.parse(text.slice(text.indexOf('{'),text.indexOf(';\n'))),build=parse(sw);
 const remote=await page.request.get(base+'/sw.js');assert.equal(remote.status(),200);assert.match(await remote.text(),/^self\.__GOGO_BUILD__ = /);assert.equal(parse(await remote.text()).version,build.version);
 const bytes=await readCompletedNormalCheckpoint('mountain-shelter','reader'),prior=JSON.parse(bytes);
 assert(prior.opening.facts.mountainShelterPassed);assert.equal(prior.oasisJourney.campaign.pages.length,5);
 await page.goto(base+'/?mode=normal');await page.getByRole('button',{name:'Play normally',exact:true}).click();await page.getByPlaceholder('Enter name').fill('Disposable Pass public sentinel');await page.getByRole('button',{name:'Begin your Arabic learning journey',exact:true}).click();await ready();
 await page.goto(base+'/game?mode=normal');await page.getByRole('button',{name:'Open menu',exact:true}).click();await page.getByRole('button',{name:'Save / Load',exact:true}).click();
 await page.getByLabel('Choose a backup file to restore').setInputFiles({name:'actual-Shelter-reader-five-page-backup.json',mimeType:'application/json',buffer:Buffer.from(buildBackup(prior))});await page.waitForURL(url=>/\/(game|opening)$/.test(url.pathname));
 await page.goto(base+'/game?mode=normal');await page.getByRole('button',{name:'Open menu',exact:true}).click();await page.getByText('Paused',{exact:true}).waitFor();await page.waitForTimeout(800);const normal=await normalSave();assert(normal.idb.length>0);
 await page.goto(base+'/opening?mode=demo');await ready();assert.equal(await page.evaluate(()=>Boolean(window.__GOGO_STORE__||window.__OPENING_GAME__)),false);
 await page.getByRole('button',{name:'Explore the opening',exact:true}).click();const tools=page.getByRole('dialog',{name:'Opening exploration controls'}),destinations=await tools.getByLabel('Opening place',{exact:true}).locator('option').evaluateAll(options=>options.map(o=>o.value));for(const map of Object.keys(MOUNTAIN_PASS_SPACES))assert(destinations.includes(map),'Public travel destination '+map);await tools.getByRole('button',{name:'Close',exact:true}).click();
 let voices={};for(const file of ['mountainWeatherAudioModels','mountainShelterAudioModels','mountainPassAudioModels'])Object.assign(voices,JSON.parse(await fs.readFile('src/data/opening/'+file+'.json')));
 const clipEnds=[],reuseAudio=process.env.GOGO_PASS_REUSE_ISOLATED_AUDIO==='1';
 const priorAudioPath='.local/complete-game-evidence/mountain-pass-development-audio-firefox.json',priorManifestPath='.local/complete-game-evidence/mountain-pass-development-audio/manifest.json';
 const priorAudio=reuseAudio?JSON.parse(await fs.readFile(priorAudioPath)):null;
 if(reuseAudio){assert.equal(priorAudio.manifestSha256,sha(await fs.readFile(priorManifestPath)));assert.equal(priorAudio.browser,'disposable headless Firefox');assert.deepEqual(priorAudio.errors,[]);assert.equal(priorAudio.clips.length,145);}
 for(const[id,line]of Object.entries({...MOUNTAIN_PASS_WORDS,...MOUNTAIN_PASS_LINES})){
  const m=voices[id];assert(m,id);assert.equal(sha(await fs.readFile('public/assets/opening/audio/'+m.file)),m.sha256);
  const decoded=reuseAudio?priorAudio.clips.find(c=>c.id===id):await page.evaluate(async url=>{const a=new Audio(url);await new Promise((resolve,reject)=>{a.onended=resolve;a.onerror=()=>reject(new Error('Pass clip cannot decode/end'));a.play().catch(reject);});return {duration:a.duration,ended:a.ended};},base+'/assets/opening/audio/'+m.file);
  assert(decoded.ended&&decoded.duration>0);if(reuseAudio)assert.equal(decoded.sha256,m.sha256);clipEnds.push({id,sha256:m.sha256,...decoded});
 }
 assert.equal(clipEnds.length,145);console.log(reuseAudio?'Pass retained actual Firefox audio proof, all current clip hashes exact':'Pass decoded development clips',clipEnds.length);
 const earlier=structuredClone(await world.journey()),chapters=[],turns=[],checks=[],readings=[],shots=[];
 for(const [contextIndex,context]of contexts.slice(0,contextLimit).entries())for(const id of Object.keys(MOUNTAIN_PASS_DEMO_MOMENTS)){
  await preset(id,context);const saved=await world.opening(),journey=await world.journey(),s=journey.mountainPass,p=mountainPassDemoPose(id,context.variant,context.route,context.weatherVariant,context.shelterVariant);
  assert.equal(saved.map,p.map);assert.deepEqual(validateMountainPass(s,{demo:true}),s);if(id!=='beginning')for(const[k,v]of Object.entries(context))assert.equal(s[k],v);
  assert.deepEqual(s.attempts,[]);assert.deepEqual(s.practised,[]);for(const[k,v]of Object.entries(earlier))if(k!=='mountainPass')assert.deepEqual(journey[k],v,k);
  if(contextIndex===0&&['welcome','meeting','check-shelter','check-station','check-pass','correction','remembered'].includes(id)){const path=out+'/'+id+'-phone.png';await page.screenshot({path});shots.push(path);}
  const c=mountainPassConversation(s);
  if(c){
   await world.approach(c.person,true);
   for(let n=0;n<c.turns.length;n++){
    const current=await entry(),t=mountainPassTurn(current),phase=current.phase;
    await click('Hear '+names[c.person]);
    for(let k=1;k<=2;k++){await click('Hear reply model '+k);await page.waitForFunction(k=>JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic')).oasisJourney).mountainPass.models.length===k,k);}
    await dialog().locator('[data-pass-reply="'+t.answer+'"]').click();await page.waitForFunction(({phase,n})=>{const s=JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic')).oasisJourney).mountainPass;return s.phase!==phase||s.turn===n+1;},{phase,n});
    turns.push({...context,id,turn:n,repeat:Boolean(t.repeat)});
   }
   await back();assert.notEqual((await entry()).phase,s.phase);
   await preset(id,context);await world.approach(c.person,true);await dialog().locator('[data-pass-check="'+c.id+'"]').getByRole('button',{name:'Skip practice',exact:true}).click();await back();assert.notEqual((await entry()).phase,s.phase);
  }
  if(id.startsWith('check-')){
   const stop=id.slice(6),card=MOUNTAIN_PASS_SPACES[p.map].objects.find(o=>o.activity==='pass-stop-check'&&o.stop===stop);assert(card);
   await world.approach(card.id);await dialog().locator('[data-pass-stop="'+stop+'"]').click();await page.waitForFunction(stop=>JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic')).oasisJourney).mountainPass.work.checked.includes(stop),stop);await back();
   const checked=await entry();await page.reload();await ready();const resumed=await entry();assert.deepEqual(validateMountainPass(resumed,{demo:true}),resumed);assert.deepEqual({...resumed,work:{...resumed.work,guide:null}},{...checked,work:{...checked.work,guide:null}});
   await preset(id,context);await world.approach(card.id);await dialog().locator('[data-pass-check="'+id+'"]').getByRole('button',{name:'Skip practice',exact:true}).click();assert((await entry()).work.checked.includes(stop));await back();
   checks.push({...context,stop,separateSupportedCardCheck:true,retainedStoryAndChecksExactWhileGuideResumes:true,publicSkip:true});
  }
  if(id==='reported'){
   for(const r of mountainPassReadings(s)){
    await world.travel(r.map);await world.approach(r.object);
    for(let k=1;k<=2;k++){await click('Hear complete model '+k);await page.waitForFunction(({id,k})=>JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic')).oasisJourney).mountainPass.readingModels[id]?.length===k,{id:r.id,k});}
    await dialog().locator('[data-pass-reading="'+r.models.find(line=>line!==r.answer)+'"]').click();assert(!(await entry()).readings.includes(r.id));
    await dialog().locator('[data-pass-reading="'+r.answer+'"]').click();await page.waitForFunction(id=>JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic')).oasisJourney).mountainPass.readings.includes(id),r.id);await back();readings.push({...context,id:r.id});
   }
  }
  chapters.push({...context,id,map:saved.map,phase:s.phase,workPhase:s.work.phase,conversationAnsweredAndSkipped:Boolean(c),strictDemoLeafValidation:true,earlierLeavesExact:true});console.log('Pass chapter',contextIndex+1,id);
 }
 assert.equal(chapters.length,27*contextLimit);assert.equal(turns.length,47*contextLimit);assert.equal(turns.filter(t=>t.repeat).length,3*contextLimit);assert.equal(checks.length,3*contextLimit);assert.equal(readings.length,4*contextLimit);
 await preset('remembered',contexts[0]);const selected=await entry();await world.travel('sheltercourt');assert.deepEqual(await entry(),selected);await page.reload();await ready();assert.deepEqual(await entry(),selected);
 await world.travel('passcourt');await world.approach('passnabilcoordinator',true);await click('Try the Departure word trial');await click('Complete this trial for the demo');await click('Close');assert.equal((await world.opening()).facts.mountainPassPassed,true);assert.deepEqual((await entry()).attempts,[]);
 const beforeBackup=structuredClone(await world.journey());
 await page.goto(base+'/game?mode=demo');await page.getByRole('button',{name:'Open menu',exact:true}).click();await page.getByRole('button',{name:'Save / Load',exact:true}).click();const downloaded=page.waitForEvent('download');await page.getByRole('button',{name:'Back up to a file',exact:true}).click();await(await downloaded).saveAs(out+'/actual-demo-backup.json');
 const exported=JSON.parse(await fs.readFile(out+'/actual-demo-backup.json'));assert.equal(exported.mode,'demo');assert.deepEqual(JSON.parse(Buffer.from(exported.data,'base64').toString('utf8')).oasisJourney,beforeBackup);
 await page.getByLabel('Choose a backup file to restore').setInputFiles(out+'/actual-demo-backup.json');await page.waitForURL(url=>/\/(game|opening)$/.test(url.pathname));await page.goto(base+'/opening?mode=demo');await ready();assert.deepEqual(await world.journey(),beforeBackup);
 await page.getByRole('button',{name:'Explore the opening',exact:true}).click();await page.getByRole('button',{name:'Reset Pass Departure',exact:true}).click();await ready();assert.equal((await entry()).phase,'idle');assert.equal((await world.opening()).facts.mountainPassPassed,undefined);for(const[k,v]of Object.entries(earlier))if(k!=='mountainPass')assert.deepEqual((await world.journey())[k],v);
 await page.waitForTimeout(800);assert.deepEqual(await normalSave(),normal);assert.deepEqual(errors,[]);assert.deepEqual(failed,[]);assert.deepEqual(textures,[]);assert(responses.every(r=>[200,304].includes(r.status)||r.status===206&&r.url.endsWith('.wav')));
 for(const p of paths)assert.equal(sha(await fs.readFile(p)),sourceHashes[p]);
 const result={browser:'Firefox',build:build.version,precacheFiles:build.files.length,contextLimit,fullContextCoverage:contextLimit===16,sourceHashes,publicControlsOnly:true,developmentHooksAbsent:true,backgroundServiceWorkerDisabled:true,actualShelterPredecessorSha256:sha(bytes),audioEvidenceMode:reuseAudio?'Earlier isolated Firefox decoding/end proof, with all current registered clip hashes exact; current player audio plays through actual chapter controls.':'All145 clips decoded and ended in this compiled Firefox run.',reusedIsolatedAudioProofSha256:reuseAudio?sha(await fs.readFile(priorAudioPath)):null,normalLocalStorageAndIndexedDbExact:true,actualPublicDemoBackupExportAndRestore:true,arbitraryEarlierTravelAndReloadExact:true,scopedResetExact:true,chapters,turns,checks,readings,clipEnds,shots,openingResponses:responses.length,failed,errors,textures,limits:'Authored compiled public chapter probes and real muted accelerated development media. Complete continuous skip and normal journeys are separate evidence. Native voice, owner scenes, qualified Arabic, learner, offline/device/controller/duration and transfer remain pending.',releaseReady:false};
 await fs.writeFile(out+'/result.json',JSON.stringify(result,null,2)+'\n');await fs.writeFile(out+'/exit-code.txt','0\n');console.log(JSON.stringify({build:build.version,chapters:chapters.length,turns:turns.length,clips:clipEnds.length,normalStoresExact:true}));
}catch(e){
 console.error(e.stack);await fs.writeFile(out+'/failure.txt',e.stack+'\n');await page.screenshot({path:out+'/failure.png'}).catch(()=>{});await fs.writeFile(out+'/failure-state.json',JSON.stringify(await world.journey().catch(()=>null)));await fs.writeFile(out+'/failure-dialog.json',JSON.stringify(await page.locator('[role="dialog"]').allTextContents()));await fs.writeFile(out+'/exit-code.txt','1\n');throw e;
}finally{await browser.close();}
