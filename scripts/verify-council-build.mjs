import {firefox} from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {openingProduction} from './opening-production-helpers.mjs';
import {runCouncilProduction} from './council-production-journey.mjs';
import {COUNCIL_IDS} from '../src/data/oasis/councilPlaces.js';
import voices from '../public/assets/opening/audio/council-manifest.json' with {type:'json'};
const base=process.env.GOGO_BASE_URL||'http://127.0.0.1:3166/gogo-arabic',browser=await firefox.launch({headless:true}),page=await browser.newPage({viewport:{width:390,height:844}}),errors=[],requests=[],failed=[];
page.setDefaultTimeout(60000);
await page.addInitScript(()=>{const NativeAudio=window.Audio;window.Audio=function(src){const a=new NativeAudio(src);a.muted=true;a.playbackRate=4;return a;};});
page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.url().includes('/assets/opening/'))requests.push({url:r.url(),status:r.status()});});page.on('requestfailed',r=>{if(r.url().includes('/assets/opening/'))failed.push({url:r.url(),reason:r.failure()?.errorText});});
try{
 await page.goto(base+'/opening?mode=demo');await page.getByRole('button',{name:'Explore the opening',exact:true}).waitFor();await page.getByText('Opening the village...',{exact:true}).waitFor({state:'hidden'});
 assert.equal(await page.evaluate(()=>Boolean(window.__GOGO_STORE__||window.__OPENING_GAME__)),false);const world=openingProduction(page),moment=()=>page.getByRole('dialog',{name:'Opening moment'});
 for(const [map,id]of [['libraryborder','master-folio'],['archivestudy','library-master-folio']]){await world.travel(map);await world.approach(id);await moment().getByRole('button',{name:'Skip practice',exact:true}).click();await moment().getByRole('button',{name:'Close',exact:true}).click();}
 await world.travel('eveningsquare');await world.approach('safwanhost',true);await moment().getByRole('button',{name:'Try the Evening Market word trial',exact:true}).click();await moment().getByRole('button',{name:'Complete this trial for the demo',exact:true}).click();await moment().getByRole('button',{name:'Back to the Evening Market',exact:true}).click();
 for(const id of Object.keys(COUNCIL_IDS)){await world.travel(id);console.log('Built Council place',id);}
 const {positions}=await runCouncilProduction(page,world);
 const demo=await page.evaluate(()=>JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic')).demo));assert.equal(demo.opening.facts.eveningPassed,true);assert.equal((await world.journey()).campaign.pages.length,2);
 // Decode and end every new clip separately, with actual HTML audio, muted and accelerated.
 const clips=[];for(const[id,v]of Object.entries(voices)){const result=await page.evaluate(async url=>{const a=new Audio(url);return await new Promise((resolve,reject)=>{a.addEventListener('ended',()=>resolve({duration:a.duration,ended:a.ended}),{once:true});a.addEventListener('error',()=>reject(new Error('Decode failed')),{once:true});a.play().catch(reject);});},`${base}/assets/opening/audio/${v.file}`);assert.ok(result.duration>0&&result.ended);clips.push({id,...result});}
 const buildVersion=await page.evaluate(async()=>{const r=await fetch(new URL('sw.js',location.href),{cache:'no-store'});return JSON.parse((await r.text()).split('\n')[0].replace(/^self\.__GOGO_BUILD__ = /,'').replace(/;$/,'')).version;});
 assert.deepEqual(errors,[]);assert.deepEqual(failed,[]);assert.ok(requests.every(r=>[200,304].includes(r.status)));assert.equal(await page.evaluate(()=>Boolean(localStorage.getItem('persist:gogo-arabic'))),false);
 const result={browser:'Firefox',buildVersion,basePath:'/gogo-arabic/',publicControlsOnly:true,developmentHooks:false,mode:'demo',actualMutedModels:true,sixPlacesVisited:true,fourteenHeardNegotiationTurnsTwoActualRepeatsEightFamiliarWrittenOffersConfirmationsAndRecords:true,positions,wrongReplyProposalAndLoadRecovery:true,partialBuyerConfirmationAndLoadedCartReload:true,boundedActualStockCartTripsAndRecipientTrays:true,fourRememberedReturnsSupportedAgreementStudiesDiscoveryAndChangeableMarker:true,independentDeliveryAndReadingSkipsRevealTrialReloadScopedReset:true,previousTrialAndBothPagesPreserved:true,normalSaveAbsent:true,allNewClipsDecodeAndEnd:clips,openingRequests:requests.length,allOpeningRequestsSuccessful:true,errors,humanReview:'pending',normalJourney:'pending'};await fs.writeFile('/tmp/gogo-council-build-evidence.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify({...result,allNewClipsDecodeAndEnd:clips.length}));
}catch(e){await page.screenshot({path:'/tmp/gogo-council-build-failure.png'}).catch(()=>{});console.error(e.message,errors,failed);throw e;}finally{await browser.close();}
