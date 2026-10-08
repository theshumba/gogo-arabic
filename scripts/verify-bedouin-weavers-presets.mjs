import {firefox} from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {BEDOUIN_WEAVERS_DEMO_MOMENTS} from '../src/data/oasis/bedouinWeaversDemo.js';
import {bedouinWeaversTurn,validateBedouinWeavers} from '../src/data/oasis/bedouinWeavers.js';
import {bedouinWeaversProduction} from './bedouin-weavers-public-helpers.mjs';
const base=process.env.GOGO_BASE_URL||'http://127.0.0.1:3166/gogo-arabic',out='/tmp/gogo-bedouin-weavers-presets';
await fs.mkdir(out,{recursive:true});
const browser=await firefox.launch({headless:true,firefoxUserPrefs:{'webgl.disabled':true}}),page=await browser.newPage({viewport:{width:390,height:844}}),errors=[],failed=[];
page.setDefaultTimeout(90000);
await page.addInitScript(()=>{const OriginalAudio=window.Audio;window.Audio=function(src){const a=new OriginalAudio(src);a.muted=true;a.playbackRate=4;return a;};});
page.on('pageerror',e=>errors.push(e.message));page.on('requestfailed',r=>{if(r.url().includes('/assets/opening/'))failed.push({url:r.url(),error:r.failure()?.errorText});});
const world=bedouinWeaversProduction(page,{interactionRetryMs:3000}),dialog=()=>page.getByRole('dialog',{name:'Opening moment'}),entry=async()=>(await world.journey()).campWeavers;
const ready=async()=>{await page.getByRole('button',{name:'Look or talk',exact:true}).waitFor({timeout:20000});await page.getByText('Opening the village...',{exact:true}).waitFor({state:'hidden'});};
async function preset(id,variant){
 await page.getByRole('button',{name:'Explore the opening',exact:true}).click();await page.getByLabel('Learning support',{exact:true}).selectOption('reader');await page.getByLabel('Weavers moment',{exact:true}).selectOption(id);await page.getByLabel('Cloth request',{exact:true}).selectOption(variant);await page.getByRole('button',{name:'Enter Weavers moment',exact:true}).click();await ready();
 await page.waitForFunction(({id,map,variant})=>{const p=JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic')||'{}');return JSON.parse(p.demo||'{}').opening?.map===map&&JSON.parse(p.oasisJourney||'{}').campWeavers?.variant===variant;},{id,map:BEDOUIN_WEAVERS_DEMO_MOMENTS[id].map,variant});
}
try{
 const sw=await fs.readFile('dist/sw.js','utf8'),build=JSON.parse(sw.slice(sw.indexOf('{'),sw.indexOf(';\n')));
 const remote=await (await page.request.get(base+'/sw.js')).text();assert.equal(JSON.parse(remote.slice(remote.indexOf('{'),remote.indexOf(';\n'))).version,build.version);
 await page.goto(base+'/opening?mode=demo');await ready();assert.equal(await page.evaluate(()=>Boolean(window.__GOGO_STORE__||window.__OPENING_GAME__)),false);
 const normal=await page.evaluate(()=>Object.fromEntries(Object.keys(localStorage).filter(k=>!k.startsWith('gogo-demo:')).map(k=>[k,localStorage.getItem(k)]))),presets=[],firstReplies=[];
 for(const variant of ['stripes','checks'])for(const id of Object.keys(BEDOUIN_WEAVERS_DEMO_MOMENTS)){
  console.log('Weavers public chapter',id,variant);await preset(id,variant);const s=await entry();validateBedouinWeavers(s,{demo:true});assert.deepEqual(s.attempts,[]);assert.deepEqual(s.practised,[]);assert.deepEqual((await world.journey()).campaign.pages,[]);presets.push({id,variant,phase:s.phase,work:s.work.phase});
 }
 for(const variant of ['stripes','checks']){
  await preset('order',variant);await world.approach('munimcoordinator',true);await dialog().getByRole('button',{name:'Hear Munim',exact:true}).click();await dialog().getByRole('button',{name:'Hear reply model 1',exact:true}).waitFor();
  for(let n=1;n<=2;n++){await dialog().getByRole('button',{name:'Hear reply model '+n,exact:true}).click();await page.waitForFunction(n=>JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic')).oasisJourney).campWeavers.models.length===n,n);}
  const t=bedouinWeaversTurn(await entry());await dialog().locator('[data-weavers-reply="'+t.answer+'"]').click();await page.waitForFunction(()=>JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic')).oasisJourney).campWeavers.turn===1);
  await page.screenshot({path:out+'/'+variant+'-first-reply.png'});await dialog().getByRole('button',{name:'Back to the cloth route',exact:true}).click();await page.reload();await ready();const s=await entry();assert.equal(s.turn,1);assert.equal(s.variant,variant);assert.deepEqual(s.attempts,[]);assert.deepEqual(s.practised,[]);firstReplies.push({variant,turn:1,normalEvidenceEmpty:true,actualMutedMediaEnds:true,reload:true});
 }
 const prior=await world.journey();await page.getByRole('button',{name:'Explore the opening',exact:true}).click();await page.getByRole('button',{name:'Reset Weavers',exact:true}).click();await ready();assert.equal((await entry()).phase,'idle');for(const [key,value]of Object.entries(prior))if(key!=='campWeavers')assert.deepEqual((await world.journey())[key],value);
 assert.deepEqual(await page.evaluate(()=>Object.fromEntries(Object.keys(localStorage).filter(k=>!k.startsWith('gogo-demo:')).map(k=>[k,localStorage.getItem(k)]))),normal);assert.deepEqual(errors,[]);assert.deepEqual(failed,[]);
 const sources=['scripts/verify-bedouin-weavers-presets.mjs','scripts/bedouin-weavers-public-helpers.mjs','src/components/Opening/BedouinWeaversMoment.jsx','src/components/Opening/OpeningWorld.jsx','src/data/oasis/bedouinWeavers.js','src/data/oasis/bedouinWeaversDemo.js','src/game/scenes/OpeningScene.js'];
 const sourceHashes=Object.fromEntries(await Promise.all(sources.map(async p=>[p,createHash('sha256').update(await fs.readFile(p)).digest('hex')])));
 await fs.writeFile(out+'/result.json',JSON.stringify({publicBuild:true,buildVersion:build.version,developmentHooksAbsent:true,browser:'Firefox',canvas:true,presets,firstReplies,scopedResetPreservesEarlierJourney:true,normalLocalStorageUnchanged:true,normalIndexedDBPreservation:'not exercised',fullStoryJourneys:0,normalJourneys:0,sourceHashes,errors,failed,releaseReady:false},null,2)+'\n');console.log(JSON.stringify({build:build.version,chapters:presets.length,firstReplies:firstReplies.length,fullJourneys:0,errors}));
}catch(error){await page.screenshot({path:out+'/failed.png'});console.log(JSON.stringify({url:page.url(),errors,failed,body:(await page.locator('body').innerText()).slice(0,5000)}));throw error;}finally{await browser.close();}
