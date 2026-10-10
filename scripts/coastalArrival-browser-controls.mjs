import {coastalArrivalNavigate,coastalArrivalReload} from './coastalArrival-browser-navigation.mjs';
// Public UI actions and read-only development scene observations, never pose/store injection.
import fs from 'node:fs/promises';import assert from 'node:assert/strict';
import {openingBrowser} from './opening-browser-helpers.mjs';import {bedouinStoriesProduction} from './bedouin-stories-public-helpers.mjs';
import {OPENING_PLACEMENTS} from '../src/data/opening/placements.js';
import {WORDS,wordModality,nextOpeningLetter} from '../src/data/opening/learning.js';
import {buildBackup} from '../src/services/saveManager.js';
import {coastalArrivalBrowserSHA} from './coastalArrival-browser-evidence.mjs';
export const coastalArrivalMayDismissScheduledReview=opening=>opening.trial?.status!=='active';
export function coastalArrivalBrowserControls(page,{base,out,profile,mode='normal'}={}){
 const h=openingBrowser(page,{settleTimeout:60000,readyTimeout:60000}),world=bedouinStoriesProduction(page,{interactionRetryMs:3000}),dialog=()=>page.getByRole('dialog',{name:'Opening moment'}),click=name=>dialog().getByRole('button',{name,exact:true}).click();
 const state=mode==='normal'?h.state:()=>page.evaluate(()=>Object.fromEntries(Object.entries(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic')||'{}')).filter(([k])=>k!=='_persist').map(([k,v])=>[k,JSON.parse(v)])));
 const opening=async()=>mode==='normal'?(await state()).opening:(await state()).demo.opening,leaf=async()=>(await state()).oasisJourney.coastalArrival;
 async function persisted(check){for(let n=0;n<500;n++){if(await check())return;await page.waitForTimeout(100);}throw Error('The actual Arrival consequence was not saved.');}
 async function close(){if(await dialog().isVisible())await dialog().getByRole('button',{name:'Close',exact:true}).click();}
 async function ready(map){
  if(mode==='normal'){await h.ready(map);await page.evaluate(()=>{window.__OPENING_GAME__.scene.getScene('OpeningScene').nextReviewAt=Infinity;});if(coastalArrivalMayDismissScheduledReview(await opening())&&await dialog().locator('[data-opening-question]').count())await close();}
  else{await page.getByRole('button',{name:'Look or talk',exact:true}).waitFor();await page.getByText('Opening the village...',{exact:true}).waitFor({state:'hidden'});await persisted(async()=>!map||(await opening()).map===map);await page.waitForTimeout(250);}
  const run=page.getByRole('button',{name:'Run',exact:true});if(await run.count())await run.click();
 }
 async function walkTo(to){
  const from=(await opening()).map;if(from===to)return [];const q=[{map:from,route:[]}],seen=new Set([from]);let route;
  for(let i=0;i<q.length;i++){const n=q[i];if(n.map===to){route=n.route;break;}for(const door of OPENING_PLACEMENTS.maps[n.map]?.interactions||[])if(door.warp&&!door.requiresIntegration&&OPENING_PLACEMENTS.maps[door.warp.to]&&!seen.has(door.warp.to)){seen.add(door.warp.to);q.push({map:door.warp.to,route:[...n.route,{map:n.map,id:door.id,to:door.warp.to}]});}}
  assert(route,'Actual authored physical route to '+to);
  for(const step of route){await close();for(let i=0;i<24&&(await opening()).map!==step.to;i++){await h.approach(step.id);await close();await page.waitForTimeout(150);}assert.equal((await opening()).map,step.to,'Physical portal '+step.id);await ready(step.to);}return route;
 }
 async function at(map,id,person=false){await close();if(mode==='normal')await walkTo(map);else if((await opening()).map!==map)await world.travel(map);await ready(map);await (mode==='normal'?h:world).approach(id,person);await dialog().waitFor();}
 async function question({assisted=false}={}){
  const q=dialog().locator('[data-opening-question]');await q.waitFor();const id=await q.getAttribute('data-opening-question'),modality=await q.getAttribute('data-modality'),o=await opening();assert.equal(modality,wordModality(o,id));
  const choices=await q.locator('[data-opening-choice]').evaluateAll(es=>es.map(e=>e.dataset.openingChoice));assert(choices.includes(id));assert(choices.every(c=>o.words[c]?.taughtAt&&o.words[c].modalities?.[modality]?.taughtAt));
  if(!assisted)assert.equal(await q.getByRole('button',{name:'Show the word and meaning',exact:true}).count(),1,'Do not count forced support as independent recall');
  if(modality==='read'&&WORDS[id].teachingContext)assert.equal(await q.locator('[data-word-context="'+id+'"]').textContent(),WORDS[id].teachingContext);
  if(modality==='listen')await q.getByRole('button',{name:'Hear the question',exact:true}).click();await q.locator('[data-opening-choice="'+id+'"]').click();await q.getByRole('status').filter({hasText:assisted?'Practised with support.':'Remembered.'}).waitFor();await q.getByRole('button',{name:'Continue',exact:true}).click();return {id,modality,assistedSelection:true,speakingAssessed:false};
 }
 async function word(id){
  const prior=await opening(),letter=nextOpeningLetter(prior,id);if(WORDS[id].teachingContext)assert.equal(await dialog().locator('[data-word-context="'+id+'"]').first().textContent(),WORDS[id].teachingContext);
  await click('Learn this word');await click('Hear the word');await dialog().getByRole('button',{name:'Choose the word',exact:true}).waitFor();await click('Choose the word');assert.equal((await question({assisted:true})).id,id);await click('Continue');
  if(letter){await click('Hear this letter');await dialog().getByRole('button',{name:letter.letter,exact:true}).click();await dialog().getByRole('status').filter({hasText:'That is the letter.'}).waitFor();await click('Continue');}
  const actual=await opening();assert(actual.words[id]?.taughtAt&&actual.words[id].modalities?.[wordModality(actual,id)]?.taughtAt);return {id,actualPublicLesson:true,modality:wordModality(actual,id),letter:letter?.letter||null,assistedSelection:true,speakingAssessed:false};
 }
 async function learnNeeded(){const lessons=[];for(let n=0;n<40;n++){const next=dialog().locator('[data-coastal-next-word]');if(!await next.count())return lessons;const id=await next.getAttribute('data-coastal-next-word');await next.click();lessons.push(await word(id));}throw Error('The next-word guidance failed to settle.');}
 async function restoreActual(prior,name){await coastalArrivalNavigate(page,base+'/game?mode=normal');await page.getByRole('button',{name:'Open menu',exact:true}).click();await page.getByRole('button',{name:'Save / Load',exact:true}).click();await page.getByLabel('Choose a backup file to restore').setInputFiles({name,mimeType:'application/json',buffer:Buffer.from(buildBackup(prior))});await page.waitForURL(u=>/\/(game|opening)$/.test(u.pathname));await coastalArrivalNavigate(page,base+'/opening?mode=normal');if(mode==='normal'){await ready(prior.opening.map);assert.deepEqual((await state()).oasisJourney,prior.oasisJourney);}else{await page.getByRole('button',{name:'Look or talk',exact:true}).waitFor();await page.getByText('Opening the village...',{exact:true}).waitFor({state:'hidden'});await persisted(async()=>await page.evaluate(prior=>JSON.stringify(JSON.parse(JSON.parse(localStorage.getItem('persist:gogo-arabic')||'{}').oasisJourney||'{}'))===JSON.stringify(prior),prior.oasisJourney));}}
 async function exportRestore(name,expected=undefined){
  if(mode==='normal')await h.flush();else await page.waitForTimeout(800);expected??=await state();await coastalArrivalNavigate(page,base+'/game?mode='+mode);await page.getByRole('button',{name:'Open menu',exact:true}).click();await page.getByRole('button',{name:'Save / Load',exact:true}).click();const download=page.waitForEvent('download');await page.getByRole('button',{name:'Back up to a file',exact:true}).click();const path=out+'/'+name;await(await download).saveAs(path);const bytes=await fs.readFile(path),backup=JSON.parse(bytes);assert.equal(backup.mode,mode);assert.equal(backup.format,'gogo-arabic-save');const decoded=JSON.parse(Buffer.from(backup.data,'base64').toString('utf8'));assert.deepEqual(decoded.oasisJourney,expected.oasisJourney);assert.deepEqual(mode==='normal'?decoded.opening:decoded.demo.opening,mode==='normal'?expected.opening:expected.demo.opening);
  await page.getByLabel('Choose a backup file to restore').setInputFiles(path);await page.waitForURL(u=>/\/(game|opening)$/.test(u.pathname));await coastalArrivalNavigate(page,base+'/opening?mode='+mode);await ready(mode==='normal'?decoded.opening.map:decoded.demo.opening.map);const restored=await state();assert.deepEqual(restored.oasisJourney,expected.oasisJourney);assert.deepEqual(mode==='normal'?restored.opening:restored.demo.opening,mode==='normal'?expected.opening:expected.demo.opening);return {path,sha256:coastalArrivalBrowserSHA(bytes),decoded};
 }
 async function changed(before){await persisted(async()=>JSON.stringify(await leaf())!==JSON.stringify(before));}
 return {page,h,world,dialog,click,close,state,opening,leaf,ready,at,walkTo,question,word,learnNeeded,restoreActual,exportRestore,persisted,changed,normalSave:h.normalSave};
}
