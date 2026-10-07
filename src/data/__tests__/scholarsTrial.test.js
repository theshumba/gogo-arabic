import { describe,it,expect } from 'vitest';
import { configureStore } from '@reduxjs/toolkit';
import { SCHOLARS_DISTRICT,SCHOLARS_LETTERS } from '../oasis/scholarsCurriculum.js';
import { NATIVE_TRIALS,NATIVE_TRIAL_MOMENTS } from '../oasis/districtTrials.js';
import { NATIVE_WORDS,NATIVE_LETTERS } from '../oasis/roadCurriculum.js';
import { ALPHABET } from '../../../experiments/five/shared/data.js';
import { freshOpeningLearning,openingProgress } from '../opening/learning.js';
import opening,{hearOpeningWord,teachOpeningWord,answerOpeningWord,recognizeOpeningLetter,startOpeningTrial,answerOpeningTrial} from '../../store/slices/openingSlice.js';
import demo,{setDemoOpeningFact,completeDemoCheck,resetDemoScholarsChecks} from '../../store/slices/demoSlice.js';
import { createDemoGuard } from '../../store/demoGuard.js';
import { getOpeningMap,openingBlocked } from '../opening/placements.js';
import { buildBackup,readBackup } from '../../services/saveManager.js';

const words=SCHOLARS_DISTRICT.words;
function prepared(modality='read') {
  let s={...freshOpeningLearning(),map:'ibrahimlibrary',profile:modality==='read'?'reader':'beginner',facts:{delivered:true,roadOpen:true,soukPassed:true}};
  for(const id of words){s=opening(s,hearOpeningWord({id,at:1000}));s=opening(s,teachOpeningWord({id,at:1001,modality,context:'scholars'}));}
  return s;
}
function recalled(s) {
  for(const id of words)s=opening(s,answerOpeningWord({id,modality:s.words[id].primary,correct:true,at:48000,token:`recall:${id}`}));
  return s;
}
const start=(s,calm=true)=>opening(s,startOpeningTrial({district:'scholars',words,at:48001,calm,token:'quarter-trial'}));
const answer=(s,id,correct=true)=>opening(s,answerOpeningTrial({id,correct,assisted:false,at:49000,token:`quarter:${id}`}));

