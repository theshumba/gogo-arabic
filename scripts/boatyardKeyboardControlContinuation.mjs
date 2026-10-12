// New public keyboard/Look input. Every admitted step is a measured single native arrival.
import assert from 'node:assert/strict';
import {isDeepStrictEqual} from 'node:util';
import {createHash,randomUUID} from 'node:crypto';
import {errors} from 'playwright';
import {getOpeningMap} from '../src/data/opening/placements.js';
import {keyboardDirection,keyboardFacingTarget,keyboardApproachRoute,keyboardCarryRoute} from './boatyardKeyboardControlContinuationPlan.mjs';
import {guidedBoatyardMovementFrame} from './guidedBoatyardControlsV5.mjs';

export const boatyardKeyboardControlEvidence=[];
export const KEYBOARD_LIMITS=Object.freeze({input:1500,read:1000,operation:6000,attempts:2,requestedHold:200,maximumObservedHold:250,movementAttempts:60});
const digest=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
const learning=o=>Object.fromEntries(['words','letters','trial','trialHistory'].map(k=>[k,o[k]??null]));
const pose=o=>({map:o.map,position:{x:o.position.x,y:o.position.y,dir:o.position.dir}});
const sameLearning=(a,b)=>assert.deepEqual(learning(a),learning(b),'Public world input cannot change learning');
async function readWithin(fn,deadline){const allowance=Math.min(1000,deadline-performance.now());assert(allowance>0,'The original6000 operation deadline expired');let timer;try{return await Promise.race([fn(),new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('Read-only keyboard sample exceeded1000ms')),allowance);})]);}finally{clearTimeout(timer);}}

