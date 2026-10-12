// Real DOM frames and public Close only. No game, clock, pose, store or learning writes.
import assert from 'node:assert/strict';
export const guidedBoatyardReviewClosures=[];
const MAX_CLOSES=4,TRANSITION_TIMEOUT=5000,POINTER_POLLS=40,POINTER_POLL_MS=150;
const learningKeys=['words','letters','trial','trialHistory'];

export async function guidedBoatyardDOMFrame(page){
 return page.evaluate(()=>{
  const visible=e=>Boolean(e&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden');
  const rect=e=>{const r=e.getBoundingClientRect();return{x:r.x,y:r.y,width:r.width,height:r.height};};
  const viewport={width:innerWidth,height:innerHeight};
  const modals=[...document.querySelectorAll('[role="dialog"]')].filter(visible);
  if(modals.length){
   const dialog=modals[0],label=dialog.getAttribute('aria-label');
   const headings=[...dialog.querySelectorAll('h1,h2,h3,h4,h5,h6,[role="heading"]')].filter(visible).filter(e=>e.textContent.trim()==='Do you remember?');
   const questions=[...dialog.querySelectorAll('[data-opening-question]')].filter(visible);
   const question=questions[0];
   const supports=question?[...question.querySelectorAll('button')].filter(visible).filter(e=>(e.getAttribute('aria-label')||e.textContent).trim()==='Show the word and meaning'):[];
   const word=question?.getAttribute('data-opening-question'),modality=question?.getAttribute('data-modality');
   const recognized=modals.length===1&&label==='Opening moment'&&headings.length===1&&questions.length===1&&supports.length===1&&word&&['read','listen'].includes(modality);
   return{kind:'modal',modalAbsent:false,label,modalCount:modals.length,review:recognized?{word,modality}:null,viewport};
  }
  const guides=[...document.querySelectorAll('[data-opening-guide]')].filter(visible);
  if(guides.length!==1)return{kind:'missing',modalAbsent:true,guideCount:guides.length,viewport};
  const guide=guides[0],looks=[...guide.querySelectorAll('button')].filter(visible).filter(e=>(e.getAttribute('aria-label')||e.textContent).trim()==='Look or talk');
  if(looks.length!==1)return{kind:'missing',modalAbsent:true,guideCount:1,movementControlCount:looks.length,viewport};
  const control=looks[0],container=control.parentElement?.parentElement;
  if(!visible(container))return{kind:'missing',modalAbsent:true,viewport};
  // All geometry and modal absence are sampled in this one synchronous browser turn.
  return{kind:'movement',modalAbsent:true,guide:rect(guide),controls:rect(container),movementControls:rect(control.parentElement),lookButton:rect(control),viewport};
 });
}
async function transition(page){
 await page.waitForFunction(()=>{
  const visible=e=>Boolean(e&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden');
  if([...document.querySelectorAll('[role="dialog"]')].some(visible))return true;
  return [...document.querySelectorAll('[data-opening-guide]')].some(e=>visible(e)&&[...e.querySelectorAll('button')].some(b=>visible(b)&&(b.getAttribute('aria-label')||b.textContent).trim()==='Look or talk'));
 },{},{timeout:TRANSITION_TIMEOUT});
}
function recognized(frame){assert(frame.kind==='modal'&&frame.review,'Do not dismiss story, teaching or trial dialogs');return frame.review;}
async function readOpening(opening){assert.equal(typeof opening,'function');return structuredClone(await opening());}
function unchanged(after,before){for(const key of learningKeys)assert.deepEqual(after[key],before[key],'Public Close must not alter learning: '+key);}
async function closeReview(page,frame,{opening,evidence,attempt,beforeOpening}){
 const review=recognized(frame),before=await readOpening(opening);
 assert(before.words?.[review.word]?.taughtAt&&before.words[review.word].modalities?.[review.modality]?.taughtAt,'Only a genuinely taught public review may be closed');
 if(beforeOpening)unchanged(before,beforeOpening);
 const fresh=await guidedBoatyardDOMFrame(page),current=recognized(fresh);
 assert.equal(current.word,review.word,'Review changed during learning readback');assert.equal(current.modality,review.modality,'Review modality changed during learning readback');
 const record={word:review.word,modality:review.modality,attempt,startedAtUTC:new Date().toISOString(),actualPublicClose:false,creditedLearning:false,unchangedLearningVerified:false,transition:'pending'};evidence.push(record);
 try{
  const escaped=review.word.replace(/["\\]/g,'\\$&');
  const dialog=page.getByRole('dialog',{name:'Opening moment',exact:true})
   .filter({has:page.getByRole('heading',{name:'Do you remember?',exact:true})})
   .filter({has:page.locator('[data-opening-question="'+escaped+'"][data-modality="'+review.modality+'"]')});
  await dialog.getByRole('button',{name:'Close',exact:true}).click({timeout:TRANSITION_TIMEOUT});record.actualPublicClose=true;
  unchanged(await readOpening(opening),before);record.unchangedLearningVerified=true;
  await transition(page);const next=await guidedBoatyardDOMFrame(page);
  if(next.kind==='movement')record.transition='visible-movement-frame';
  else{const following=recognized(next);record.transition='recognized-review';record.nextWord=following.word;record.nextModality=following.modality;}
  record.atUTC=new Date().toISOString();return next;
 }catch(error){record.transition='failed';record.error=error.message;record.atUTC=new Date().toISOString();throw error;}
}
export async function guidedBoatyardMovementFrame(page,{opening,evidence=guidedBoatyardReviewClosures,beforeOpening}={}){
 let frame=await guidedBoatyardDOMFrame(page);
 if(frame.kind==='missing'){await transition(page);frame=await guidedBoatyardDOMFrame(page);}
 for(let attempt=0;attempt<MAX_CLOSES;attempt++){
  if(frame.kind==='movement')return{...frame,closedReviewCount:attempt};
  frame=await closeReview(page,frame,{opening,evidence,attempt:attempt+1,beforeOpening});
 }
 if(frame.kind==='movement')return{...frame,closedReviewCount:MAX_CLOSES};
 throw Error('Four public review closures did not yield a coherent movement frame; leave the current review intact');
}
export async function guidedBoatyardPointerOutcome(page,{opening,beforeOpening,intent='target',expectedMap,evidence=guidedBoatyardReviewClosures}={}){
 assert(['target','movement','warp'].includes(intent));if(intent==='warp')assert(expectedMap);
 for(let poll=0;poll<POINTER_POLLS;poll++){
  const frame=await guidedBoatyardDOMFrame(page);
  if(frame.kind==='modal'){
   if(frame.review){
    const movementFrame=await guidedBoatyardMovementFrame(page,{opening,evidence,beforeOpening});
    if(intent==='warp'&&(await readOpening(opening)).map===expectedMap)return{kind:'warp',map:expectedMap,recognizedReviewClosed:true};
    return{kind:'review-retry',movementFrame};
   }
   if(intent==='target'&&frame.label==='Opening moment')return{kind:'dialog',label:frame.label,callerMustValidateRequestedAction:true};
   throw Error('Unexpected dialog after a movement pointer; leave the current story, teaching or trial intact');
  }
  if(intent==='warp'&&(await readOpening(opening)).map===expectedMap)return{kind:'warp',map:expectedMap};
  if(intent==='movement'&&frame.kind==='movement')return{kind:'movement'};
  await page.waitForTimeout(POINTER_POLL_MS);
 }
 throw Error('Actual public pointer produced neither the requested dialog nor the expected map within the bounded wait');
}
