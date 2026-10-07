import { describe,it,expect,vi } from 'vitest';
import { configureStore } from '@reduxjs/toolkit';
import journey,{townRecordsCommand,answerTownRecords} from '../../store/slices/oasisJourneySlice.js';
import opening from '../../store/slices/openingSlice.js';
import { freshOasisJourney,validateOasisJourney } from '../oasis/journey.js';
import { freshOpeningLearning } from '../opening/learning.js';
import { freshTownRecords,validateTownRecords,RECORD_TALK,RECORD_LINES,RECORD_TALK_WORDS,TOWN_RECORDS } from '../oasis/townRecords.js';
import { NATIVE_WORDS } from '../oasis/roadCurriculum.js';
import { SCHOLARS_DISTRICT } from '../oasis/scholarsCurriculum.js';
import { getOpeningMap,openingBlocked } from '../opening/placements.js';
import { NativeGridWalker } from '../../game/systems/NativeGridWalker.js';
import { buildBackup,readBackup } from '../../services/saveManager.js';
const actions=[];let serial=0;
const store=(extra={},j=freshOasisJourney()) => configureStore({reducer:{opening:(state,action) => action.type==='fixture-place'?{...state,map:action.payload}:opening(state,action),oasisJourney:journey},middleware:(get) => get().concat(() => (next) => (a) => {actions.push(a);return next(a);}),preloadedState:{oasisJourney:j,opening:{...freshOpeningLearning(),map:'kuttab',profile:'reader',facts:{soukPassed:true},words:Object.fromEntries([...RECORD_TALK_WORDS,...TOWN_RECORDS.flatMap((p) => p.words)].map((id) => [id,{taughtAt:10}])),...extra}}});
const command=(s,type,id) => s.dispatch(townRecordsCommand({type,id}));
const record=(s) => s.getState().oasisJourney.scholars.townRecords;
const answer=(s,kind,id,selected,mode='selected',extra={}) => s.dispatch(answerTownRecords({kind,id,selected,mode,token:`town:${serial++}`,at:100,...extra}));
function talk(s,written=false){command(s,'start');for(const [index,spec] of RECORD_TALK.entries()){command(s,'hear',index);if(spec.repeat)command(s,'replay',2);if(!written)for(const id of spec.choices)command(s,'model',id);answer(s,'talk',String(index),spec.answer,written?'written':'selected',written?{text:(RECORD_LINES[spec.answer]||NATIVE_WORDS[spec.answer]).ar}:{});}}
describe('Town records and connected writing room',() => {
  it('defaults an earlier Scholars leaf and round-trips a partial visit',() => {
    const old=freshOasisJourney();delete old.scholars.townRecords;expect(validateOasisJourney(old).scholars.townRecords).toEqual(freshTownRecords());
    const s=store();command(s,'start');command(s,'hear',0);expect(readBackup(buildBackup({player:{name:'Town reader'},oasisJourney:s.getState().oasisJourney})).data.oasisJourney).toEqual(s.getState().oasisJourney);
  });
  it('requires actual places, the Souk fact and taught words',() => {
    for(const extra of [{map:'writingroom'},{facts:{}},{words:{}}]){const s=store(extra);command(s,'start');expect(record(s).phase).toBe('idle');}
    const s=store();talk(s);command(s,'observe','well');expect(record(s).observed).toEqual([]);s.dispatch({type:'fixture-place',payload:'village'});command(s,'observe','well');expect(record(s).observed).toEqual(['well']);answer(s,'record','well','bir');expect(record(s).confirmed).toEqual([]);
  });
  it('requires real prompt/model ends and the repeated instruction, allowing a wrong reply to be fixed',() => {
    const s=store();command(s,'start');answer(s,'talk','0','recordsPaper');expect(record(s).turn).toBe(0);command(s,'hear',0);for(const id of RECORD_TALK[0].choices)command(s,'model',id);answer(s,'talk','0','recordsPen');expect(record(s).attempts[0]).toMatchObject({correct:false,supported:true});answer(s,'talk','0','recordsPaper');
    command(s,'hear',1);for(const id of RECORD_TALK[1].choices)command(s,'model',id);answer(s,'talk','1','recordsLibrary');command(s,'hear',2);for(const id of RECORD_TALK[2].choices)command(s,'model',id);answer(s,'talk','2','recordsRepeat');expect(record(s).turn).toBe(2);command(s,'replay',2);answer(s,'talk','2','recordsRepeat');expect(record(s)).toMatchObject({turn:3,repetitions:1});
  });
  it('keeps raw names and unknown writing out of Redux and distinguishes writing before help',() => {
    const s=store();actions.length=0;command(s,'start');command(s,'hear',0);answer(s,'talk','0',null,'written',{text:'private raw name'});expect(record(s).attempts).toEqual([]);expect(JSON.stringify(actions)).not.toContain('private raw name');
    answer(s,'talk','0',null,'written',{text:'أريد ورقة من فضلك'});expect(record(s).attempts[0]).toMatchObject({correct:true,mode:'written',supported:false});for(const a of actions)if(a.payload&&typeof a.payload==='object')expect(a.payload).not.toHaveProperty('text');
  });
  it('makes finite paper and record props, remembers a report and changes no mastery or earlier stories',() => {
    const s=store(),old=s.getState(),before=old.opening;expect(getOpeningMap('writingroom').sprites.some((p) => p.objectId.startsWith('record-page:'))).toBe(false);talk(s,true);expect(getOpeningMap('writingroom',{},null,undefined,s.getState().oasisJourney).sprites.filter((p) => p.objectId.startsWith('record-page:'))).toHaveLength(3);
    for(const spec of TOWN_RECORDS){s.dispatch({type:'fixture-place',payload:spec.map});command(s,'observe',spec.id);s.dispatch({type:'fixture-place',payload:'writingroom'});answer(s,'record',spec.id,null,'written',{text:NATIVE_WORDS[spec.word].ar});}
    expect(record(s).phase).toBe('ready');const count=record(s).attempts.length;answer(s,'record','well','bir');expect(record(s).attempts).toHaveLength(count);
    const map=getOpeningMap('writingroom',{},null,undefined,s.getState().oasisJourney);for(const spec of TOWN_RECORDS)expect(map.sprites.find((p) => p.objectId===`record-page:${spec.id}`)).toMatchObject({asset:`scholars-record-${spec.id}`,supportId:`record-desk:${spec.id}`});
    command(s,'report');expect(record(s).phase).toBe('ready');s.dispatch({type:'fixture-place',payload:'ibrahimlibrary'});command(s,'report');command(s,'report');expect(record(s).phase).toBe('reported');expect(validateTownRecords(record(s))).toEqual(record(s));
    expect(s.getState().opening.words).toEqual(before.words);expect(s.getState().opening.letters).toEqual(before.letters);expect(s.getState().opening.facts).toEqual(before.facts);expect(s.getState().oasisJourney.souk).toEqual(old.oasisJourney.souk);expect(s.getState().oasisJourney.scholars.labels).toEqual([]);
  });
  it('keeps the original guided village unchanged until the later Souk fact',() => {expect(getOpeningMap('village').interactions.some((p) => p.id==='town-record:well')).toBe(false);const later=getOpeningMap('village',{soukPassed:true});expect(later.interactions.find((p) => p.id==='town-record:well')).toMatchObject({record:'well',activity:'scholars-record-site'});expect(openingBlocked(later,9,14)).toBe(false);expect(SCHOLARS_DISTRICT.words).toHaveLength(20);});
  it('returns below the stairs so an ordinary route to the library door does not immediately climb back',() => {const arrival=getOpeningMap('writingroom').interactions.find((p) => p.id==='writing-room-exit').warp,map=getOpeningMap('ibrahimlibrary'),walker=new NativeGridWalker(arrival,(x,y) => openingBlocked(map,x,y));expect(walker.walkTo({x:9,y:12},map.width,map.height)).toBe(true);expect(walker.path.some((p) => p.x===15&&p.y===11)).toBe(false);});
  it('lets a school tap reach the notes without using the southern exit as a shortcut',() => {const map=getOpeningMap('kuttab'),walker=new NativeGridWalker(map.start,(x,y) => openingBlocked(map,x,y));expect(walker.walkTo({x:3,y:10},map.width,map.height,(x,y) => map.interactions.some((p) => p.warp&&p.x===x&&p.y===y))).toBe(true);expect(walker.path).not.toContainEqual({x:8,y:10});});
  it('rejects forged or duplicate finite dependencies and drops raw writing and invented scores',() => {
    for(const patch of [{phase:'ready',turn:4},{phase:'searching',turn:4,confirmed:['well']},{observed:['well','well']},{models:['unknown']},{replayed:true},{repetitions:21}])expect(()=>validateTownRecords({...freshTownRecords(),...patch})).toThrow();
    const s=store();talk(s);const r=structuredClone(record(s)),a=r.attempts[0];expect(()=>validateTownRecords({...r,attempts:[a,a]})).toThrow();expect(()=>validateTownRecords({...r,attempts:[{...a,correct:false}]})).toThrow();expect(validateTownRecords({...r,rawText:'private',speechScore:99})).not.toHaveProperty('rawText');
  });
  it('permits arbitrary demo consequences without earlier catalogue work, normal attempts or mastery',async() => {
    vi.resetModules();vi.doMock('../../services/playMode.js',()=>({IS_DEMO:true}));const m=await import('../../store/slices/oasisJourneySlice.js');let j=m.default(undefined,{type:'oasisJourney/townRecordEvent',payload:{type:'skip',id:'site:unknown'}});expect(j.scholars.townRecords).toEqual(freshTownRecords());j=m.default(j,{type:'oasisJourney/townRecordEvent',payload:{type:'skip',id:'records'}});expect(j.scholars.townRecords).toMatchObject({phase:'ready',turn:4,confirmed:['well','market','school'],attempts:[]});expect(j.scholars.labels).toEqual([]);expect(validateTownRecords(j.scholars.townRecords)).toEqual(j.scholars.townRecords);j=m.default(j,m.resetDemoScholars());expect(j.scholars.townRecords).toEqual(freshTownRecords());vi.doUnmock('../../services/playMode.js');vi.resetModules();
  });
});
