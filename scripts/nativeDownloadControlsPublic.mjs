// Public taught-review Close and trusted storage input only. No game or learning writes.
import assert from'node:assert/strict';import{errors}from'playwright';
import{guidedBoatyardDOMFrame,guidedBoatyardMovementFrame}from'./guidedBoatyardControlsV5.mjs';
export const nativeDownloadControlsPublicPointers=[];
const keys=['words','letters','trial','trialHistory'],MAX_ATTEMPTS=3,POINTER_TIMEOUT=1500;
function unchanged(after,before){for(const key of keys)assert.deepEqual(after[key],before[key],'A blocked storage pointer must not change learning: '+key);}
export async function nativeDownloadControlsOpen(page,{opening,evidence=[]}={}){
 assert.equal(typeof opening,'function');assert(Array.isArray(evidence));
 for(let attempt=1;attempt<=MAX_ATTEMPTS;attempt++){
  assert.notEqual((await opening()).trial?.status,'active','Never leave an active trial for a storage download');
  // The unchanged V5 helper closes at most four genuinely taught reviews per attempt.
  await guidedBoatyardMovementFrame(page,{opening,evidence});
  const before=structuredClone(await opening());assert.notEqual(before.trial?.status,'active','Never leave an active trial for a storage download');
  const frame=await guidedBoatyardDOMFrame(page);
  if(frame.kind==='modal'){assert(frame.review,'Leave an unrelated teaching, story or trial dialog intact');unchanged(await opening(),before);continue;}
  assert.equal(frame.kind,'movement','A coherent public world frame is required before storage input');
  const record={attempt,startedAtUTC:new Date().toISOString(),actualTrustedControlPointer:false,forced:false,blockedByReview:false};nativeDownloadControlsPublicPointers.push(record);
  try{await page.getByRole('button',{name:'Keep this place on this device',exact:true}).click({timeout:POINTER_TIMEOUT});record.actualTrustedControlPointer=true;}
  catch(error){
   if(!(error instanceof errors.TimeoutError))throw error;
   const barrier=await guidedBoatyardDOMFrame(page);
   if(barrier.kind!=='modal'||!barrier.review)throw error;
   unchanged(await opening(),before);record.blockedByReview=true;record.review=barrier.review;record.unchangedLearningVerified=true;record.atUTC=new Date().toISOString();continue;
  }
  const after=await guidedBoatyardDOMFrame(page);unchanged(await opening(),before);
  if(after.kind==='modal'&&after.review){record.blockedByReview=true;record.review=after.review;record.unchangedLearningVerified=true;record.atUTC=new Date().toISOString();continue;}
  assert(after.kind==='modal'&&after.modalCount===1&&after.label==='Keep this place on this device','Leave every unexpected dialog intact after storage input');
  await page.getByRole('dialog',{name:'Keep this place on this device',exact:true}).waitFor({timeout:POINTER_TIMEOUT});record.unchangedLearningVerified=true;record.actualDownloadDialogObserved=true;record.atUTC=new Date().toISOString();return record;
 }
 throw Error('Three actual storage pointer attempts did not open the download dialog; leave the current review intact');
}
