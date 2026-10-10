import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {OPENING_PLACEMENTS} from '../src/data/opening/placements.js';
import {NATIVE_WORDS as WORDS} from '../src/data/oasis/roadCurriculum.js';
import {wordModality} from '../src/data/opening/learning.js';
import {buildBackup,readBackup} from '../src/services/saveManager.js';
import {MOUNTAIN_SCHOLAR_MAP,MOUNTAIN_SCHOLAR_PERSON} from '../src/data/oasis/mountainScholarPlaces.js';

export function mountainScholarNormalControls(page,h,{base,out,profile}){
 const dialog=()=>page.getByRole('dialog',{name:'Opening moment'}),click=name=>dialog().getByRole('button',{name,exact:true}).click();
 async function ready(map){
  await h.ready(map);await page.waitForTimeout(100);
  // Explicit development fixture: suppress unrelated scheduled review popups.
  await page.evaluate(()=>{window.__OPENING_GAME__.scene.getScene('OpeningScene').nextReviewAt=Infinity;});
  const review=dialog().filter({has:page.locator('[data-opening-question]')});
  const trial=(await h.state()).opening.trial;
  if(trial?.status!=='active'&&await review.isVisible())await review.getByRole('button',{name:'Close',exact:true}).click();
  const run=page.getByRole('button',{name:'Run',exact:true});if(await run.count())await run.click();
 }
 async function restore(value,name){
  await page.goto(base+'/game?mode=normal');await page.getByRole('button',{name:'Open menu',exact:true}).click();await page.getByRole('button',{name:'Save / Load',exact:true}).click();
  await page.getByLabel('Choose a backup file to restore').setInputFiles({name,mimeType:'application/json',buffer:Buffer.from(buildBackup(value))});
  await page.waitForURL(url=>/\/(game|opening)$/.test(url.pathname));await page.goto(base+'/opening?mode=normal');await ready(value.opening.map);
 }
 async function walkTo(target){
  const from=(await h.sceneState()).map,q=[[from,[]]],seen=new Set([from]);let route;
  for(let n=0;n<q.length;n++){const[map,path]=q[n];if(map===target){route=path;break;}for(const door of OPENING_PLACEMENTS.maps[map].interactions.filter(o=>o.warp))if(!seen.has(door.warp.to)){seen.add(door.warp.to);q.push([door.warp.to,[...path,{id:door.id,to:door.warp.to}]]);}}
  assert(route,'An authored physical route reaches '+target);
  for(const step of route){
   for(let attempt=0;attempt<24&&(await h.sceneState()).map!==step.to;attempt++){
    await h.approach(step.id);if(await dialog().isVisible())await h.close();await page.waitForTimeout(150);
   }
   assert.equal((await h.sceneState()).map,step.to,'The physical door reaches '+step.to);await ready(step.to);
  }
  return route;
 }
 async function scholar(trial=false){await walkTo(MOUNTAIN_SCHOLAR_MAP);await h.approach(MOUNTAIN_SCHOLAR_PERSON,true);await h.moment();if(trial)await click('Try the Mountain scholar challenge');}
 async function question({assisted=false}={}){
  const q=page.locator('[data-opening-question]');await q.waitFor();const id=await q.getAttribute('data-opening-question'),mode=await q.getAttribute('data-modality'),o=(await h.state()).opening;
  assert.equal(mode,wordModality(o,id));assert.equal(mode,profile==='beginner'?'listen':'read');
  const choices=await q.locator('[data-opening-choice]').evaluateAll(items=>items.map(el=>el.dataset.openingChoice));
  assert(choices.includes(id));assert(choices.every(choice=>o.words[choice]?.taughtAt&&o.words[choice].modalities?.[mode]?.taughtAt));
  if(mode==='read'&&WORDS[id].teachingContext)assert.equal(await q.locator('[data-word-context="'+id+'"]').textContent(),WORDS[id].teachingContext);
  if(!assisted)assert.equal(await q.getByRole('button',{name:'Show the word and meaning',exact:true}).count(),1,'Independent questions must not be forced assisted');
  if(mode==='listen')await q.getByRole('button',{name:'Hear the question',exact:true}).click();
  // Identity selector also avoids the two distinct words whose English label is schedule.
  await q.locator('[data-opening-choice="'+id+'"]').click();await q.getByRole('status').filter({hasText:assisted?'Practised with support.':'Remembered.'}).waitFor();
  await q.getByRole('button',{name:'Continue',exact:true}).click();return id;
 }
 async function exportRestore(name,expected){
  await h.flush();await page.goto(base+'/game?mode=normal');await page.getByRole('button',{name:'Open menu',exact:true}).click();await page.getByRole('button',{name:'Save / Load',exact:true}).click();
  const downloaded=page.waitForEvent('download');await page.getByRole('button',{name:'Back up to a file',exact:true}).click();const path=out+'/'+name;await(await downloaded).saveAs(path);
  const bytes=await fs.readFile(path),decoded=readBackup(bytes.toString()).data;assert.equal(JSON.parse(bytes).mode,'normal');
  if(expected)assert.deepEqual(decoded.opening.trial,expected.opening.trial,'Exported current trial retains every answer');
  await page.getByLabel('Choose a backup file to restore').setInputFiles(path);await page.waitForURL(url=>/\/(game|opening)$/.test(url.pathname));
  await page.goto(base+'/opening?mode=normal');await ready(decoded.opening.map);
  if(expected){const restored=await h.state();assert.deepEqual(restored.opening.trial,expected.opening.trial);assert.deepEqual(restored.oasisJourney,expected.oasisJourney);assert.deepEqual(restored.opening.words,expected.opening.words);}
  return {path,decoded};
 }
 return {dialog,click,ready,restore,walkTo,scholar,question,exportRestore};
}

export async function mountainScholarPublicCanvas(page){
 return page.evaluate(()=>{
  const canvas=[...document.querySelectorAll('canvas')].find(c=>{const r=c.getBoundingClientRect();return r.width>0&&r.height>0;});if(!canvas)throw Error('The public campaign canvas did not appear.');
  const ctx=canvas.getContext('2d');if(!ctx)throw Error('The disposable Firefox Canvas renderer is unavailable.');
  const pixels=ctx.getImageData(0,0,canvas.width,canvas.height).data,colours=new Set();let opaque=0,sampled=0;
  for(let y=0;y<canvas.height;y+=8)for(let x=0;x<canvas.width;x+=8){const i=(y*canvas.width+x)*4;sampled++;if(pixels[i+3]){opaque++;colours.add(pixels[i]+','+pixels[i+1]+','+pixels[i+2]);}}
  if(opaque<sampled/2||colours.size<20)throw Error('The public campaign canvas did not draw its ground and art.');
  return {width:canvas.width,height:canvas.height,sampledPixels:sampled,nontransparentSamples:opaque,distinctColours:colours.size,publicDOMPixelsOnly:true};
 });
}
