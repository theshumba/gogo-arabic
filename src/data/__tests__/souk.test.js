import { describe,it,expect,vi } from 'vitest';
import { configureStore } from '@reduxjs/toolkit';
import { freshSouk,validateSouk,SOUK_TALK,SOUK_SHOP_WORDS,soukOpen,writtenSoukReply } from '../oasis/souk.js';
import { SOUK_DISTRICT,SOUK_LETTERS } from '../oasis/soukCurriculum.js';
import { NATIVE_WORDS,NATIVE_LETTERS,nativeLetterFor } from '../oasis/roadCurriculum.js';
import { freshOasisJourney,validateOasisJourney } from '../oasis/journey.js';
import { freshOpeningLearning,openingProgress } from '../opening/learning.js';
import journey,{beginSoukShop,hearSoukTurn,hearSoukModel,hearSoukCraft,checkSouk,collectSoukMeal,finishSoukBake,skipDemoSouk} from '../../store/slices/oasisJourneySlice.js';
import opening,{hearOpeningWord,teachOpeningWord,answerOpeningWord,startOpeningTrial,answerOpeningTrial} from '../../store/slices/openingSlice.js';
import { getOpeningMap,OPENING_PLACEMENTS } from '../opening/placements.js';
import { buildBackup,readBackup } from '../../services/saveManager.js';
const allWords=[...new Set([...SOUK_DISTRICT.words,...SOUK_SHOP_WORDS,'color_red','color_blue'])];
const fixture=(map='producelane',j=freshOasisJourney(),extra={}) => configureStore({reducer:{opening,oasisJourney:journey,time:(s={totalGameMinutes:100})=>s},preloadedState:{opening:{...freshOpeningLearning(),map,profile:'reader',facts:{delivered:true,roadOpen:true,grovesPassed:true,springPassed:true},words:Object.fromEntries(allWords.map((id)=>[id,{taughtAt:10,modalities:{}}])),...extra},oasisJourney:j}});
let n=0;const a=(kind,index,selected,mode='selected',extra={}) => ({kind,index,selected,mode,token:`souk:${n++}`,at:1000,...extra});
const talk=(s) => {s.dispatch(beginSoukShop());for(const [index,t] of SOUK_TALK.entries()){s.dispatch(hearSoukTurn(index));t.choices.forEach((id)=>s.dispatch(hearSoukModel(id)));s.dispatch(checkSouk(a('talk',index,t.answer)));}return s.getState().oasisJourney;};
describe('Souk purchase, cooperation and learning boundaries',()=>{
  it('defaults old saves and rejects inconsistent balances, duplicated or invented evidence',()=>{
    const old=freshOasisJourney();delete old.souk;expect(validateOasisJourney(old).souk).toEqual(freshSouk());
    for(const patch of [{coins:8},{phase:'carrying'},{talkIndex:7},{models:['bad']},{models:['soukAskPrice']},{heard:true},{key:1},{weave:1},{weave:4},{bake:'ready'},{complete:true},{attempts:[{...a('key',0,'miftah'),correct:false,supported:true}]}])expect(()=>validateSouk({...freshSouk(),...patch})).toThrow(/Souk record is invalid/);
    expect(validateSouk({...freshSouk(),rawText:'private',score:100})).not.toHaveProperty('rawText');
  });
  it('joins either branch order and keeps all six letters eligible only with one unknown',()=>{
    expect(soukOpen({springPassed:true})).toBe(false);expect(soukOpen({grovesPassed:true})).toBe(false);expect(soukOpen({springPassed:true,grovesPassed:true})).toBe(true);
    expect(SOUK_DISTRICT.words).toHaveLength(20);expect(new Set(SOUK_DISTRICT.words).size).toBe(20);SOUK_DISTRICT.words.forEach((id)=>expect(NATIVE_WORDS[id]?.ar,id).toBeTruthy());
    expect(SOUK_LETTERS.map((l)=>l.letter)).toEqual(['س','ش','ع','د','ه','ص']);
    const known=Object.fromEntries(NATIVE_LETTERS.filter((l)=>!SOUK_LETTERS.includes(l)).map((l)=>[l.letter,true]));
    for(const step of SOUK_LETTERS){expect(nativeLetterFor(step.word,known)?.letter).toBe(step.letter);known[step.letter]=true;}
    expect(nativeLetterFor('suq',{})).toBeNull();
  });
  it('requires taught words, actual place, completed prompt and models before selected replies',()=>{
    const s=fixture();s.dispatch(beginSoukShop());s.dispatch(checkSouk(a('talk',0,'soukAskPrice')));expect(s.getState().oasisJourney.souk.talkIndex).toBe(0);
    s.dispatch(hearSoukTurn(0));s.dispatch(hearSoukModel('soukAskPrice'));s.dispatch(checkSouk(a('talk',0,'soukAskPrice')));expect(s.getState().oasisJourney.souk.talkIndex).toBe(0);
    s.dispatch(hearSoukModel('shukran'));s.dispatch(checkSouk(a('talk',0,'shukran')));expect(s.getState().oasisJourney.souk.attempts[0].correct).toBe(false);
    const off=fixture('souksquare',s.getState().oasisJourney);off.dispatch(checkSouk(a('talk',0,'soukAskPrice')));expect(off.getState().oasisJourney.souk.talkIndex).toBe(0);
    const untaught=fixture('producelane',s.getState().oasisJourney,{words:{}});untaught.dispatch(checkSouk(a('talk',0,'soukAskPrice')));expect(untaught.getState().oasisJourney.souk.talkIndex).toBe(0);
    s.dispatch(checkSouk(a('talk',0,'soukAskPrice')));expect(s.getState().oasisJourney.souk.talkIndex).toBe(1);
  });
  it('recognises constrained writing without persisting raw input or changing word strength',()=>{
    const s=fixture(),before=structuredClone(s.getState().opening);s.dispatch(beginSoukShop());s.dispatch(hearSoukTurn(0));
    expect(writtenSoukReply('بكم العسل ؟',0)).toBe('soukAskPrice');expect(writtenSoukReply('thanks',0)).toBeNull();
    s.dispatch(checkSouk(a('talk',0,'soukAskPrice','written',{text:'بكم العسل؟'})));const r=s.getState().oasisJourney.souk;
    expect(r.talkIndex).toBe(1);expect(r.attempts[0]).toMatchObject({mode:'written',supported:false,task:'constrained-context-writing'});expect(r.attempts[0]).not.toHaveProperty('text');expect(s.getState().opening).toEqual(before);
  });
  it('debits exactly once, restores partial and complete purchases and moves supported stock',()=>{
    const s=fixture(),j=talk(s);expect(j.souk).toMatchObject({phase:'carrying',talkIndex:6,coins:2,repetitions:1});
    const purchase=j.souk.attempts[4];s.dispatch(checkSouk(purchase));expect(s.getState().oasisJourney.souk.coins).toBe(2);
    expect(readBackup(buildBackup({player:{name:'Souk'},oasisJourney:j})).data.oasisJourney).toEqual(j);
    expect(getOpeningMap('producelane',{},null,undefined,j).sprites.some((p)=>p.objectId==='honey-left')).toBe(false);
    const wrong=fixture('travellersinn',j);wrong.dispatch(collectSoukMeal('honey'));expect(wrong.getState().oasisJourney.souk.honeyPlaced).toBe(false);
    const yard=fixture('soukyard',j);yard.dispatch(collectSoukMeal('honey'));yard.dispatch(collectSoukMeal('honey'));const map=getOpeningMap('soukyard',{},null,undefined,yard.getState().oasisJourney);expect(map.sprites.filter((p)=>p.asset==='souk-honey')).toHaveLength(2);
    expect(OPENING_PLACEMENTS.maps.soukyard.sprites.some((p)=>p.asset==='souk-honey')).toBe(false);
  });
  it('requires the key before weaving, a finished bake and all three finite meal pieces',()=>{
    let s=fixture('weaverworkshop');s.dispatch(hearSoukCraft());s.dispatch(checkSouk(a('weave',0,'color_red')));expect(s.getState().oasisJourney.souk.weave).toBe(0);
    s=fixture('smithworkshop',s.getState().oasisJourney);s.dispatch(hearSoukCraft());s.dispatch(checkSouk(a('key',0,'miftah')));
    s=fixture('weaverworkshop',s.getState().oasisJourney);for(const [i,id] of ['color_red','color_blue','color_red'].entries()){s.dispatch(hearSoukCraft());s.dispatch(checkSouk(a('weave',i,id)));}
    s=fixture('soukbakery',s.getState().oasisJourney);s.dispatch(hearSoukCraft());s.dispatch(checkSouk(a('bake',0,'daqiq')));s.dispatch(finishSoukBake(104));expect(s.getState().oasisJourney.souk.bake).toBe('baking');s.dispatch(finishSoukBake(105));expect(s.getState().oasisJourney.souk.bake).toBe('ready');
    const bought=talk(fixture('producelane',s.getState().oasisJourney));s=fixture('soukyard',bought);for(const id of ['honey','cloth','bread'])s.dispatch(collectSoukMeal(id));expect(s.getState().oasisJourney.souk.complete).toBe(true);expect(validateSouk(s.getState().oasisJourney.souk)).toEqual(s.getState().oasisJourney.souk);
  });
  it('retains twenty taught, delayed independent recall and perfect trial after both branches',()=>{
    let s={...freshOpeningLearning(),profile:'reader',facts:{delivered:true,roadOpen:true,grovesPassed:true,springPassed:true}};
    for(const id of SOUK_DISTRICT.words){s=opening(s,hearOpeningWord({id,at:1000}));s=opening(s,teachOpeningWord({id,at:1001,modality:'read',context:'souk'}));}
    const start=(s)=>opening(s,startOpeningTrial({district:'souk',words:SOUK_DISTRICT.words,at:48001,calm:true,token:'souk-trial'}));expect(start(s).trial).toBeNull();
    for(const id of SOUK_DISTRICT.words)s=opening(s,answerOpeningWord({id,modality:'read',correct:true,at:48000,token:`recall:${id}`}));expect(openingProgress(s,48000,SOUK_DISTRICT).ready).toBe(true);expect(start({...s,facts:{...s.facts,springPassed:false}}).trial).toBeNull();s=start(s);
    for(const id of SOUK_DISTRICT.words)s=opening(s,answerOpeningTrial({id,correct:true,assisted:false,at:49000,token:`trial:${id}`}));expect(s.facts.soukPassed).toBe(true);expect(s.trialHistory).toHaveLength(1);
  });
  it('allows arbitrary demo consequences and scoped reset without invented attempts',async()=>{
    vi.resetModules();vi.doMock('../../services/playMode.js',()=>({IS_DEMO:true}));const m=await import('../../store/slices/oasisJourneySlice.js');let s=m.default(undefined,m.skipDemoSouk('purchase'));expect(s.souk).toMatchObject({phase:'carrying',talkIndex:6,coins:2,attempts:[]});expect(validateSouk(s.souk)).toEqual(s.souk);const prior=s.spring;s=m.default(s,m.resetDemoSouk());expect(s.souk).toEqual(freshSouk());expect(s.spring).toEqual(prior);vi.doUnmock('../../services/playMode.js');vi.resetModules();
  });
});
