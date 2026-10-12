// Data-only and synchronous. Frozen V12 whole linkage remains the first mandatory gate.
import assert from 'node:assert/strict';
import {validateBoatyardPointerStabilityRuntime,validateBoatyardPointerStabilitySourceFixture} from './boatyardPointerStabilityContinuation-result.mjs';
function completion(records,prior){
 for(const op of records.operations){
  const c=op.finalFrame?.observerCompletion;assert(c,'Actual coalesced final-frame completion is mandatory');assert.deepEqual(op.observerCompletion,c);
  for(const[key,value]of Object.entries({schemaVersion:1,mode:'coalesced-final-frame',observerPresent:true,removed:true,removedListenerCount:5,registryEntryAbsent:true,sameBrowserEvaluate:true,passive:true,noDispatch:true}))assert.equal(c[key],value,key);
  const at=Date.parse(c.completedAtUTC);assert(Number.isFinite(at)&&at>=Date.parse(op.finalFrame.observedAtUTC)&&at<=Date.parse(op.finishedAtUTC));
  assert.equal(op.observerCleanupFallback,undefined,'Fallback cleanup never establishes a positive operation');assert.equal(op.finalSampleError,undefined);assert.equal(op.finalOpeningSampleError,undefined);assert.equal(op.observerCleanupError,undefined);assert.equal(op.finalLearningSHA256,op.beforeLearningSHA256);assert(op.finalPose?.position);
 }
 return{...prior,strictObserverCompletionContract:true,normalVersion:13,finalFrameAndPassiveCleanupSameEvaluate:true,fallbackNeverPositive:true,readOnlySampleBudgetMilliseconds:1000,maximumAttempts:2,actualHistoricalLetters12ObserverCauseEstablished:false,newPlayedAcceptanceGranted:false};
}
export function validateBoatyardPointerObserverCompletionRuntime(records){return completion(records,validateBoatyardPointerStabilityRuntime(records));}
export function validateBoatyardPointerObserverCompletionSourceFixture(records){return completion(records,validateBoatyardPointerStabilitySourceFixture(records));}