describe('Scholars’ final word and trial',()=>{
  it('has twenty distinct taught definitions and all 28 alphabet identities without counting two extra discoveries',()=>{
    expect(words).toHaveLength(20);expect(new Set(words).size).toBe(20);expect(words).toContain('ghazal');
    for(const id of words)expect(NATIVE_WORDS[id]?.ar,id).toBeTruthy();
    expect(new Set(NATIVE_LETTERS.map((l)=>l.letter)).size).toBe(30);
    expect(ALPHABET.every((letter)=>NATIVE_LETTERS.some((l)=>l.letter===letter))).toBe(true);
    expect(SCHOLARS_LETTERS.at(-1)).toMatchObject({letter:'غ',word:'ghazal',source:'docs/learning-journey/letter-path.json:steps[29]'});
  });
  it('keeps the animal outside beds with a native frame envelope and accessible ground footprint',()=>{
    const map=getOpeningMap('schoolgarden'),animal=map.interactions.find((o)=>o.id==='garden-gazelle'),sprite=map.sprites.find((p)=>p.objectId===animal.id);
    expect(animal).toMatchObject({word:'ghazal',w:2,h:1,activity:'scholars-word'});
    expect(sprite).toMatchObject({width:32,height:32,frames:4,animated:true,frameMs:1600});
    expect(openingBlocked(map,animal.x,animal.y)).toBe(true);expect(openingBlocked(map,animal.x,animal.y+1)).toBe(false);
    for(const bed of map.interactions.filter((o)=>o.kind==='garden'))expect(animal.x<bed.x+bed.w&&animal.x+animal.w>bed.x&&animal.y<bed.y+bed.h&&animal.y+animal.h>bed.y).toBe(false);
  });
  it('marks ghayn only after the taught gazelle has one unknown in normal beginner play',()=>{
    const s=prepared('listen');expect(opening(s,recognizeOpeningLetter({letter:'غ',correct:true}))).toEqual(s);
    const known=Object.fromEntries(NATIVE_LETTERS.slice(0,29).map((l)=>[l.letter,{recognized:true}]));
    const ready={...s,letters:known};const next=opening(ready,recognizeOpeningLetter({letter:'غ',correct:true}));
    expect(ALPHABET.filter((letter)=>next.letters[letter]?.recognized)).toHaveLength(28);
    expect(opening({...ready,profile:'reader'},recognizeOpeningLetter({letter:'غ',correct:true})).letters).toEqual(known);
    const untaught=structuredClone(ready);delete untaught.words.ghazal;expect(opening(untaught,recognizeOpeningLetter({letter:'غ',correct:true})).letters).toEqual(known);
  });
  it('requires all twenty, actual Souk progress and delayed independent recall in both practised modalities',()=>{
    for(const modality of ['listen','read']){
      const taught=prepared(modality);expect(start(taught).trial).toBeNull();
      const s=recalled(taught);expect(openingProgress(s,48000,SCHOLARS_DISTRICT).ready).toBe(true);
      const missing=structuredClone(s);delete missing.words.ghazal;expect(start(missing).trial).toBeNull();
      expect(start({...s,facts:{...s.facts,soukPassed:false}}).trial).toBeNull();
      expect(start(s).trial).toMatchObject({district:'scholars',index:0,deadline:null});
    }
  });
  it('round-trips partial trial progress, passes all twenty once and retains earlier stories and letters',()=>{
    let s=start(recalled(prepared()));const prior={facts:structuredClone(s.facts),letters:structuredClone(s.letters)};
    for(const id of words.slice(0,7))s=answer(s,id);
    s=readBackup(buildBackup({player:{name:'Quarter'},opening:s})).data.opening;
    expect(s.trial.index).toBe(7);expect(NATIVE_TRIAL_MOMENTS[s.trial.district]).toMatchObject({activity:'scholars-librarian',trial:true});
    for(const id of words.slice(7))s=answer(s,id);expect(s.facts).toEqual({...prior.facts,scholarsPassed:true});expect(s.letters).toEqual(prior.letters);
    expect(s.trialHistory).toHaveLength(1);const done=s;s=answer(s,words.at(-1));expect(s).toBe(done);
  });
  it('a wrong answer or a timed expiry cannot become a perfect pass',()=>{
    let s=start(recalled(prepared()));s=answer(s,words[0],false);for(const id of words.slice(1))s=answer(s,id);
    expect(s.trial.status).toBe('not-yet');expect(s.trial.missed).toEqual([words[0]]);expect(s.facts.scholarsPassed).toBeUndefined();
    s=start(recalled(prepared()),false);expect(s.trial.deadline).toBe(48001+20*20000);
    s=opening(s,answerOpeningTrial({id:words[0],at:s.trial.deadline+1}));expect(s.trial.missed).toHaveLength(20);expect(s.facts.scholarsPassed).toBeUndefined();
    expect(NATIVE_TRIALS.scholars.strong).toBe(0.97);
  });
  it('allows an independent demo pass and resets only its Quarter checks and pass fact',()=>{
    const normal=recalled(prepared());const s=configureStore({reducer:{opening,demo},middleware:(get)=>get().concat(createDemoGuard(true)),preloadedState:{opening:normal}});
    s.dispatch(setDemoOpeningFact('soukPassed'));s.dispatch(completeDemoCheck('reading:kept'));s.dispatch(completeDemoCheck('scholars:trial'));s.dispatch(setDemoOpeningFact('scholarsPassed'));
    s.dispatch(startOpeningTrial({district:'scholars',words,at:48001,calm:true,token:'blocked-demo-normal'}));expect(s.getState().opening).toEqual(normal);
    expect(s.getState().demo.opening.facts.scholarsPassed).toBe(true);s.dispatch(resetDemoScholarsChecks());
    expect(s.getState().demo.opening.facts).toEqual({soukPassed:true});expect(Object.keys(s.getState().demo.completedChecks)).toEqual(['reading:kept']);expect(s.getState().opening).toEqual(normal);
  });
});
