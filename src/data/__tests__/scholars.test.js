import { describe,it,expect,vi } from 'vitest';
import { configureStore } from '@reduxjs/toolkit';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import journey,{beginScholarsCatalogue,checkScholarsCatalogue,reportScholarsCatalogue,openScholarsQuran,supportCatalogue} from '../../store/slices/oasisJourneySlice.js';
import opening from '../../store/slices/openingSlice.js';
import { freshOasisJourney,validateOasisJourney } from '../oasis/journey.js';
import { freshOpeningLearning } from '../opening/learning.js';
import { freshScholars,validateScholars,CATALOGUE_WORDS,CATALOGUE_LABELS } from '../oasis/scholars.js';
import { SCHOLARS_LETTERS } from '../oasis/scholarsCurriculum.js';
import { SCHOLARS_QURAN,QURAN_SOURCE_SHA256 } from '../oasis/scholarsQuran.js';
import { NATIVE_LETTERS,nativeLetterFor } from '../oasis/roadCurriculum.js';
import { getOpeningMap } from '../opening/placements.js';
import { buildBackup,readBackup } from '../../services/saveManager.js';
const actions=[];
const store=(extra={}) => configureStore({reducer:{opening,oasisJourney:journey},middleware:(get) => get().concat(() => (next) => (action) => {actions.push(action);return next(action);}),preloadedState:{oasisJourney:freshOasisJourney(),opening:{...freshOpeningLearning(),map:'ibrahimlibrary',profile:'reader',facts:{soukPassed:true},words:Object.fromEntries([...CATALOGUE_WORDS,'maa','nakhla','bayt'].map((id) => [id,{taughtAt:10}])),...extra}}});
let serial=0;
const answer=(label,selected,mode='selected',extra={}) => ({label,selected,mode,token:`catalogue:${serial++}`,at:1000,...extra});
describe('Scholars’ library boundaries',() => {
  it('defaults an earlier journey and round-trips a partial catalogue without changing the Souk',() => {
    const old=freshOasisJourney();delete old.scholars;expect(validateOasisJourney(old).scholars).toEqual(freshScholars());
    const s=store();s.dispatch(beginScholarsCatalogue());s.dispatch(checkScholarsCatalogue(answer('book','kitab')));const data=s.getState().oasisJourney;
    expect(readBackup(buildBackup({player:{name:'Library'},oasisJourney:data})).data.oasisJourney).toEqual(data);expect(data.souk).toEqual(old.souk);
  });
  it('requires the actual library, taught words and Souk trial before a normal label changes',() => {
    for(const extra of [{map:'kuttab'},{facts:{}},{words:{kitab:{taughtAt:10}}}]){const s=store(extra);s.dispatch(beginScholarsCatalogue());s.dispatch(checkScholarsCatalogue(answer('book','kitab')));expect(s.getState().oasisJourney.scholars.labels).toEqual([]);}
  });
  it('never dispatches raw writing and restores support after a recognised wrong word',() => {
    const s=store();s.dispatch(beginScholarsCatalogue());const before=s.getState().opening;actions.length=0;
    s.dispatch(checkScholarsCatalogue(answer('book',null,'written',{text:'private scratch input'})));expect(s.getState().oasisJourney.scholars.attempts).toEqual([]);
    s.dispatch(checkScholarsCatalogue(answer('book',null,'written',{text:'قلم'})));expect(s.getState().oasisJourney.scholars.attempts[0]).toMatchObject({correct:false,supported:false,selected:'qalam'});
    s.dispatch(checkScholarsCatalogue(answer('book',null,'written',{text:'كِتَابٌ'})));expect(s.getState().oasisJourney.scholars.attempts[1]).toMatchObject({correct:true,supported:true});
    expect(JSON.stringify(actions)).not.toContain('private scratch');for(const a of actions)if(a.payload&&typeof a.payload==='object')expect(a.payload).not.toHaveProperty('text');expect(s.getState().opening).toEqual(before);
  });
  it('projects supported labels once, remembers a report and keeps contextual writing out of mastery',() => {
    const s=store();s.dispatch(beginScholarsCatalogue());const before=s.getState().opening;
    for(const l of CATALOGUE_LABELS)s.dispatch(checkScholarsCatalogue(answer(l.id,null,'written',{text:({book:'كتاب',pen:'قلم',gold:'ذهب'})[l.id]})));
    expect(s.getState().oasisJourney.scholars.stage).toBe('ready');s.dispatch(checkScholarsCatalogue(answer('book','kitab')));expect(s.getState().oasisJourney.scholars.attempts).toHaveLength(3);
    const map=getOpeningMap('ibrahimlibrary',{},null,undefined,s.getState().oasisJourney);for(const l of CATALOGUE_LABELS)expect(map.sprites.find((p) => p.objectId===`catalogue-label:${l.id}`)).toMatchObject({asset:`scholars-label-${l.id}`,supportId:`catalogue-table:${l.id}`});
    s.dispatch(reportScholarsCatalogue());s.dispatch(reportScholarsCatalogue());expect(s.getState().oasisJourney.scholars.stage).toBe('reported');expect(s.getState().opening).toEqual(before);expect(validateScholars(s.getState().oasisJourney.scholars)).toEqual(s.getState().oasisJourney.scholars);
  });
  it('routes both the displayed object and its supported label into the catalogue repair',() => {
    const map=getOpeningMap('ibrahimlibrary');for(const l of CATALOGUE_LABELS)for(const id of [`catalogue-object:${l.id}`,`catalogue-label:${l.id}`])expect(map.interactions.find((o) => o.id===id)).toMatchObject({activity:'scholars-catalogue',label:l.id});
  });
  it('rejects forged completion, duplicate labels, duplicate attempts and bad correctness, dropping unknown fields',() => {
    for(const patch of [{stage:'ready'},{stage:'checking',introduced:false},{labels:['book','book']},{supported:['unknown']},{quranPages:['qalam']},{attempts:[{...answer('book','qalam'),correct:true,supported:true}]}])expect(()=>validateScholars({...freshScholars(),...patch})).toThrow();
    const a={...answer('book','kitab'),correct:true,supported:true};expect(()=>validateScholars({...freshScholars(),attempts:[a,a]})).toThrow();expect(validateScholars({...freshScholars(),rawName:'private',speechScore:99})).not.toHaveProperty('rawName');
  });
  it('copies all three verses exactly and highlights a checked whole token without claiming counts',() => {
    const bytes=readFileSync('asset-library/data/quran/quran-uthmani.txt');expect(createHash('sha256').update(bytes).digest('hex')).toBe(QURAN_SOURCE_SHA256);
    const lines=bytes.toString().split('\n');for(const p of SCHOLARS_QURAN){expect(lines).toContain(`${p.surah}|${p.ayah}|${p.text}`);expect(p.text.split(' ')).toContain(p.token);expect(p).not.toHaveProperty('occurrenceCount');}
    const s=store();s.dispatch(openScholarsQuran('maa'));s.dispatch(openScholarsQuran('maa'));s.dispatch(openScholarsQuran('qalam'));expect(s.getState().oasisJourney.scholars.quranPages).toEqual(['maa']);
  });
  it('offers the six approved steps in order with one unknown, including the final garden letter',() => {
    const known=Object.fromEntries(NATIVE_LETTERS.slice(0,24).map((l) => [l.letter,true]));
    for(const l of SCHOLARS_LETTERS){expect(nativeLetterFor(l.word,known)?.letter).toBe(l.letter);known[l.letter]=true;}
    expect(SCHOLARS_LETTERS.map((l) => l.letter)).toEqual(['ث','ذ','ط','ظ','ض','غ']);expect(known['غ']).toBe(true);
    delete known['غ'];delete known['ز'];expect(nativeLetterFor('ghazal',known)).toBeNull();
  });
  it('allows arbitrary demo catalogue consequences and a scoped reset without normal attempts or earlier facts',async() => {
    vi.resetModules();vi.doMock('../../services/playMode.js',()=>({IS_DEMO:true}));const m=await import('../../store/slices/oasisJourneySlice.js');let j=m.default(undefined,m.skipDemoCatalogue());expect(j.scholars).toMatchObject({stage:'ready',labels:['book','pen','gold'],attempts:[]});const souk=j.souk;j=m.default(j,m.resetDemoScholars());expect(j.scholars).toEqual(freshScholars());expect(j.souk).toEqual(souk);vi.doUnmock('../../services/playMode.js');vi.resetModules();
  });
});
