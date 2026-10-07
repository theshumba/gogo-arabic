import { describe,it,expect,vi } from 'vitest';
import { configureStore } from '@reduxjs/toolkit';
import journey,{startSoukMarket,hearMarket,supportMarket,repeatMarket,checkSoukMarket,reportSoukMarket} from '../../store/slices/oasisJourneySlice.js';
import opening from '../../store/slices/openingSlice.js';
import { freshOasisJourney } from '../oasis/journey.js';
import { validateSouk } from '../oasis/souk.js';
import { freshMarket,validateMarket,MARKET_GOODS,MARKET_WORDS,marketChoices,marketPrice,writtenMarketReply } from '../oasis/soukMarket.js';
import { freshOpeningLearning } from '../opening/learning.js';
import { getOpeningMap } from '../opening/placements.js';
import { buildBackup,readBackup } from '../../services/saveManager.js';

function meal(){const j=freshOasisJourney();Object.assign(j.souk,{introduced:true,phase:'placed',talkIndex:6,coins:2,key:true,weave:3,bake:'placed',bakeReadyAt:1,honeyPlaced:true,clothPlaced:true,breadPlaced:true,complete:true});return j;}
const seen=[];
const store=(map='spiceshop',j=meal(),extra={}) => configureStore({reducer:{opening,oasisJourney:journey},middleware:(defaults) => defaults().concat(() => (next) => (action) => {seen.push(action);return next(action);}),preloadedState:{oasisJourney:j,opening:{...freshOpeningLearning(),map,profile:'reader',facts:{grovesPassed:true,springPassed:true},words:Object.fromEntries(MARKET_WORDS.map((id) => [id,{taughtAt:10}])),...extra}}});
let serial=0;
const answer=(good,selected,mode='selected',extra={}) => ({good,selected,mode,at:1000,token:`market:${serial++}`,...extra});
function finish(s){for(const good of MARKET_GOODS){s.dispatch(hearMarket(good));s.dispatch(checkSoukMarket(answer(good,marketPrice(s.getState().oasisJourney.souk.market,good))));}}

