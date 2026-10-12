// Reverse-exact edits of frozen V12. Only the observer completion lifecycle changes.
import assert from 'node:assert/strict';
const once=(text,before,after)=>{assert.equal(text.split(before).length-1,1,before);return text.replace(before,after);};
function apply(text,edits,reverse=false){for(const[a,b]of reverse?[...edits].reverse():edits)text=once(text,reverse?b:a,reverse?a:b);return text;}
const frameHead='export async function pointerStabilityFrame(page,point,id){return page.evaluate(({point,id})=>{';
const frameTail='},{point:point?{x:point.x,y:point.y}:null,id});}';
const finalLine='  try{row.finalFrame=await sample(row.attempts.at(-1)?.point||point);}catch(error){row.finalSampleError={name:error.name,message:error.message};}';
const cleanupLine='  if(installed)try{await boundedRead(()=>removeProbe(page,id),deadline);}catch(error){row.observerCleanupError={name:error.name,message:error.message};}';
const completeFinal='  try{row.finalFrame=await boundedRead(()=>pointerStabilityFrame(page,row.attempts.at(-1)?.point||point,id,{completeObserver:true}),deadline);row.observerCompletion=structuredClone(row.finalFrame.observerCompletion);assert.equal(row.observerCompletion?.removed,true,\'The final diagnostic frame must complete its own passive observer\');}catch(error){row.finalSampleError={name:error.name,message:error.message};}';
const fallback='  if(installed&&!row.observerCompletion?.removed){row.observerCleanupFallback={attempted:true,reason:\'coalesced-final-frame-did-not-complete\',positiveEligible:false};try{row.observerCleanupFallback.result=await boundedRead(()=>removeProbe(page,id),deadline);}catch(error){row.observerCleanupError={name:error.name,message:error.message};}}';
function runtimeEdits(text,reverse=false){
 const line=text.split('\n').find(s=>s.startsWith(reverse?' let frame;try{frame={observedAtUTC:':' return{observedAtUTC:'));assert(line);
 const original=reverse?line.slice(' let frame;try{frame='.length,line.indexOf(';return frame;}finally{'))+';':line.slice(' return'.length);
 assert(original.startsWith('{observedAtUTC:')&&original.endsWith('};'));
 const oldLine=' return'+original;
 const newLine=' let frame;try{frame='+original.slice(0,-1)+';return frame;}finally{if(completeObserver){if(!probe)throw Error(\'Final pointer observer is absent\');const registry=window.__gogoBoatyardPointerStabilityObservers;let removedListenerCount=0;for(const[type,listener]of probe.listeners){document.removeEventListener(type,listener,{capture:true});removedListenerCount++;}registry.delete(id);const completion={schemaVersion:1,mode:\'coalesced-final-frame\',observerPresent:true,removed:true,removedListenerCount,registryEntryAbsent:!registry.has(id),sameBrowserEvaluate:true,passive:true,noDispatch:true,completedAtUTC:new Date().toISOString()};if(frame)frame.observerCompletion=completion;}}';
 return[
  ['// One bounded retry of a strictly classified unfinished actionability wait. No forced or synthetic input.','// Version13 coalesces final passive observer removal with the existing diagnostic frame; every input and budget remains exact.'],
  [frameHead,'export async function pointerStabilityFrame(page,point,id,{completeObserver=false}={}){return page.evaluate(({point,id,completeObserver})=>{'],
  [oldLine,newLine],[frameTail,'},{point:point?{x:point.x,y:point.y}:null,id,completeObserver});}'],
  ["id='pointer12-'","id='pointer13-'"],[finalLine,completeFinal],[cleanupLine,fallback]
 ];
}
export function deriveObserverCompletionRuntime(text){return apply(text,runtimeEdits(text));}
export function restoreObserverCompletionRuntime(text){return apply(text,runtimeEdits(text,true),true);}
const oldHelper="from './boatyardPointerStabilityContinuation.mjs';",newHelper="from './boatyardPointerObserverCompletion.mjs';";
export const deriveObserverCompletionHelper=text=>once(text,oldHelper,newHelper);
export const restoreObserverCompletionHelper=text=>once(text,newHelper,oldHelper);
const guidedOld='originalFailedPointerAttemptsRetained:true,',guidedNew='originalFailedPointerAttemptsRetained:true,pointerObserverCompletionVersion:13,finalPointerFrameAndObserverRemovalSameEvaluate:true,pointerObserverFallbackNeverPositive:true,actualHistoricalLetters12ObserverCauseEstablished:false,originalFailedLetters12RemainsFailed:true,';
const entryEdits=[
 ['// A fresh normal V12 on exact V11 with one strictly guarded unfinished movement retry; each original click remains1500ms.','// A fresh normal V13 with coalesced passive observer completion; frozen V12 input rules and all whole gates remain exact.'],
 ["import {ROOT,BOATYARD_POINTER_STABILITY_MANIFEST as BOATYARD_TRIAL_FRAME_MANIFEST,sha,boatyardPointerStabilityAdmission as boatyardTrialFrameAdmission} from './boatyardPointerStabilityContinuationPrepare.mjs';","import {ROOT,BOATYARD_POINTER_OBSERVER_MANIFEST as BOATYARD_TRIAL_FRAME_MANIFEST,sha,boatyardPointerObserverCompletionAdmission as boatyardTrialFrameAdmission} from './boatyardPointerObserverCompletionPrepare.mjs';"],
 ["import {boatyardPointerStabilityEvidence} from './boatyardPointerStabilityContinuation.mjs';","import {boatyardPointerStabilityEvidence} from './boatyardPointerObserverCompletion.mjs';"],
 ["import {validateBoatyardPointerStabilityRuntime} from './boatyardPointerStabilityContinuation-result.mjs';","import {validateBoatyardPointerObserverCompletionRuntime as validateBoatyardPointerStabilityRuntime} from './boatyardPointerObserverCompletion-result.mjs';"],
 [guidedOld,guidedNew]
];
export function deriveObserverCompletionEntry(text){assert.equal(text.split('runBoatyardPointerStabilityContinuationFirefox').length-1,2);assert.equal(text.split('version:12').length-1,3);return apply(text,entryEdits).replaceAll('runBoatyardPointerStabilityContinuationFirefox','runBoatyardPointerObserverCompletionFirefox').replaceAll('version:12','version:13');}
export function restoreObserverCompletionEntry(text){assert.equal(text.split('runBoatyardPointerObserverCompletionFirefox').length-1,2);assert.equal(text.split('version:13').length-1,3);return apply(text.replaceAll('runBoatyardPointerObserverCompletionFirefox','runBoatyardPointerStabilityContinuationFirefox').replaceAll('version:13','version:12'),entryEdits,true);}