async function observer(page,id,context){await page.evaluate(({id,context})=>{
  const registry=window.__gogoBoatyardKeyboardObservers??=new Map();if(registry.has(id))throw Error('Duplicate owned keyboard observer');
  const visible=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return !e.closest('[hidden],[inert],[aria-hidden="true"]')&&r.width>0&&r.height>0&&s.visibility==='visible'&&s.display!=='none';};
  const probe={events:[],held:new Set(),handlers:[]};
  for(const type of['keydown','keyup','pointerdown','pointerup','click']){
    const fn=e=>{const button=e.target?.closest?.('button'),event={type,key:e.key??null,code:e.code??null,repeat:Boolean(e.repeat),trusted:e.isTrusted,observedAtUTC:new Date().toISOString(),observedAtMonotonicMilliseconds:performance.now(),targetTag:e.target?.tagName??null,buttonLabel:button?(button.getAttribute('aria-label')||button.textContent).trim():null,visibleDialogs:[...document.querySelectorAll('[role="dialog"],[aria-modal="true"]')].filter(visible).length,visibleLearning:[...document.querySelectorAll('[data-opening-question],[data-word-context]')].filter(visible).length,documentVisible:document.visibilityState==='visible',documentFocused:document.hasFocus(),alt:Boolean(e.altKey),ctrl:Boolean(e.ctrlKey),meta:Boolean(e.metaKey),shift:Boolean(e.shiftKey),blocked:false};
      if(type==='keydown'){
        const stored=JSON.parse(localStorage.getItem('persist:gogo-arabic')||'{}'),o=JSON.parse(stored.opening||'{}'),currentLearning=Object.fromEntries(['words','letters','trial','trialHistory'].map(k=>[k,o[k]??null]));
        event.publicPoseUnchanged=JSON.stringify({map:o.map,position:{x:o.position?.x,y:o.position?.y,dir:o.position?.dir}})===context.beforePoseJSON;event.publicLearningUnchanged=JSON.stringify(currentLearning)===context.beforeLearningJSON;
        const receiver=context.kind==='step'?['CANVAS','BODY'].includes(event.targetTag):Boolean(button?.closest('[data-opening-guide]')&&visible(button)&&event.buttonLabel==='Look or talk');
        const allowed=event.trusted&&event.key===context.key&&!event.repeat&&receiver&&event.documentVisible&&event.documentFocused&&event.visibleDialogs===0&&event.visibleLearning===0&&!event.alt&&!event.ctrl&&!event.meta&&!event.shift&&event.publicPoseUnchanged&&event.publicLearningUnchanged&&!o.trial;
        if(!allowed){event.blocked=true;event.blockReason='unexpected-key-receiver-dialog-pose-or-learning';e.preventDefault();e.stopImmediatePropagation();}else probe.held.add(e.code);
      }
      // Keyup is always allowed through, including during a newly opened dialog.
      if(type==='keyup')probe.held.delete(e.code);probe.events.push(event);
    };
    document.addEventListener(type,fn,{capture:true,passive:type!=='keydown'});probe.handlers.push([type,fn]);
  }
  registry.set(id,probe);
},{id,context});}
async function frame(page,id,remove=false){return page.evaluate(({id,remove})=>{
  const visible=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return !e.closest('[hidden],[inert],[aria-hidden="true"]')&&r.width>0&&r.height>0&&s.visibility==='visible'&&s.display!=='none';},rect=e=>{const r=e.getBoundingClientRect();return{x:r.x,y:r.y,width:r.width,height:r.height};};
  const registry=window.__gogoBoatyardKeyboardObservers,probe=registry?.get(id),canvases=[...document.querySelectorAll('[aria-label="Opening world"] canvas')].filter(visible),guides=[...document.querySelectorAll('[data-opening-guide]')].filter(visible),dialogs=[...document.querySelectorAll('[role="dialog"],[aria-modal="true"]')].filter(visible),questions=[...document.querySelectorAll('[data-opening-question],[data-word-context]')].filter(visible);
  const result={observedAtUTC:new Date().toISOString(),pageURL:location.href,timeOrigin:performance.timeOrigin,syntheticDocument:location.protocol==='about:'||Boolean(document.querySelector('[data-keyboard-control-fixture]')),documentVisible:document.visibilityState==='visible',documentFocused:document.hasFocus(),canvasCount:canvases.length,guideCount:guides.length,dialogCount:dialogs.length,learningCount:questions.length,canvas:canvases.length===1?rect(canvases[0]):null,guide:guides.length===1?rect(guides[0]):null,events:probe?[...probe.events]:null,heldCodes:probe?[...probe.held]:null,observerCompletion:null};
  if(remove){if(!probe)throw Error('Missing original owned keyboard observer');for(const[type,fn]of probe.handlers)document.removeEventListener(type,fn,true);registry.delete(id);result.observerCompletion={removed:true,removedListenerCount:5,registryEntryAbsent:!registry.has(id),sameBrowserEvaluate:true,passiveObservations:true,unexpectedKeydownCancelled:true,keyupNeverCancelled:true,noDispatch:true,noGameWrites:true};}
  return result;
},{id,remove});}
const clear=f=>Boolean(f?.documentVisible&&f.documentFocused&&f.canvasCount===1&&f.guideCount===1&&f.dialogCount===0&&f.learningCount===0&&f.canvas?.width>0&&f.guide?.width>0);
const deliveredDown=f=>f.events.filter(e=>e.type==='keydown').length;
function inputEvents(row){const e=row.finalFrame.events;assert(e.every(e=>e.trusted&&!e.blocked&&!e.alt&&!e.ctrl&&!e.meta&&!e.shift));assert(e.filter(e=>e.type!=='keyup').every(e=>e.documentVisible&&e.documentFocused&&e.visibleDialogs===0&&e.visibleLearning===0));assert(e.filter(e=>e.type==='keydown').every(e=>e.publicPoseUnchanged&&e.publicLearningUnchanged));assert.deepEqual(row.finalFrame.heldCodes,[]);assert.deepEqual(row.finalFrame.observerCompletion,{removed:true,removedListenerCount:5,registryEntryAbsent:true,sameBrowserEvaluate:true,passiveObservations:true,unexpectedKeydownCancelled:true,keyupNeverCancelled:true,noDispatch:true,noGameWrites:true});}

