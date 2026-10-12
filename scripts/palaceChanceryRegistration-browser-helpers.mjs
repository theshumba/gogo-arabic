// Real public controls and read-only persisted records. No store hooks or pose injection.
import assert from 'node:assert/strict';
import {openingCameraFocus} from '../src/data/opening/camera.js';
import {OPENING_PLACEMENTS,getOpeningMap,openingBlocked} from '../src/data/opening/placements.js';
import {PALACE_CHANCERY_WORDS} from '../src/data/oasis/palaceChanceryWords.js';
import {PALACE_CHANCERY_TEACHING} from '../src/data/oasis/palaceChanceryTeaching.js';
import {WORDS,wordModality,nextOpeningLetter} from '../src/data/opening/learning.js';
import{guidedBoatyardGuidance}from'./guidedBoatyardControlsV2.mjs';
export const palaceChanceryRegistrationReviewClosures=[];
export function palaceChanceryRegistrationPublicControls(page,{mode='normal'}={}){
 const key=(mode==='demo'?'gogo-demo:':'')+'persist:gogo-arabic';
 const state=()=>page.evaluate(key=>Object.fromEntries(Object.entries(JSON.parse(localStorage.getItem(key)||'{}')).filter(([k])=>k!=='_persist').map(([k,v])=>[k,JSON.parse(v)])),key);
 const opening=async()=>{const s=await state();return mode==='demo'?{...s.demo.opening,profile:s.demo.profile}:s.opening;};
 const dialog=()=>page.getByRole('dialog',{name:'Opening moment'}),click=name=>dialog().getByRole('button',{name,exact:true}).click();
 const leaf=async()=> (await state()).oasisJourney.palaceChancery;
 async function settle(){let previous,stable=0;for(let n=0;n<250;n++){const o=await opening(),next=o?.map+':'+o?.position?.x+','+o?.position?.y;stable=next===previous?stable+1:0;if(stable>=5)return;previous=next;await page.waitForTimeout(100);}throw Error('Actual public movement did not settle');}
 async function ready(map){await page.getByText('Opening the village...', {exact:true}).waitFor({state:'hidden'});await page.waitForFunction(({key,mode,map})=>{const s=JSON.parse(localStorage.getItem(key)||'{}'),o=JSON.parse(s[mode==='demo'?'demo':'opening']||'{}');return(mode==='demo'?o.opening:o)?.map===map;},{key,mode,map});await page.locator('canvas').waitFor();const control=page.getByRole('button',{name:mode==='demo'?'Explore the opening':'Word book',exact:true});await control.waitFor();await page.waitForFunction(label=>{const button=[...document.querySelectorAll('button')].find(b=>b.textContent===label);return button&&!button.disabled;},mode==='demo'?'Explore the opening':'Word book');await settle();}
 async function changed(previous){await page.waitForFunction(({key,previous})=>JSON.stringify(JSON.parse(JSON.parse(localStorage.getItem(key)||'{}').oasisJourney||'{}').palaceChancery)!==previous,{key,previous:JSON.stringify(previous)});}
 async function approach(id,person=false,warp=false){
  for(let n=0;n<60;n++){
   await settle();const root=await state(),o=await opening(),map=getOpeningMap(o.map,o.facts||{},root.oasisLife,root.villageLife,root.oasisJourney),target=(person?map.people:map.interactions).find(t=>t.id===id);assert(target,'Actual registered native target '+id);
   const bounds=target.bounds||{x:target.x,y:target.y,width:1,height:1};const guide=await guidedBoatyardGuidance(page,{opening,evidence:palaceChanceryRegistrationReviewClosures}),inset=guide?Math.ceil(844-guide.y+12):0,focus=openingCameraFocus(map,o.position,390,844,2,inset),project=p=>({x:195+(p.x*16+8-focus.x)*2,y:422+(p.y*16+8-focus.y)*2});
   const controls=await page.getByRole('button',{name:'Look or talk',exact:true}).evaluate(e=>e.parentElement.parentElement.getBoundingClientRect().top),bottom=Math.min(670,controls-12),visible=p=>p.x>16&&p.x<374&&p.y>80&&p.y<bottom;
   if(visible(project(target))){const p=project(target);await page.mouse.click(p.x,p.y);try{if(warp)await ready(target.warp.to);else await dialog().waitFor({timeout:6000});return;}catch(e){if(e.name!=='TimeoutError')throw e;continue;}}
   const encode=p=>p.x+','+p.y,queue=[o.position],previous=new Map([[encode(o.position),null]]),portals=new Set(map.interactions.filter(t=>t.warp&&t.id!==id).map(encode));let end;
   for(let i=0;i<queue.length;i++){const p=queue[i],distance=Math.max(bounds.x-p.x,0,p.x-bounds.x-(bounds.width||1)+1)+Math.max(bounds.y-p.y,0,p.y-bounds.y-(bounds.height||1)+1);if(distance<=1){end=p;break;}for(const[dx,dy]of[[0,1],[-1,0],[1,0],[0,-1]]){const q={x:p.x+dx,y:p.y+dy},k=encode(q);if(previous.has(k)||openingBlocked(map,q.x,q.y)||portals.has(k))continue;previous.set(k,encode(p));queue.push(q);}}
   assert(end,'Collision-valid adjacent support/person '+id);const route=[];for(let p=encode(end);p&&p!==encode(o.position);p=previous.get(p)){const[x,y]=p.split(',').map(Number);route.unshift({x,y});}let step;for(const p of route){if(!visible(project(p)))break;step=p;}assert(step,'Visible pointer route step '+id);const p=project(step);await page.mouse.click(p.x,p.y);await page.waitForTimeout(300);
  }
  throw Error('Public pointer could not reach '+id);
 }
 async function moveTo(goal){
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
   const guide=await guidedBoatyardGuidance(page,{opening,evidence:palaceChanceryRegistrationReviewClosures}),inset=guide?Math.ceil(844-guide.y+12):0,focus=openingCameraFocus(map,o.position,390,844,2,inset),project=p=>({x:195+(p.x*16+8-focus.x)*2,y:422+(p.y*16+8-focus.y)*2});
   const bottom=Math.min(670,await page.getByRole('button',{name:'Look or talk',exact:true}).evaluate(e=>e.parentElement.parentElement.getBoundingClientRect().top)-12),visible=p=>p.x>16&&p.x<374&&p.y>80&&p.y<bottom;let step;
   for(const p of route){if(!visible(project(p)))break;step=p;}assert(step,'Visible public carry route step');const point=project(step);await page.mouse.click(point.x,point.y);await page.waitForTimeout(300);
  }
  throw Error('Actual public carry pointer route did not reach its target');
 }
 async function walkTo(destination){const start=(await opening()).map;if(start===destination)return;const queue=[{map:start,path:[]}],seen=new Set([start]);for(let i=0;i<queue.length;i++){const current=queue[i];if(current.map===destination){for(const t of current.path)await approach(t.id,false,true);return;}for(const t of OPENING_PLACEMENTS.maps[current.map]?.interactions||[])if(t.warp&&!t.requiresIntegration&&OPENING_PLACEMENTS.maps[t.warp.to]&&!seen.has(t.warp.to)){seen.add(t.warp.to);queue.push({map:t.warp.to,path:[...current.path,{id:t.id}]});}}throw Error('No actual connected native route to '+destination);}
 async function finishWord(id){
  assert(WORDS[id],'Exact registered canonical word '+id);const prior=await opening(),letter=nextOpeningLetter(prior,id);
  if(PALACE_CHANCERY_WORDS[id])assert.equal(await dialog().locator('[data-word-context="'+id+'"]').textContent(),PALACE_CHANCERY_TEACHING[id].context);
  await click('Learn this word');await click('Hear the word');await dialog().getByRole('button',{name:'Choose the word',exact:true}).waitFor();await click('Choose the word');
  const q=dialog().locator('[data-opening-question="'+id+'"]');await q.waitFor();assert.equal(await q.getAttribute('data-modality'),wordModality(prior,id));if(wordModality(prior,id)==='listen')await click('Hear the question');
  await q.locator('[data-opening-choice="'+id+'"]').click();await q.getByRole('status').filter({hasText:'Practised with support.'}).waitFor();await click('Continue');await click('Continue');
  if(letter){await click('Hear this letter');await dialog().getByRole('button',{name:letter.letter,exact:true}).click();await dialog().getByRole('status').filter({hasText:'That is the letter.'}).waitFor();await click('Continue');}
  const actual=await opening();assert(actual.words[id]?.taughtAt&&actual.words[id].modalities?.[wordModality(actual,id)]?.taughtAt);if(letter)assert(actual.letters[letter.letter]);
 }
 async function learnNeeded(){for(let n=0;n<20;n++){const b=dialog().locator('[data-palace-chancery-next-word]');if(!await b.count())return;const id=await b.getAttribute('data-palace-chancery-next-word');await b.click();await finishWord(id);}throw Error('Word teaching did not return to current exchange');}
 return {state,opening,leaf,dialog,click,ready,changed,settle,approach,moveTo,walkTo,finishWord,learnNeeded,close:()=>click('Back to the Chancery')};
}
export async function palaceChanceryRegistrationNormalStores(page){
 return page.evaluate(async()=>{
  const keys=[];for(let i=0;i<localStorage.length;i++){const key=localStorage.key(i);if(key!==null&&!key.startsWith('gogo-demo:'))keys.push(key);}const local=Object.fromEntries(keys.sort().map(k=>[k,localStorage.getItem(k)]));
  const idb=await new Promise((resolve,reject)=>{const request=indexedDB.open('gogo-arabic-idb',1);request.onsuccess=()=>{const db=request.result,tx=db.transaction('redux-state','readonly'),get=tx.objectStore('redux-state').getAll();get.onsuccess=()=>resolve(get.result);get.onerror=()=>reject(get.error);tx.oncomplete=()=>db.close();};request.onerror=()=>reject(request.error);});return {local,idb};
 });
}
