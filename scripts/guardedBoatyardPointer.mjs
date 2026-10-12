import assert from 'node:assert/strict';
import {errors} from 'playwright';
import {guidedBoatyardDOMFrame} from './guidedBoatyardControlsV5.mjs';
export const guardedBoatyardPointerEvidence=[];
const learningKeys=['words','letters','trial','trialHistory'];
const unchanged=(after,before)=>{
 for(const key of learningKeys)assert.deepEqual(after[key],before[key],'A blocked world pointer must not change learning: '+key);
};
export async function guardedBoatyardPointer(page,point,{opening,beforeOpening,evidence=guardedBoatyardPointerEvidence}={}){
 assert(Number.isFinite(point?.x)&&Number.isFinite(point?.y));assert.equal(typeof opening,'function');
 const frame=await guidedBoatyardDOMFrame(page);
 if(frame.kind==='modal'){
  assert(frame.review,'Leave an unrelated teaching, story or trial dialog intact');
  unchanged(await opening(),beforeOpening);return false;
 }
 assert.equal(frame.kind,'movement','Only a visible world movement frame can receive a pointer');
 const canvas=page.locator('[aria-label="Opening world"] canvas:visible');
 assert.equal(await canvas.count(),1,'Exactly one visible opening-world canvas is required');
 const box=await canvas.boundingBox();assert(box&&box.width>0&&box.height>0);
 const position={x:point.x-box.x,y:point.y-box.y};
 assert(position.x>=0&&position.x<box.width&&position.y>=0&&position.y<box.height,'The authored pointer must lie on the world canvas');
 try{
  // Installed Playwright checks the canvas hit target during trusted input delivery.
  await canvas.click({position,timeout:1500});
  evidence.push({point,actualCanvasPointer:true,blockedByReview:false,forced:false});return true;
 }catch(error){
  if(!(error instanceof errors.TimeoutError))throw error;
  const blocked=await guidedBoatyardDOMFrame(page);
  if(blocked.kind!=='modal'||!blocked.review)throw error;
  unchanged(await opening(),beforeOpening);
  evidence.push({point,actualCanvasPointer:false,blockedByReview:true,review:blocked.review,unchangedLearningVerified:true,forced:false});return false;
 }
}