describe('Souk price cards in a changed goods context',()=>{
  it('defaults the earlier meal backup and round-trips a partial heard/card state',()=>{
    const old=meal();delete old.souk.market;expect(validateSouk(old.souk)).toEqual({...old.souk,market:freshMarket()});
    const s=store();s.dispatch(startSoukMarket());s.dispatch(hearMarket('asal'));s.dispatch(checkSoukMarket(answer('asal',4)));
    const data=s.getState().oasisJourney;expect(readBackup(buildBackup({player:{name:'Price cards'},oasisJourney:data})).data.oasisJourney).toEqual(data);
  });
  it('rejects forged readiness, duplicate goods/tokens, bad amounts and unbounded records',()=>{
    for(const patch of [{round:3},{stage:'ready'},{stage:'checking',confirmed:['asal']},{heard:['asal','asal']},{supported:['unknown']},{repetitions:{asal:21,qumash:0,sabun:0}},{reports:101},{attempts:[{...answer('asal',5),round:0,correct:true,supported:true}]}])expect(()=>validateMarket({...freshMarket(),...patch})).toThrow(/price-card record is invalid/);
    const a={...answer('asal',4),round:0,correct:true,supported:true};expect(()=>validateMarket({...freshMarket(),attempts:[a,a]})).toThrow();
    expect(validateMarket({...freshMarket(),rawText:'private',speechScore:99})).not.toHaveProperty('rawText');
  });
  it('changes both the actual price and its answer position on return for every good',()=>{
    for(const good of MARKET_GOODS){const amounts=[],positions=[];for(let round=0;round<3;round++){const m={...freshMarket(),round},choices=marketChoices(m,good);expect(new Set(choices).size).toBe(3);amounts.push(marketPrice(m,good));positions.push(choices.indexOf(marketPrice(m,good)));}expect(new Set(amounts).size).toBe(3);expect(new Set(positions).size).toBe(3);}
  });
  it('requires the actual shop, both earlier trials, finished meal, teaching and heard quote',()=>{
    for(const [map,j,extra] of [['souksquare',meal(),{}],['spiceshop',freshOasisJourney(),{}],['spiceshop',meal(),{facts:{springPassed:true}}]]){const s=store(map,j,extra);s.dispatch(startSoukMarket());expect(s.getState().oasisJourney.souk.market.stage).toBe('idle');}
    const s=store();s.dispatch(startSoukMarket());s.dispatch(checkSoukMarket(answer('asal',4)));expect(s.getState().oasisJourney.souk.market.attempts).toEqual([]);
    s.dispatch(hearMarket('asal'));const untaught=store('spiceshop',s.getState().oasisJourney,{words:{}});untaught.dispatch(checkSoukMarket(answer('asal',4)));expect(untaught.getState().oasisJourney.souk.market.attempts).toEqual([]);
  });
  it('records recognised wrong and right written amounts without dispatching raw text',()=>{
    seen.length=0;const s=store(),before=structuredClone(s.getState().opening);s.dispatch(startSoukMarket());s.dispatch(hearMarket('asal'));
    expect(writtenMarketReply('أربعة دراهم ؟')).toBe(4);expect(writtenMarketReply('4')).toBeNull();
    s.dispatch(checkSoukMarket(answer('asal',null,'written',{text:'unknown private input',score:99})));expect(s.getState().oasisJourney.souk.market.attempts).toEqual([]);
    s.dispatch(checkSoukMarket(answer('asal',null,'written',{text:'خمسة دراهم'})));const wrong=s.getState().oasisJourney.souk.market.attempts[0];expect(wrong).toMatchObject({selected:5,correct:false,mode:'written',supported:false});
    s.dispatch(checkSoukMarket(answer('asal',null,'written',{text:'أَرْبَعَةُ دَرَاهِمَ.',score:99})));expect(s.getState().oasisJourney.souk.market.attempts[1]).toMatchObject({selected:4,correct:true,supported:true});
    expect(JSON.stringify(seen)).not.toContain('private input');for(const action of seen)if(action.payload&&typeof action.payload==='object')expect(action.payload).not.toHaveProperty('text');expect(s.getState().opening).toEqual(before);
  });
  it('changes supported cards once, remembers the report and preserves the old purchase',()=>{
    const s=store();s.dispatch(startSoukMarket());finish(s);const j=s.getState().oasisJourney;expect(j.souk.market.stage).toBe('ready');expect(j.souk.coins).toBe(2);expect(j.souk.complete).toBe(true);
    const map=getOpeningMap('spiceshop',{},null,undefined,j);for(const good of MARKET_GOODS){const card=map.sprites.find((p)=>p.objectId===`market-card:${good}`);expect(card.asset).toBe(`souk-price-${marketPrice(j.souk.market,good)}`);expect(card.supportId).toBe('spice-counter');}
    s.dispatch(checkSoukMarket(answer('asal',4)));expect(s.getState().oasisJourney.souk.market.attempts).toHaveLength(3);s.dispatch(reportSoukMarket());expect(s.getState().oasisJourney.souk.market.reports).toBe(0);
    const report=store('souksquare',j);report.dispatch(reportSoukMarket());report.dispatch(reportSoukMarket());expect(report.getState().oasisJourney.souk.market.reports).toBe(1);
    const returned=store('spiceshop',report.getState().oasisJourney);returned.dispatch(startSoukMarket());expect(returned.getState().oasisJourney.souk.market).toMatchObject({stage:'checking',round:1,confirmed:[],reports:1});expect(returned.getState().oasisJourney.souk.coins).toBe(2);
  });
  it('bounds actual replay counts and distinguishes selected recognition from writing',()=>{
    const s=store();s.dispatch(startSoukMarket());s.dispatch(repeatMarket('asal'));expect(s.getState().oasisJourney.souk.market.repetitions.asal).toBe(0);s.dispatch(hearMarket('asal'));for(let i=0;i<25;i++)s.dispatch(repeatMarket('asal'));expect(s.getState().oasisJourney.souk.market.repetitions.asal).toBe(20);
    s.dispatch(checkSoukMarket(answer('asal',4)));expect(s.getState().oasisJourney.souk.market.attempts[0].supported).toBe(true);expect(validateMarket(s.getState().oasisJourney.souk.market)).toEqual(s.getState().oasisJourney.souk.market);
  });
  it('lets demo skip its own cards and reset without inventing a meal or attempts',async()=>{
    vi.resetModules();vi.doMock('../../services/playMode.js',()=>({IS_DEMO:true}));const m=await import('../../store/slices/oasisJourneySlice.js');let j=m.default(undefined,m.skipDemoMarket());expect(j.souk.market).toMatchObject({stage:'ready',confirmed:MARKET_GOODS,attempts:[]});expect(j.souk.complete).toBe(false);expect(j.souk.coins).toBe(10);expect(validateSouk(j.souk)).toEqual(j.souk);const spring=j.spring;j=m.default(j,m.resetDemoSouk());expect(j.souk.market).toEqual(freshMarket());expect(j.spring).toEqual(spring);vi.doUnmock('../../services/playMode.js');vi.resetModules();
  });
});
