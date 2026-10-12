// Exact sparse edits applied to each declared source variant, never a whole old Scene replacement.
import assert from 'node:assert/strict';
export function reviewInputProtectionSceneRecipe(original){
 let candidate=original;const edits=[],replace=(before,after,label)=>{assert.equal(candidate.split(before).length,2,label);candidate=candidate.replace(before,after);edits.push({before,after,label});};
 const prefix="import {ReviewInputProtection} from '../systems/ReviewInputProtection.js';\n";candidate=prefix+candidate;edits.push({before:'',after:prefix,label:'Import only ephemeral automatic review input protection'});
 replace("this.keys = this.input.keyboard.addKeys('UP,DOWN,LEFT,RIGHT,W,A,S,D,SPACE,SHIFT');","this.keys = this.input.keyboard.addKeys('UP,DOWN,LEFT,RIGHT,W,A,S,D,SPACE,SHIFT');\n    this.reviewInputProtection?.destroy();this.reviewInputProtection=new ReviewInputProtection(this.sys.canvas);",'Capture world input before original Phaser pointer delivery');
 replace('if (!IS_DEMO && !this.frozen && !this.walker.motion && !this.walker.path.length && Date.now()', 'if (!IS_DEMO && !this.frozen && !this.walker.motion && !this.walker.path.length && this.reviewInputProtection.canOpen(this.keys) && Date.now()','Only automatic review waits for actual input to settle');
 replace('word: id, review: true, map: this.map.id','word: id, review: true, automaticReview: true, map: this.map.id','Mark only automatically scheduled presentation, without a save field');
 replace('  shutdown() {','  shutdown() {\n    this.reviewInputProtection?.destroy();','Remove ephemeral DOM listeners at Scene shutdown');
 return {candidate,edits};
}
export function reviewInputProtectionQuestionRecipe(original){
 let candidate=original;const edits=[],replace=(before,after,label)=>{assert.equal(candidate.split(before).length,2,label);candidate=candidate.replace(before,after);edits.push({before,after,label});};
 const prefix="import {REVIEW_ANSWER_READY_MS} from '../../game/systems/ReviewInputProtection.js';\n";candidate=prefix+candidate;edits.push({before:'',after:prefix,label:'Use the real automatic review presentation-settling interval'});
 replace("import { useRef, useState } from 'react';","import { useRef, useState, useEffect } from 'react';",'Add automatic-only presentation readiness state');
 replace('forceAssisted = false, onDone, onAnswer })','forceAssisted = false, onDone, onAnswer, automaticReview = false })','Default teaching manual review and trial calls stay unchanged');
 replace('  const answer = (chosen) => {',"  const [automaticInputReady,setAutomaticInputReady]=useState(!automaticReview),automaticPress=useRef(null);\n  useEffect(()=>{if(!automaticReview)return;const timer=setTimeout(()=>setAutomaticInputReady(true),REVIEW_ANSWER_READY_MS);return()=>clearTimeout(timer);},[automaticReview]);\n  const markAutomaticInput=(choice,event)=>{if(automaticReview)automaticPress.current={choice,eligible:automaticInputReady&&(event.type!=='keydown'||!event.repeat&&['Enter',' '].includes(event.key))};};\n  const answer = (chosen,event) => {",'Require a fresh answer press after automatic presentation settles');
 replace('if (feedback || !played) return;',"if (feedback || !played || !automaticInputReady) return;\n    if(automaticReview){const press=automaticPress.current;if(press?press.choice!==chosen||!press.eligible:!(event?.isTrusted&&event.detail===0))return;automaticPress.current=null;}",'Blocked or inherited input never reaches the original answer learning dispatch');
 replace('onClick={() => answer(choice)} disabled={!played}>','onPointerDown={event=>markAutomaticInput(choice,event)} onKeyDown={event=>markAutomaticInput(choice,event)} onClick={event=>answer(choice,event)} disabled={!played || !automaticInputReady}>','Preserve manual and trial defaults; automatic answers require a newly armed press or trusted virtual activation');
 return {candidate,edits};
}
export function reviewInputProtectionNormalRecipe(original){
 const before='if (moment.review || stage === \'review\') return <OpeningQuestion id={wordId} audio={audio}',after='if (moment.review || stage === \'review\') return <OpeningQuestion automaticReview={moment.automaticReview===true} id={wordId} audio={audio}';assert.equal(original.split(before).length,2);return {candidate:original.replace(before,after),edits:[{before,after,label:'Pass automatic-only protection, keeping every manual teaching and trial call exact'}]};
}
