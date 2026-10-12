// Additional V11 facts only. Original whole/learning/request/PNG guards are mandatory separately.
import assert from 'node:assert/strict';
const requestKeys=['sequence','url','method','resourceType','startedAtUTC','responseStatus','responseAtUTC','finishedAtUTC','outcome','bodyCompletionObserved','failure','readOnly'].sort();
const drainKeys=['sequence','reason','startedAtUTC','finishedAtUTC','elapsedMilliseconds','documentURLAtStart','documentURLAtEnd','observedRequestCountAtStart','observedRequestCountAtEnd','pendingRequestSequencesAtStart','pendingRequestSequencesAtEnd','quietMillisecondsRequired','observedQuietMilliseconds','maximumWaitMilliseconds','originalNavigationDrainCompleted','freshCurrentRequestTerminalsObserved','readOnly','learningCredit','sceneStoreClockWrites','status','error'].sort();
function time(value){assert(typeof value==='string'&&/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(value));const n=Date.parse(value);assert(Number.isFinite(n));return n;}
export function validateBoatyardResourceDrainRuntime({drains,ledger,requestRecovery,failed,child}={}){
 assert(Array.isArray(drains)&&drains.length>0);assert(Array.isArray(ledger)&&ledger.length>0);
 assert.deepEqual(failed,[]);assert.deepEqual(requestRecovery?.unexpectedFailures,[]);assert.equal(requestRecovery.eachCancelledImageRecovered,true);
 const cancellations=requestRecovery.controlledSceneCancellations;assert(Array.isArray(cancellations));
 for(const row of cancellations){assert.equal(row.startedDuring,'controlled-art-failure');assert.equal(row.error,'NS_BINDING_ABORTED');assert(new URL(row.url).pathname.endsWith('.png'));assert(!row.url.endsWith('/coastalBoatyard-kit-held.png'));assert.equal(row.recoveryHTTPStatus,200);assert(/^[a-f0-9]{64}$/.test(row.recoverySHA256));}
 let previousStart=0;
 for(let n=0;n<ledger.length;n++){
  const row=ledger[n];assert.deepEqual(Object.keys(row).sort(),requestKeys);assert.equal(row.sequence,n+1);assert.equal(row.readOnly,true);
  assert(typeof row.url==='string'&&row.url.length>0);assert(typeof row.method==='string'&&row.method.length>0);assert(typeof row.resourceType==='string'&&row.resourceType.length>0);
  const start=time(row.startedAtUTC),end=time(row.finishedAtUTC);assert(start>=previousStart&&end>=start);previousStart=start;
  if(row.responseAtUTC!==null){const response=time(row.responseAtUTC);assert(response>=start&&response<=end);assert(Number.isInteger(row.responseStatus)&&row.responseStatus>=100&&row.responseStatus<=599);}else assert.equal(row.responseStatus,null);
  assert(['finished','failed'].includes(row.outcome),'No incomplete response can be a genuine full result');
  if(row.outcome==='finished'){assert.equal(row.bodyCompletionObserved,true);assert.equal(row.failure,null);assert(row.responseAtUTC!==null);}
  else{assert.equal(row.bodyCompletionObserved,false);assert(typeof row.failure==='string'&&row.failure.length>0);}
 }
 const failureKey=row=>row.url+'\n'+row.error;
 assert.deepEqual(ledger.filter(row=>row.outcome==='failed').map(row=>failureKey({url:row.url,error:row.failure})).sort(),cancellations.map(failureKey).sort(),'Every retained resource failure must still pass the exact original controlled-cancellation and PNG-byte guard');
 let previousEnd=0;
 for(let n=0;n<drains.length;n++){
  const row=drains[n];assert.deepEqual(Object.keys(row).sort(),drainKeys);assert.equal(row.sequence,n+1);
  assert(['explicit-public-route-drain','before-document-navigation','before-document-reload','before-public-file-restore','after-public-file-restore'].includes(row.reason));
  const start=time(row.startedAtUTC),end=time(row.finishedAtUTC);assert(start>=previousEnd&&end>=start);previousEnd=end;
  assert(Number.isInteger(row.elapsedMilliseconds)&&row.elapsedMilliseconds>=0&&row.elapsedMilliseconds<60000);assert(Math.abs(row.elapsedMilliseconds-(end-start))<=2);
  assert.equal(typeof row.documentURLAtStart,'string');assert.equal(row.documentURLAtEnd,row.documentURLAtStart,'The read-only drain cannot change the document');
  assert(Number.isInteger(row.observedRequestCountAtStart)&&row.observedRequestCountAtStart>=0);assert(Number.isInteger(row.observedRequestCountAtEnd)&&row.observedRequestCountAtEnd>=row.observedRequestCountAtStart&&row.observedRequestCountAtEnd<=ledger.length);
  assert(Array.isArray(row.pendingRequestSequencesAtStart));assert.equal(new Set(row.pendingRequestSequencesAtStart).size,row.pendingRequestSequencesAtStart.length);
  for(const id of row.pendingRequestSequencesAtStart){assert(Number.isInteger(id)&&id>0&&id<=row.observedRequestCountAtStart);const request=ledger[id-1];assert(time(request.startedAtUTC)<=start);assert(time(request.finishedAtUTC)>=start&&time(request.finishedAtUTC)<=end);}
  for(const request of ledger.slice(0,row.observedRequestCountAtEnd))assert(time(request.finishedAtUTC)<=end,'Every observed body reaches an actual terminal before the next route');
  assert.deepEqual(row.pendingRequestSequencesAtEnd,[]);assert.equal(row.quietMillisecondsRequired,500);assert(Number.isInteger(row.observedQuietMilliseconds)&&row.observedQuietMilliseconds>=500);assert.equal(row.maximumWaitMilliseconds,60000);
  assert.equal(row.originalNavigationDrainCompleted,true);assert.equal(row.freshCurrentRequestTerminalsObserved,true);assert.equal(row.readOnly,true);assert.equal(row.learningCredit,false);assert.equal(row.sceneStoreClockWrites,false);assert.equal(row.status,'complete');assert.equal(row.error,null);
 }
 if(child){const start=time(child.startedAtUTC),end=time(child.finishedAtUTC);assert(end>=start);for(const row of [...drains,...ledger]){assert(time(row.startedAtUTC)>=start);assert(time(row.finishedAtUTC)<=end);}}
 return{sourceContractOnly:true,resourceDrains:drains.length,actualObservedRequests:ledger.length,currentBodiesReachRealTerminals:true,quietMilliseconds:500,maximumWaitMilliseconds:60000,originalUnexpectedRequestAndPNGGuardsRetained:true,readOnly:true,learningCredit:false,actualWholeAcceptance:false};
}
