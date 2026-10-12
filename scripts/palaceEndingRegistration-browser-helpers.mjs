// Real public controls with the exact frozen guarded canvas pointer. Persisted state is read only.
import assert from 'node:assert/strict';
import {OPENING_PLACEMENTS,getOpeningMap} from '../src/data/opening/placements.js';
import {guidedBoatyardMovementFrame,guidedBoatyardPointerOutcome} from './guidedBoatyardControlsV5.mjs';
import {guidedBoatyardApproachPlan,guidedBoatyardCarryPlan} from './guidedBoatyardMotionV5.mjs';
import {guardedBoatyardPointer,guardedBoatyardPointerEvidence} from './guardedBoatyardPointer.mjs';

export const palaceEndingRegistrationReviewClosures=[];
export function palaceEndingRegistrationPublicControls(page,{mode='normal'}={}){
 const key=(mode==='demo'?'gogo-demo:':'')+'persist:gogo-arabic';
 const state=()=>page.evaluate(key=>Object.fromEntries(Object.entries(JSON.parse(localStorage.getItem(key)||'{}')).filter(([k])=>k!=='_persist').map(([k,value])=>[k,JSON.parse(value)])),key);
 const opening=async()=>{const root=await state();return mode==='demo'?{...root.demo.opening,profile:root.demo.profile}:root.opening;};
 const dialog=()=>page.getByRole('dialog',{name:'Opening moment'}),click=name=>dialog().getByRole('button',{name,exact:true}).click(),leaf=async()=>(await state()).oasisJourney.palaceEnding;
 async function settle(){let previous,stable=0;for(let n=0;n<250;n++){const o=await opening(),next=o?.map+':'+o?.position?.x+','+o?.position?.y;stable=next===previous?stable+1:0;if(stable>=5)return;previous=next;await page.waitForTimeout(100);}throw Error('Actual public movement did not settle');}
 async function ready(map){
  await page.getByText('Opening the village...', {exact:true}).waitFor({state:'hidden'});
  await page.waitForFunction(({key,mode,map})=>{const s=JSON.parse(localStorage.getItem(key)||'{}'),o=JSON.parse(s[mode==='demo'?'demo':'opening']||'{}');return(mode==='demo'?o.opening:o)?.map===map;},{key,mode,map});
  await page.locator('[aria-label="Opening world"] canvas:visible').waitFor();
  const label=mode==='demo'?'Explore the opening':'Word book';await page.getByRole('button',{name:label,exact:true}).waitFor();
  await page.waitForFunction(label=>{const button=[...document.querySelectorAll('button')].find(b=>b.textContent===label);return button&&!button.disabled;},label);await settle();
 }
 async function changed(previous){await page.waitForFunction(({key,previous})=>JSON.stringify(JSON.parse(JSON.parse(localStorage.getItem(key)||'{}').oasisJourney||'{}').palaceEnding)!==previous,{key,previous:JSON.stringify(previous)});}
 async function pointer(point,before){
  if(mode==='demo'){await page.mouse.click(point.x,point.y);return true;}
  return guardedBoatyardPointer(page,point,{opening,beforeOpening:before,evidence:guardedBoatyardPointerEvidence});
 }
 async function approach(id,person=false,warp=false){
  for(let attempt=0;attempt<60;attempt++){
   await settle();const root=await state(),o=await opening(),map=getOpeningMap(o.map,o.facts||{},root.oasisLife,root.villageLife,root.oasisJourney),target=(person?map.people:map.interactions).find(t=>t.id===id);
   assert(target,'Actual registered native target '+id);const frame=await guidedBoatyardMovementFrame(page,{opening,evidence:palaceEndingRegistrationReviewClosures}),plan=guidedBoatyardApproachPlan(map,o.position,target,frame);
   if(!await pointer(plan.point,o))continue;
   const outcome=await guidedBoatyardPointerOutcome(page,{opening,beforeOpening:o,intent:plan.kind==='target'?(warp?'warp':'target'):'movement',expectedMap:warp?target.warp.to:undefined,evidence:palaceEndingRegistrationReviewClosures});
   if(outcome.kind==='review-retry')continue;
   if(plan.kind==='target'){if(warp){assert.equal(outcome.kind,'warp');await ready(target.warp.to);}else{assert.equal(outcome.kind,'dialog');await dialog().waitFor();}return;}
   await page.waitForTimeout(300);
  }throw Error('Public pointer could not reach '+id);
 }
 async function moveTo(goal){
  for(let attempt=0;attempt<60;attempt++){
   await settle();const root=await state(),o=await opening();if(o.position.x===goal.x&&o.position.y===goal.y)return;
   const map=getOpeningMap(o.map,o.facts||{},root.oasisLife,root.villageLife,root.oasisJourney),frame=await guidedBoatyardMovementFrame(page,{opening,evidence:palaceEndingRegistrationReviewClosures}),plan=guidedBoatyardCarryPlan(map,o.position,goal,frame);
   if(!await pointer(plan.point,o))continue;
   const outcome=await guidedBoatyardPointerOutcome(page,{opening,beforeOpening:o,intent:'movement',evidence:palaceEndingRegistrationReviewClosures});if(outcome.kind==='review-retry')continue;await page.waitForTimeout(300);
  }throw Error('Actual public manuscript carry route did not reach its target');
 }
 async function walkTo(destination){
  const start=(await opening()).map;if(start===destination)return;const queue=[{map:start,path:[]}],seen=new Set([start]);
  for(let i=0;i<queue.length;i++){const current=queue[i];if(current.map===destination){for(const target of current.path)await approach(target.id,false,true);return;}
   for(const target of OPENING_PLACEMENTS.maps[current.map]?.interactions||[])if(target.warp&&!target.requiresIntegration&&OPENING_PLACEMENTS.maps[target.warp.to]&&!seen.has(target.warp.to)){seen.add(target.warp.to);queue.push({map:target.warp.to,path:[...current.path,{id:target.id}]});}
  }throw Error('No actual connected native route to '+destination);
 }
 async function at(map,id,person=false){await walkTo(map);await approach(id,person);}
 async function models(kind){for(const i of [1,2]){const label='Hear '+kind+' model '+i;await click(label);await page.waitForFunction(label=>[...document.querySelectorAll('[role="dialog"] button')].some(button=>button.textContent===label&&!button.disabled),label);}}
 return{state,opening,leaf,dialog,click,ready,changed,settle,approach,moveTo,walkTo,at,models,close:()=>click('Back to the manuscript')};
}
export async function palaceEndingRegistrationNormalStores(page){
 return page.evaluate(async()=>{
  const keys=[];for(let i=0;i<localStorage.length;i++){const key=localStorage.key(i);if(key!==null&&!key.startsWith('gogo-demo:'))keys.push(key);}
  const local=Object.fromEntries(keys.sort().map(key=>[key,localStorage.getItem(key)]));
  const idb=await new Promise((resolve,reject)=>{const request=indexedDB.open('gogo-arabic-idb',1);request.onsuccess=()=>{const db=request.result,tx=db.transaction('redux-state','readonly'),get=tx.objectStore('redux-state').getAll();get.onsuccess=()=>resolve(get.result);get.onerror=()=>reject(get.error);tx.oncomplete=()=>db.close();};request.onerror=()=>reject(request.error);});return{local,idb};
 });
}
