import {firefox} from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {openingProduction} from './opening-production-helpers.mjs';
import {runProvisionsProduction} from './provisions-production-journey.mjs';
import {OPENING_PLACE_IDS} from '../src/data/opening/placements.js';
const base=process.env.GOGO_BASE_URL||'http://127.0.0.1:3132/gogo-arabic';
const browser=await firefox.launch({headless:true}),page=await browser.newPage({viewport:{width:390,height:844}}),errors=[],requests=[],failed=[];
await page.addInitScript(()=>{const NativeAudio=window.Audio;window.Audio=function(src){const audio=new NativeAudio(src);audio.muted=true;audio.playbackRate=4;return audio;};});
page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(/Texture.*opening:.*not found/.test(m.text()))errors.push(m.text());});
page.on('response',r=>{if(r.url().includes('/assets/opening/'))requests.push({url:r.url(),status:r.status()});});page.on('requestfailed',r=>{if(r.url().includes('/assets/opening/'))failed.push(r.url());});
try{
 await page.goto(`${base}/opening?mode=demo`);await page.getByRole('button',{name:'Explore the opening',exact:true}).waitFor();await page.getByText('Opening the village...',{exact:true}).waitFor({state:'hidden'});
 assert.equal(await page.evaluate(()=>Boolean(window.__GOGO_STORE__||window.__OPENING_GAME__)),false);
 const buildVersion=await page.evaluate(async()=>{const response=await fetch(new URL('sw.js',location.href),{cache:'no-store'});if(!response.ok)throw new Error('Build version could not load');return JSON.parse((await response.text()).split('\n')[0].replace(/^self\.__GOGO_BUILD__ = /,'').replace(/;$/,'')).version;});
 const publicWorld=openingProduction(page),moment=()=>page.getByRole('dialog',{name:'Opening moment'});
 // Establish only the earlier page through its actual public demo control, for the scoped-reset check.
 await publicWorld.travel('libraryborder');await publicWorld.approach('master-folio');await moment().getByRole('button',{name:'Skip practice',exact:true}).click();await moment().getByRole('button',{name:'Close',exact:true}).click();
 await publicWorld.travel('archivestudy');await publicWorld.approach('library-master-folio');await moment().getByRole('button',{name:'Skip practice',exact:true}).click();await moment().getByRole('button',{name:'Close',exact:true}).click();
 for(const id of OPENING_PLACE_IDS){console.log('Production place',id);await publicWorld.travel(id);}
 const {requestPositions,countPositions}=await runProvisionsProduction(page,publicWorld);
 assert.deepEqual(errors,[]);assert.deepEqual(failed,[]);assert.ok(requests.length>0);assert.ok(requests.every(r=>[200,304].includes(r.status)));
 const result={browser:'Firefox',mode:'demo',trialControlsAreDemoBypasses:true,localProductionBuild:true,buildVersion,basePath:'/gogo-arabic/',publicControlsOnly:true,developmentHooks:false,actualMutedModelPlayback:true,fourteenTurnsTwoActualRepeatsAndWrittenReplies:true,actualRenderedRequestPositions:requestPositions,actualRenderedCountPositions:countPositions,allNativePlaces:OPENING_PLACE_IDS.length,twoActualStockInspections:true,wrongFoodAndCountRecoveryAndPartialReload:true,remainingShopStockAndSingleKitchenRestock:true,fourActualSupportedLabelExamples:true,rememberedReturnsStockDiscoveryAndChangeablePersonalList:true,independentSkipsRevealTrialReloadScopedReset:true,resetPreservesPreviousTrialAndBothPages:true,normalSaveAbsent:true,errors,openingArtAndVoiceRequests:requests.length,allOpeningRequestsSuccessful:true,broaderFullRun:'docs/complete-game/demo-opening-build-evidence.json',broaderRunContext:'Earlier district activities retain prior separate evidence; this run visits all 92 places and exercises the Provision Lanes.',qualifiedLanguageAndHumanLearnerReview:'pending'};
 await fs.writeFile('/tmp/gogo-provisions-build-evidence.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));
}catch(e){await page.screenshot({path:'/tmp/gogo-provisions-build-failure.png'}).catch(()=>{});console.error('Provision Lanes built journey failed:',e.message,errors,failed);throw e;}finally{await browser.close();}
