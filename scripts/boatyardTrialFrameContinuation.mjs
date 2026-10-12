// Read-only normal-trial frame barrier. All answers still use the public controls.
import assert from 'node:assert/strict';
import {NATIVE_TRIALS} from '../src/data/oasis/districtTrials.js';
export const BOATYARD_TRIAL_FRAME_TIMEOUT_MS=60000,BOATYARD_TRIAL_FRAME_POLL_MS=100;
export const boatyardTrialFrameEvidence=[];
export async function readBoatyardTrialFrame(page){
 return page.evaluate(({title})=>{
  const persisted=JSON.parse(localStorage.getItem('persist:gogo-arabic')||'{}'),opening=JSON.parse(persisted.opening||'{}');
  const visible=element=>{if(!element||element.closest('[hidden],[aria-hidden="true"]'))return false;for(let at=element;at;at=at.parentElement){const style=getComputedStyle(at);if(style.display==='none'||style.visibility==='hidden'||style.visibility==='collapse')return false;}return element.getClientRects().length>0;};
  const dialogs=[...document.querySelectorAll('[role="dialog"]')].filter(visible),moments=dialogs.filter(dialog=>dialog.getAttribute('aria-label')==='Opening moment'),moment=moments.length===1?moments[0]:null,questions=moment?[...moment.querySelectorAll('[data-opening-question]')].filter(visible):[];
  const q=questions.length===1?questions[0]:null,headers=moment?[...moment.querySelectorAll('p')].map(p=>p.textContent.match(/trial: word (\d+) of (\d+)\./)).filter(Boolean):[];
  const header=headers.length===1?{index:Number(headers[0][1])-1,count:Number(headers[0][2])}:null,trial=opening.trial||null,modality=trial?.words?.[trial.index]?opening.words?.[trial.words[trial.index]]?.primary||(opening.profile==='beginner'||!opening.profile?'listen':'read'):null;
  return {trial,profile:opening.profile||null,modality,passed:opening.facts?.coastalBoatyardPassed===true,history:opening.trialHistory?.filter(row=>row.id===trial?.id&&row.district==='coastalBoatyard')||[],dialogs:dialogs.map(dialog=>dialog.getAttribute('aria-label')||''),momentCount:moments.length,questionCount:questions.length,question:q?{id:q.getAttribute('data-opening-question'),modality:q.getAttribute('data-modality'),choices:[...q.querySelectorAll('[data-opening-choice]')].filter(visible).map(choice=>choice.getAttribute('data-opening-choice'))}:null,header,passedTitle:moment?[...moment.querySelectorAll('h2')].some(h=>visible(h)&&h.textContent===title):false};
 },{title:NATIVE_TRIALS.coastalBoatyard.title});
}
export function boatyardTrialFrameIdentity(trial,words){
 assert.equal(trial?.district,'coastalBoatyard');assert.equal(typeof trial.id,'string');assert(trial.id.length>0);assert(Number.isFinite(trial.startedAt));assert.equal(trial.deadline,null,'The actual public calm trial must retain its real untimed choice');
 assert(Array.isArray(trial.words));assert.equal(trial.words.length,words.length);assert.equal(new Set(trial.words).size,words.length);assert.deepEqual([...trial.words].sort(),[...words].sort(),'Require every authored trial word, retaining the actual shuffled order');
 return {id:trial.id,district:trial.district,words:[...trial.words],startedAt:trial.startedAt,deadline:trial.deadline};
}
export function inspectBoatyardTrialFrame(frame,{expectedIndex,words,identity=null}){
 assert(Array.isArray(words)&&words.length===20&&new Set(words).size===20);assert(Number.isInteger(expectedIndex)&&expectedIndex>=0&&expectedIndex<=words.length);
 assert(frame.dialogs.every(name=>name==='Opening moment'),'Retain an unrelated dialog; no automatic dismissal is authorized');assert(frame.momentCount<=1&&frame.questionCount<=1,'A unique actual Opening trial frame is required');
 const trial=frame.trial;
 if(!identity&&trial?.district!=='coastalBoatyard')return {ready:false,reason:'new-trial-persistence-pending'};
 const epoch=boatyardTrialFrameIdentity(trial,words);if(identity)assert.deepEqual(epoch,identity,'The actual trial epoch and shuffled order must remain unchanged');
 assert.deepEqual(trial.missed,[],'Do not turn a missed answer into a perfect trial');assert(Number.isInteger(trial.index)&&trial.index>=0&&trial.index<=words.length);assert(['active','passed'].includes(trial.status),'Retain a failed, left or unknown trial');
 assert(trial.index<=expectedIndex,'The saved trial skipped the expected answer');assert(trial.index>=Math.max(0,expectedIndex-1),'The saved trial regressed beyond the single pending Continue');
 if(expectedIndex===words.length){
  if(trial.index<expectedIndex)return {ready:false,reason:'final-pass-persistence-pending'};
  assert.equal(trial.status,'passed');assert.equal(frame.passed,true);assert.equal(frame.history.length,1);assert.equal(frame.history[0].status,'passed');assert.deepEqual(frame.history[0].missed,[]);assert(Number.isFinite(frame.history[0].completedAt));
  if(frame.questionCount||!frame.passedTitle||frame.momentCount!==1)return {ready:false,reason:'final-pass-render-pending'};
  return {ready:true,identity:epoch};
 }
 assert.equal(trial.status,'active','An early trial outcome cannot replace an answer');
 if(frame.question){const allowed=[epoch.words[expectedIndex],...(expectedIndex?[epoch.words[expectedIndex-1]]:[])];assert(allowed.includes(frame.question.id),'The visible question skipped or left the actual ordered trial');if(frame.header){assert.equal(frame.header.count,words.length);assert([expectedIndex,...(expectedIndex?[expectedIndex-1]:[])].includes(frame.header.index),'The visible trial number skipped an answer');}}
 if(trial.index!==expectedIndex)return {ready:false,reason:'answer-persistence-pending'};
 if(!frame.question||frame.question.id!==epoch.words[expectedIndex]||frame.header?.index!==expectedIndex||frame.momentCount!==1)return {ready:false,reason:'question-render-pending'};
 assert.equal(frame.question.modality,frame.modality,'Visible and saved question modalities must agree');assert(['read','listen'].includes(frame.modality));assert(frame.question.choices.includes(epoch.words[expectedIndex]),'Only the current visible unanswered question can receive a public answer');
 return {ready:true,identity:epoch};
}
export async function waitBoatyardTrialFrame(page,{expectedIndex,words,identity=null,phase='before-answer',evidence=boatyardTrialFrameEvidence,timeoutMilliseconds=BOATYARD_TRIAL_FRAME_TIMEOUT_MS,pollMilliseconds=BOATYARD_TRIAL_FRAME_POLL_MS}={}){
 assert(Number.isFinite(timeoutMilliseconds)&&timeoutMilliseconds>0&&timeoutMilliseconds<=BOATYARD_TRIAL_FRAME_TIMEOUT_MS);assert(Number.isFinite(pollMilliseconds)&&pollMilliseconds>0&&pollMilliseconds<=BOATYARD_TRIAL_FRAME_POLL_MS);assert(['trial-start','before-answer','after-continue'].includes(phase));
 const started=performance.now(),pendingReasons=new Set();let polls=0,last=null;
 try{while(performance.now()-started<timeoutMilliseconds){last=await readBoatyardTrialFrame(page);polls++;const observed=inspectBoatyardTrialFrame(last,{expectedIndex,words,identity});if(observed.ready){const receipt={phase,expectedIndex,trialID:observed.identity.id,orderedWords:[...observed.identity.words],actualPersistedIndex:last.trial.index,actualVisibleQuestion:last.question?.id||null,actualVisibleIndex:last.header?.index??null,actualStatus:last.trial.status,actualModality:last.question?.modality||null,polls,elapsedMilliseconds:Math.round(performance.now()-started),pendingReasons:[...pendingReasons],actualCoherentFrame:true,readOnly:true,realClocks:true};evidence.push(receipt);return {...last,identity:observed.identity,history:last.history[0]||null,receipt};}pendingReasons.add(observed.reason);await page.waitForTimeout(Math.min(pollMilliseconds,Math.max(1,timeoutMilliseconds-(performance.now()-started))));}throw Error('The actual saved and visible Boatyard trial did not settle at index '+expectedIndex+'; '+JSON.stringify(last));}
 catch(error){evidence.push({phase,expectedIndex,polls,elapsedMilliseconds:Math.round(performance.now()-started),pendingReasons:[...pendingReasons],actualCoherentFrame:false,readOnly:true,realClocks:true,error:String(error.message),lastFrame:last});throw error;}
}
