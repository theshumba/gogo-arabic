import { createOpeningAudio } from '../../services/openingAudio.js';
const audioModels = createOpeningAudio().registeredModels();
import {describe,it,expect} from 'vitest';
import {exerciseWeaversStory,weaversStoryFixture} from '../../../scripts/exercise-bedouin-weavers-story.mjs';
import {freshBedouinWeavers,validateBedouinWeavers,applyBedouinWeaversEvent,bedouinWeaversConversation,bedouinWeaversTurn,BEDOUIN_WEAVERS_LINES} from '../oasis/bedouinWeavers.js';
import {canonicalBedouinWeaversCommand as canonical,bedouinWeaversCanWrite} from '../oasis/bedouinWeaversCommands.js';
import {BEDOUIN_WEAVERS_WORDS,BEDOUIN_WEAVERS_DISTRICT,BEDOUIN_WEAVERS_STUDY} from '../oasis/bedouinWeaversCurriculum.js';
import {BEDOUIN_WEAVERS_ART,BEDOUIN_WEAVERS_STATIONS as stations} from '../oasis/bedouinWeaversPlaces.js';
import {NATIVE_WORDS} from '../oasis/roadCurriculum.js';
const stories={};for(const profile of ['reader','letters','beginner'])for(const variant of ['stripes','checks'])stories[profile+'-'+variant]=exerciseWeaversStory(variant,profile,{wrong:true,change:true});
const s=state=>state.oasisJourney.campWeavers;
const send=(state,e,demo=false)=>{const c=canonical(state,e,demo);return Boolean(c&&applyBedouinWeaversEvent(s(state),c,demo));};
const ctx=state=>({id:bedouinWeaversConversation(s(state)).id,turn:s(state).turn,revision:s(state).revision});
const begun=()=>{const state=weaversStoryFixture();send(state,{type:'start',variant:'stripes'});return state;};
describe('Weavers bounded story and learning declarations',()=>{
 it('binds every word and model to its own registered clip text without reusing an earlier Camp ID',()=>{
  for(const [id,line]of Object.entries({...BEDOUIN_WEAVERS_WORDS,...BEDOUIN_WEAVERS_LINES}))expect(audioModels[id]?.ar,id).toBe(line.ar);
  expect(BEDOUIN_WEAVERS_LINES.cwReady).toBeUndefined();expect(audioModels.cwReady.ar).toBe('أَنَا مُسْتَعِدَّةٌ لِلِّقَاءِ.');expect(audioModels.wvReady.ar).toBe('الطَّلَبُ جَاهِزٌ.');
 });
 for(const [id,result]of Object.entries(stories))it(id+' completes six actual conversations and the physical work with explicit source fixtures',()=>{
  const record=s(result.state);expect(record.phase).toBe('reported');expect(result.correctReplies).toBe(25);expect(result.writtenReplies).toBe(id.startsWith('beginner')?0:6);
  expect(record.repetitions).toBe(5);expect(record.readings).toHaveLength(5);expect(record.returns).toHaveLength(6);expect(record.rested&&record.discovery).toBe(true);
  expect(record.work.maker).toEqual(stations.weaver.home);expect(record.work.output).toBe('displayed');expect(record.revision).toBe(2);
  expect(record.attempts.filter(a=>!a.correct&&a.revision===2)).toHaveLength(6);
  expect(record.attempts.filter(a=>a.revision===1)).toHaveLength(2);expect(record.attempts.filter(a=>a.revision===1&&a.correct)).toHaveLength(1);expect(record.attempts.every(a=>a.variant===(a.revision===2?record.variant:record.variant==='stripes'?'checks':'stripes'))).toBe(true);
  expect(record.attempts.every(a=>!Object.hasOwn(a,'text')&&!Object.hasOwn(a,'spoken')&&a.task==='cloth-agreement-and-description')).toBe(true);
  expect(result.restores.length).toBeGreaterThan(12);expect(validateBedouinWeavers(JSON.parse(JSON.stringify(record)))).toEqual(record);
 });
 it('registers twelve definitions without changing eight familiar keys',()=>{
  expect(Object.keys(BEDOUIN_WEAVERS_WORDS)).toHaveLength(12);expect(BEDOUIN_WEAVERS_DISTRICT.words).toHaveLength(20);expect(BEDOUIN_WEAVERS_DISTRICT.strong).toBe(.97);
  for(const[key,w]of Object.entries(BEDOUIN_WEAVERS_WORDS)){expect(NATIVE_WORDS[key]).toEqual(w);expect(BEDOUIN_WEAVERS_ART[w.icon]).toBeTruthy();expect(w.review).toBe('pending-native-review');}
  expect(BEDOUIN_WEAVERS_DISTRICT.words.filter(id=>!BEDOUIN_WEAVERS_WORDS[id]&&NATIVE_WORDS[id])).toHaveLength(8);
  expect(Object.values(BEDOUIN_WEAVERS_STUDY).flatMap(r=>r.words).sort()).toEqual([...BEDOUIN_WEAVERS_DISTRICT.words].sort());
  expect(Object.values(BEDOUIN_WEAVERS_LINES).every(l=>l.review==='pending-native-review'&&l.source.startsWith('original fictional'))).toBe(true);
 });
 it('does not acknowledge failed or stale models, answers before hearing, or untaught material',()=>{
  const state=begun(),context=ctx(state),turn=bedouinWeaversTurn(s(state)),before=JSON.stringify(s(state));
  expect(send(state,{type:'audio-failed',...context})).toBe(false);expect(send(state,{type:'model',...context,line:turn.answer})).toBe(false);expect(JSON.stringify(s(state))).toBe(before);
  expect(send(state,{type:'hear',...context,revision:0})).toBe(false);expect(send(state,{type:'hear',...context,turn:4})).toBe(false);
  expect(send(state,{type:'answer',...context,mode:'selected',selected:turn.answer,token:'early',at:1})).toBe(false);
  delete state.opening.words.suf;expect(canonical(state,{type:'hear',...context})).toBeNull();
 });
 it('requires a real replay acknowledgment once for the clarification turn',()=>{
  const state=begun();
  for(let i=0;i<2;i++){
   const context=ctx(state),t=bedouinWeaversTurn(s(state));send(state,{type:'hear',...context});for(const line of t.choices)send(state,{type:'model',...context,line});send(state,{type:'answer',...context,mode:'selected',selected:t.answer,token:'advance:'+i,at:i+1});
  }
  const context=ctx(state),t=bedouinWeaversTurn(s(state));send(state,{type:'hear',...context});for(const line of t.choices)send(state,{type:'model',...context,line});
  expect(send(state,{type:'answer',...context,mode:'selected',selected:t.answer,token:'no-replay',at:3})).toBe(false);
  expect(send(state,{type:'replay',...context,line:t.repeat})).toBe(true);expect(send(state,{type:'replay',...context,line:t.repeat})).toBe(false);expect(s(state).repetitions).toBe(1);
  expect(send(state,{type:'answer',...context,mode:'selected',selected:t.answer,token:'with-replay',at:4})).toBe(true);
 });
 it('rejects stale replies after an unstarted order change and preserves prior attempts truthfully',()=>{
  const state=begun(),old=ctx(state);send(state,{type:'hear',...old});
  expect(send(state,{type:'change-order',variant:'checks',revision:1})).toBe(true);expect(s(state).revision).toBe(2);
  expect(send(state,{type:'hear',...old})).toBe(false);expect(s(state).heard).toBe(false);expect(s(state).work.stock).toEqual({wool:2,cotton:2,red:2,blue:2});
  expect(send(state,{type:'change-order',variant:'stripes',revision:1})).toBe(false);
  state.oasisJourney.campWeavers=structuredClone(stories['reader-checks'].snapshots.weaving);
  expect(send(state,{type:'change-order',variant:'stripes',revision:2})).toBe(false);
 });
 it('bounds repeated wrong replies and rejects duplicate attempt tokens without advancing the order',()=>{
  const state=begun(),context=ctx(state),t=bedouinWeaversTurn(s(state));send(state,{type:'hear',...context});for(const line of t.choices)send(state,{type:'model',...context,line});
  const wrong=t.choices.find(id=>id!==t.answer);
  for(let i=0;i<70;i++)expect(send(state,{type:'answer',...context,mode:'selected',selected:wrong,token:'retry:'+i,at:i+1})).toBe(true);
  expect(s(state).attempts).toHaveLength(64);expect(s(state).turn).toBe(0);expect(send(state,{type:'answer',...context,mode:'selected',selected:wrong,token:'retry:69',at:99})).toBe(false);
  expect(validateBedouinWeavers(s(state))).toEqual(s(state));
 });
 it('writes only already-practised familiar responses and never grants beginner writing from a read fixture',()=>{
  const state=begun();s(state).turn=4;const t=bedouinWeaversTurn(s(state));expect(bedouinWeaversCanWrite(state.opening,s(state))).toBe(false);
  s(state).practised=[...t.choices];expect(bedouinWeaversCanWrite(state.opening,s(state))).toBe(true);
  state.opening.profile='beginner';expect(bedouinWeaversCanWrite(state.opening,s(state))).toBe(false);state.opening.profile='reader';delete state.opening.words.suf.modalities.read;
  expect(bedouinWeaversCanWrite(state.opening,s(state))).toBe(false);
 });
 it('cannot bypass the final exchange through a physical report command or report from another place',()=>{
  const state=weaversStoryFixture();state.oasisJourney.campWeavers=structuredClone(stories['reader-stripes'].snapshots.atReport);
  expect(canonical(state,{type:'report-work'})).toBeNull();state.opening.map='clothshelter';state.opening.position={x:13,y:12,dir:'up'};expect(canonical(state,{type:'meet',person:'munimcoordinator'})).toBeNull();
  state.opening.map='weaverscourt';state.opening.position={x:37,y:28,dir:'up'};expect(send(state,{type:'meet',person:'munimcoordinator'})).toBe(true);
  s(state).work.maker.x--;expect(canonical(state,{type:'hear',...ctx(state)})).toBeNull();
 });
 it('rejects corrupt stage flags, variants, quantities, revisions and fabricated evidence',()=>{
  const valid=s(stories['reader-stripes'].state);
  for(const change of [v=>v.reported=false,v=>v.work.stock.wool++,v=>v.variant='checks',v=>v.revision=0,v=>v.attempts[0].revision=3,v=>v.attempts[0].correct=!v.attempts[0].correct,v=>v.attempts[0].task='spoken',v=>v.readings.push('missing'),v=>v.readingModels.material=[],v=>v.extra=true]){
   const bad=structuredClone(valid);change(bad);expect(()=>validateBedouinWeavers(bad)).toThrow();
  }
 });
 for(const variant of ['stripes','checks'])it('demo '+variant+' has coherent forward skips and empty normal learning evidence',()=>{
  const result=exerciseWeaversStory(variant,'reader',{demo:true});expect(s(result.state).attempts).toEqual([]);expect(s(result.state).practised).toEqual([]);expect(validateBedouinWeavers(s(result.state),{demo:true})).toEqual(s(result.state));
  const state=weaversStoryFixture('beginner',true);expect(send(state,{type:'skip',id:'weaver',variant},true)).toBe(true);expect(s(state).phase).toBe('work-ready');expect(s(state).work.phase).toBe('idle');
  state.demo.opening.position={x:38,y:24,dir:'up'};expect(send(state,{type:'start-production'},true)).toBe(true);expect(s(state).work.phase).toBe('fetch-thread');
  const maker=structuredClone(s(state).work.maker);expect(send(state,{type:'skip',id:'work'},true)).toBe(true);expect(s(state).work.phase).toBe('return-report');expect(s(state).work.maker).toEqual(maker);
  expect(send(state,{type:'skip',id:'reading'},true)).toBe(true);expect(s(state).reported).toBe(true);expect(s(state).readings).toHaveLength(5);const saved=JSON.stringify(s(state));
  expect(send(state,{type:'skip',id:'order'},true)).toBe(true);expect(JSON.stringify(s(state))).toBe(saved);expect(validateBedouinWeavers(s(state),{demo:true})).toEqual(s(state));
 });
 it('refuses every skip in normal play and refuses demo skips carrying normal evidence',()=>{
  const state=begun();expect(canonical(state,{type:'skip',id:'reading'})).toBeNull();state.demo={opening:structuredClone(state.opening)};s(state).practised=['cwWantWool'];expect(canonical(state,{type:'skip',id:'reading'},true)).toBeNull();
  expect(validateBedouinWeavers(undefined)).toEqual(freshBedouinWeavers());
 });
 it('validates every forward demo consequence from a fresh unstarted record',()=>{
  for(const id of ['order','pattern','thread','dyer','weaver','work','report','reading']){
   const state=weaversStoryFixture('beginner',true);expect(send(state,{type:'skip',id,variant:'checks'},true)).toBe(true);expect(validateBedouinWeavers(s(state),{demo:true})).toEqual(s(state));
   expect(s(state).attempts).toEqual([]);expect(s(state).practised).toEqual([]);
  }
 });
});
