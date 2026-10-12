// Bound real public Close/review transitions. No game, learning, clock, pose or store writes.
import assert from 'node:assert/strict';
export const guidedBoatyardReviewClosures=[];
const MAX_CLOSES=4,TRANSITION_TIMEOUT=5000;
const learningKeys=['words','letters','trial','trialHistory'];
async function visibleGuide(page){return page.locator('[data-opening-guide]').evaluateAll(elements=>{const e=elements[0];if(!e||!e.getClientRects().length)return null;const r=e.getBoundingClientRect();return{x:r.x,y:r.y,width:r.width,height:r.height};});}
async function recognizedReview(page){const dialog=page.getByRole('dialog',{name:'Opening moment',exact:true});assert(await dialog.isVisible(),'Public movement requires visible guidance or a recognized due-word review');assert.equal(await dialog.getByRole('heading',{name:'Do you remember?',exact:true}).count(),1,'Do not dismiss story, teaching or trial dialogs');const question=dialog.locator('[data-opening-question]');assert.equal(await question.count(),1,'Recognize exactly one public review question');assert.equal(await question.getByRole('button',{name:'Show the word and meaning',exact:true}).count(),1,'Do not dismiss assisted word teaching');const word=await question.getAttribute('data-opening-question'),modality=await question.getAttribute('data-modality');assert(word&&['read','listen'].includes(modality),'Recognized actual word modality required');return{dialog,word,modality};}
async function readLearning(opening){assert.equal(typeof opening,'function');return structuredClone(await opening());}
async function transition(page){await page.waitForFunction(()=>{const visible=e=>Boolean(e&&e.getClientRects().length);return visible(document.querySelector('[data-opening-guide]'))||[...document.querySelectorAll('[role="dialog"][aria-label="Opening moment"]')].some(visible);},{},{timeout:TRANSITION_TIMEOUT});}
export async function guidedBoatyardGuidance(page,{opening,evidence=guidedBoatyardReviewClosures}={}){
  for(let attempt=0;attempt<MAX_CLOSES;attempt++){
    const box=await visibleGuide(page);if(box){assert(!await page.getByRole('dialog',{name:'Opening moment',exact:true}).isVisible(),'A modal cannot be bypassed by a visible guide');return box;}
    const review=await recognizedReview(page),before=await readLearning(opening);assert(before.words?.[review.word]?.taughtAt&&before.words[review.word].modalities?.[review.modality]?.taughtAt,'Only a genuinely taught public review may be closed');
    // A persisted readback must not make the earlier dialog recognition stale.
    const fresh=await recognizedReview(page);assert.equal(fresh.word,review.word,'Review changed during learning readback');assert.equal(fresh.modality,review.modality,'Review modality changed during learning readback');
    const record={word:review.word,modality:review.modality,attempt:attempt+1,startedAtUTC:new Date().toISOString(),actualPublicClose:false,creditedLearning:false,unchangedLearningVerified:false,transition:'pending'};evidence.push(record);
    await fresh.dialog.getByRole('button',{name:'Close',exact:true}).click();record.actualPublicClose=true;
    try{const after=await readLearning(opening);for(const key of learningKeys)assert.deepEqual(after[key],before[key],'Public Close must not alter learning: '+key);record.unchangedLearningVerified=true;await transition(page);const nextBox=await visibleGuide(page);if(nextBox){assert(!await page.getByRole('dialog',{name:'Opening moment',exact:true}).isVisible(),'A modal cannot be bypassed by a visible guide');record.transition='visible-guide';record.atUTC=new Date().toISOString();return nextBox;}const next=await recognizedReview(page);record.transition='recognized-review';record.nextWord=next.word;record.nextModality=next.modality;record.atUTC=new Date().toISOString();}
    catch(error){record.transition='failed';record.error=error.message;record.atUTC=new Date().toISOString();throw error;}
  }
  throw Error('Four public review closures did not yield visible movement guidance; leave the current review intact');
}