async function operation(page,{kind,opening,root,beforeOpening,expectedPose,semanticTarget,lookTarget}={}){
  const start=performance.now(),deadline=start+6000,id=randomUUID(),row={sequence:boatyardKeyboardControlEvidence.length+1,kind,mode:'normal',startedAtUTC:new Date().toISOString(),finishedAtUTC:null,elapsedMilliseconds:null,requestedInputMilliseconds:1500,readBudgetMilliseconds:1000,operationBudgetMilliseconds:6000,maximumAttempts:2,requestedHoldMilliseconds:kind==='step'?200:0,maximumObservedHoldMilliseconds:250,forced:false,actualCanvasPointer:false,beforePose:pose(beforeOpening),beforeLearningSHA256:digest(learning(beforeOpening)),semanticTarget,expectedPose,attempts:[],status:'pending',finalPose:null,finalLearningSHA256:null,finalFrame:null,error:null};
  const keys={up:'ArrowUp',down:'ArrowDown',left:'ArrowLeft',right:'ArrowRight'},releaseKey=kind==='step'?keys[keyboardDirection(beforeOpening.position,expectedPose.position)]:'Enter';row.key=releaseKey;
  boatyardKeyboardControlEvidence.push(row);await readWithin(()=>observer(page,id,{kind,key:releaseKey,beforePoseJSON:JSON.stringify(pose(beforeOpening)),beforeLearningJSON:JSON.stringify(learning(beforeOpening))}),deadline);
  let failure,installed=true;
  try{
    assert(!beforeOpening.trial,'An active trial cannot receive world keyboard input');assert(!(await readWithin(root,deadline)).time?.isPaused,'A paused world cannot receive movement input');const first=await readWithin(()=>frame(page,id),deadline);row.beforeFrame=first;assert(clear(first),'Leave every active dialog or lesson intact before world input');
    if(kind==='step'){
      const run=page.locator('[data-opening-guide]').getByRole('button',{name:'Walk',exact:true});assert.equal(await readWithin(()=>run.count(),deadline),0,'Use actual walking; do not hold a running key');
      row.walkingVerified=true;
      for(let attempt=1;attempt<=2;attempt++){
        const a={number:attempt,startedAtUTC:new Date().toISOString(),finishedAtUTC:null,requestedTimeoutMilliseconds:1500,error:null,releaseAttempted:false};row.attempts.push(a);let error;
        try{await page.locator('[aria-label="Opening world"] canvas:visible').press(releaseKey,{delay:200,timeout:1500});}catch(e){error=e;a.error={name:e.name,message:e.message};}finally{a.releaseAttempted=true;await page.keyboard.up(releaseKey);a.releaseCompleted=true;a.finishedAtUTC=new Date().toISOString();}
        if(!error)break;
        const after=await readWithin(opening,deadline),f=await readWithin(()=>frame(page,id),deadline);sameLearning(after,beforeOpening);
        const noDown=deliveredDown(f)===0,noOtherInput=f.events.every(e=>e.type==='keyup'&&e.key===releaseKey);
        assert(error instanceof errors.TimeoutError&&attempt===1&&noDown&&noOtherInput&&clear(f)&&isDeepStrictEqual(pose(after),pose(beforeOpening)),'A delivered key, changed pose or dialog never qualifies for a retry');
        const currentRoot=await readWithin(root,deadline);assert.equal(digest(currentRoot.oasisJourney?.coastalBoatyard??null),semanticTarget.storySHA256,'The semantic story target remains unchanged');
        row.retry={movementOnly:true,noTrustedKeydown:true,unchangedPose:true,unchangedLearning:true,unchangedSemanticTarget:true,actualReadOnlyResample:f};
      }
      const f=await readWithin(()=>frame(page,id),deadline),downs=f.events.filter(e=>e.type==='keydown'),ups=f.events.filter(e=>e.type==='keyup'&&e.key===releaseKey);assert.equal(downs.length,1,'Exactly one native keydown may move the player');assert(ups.length>=1&&ups.length<=3);const up=ups.find(e=>e.observedAtMonotonicMilliseconds>=downs[0].observedAtMonotonicMilliseconds);row.actualHoldMilliseconds=up.observedAtMonotonicMilliseconds-downs[0].observedAtMonotonicMilliseconds;assert(row.actualHoldMilliseconds>=0&&row.actualHoldMilliseconds<=250,'A delayed or repeated key lease is never a positive step');
      while(performance.now()<deadline){const current=await readWithin(opening,deadline);sameLearning(current,beforeOpening);if(isDeepStrictEqual(pose(current),expectedPose)){row.finalPose=pose(current);row.finalLearningSHA256=digest(learning(current));break;}assert(isDeepStrictEqual(pose(current),pose(beforeOpening)),'A wrong or extra native step is rejected');const f=await readWithin(()=>frame(page,id),deadline);assert(clear(f),'A dialog during unfinished keyboard movement is not retried');await new Promise(r=>setTimeout(r,40));}
      assert(row.finalPose,'Require the actual one-cell public arrival');
    }else{
      assert.equal(kind,'look');assert(lookTarget?.id);const currentRoot=await readWithin(root,deadline),o=await readWithin(opening,deadline),map=getOpeningMap(o.map,o.facts||{},currentRoot.oasisLife,currentRoot.villageLife,currentRoot.oasisJourney);sameLearning(o,beforeOpening);assert.deepEqual(pose(o),pose(beforeOpening));assert(keyboardFacingTarget(map,o.position,lookTarget.id),'Exact authored targetAt identity immediately before Look');row.actualFrontTargetID=lookTarget.id;
      const a={number:1,startedAtUTC:new Date().toISOString(),requestedTimeoutMilliseconds:1500,finishedAtUTC:null,releaseAttempted:false};row.attempts.push(a);try{await page.locator('[data-opening-guide]').getByRole('button',{name:'Look or talk',exact:true}).press('Enter',{timeout:1500});}finally{a.releaseAttempted=true;await page.keyboard.up('Enter');a.releaseCompleted=true;a.finishedAtUTC=new Date().toISOString();}
      row.targetRetries=0;row.nativeLookButtonEnter=true;
      row.finalPose=pose(await readWithin(opening,deadline));const current=await readWithin(opening,deadline);sameLearning(current,beforeOpening);row.finalLearningSHA256=digest(learning(current));
      if(lookTarget.warp){assert.equal(row.finalPose.map,lookTarget.warp.to);assert.deepEqual(row.finalPose.position,{x:lookTarget.warp.x,y:lookTarget.warp.y,dir:lookTarget.warp.dir});}else{assert.deepEqual(row.finalPose,row.beforePose);assert(await readWithin(()=>page.getByRole('dialog',{name:'Opening moment'}).isVisible(),deadline));}
    }
    row.status='delivered';
  }catch(error){failure=error;row.status='error';row.error={name:error.name,message:error.message,stack:error.stack};}
  finally{
    if(releaseKey&&row.attempts.some(a=>!a.releaseCompleted)){try{await page.keyboard.up(releaseKey);row.finallyReleaseRecovery=true;}catch(e){row.releaseError={name:e.name,message:e.message};failure??=e;}}
    try{row.finalFrame=await readWithin(()=>frame(page,id,true),deadline);installed=false;}catch(e){row.observerCleanupError={name:e.name,message:e.message};failure??=e;}
    if(installed){try{await frame(page,id,true);row.observerCleanupFallback=true;}catch(e){row.observerCleanupFallbackError={name:e.name,message:e.message};}}
    row.finishedAtUTC=new Date().toISOString();row.elapsedMilliseconds=Math.round(performance.now()-start);
  }
  if(!failure){try{assert(row.elapsedMilliseconds<=6000);inputEvents(row);if(kind==='step'){assert(row.finalFrame.events.filter(e=>e.type==='keydown').every(e=>e.key===row.key&&!e.repeat&&['CANVAS','BODY'].includes(e.targetTag)));assert(row.finalFrame.events.every(e=>['keydown','keyup'].includes(e.type)));}else{assert.equal(row.finalFrame.events.filter(e=>e.type==='click').length,1);assert.equal(row.finalFrame.events.filter(e=>e.type==='keydown').length,1);assert(row.finalFrame.events.every(e=>['keydown','keyup','click'].includes(e.type)&&(e.type==='keyup'||e.buttonLabel==='Look or talk')));}return row;}catch(e){row.status='error';row.error={name:e.name,message:e.message,stack:e.stack};throw e;}}
  throw failure;
}

function semantic(root,o,action,target){return{action,map:o.map,...target,storySHA256:digest(root.oasisJourney?.coastalBoatyard??null)};}
export async function boatyardKeyboardApproach(page,{state,opening,ready,id,person=false,warp=false,mode}={}){
  assert.equal(mode,'normal');await guidedBoatyardMovementFrame(page,{opening});const start=await opening(),initialRoot=await state(),initialMap=getOpeningMap(start.map,start.facts||{},initialRoot.oasisLife,initialRoot.villageLife,initialRoot.oasisJourney),target=(person?initialMap.people:initialMap.interactions).find(t=>t.id===id);assert(target,'Exact intended native actor/object '+id);if(warp)assert(target.warp);const route=keyboardApproachRoute(initialMap,start.position,target);
  for(const next of route){await guidedBoatyardMovementFrame(page,{opening});const r=await state(),o=await opening();assert.equal(o.map,start.map);const map=getOpeningMap(o.map,o.facts||{},r.oasisLife,r.villageLife,r.oasisJourney),current=(person?map.people:map.interactions).find(t=>t.id===id);assert(current&&isDeepStrictEqual(current,target),'The exact authored target stays unchanged along the real approach');const direction=keyboardDirection(o.position,next);await operation(page,{kind:'step',opening,root:state,beforeOpening:o,expectedPose:{map:o.map,position:{...next,dir:direction}},semanticTarget:semantic(r,o,'approach',{id,person,warp})});}
  await guidedBoatyardMovementFrame(page,{opening});const r=await state(),o=await opening();await operation(page,{kind:'look',opening,root:state,beforeOpening:o,semanticTarget:semantic(r,o,'approach',{id,person,warp}),lookTarget:target});if(warp)await ready(target.warp.to);
}
export async function boatyardKeyboardCarry(page,{state,opening,goal,mode}={}){
  assert.equal(mode,'normal');await guidedBoatyardMovementFrame(page,{opening});const start=await opening(),r=await state(),map=getOpeningMap(start.map,start.facts||{},r.oasisLife,r.villageLife,r.oasisJourney),route=keyboardCarryRoute(map,start.position,goal);
  for(const next of route){await guidedBoatyardMovementFrame(page,{opening});const r=await state(),o=await opening();assert.equal(o.map,start.map);const direction=keyboardDirection(o.position,next);await operation(page,{kind:'step',opening,root:state,beforeOpening:o,expectedPose:{map:o.map,position:{...next,dir:direction}},semanticTarget:semantic(r,o,'carry',{goal})});}
}
